/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2018-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import  type {T_HINFO} from '../appMain_cmn';
import {SysBase} from './SysBase';
import {chkNs} from '../chkNs';
import {urlKind} from '../urlKind';
import {CmnLib, getDateStr, argChk_Boolean, argChk_Num, uint} from './CmnLib';
import type {T_HTag, TTag} from './Grammar';
import type {T_Variable, T_Data4Vari, T_Main, T_SysBaseParams, T_SysBaseLoadedParams, T_H_TMP_DATA} from './CmnInterface';
import {creSYS_DATA} from './CmnInterface';
import type {SAVE_WIN_INF, T_FETCH, T_IpcEvents, T_IpcRendererEvent} from '../preload';
import {DebugMng} from './DebugMng';
import {chkSha512} from './chkSha512';
import {PROTOCOL_USERDATA} from './Config';

import type {Application, Loader} from 'pixi.js';
import type {IpcRendererEvent, MessageBoxOptions} from 'electron/renderer';
import {IpcListener, IpcEmitter} from '../IpcRenderer'
import type {readFile} from 'fs-extra';


const	FLD_CRYPT_DOC	= 'doc_crypto';
const	FN_UPD_URL_OVERRIDE	= 'upd_url.json';	// userData直下、update_checkのURLをアプリ再配布無しで差し替えるための上書きファイル

type T_upd_url_override = {url?: string};

type T_upd__index_json_pkg = {
	[pkg_name: string]: {
		path	: string;
		size	: number;
		sha512	: string;
		cn		: string;
	};
	// 'win32_x64': {
	// 	'path': 'xxx-1.0.0-x64.exe',
	// 	'size': 23892...,
	// 	'sha512': 'GVaqx...',
	// 	'cn': 'YTNm...'
	// }
}
type T_upd__index_json = T_upd__index_json_pkg & {
	version	: string;
	name	: string;
}


	// console.log はアプリのコンソールに出る
