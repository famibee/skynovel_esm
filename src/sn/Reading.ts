/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2025-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import type {TArg, T_HTag} from './Grammar';
import type {T_Evt2Fnc, T_HEvt2Fnc, T_Main, T_Mark, T_Variable} from './CmnInterface';
import {argChk_Boolean, argChk_Num, CmnLib, EVNM_CLICK, EVNM_KEY} from './CmnLib';
import type {Config} from './Config';
import type {ScriptIterator} from './ScriptIterator';
import type {LayerMng} from './LayerMng';
import type {EventMng} from './EventMng';
import type {FocusMng} from './FocusMng';
import type {SoundMng} from './SoundMng';
import {EventListenerCtn} from './EventListenerCtn';
import type {T_RP_layGrp} from './GrpLayer';
import type {T_RP_layTxt} from './TxtLayer';
import {Tw} from './CmnTween';

import {Container} from 'pixi.js';


type T_LOG = {text?: string};
type IPageLog = {
	key		: string;
	fn		: string;
	index	: number;
	mark	: T_Mark;
	week	: boolean;
	nLog?	: number;	// 記録した時点の、書き終えた履歴の件数（削った分も数える）
	lastLog?: T_LOG | undefined;	// その時点の書きかけの項目
}


export class ReadingState {
	static	readonly	#sTw = new Set<Tw>;	// [wait]タグのタイマー代わりトゥイーンの追跡

