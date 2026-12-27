/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2018-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {CmnLib, type IEvtMng, argChk_Boolean, addStyle, mesErrJSON, EVNM_BUTTON, EVNM_CLICK, EVNM_KEY} from './CmnLib';
import type {T_HTag, TArg} from './Grammar';
import type {T_Variable, T_Main} from './CmnInterface';
import type {LayerMng} from './LayerMng';
import type {ScriptIterator} from './ScriptIterator';
import {TxtLayer} from './TxtLayer';
import {EventListenerCtn} from './EventListenerCtn';
import {Button} from './Button';
import {FocusMng} from './FocusMng';
import type {SoundMng} from './SoundMng';
import {SndCtx} from './SndCtx';
import type {Config} from './Config';
import {SysBase} from './SysBase';
import {SEARCH_PATH_ARG_EXT} from './ConfigBase';
import {Reading, ReadingState} from './Reading';
import {GamepadMng} from './GamepadMng';

import {Container, type Application, utils} from 'pixi.js';
import {parseHintOpt, flipPlace, calcPos, clampPos, calcArrowOffset} from './HintPos';
import {detectSwipe} from './Swipe';


// tinygesture既定値の踏襲（tinygesture依存の削減、TODO.md）。tap/longpress判定の閾値
const PRESS_THRESHOLD = 8;	// これ未満の移動ならタップ扱い（tinygesture defaults.pressThreshold）
const LONGPRESS_TIME = 500;	// 押しっぱなしがこの時間続けば長押し発火（tinygesture defaults.longPressTime）


const enum eDownKeys {
	NO_PUSH = 0,
	ONE_PUSH,
	PUSH_REPEATING,
}


// input の type のうち、文字を打ち込まないもの
const REG_NOT_TEXT_TYPE = /^(button|checkbox|color|file|image|radio|range|reset|submit)$/;
// input の type のうち、ボタンとして実行するもの
const REG_PRESS_TYPE = /^(button|image|reset|submit)$/;
// ホイールや右クリックをブラウザに任せる欄（文字入力欄と select。readonly も含む）か。
//	フレーム内の要素は realm が違い instanceof が効かないので、プロパティで見る
function isEntryField(t: EventTarget | null): boolean {
	const el = <Partial<HTMLInputElement> | null>t;
	if (! el) return false;
	if (el.isContentEditable || el.tagName === 'TEXTAREA') return true;
	// リストボックスのポインタやホイールは、対象が SELECT でなく中の OPTION などになる
	if (el.closest?.('select')) return true;
	return el.tagName === 'INPUT' && ! REG_NOT_TEXT_TYPE.test(el.type ?? '');
}
// キーやクリックもブラウザに任せる欄か。readonly の欄は打てないので、読み進みに使う
function isEditableField(t: EventTarget | null): boolean {
	return isEntryField(t) && ! (<Partial<HTMLInputElement>>t).readOnly;
}
// チェックボックスなど、操作する部品ごとの使うキー
const REG_ARROW = /^Arrow(Up|Down|Left|Right)$/;
const REG_RANGE_KEY = /^(Arrow(Up|Down|Left|Right)|Home|End|Page(Up|Down))$/;
const hCtlKey: {[type: string]: (key: string)=> boolean} = {
	checkbox	: k=> k === ' ',
	radio		: k=> k === ' ' || REG_ARROW.test(k),
	range		: k=> REG_RANGE_KEY.test(k),
	color		: k=> k === ' ' || k === 'Enter',	// ピッカーを開く
	file		: k=> k === ' ' || k === 'Enter',
};
function isControl(t: EventTarget | null): boolean {
	const el = <Partial<HTMLInputElement> | null>t;
	return el?.tagName === 'INPUT' && (el.type ?? '') in hCtlKey;
}
function isSelect(t: EventTarget | null): boolean {
	return Boolean((<Partial<Element> | null>t)?.closest?.('select'));
}
// 部品や select が操作に使うキーか
function isControlKey(e: KeyboardEvent): boolean {
	if (isSelect(e.target)) return true;
	if (! isControl(e.target) || e.altKey || e.ctrlKey || e.metaKey) return false;
	return hCtlKey[(<HTMLInputElement>e.target).type]!(e.key);
}
// ボタン（'button'）かリンク（'link'）か。それ以外は ''。
//	マウスのクリックは読み進みや予約イベントに使うので、isNativePointer には含めない
function pressKind(t: EventTarget | null): '' | 'button' | 'link' {
	const el = <Partial<HTMLInputElement> | null>t;
	if (el?.tagName === 'BUTTON'
	|| el?.tagName === 'INPUT' && REG_PRESS_TYPE.test(el.type ?? '')) return 'button';
	const a = (<Partial<Element> | null>t)?.closest?.('a[href]');
	return a ?'link' :'';
}
// ボタンやリンクを実行するキーか。リンクは Space では実行されない
function isPressKey(e: KeyboardEvent): boolean {
	if (e.altKey || e.ctrlKey || e.metaKey) return false;
	const k = pressKind(e.target);
	return k !== '' && (e.key === 'Enter' || k === 'button' && e.key === ' ');
}
// ブラウザに任せるキー操作か。文字入力欄は全キー。部品や select は使うキーだけで、
//	それもシナリオがイベントを予約していれば譲る（左右キーでのフォーカス移動など）
function isNativeKey(e: KeyboardEvent): boolean {
	if (isEditableField(e.target) && ! isSelect(e.target)) return true;
	return (isControlKey(e) || isPressKey(e))
		&& ! ReadingState.hasScenarioEvt((SysBase.modKey(e) + e.key).toLowerCase());
}
// ポインタ操作をブラウザに任せる対象か
function isNativePointer(t: EventTarget | null): boolean {
	return isEditableField(t) || isControl(t);
}
// ホイールの縦の回転量。正は下、負は上、0 は縦回転でない。
//	mac のマウスは Shift+ホイールが横スクロール（deltaX だけ）になるので、その時は横の値で見る。
//	タッチパッドの横スクロールは縦も少し混じるので、横が大きければ縦回転にしない
function wheelDY(e: WheelEvent): number {
	if (e.shiftKey && e.deltaY === 0) return e.deltaX;
	return Math.abs(e.deltaY) >= Math.abs(e.deltaX) ?e.deltaY :0;
}
// 対象そのものか、そのラベルか
function isFieldOrLabel(t: EventTarget | null, is: (t: EventTarget | null)=> boolean): boolean {
	return is(t) || is((<Partial<Element> | null>t)?.closest?.('label')?.control ?? null);
}