export class SysApp extends SysBase {
	constructor(...[hPlg = {}, arg = {cur: 'prj/', crypto: false, dip: ''}]: T_SysBaseParams) {	// DOMContentLoaded は呼び出し側でやる
		super(hPlg, arg);

		void this.loaded(hPlg, arg);
	}
	protected override async loaded(...[hPlg, arg]: T_SysBaseLoadedParams) {
		await super.loaded(hPlg, arg);

		this.#hInfo = await this.#em.invoke('getInfo');
		CmnLib.isPackaged = this.#hInfo.isPackaged;
		// this.arg = arg = {...arg, cur: this.#hInfo.getAppPath.replaceAll('\\', '/') + (CmnLib.isPackaged ?'/doc/' :'/')+ arg.cur};

		this.#ipc.on('log', (_: IpcRendererEvent, arg: unknown)=> console.info('main: %o', arg));

		this.$path_downloads = this.#hInfo.downloads.replaceAll('\\', '/') +'/';

		CmnLib.isDbg = Boolean(this.#hInfo.env.SKYNOVEL_DBG) && ! CmnLib.isPackaged;	// 配布版では無効
		if (CmnLib.isDbg) this.extPort = uint(this.#hInfo.env.SKYNOVEL_PORT ?? '3776');

		await this.run();
	}
	#hInfo:  T_HINFO = {
		getAppPath	: '',
		isPackaged	: false,
		downloads	: '',
		userData	: '',
		getVersion	: '',
		homepage	: '',
		env			: {},
		platform	: '',
		arch		: '',
	};

	// === vite-electron 用コード ===
	readonly	#em		= new IpcEmitter<T_IpcEvents>;
	readonly	#ipc	= new IpcListener<T_IpcRendererEvent>;

	override use4ViteElectron(src: string, path: string, ld: Loader, main: T_Main) {
		if (! src.startsWith(PROTOCOL_USERDATA)) return false;

		ld.use((res, next)=> void this.readFile(path, <Parameters<typeof readFile>[1]><unknown>'base64')
		.then((base64 : string)=> {
			const img = new Image;
			img.src = `data:image/${path.endsWith('.png') ?'png' :'jpeg'};base64,${base64}`;
			res.data = img;
		})
		.catch((e: unknown)=> main.errScript(`FrameMng use ロード失敗です fn:${res.name} ${String(e)}`, false))
		.finally(()=> next()));

		return true;
	}
	readonly	#fetch2web = (url: string)=> this.#em.invoke('fetch', url);
	readonly	#fetchAb2web = (url: string)=> this.#em.invoke('fetchAb', url);

	override	readonly	ensureFile	= (path: string)=> this.#em.invoke('ensureFile', path);
	// === vite-electron 用コード ===
	protected	async readFile(path: string, encoding: Parameters<typeof readFile>[1]) {
		return this.#em.invoke('readFile', path, encoding);
	}
	protected	readonly	writeFile	= (path: string, data: string | NodeJS.ArrayBufferView, o?: object)=> this.#em.invoke('writeFile', path, data, o);
	override	readonly	appendFile	= (path: string, data: string)=> this.#em.invoke('appendFile', path, data);
	override	readonly	outputFile	= (path: string, data: string)=> this.#em.invoke('outputFile', path, data);

	override readonly	isApp = true;
	protected 	override $path_userdata		= '';
	protected	override $path_downloads	= '';

	// 間引かずに main へ渡し、書き込みの間隔は main 側で開ける。ここで後回しにすると、
	//	ウインドウを閉じた時に失われる（テンプレの close は app.exit() するので pagehide が間に合わない）
	//	全データの複製は重いので（1MBで15msほど）、続けて実行するタグの分は1回にまとめる
	override flush(isNow = false) {
		if (isNow) {
			this.#rsvSend = false;
			this.flushSub(true);
			return;
		}
		if (this.#rsvSend) return;

		this.#rsvSend = true;
		// microtask では、タグ実行の await より先に走るのでまとまらない。
		//	setTimeout は最小化中のウインドウで最大1秒遅れるので使わない
		const {port1, port2} = new MessageChannel;
		port1.onmessage = ()=> {port1.close(); this.#sendRsv()};
		port2.postMessage(null);
	}
	#rsvSend = false;
	readonly	#sendRsv = ()=> {
		if (! this.#rsvSend) return;

		this.#rsvSend = false;
		this.flushSub();
	};

	override async	initVal(hTmp: T_H_TMP_DATA, comp: (data: T_Data4Vari)=> void) {
		// システム情報
		hTmp['const.sn.isDebugger'] = false;
			// システムがデバッグ用の特別なバージョンか
			// AIRNovel の const.flash.system.Capabilities.isDebugger

		this.$path_userdata	= CmnLib.isDbg
			? this.#hInfo.getAppPath.slice(0, -3) +'.vscode/'	// /doc → /
			: this.#hInfo.userData.replaceAll('\\', '/') +'/';

		this.flushSub = isNow=> {
			void this.#em.invoke('flush', JSON.parse(JSON.stringify(this.data)), isNow);
		}	// 関数や undefined を無視してくれるので、structuredClone() よりいい動作
		await this.#setStore();
		const first = hTmp['const.sn.isFirstBoot']
		= await this.#em.invoke('Store_isEmpty');
		if (first) {
			// データがない（初回起動）場合の処理
			this.data.sys = creSYS_DATA();
			this.data.mark = {};
			this.data.kidoku = {};
		}
		else {
			// データがある場合の処理
			this.setData(<T_Data4Vari>await this.#em.invoke('Store_get'));
		}

		// ウインドウ位置
		const x = argChk_Num(this.data.sys, 'const.sn.nativeWindow.x', 0);
		//const x = Number(this.val.getVal(	// ここではまだ使えない
		const y = argChk_Num(this.data.sys, 'const.sn.nativeWindow.y', 0);
		const w = this.data.sys['const.sn.nativeWindow.w'] || CmnLib.stageW;
		const h = this.data.sys['const.sn.nativeWindow.h'] || CmnLib.stageH;

		// 値の初期化の完了（comp）は一度だけ。以後はウインドウを動かすたびの保存
		let isInited = false;
		this.#onIpc('save_win_inf', (_e: IpcRendererEvent, {x, y, w, h}: SAVE_WIN_INF)=> {
// console.log(`fn:SysApp.ts save_win_inf (${x},${y},${w},${h})`);
			this.data.sys['const.sn.nativeWindow.x'] = x;
			this.data.sys['const.sn.nativeWindow.y'] = y;
			this.data.sys['const.sn.nativeWindow.w'] = w;
			this.data.sys['const.sn.nativeWindow.h'] = h;

			// ・画面サイズ：screen.width ウインドウが表示されているディスプレイのサイズ
			//	※ macOSなら【設定】-【ディスプレイ】-【使用形態】のイメージボタンにホバーすると出る数字と同じ
// DebugMng.myTrace(`fn:SysApp.ts 画面サイズ(${String(screen.width)} x ${String(screen.height)}) 利用可能領域(${String(screen.availWidth)} x ${String(screen.availHeight)})`, 'W');
			hTmp['const.sn.screenResolutionX'] = screen.availWidth;	// 画面の最大水平解像度
			hTmp['const.sn.screenResolutionY'] = screen.availHeight;	// 画面の最大垂直解像度
				// AIRNovel の const.flash.system.Capabilities.screenResolutionX、Y
				// 上のメニューバーは含んでいない（たぶん an も）。含むのは workAreaSize

			if (isInited) {this.flush(); return}
			isInited = true;
			comp(this.data);
		});

// console.log(`fn:SysApp.ts to_app.inited(${x},${y},${w},${h})`);
		await this.#em.invoke('inited', this.cfg.oCfg, {c: first, x, y, w, h});
	}
	readonly	#setStore = ()=> this.#em.invoke('Store', {
		cwd	: this.$path_userdata +'storage',
		name: this.arg.crypto ?'data_' :'data',
		encryptionKey: this.arg.crypto ?this.stk() :undefined,
	});


