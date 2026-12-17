/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2023-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {Config} from './Config';
import {type IEvtMng, argChk_Boolean, argChk_Num, getFn, int} from './CmnLib';
import type {T_Main, T_Variable, SYS_DEC_RET} from './CmnInterface';
import {DebugMng} from './DebugMng';
import {SEARCH_PATH_ARG_EXT} from './ConfigBase';
import type {SysBase} from './SysBase';
import type {SoundMng} from './SoundMng';
import type {TArg} from './Grammar';
import {Layer} from './Layer';
import {Reading} from './Reading';

import {Sprite, type Container, Texture, AnimatedSprite, LoaderResource, utils, Loader, Rectangle, BLEND_MODES} from 'pixi.js';

type IFncCompSpr = (sp: Sprite)=> void;

type Iface = {
	fn			: string;
	dx			: number;
	dy			: number;
	blendmode	: BLEND_MODES;
}
type Ihface = { [name: string]: Iface; }

type IResAniSpr = {
	aTex	: Texture[];
	meta	: {
		animationSpeed? :number;
	};
	own?	: true;	// aTex を自前生成した（＝破棄の責任を持つ）場合のみ
}


export class SpritesMng {
	static	#cfg	: Config;
	static	#val	: T_Variable;
	static	#sys	: SysBase;
	static	#main	: T_Main;
	static	init(cfg: Config, val: T_Variable, sys: SysBase, main: T_Main, sndMng: SoundMng) {
		SpritesMng.#cfg = cfg;
		SpritesMng.#val = val;
		SpritesMng.#sys = sys;
		SpritesMng.#main = main;
		if (sys.arg.crypto) {
			SpritesMng.#cachePicMov = (r, res, next)=> SpritesMng.#dec2cachePicMov(r, res, next);
			SpritesMng.#cacheAniSpr = (r, res, next)=> SpritesMng.#dec2cacheAniSpr(r, res, next);
		}

		const fnc = ()=> {
			const vol = SpritesMng.#glbVol * SpritesMng.#movVol;
			for (const v of Object.values(SpritesMng.#hFn2hve)) v.volume = vol;
		};
		sndMng.setNoticeChgVolume(
			vol=> {SpritesMng.#glbVol = vol; fnc()},
			vol=> {SpritesMng.#movVol = vol; fnc()}
		);
	}
	static	#movVol	= 1;
	static	#glbVol	= 1;

	static	#evtMng	: IEvtMng;
	static	setEvtMng(evtMng: IEvtMng) {SpritesMng.#evtMng = evtMng}


	constructor(readonly csvFn = '', readonly ctn?: Container, private fncFirstComp: IFncCompSpr = ()=> { /* empty */ }, private fncAllComp: (isStop: boolean, sps: SpritesMng)=> void = ()=> { /* empty */ }) {
		if (! csvFn) return;

		this.#addChild = ctn ? sp=> {
			ctn.addChild(sp);
			this.#aSp.push(sp);
			this.#aFn.push(sp.name);	// 呼び出し側が後で name を変えても引けるように
			SpritesMng.#hLive[sp.name] = (SpritesMng.#hLive[sp.name] ?? 0) +1;
		} : ()=> { /* empty */ };
		this.ret = SpritesMng.#csv2Sprites(
			csvFn,
			sp=> this.fncFirstComp(sp),			// 差し替え考慮
			isStop=> this.fncAllComp(isStop, this),	// 差し替え考慮。完了が同期で来ると呼び出し側は戻り値が未代入なので this を渡す
			sp=> this.#addChild(sp)				// 差し替え考慮
		);
	}
	readonly ret: boolean		= false;
	#addChild	: (sp: Sprite)=> void;
	#aSp		: Container[]	= [];
	#aFn		: string[]		= [];
	get aSprite(): readonly Container[] {return this.#aSp}
	// ファイル名ごとの表示中の数。動画要素は共有なので、使う所が無くなった時だけ止める
	static	#hLive	: {[fn: string]: number} = {};

	// 読み込んだ分を、並びを保ったまま最背面へ
	toBottom() {this.#aSp.forEach((sp, i)=> {this.ctn?.setChildIndex(sp, i)})}

	destroy() {		// これをやるためのクラス、とすら云える
		this.fncFirstComp	= ()=> { /* empty */ };
		this.fncAllComp		= ()=> { /* empty */ };
		this.#addChild		= sp=> sp.destroy();

		for (const sp of this.#aSp) {
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
			sp.parent?.removeChild(sp);
			sp.destroy();
		}
		for (const fn of this.#aFn) {
			const n = (SpritesMng.#hLive[fn] ?? 1) -1;
			if (n > 0) {SpritesMng.#hLive[fn] = n; continue}

			// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
			delete SpritesMng.#hLive[fn];
			SpritesMng.stopVideo(fn);
		}
		this.#aSp = [];
		this.#aFn = [];
	}

	static	destroy() {
		SpritesMng.#hFace	= {};
		SpritesMng.#hLive	= {};

		// 自前生成した Texture は TextureCache 外なので clearTextureCache()では
		// 解放されない。baseTexture が全フレームを掴んだままになるので明示破棄する。
		// スプライトシート由来（own なし）はキャッシュ側の持ち物なので触らない
		for (const {aTex, own} of Object.values(SpritesMng.#hFn2ResAniSpr)) {
			if (own) for (const t of aTex) t.destroy();
		}
		SpritesMng.#hFn2ResAniSpr	= {};
		//SpritesMng.#ldrHFn	= {};

		// Main 破棄時のみ動画実体を解放する。再表示に備え要素を残す
		// stopVideo()とは役割が違うので、こちらでまとめて片付ける
		for (const hve of Object.values(SpritesMng.#hFn2hve)) {
			hve.pause();
			const {src} = hve;
			hve.removeAttribute('src');
			hve.load();		// デコーダのバッファを解放させる
			if (src.startsWith('blob:')) URL.revokeObjectURL(src);
		}
		SpritesMng.#hFn2hve	= {};
	}


	//static #ldrHFn: {[fn: string]: 1} = {};
	static	#csv2Sprites(csv: string, fncFirstComp: IFncCompSpr, fncAllComp: (isStop: boolean)=> void, addChild: (sp: Sprite)=> void): boolean {
		if (! csv) return false;

		let needLoad = false;
		if (csv.startsWith('data:')) {	// Data URI
			const fnc = ()=> {
				const sp = Sprite.from(csv);
				addChild(sp);
				fncFirstComp(sp);
				fncAllComp(needLoad);
			};
			if (csv in utils.TextureCache) fnc();
			else {needLoad = true; (new Loader).add(csv, csv).load(fnc)}

			return needLoad;
		}

		const aComp: {fn: string, fnc: IFncCompSpr}[] = [];
		const ldr = new Loader;
		for (const fn0 of csv.split(',')) {
			if (! fn0) throw 'face属性に空要素が含まれます';

			// 差分絵を重ねる
			const {dx, dy, blendmode, fn} = SpritesMng.#hFace[fn0] ?? {
				fn	: fn0,
				dx	: 0,
				dy	: 0,
				blendmode	: BLEND_MODES.NORMAL
			};
			aComp.push({fn, fnc: sp=> {
				// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
				if (! sp.transform) return;	// エラー予防
				sp.x = dx;
				sp.y = dy;
				sp.blendMode = blendmode;
			}});

			if (fn in SpritesMng.#hFn2ResAniSpr) continue;
			if (fn in utils.TextureCache) continue;
			//if (fn in utils.BaseTextureCache) continue;		// 警告に変化なし
			if (fn in Loader.shared.resources) continue;
			//if (fn in SpritesMng.#ldrHFn) {
				// ここに来るという中途半端な状態がある。お陰で警告が出てしまう
				// （警告を消そうとする）以下の試みは効かない。直前の if でそもそもここに来ない
				//	Texture.removeFromCache(fn);
				//	delete utils.TextureCache[fn];
				//	delete Loader.shared.resources[fn];
				// continue;	// これは厳禁、御法度。
					// 画像ボタンや文字ボタン背景で同じ画像を、間を置かずロードした場合に最初一つしか表示されなくなる。以下は確認用ギャラリー
					// http://localhost:8082/index.html?cur=ch_button
			//}
			//SpritesMng.#ldrHFn[fn] = 1;

			needLoad = true;
			const url = SpritesMng.#cfg.searchPath(fn, SEARCH_PATH_ARG_EXT.SP_GSM);
			const xt = this.#sys.arg.crypto
			? {xhrType: url.endsWith('.json')
				? LoaderResource.XHR_RESPONSE_TYPE.TEXT
				: LoaderResource.XHR_RESPONSE_TYPE.BUFFER}
			: {};
			ldr.add({...xt, name: fn, url});
		}
		const comp1 = aComp.at(0);
		if (comp1) comp1.fnc = fncFirstComp;

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const fncLoaded = (_: any, hRes: {[fn: string]: LoaderResource})=> {
			try {
				for (const {fn, fnc} of aComp) {
					const sp = SpritesMng.#mkSprite(fn, hRes);
					sp.name = fn;	// 4 Debug?
					addChild(sp);
					fnc(sp);
				}
			}
			finally {fncAllComp(needLoad)}	// 失敗してもシナリオが読み込み中のままにならないように
		}
		if (needLoad) {
			// PixiJS は動画を<source>で読むが、読めない時の error は<source>に出て video へは
			//	伝わらず、読み込みが終わらない。capture で拾って打ち切る
			ldr.pre((res, next)=> {
				if (res.loadType === LoaderResource.LOAD_TYPE.VIDEO) {
					const v = document.createElement('video');
					v.addEventListener('error', e=> {
						// video 自身の error は PixiJS が扱う。読み込み完了後の物は無視する
						if (e.target !== v && ! res.isComplete) res.abort('video load error');
					}, {capture: true});
					res.metadata.loadElement = v;
				}
				next();
			})
			.use((res, next)=> {
				try {
					// 読めない動画は登録しない（空の画像になり、[wv]も待たない）
					// 型は常に Error だが、実際は失敗した時だけ入る
					// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
					if (res.error && res.loadType === LoaderResource.LOAD_TYPE.VIDEO) {
						this.#main.errScript(`画像/動画ロード失敗です fn:${res.name} ${res.error.message}`, false);
						next();
						return;
					}

					if (res.extension === 'json') {
						// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
						void this.#sys.dec('json', res.data)
						.then(str=> SpritesMng.#cacheAniSpr(str, res, next))
						.catch((e: unknown)=> {
							this.#main.errScript(`画像/動画ロード失敗です fn:${res.name} ${String(e)}`, false);
							next();
						});
						return;
					}

					// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
					void this.#sys.decAB(res.data)
					.then(aiv=> SpritesMng.#cachePicMov(aiv, res, next))
					.catch((e: unknown)=> {
						this.#main.errScript(`画像/動画ロード失敗です fn:${res.name} ${String(e)}`, false);
						next();
					});
				} catch (e) {
					const mes = `画像/動画ロード失敗です fn:${res.name} ${String(e)}`;
					if (SpritesMng.#evtMng.isSkipping) console.warn(mes); else console.error('%c'+ mes, 'color:#FF3300;');
					next();
				}
			})
			.load(fncLoaded);
		}
		else queueMicrotask(()=> fncLoaded(0, {}));

		return needLoad;
	}
	static	#hFace			: Ihface	= {};
	static	#hFn2ResAniSpr	: {[fn: string]: IResAniSpr} = {};


	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	static #cachePicMov = (_r: SYS_DEC_RET, {type, name, data}: any, next: ()=> void)=> {
		switch (type) {
			case LoaderResource.TYPE.VIDEO:{
				const hve = <HTMLVideoElement>data;
				hve.volume = SpritesMng.#glbVol;
				SpritesMng.#hFn2hve[name] = SpritesMng.#charmVideoElm(hve);
			}
		}
		next();
	}
	static #sortAFrameName(aFn: string[]): string[] {
		const a_base_name = /([^\d]+)\d+\.(\w+)/.exec(aFn[0] ?? '');
		if (! a_base_name) return [];

		const [, d1='', d2=''] = a_base_name;
		const is = d1.length;
		const ie = -d2.length -1;
		return aFn.sort((a, b)=> int(a.slice(is, ie)) > int(b.slice(is, ie)) ?1 :-1);
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	static #dec2cachePicMov(r: SYS_DEC_RET, res: any, next: ()=> void) {
		res.data = r;

		if (r instanceof HTMLImageElement) {
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			void Texture.fromLoader(r, res.url, res.name).then(r2=> {
				res.texture = r2;
				//Texture.addToCache(Texture.from(r), res.name);
				// res.texture = Texture.from(r);
					// でも良いが、キャッシュ追加と、それでcsv2Sprites()内で使用するので
				res.type = LoaderResource.TYPE.IMAGE;
				next();
// console.log(`fn:SpritesMng.ts line:253 res.url:${String(res.url)} res.name:${String(res.name)} src2:${r.src}`);
				// res.url:prj/bg/153385d5-24e0-5483-b779-b04f3ea4c901.bin res.name:市場_品物置き場２
				URL.revokeObjectURL(r.src);

				// これをするとタイトル画面から画面遷移でチラチラする
				// const fn = String(res.name);
				// Texture.removeFromCache(fn);
				// // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
				// delete utils.TextureCache[fn];
				// // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
				// delete Loader.shared.resources[fn];
			})
			.catch((e: unknown)=> {
				this.#main.errScript(`画像/動画ロード失敗です fn:${String(res.name)} ${String(e)}`, false);
				next();
			});
			return;
		}

		if (r instanceof HTMLVideoElement) {
			r.volume = SpritesMng.#glbVol;
			SpritesMng.#hFn2hve[res.name] = SpritesMng.#charmVideoElm(r);

			res.type = LoaderResource.TYPE.VIDEO;
			// URL.revokeObjectURL(r.src);	// 動作確認したい
		}
		next();
	}
	static #charmVideoElm(hve: HTMLVideoElement): HTMLVideoElement {
		// 【PixiJS】iOSとChromeでAutoPlay可能なビデオSpriteの設定 - Qiita https://qiita.com/masato_makino/items/8316e7743acac514e361
		if (SpritesMng.#val.getVal('const.sn.needClick2Play')) {
			// ブラウザ実行で、クリックされるまで音声再生が差し止められている状態か。なにかクリックされれば falseになる
			DebugMng.trace_beforeNew(`[lay系] ${DebugMng.strPos()}未クリック状態で動画を自動再生します。音声はミュートされます`, 'W');
			hve.muted = true;	// Chrome対応：自動再生を許可させるため。ないと再開時に DOMException
		}
		hve.setAttribute('playsinline', '');	// iOS対応
		return hve;
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	static #cacheAniSpr = (_r: string, {type, spritesheet, name, data}: any, next: ()=> void)=> {
		switch (type) {
			case LoaderResource.TYPE.JSON:{	// switchは必須
				const aFn = <string[]>spritesheet._frameKeys;
				SpritesMng.#sortAFrameName(aFn);
				SpritesMng.#hFn2ResAniSpr[name] = {
					aTex: aFn.map(fn=> Texture.from(fn)),
					meta: <IResAniSpr['meta']>data.meta,
				};
			}
		}
		next();
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	static #dec2cacheAniSpr(r: string, res: any, next: ()=> void) {
		// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
		const {meta, frames} = res.data = JSON.parse(r);
		res.type = LoaderResource.TYPE.JSON;
		if (! meta?.image) {next(); return}

		// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
		const fn = getFn(meta.image);
		const url = SpritesMng.#cfg.searchPath(fn, SEARCH_PATH_ARG_EXT.SP_GSM);
		(new Loader)
		.use((res2, next2)=> {
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			void this.#sys.decAB(res2.data)
			.then(r2=> {
				res2.data = r2;
				if (r2 instanceof HTMLImageElement) {
					res2.type = LoaderResource.TYPE.IMAGE;
					next2();
					URL.revokeObjectURL(r2.src);
					return;
				}
				next2();
			})
			.catch((e: unknown)=> {
				this.#main.errScript(`画像/動画ロード失敗です dec2res4Cripto fn:${res2.name} ${String(e)}`, false);
				next2();
			});
		})
		.add({name: fn, url, xhrType: LoaderResource.XHR_RESPONSE_TYPE.BUFFER})
		.load((ldr, _hRes)=> {
			try {
				for (const {data} of Object.values(ldr.resources)) {
					// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
					const {baseTexture} = Texture.from(data);
					const aFr = Object.values(<{[nm: string]: {
						frame: {x: number; y: number; w: number; h: number;}
					}}>frames);
					SpritesMng.#hFn2ResAniSpr[res.name] = {
						aTex: aFr.map(({frame: {x, y, w, h}})=> new Texture(
							baseTexture,
							new Rectangle(x, y, w, h),
						)),
						// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
						meta,
						own	: true,	// ここだけ自前生成。destroy()で破棄する
					};
				}
			}
			finally {next()}
		});
	}

		static	#mkSprite(fn: string, hRes: {[fn: string]: LoaderResource}): Sprite {
			const ras = SpritesMng.#hFn2ResAniSpr[fn];
			if (ras) {
				const asp = new AnimatedSprite(ras.aTex);
				asp.animationSpeed = ras.meta.animationSpeed ?? 1.0;
				asp.play();
				return asp;
			}
			if (fn in utils.TextureCache) return Sprite.from(fn);
			const hve = SpritesMng.#hFn2hve[fn];
			if (hve) return Sprite.from(hve);

			const r = hRes[fn];
			return r ?new Sprite(r.texture) :new Sprite;
		}
	static	#hFn2hve	: {[fn: string]: HTMLVideoElement} = {};
	static	getHFn2VElm(fn: string) {return SpritesMng.#hFn2hve[fn]}

	static	wv(hArg: TArg): boolean {
		// 動画ファイル名指定でいいかなと。なぜなら「ループで再生しつつ」
		// 同ファイル名の別の動画の再生は待ちたい、なんて状況は普通は無いだろうと
		const {fn} = hArg;
		if (! fn) throw 'fnは必須です';
		const hve = SpritesMng.#hFn2hve[fn];
		if (! hve || hve.loop) return false;

		// error は読めない・再生できない動画。終了が来ないので待たない
		if (SpritesMng.#evtMng.isSkipping || hve.ended || hve.error) {SpritesMng.stopVideo(fn); return false}

		const RPN_WV = 'wv fn:'+ fn;
		const stop = argChk_Boolean(hArg, 'stop', true);
		const fnc = ()=> {if (stop) SpritesMng.stopVideo(fn)};
		Reading.beginProc(RPN_WV, fnc, true, argChk_Boolean(hArg, 'canskip', true) ?fnc: undefined);
		// 待つ間の失敗も終了扱い。canskip=false だと止まったままになる
		for (const type of ['ended', 'error']) hve.addEventListener(type, ()=> Reading.notifyEndProc(RPN_WV), {once: true, passive: true});

		return true;
	}

	static	stopVideo(fn: string) {
		const hve = SpritesMng.#hFn2hve[fn];
		if (! hve) return;

		// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
		delete SpritesMng.#hFn2hve[fn];
		hve.pause();
		// 失敗した動画の duration は NaN で、代入すると例外になる
		if (Number.isFinite(hve.duration)) hve.currentTime = hve.duration;
	}


	static	add_face(hArg: TArg): boolean {
		const {name} = hArg;
		if (! name) throw 'nameは必須です';
		if (name in SpritesMng.#hFace) throw '一つのname（'+ name +'）に対して同じ画像を複数割り当てられません';

		const {fn = name} = hArg;
		SpritesMng.#hFace[name] = {
			fn,
			dx: argChk_Num(hArg, 'dx', 0),
			dy: argChk_Num(hArg, 'dy', 0),
			blendmode: Layer.getBlendmodeNum(hArg.blendmode ?? '')
		};

		return false;
	}
//	static	clearFace2Name(): void {SpritesMng.hFace = {}}

}
