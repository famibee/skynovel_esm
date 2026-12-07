/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2018-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {CmnLib, type IEvtMng, argChk_Boolean, argChk_Num, path4Frm} from './CmnLib';
import {CmnTween} from './CmnTween';
import type {T_HTag, TArg} from './Grammar';
import type {T_Variable, T_Main, T_GetFrm} from './CmnInterface';
import type {SysBase} from './SysBase';
import type {Config} from './Config';
import {SEARCH_PATH_ARG_EXT} from './ConfigBase';
import {Reading} from './Reading';

import {type Application, Loader, LoaderResource} from 'pixi.js';


// [add_frame] の iframe の z-index 基準。PlgLayer.htm / TxtStage はレイヤの childIndex
//	（1.. の小さい値）を z-index に使うので、iframe は従来どおり最前面を保つよう十分大きく採る。
//	[frame index=] で 1000 未満を明示指定していた既存プロジェクトは iframe 同士の相対順が
//	変わりうるが、index はほぼ iframe 同士の並べ替え用途なので影響は小さいと判断
const Z_FRAME_BASE = 1000;


export class FrameMng implements T_GetFrm {
	static	#cfg	: Config;
	static	#sys	: SysBase;
	static	#main	: T_Main;
	static	init(cfg: Config, sys: SysBase, main: T_Main): void {
		FrameMng.#cfg = cfg;
		FrameMng.#sys = sys;
		FrameMng.#main = main;
	}

	constructor(hTag: T_HTag, private readonly appPixi: Application, private readonly val: T_Variable) {
		//	HTMLフレーム
		hTag.add_frame		= o=> this.#add_frame(o);	// フレーム追加
		hTag.let_frame		= o=> this.#let_frame(o);	// フレーム変数を取得
		hTag.set_frame		= o=> this.#set_frame(o);	// フレーム変数に設定
		hTag.frame			= o=> this.#frame(o);		// フレームに設定
		hTag.tsy_frame		= o=> this.#tsy_frame(o);	// フレームをトゥイーン開始
	}