	override init(hTag: T_HTag, appPixi: Application, val: T_Variable) {
		const ret = super.init(hTag, appPixi, val);
		document.body.style.backgroundColor = '#000';

		this.#onIpc('shutdown', (_e: IpcRendererEvent)=> this.main?.destroy());

		const ev = new MouseEvent('click');
		this.#onIpc('fire', (_e: IpcRendererEvent, KEY: string)=> this.fire(KEY, ev));
		//this.#ipc.on('call', (_e: IpcRendererEvent, fn: string, label: string)=> main.resumeByJumpOrCall({fn, label}));	// 実験・保留コード。セキュリティ懸念

		return ret;
	}


	// Main ごとに張る受け口。作り直しのとき外さないと、破棄した物への通知が積み重なる
	#aOffIpc	: (()=> void)[]	= [];
	#onIpc<E extends keyof T_IpcRendererEvent>(channel: Extract<E, string>, fnc: (e: IpcRendererEvent, ...args: T_IpcRendererEvent[E])=> void) {
		this.#aOffIpc.push(this.#ipc.on<E>(channel, fnc));
	}
	override destroy() {
		for (const off of this.#aOffIpc) off();
		this.#aOffIpc = [];
		super.destroy();
	}


	override cvsResize() {
		super.cvsResize();

		if (! this.main) return;
		const cvs = this.main.cvs;
		const ps = cvs.parentElement?.style;
		if (! ps) return;
		const s = cvs.style;
		if (this.isFullScr) {
			ps.position = '';	// SysBaseを上書き
			ps.width = '';
			ps.height= '';

			s.position = 'fixed';
			s.left = `${String(this.ofsLeft4elm)}px`;
			s.top  = `${String(this.ofsTop4elm)}px`;
		}
		else {
			ps.position = 'relative';	// SysBaseを上書き
			ps.width = `${String(this.cvsWidth)}px`;
			ps.height= `${String(this.cvsHeight)}px`;

			s.position = 'relative';
			s.left = '';
			s.top  = '';
		}
	}


	override readonly copyBMFolder = (from: number, to: number)=> {
		const path_from = `${this.$path_userdata}storage/${String(from)}/`;
		const path_to = `${this.$path_userdata}storage/${String(to)}/`;
		void this.#em.invoke('existsSync', path_from).then(async v=> {
			if (v)  await this.#em.invoke('copy', path_from, path_to);
		});
	};
	override readonly eraseBMFolder = (place: number)=> {
		void this.#em.invoke('remove', `${this.$path_userdata}storage/${String(place)}/`);
	};

	// アプリの終了
	protected override readonly	close = ()=> {
		this.#sendRsv();	// 閉じる指示より先に渡す
		void this.#em.invoke('win_close');
		return false;
	}

	// プレイデータをエクスポート
	protected override readonly	_export = ()=> {
		this.#sendRsv();	// まとめ待ちの保存を、zip より先に渡す
		void this.#em.invoke('zip',
			this.$path_userdata +'storage/',
			(this.arg.crypto ?'data_' :'data') +'.json',
			this.$path_downloads + (this.arg.crypto ?'' :'no_crypto_')
			+ this.cfg.headNs + getDateStr('-', '_', '') +'.spd',
		).then(()=> {
			if (CmnLib.debugLog) console.log('プレイデータをエクスポートしました');
			this.fire('sn:exported', new MouseEvent('click'));	// 末尾に処理
		})
		.catch((e: unknown)=> console.error(`[export] err: ${String(e)}`));

		return false;
	}

	// プレイデータをインポート
	protected override readonly	_import = ()=> {
		this.#em.invoke('showOpenDialog', {
			title	: 'play data import',
			filters	: [{name: 'sn import', extensions: ['spd', 'swpd']}],
			properties: [
				'openFile',	// - ファイルを選択するのを許可します。
				// openDirectory - ディレクトリを選択するのを許可します。
				// multiSelections - 複数のパスを選択するのを許可します。
			],
		}).then(async ({canceled, filePaths: [inp]})=> {
			if (canceled || ! inp) return;

			if (/\.swpd$/i.test(inp)) await this.#importSwpd(inp);
			else await this.#importSpd(inp);

			if (CmnLib.debugLog) console.log('プレイデータをインポートしました');
			this.fire('sn:imported', new MouseEvent('click'));
		})
		.catch((e: unknown)=> console.error(`[import] err: ${String(e)}`));

		return false;
	}
		async #importSpd(inp: string) {
			// 展開中に今のデータで上書きしないよう、保存を止める
			// 差し替えて戻すだけで、呼ぶときは必ず this. を付ける
			// eslint-disable-next-line @typescript-eslint/unbound-method
			const orgFlush = this.flush;
			this.flush = ()=> { /* empty */ };
			let o: T_Data4Vari;
			try {
				await this.#em.invoke('unzip', inp, this.$path_userdata +'storage/', {
					name	: this.arg.crypto ?'data_' :'data',
					encryptionKey	: this.arg.crypto ?this.stk() :undefined,
					ns		: this.cfg.oCfg.save_ns,
				});

				await this.#setStore();
				o = <T_Data4Vari>await this.#em.invoke('Store_get');
				this.setData(o);
			}
			finally {this.flush = orgFlush}
			this.flush();
			this.val.updateData(o);
		}
		// ウェブ版の[export]（.swpd）。画像などのファイルは入っていないので、userdata:/ はそのまま
		async #importSwpd(inp: string) {
			const tx = await this.readFile(inp, <Parameters<typeof readFile>[1]><unknown>'utf8');
			const o = <Partial<T_Data4Vari> | null>JSON.parse(this.arg.crypto ?await this.dec('json', tx) :tx);
			chkNs(o, this.cfg.oCfg.save_ns);
			const {sys, mark, kidoku} = <T_Data4Vari>o;
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
			if (! mark || ! kidoku) throw new Error('セーブデータの内容がありません');

			// ウインドウの位置と大きさは、この機器の値を残す
			for (const [k, v] of Object.entries(this.data.sys)) {
				if (k.startsWith('const.sn.nativeWindow.')) (<{[k: string]: unknown}><unknown>sys)[k] = v;
			}
			this.setData({sys, mark, kidoku});
			this.flush(true);
			this.val.updateData({sys, mark, kidoku});
		}

	// ＵＲＬを開く
	protected override readonly	navigate_to: TTag = hArg=> {
		const {url} = hArg;
		if (! url) throw '[navigate_to] urlは必須です';

		const kind = urlKind(url);
		if (kind === 'page') globalThis.open(url, '_blank');	// アプリ内の相対指定のページ
		else if (kind === 'os') void this.#em.invoke('navigate_to', url.startsWith('//') ?'https:'+ url :url)
			.catch((e: unknown)=> DebugMng.myTrace(`[navigate_to] ${String(e)}`, 'ET'));
		else DebugMng.myTrace(`[navigate_to] 開けるのは http・https・mailto と相対指定だけです url:${url}`, 'ET');

		return false;
	}
	// タイトル指定
	protected override titleSub(title: string) {void this.#em.invoke('win_setTitle', title)}

	// 全画面状態切替
	protected override readonly	tglFlscr_sub
	= async ()=> this.#em.invoke('isSimpleFullScreen').then(async isFS=> {
		this.isFullScr = ! isFS;
		await this.#em.invoke('setSimpleFullScreen', this.isFullScr);
	});


	// 更新チェック
	protected override readonly	update_check: TTag = hArg=> {
		const {url: urlArg} = hArg;
		if (! urlArg) throw '[update_check] urlは必須です';
		if (! urlArg.endsWith('/')) throw '[update_check] urlの末尾は/にして下さい';

		void this.#resolveUpdUrl(urlArg)
		.then(async url=> {
			if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] url=${url}`, 'D');

			const mbo: MessageBoxOptions = {
				title	: 'アプリ更新',
				icon	: this.#hInfo.getAppPath +`/${
					this.arg.crypto ?FLD_CRYPT_DOC :'doc'
				}/icon.png`,
				buttons	: ['OK', 'Cancel'],
				defaultId	: 0,
				cancelId	: 1,
				message	: `アプリ【${this.cfg.oCfg.book.title}】に更新があります。\nダウンロードしますか？`,
			};

			let o: T_FETCH;
			try {
				o = await this.#fetch2web(url +'_index.json');
			}
			catch (e) {
				// パッチサーバー自体に繋がらない（DNS切れ等で配布元が更新機能を止めている場合が多い）。
				//	従来はここでthrowし外側のcatchがmyTrace(…, 'ET')で画面デバッグ欄に出すだけで、
				//	通常配布のプレイヤーには生の例外しか見えず不親切だった（分家bluesnovelと同じ
				//	改修。src/docs/TODO.md「過去アプリのケア」参照）
				await this.#updChkConnFailed(mbo, e);
				return;
			}
			if (o.ok) await this.#idxjs_found(o, url, mbo);
			else await this.#idxjs_not_found(url, mbo);
		})
		.catch((e: unknown)=> DebugMng.myTrace(String(e), 'ET'));

		return false;
	}
	async #updChkConnFailed(mbo: MessageBoxOptions, e: unknown) {
		DebugMng.myTrace(String(e), 'E');
		await this.#em.invoke('showMessageBox', {
			...mbo,
			buttons	: ['OK'],
			defaultId	: 0,
			cancelId	: 0,
			message	: `アプリ【${this.cfg.oCfg.book.title}】の更新確認に失敗しました。\n更新サーバーに接続できません。`,
			detail	: '配布元がアップデート機能の提供を終了している可能性があります。'
				+ (this.#hInfo.homepage ? `\n配布元にお問い合わせください: ${this.#hInfo.homepage}` : ''),
		});

		// 開いてよいか確認した上でnavigate_to（shell.openExternal）に
		// 渡す。pub_url未設定ならこの案内自体を出さない
		const {pub_url} = this.cfg.oCfg.book;
		if (! pub_url) return;

		const {response} = await this.#em.invoke('showMessageBox', {
			...mbo,
			buttons	: ['OK', 'Cancel'],
			defaultId	: 0,
			cancelId	: 1,
			message	: '出版者サイトを開きますか？',
			detail	: pub_url,
		});
		if (response > 0) return;

		void this.#em.invoke('navigate_to', pub_url);
	}
	// userData直下に upd_url.json（暗号化可）があれば、シナリオ指定のurlより優先して使う
	// （配布済みアプリのパッチサーバーURLが恒久的に死んだ場合の唯一の変更手段。TODO.md参照）
	async #resolveUpdUrl(defaultUrl: string): Promise<string> {
		const path = this.$path_userdata + FN_UPD_URL_OVERRIDE;
		try {
			if (! await this.#em.invoke('existsSync', path)) return defaultUrl;

			const tx = await this.readFile(path, <Parameters<typeof readFile>[1]><unknown>'utf8');
			const {url} = <T_upd_url_override>JSON.parse(await this.dec('json', tx));
			if (! url?.endsWith('/')) throw `${FN_UPD_URL_OVERRIDE} の url が不正です（末尾/が必要）`;

			if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] ${FN_UPD_URL_OVERRIDE} でURLを上書きしました url=${url}`, 'D');
			return url;
		}
		catch (e) {
			DebugMng.myTrace(`[update_check] ${FN_UPD_URL_OVERRIDE} 読込失敗、既定URLにフォールバック ${String(e)}`, 'ET');
			return defaultUrl;
		}
	}
	async #idxjs_found(o: T_FETCH, url: string, mbo: MessageBoxOptions) {
		if (CmnLib.debugLog) DebugMng.myTrace('[update_check] _index.jsonを取得しました', 'D');
		const oIdx = <T_upd__index_json>JSON.parse(o.txt);
		if (! await this.#dl_start(oIdx.version, mbo)) return;

		const key = this.#hInfo.platform +'_'+ this.#hInfo.arch;
	//	const key = this.#hInfo.platform +'_@'+ this.#hInfo.arch;
			// アーキテクチャがない場合の動作テスト
		const k = oIdx[key];
		if (k) {
			const {cn, path, sha512} = k;
			await this.#dl_app(url, key +'-'+ cn, path, sha512);
			await this.#dl_comp(mbo);
			return;
		}

		let d = '';
		const regOldSameKey = new RegExp('^'+ this.#hInfo.platform +'_');
		const a = Object.entries(<{[nm: string]: {
			path	: string,
			cn		: string,
			sha512?	: string,
		}}>oIdx)
		.filter(([nm])=> regOldSameKey.test(nm));
		for (const [, {path}] of a) d += '\n- '+ path;

		mbo.message = `CPU = ${this.#hInfo.arch}\nに対応するファイルが見つかりません。同じOSのファイルをすべてダウンロードしますか？`;
		mbo.detail = `${String(a.length)} 個ファイルがあります`+ d;
		const {response} = await this.#em.invoke('showMessageBox', mbo);
		if (response > 0) return;

		// ダウンロードは了解を得てから
		const aRes = await Promise.allSettled(a.map(([nm, {path, cn, sha512}])=> this.#dl_app(url, nm +'-'+ cn, path, sha512)));
		const ng = aRes.find(r=> r.status === 'rejected');
		if (ng) throw ng.reason;
		await this.#dl_comp(mbo);
	}
	async #idxjs_not_found(url: string, mbo: MessageBoxOptions) {
		const o = await this.#fetch2web(url +`latest${CmnLib.isMac ?'-mac' :''}.yml`);
		if (! o.ok) {
			if (CmnLib.debugLog) throw '[update_check] .ymlが見つかりません';
			return;
		}
		if (CmnLib.debugLog) DebugMng.myTrace('[update_check] .ymlを取得しました', 'D');
		const sYml = o.txt;
		const mv = /version: (.+)/.exec(sYml);
		const mv2 = mv?.[1];
		if (! mv2) throw '[update_check] .yml に version が見つかりません';

		if (! await this.#dl_start(mv2, mbo)) return;


		const mp = /path: (.+)/.exec(sYml);
		if (! mp) throw '[update_check] path が見つかりません';
		const [,path] = mp;
		if (! path) throw '[update_check] path が見つかりません.';
		if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] path=${path}`, 'D');

		const mc = /sha512: (.+)/.exec(sYml);
		if (! mc) throw '[update_check] sha512 が見つかりません';
		const [,sha] = mc;
		if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] sha=${sha ?? ''}=`, 'D');

		// (id)-1.0.0-arm64.dmg
		const [,id, arch] = /(.+)(\.\w+)/.exec(path) ?? ['', '', ''];
		await this.#dl_app(url, id + '-' + this.#hInfo.arch + arch, path, sha);
		await this.#dl_comp(mbo);
	}

	async #dl_start(netver: string, mbo: MessageBoxOptions): Promise<boolean> {
		const appver = this.#hInfo.getVersion;
		if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] 現在ver=${appver} 新規ver=${netver}`, 'D');
		if (netver === appver) {
			if (CmnLib.debugLog) DebugMng.myTrace('[update_check] バージョン更新なし', 'I');
			return false;
		}

		mbo.detail = `現在 NOW ver ${appver}\n新規 NEW ver ${netver}`;
		const {response} = await this.#em.invoke('showMessageBox', mbo);
		if (response > 0) return false;

		// アプリダウンロード
		if (CmnLib.debugLog) DebugMng.myTrace('[update_check] アプリダウンロード開始', 'D');

		return true;
	}
	// sha：配布側が書いた sha512（base64）。あれば、保存の前に照合する
	async #dl_app(url: string, urlApp: string, fn: string, sha?: string) {
		if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] アプリファイルDL試行... url=${url + urlApp}`, 'D');
		const o = await this.#fetchAb2web(url + urlApp);
		if (! o.ok) throw `[update_check] アプリファイルが見つかりません url=${url + urlApp}`;

		if (sha) await chkSha512(o.ab, sha, fn);
		else DebugMng.myTrace(`[update_check] 配布元に sha512 の指定が無く、照合できません file=${fn}`, 'W');

		const pathDL = this.#hInfo.downloads +'/'+ fn;
		if (CmnLib.debugLog) DebugMng.myTrace(`[update_check] pathDL=${pathDL}`, 'D');

		await this.writeFile(pathDL, new DataView(o.ab));
	}
	async #dl_comp(mbo: MessageBoxOptions) {
		if (CmnLib.debugLog) DebugMng.myTrace('アプリファイルを保存しました', 'D');

		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		mbo.buttons!.pop();
		mbo.message = `アプリ【${this.cfg.oCfg.book.title}】の更新パッケージを\nダウンロードしました`;