export class EventMng implements IEvtMng {
	readonly	#elc		= new EventListenerCtn;
	readonly	#fcs;
	readonly	#setBtnNM	= new Map<number, string>([	// MouseEvent.button → 名前
		[0, ''],
		[1, 'middle'],
		// [2, 'right'],
	]);

	constructor(private readonly cfg: Config, private readonly hTag: T_HTag, readonly appPixi: Application, private readonly main: T_Main, private readonly layMng: LayerMng, private readonly val: T_Variable, sndMng: SoundMng, private readonly scrItr: ScriptIterator, private readonly sys: SysBase) {
		//	イベント
		hTag.clear_event	= o=> ReadingState.clear_event(o);// イベントを全消去
		// enable_event		// LayerMng.ts内で定義		//イベント有無の切替
		hTag.event			= o=> this.#event(o);	// イベントを予約
		//hTag.gesture_event（形式変更）			// ジェスチャイベントを予約
		// hTag.l			// Reading.ts内で定義		// 行末クリック待ち
		// hTag.p			// Reading.ts内で定義		// 改ページクリック待ち
		// hTag.s			// Reading.ts内で定義		// 停止する
		hTag.set_cancel_skip= ()=> false;			// (2023/05/27 廃止)スキップ中断予約
		hTag.set_focus		= o=> this.#set_focus(o);	// フォーカス移動
		// hTag.wait		// Reading.ts内で定義		// ウェイトを入れる
		// hTag.waitclick	// Reading.ts内で定義	// クリックを待つ

		// ラベル・ジャンプ
		// hTag.page		// Reading.ts内で定義		// ページ移動

		this.#fcs = new FocusMng(appPixi.view, sys, ()=> {Reading.cancelAutoSkip()});
		sndMng.setEvtMng(this);
		scrItr.setOtherObj(this, layMng);
		TxtLayer.setEvtMng(this, sys, scrItr);
		layMng.setEvtMng(this);
		Reading.setFcs(this.#fcs);
		sys.setFire((KEY, e)=> Reading.fire(KEY, e));

		if (CmnLib.isDbg) {
			const hHook	: {[type: string]: ()=> void}	= {
				pause	: ()=> {
//					this.#isDbgBreak = true;
					if (! Reading.isWait) return;

					const hArg: TArg = {};
					scrItr.recodeDesign(hArg);
					sys.callHook('_enterDesign', hArg);
					sys.send2Dbg('_enterDesign', hArg);
				},
//				stopOnBreakpoint		: ()=> this.#isDbgBreak = true,
//				stopOnDataBreakpoint	: ()=> this.#isDbgBreak = true,
//				continue				: ()=> this.#isDbgBreak = false,
//				disconnect				: ()=> this.#isDbgBreak = false,
			};
			hHook.attach =
			hHook.stopOnEntry =
			hHook.stopOnStep =
			hHook.stopOnStepIn =
			hHook.stopOnStepOut =
			hHook.stopOnBackstep = hHook.pause!;

			sys.addHook(type=> hHook[type]?.());
		}

		addStyle(`
.sn_hint {
	position: fixed;
	background-color: #3c3225;
	color: white;
	padding: 4px 8px;
	border-radius: 4px;
	font-size: 1.2em;
	z-index: 10000;
	pointer-events: none;
	user-select: none;
	max-width: 300px;
	word-break: break-word;
}

.sn_hint_ar,
.sn_hint_ar::before {
	position: absolute;
	width: 8px;
	height: 8px;
	background: inherit;
}
.sn_hint_ar {
	visibility: hidden;
}
.sn_hint_ar::before {
	visibility: visible;
	content: '';
	transform: rotate(45deg);
}

.sn_hint[data-hint-place='top']		> .sn_hint_ar {bottom: -4px;}
.sn_hint[data-hint-place='bottom']	> .sn_hint_ar {top: -4px;}
.sn_hint[data-hint-place='left']		> .sn_hint_ar {right: -4px;}
.sn_hint[data-hint-place='right']	> .sn_hint_ar {left: -4px;}
`);

		main.cvs.parentElement?.insertAdjacentHTML('beforeend', `
<div class="sn_hint" role="tooltip">
	<span>Dummy</span>
	<div class="sn_hint_ar"></div>
</div>`);
		this.#elmHint = document.querySelector('.sn_hint')!;
		this.#spanHint = this.#elmHint.querySelector('span')!;
		this.#elmArrow = this.#elmHint.querySelector('.sn_hint_ar')!;
		this.#elmHint.hidden = true;


		// マウスボタンやキーボードイベント登録
		appPixi.stage.interactive = true;
		// ブラウザの自動再生ポリシー対策。howlerの`autoUnlock`（既定true）が消えるので、
		//	初回のクリック・キー入力からこちらで明示的にAudioContextを起こす（見落とし注意）
		this.#elc.add(document, 'pointerdown', ()=> SndCtx.unlock(), {capture: true});
		this.#elc.add(document.body, EVNM_KEY, (e: KeyboardEvent)=> this.#ev_keydown(e));
		// 右クリックは contextmenu で処理。resvFlameEvent と合わせる
		this.#elc.add(main.cvs, 'contextmenu', (e: MouseEvent)=> {
			const nmEvt = this.#modKey4MouseEvent(e) +'rightclick';
			e.preventDefault();		// イベント未登録時、メニューが出てしまうので
			Reading.fire(nmEvt, e, true);
		});
		// その他マウス（ポインターイベント）
		// this.#elc.add(main.cvs, EVNM_KEY, e=> {	// 通常のクリックイベント
		// tap/longpress/panend/swipeleft・right・up・down。tinygestureに代えてpointerdown〜
		//	pointermove〜pointerupの自作で判定する（tinygesture依存の削減、TODO.md）。
		//	PointerEventはtouch/mouse/penを統一的に扱うので、旧実装にあったTouchEvent分岐は不要になった
		let pressed = false;	// 長押しとクリックを排他的にする仕組み
		let gestureStart: {x: number, y: number} | null = null;
		let longPressTimer: ReturnType<typeof setTimeout> | undefined;
		// 押下中の判定を打ち切る。押した直後にフレームが前面へ出ると pointerup はフレーム側に届くので、
		//	放っておくと長押しが発火し、その排他フラグが次のクリックを捨てる
		this.#endPress = ()=> {
			clearTimeout(longPressTimer);
			gestureStart = null;
			pressed = false;
		};

		this.#elc.add(main.cvs, 'pointerdown', (e: PointerEvent)=> {
			this.#endPress();	// 前回の pointerup がどこにも届かなかった場合
			// 右ボタンは contextmenu（rightclick）だけ。長押しやスワイプも判定すると二重に実行する
			if (e.button === 2) return;

			gestureStart = {x: e.clientX, y: e.clientY};
			longPressTimer = setTimeout(()=> {
				pressed = true;
				const nmEvt = this.#modKey4MouseEvent(e) +`${
					this.#setBtnNM.get(e.button) ?? ''}longpress`;
				Reading.fire(nmEvt, e, true);
			}, LONGPRESS_TIME);
		});
		// 押下中の移動がpressThresholdを超えたら長押し判定を打ち切る（tinygestureと同じ基準）
		this.#elc.add(document, 'pointermove', (e: PointerEvent)=> {
			if (! gestureStart) return;
			if (Math.max(Math.abs(e.clientX -gestureStart.x), Math.abs(e.clientY -gestureStart.y)) <= PRESS_THRESHOLD) return;

			clearTimeout(longPressTimer);
		});
		this.#elc.add(document, 'pointercancel', ()=> this.#endPress());
		this.#elc.add(window, 'pointerout', ()=> ReadingState.resetFired());
			// ポインターが要素の外に出た：押してフレームが横入りした場合など
		// 押下の始まりで必ず落とす。キャンバス上で押した直後に[frame]が前面へ
		// 出ると 'tap' が発生せず resetFired()が走らないため、立ったままの
		// フラグが次の1クリックを丸ごと飲んでしまう。
		// ボタンとステージクリックの二重発生除けは押下〜tap 間で効けばよいので、
		// 押下前（capture）に落とす分には影響しない
		this.#elc.add(document, 'pointerdown', ()=> ReadingState.resetFired(), {capture: true});
		this.#elc.add(document, 'pointerup', (e: PointerEvent)=> {
			if (! gestureStart) return;
			clearTimeout(longPressTimer);

			const dx = e.clientX -gestureStart.x;
			const dy = e.clientY -gestureStart.y;
			gestureStart = null;

			const {width, height} = main.cvs.getBoundingClientRect();
			const dir = detectSwipe(dx, dy, width, height);
			if (dir) {
				Reading.fire(this.#modKey4MouseEvent(e) +dir, e, true);
			}
			else if (! pressed && Math.abs(dx) <= PRESS_THRESHOLD && Math.abs(dy) <= PRESS_THRESHOLD && e.button <= 1) {
				// タップ。右クリックは contextmenu で
				const nmEvt = this.#modKey4MouseEvent(e) +`${
					this.#setBtnNM.get(e.button) ?? ''}click`;
				Reading.fire(nmEvt, e, true);
				ReadingState.resetFired();
			}

			// panend相当：長押しで立てた排他フラグをここで下ろす。同期的に下ろすと
			//	このtap判定自体を巻き込んで握り潰してしまうため、次のtickまで遅らせる
			if (pressed) queueMicrotask(()=> {pressed = false});
		});


		// 言語切り替え通知
		const fncUpdNavLang = ()=> val.setVal_Nochk('tmp', 'const.sn.navigator.language', navigator.language);
		// アプリ版で[event key=sn:chgNavLang]が発生しない
