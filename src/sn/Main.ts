/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2018-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {CmnLib, argChk_Boolean, parseColor, ShownError} from './CmnLib';
import type {T_HTag, TArg} from './Grammar';
import type {T_Main, Scope, T_VAL_BSNU, T_VAL_DATA} from './CmnInterface';
import type {SysBase} from './SysBase';
import {DebugMng} from './DebugMng';
import {Reading} from './Reading';
import {Config} from './Config';
import {splitAmpersand, tagToken2Name_Args, numLF} from './Grammar';
import type {ScriptIterator} from './ScriptIterator';
import type {LayerMng} from './LayerMng';
import type {EventMng} from './EventMng';

import {type IApplicationOptions, Application, utils} from 'pixi.js';


const	SN_ID	= 'skynovel';


export class Main implements T_Main {
	static	async generate(sys: SysBase): Promise<Main> {
		utils.skipHello();

		const m = new Main(sys);
		await m.#init()
		.catch((e: unknown)=> {
			console.error('Main.generate err e:%o', e);
			sys.setTitleInfo(e instanceof Error ? e.message : String(e));
				// ここで失敗すると[title]タグまで到達しないため#main_titleは空のまま。
				//	setTitleInfo()に渡ったエラー内容がそのままdocument.titleに出る
		});

		return m;
	}


	cvs			: HTMLCanvasElement;

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
	#hTag		: T_HTag		= Object.create(null);	// タグ処理辞書

	#scrItr		: ScriptIterator;
	#layMng		: LayerMng;
	#evtMng		: EventMng;

	#aDest		: (()=> void)[]	= [];	// 解放処理。後から積んだ順に呼ぶ（SafariにDisposableStackが無いので使わない）


	private constructor(private readonly sys: SysBase) {}

	async #init() {
		const cfg = await Config.generate(this.sys);
		this.sys.setMain(this, cfg);

		const hApp: IApplicationOptions = {
			width			: cfg.oCfg.window.width,
			height			: cfg.oCfg.window.height,
			backgroundColor	: parseColor(String(cfg.oCfg.init.bg_color)),
				// このString()は後方互換性のため必須
			resolution		: globalThis.devicePixelRatio,
		};

		const cvs = <HTMLCanvasElement | null>document.getElementById(SN_ID);
		if (cvs) {
			const clone_cvs = <HTMLCanvasElement>cvs.cloneNode(true);
			clone_cvs.id = SN_ID;
			hApp.view = cvs;
			// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			const p = cvs.parentNode!;
			this.#aDest.unshift(()=> p.appendChild(clone_cvs));
		}
		else {	// 自動的に作ってくれるが、どうも appendChild に遅延があるので
			const c = document.createElement('canvas');
			c.id = SN_ID;
			hApp.view = c;
			document.body.appendChild(c);
			this.#aDest.unshift(()=> c.remove());	// destroy()で先に外していても例外にしない
		}