	#evtMng	: IEvtMng;
	setEvtMng(evtMng: IEvtMng) {this.#evtMng = evtMng}

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
	#hIfrm	: {[id: string]: HTMLIFrameElement} = Object.create(null);
	readonly	#hOffFrmEvt	= new Map<string, ()=> void>();
	#aElmFrm	: HTMLIFrameElement[]	= [];	// 読込中のものを含む全 iframe
	#destroyed	= false;
	destroy() {
		this.#destroyed = true;
		for (const f of this.#aElmFrm) f.remove();
		this.#aElmFrm = [];
		// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
		this.#hIfrm = Object.create(null);

		// static なので放置すると Main を作り直しても Blob が残り続ける。
		// iframe ごと除去した後なので、ここでの revoke は安全
		for (const u of Object.values(FrameMng.#hEncImgOUrl)) {
			if (u.startsWith('blob:')) URL.revokeObjectURL(u);
		}
		FrameMng.#hEncImgOUrl	= {};
		FrameMng.#hARetImg		= {};
	}

	hideAllFrame() {	// （表示・非表示を保存しつつ）すべて非表示に
		for (const [id, {style}] of Object.entries(this.#hIfrm)) {
			this.#hIfrmVisibleBk[id] = style.display !== 'none';
			style.display = 'none';
		}
	}
	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
	#hIfrmVisibleBk: {[id: string]: boolean} = Object.create(null);
	restoreAllFrame() {	// 保存していた表示・非表示を回復
		for (const [id, v] of Object.entries(this.#hIfrmVisibleBk)) {
			const f = this.#hIfrm[id];
			if (f) f.style.display = v ?'inline' :'none';
		}
		// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
		this.#hIfrmVisibleBk = Object.create(null);
	}

	//	HTMLフレーム
	// フレーム追加
	#add_frame(hArg: TArg) {
		const {id, src, alpha: a=1, scale_x: sx=1, scale_y: sy=1, rotate: r=0,} = hArg;
		if (! id) throw 'idは必須です';
		if (! src) throw 'srcは必須です';
		const vn = 'const.sn.frm.'+ id;
		if (this.val.getVal(`tmp:${vn}`)) throw `frame【${id}】はすでにあります`;

		const v = argChk_Boolean(hArg, 'visible', true);
		const b_color = hArg.b_color ?` background-color: ${hArg.b_color};` :'';
		const rct = this.#rect(hArg);
		// 【sandbox="allow-scripts allow-same-origin"】は必要なのに警告が出るので削除
		FrameMng.#main.cvs.insertAdjacentHTML('beforebegin', `<iframe id="${id}" style="opacity: ${String(a)}; ${b_color} position: absolute; left:${
			String(FrameMng.#sys.ofsLeft4elm +rct.x *FrameMng.#sys.cvsScale)
		}px; top: ${
			String(FrameMng.#sys.ofsTop4elm +rct.y *FrameMng.#sys.cvsScale)
		}px; z-index: ${String(Z_FRAME_BASE)}; border: 0px; overflow: hidden; display: ${
			v ?'inline' :'none'
		}; transform: scale(${String(sx)}, ${String(sy)}) rotate(${
			String(r)}deg);" width="${
			String(rct.width *FrameMng.#sys.cvsScale)
		}" height="${
			String(rct.height *FrameMng.#sys.cvsScale)
		}"></iframe>`);
		this.#aElmFrm.push(<HTMLIFrameElement>FrameMng.#main.cvs.previousElementSibling);

		const RPN_ADD_FRAME = Reading.procID +`add_frame id:${id}`;
		// 例外になりうるので beginProc() より前に。後だと読み込み中のまま入力が捨てられ続ける
		const url = FrameMng.#cfg.searchPath(src, SEARCH_PATH_ARG_EXT.HTML);
		Reading.beginProc(RPN_ADD_FRAME);
		const ld = (new Loader)
		.add({name: src, url, xhrType: LoaderResource.XHR_RESPONSE_TYPE.TEXT});
		if (FrameMng.#sys.arg.crypto) ld.use(
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			(res, next)=> void FrameMng.#sys.dec(res.extension, res.data)
			.then(r=> {
				res.data = r;
				next();
			})
			.catch((e: unknown)=> {
				FrameMng.#main.errScript(`[add_frame]Html ロード失敗です src:${res.name} ${String(e)}`, false);
				next();
			})
		);
		ld.load((_ldr, hRes)=> {
			if (this.#destroyed) return;

			const f = <HTMLIFrameElement>document.getElementById(id);
			this.#hIfrm[id] = f;
			this.#hDisabled[id] = false;

			const path_parent = url.slice(0, url.lastIndexOf('/') +1);
			f.srcdoc = String(hRes[src]?.data)	// .src はふりーむで問題発生
			.replace('sn_repRes();', '')	// これはいずれやめる
			.replaceAll(
				/\s(?:src|href)=(["'])(\S+?)\1/g,	// 【\s】が大事、data-src弾く
				(m, br: string, v: string)=> m.replace(br + v + br, ()=> br + path4Frm(v, path_parent) + br)
			);

			if (f.srcdoc.includes('true/*WEBP*/;')) f.srcdoc = f.srcdoc.replaceAll(
				/data-src="(.+?\.)(?:jpe?g|png)/g,
				(_, p1: string)=> `data-src="${p1}webp`
			);

			let isFirst = true;
			// 組み込み変数。フレーム内のページ遷移でも onload が来るので、[frame]で変えた値を
			//	[add_frame]時点へ戻さないよう、初回だけ設定する
			const initVal = ()=> {
				isFirst = false;
				Reading.endProc(RPN_ADD_FRAME);

				this.val.setVal_Nochk('tmp', vn, true);
				this.val.setVal_Nochk('tmp', vn +'.alpha', a);
				this.val.setVal_Nochk('tmp', vn +'.x', rct.x);
				this.val.setVal_Nochk('tmp', vn +'.y', rct.y);
				this.val.setVal_Nochk('tmp', vn +'.scale_x', sx);
				this.val.setVal_Nochk('tmp', vn +'.scale_y', sy);
				this.val.setVal_Nochk('tmp', vn +'.rotate', r);
				this.val.setVal_Nochk('tmp', vn +'.width', rct.width);
				this.val.setVal_Nochk('tmp', vn +'.height', rct.height);
				this.val.setVal_Nochk('tmp', vn +'.visible', v);
			};
			f.onload = ()=> {	// 一度変数に入れてここで設定するのはFirefox対応。ifrm.onloadが二度呼ばれる！
				if (isFirst) initVal();

				// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
				const win = f.contentWindow!;
				// 前の文書の分は外す（遷移のたびに溜まるのと、同じ文書への二重登録を防ぐ）
				this.#hOffFrmEvt.get(id)?.();
				this.#hOffFrmEvt.delete(id);
				// 別オリジンへ遷移した文書は触れない。SVG などは body が無い
				if (! f.contentDocument?.body) return;

				this.#hOffFrmEvt.set(id, this.#evtMng.resvFlameEvent(<HTMLBodyElement>win.document.body));
				// 遷移先の部品にも[frame disabled=true]を効かせる
				if (this.#hDisabled[id]) this.#setDisabled(f, true);
				// sn_repRes()をコール。引数は画像ロード処理差し替えメソッド
				// eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-explicit-any
				(<any>win).sn_repRes?.((i: HTMLImageElement)=> FrameMng.#loadPic2Img(i.dataset.src ?? '', i));
			};
		});
		return true;
	}
	#hDisabled	: {[id: string]: boolean}	= {};
	#setDisabled(f: HTMLIFrameElement, d: boolean) {
		const b = f.contentDocument?.body;
		if (! b) return;	// 別オリジンへ遷移した文書は触れない

		for (const e of [
			...Array.from(b.getElementsByTagName('input')),
			...Array.from(b.getElementsByTagName('select')),
			...Array.from(b.getElementsByTagName('button')),
			...Array.from(b.getElementsByTagName('textarea')),
		]) e.disabled = d;
	}
	// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
	getFrmDisabled(id: string): boolean {return this.#hDisabled[id]!}
	#rect(hArg: TArg): DOMRect {
		const a = {...hArg};
		return new DOMRect(
			argChk_Num(a, 'x', 0),
			argChk_Num(a, 'y', 0),
			argChk_Num(a, 'width', CmnLib.stageW),
			argChk_Num(a, 'height', CmnLib.stageH),
		);
	}

	static	#loadPic2Img(src: string, img: HTMLImageElement, onload?: (img2: HTMLImageElement)=> void) {
		const oUrl = this.#hEncImgOUrl[src];
		if (oUrl) {
			img.src = oUrl;
			if (onload) img.onload = ()=> onload(img);
			return;
		}

		const aImg = this.#hARetImg[src];
		if (aImg) {aImg.push(img); return}	// load 終了前の駆け込み対応
		this.#hARetImg[src] = [img];

		const [srcNoPrm='', Prm=''] = src.split('?');
		const path = FrameMng.#cfg.searchPath(srcNoPrm, SEARCH_PATH_ARG_EXT.SP_GSM);
		const ld2 = (new Loader)
		.add({name: src, url: path, xhrType: LoaderResource.XHR_RESPONSE_TYPE.BUFFER,});

		// === vite-electron 用コード ===
		if (FrameMng.#sys.use4ViteElectron(src, path, ld2, FrameMng.#main)) { /* empty */ }
		else
		if (FrameMng.#sys.arg.crypto && path.endsWith('.bin')) ld2.use((res, next)=> {
			if (res.extension !== 'bin') {next(); return}

			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			void FrameMng.#sys.decAB(res.data)
			.then(r=> {
				res.data = r;
				if (r instanceof HTMLImageElement) {
					res.type = LoaderResource.TYPE.IMAGE;

					// これをすると二度目のフレーム画面表示で画像が壊れる
					// next();
					// URL.revokeObjectURL(r.src);
					// return;
				}
				next();
			})
			.catch((e: unknown)=> {
				FrameMng.#main.errScript(`FrameMng loadPic ロード失敗です fn:${res.name} ${String(e)}`, false)
				next();
			});
		});
		ld2.load((_ldr, hRes)=> {
			for (const [s2, {data: {src}}] of Object.entries(hRes)) {
				// eslint-disable-next-line @typescript-eslint/restrict-plus-operands
				const u2 = this.#hEncImgOUrl[s2] = src + (
					// eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
					src.startsWith('blob:') || src.startsWith('data:')
					?'' :Prm ? '?'+ Prm: ''
				);
				const ri = this.#hARetImg[s2];
				if (ri) for (const i of ri) {
					i.src = u2;
					if (onload) i.onload = ()=> onload(i);
				}
				// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
				delete this.#hARetImg[s2];
			//	URL.revokeObjectURL(u2);// 画面遷移で毎回再生成するので
			}
		});
	}
	static	#hARetImg		: {[src: string]: HTMLImageElement[]}	= {};
	static	#hEncImgOUrl	: {[src: string]: string}				= {};


	cvsResize() {	// NOTE: フォントサイズはどう変更すべきか
		for (const [id, f] of Object.entries(this.#hIfrm)) {
			const vn = 'const.sn.frm.'+ id;
			const x = Number(this.val.getVal(vn +'.x'));
			const y = Number(this.val.getVal(vn +'.y'));
			const w = Number(this.val.getVal(vn +'.width'));
			const h = Number(this.val.getVal(vn +'.height'));
			f.style.left = `${String(
				FrameMng.#sys.ofsLeft4elm +x *FrameMng.#sys.cvsScale
			)}px`;
			f.style.top  = `${String(
				FrameMng.#sys.ofsTop4elm  +y *FrameMng.#sys.cvsScale
			)}px`;
			f.width = String(w *FrameMng.#sys.cvsScale);
			f.height = String(h *FrameMng.#sys.cvsScale);
		}
	}

	// フレーム変数を取得
	#let_frame(hArg: TArg) {
		const {id, var_name} = hArg;
		if (! id) throw 'idは必須です';
		const f = <HTMLIFrameElement | null>document.getElementById(id);
		if (! f) throw `id【${id}】はフレームではありません`;
		const vn = 'const.sn.frm.'+ id;
		if (! this.val.getVal(`tmp:${vn}`)) throw `frame【${id}】が読み込まれていません`;
		if (! var_name) throw 'var_nameは必須です';

		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		const win = f.contentWindow!;
		if (! Object.hasOwn(win, var_name)) throw `frame【${id}】に変数/関数【${var_name}】がありません。変数は var付きにして下さい`;

		// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
		const v = win[<keyof Window>var_name];
		// var変数 / 関数実行の戻り値 -> 組み込み変数
		this.val.setVal_Nochk(
			'tmp',
			vn +'.'+ var_name,
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call
			argChk_Boolean(hArg, 'function', false) ?v() :v
		);

		return false;
	}

	// フレーム変数に設定
	#set_frame(hArg: TArg) {
		const {id, var_name, text} = hArg;
		if (! id) throw 'idは必須です';
		const f = <HTMLIFrameElement | null>document.getElementById(id);
		if (! f) throw `id【${id}】はフレームではありません`;
		const vn = 'const.sn.frm.'+ id;
		if (! this.val.getVal(`tmp:${vn}`)) throw `frame【${id}】が読み込まれていません`;
		if (! var_name) throw 'var_nameは必須です';
		if (! text) throw 'textは必須です';

		// -> 組み込み変数
		this.val.setVal_Nochk('tmp', vn +'.'+ var_name, text);

		// -> var変数に設定
		// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-non-null-assertion
		const win: any = f.contentWindow!;
		// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
		win[var_name] = text;

		return false;
	}

	// フレームに設定
	#zIdx = Z_FRAME_BASE;
	#frame(hArg: TArg) {
		const {id} = hArg;
		if (! id) throw 'idは必須です';
		const f = <HTMLIFrameElement | null>document.getElementById(id);
		if (! f) throw `id【${id}】はフレームではありません`;
		const vn = 'const.sn.frm.'+ id;
		if (! this.val.getVal('tmp:'+ vn)) throw `frame【${id}】が読み込まれていません`;

		const s = f.style;
		if (argChk_Boolean(hArg, 'float', false)) s.zIndex = String(++this.#zIdx);
		else if ('index' in hArg) s.zIndex = String(argChk_Num(hArg, 'index', 0));
		else if (hArg.dive) s.zIndex = String(-++this.#zIdx);	// -は必要

		if ('alpha' in hArg) {
			const a = s.opacity = String(hArg.alpha);
			this.val.setVal_Nochk('tmp', vn +'.alpha', a);
		}
		// 指定しない属性は今の値のまま（x だけの指定で y が 0 に戻らないように）
		const cur = (nm: string)=> Number(this.val.getVal(`tmp:${vn}.${nm}`));
		const rct = this.#rect({x: cur('x'), y: cur('y'), width: cur('width'), height: cur('height'), ...hArg});
		if ('x' in hArg || 'y' in hArg) {
			s.left = `${String(
				FrameMng.#sys.ofsLeft4elm +rct.x *FrameMng.#sys.cvsScale
			)}px`;
			s.top  = `${String(
				FrameMng.#sys.ofsTop4elm  +rct.y *FrameMng.#sys.cvsScale
			)}px`;
			this.val.setVal_Nochk('tmp', vn +'.x', rct.x);
			this.val.setVal_Nochk('tmp', vn +'.y', rct.y);
		}
		if ('scale_x' in hArg || 'scale_y' in hArg || 'rotate' in hArg) {
			const sx = argChk_Num(hArg, 'scale_x', cur('scale_x'));
			const sy = argChk_Num(hArg, 'scale_y', cur('scale_y'));
			const r = argChk_Num(hArg, 'rotate', cur('rotate'));
			s.transform = `scale(${String(sx)}, ${String(sy)}) rotate(${String(r)}deg)`;
			this.val.setVal_Nochk('tmp', vn +'.scale_x', sx);
			this.val.setVal_Nochk('tmp', vn +'.scale_y', sy);
			this.val.setVal_Nochk('tmp', vn +'.rotate', r);
		}
		if ('width' in hArg) {
			f.width = String(rct.width *FrameMng.#sys.cvsScale);
			this.val.setVal_Nochk('tmp', vn +'.width', rct.width);
		}
		if ('height' in hArg) {
			f.height = String(rct.height *FrameMng.#sys.cvsScale);
			this.val.setVal_Nochk('tmp', vn +'.height', rct.height);
		}
		if ('visible' in hArg) {
			const v = argChk_Boolean(hArg, 'visible', true);
			s.display = v ?'inline' :'none';
			this.val.setVal_Nochk('tmp', vn +'.visible', v);
		}
		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		if ('b_color' in hArg) s.backgroundColor = hArg.b_color!;
		if ('disabled' in hArg) {
			const d = this.#hDisabled[id] = argChk_Boolean(hArg, 'disabled', true);
			this.#setDisabled(f, d);
		}

		return false;
	}

	// フレームをトゥイーン開始
	#tsy_frame(hArg: TArg) {
		const {id} = hArg;
		if (! id) throw 'idは必須です';
		const f = <HTMLIFrameElement | null>document.getElementById(id);
		if (! f) throw `id【${id}】はフレームではありません`;
		const vn = 'const.sn.frm.'+ id;
		if (! this.val.getVal(`tmp:${vn}`, 0)) throw `frame【${id}】が読み込まれていません`;

		// 開始値と目標値は同じ名前（タグの属性名）で持つ。Tw は目標値にあるキーを開始値から
		//	読むので、名前が食い違うと例外になる。path= の区間も同じ名前で来る。
		//	動かす対象はフレームの現在値を読み書きするアクセサにする。控えを持つと、
		//	動かしていない属性や、実行中の[frame]の指定まで古い値へ戻してしまう
		const n = (nm: string)=> Number(this.val.getVal(`tmp:${vn}.${nm}`));
		const s = f.style;
		const px = (ofs: number, v: number)=> `${String(ofs +v *FrameMng.#sys.cvsScale)}px`;
		const size = (v: number)=> String(v *FrameMng.#sys.cvsScale);
		const transform = ()=> {
			s.transform = `scale(${String(n('scale_x'))}, ${String(n('scale_y'))}) rotate(${String(n('rotate'))}deg)`;
		};
		const hApply: {[nm: string]: (v: number)=> void} = {
			alpha	: v=> {s.opacity = String(v)},
			x		: v=> {s.left = px(FrameMng.#sys.ofsLeft4elm, v)},
			y		: v=> {s.top = px(FrameMng.#sys.ofsTop4elm, v)},
			scale_x	: transform,
			scale_y	: transform,
			rotate	: transform,
			width	: v=> {f.width = size(v)},
			height	: v=> {f.height = size(v)},
		};
		const hNow: {[nm: string]: number} = {};
		for (const [nm, apply] of Object.entries(hApply)) Object.defineProperty(hNow, nm, {
			enumerable	: true,
			get			: nm === 'alpha' ?()=> Number(s.opacity) :()=> n(nm),
			set			: (v: number)=> {
				this.val.setVal_Nochk('tmp', `${vn}.${nm}`, v);
				apply(v);
			},
		});
		const hTo = CmnTween.cnvTweenArg(hArg, hNow);
		for (const nm of Object.keys(hTo)) if (! (nm in hApply)) throw `[tsy_frame]属性 ${nm} はフレームでは使えません`;
		for (const [nm, v] of Object.entries(hTo)) if (Number.isNaN(v)) throw `[tsy_frame]属性 ${nm} の値【${String(hArg[<keyof TArg>nm])}】が数値ではありません`;

		const fncEnd = ()=> {this.appPixi.stage.interactive = true};
		CmnTween.tween(`frm\n${id}`, hArg, hNow, hTo, ()=> { /* empty */ }, fncEnd, ()=> { /* empty */ }, true, '', fncEnd);
		this.appPixi.stage.interactive = false;	// 同名の打ち切り（fncEnd）より後で

		return false;
	}

}