//			mbo.message = `アプリ【${this.cfg.oCfg.book.title}】の更新パッケージを\nダウンロードしました`+ (isOk ?'' :'が、破損しています。\n開発元に連絡してください');
		await this.#em.invoke('showMessageBox', mbo);
	}

	// アプリウインドウ設定
	protected override readonly	window: TTag = hArg=> {
		const x = argChk_Num(hArg, 'x', Number(this.val.getVal('sys:const.sn.nativeWindow.x', 0)));
		const y = argChk_Num(hArg, 'y', Number(this.val.getVal('sys:const.sn.nativeWindow.y', 0)));
		const w = argChk_Num(hArg, 'w', Number(this.val.getVal('sys:const.sn.nativeWindow.w', CmnLib.stageW)));
		const h = argChk_Num(hArg, 'h', Number(this.val.getVal('sys:const.sn.nativeWindow.h', CmnLib.stageH)));
		this.#em.invoke('window', argChk_Boolean(hArg, 'centering', false), x, y, CmnLib.stageW, CmnLib.stageH)
		.catch((e: unknown)=> DebugMng.myTrace(String(e), 'ET'));
		this.val.setVal_Nochk('sys', 'const.sn.nativeWindow.x', x);
		this.val.setVal_Nochk('sys', 'const.sn.nativeWindow.y', y);
		this.val.setVal_Nochk('sys', 'const.sn.nativeWindow.w', w);
		this.val.setVal_Nochk('sys', 'const.sn.nativeWindow.h', h);
		this.flush();

		return false;
	}

	override capturePage(path: string, w: number, h: number, fnc: ()=> void) {
		void this.#em.invoke('capturePage', path, w, h)
		.catch((e: unknown)=> DebugMng.myTrace(`[snapshot]保存に失敗しました ${String(e)}`))
		.finally(fnc);	// 失敗してもシナリオが止まったままにならないように
	}

	override async savePic(path: string, data_url: string) {
		const bs64 = data_url.slice(data_url.indexOf(',', 20) +1);
		await this.ensureFile(path);
		await this.writeFile(path, bs64, {encoding: 'base64'});
		if (CmnLib.debugLog) console.log(`画像ファイル ${path} を保存しました`);
	}

}