// console.log(`fn:EventMng.ts lang:${navigator.language} ... ${JSON.stringify(navigator.languages)}`);
		this.#elc.add(globalThis, 'languagechange', (e: Event)=> {
// console.log(`fn:EventMng.ts languagechange lang:${navigator.language} ... ${JSON.stringify(navigator.languages)}`);
			fncUpdNavLang();
			Reading.fire('sn:chgNavLang', e);
			utils.clearTextureCache();
		});
		fncUpdNavLang();

		// ダークモード切り替え検知
		const fncMql = (mq: MediaQueryList | MediaQueryListEvent)=> {
			CmnLib.isDarkMode = mq.matches;
			val.setVal_Nochk('tmp', 'const.sn.isDarkMode', CmnLib.isDarkMode);
		};
		const mql = globalThis.matchMedia('(prefers-color-scheme: dark)');
		fncMql(mql);
		this.#elc.add(mql, 'change', (e: MediaQueryListEvent)=> {
			fncMql(e);
			Reading.fire('sn:chgDarkMode', e);
		});

		//: 縦回転ホイール
		let procWheel4wle = (_elc: EventListenerCtn, _onIntr: ()=> void)=> { /* empty */ };
		if ('WheelEvent' in globalThis) {
			this.#elc.add(main.cvs, 'wheel', (e: WheelEvent)=> this.#ev_wheel(e), {passive: true});
			this.#resvFlameEvent4Wheel = body=> this.#elc.add(body, 'wheel', (e: WheelEvent)=> this.#ev_wheel(e), {passive: true});

			procWheel4wle = (elc: EventListenerCtn, fnc: ()=> void)=> elc.add(main.cvs, 'wheel', (e: WheelEvent)=> {
				//if (! e.isTrusted) return;
				if (wheelDY(e) <= 0) return;

				e.stopPropagation();
				fnc();
				// 打ち切りは二重発火除けのフラグを立てるが、ホイールには戻す keyup や pointerup が
				//	無い。戻さないと、次のキーや右クリックが1回無視される
				ReadingState.resetFired();
			});
		}
		Reading.init(cfg, hTag, main, val, scrItr, layMng, this, sndMng, procWheel4wle);

		this.#gamepad = new GamepadMng(this.#fcs);
		this.#gamepad.start();

		this.#elc.add(document, 'keyup', (e: KeyboardEvent)=> this.#ev_keyup(e));
		this.#elc.add(globalThis, 'blur', ()=> this.#releaseKeysIfAway());
		val.defTmp('const.sn.key.alternate', ()=> this.#hDownKeys.Alt! > eDownKeys.NO_PUSH);
		val.defTmp('const.sn.key.command', ()=> this.#hDownKeys.Meta! > eDownKeys.NO_PUSH);
		val.defTmp('const.sn.key.control', ()=> this.#hDownKeys.Control! > eDownKeys.NO_PUSH);
		val.defTmp('const.sn.key.end', ()=> this.#hDownKeys.End! > eDownKeys.NO_PUSH);
		val.defTmp('const.sn.key.escape', ()=> this.#hDownKeys.Escape! > eDownKeys.NO_PUSH);
		val.defTmp('const.sn.key.back', ()=> this.#hDownKeys.GoBack! > eDownKeys.NO_PUSH);
	}

	#endPress = ()=> { /* empty */ };
	resvFlameEvent(body: HTMLBodyElement): ()=> void {
		const aOff: (()=> void)[] = [];
		aOff.push(this.#elc.add(body, EVNM_KEY, (e: KeyboardEvent)=> this.#ev_keydown(e)));
		// keydown を拾う以上 keyup も要る。フォーカスがフレーム内に残る（[ask_ync]を閉じた後など）と
		//	親には keyup が届かず、二重発火除けのフラグが立ったまま次の下キーを飲んでしまう
		aOff.push(this.#elc.add(body, 'keyup', (e: KeyboardEvent)=> this.#ev_keyup(e)));
		const win = body.ownerDocument.defaultView;
		if (win) aOff.push(this.#elc.add(win, 'blur', ()=> this.#releaseKeysIfAway()));
		// 右クリックは contextmenu で処理。親と合わせる
		aOff.push(this.#elc.add(body, 'contextmenu', (e: MouseEvent)=> {
			if (isFieldOrLabel(e.target, isEntryField)) {	// コピーや貼り付けのメニューを出す
				Reading.cancelAutoSkip();	// 操作中に読み進まないように
				return;
			}

			e.preventDefault();		// イベント未登録時、メニューが出てしまうので
			Reading.fire(this.#modKey4MouseEvent(e) +'rightclick', e, true);
		}));
		aOff.push(this.#resvFlameEvent4Wheel(body));
		// 左クリックは、HTML側の preventDefault() を見られる click で中継する（[l][p]などの読み進みには
		//	使わず、シナリオの予約だけを実行する）。中ボタンは click が起きないので、押した時
		const fireClick = (e: MouseEvent)=> {
			const nmEvt = this.#modKey4MouseEvent(e) +`${
				this.#setBtnNM.get(e.button) ?? ''}click`;
// console.log(`fn:EventMng.ts -Flame tap- nmEvt:${nmEvt} e:%o`, e);
			Reading.fire(nmEvt, e, true);
		};
		aOff.push(this.#elc.add(body, EVNM_CLICK, (e: MouseEvent)=> {
			if (e.button > 1) return;	// 右クリックは contextmenu で

			Reading.cancelAutoSkip();	// 操作中に読み進まないように
			if (e.button === 1 && ! isFieldOrLabel(e.target, isNativePointer)) fireClick(e);
		}));
		// dom= の処理が予約を外す前（capture）に、予約のある要素の上かを見ておく
		let isOnDomEvt = false;
		aOff.push(this.#elc.add(body, 'click', (e: MouseEvent)=> {isOnDomEvt = this.#isOnDomEvt(<Node>e.target)}, {capture: true}));
		aOff.push(this.#elc.add(body, 'click', (e: MouseEvent)=> {
			SndCtx.unlock();
			// detail=0 はキー操作やスクリプトによる click。dom= の上は二重に実行しない。
			//	入力欄や部品（とそのラベル）のクリックは、入力位置や値の指定
			if (e.detail === 0 || e.defaultPrevented || isOnDomEvt
			|| isFieldOrLabel(e.target, isNativePointer)) return;

			fireClick(e);
			ReadingState.resetFired();	// pointerup より後なので、ここで戻さないと次のキーを1回捨てる
		}));
		aOff.push(this.#elc.add(body, 'pointerup', ()=> {
			this.#endPress();
			ReadingState.resetFired();
		}));
		aOff.push(this.#elc.add(body, 'pointerout', ()=> ReadingState.resetFired()));
			// ポインターが要素の外に出た：押してフレームが横入りした場合など
		// 行き先の無いフォームは、入力欄の Enter による暗黙の送信などでフレームが再読み込みされ、
		//	入力内容や状態が失われるので止める。行き先を書いたフォームは意図した遷移なので通し
		//	（遷移先には FrameMng の onload でイベントを張り直す）、
		//	<form method="dialog"> はページ遷移しないので通す
		aOff.push(this.#elc.add(body, 'submit', (e: SubmitEvent)=> {
			const frm = <HTMLFormElement>e.target;
			// ボタン側の指定が勝つ。frm.method は name="method" の部品があるとその要素になるので属性を読む
			// formmethod="" は指定なし扱いなので、?? にしない
			// eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
			const method = e.submitter?.getAttribute('formmethod') || (frm.getAttribute('method') ?? '');
			if (method.toLowerCase() === 'dialog' || frm.getAttribute('action')
			|| e.submitter?.getAttribute('formaction')) return;

			e.preventDefault();
		}));

		// 別オリジンへ遷移した後は、前の window に触れると例外になる（リスナは前の文書ごと消えている）
		return ()=> {for (const off of aOff) try {off()} catch { /* empty */ }};
	}
	#resvFlameEvent4Wheel = (_body: HTMLBodyElement): ()=> void=> ()=> { /* empty */ };
	#ev_keydown(e: KeyboardEvent) {
		if (e.isComposing) return;	// サポートしてない環境でもいける書き方
		// 入力欄や部品を操作中のキーはブラウザに任せる（preventDefault()すると打てず、読み進みもしてしまう）。
		//	Escape は入力に使わないので、欄を閉じる操作などのため通す。
		//	ゲームパッドの合成イベントはブラウザが処理しないので通す（でないと欄から抜けられない）
		const isNative = e.key !== 'Escape' && e.isTrusted && isNativeKey(e);
		// 入力中の長押し（カーソル移動など）は、押しっぱなしスキップにしない
		if (e.key in this.#hDownKeys) this.#hDownKeys[e.key] = e.repeat && ! isNative
			?eDownKeys.PUSH_REPEATING :eDownKeys.ONE_PUSH;
		SndCtx.unlock();
		if (isNative) {Reading.cancelAutoSkip(); return}	// 操作中に読み進まないように

		e.preventDefault();
		Reading.fire(SysBase.modKey(e) + e.key, e, true);
	}
	#ev_keyup(e: KeyboardEvent) {
		ReadingState.resetFired();
		if (e.isComposing) return;	// サポートしてない環境でもいける書き方

		if (e.key in this.#hDownKeys) this.#hDownKeys[e.key] = eDownKeys.NO_PUSH;
	}
	// 押したままフォーカスが外れると keyup が届かず、押しっぱなしスキップが残る。
	//	blur は親とフレームの間の移動でも起きるので、移り終えてからページ全体で外れたかを見る
	#releaseKeysIfAway() {
		setTimeout(()=> {	// clearTimeout()不要と判断
			// 別オリジンや body の無い文書へ遷移したフレームは、hasFocus() が true でもイベントが
			//	張れず、keyup が届かない
			const a = <Partial<HTMLIFrameElement> | null>document.activeElement;
			if (document.hasFocus() && ! (a?.tagName === 'IFRAME' && ! a.contentDocument?.body)) return;

			for (const k of Object.keys(this.#hDownKeys)) this.#hDownKeys[k] = eDownKeys.NO_PUSH;
		});
	}
		#modKey4MouseEvent(e: MouseEvent) {
			return (e.altKey ?'alt+' :'')
			+	(e.ctrlKey ?'ctrl+' :'')
			+	(e.metaKey ?'meta+' :'')
			+	(e.shiftKey ?'shift+' :'');
		}

	// 縦回転ホイール
	#ev_wheel(e: WheelEvent) {
		//if (! e.isTrusted) return;
		if (isEntryField(e.target)) {Reading.cancelAutoSkip(); return}	// 入力欄はスクロールなどブラウザに任せる

		const dy = wheelDY(e);
		if (dy === 0) return;

		if (this.#wheeling) {this.#extend_wheel = true; return}
		this.#wheeling = true;
		this.#ev_wheel_waitstop();

		// 今のところ縦回転ホイールのみ想定
		const key = this.#modKey4MouseEvent(e)
		+ (dy > 0 ?'downwheel' :'upwheel');
		Reading.fire(key, e, true);
	}
	#wheeling = false;
	#extend_wheel = false;
	#ev_wheel_waitstop() {
		setTimeout(()=> {	// clearTimeout()不要と判断
			if (this.#extend_wheel) {
				this.#extend_wheel = false;
				this.#ev_wheel_waitstop();
				return;
			}
			this.#wheeling = false;
		}, 250);
	}

	// GamepadMng は内部で rAF ループを回し続けるので、
	// 止めないと Main を作り直すたびに多重に走る
	readonly	#gamepad: GamepadMng;

	destroy() {
		this.#gamepad.stop();

		for (const v of Array.from(document.getElementsByClassName('sn_hint'))) v.parentElement?.removeChild(v);	// ギャラリーリロード用初期化

		Reading.destroy();
		this.#fcs.destroy();
		this.#hOffDomEvt.clear();	// リスナ実体は #elc.clear()で外れる
		this.#hDomElm.clear();
		for (const k of this.#hDomTimer.keys()) this.#clearDomTimer(k);
		this.#elc.clear();
	}

	#setEvt(glb: boolean, key: string, hArg: TArg) {
		const fnc = ()=> this.main.resumeByJumpOrCall(hArg);
		if (hArg.url) ReadingState.addUrlEvt(fnc);
		ReadingState.setEvt2Fnc(glb, key, fnc);
	}

	unButton(ctnBtn: Container) {this.#fcs.remove(ctnBtn)}

	button(hArg: TArg, ctnBtn: Container, normal: ()=> void, hover: ()=> boolean, clicked: ()=> void) {
		if (! hArg.fn && ! hArg.label && ! hArg.url) this.main.errScript('fnまたはlabelまたはurlは必須です');
		hArg.fn ??= this.scrItr.scriptFn;

		// クリックイベント予約
		ctnBtn.interactive = true;
		ctnBtn.cursor = 'pointer';
		// key は呼び出し側（TxtLayer.addButton／TxtStage の文字リンク）が必ず固有の値を入れるので、
		//	' ' が予約されることは無い
		const key = hArg.key?.toLowerCase() ?? ' ';
		const glb = argChk_Boolean(hArg, 'global', false);
		this.#setEvt(glb, key, hArg);
		// 直後にも pointer〜 があるのでダブリに見えるが、こちらが fire 用
		ctnBtn.on(EVNM_BUTTON, (e: TouchEvent | MouseEvent)=> {
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
			e.preventDefault?.();	// ?. は必須
			Reading.fire(key, e, true);
		});

		// マウスイベント発生
		// マウスカーソルを載せるとヒントをツールチップス表示する
		const onHint = hArg.hint ?()=> this.#dispHint(hArg, ctnBtn) :()=> { /* empty */ };
		// マウスオーバーでの見た目変化
		const nr = ()=> {normal(); this.#elmHint.hidden = true};
		const hv = ()=> {onHint(); return hover()};
		ctnBtn.on('pointerover', hv);
		ctnBtn.on('pointerout', ()=> {if (this.#fcs.isFocus(ctnBtn)) hv(); else nr()});
		ctnBtn.on('pointerdown', ()=> {
			this.#elmHint.hidden = true;
			const f = this.#fcs.getFocus();
			clicked();
			if (f instanceof Button) f.normal();// 旧フォーカスボタンを通常状態に
		});
		ctnBtn.on('pointerup', CmnLib.isMobile
			? nr
			: ()=> {if (this.#fcs.isFocus(ctnBtn)) hv(); else nr()}
		);
		// フォーカス処理対象として登録
		this.#fcs.add(ctnBtn, hv, nr);

		// 音関係。clickse（クリック時）／enterse（カーソルが載った時）／leavese（外れた時）は
		//	「効果音 fn の存在チェック → 対応ポインターイベントで [playse]」が共通なのでまとめる
		const resvSe = (se: string | undefined, sebuf: string | undefined, ev: string)=> {
			if (! se) return;
			this.cfg.searchPath(se, SEARCH_PATH_ARG_EXT.SOUND);	// 存在チェック
			ctnBtn.on(ev, ()=> this.hTag.playse({fn: se, buf: sebuf ?? 'SYS', join: false}));
		};
		resvSe(hArg.clickse, hArg.clicksebuf, 'pointerdown');
		resvSe(hArg.enterse, hArg.entersebuf, 'pointerover');
		resvSe(hArg.leavese, hArg.leavesebuf, 'pointerout');

		if (hArg.onenter) {
			// マウス重なり（フォーカス取得）時、ラベルコール。必ず[return]で戻ること
			const k = key + hArg.onenter.toLowerCase();
			const o: TArg = {fn: hArg.fn, label: hArg.onenter, call: true, key: k};
			ReadingState.setEvt2Fnc(glb, k, ()=> this.main.resumeByJumpOrCall(o));
			// マウスの出入りは、飛ばせない待ちの間は捨てる（出入りの片方だけが残り、後の操作も受けなくなる）
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			ctnBtn.on('pointerover', e=> {if (! Reading.isHolding) Reading.fire(k, e)});
		}
		if (hArg.onleave) {
			// マウス外れ（フォーカス外れ）時、ラベルコール。必ず[return]で戻ること
			const k = key + hArg.onleave.toLowerCase();
			const o: TArg = {fn: hArg.fn, label: hArg.onleave, call: true, key: k};
			ReadingState.setEvt2Fnc(glb, k, ()=> this.main.resumeByJumpOrCall(o));
			// マウスの出入りは、飛ばせない待ちの間は捨てる（出入りの片方だけが残り、後の操作も受けなくなる）
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			ctnBtn.on('pointerout', e=> {if (! Reading.isHolding) Reading.fire(k, e)});
		}
	}
	readonly	#elmHint	: HTMLElement;
	readonly	#spanHint	: HTMLElement;
	readonly	#elmArrow	: HTMLElement;
	#dispHint(hArg: TArg, ctnBtn: Container) {
		const rctBtn = ctnBtn instanceof Button
			? ctnBtn.getBtnBounds()
			: ctnBtn.getBounds();
		const isLink = hArg[':タグ名'] === 'link';
		if (! isLink) {
			const cpp = ctnBtn.parent.parent;
			rctBtn.x += cpp.x;	// レイヤ位置を加算
			rctBtn.y += cpp.y;
		}
		if (! hArg.hint) {this.#elmHint.hidden = true; return}

		this.#elmHint.style.cssText = hArg.hint_style ?? '';
		this.#spanHint.style.cssText = '';
		this.#spanHint.textContent = hArg.hint ?? '';

		let opt;
		try {opt = parseHintOpt(hArg.hint_opt)}
		catch (e) {
			console.error(mesErrJSON(
				hArg,
				'hint_opt',
				`dispHint 引数 hint_opt エラー ${
					e instanceof SyntaxError ?e.message :''
				}`,
			));
			return;
		}

		const trg = {
			x: this.sys.ofsLeft4elm +rctBtn.x *this.sys.cvsScale,
			y: this.sys.ofsTop4elm  +rctBtn.y *this.sys.cvsScale,
			width: rctBtn.width *this.sys.cvsScale, height: rctBtn.height *this.sys.cvsScale,
		};

		// 表示してから測る（hidden=trueのまま＝display:noneでは大きさが0になり位置計算できない）
		this.#elmHint.hidden = false;
		const box = this.#elmHint.getBoundingClientRect();
		const vp = {width: globalThis.innerWidth, height: globalThis.innerHeight};

		const place = flipPlace(trg, box, opt.placement, opt.dist, vp);
		const pos = clampPos(calcPos(trg, box, place, opt.skid, opt.dist), box, vp);
		this.#elmHint.style.left = `${String(pos.left)}px`;
		this.#elmHint.style.top  = `${String(pos.top)}px`;
		this.#elmHint.dataset.hintPlace = place;

		const isX = place === 'top' || place === 'bottom';
		const arOfs = `${String(calcArrowOffset(trg, box, pos, place))}px`;
		this.#elmArrow.style.left = isX ?arOfs :'';
		this.#elmArrow.style.top  = isX ?'' :arOfs;
	}
	hideHint() {this.#elmHint.hidden = true}
	cvsResize() {this.hideHint()}


	// dom= イベントで張ったリスナの解除関数。del や再登録で外さないと
	// #elc に溜まり続け、対象の DOM 要素も掴んだままになる
	readonly	#hOffDomEvt	= new Map<string, (()=> void)[]>();
	// 停止点を待っている、値の部品の操作（予約キーと要素ごと）
	readonly	#hDomTimer	= new Map<string, Map<HTMLElement, ReturnType<typeof setTimeout>>>();
	#clearDomTimer(rawKeY: string) {
		for (const t of this.#hDomTimer.get(rawKeY)?.values() ?? []) clearTimeout(t);
		this.#hDomTimer.delete(rawKeY);
	}
	// 値の部品の操作は、停止点の外（[wait]や読み込みの最中）で捨てると後の通知が来ず、
	//	画面の値とシナリオがずれる。停止点に着くまで待ち、最後の値で実行する
	#fireDomVal(rawKeY: string, elm: HTMLElement, fnc: ()=> void) {
		let m = this.#hDomTimer.get(rawKeY);
		if (! m) this.#hDomTimer.set(rawKeY, m = new Map<HTMLElement, ReturnType<typeof setTimeout>>);
		clearTimeout(m.get(elm));
		if (Reading.isWait && ! Reading.isLoading) {m.delete(elm); fnc(); return}

		m.set(elm, setTimeout(()=> {
			// 外されたり再読み込みされたフレームの要素は捨てる
			if (elm.isConnected && elm.ownerDocument.defaultView) this.#fireDomVal(rawKeY, elm, fnc);
		}, 100));
	}
	// <label>の文字を押すと、click は文字→部品の順に2回届く。2回目が予約先にも届くなら、
	//	1回目は捨てる（2回実行され、しかも1回目は選択が変わる前になる）
	#isLabelRelay(elm: Element, t: Element): boolean {
		const lbl = t.closest('label');
		const c = lbl?.control;
		if (! c || c === t || ! elm.contains(c) || c.matches(':disabled')) return false;

		// <label>内の別の操作部品を押した時は、部品への click が起きない
		const i = t.closest('a[href], button, input, select, textarea');
		return ! i || ! lbl.contains(i);
	}
	readonly	#hDomElm	= new Map<string, Element[]>();	// dom= 予約を張った要素
	#isOnDomEvt(t: Node): boolean {
		for (const [rawKeY, a] of this.#hDomElm) {
			if (ReadingState.getEvt2Fnc(rawKeY.toLowerCase()) && a.some(el=> el.contains(t))) return true;
		}
		return false;
	}
	#offDomEvt(rawKeY: string) {
		this.#hDomElm.delete(rawKeY);
		const aOff = this.#hOffDomEvt.get(rawKeY);
		if (! aOff) return;

		for (const off of aOff) off();
		this.#hOffDomEvt.delete(rawKeY);
	}

	#event(hArg: TArg): boolean {
		const rawKeY = hArg.key;
		if (! rawKeY) throw 'keyは必須です';
		const key = rawKeY.toLowerCase();

		const call = argChk_Boolean(hArg, 'call', false);
		const glb = argChk_Boolean(hArg, 'global', false);
		const {fn, label, url} = hArg;
		if (argChk_Boolean(hArg, 'del', false)) {
			if (fn || label || call || url) throw 'fn/label/callとdelは同時指定できません';

			this.#offDomEvt(rawKeY);
			this.#clearDomTimer(rawKeY);	// 再登録では残し、削除でだけ捨てる
			ReadingState.clear_eventer(rawKeY, glb, key);

			// その他・キーボードイベント
			return false;
		}

		if (! fn && ! label && ! url) throw 'fn,label,url いずれかは必須です';
		hArg.fn ??= this.scrItr.scriptFn;

		// domイベント
		if (rawKeY.startsWith('dom=')) {
			const g = ReadingState.getHtmlElmList(rawKeY);
			if (g.el.length === 0) {
				if (argChk_Boolean(hArg, 'need_err', true)) throw `HTML内にセレクタ（${g.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
				return false;
			}

			let aEv = ['click', EVNM_KEY];	// ラジオボタンも
			const inp = <HTMLInputElement>g.el[0];
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
			switch (inp.type ?? '') {
		//	switch (g.el[0].getAttribute('type') ?? '') { textareaで''になる
				case 'checkbox':	aEv = ['input'];	break;
				case 'range':		aEv = ['input'];	break;
				// 値の変更は input。click は、決定（Enter／ゲームパッド）が発行する合成の物だけ拾う。
				//	複数選択の select は値をパッドで切り替えられないので、従来のまま
				case 'select-one':	aEv = ['input', 'click'];	break;
				case 'text':
				case 'textarea':	aEv = ['input', 'change'];	break;
			}

			this.#offDomEvt(rawKeY);	// 同じキーの再登録で多重に張らない
			const aOff: (()=> void)[] = [];
			this.#hDomElm.set(rawKeY, Array.from(g.el));

			const len = aEv.length;
			for (let i=0; i<len; ++i) {
				const v = aEv[i]!;
				g.el.forEach(elm=> {
					aOff.push(this.#elc.add(elm, v, (e: KeyboardEvent)=> {
						if (this.layMng.getFrmDisabled(g.id)) return;
						if (v === EVNM_KEY && e.key !== 'Enter') return;
						// 選ぶ前の実クリックで飛ばないように
						if (v === 'click' && e.isTrusted && inp.type === 'select-one') return;

						const t = <HTMLInputElement>e.target;
						if (v === 'click' && this.#isLabelRelay(elm, t)) return;

						// 入れ物や<label>に予約したときも、中の選択は値の通知
						const elmVal = v === 'click' && (t.type === 'radio' || t.type === 'checkbox') ?t :elm;
						const {type} = <HTMLInputElement>elmVal;
						const fire = ()=> {
							// 待つ間に[frame disabled=true]になったり、同じ群の別の項目が選ばれた
							if (this.layMng.getFrmDisabled(g.id)
							|| type === 'radio' && ! (<HTMLInputElement>elmVal).checked) return;

							const d = elm.dataset;
							for (const [k, v] of Object.entries(d)) this.val.setVal_Nochk('tmp', `sn.event.domdata.${k}`, v);
							Reading.fire(rawKeY, e);
						};
						// 値の通知（input/change と、ラジオボタンなどの選択）は後で実行する。他の操作は捨てる
						if (v === 'input' || v === 'change' || v === 'click' && (type === 'radio' || elmVal !== elm)) this.#fireDomVal(rawKeY, elmVal, fire);
						else if (Reading.isWait) fire();
					}));
					// url は押しっぱなしで何枚も開かない。繰り返しの Enter は、ブラウザや FocusMng が
					//	click に変えて repeat が分からなくなるので、その前（capture）で止める
					if (url && i === 0) aOff.push(this.#elc.add(elm, EVNM_KEY, (e: KeyboardEvent)=> {
						if (! e.repeat || e.key !== 'Enter' && e.key !== ' ') return;

						e.preventDefault();
						e.stopImmediatePropagation();
					}, {capture: true}));

					// フォーカス処理対象として登録
					if (i === 0) this.#fcs.add(
						elm,
						()=> {
							if (! this.#canFocus(elm)) return false;
							elm.focus();
							return true;
						},
						()=> { /* empty */ },
					);
				});
			}
			this.#hOffDomEvt.set(rawKeY, aOff);

			// return;	// hGlobalEvt2Fnc(hLocalEvt2Fnc)登録もする
		}

		// その他・キーボードイベント
		this.#setEvt(glb, key, hArg);

		return false;
	}
	#canFocus(elm: HTMLElement | null): boolean {
		if (! elm) return false;
		if (elm.offsetParent === null) return false;

		// visibilityは子要素側で明示的に上書きできる継承プロパティなので、祖先を
		//	1つずつ辿るループでは正しく判定できない（本ファイル冒頭の.sn_hint_arが
		//	visibility:hidden、その::beforeがvisibility:visibleで上書きする例が該当）。
		//	checkVisibility()はこの継承・上書きルールを踏まえて祖先まで自動で見てくれる
		if (! elm.checkVisibility({checkVisibilityCSS: true})) return false;

		let e: HTMLElement | null = elm;
		do {
			const style = getComputedStyle(e);
			if (style.display === 'none'
			|| e.dataset.focus === 'false'
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
			|| (<HTMLInputElement>e)?.disabled
		//	|| parseFloat(style.opacity ?? '') <= 0.0
		//	|| parseInt(style.height ?? '', 10) <= 0
		//	|| parseInt(style.width ?? '', 10) <= 0
			) return false;
			e = e.parentElement;
		}
		while (e);

		// フレーム内要素は、外側が別フレームに覆われていても中は見えているつもりになる
		//	（その文書は自分が入れ子になっていることを知らないので、offsetParent等は
		//	普通に非nullを返す）。[frame disabled=]をシナリオ側が明示的に呼ばなくても、
		//	前面に別フレーム（[ask_ync]等のモーダル的なフレーム）が重なっている間は
		//	自動的にフォーカスの輪から外す（bluesnovel FocusMng.ts の移植）。
		//	同一originのiframeなのでframeElementを辿れる。念のため例外は握る
		try {
			for (let w = elm.ownerDocument.defaultView; w && w !== w.parent;) {
				const fe = <HTMLElement | null>w.frameElement;
				if (! fe) break;
				if (fe.getClientRects().length === 0) return false;
				if (EventMng.#isOccluded(fe)) return false;
				w = fe.ownerDocument.defaultView;
			}
		}
		catch {/* 別originのフレームは辿れない。その時は中の要素の見え方だけで判断する */}

		return true;
	}
	// フレーム要素feの中心点で最前面に表示されているのが自分自身か（＝他のフレーム等に
	//	覆われていないか）。elementFromPointは要素を貫通せず、iframeはそれ自身が1つの要素として
	//	当たり判定を持つため、z-indexで上に重なる別要素があればそれが返る
	static #isOccluded(fe: HTMLElement): boolean {
		const r = fe.getBoundingClientRect();
		if (r.width === 0 || r.height === 0) return false;
		const top = fe.ownerDocument.elementFromPoint(
			r.left +r.width /2, r.top +r.height /2);
		return top !== null && top !== fe;
	}

	// フォーカス移動
	#set_focus(hArg: TArg) {
		const {add, del, to} = hArg;
		if (add?.startsWith('dom=')) {
			const g = ReadingState.getHtmlElmList(add);
			if (g.el.length === 0 && argChk_Boolean(hArg, 'need_err', true)) throw `HTML内にセレクタ（${g.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;

			g.el.forEach(elm=> this.#fcs.add(
				elm,
				()=> {
					if (! this.#canFocus(elm)) return false;
					elm.focus();
					return true;
				},
				()=> { /* empty */ },
			));
			return false;
		}

		if (del?.startsWith('dom=')) {
			const g = ReadingState.getHtmlElmList(del);
			if (g.el.length === 0 && argChk_Boolean(hArg, 'need_err', true)) throw `HTML内にセレクタ（${g.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;

			g.el.forEach(elm=> this.#fcs.remove(elm));
			return false;
		}

		if (! to) throw '[set_focus] add か to は必須です';
		switch (to) {
			case 'null':	this.#fcs.blur();	break;
			case 'next':	this.#fcs.next();	break;
			case 'prev':	this.#fcs.prev();	break;
		}
		return false;
	}


	// キー押しっぱなしスキップ中か
	get	isSkipping(): boolean {
		if (Reading.isSkipping) return true;
		return Object.keys(this.#hDownKeys).some(k=> this.#hDownKeys[k] === eDownKeys.PUSH_REPEATING);
	}
	// 0:no push  1:one push  2:push repeating
	// eslint-disable-next-line @typescript-eslint/consistent-type-assertions
	readonly #hDownKeys	: {[key: string]: eDownKeys}	= {
		'Alt'		: eDownKeys.NO_PUSH,
		'Meta'		: eDownKeys.NO_PUSH,	// COMMANDキー
		'Control'	: eDownKeys.NO_PUSH,
		'ArrowDown'	: eDownKeys.NO_PUSH,
		'End'		: eDownKeys.NO_PUSH,
		'Enter'		: eDownKeys.NO_PUSH,
		'Escape'	: eDownKeys.NO_PUSH,
		' '			: eDownKeys.NO_PUSH,
		'GoBack'	: eDownKeys.NO_PUSH,	// AndroidのBackキーだと思う
	} as const;

}