		const app = new Application(hApp);
		this.#aDest.unshift(()=> {
			utils.clearTextureCache();
			this.sys.destroy();
			app.destroy(false);	// remove canvas from DOM が非同期なのでウチがやる
		});

		// PIXI のアクセシビリティ機能は、Tab キーが押されると canvas 全体を覆う空の DIV
		//	（物理ピクセル寸法。表示倍率2倍なら 2048×1536）を body へ足す。このエンジンは
		//	accessible を使わないので無益なうえ、body のスクロール範囲を最大 768px 広げ、
		//	focus() 等で画面ごとずれる土台になる。先に外す（renderer 破棄時の二重 destroy を避けて削除）
		//	（pixi.js 6.5.x の renderer.plugins.accessibility が前提。更新で名前や仕組みが変わると
		//	この処理は何もしなくなるので、更新時は Tab 押下後の body.scrollHeight を確かめること）
		const {plugins} = app.renderer;
		const acc = <{destroy: ()=> void} | undefined>plugins.accessibility;
		if (acc) {
			acc.destroy();
			delete plugins.accessibility;
		}

		this.cvs = app.view;
		this.cvs.id = SN_ID +'_act';
		if (! cvs) document.body.appendChild(this.cvs);

		// DOM オーバーレイ（PlgLayer.htm / TxtStage）の z-index の基準面。canvas を
		//	positioned・z-index:0 にして、その上へ childIndex(1..) 順に重ねる。
		//	ギャラリー埋め込み等で既に指定がある場合は尊重して触らない（位置は動かさない）
		const csCvs = getComputedStyle(this.cvs);
		if (csCvs.position === 'static') this.cvs.style.position = 'relative';
		if (csCvs.zIndex === 'auto') this.cvs.style.zIndex = '0';
		// インラインの canvas は baseline に揃うので、下に文字の下端ぶんの隙間（約5〜6px。表示倍率の丸めで
		//	4.67px など）ができ、body が canvas より高くなる。body は overflow:hidden でも
		//	プログラムからはスクロールでき、フレーム内の focus() や scrollIntoView() で
		//	ゲーム画面ごと上へずれて、しおりのサムネイルの最下部に帯が出る。
		//	display:block にすると text-align による中央寄せが効かなくなるので、揃え位置だけ変える
		if (csCvs.verticalAlign === 'baseline') this.cvs.style.verticalAlign = 'top';


		const cc = document.createElement('canvas').getContext('2d');
		if (! cc) throw '#init cc err';
		CmnLib.cc4ColorName = cc;

		const [{Variable}, {PropParser}, {SoundMng}, {ScriptIterator}, {LayerMng}, {EventMng}, {Button}] = await Promise.all([
			import('./Variable'),
			import('./PropParser'),
			import('./SoundMng'),
			import('./ScriptIterator'),
			import('./LayerMng'),
			import('./EventMng'),
			import('./Button'),
		]);

		Button.init(cfg);

		// 変数
		const val = new Variable(this.sys, cfg, this.#hTag);
		const prpPrs = new PropParser(val, cfg.oCfg.init.escape);
		this.#setVal_Nochk = (scope, nm, v, autocast)=> val.setVal_Nochk(scope, nm, v, autocast);
		this.#getValAmpersand = v=> prpPrs.getValAmpersand(v);
		this.#parse = s=> prpPrs.parse(s);

		// システム
		await Promise.allSettled(this.sys.init(this.#hTag, app, val));	// 変数準備完了

		// ＢＧＭ・効果音
		const sndMng = new SoundMng(cfg, this.#hTag, val, this, this.sys);
		this.#aDest.unshift(()=> sndMng.destroy());

		// 条件分岐、ラベル・ジャンプ、マクロ、しおり
		this.#scrItr = new ScriptIterator(cfg, this.#hTag, this, val, prpPrs, sndMng, this.sys);
		this.#aDest.unshift(()=> this.#scrItr.destroy());

		// デバッグ・その他
		const dbgMng = new DebugMng(this.sys, this.#hTag, this.#scrItr);
		this.#aDest.unshift(()=> dbgMng.destroy());
		this.errScript = (mes, isThrow = true)=> {
			this.stop();
			DebugMng.myTrace(mes);
			if (CmnLib.debugLog) console.log('🍜 SKYNovel err!');
			if (isThrow) throw new ShownError(mes);	// 受けた側で、もう一度表示しない
		}

		// レイヤ共通、文字レイヤ、画像レイヤ
		this.#layMng = new LayerMng(cfg, this.#hTag, app, val, this, this.#scrItr, this.sys, sndMng, prpPrs);
		this.#aDest.unshift(()=> this.#layMng.destroy());

		// イベント
		this.#evtMng = new EventMng(cfg, this.#hTag, app, this, this.#layMng, val, sndMng, this.#scrItr, this.sys);
		this.#aDest.unshift(()=> this.#evtMng.destroy());
		this.#isReady = true;

		this.#aDest.unshift(()=> {
			this.stop();
			this.#isLoop = false;

			const fncDummy = ()=> true;
			for (const key in this.#hTag) this.#hTag[<keyof T_HTag>key] = fncDummy;
		});
	}


	destroy() {
		this.resume = this.destroy = ()=> { /* empty */ };	// destroy()連打対策

		this.cvs.parentElement?.removeChild(this.cvs);
			// （ギャラリーで）document.body はエラーになる
		// 一つが例外を投げても残りは解放し、最初の例外はあとで投げ直す
		const aErr: unknown[] = [];
		for (const f of this.#aDest) try {f()} catch (e) {aErr.push(e)}
		this.#aDest = [];
		for (const e of aErr.slice(1)) console.error(e);
		if (aErr.length > 0) throw aErr[0];
	}


	errScript: (mes: string, isThrow?: boolean)=> void = ()=> { /* empty */ }


	resumeByJumpOrCall(hArg: TArg) {
		if (hArg.url) {
			this.#hTag.navigate_to(hArg);
			// 演出や読み込みの待ちの間は戻さない（明けた後に、待ちタグをもう一度実行してしまう）
			if (Reading.isWait) this.#scrItr.jumpJustBefore();
			return;
		}

		// 飛ばせない待ちの間なら、明けてから。待ちは終わっているので[return]は次のタグへ戻す
		if (Reading.holdUntilWaitEnd(()=> {
			try {this.#jumpOrCall(hArg, false)}
			catch (e) {this.#errCaught('予約イベント例外', e)}
		})) return;

		Reading.cancelWaitProc();
		this.#jumpOrCall(hArg, true);
	}
	#jumpOrCall(hArg: TArg, isRerun: boolean) {
		// eslint-disable-next-line @typescript-eslint/no-base-to-string
		this.#setVal_Nochk('tmp', 'sn.eventArg', String(hArg.arg ?? ''));
		this.#setVal_Nochk('tmp', 'sn.eventLabel', hArg.label ?? '');
// console.log(`📜 %cresumeByJumpOrCall:%o`, 'color:#3B0;', hArg);
		if (argChk_Boolean(hArg, 'call', false)) {
			if (isRerun) this.#scrItr.subIdxToken();	// 「コール元の次」に進めず、「コール元」に戻す
			if (this.#hTag.call(hArg)) return;
		}
		else {
			if (this.#scrItr.jumpByRsv(hArg)) return;
		}
		this.resume();
	}
		#setVal_Nochk = (_scope: Scope, _nm: string, _val: T_VAL_BSNU, _autocast = false)=> { /* empty */ }

	// 初期化（動的import待ち）の途中は、各Mngがまだ無い。
	//	この間にデバッガ切断などで resume() が呼ばれても、何もしない（初期化後の起動は別経路）
	#isReady = false;
	resume() {
		if (! this.#isReady) return;
// console.log(`📜🟢 resume!`);
		// スクリプトが動くとき、ブレイクマークなど消去
		this.#layMng.clearBreak();
		this.#scrItr.noticeBreak(false);
		this.#evtMng.hideHint();

		queueMicrotask(()=> {void this.#main()});
	}
	readonly stop = ()=> {
// console.log(`📜🔴 stop!`);
		this.#scrItr.noticeBreak(true);
	};

	setLoop(isLoop: boolean, mes = '') {
		///console.log('setLoop:'+ (isLoop ?'resume!' :'stop!') +' mes:'+ mes);
		// eslint-disable-next-line no-cond-assign
		if (this.#isLoop = isLoop) this.resume(); else this.stop();
		this.sys.setTitleInfo(mes ?` -- ${mes}中` :'');
	}
	// oxlint-disable-next-line no-unused-private-class-members
	#isLoop = true;

	// 受けた例外の表示。表示済みの物は繰り返さない
	#errCaught(hd: string, e: unknown) {
		if (e instanceof ShownError) return;
		// '{ET}'はタイトルとダンプに表示済みで、コンソールには出ていない
		if (String(e).startsWith('{ET}')) {
			this.stop();	// [dump_script]の表示へ、停止位置を知らせる
			console.error(`${hd} ${String(e)}`);
			return;
		}

		this.errScript(`${hd} ${
			e instanceof Error ?`mes=${e.message}(${e.name})` :String(e)
		}`, false);
	}

	//MARK: メイン処理（シナリオ解析）
	async #main() {
		let errHd = '';
		try {
			while (this.#isLoop) {
				let token = this.#scrItr.nextToken();
				if (! token) return;	// 初期化前に終了した場合向け

				const uc = token.charCodeAt(0);	// TokenTopUnicode
				// \t タブ
				if (uc === 9) continue;
				// \n 改行
				if (uc === 10) {this.#scrItr.addLineNum(token.length); continue}
				// [ タグ開始
				if (uc === 91) {
					errHd = 'タグ開始';
					if (this.#scrItr.isBreak(token)) return;

					const [tag_name, args] = tagToken2Name_Args(token);
					errHd = `[${tag_name}]例外`;

					const cl = numLF(token);
					if (cl > 0) this.#scrItr.addLineNum(cl);
					if (await this.#scrItr.タグ解析(
						tag_name, args
					)) {this.stop(); return}
					continue;
				}
				// & 変数操作・変数表示
				// an時代・瀬戸愛羅さんより https://famibee.blog.fc2.com/blog-entry-245.html
				if (uc === 38) {
					if (! token.endsWith('&')) {
						errHd = '変数計算';
						if (this.#scrItr.isBreak(token)) return;
						const o = splitAmpersand(token.slice(1));
						o.name = this.#getValAmpersand(o.name);
						o.text = String(this.#parse(o.text));
						this.#hTag.let(o);
						continue;
					}

					errHd = '変数操作';
					if (token.charAt(1) === '&') throw new Error('「&表示&」書式では「&」指定が不要です');
					token = String(this.#parse( token.slice(1, -1) ));
						// -> 文字表示 へ
				}
				// ; コメント
				else if (uc === 59) continue;
				// * ラベル
				else if (uc === 42 && token.length > 1) continue;

				// 文字表示
				errHd = '文字表示';
				this.#layMng.setNormalChWait();
				const tl = this.#layMng.currentTxtlayForeNeedErr;
				tl.tagCh(token);
			}
		} catch (e) {
			this.#errCaught(errHd, e);
		}
	}
		#getValAmpersand	= (_v: string)=> '';
		#parse				: (_s: string)=> T_VAL_DATA;

}