	static	#rs: ReadingState;
	static	get rs() {return this.#rs}
	constructor() {ReadingState.#rs = this}

	static	#hLocalEvt2Fnc	: T_HEvt2Fnc = {};
	static	#hGlobalEvt2Fnc	: T_HEvt2Fnc = {};
	static	setEvt2Fnc(glb: boolean, key: string, fnc: T_Evt2Fnc) {
		if (glb)
			this.#hGlobalEvt2Fnc[key] = fnc;
		else this.#hLocalEvt2Fnc[key] = fnc;
	}
	static	getEvt2Fnc = (key: string): T_Evt2Fnc | undefined => this.#hLocalEvt2Fnc[key] ?? this.#hGlobalEvt2Fnc[key];
	// 今の停止点で、シナリオが予約したイベントがあるか。
	//	[l][p]などが読み進み用に自前で足すもの（waitRsvEvent の onUserAct）は含めない
	static	hasScenarioEvt(key: string): boolean {
		const f = this.getEvt2Fnc(key);
		return f !== undefined && ! this.#wsUserAct.has(f);
	}
	// 読み進み用の予約すべて。最後の1つだけでは、[call]で退避され[return]で戻った
	//	古い物を、シナリオの予約と見分けられない
	static	readonly	#wsUserAct	= new WeakSet<T_Evt2Fnc>;
	// url を開く予約。キーの押しっぱなしで何枚も開かないように見分ける
	static	readonly	#wsUrlEvt	= new WeakSet<T_Evt2Fnc>;
	static	addUrlEvt(fnc: T_Evt2Fnc) {this.#wsUrlEvt.add(fnc)}
	// フォーカス中のボタンを押し続けた Enter。合成する click には repeat が無いので覚える
	static	#isRepeatEnter	= false;
	static	clear_eventer(rawKeY: string, glb: boolean, key: string) {
		if (! rawKeY.startsWith('dom=')) return;

		const e2f = glb ? this.#hGlobalEvt2Fnc[key] : this.#hLocalEvt2Fnc[key];
		if (e2f) this.getHtmlElmList(rawKeY).el.forEach(v=> v.removeEventListener('click', e2f));
		// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
		if (glb) delete this.#hGlobalEvt2Fnc[key];
		// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
		else	delete this.#hLocalEvt2Fnc[key];
	}

	static	popLocalEvts(): T_HEvt2Fnc {
		const ret = this.#hLocalEvt2Fnc;
		this.#hLocalEvt2Fnc = {};
		return ret;
	}
	static	pushLocalEvts(h: T_HEvt2Fnc) {this.#hLocalEvt2Fnc = h}
	static	get localEvts(): T_HEvt2Fnc {return this.#hLocalEvt2Fnc}

	static	clear_event(hArg: TArg): boolean {
		const glb = argChk_Boolean(hArg, 'global', false);
		const h = glb ?this.#hGlobalEvt2Fnc :this.#hLocalEvt2Fnc;
		for (const [KeY, e2f] of Object.entries(h)) {
			if (! KeY.startsWith('dom=')) continue;

			this.getHtmlElmList(KeY).el.forEach(v=> v.removeEventListener('click', e2f));
		}
		if (glb) this.#hGlobalEvt2Fnc = {}; else this.#hLocalEvt2Fnc = {};

		return false;
	}
		static	getHtmlElmList(KeY: string): {el: NodeListOf<HTMLElement>, id: string, sel: string} {
			const idx = KeY.indexOf(':');
			let sel: string;
			if (idx >= 0) {		// key='dom=config:#ctrl2val
				const id = KeY.slice(4, idx);
				const frmnm = `const.sn.frm.${id}`;
				if (! Reading.val.getVal(`tmp:${frmnm}`, 0)) throw `HTML【${id}】が読み込まれていません`;

				const ifrm = <HTMLIFrameElement | null>document.getElementById(id);
				if (! ifrm) throw `HTML【${id}】の要素(id=${id})がありません`;
				// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
				const win = ifrm.contentWindow!;
				sel = KeY.slice(idx +1);
				return {el: win.document.querySelectorAll(sel), id, sel};
			}

			sel = KeY.slice(4);
			return {el: document.querySelectorAll(sel), id: '', sel};
		}

	// 予約イベントの発生待ち
	// isKeepScenarioEvt：onUserAct 無しのとき、シナリオが[event]で予約した click 等を残すか（[s]用）
	static	waitRsvEvent(glb: boolean, onUserAct?: ()=> void, isKeepScenarioEvt = false): void {
		Reading.val.saveKidoku();

		if (onUserAct) {
			//hTag.event({key:'click', breakout: fnc});
			//hTag.event({key:'middleclick', breakout: fnc});
			//	hTag.event()は内部で使わず、こうする
			const fnc = ()=> onUserAct();
			this.#wsUserAct.add(fnc);
			this.#hLocalEvt2Fnc.click =
			this.#hLocalEvt2Fnc.enter =
			this.#hLocalEvt2Fnc.arrowdown = fnc;

			// 下ホイールは、シナリオの予約があればそちらを優先する
			const f = this.#hLocalEvt2Fnc.downwheel;
			if (! f || this.#wsUserAct.has(f)) {
				if (glb && this.#hGlobalEvt2Fnc.downwheel) delete this.#hLocalEvt2Fnc.downwheel;
				else this.#hLocalEvt2Fnc.downwheel = fnc;
			}
		}
		else {
			// 直前の[l][p]などが足した読み進み用を外す。
			//	[s]は、シナリオが[event]で予約した物（読み進み用と別の関数）は残す
			for (const key of ['click', 'enter', 'arrowdown', 'downwheel']) {
				const f = this.#hLocalEvt2Fnc[key];
				// downwheel は読み進み用で上書きしないので、シナリオの予約はいつでも残す
				if ((isKeepScenarioEvt || key === 'downwheel') && f && ! this.#wsUserAct.has(f)) continue;

				// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
				delete this.#hLocalEvt2Fnc[key];
			}
		}
		this.getEvt2Fnc = glb
			? key=> this.#hLocalEvt2Fnc[key]
				?? this.#hGlobalEvt2Fnc[key]
			: key=> this.#hLocalEvt2Fnc[key];

		Reading.scrItr.noticeWait();
		if (CmnLib.debugLog) console.log('🎍 wait event... %o', {
			local	: Object.keys(this.#hLocalEvt2Fnc),
			global	: Object.keys(this.#hGlobalEvt2Fnc),
		});
	}

	static	waitRsvEvent4Paging() {
		this.waitRsvEvent(true);

		if (this.aKeysAtPaging.length === 0) {
			this.getEvt2Fnc = key=>
				this.#hLocalEvt2Fnc[key]
			?? this.#hGlobalEvt2Fnc[key];
			return;
		}

		const hGlb: T_HEvt2Fnc = {};
		for (const k of this.aKeysAtPaging) {
			const v = this.#hGlobalEvt2Fnc[k];
			if (v) hGlb[k] = v;
		}
		this.getEvt2Fnc = key=> this.#hLocalEvt2Fnc[key] ?? hGlb[key];
	}


	fire(rawKeY: string, e: Event) {
		//if (this.#isDbgBreak) return;
		// 読み込み中の入力は捨てる。予約の[jump]/[call]が読み込みに割り込むと、スクリプトが
		//	壊れて操作を受け付けなくなる。'sn:'で始まるのは操作でなく通知なので、済んでから受ける。
		//	飛ばせない待ちで予約が埋まっている時の通知も、捨てずに後で受ける
		const isNotify = rawKeY.startsWith('sn:');
		if (isNotify && (Reading.isLoading || Reading.isHeldFull)) {Reading.fireLater(rawKeY, e); return}
		if (Reading.isLoading) return;

		// 予約実行
		// meta, ctrl, alt などを除いたキー名
		const key = rawKeY.toLowerCase();
		const key_name = ReadingState.#REG_KEY_NAME.exec(key)?.[0] ?? '';
// console.log(`👺 fire<(nm:\`${key_name}\` key:\`${key}\` type:${e.type})`);
		switch (key_name) {
			case 'click':
			case 'rightclick':	// 右クリックメニューに入って出られない
			case 'middleclick':	// 〃
			case 'enter':
			case 'arrowdown':
			case 'btn':
				if (Reading.evtMng.isSkipping) break;
				if (! ReadingState.isFirstFire()) return;
				break;
		}

		if (key === 'enter') {	// alt+enter 等は対象外（予約イベントへ届ける）
			const em = Reading.fcs.getFocus();
			if (em instanceof Container) {
				ReadingState.#isRepeatEnter = (<KeyboardEvent>e).repeat;
				try {em.emit(EVNM_CLICK, new PointerEvent(EVNM_CLICK))}
				finally {ReadingState.#isRepeatEnter = false}
				return;
			}
		}

		const ke = ReadingState.getEvt2Fnc(key);
		if (! ke) return;		// 予約されていないイベントなので無視
		// 読み進み用は停止点だけで働く。待ちや読み込みの最中（proc状態）にも残っていて、
		//	押しっぱなしスキップは isFirstFire() を通らないので、ここで実行すると
		//	完了を待たずにシナリオが再開し、実行が二重になって操作を受け付けなくなる。
		//	stopImmediatePropagation() より前に返し、canskip の打ち切りへ渡す
		// フレーム内のホイールは中のスクロール、左クリックは中の操作なので、これも読み進みにしない。
		//	シナリオが[event]で予約した物は実行する。
		//	（別の realm の要素なので instanceof は使わず、文書で見分ける。合成イベントは target が無い）
		const doc = (<Node | null>e.target)?.ownerDocument;
		if (ReadingState.#wsUserAct.has(ke) && (! this.isWait
		|| (e.type === 'wheel' || e.type === 'click') && doc && doc !== document)) return;

		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
		e.stopImmediatePropagation?.();
		if (((<KeyboardEvent>e).repeat || ReadingState.#isRepeatEnter)
		&& ReadingState.#wsUrlEvt.has(ke)) return;
		// 文字の出現中なら瞬時表示だけにする。'sn:'は通知なので、捨てずに実行する
		if (! key.startsWith('dom=') && ! key.startsWith('sn:') && Reading.layMng.clickTxtLay()) return;

		ke(e);
		//this.hLocalEvt2Fnc = {};	// ここで消去禁止、Main.resumeByJumpOrCall()が担当
	}
	static	#REG_KEY_NAME = /btn|\w+$/;	// https://regex101.com/r/WEPkLH/1
	get	skip_enabled() {return Reading.skip_enabled}
	readonly	isWait: boolean	= false;
	// イベント複数発生回避（ボタンとステージクリックなど）
	static	#wasFired	= false;
	static	isFirstFire(): boolean {
		if (ReadingState.#wasFired) return false;
		ReadingState.#wasFired = true;
		return true;
	}
	static	resetFired() {ReadingState.#wasFired = false}


	static	aPage	: IPageLog[];
	static	lenPage = 0;
	static	posPage = 0;
	static	styPaging	: string;
	static	readonly	INI_STYPAGE = 'color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;';

	static	aKeysAtPaging: string[]	= [];

	static	recodePage(week = false) {
		if (! Reading.val.getVal('save:sn.doRecLog')) return;

		// エラーで停止中の[s]や、停止中に呼んだサブルーチンは、ページではない
		if (Reading.scrItr.isHalted) return;
		const {fn, idx} = Reading.scrItr.nowScrIdx();
		const key = `${String(idx -1)}:`+ fn;	// 検索時の都合で -1
		if (this.aPage.findIndex(p=> p.key === key) > -1) return;	// 保存済

		if (CmnLib.debugLog) console.log(`📜 %crecodePage === week:${String(week)} lenPage:${String(this.lenPage)} len:${String(this.aPage.length)} POP:${String(this.aPage.at(-1)?.week)}`, 'color:#3B0;');

		if (this.aPage.at(-1)?.week) this.aPage.pop();
		const {max_len} = Reading.cfg.oCfg.log;	// 一定数を保つ

		// 不必要ながら巨大になりがちな情報をダミー値にする
		//	mark はページ移動処理で ReadingState_page.page() での
		//	scrItr.loadFromMark() に渡す。問題ない範囲なら変数をオミットできる
		const mark = Reading.scrItr.nowMark();
		// 履歴は持たせない代わりに、記録した時点の件数と書きかけの項目を控える（#sLogAt で組み直す）
		const aLog = ReadingState.aLogOf(mark.hSave['const.sn.sLog']);
		const lastLog = aLog.pop();
		//	hSave は #mark や保存済みのしおりと共有しているので、書き換えずに作り直す
		mark.hSave = {...mark.hSave, 'const.sn.sLog': '[]'};

		if (this.aPage.push({key, week,
			fn		: <string>Reading.val.getVal('save:const.sn.scriptFn', fn),
			index	: <number>Reading.val.getVal('save:const.sn.scriptIdx', 0),
			mark,
			nLog	: (<number | undefined>mark.hSave['const.sn.sLogDrop'] ?? 0) + aLog.length,
			lastLog,
		}) > max_len) this.aPage = this.aPage.slice(-max_len);
		this.lenPage = this.aPage.length;

		if (CmnLib.debugLog) {
			// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			console.log(`   %clenPage:${String(this.lenPage)} (base=${(<T_RP_layGrp>mark.hPages.base!.fore).sBkFn} 0=${(<T_RP_layGrp>mark.hPages['0']!.fore).sBkFn} mes=${String(
				/color: \w+;/.exec((<T_RP_layTxt>mark.hPages.mes?.fore).txs.cssText)
			)})%c mark:%o`, 'color:#3B0;', '', mark);
			console.table(this.aPage);
		}

		Reading.val.setVal_Nochk('sys', 'const.sn.aPageLog', JSON.stringify(this.aPage));
	}
	static	aLogOf(sLog: unknown) {return <T_LOG[]>JSON.parse(<string | undefined>sLog ?? '[]')}
	static	playbackPage(saPageLog: string, $styPaging: string) {
		this.aPage = <IPageLog[]>JSON.parse(saPageLog);
		this.lenPage = this.aPage.length;
		if (this.posPage >= this.lenPage) this.posPage = this.lenPage -1;
		this.styPaging = $styPaging;
	}

	beginProc() {new ReadingState_proc}
	endProc() {new ReadingState_go}


	// タグ処理
	l(hArg: TArg): boolean {
// console.log(`fn:Reading.ts [l] isKidoku:${Reading.scrItr.isKidoku} isNextKidoku:${Reading.scrItr.isNextKidoku} A:${Reading.auto_enabled} B:${Reading.skip_enabled} C:${Reading.skip_all}`);
		if (! Reading.tagL_enabled) return false;

		ReadingState.recodePage(true);

		if (Reading.auto_enabled) {	// Aスキップ時
			hArg.time = Number(Reading.val.getVal(`sys:sn.auto.msecLineWait${Reading.scrItr.isKidoku ?'_Kidoku' :''}`));
			return this.wait(hArg);
		}
		if (Reading.skip_enabled) {	// Fスキップ時
			if (! Reading.skip_all && ! Reading.scrItr.isNextKidoku) {
				Reading.cancelAutoSkip();	// 未読で停止
			}
			else if ('ps'.includes(String(Reading.val.getVal('sys:sn.skip.mode')))) {
				hArg.time = 50;	// 改行待ち=しない	// 魔法数字、見えるぐらい少し待つ
				return this.wait(hArg);
			}
		}
		// クリック待ちを表示
		if (argChk_Boolean(hArg, 'visible', true)) {
			Reading.layMng.breakLine(hArg);
			Reading.goTxt();
		}

		new ReadingState_wait4Tag(hArg);
		return true;
	}
	p(hArg: TArg): boolean {
// console.log(`fn:Reading.ts [p] isKidoku:${Reading.scrItr.isKidoku} isNextKidoku:${Reading.scrItr.isNextKidoku} A:${Reading.auto_enabled} B:${Reading.skip_enabled} C:${Reading.skip_all}`);
		ReadingState.recodePage();

		if (Reading.auto_enabled) {	// Aスキップ時
			hArg.time = Number(Reading.val.getVal(`sys:sn.auto.msecPageWait${Reading.scrItr.isKidoku ?'_Kidoku' :''}`));
			return this.wait(hArg);
		}
		if (Reading.skip_enabled) {	// Fスキップ時
			if (! Reading.skip_all && ! Reading.scrItr.isNextKidoku) {
				Reading.cancelAutoSkip();	// 未読で停止
			}
			else if ('s' === String(Reading.val.getVal('sys:sn.skip.mode'))) {
				hArg.time = 50;	// 改行待ち=しない	// 魔法数字、見えるぐらい少し待つ
				return this.wait(hArg);
			}
		}
		// クリック待ちを表示
		if (argChk_Boolean(hArg, 'visible', true)) {
			Reading.layMng.breakPage(hArg);
			Reading.goTxt();
		}

		new ReadingState_wait4Tag(hArg);
		return true;
	}
	s(hArg: TArg): boolean {
		ReadingState.recodePage();

		Reading.cancelAutoSkip();
		new ReadingState_wait4Tag(hArg);
		return true;
	}
	wait(hArg: TArg): boolean {
		const time = argChk_Num(hArg, 'time', NaN);	// skip時もエラーは出したい
		if (Reading.skip_enabled) {		// Fスキップ時
			if (! Reading.skip_all && ! Reading.scrItr.isNextKidoku) Reading.cancelAutoSkip();	// 未読で停止
			return false;
		}

		const tw = new Tw({v: 0});	// アニメではなくタイマー代わりなので中身は問わない
		const RPN_WAIT = 'wait';
		const fnc = ()=> {
			tw.stop();
			Reading.notifyEndProc(RPN_WAIT);
		};
		tw.to({v: 1}, time)
		.onComplete(fnc)
		.start();
		ReadingState.#sTw.add(tw);

		const canskip = argChk_Boolean(hArg, 'canskip', true);
		Reading.beginProc(RPN_WAIT, fnc, true, canskip ?fnc :undefined);
		// new ReadingState_wait4Tag(hArg);	// ひとまずイベント待ちはしない方向で
		return true;
	}
	page(hArg: TArg): boolean {
		if (! ('clear' in hArg || 'to' in hArg || 'style' in hArg)) throw 'clear,style,to いずれかは必須です';

		// ページ移動状態中に有効にするグローバルイベントを限定
		const {key, style} = hArg;
		if (key) ReadingState.aKeysAtPaging = key.split(',');

		if (style) {
			ReadingState.styPaging = style;
			Reading.val.setVal_Nochk('save', 'const.sn.styPaging', style);
			return false;
		}

		if (argChk_Boolean(hArg, 'clear', false)) {
			ReadingState.aPage = [];
			ReadingState.lenPage = 0;
			ReadingState.posPage = 0;
			Reading.val.setVal_Nochk('sys', 'const.sn.aPageLog', '[]');
			Reading.val.setVal_Nochk('save', 'const.sn.styPaging', ReadingState.INI_STYPAGE);
			return false;
		}

		return false;
	}


	static	killWaitTw() {
		for (const tw of this.#sTw) tw.kill();
		this.#sTw.clear();
	}

	static	destroy() {
		this.killWaitTw();
		this.#hLocalEvt2Fnc = {};
		this.#hGlobalEvt2Fnc = {};
		this.aPage = [];
		this.lenPage = 0;
		this.posPage = 0;
	}

}

// go 状態
//	通常・タグなどを次々に処理
class ReadingState_go extends ReadingState {
	constructor() {
		super();
		if (CmnLib.debugLog) console.log('📖 => %cReadingState_go', 'color:#3B0;');

		Reading.main.resume();
	}
	override	fire(KeY: string, e: Event) {	// システムボタンなど無効化
		// しおりの復元中の通知は、ここでも捨てない
		if (Reading.isLoading && KeY.startsWith('sn:')) Reading.fireLater(KeY, e);
	}
}

// proc 状態
//	スクリプト・画像・音声ロードなど
class ReadingState_proc extends ReadingState {
	constructor() {
		super();
		if (CmnLib.debugLog) console.log('📖 => %cReadingState_proc', 'color:#3B0;');
	}
	// fire()は基底のまま（オーバーライドで無効化しない）：[wait_tsy canskip=false]のように
	// 「クリックでの読み進め／打ち切りは禁止」の間も、[pause_tsy]用ボタンなど
	// key指定の個別イベント（#hGlobalEvt2Fnc等）はここを通らないと一切発火しなくなる。
	// 直前の[l][p]が足した読み進み用の予約は残っているが、基底fire()が isWait を見て弾く
	// （2026-08-25 [pause_tsy]がproc状態継続中は一切効かない不具合の原因として特定）
}

// wait 状態
//	イベント待ちやクリック待ち
export class ReadingState_wait4Tag extends ReadingState {
	constructor(hArg: TArg) {
		super();
		if (CmnLib.debugLog) console.log('📖 => %cReadingState_wait', 'color:#3B0;');

		// Reading.scrItr.noticeBreak(true);

		let onUserAct: ()=> void;
		const glb = argChk_Boolean(hArg, 'global', true);
		switch (hArg[':タグ名']) {
			case 'wait':	return;	// 予約イベント待ち【しない】

			case 's':
				ReadingState.waitRsvEvent(glb, undefined, true);	// ユーザーイベントに反応しない
				return;

			case 'p':
				onUserAct = ()=> {
					if (argChk_Boolean(hArg, 'er', false)) Reading.hTag.er(hArg);

					//scrItr.turnPage();

					new ReadingState_go;
				};
				break;

			default:	// [wait] 以外は、予約イベント待ちを開始
				onUserAct = ()=> new ReadingState_go;
		}
// console.log(`fn:Reading.ts ${hArg[':タグ名']} 予約イベント待ちを開始`);
		ReadingState.waitRsvEvent(glb, onUserAct);
	}

	override	readonly	isWait	= true;

	override page(hArg: TArg): boolean {
		const ret = super.page(hArg);	// チェックも兼ねて
		const {to} = hArg;
		if (! to) return ret;
		if (ReadingState.lenPage < 2) return false;	// 履歴がたまってない

		switch (to) {
			case 'oldest':
				hArg.to = 'prev';
				ReadingState.posPage = 1;	break;

			case 'newest':
			case 'prev':
				hArg.to = 'prev';
				ReadingState.posPage = ReadingState.lenPage -1;	break;

			// case 'next':		// スルー
			default:	return false;	// ダイアログ確認などするとここを通る
		}

		return ReadingState_page.go(hArg);
	}

}

// page 状態
//	ページ移動中
class ReadingState_page extends ReadingState {
	private	constructor() {
		super();
		if (CmnLib.debugLog) console.log('📖 => %cReadingState_page', 'color:#3B0;');
		//	[s]のページから別の枝へ進むと isPaging は立ったままなので、控えと食い違う時は取り直す
		const now = ReadingState.aLogOf(Reading.val.getVal('save:const.sn.sLog'));
		const drop = Number(Reading.val.getVal('save:const.sn.sLogDrop') ?? 0);
		const off = drop - ReadingState_page.#nDropAll;
		//	項目の分かれ方は演じ直しで変わるので、本文をつないで比べる
		const plain = (a: T_LOG[])=> a.map(v=> v.text ?? '').join('').replace(/<rt>.*?<\/rt>|<[^>]+>|\n/g, '');
		//	本文が空でも、捨てた後（[reset_rec]）なら古い控えは使わない
		if (! Reading.val.getVal('tmp:const.sn.isPaging') || off < 0 || off > 0 && ! plain(now)
		|| ! plain(ReadingState_page.#aLogAll.slice(off)).startsWith(plain(now))) {
			ReadingState_page.#aLogAll = now;
			ReadingState_page.#nDropAll = drop;
		}
		Reading.val.setVal_Nochk('tmp', 'const.sn.isPaging', true);
	}
	static	go(hArg: TArg) {return new ReadingState_page().page(hArg)}

	#isPaging	= true;
	override	get	skip_enabled() {return this.#isPaging}

	// ページ移動に入った時の履歴。ページ記録のしおりは履歴を持たない（recodePage）ので、ここから戻す。
	//	[s]のページを挟むとこの状態は作り直されるので、static に持つ
	static	#aLogAll	: T_LOG[] = [];
	static	#nDropAll	= 0;
	#sLogAt({nLog = 0, lastLog}: IPageLog): string {
		const a = ReadingState_page.#aLogAll.slice(0, Math.max(0, nLog - ReadingState_page.#nDropAll));
		// 控えより古い（[reset_rec]・上限で捨てた）ページは、書きかけの項目も足さない
		if (lastLog?.text && nLog >= ReadingState_page.#nDropAll) a.push(lastLog);
		return JSON.stringify(a);
	}

	override	readonly	isWait	= false;

	override	beginProc() {Reading.main.stop()}
	override	endProc() {Reading.main.resume()}

	// タグ処理
	override	l(hArg: TArg): boolean {
// console.log(`fn:ReadState.ts [l] len:${ReadingState.lenPage} pos:${ReadingState.posPage} isSkipping:${this.#isPaging}`);
		if (! this.#isPaging) return super.l(hArg);	// 基底 ReadingState_go 化

		// ページ末尾ならページ移動終了
		if (ReadingState.posPage === ReadingState.lenPage -1) {
			this.#exit();
			return new ReadingState_go().l(hArg);
		}

		// クリック待ちを表示
		if (argChk_Boolean(hArg, 'visible', true)) Reading.layMng.breakLine(hArg);

		Reading.layMng.setAllStyle2TxtLay(ReadingState.styPaging);
		Reading.goTxt();
		if (! ReadingState.aPage[ReadingState.posPage]?.week) return false;

		ReadingState.waitRsvEvent4Paging();
		return true;
	}
	override	p(hArg: TArg): boolean {
// console.log(`fn:ReadState.ts [p] len:${ReadingState.lenPage} pos:${ReadingState.posPage}`);
		if (! this.#isPaging) return super.p(hArg);	// 基底 ReadingState_go 化

		// ページ末尾ならページ移動終了
		if (ReadingState.posPage === ReadingState.lenPage -1) {
			this.#exit();
			return new ReadingState_go().p(hArg);
		}

		// クリック待ちを表示
		if (argChk_Boolean(hArg, 'visible', true)) Reading.layMng.breakPage(hArg);

		Reading.layMng.setAllStyle2TxtLay(ReadingState.styPaging);
		Reading.goTxt();

		ReadingState.waitRsvEvent4Paging();
		return true;
	}
	override	s(hArg: TArg): boolean {
		new ReadingState_wait4Tag(hArg);
		return true;
	}
	override	wait() {return false}
	override	page(hArg: TArg): boolean {
		const {to, style, clear} = hArg;
		if (style || clear) return false;

		if (CmnLib.debugLog) console.log(`📜 %cpage() pos:${String(ReadingState.posPage)}%c len:${String(ReadingState.lenPage)} to:${String(to)}`, 'color:#3B0;', '');
		switch (to) {
			case 'oldest':
				if (ReadingState.posPage === 0) return false;
				ReadingState.posPage = 0;	break;

			case 'prev':
				if (ReadingState.posPage === 0) return false;
				--ReadingState.posPage;	break;

			case 'next':
				if (ReadingState.posPage === ReadingState.lenPage -1) return false;
				++ReadingState.posPage;	break;

			case 'newest':
				if (ReadingState.posPage === ReadingState.lenPage -1) return false;
				ReadingState.posPage = ReadingState.lenPage -1;	break;

			case 'exit':
				ReadingState.posPage = ReadingState.lenPage -1;	break;

			case 'load':
				ReadingState.lenPage = ReadingState.posPage +1;
				ReadingState.aPage = ReadingState.aPage.slice(0, ReadingState.lenPage);
				this.#exit();
				break;

			default:	throw `属性to「${String(to)}」は異常です`;
		}
		// ページ移動状態を抜ける
		if (ReadingState.posPage === ReadingState.lenPage -1) this.#exit();

		const p = ReadingState.aPage[ReadingState.posPage];
		if (! p) throw `posPage異常:${String(ReadingState.posPage)}`;
		const {fn, index, mark} = p;
		if (CmnLib.debugLog) {
			const m = Reading.scrItr.nowMark();
			const {week} = ReadingState.aPage[ReadingState.posPage] ?? {week: false};
			console.log(`   -- fn:${fn} i:${String(index)
			} pos:${String(ReadingState.posPage)
			} (base=%c${(<T_RP_layGrp>m.hPages.base?.fore).sBkFn
			}%c 0=%c${(<T_RP_layGrp>m.hPages['0']?.fore).sBkFn
			}%c mes=%c${String(
				/color: \w+;/.exec((<T_RP_layTxt>m.hPages.mes?.fore).txs.cssText)
			)}%c) week:${String(week)} A:${String(
				ReadingState.posPage === ReadingState.lenPage -1
			)}\n   styPaging=%c${ReadingState.styPaging}%c\n   mark:%o`, 'background-color:#3B0; color:#000;', '', 'background-color:#B4F; color:#000;', '', 'color:#B68;', '', ReadingState.styPaging, '', mark);
		}
		// 移動先を記録した時点の履歴にする。そのページの本文は演じ直しで足される
		return Reading.scrItr.loadFromMark({fn, index}, {...mark, hSave: {...mark.hSave, 'const.sn.sLog': this.#sLogAt(p), 'const.sn.sLogDrop': ReadingState_page.#nDropAll}});
	}

	#exit() {
		Reading.val.setVal_Nochk('tmp', 'const.sn.isPaging', false);
		this.#isPaging = false;
	}
}



// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class Reading {
	// isNow：打ち切れない待ちでも、予約イベントはすぐ実行する（[wait_tsy]。一時停止ボタンなどのため）
	static	beginProc(proc_id: string, onNotify?: ()=> void, endProc = true, onClickSkip?: ()=> void, isNow = false) {
		if (CmnLib.debugLog) console.log(`📖.beginProc id:%c${proc_id}%c onNotify:${String(onNotify)} endProc:${String(endProc)} onClickSkip:${String(onClickSkip)}`, 'color:#3B0;', '');
		this.#clearProc();
		this.#procID = proc_id;
		this.#isProcLoading = ! onNotify;	// 完了通知型は演出の待ち。それ以外は読み込み
		this.#isHoldProc = Boolean(onNotify) && ! onClickSkip && ! isNow;

		// 通知時コールバック型
		if (onNotify) {
			// notifyEndProc()を呼べば callBack & EndProc する機能
			// 使用者は、処理終了時に notifyEndProc()を呼ぶ義務がある
			const {promise, resolve} = Promise.withResolvers<string>();
			void promise.then((proc_id: string)=> {
				if (CmnLib.debugLog) console.log(`📖.callBack id:%c${proc_id}%c`, 'color:#3B0;', '');
				onNotify();
				if (endProc) this.endProc(proc_id); else this.#clearProc();
			});
			this.#rsNotify = resolve;
		}

		// クリックキャンセル機能
		if (onClickSkip) {
			const fnc = ()=> {
				this.cancelAutoSkip();
				// EVNM_CLICK（'pointerdown'）はここで即座に拾うが、通常の読み進めは
				// EventMng.ts が合成する'click'（pointerup後、ReadingState.fire経由）で
				// 少し遅れて発火する。isFirstFire()を先取りして立てておかないと、
				// 同じ1回のクリック操作から出た'tap'が、この直後に生まれる次の待ち状態
				// （[p]等）をそのまま読み進めてしまう（[wait_tsy]中断で実際に発生を確認）
				ReadingState.isFirstFire();
				onClickSkip();
				if (endProc) this.endProc(proc_id);
			};
			this.#elc.add(this.main.cvs, EVNM_CLICK, (e: PointerEvent)=> {
				e.stopPropagation();
				fnc();
			});
			this.#elc.add(document, EVNM_KEY, (e: KeyboardEvent)=> {
				if (e.isComposing) return; // サポートしてない環境でもいける書き方
				e.stopPropagation();
				fnc();
			});
			this.procWheel4wle(this.#elc, fnc);
		}

		ReadingState.rs.beginProc();
		// main.stop() は外の責任
	}
		static	#clearProc() {
			this.#procID = '';
			this.#isProcLoading = false;
			this.#isHoldProc = false;
			this.#fncHeld = undefined;
			this.#rsNotify = ()=> { /* empty */ };
			this.#elc.clear();
		}
		static	readonly	#elc = new EventListenerCtn;

	static	#rsNotify	: (proc_id: string)=> void	= ()=> { /* empty */ };
	static	notifyEndProc(proc_id: string) {
		if (CmnLib.debugLog) console.log(`📖.notifyEndProc id:%c${proc_id}%c=${String(this.#procID === proc_id)}`, 'color:#3B0;', '');
		if (this.#procID !== proc_id) return;

		this.#rsNotify(proc_id);
	}

	static	endProc(proc_id: string) {
		if (CmnLib.debugLog) console.log(`📖.endProc id:%c${proc_id}%c=${String(this.#procID === proc_id)}`, 'color:#3B0;', '');
		if (this.#procID !== proc_id) return;

		const fnc = this.#fncHeld;
		if (fnc) {	// 待ちの間に受けた予約があれば、次のタグへ進まずそちらを実行する
			this.#clearProc();
			fnc();
			return;
		}

		ReadingState.rs.endProc();
		this.#clearProc();
	}
	// 飛ばせない待ち（canskip=false）の間の予約は、待ちが明けてから実行する。
	//	受けるのは1回だけ（[call]を重ねると戻り先が壊れる）
	static	#isHoldProc	= false;
	static	#fncHeld	: (()=> void) | undefined;
	static	get	isHolding() {return this.#isHoldProc}
	static	get	isHeldFull() {return this.#fncHeld !== undefined}
	static	holdUntilWaitEnd(fnc: ()=> void): boolean {
		if (! this.#isHoldProc) return false;

		this.#fncHeld ??= fnc;
		return true;
	}
		static	#procID	= '';
		static	get procID() {return `RP_${this.scrItr.scriptFn}:${String(this.scrItr.idxToken)}_`}


	// 予約イベントで飛ぶときは、中断した演出の待ち（打ち切れる物と[wait_tsy]）を取り消す。残すと、後で完了して
	//	飛び先の[s]を越えたり、[wait]どうしは識別子が同じなので飛び先の待ちを終わらせる。
	//	[call]は[return]で待ちタグを実行し直すので、待ち直しになる。ただし[ws][wf]は
	//	SndBuf が待ち中の状態のままなので、実行し直しても待たずに先へ進む
	static	cancelWaitProc() {
		if (this.isLoading) return;	// 読み込みは完了させる

		this.#clearProc();
		ReadingState.killWaitTw();
	}

	static	fire(KeY: string, e: Event, cancelAutoSkip = false) {
		if (cancelAutoSkip) this.cancelAutoSkip();
		// 飛び先の誤りで例外が出ても落とす。残ると、次の Enter キーなどが捨てられる
		try {ReadingState.rs.fire(KeY, e)}
		catch (err) {ReadingState.resetFired(); throw err}
	}

	static	get	isSkipping() {return ReadingState.rs.skip_enabled}
	// 押しっぱなしも含めた早送り中か
	static	get	isFastReading() {return this.evtMng.isSkipping}
	static	get	isWait() {return ReadingState.rs.isWait}	// 予約イベントの発生待ち中か

	static	#isProcLoading	= false;
	static	isRestoring		= false;	// しおりの復元中（beginProc()を使わない読み込み）
	static	get	isLoading() {return this.#isProcLoading || this.isRestoring}


		static	tagL_enabled	= true;		// 頁末まで一気に読み進むか(l無視)
		static	skip_all		= false;	// falseなら既読のみをスキップ
		static	skip_enabled	= false;	// 次の選択肢(/未読)まで進むが有効か
		static	auto_enabled	= false;	// 自動読みすすみモードかどうか


	static	cfg		: Config;
	static	hTag	: T_HTag;
	static	main	: T_Main;
	static	val		: T_Variable;
	static	scrItr	: ScriptIterator;
	static	layMng	: LayerMng;
	static	goTxt = ()=> { /* empty */ };
	static	get needGoTxt() {return this.layMng.needGoTxt}
	static	evtMng	: EventMng;
	static	sndMng	: SoundMng;
	static	procWheel4wle	: (elc: EventListenerCtn, onIntr: ()=> void)=> void;

	static	fcs		: FocusMng;

	static	init(cfg: Config, hTag: T_HTag, main: T_Main, val: T_Variable, scrItr: ScriptIterator, layMng: LayerMng, evtMng: EventMng, sndMng: SoundMng, procWheel4wle: (elc: EventListenerCtn, onIntr: ()=> void)=> void) {
		this.cfg = cfg;
		this.hTag = hTag;
		this.main = main;
		this.val = val;
		this.scrItr = scrItr;
		this.layMng = layMng;
		this.goTxt = ()=> layMng.goTxt();
		this.evtMng = evtMng;
		this.sndMng = sndMng;
		this.procWheel4wle = procWheel4wle;

		val.defTmp('sn.tagL.enabled', ()=> this.tagL_enabled);
		val.defValTrg('tmp:sn.tagL.enabled', (_, v)=> {this.tagL_enabled = String(v) !== 'false'});
		val.defTmp('sn.skip.all', ()=> this.skip_all);
		val.defValTrg('tmp:sn.skip.all', (_, v)=> {this.skip_all = String(v) !== 'false'});
		val.defTmp('sn.skip.enabled', ()=> this.skip_enabled);
		val.defValTrg('tmp:sn.skip.enabled', (_, v)=> {this.skip_enabled = String(v) !== 'false'});
		val.defTmp('sn.auto.enabled', ()=> this.auto_enabled);
		val.defValTrg('tmp:sn.auto.enabled', (_, v)=> {this.auto_enabled = String(v) !== 'false'});

		hTag.l			= o=> ReadingState.rs.l(o);		// 行末クリック待ち
		hTag.p			= o=> ReadingState.rs.p(o);		// 改ページクリック待ち
		hTag.s			= o=> ReadingState.rs.s(o);		// 停止する
		hTag.wait		= o=> ReadingState.rs.wait(o);	// ウェイトを入れる
		hTag.waitclick	= o=> ReadingState.rs.s(o);		// クリックを待つ
		hTag.page		= o=> ReadingState.rs.page(o);	// ページ移動

		new ReadingState_proc;
		hTag.jump({fn: 'main'});
	}
	static	setFcs(fcs: FocusMng) {this.fcs = fcs}

	// 読み込み中の通知は、少し後で発火し直す
	static	readonly	#hTmLater = new Map<string, ReturnType<typeof setTimeout>>;
	static	fireLater(KeY: string, e: Event) {
		if (this.#hTmLater.has(KeY)) return;	// 同じ通知は、まとめて1回

		this.#hTmLater.set(KeY, setTimeout(()=> {
			this.#hTmLater.delete(KeY);
			this.fire(KeY, e);
		}, 50));
	}

	static	destroy() {
		for (const tm of this.#hTmLater.values()) clearTimeout(tm);
		this.#hTmLater.clear();
		this.#clearProc();
		this.isRestoring = false;
		ReadingState.destroy();
	}

	static	cancelAutoSkip() {
		if (! this.tagL_enabled) {	// 頁末まで一気に読み進むか(l無視)
			this.tagL_enabled = true;
			this.val.setVal_Nochk('tmp', 'sn.tagL.enabled', true);
		}

		if (this.skip_enabled) {		// 次の選択肢(/未読)まで進むが有効か
			this.skip_enabled = false;
			this.val.setVal_Nochk('tmp', 'sn.skip.enabled', false);
		}
		if (this.auto_enabled) {		// 自動読みすすみモードかどうか
			this.auto_enabled = false;
			this.val.setVal_Nochk('tmp', 'sn.auto.enabled', false);
		}
	}

}
