import { t as e } from "./SysBase.js";
import { c as t, d as n, t as r, u as i, v as a } from "./CmnLib.js";
import { n as o } from "./CmnInterface.js";
import { t as s } from "./DebugMng.js";
import "./Config.js";
import { t as c } from "./Layer.js";
import { t as l } from "./PlgLayer.js";
// src/sn/chkSha512.ts
async function u(e, t, n) {
	let r = t.trim().replace(/^(['"])(.*)\1$/, "$2"), i = await crypto.subtle.digest("SHA-512", e), a = "";
	for (let e of new Uint8Array(i)) a += String.fromCharCode(e);
	if (btoa(a) !== r) throw `[update_check] ダウンロードしたファイルが壊れているか、配布元の指定と一致しません（sha512） file=${n}`;
}
// src/IpcRenderer.ts
var d = class {
	send(e, ...t) {
		window.electron.ipcRenderer.send(e, ...t);
	}
	invoke(e, ...t) {
		return window.electron.ipcRenderer.invoke(e, ...t);
	}
}, f = class {
	on(e, t) {
		return window.electron.ipcRenderer.on(e, t);
	}
	once(e, t) {
		return window.electron.ipcRenderer.once(e, t);
	}
}, 
// src/sn/SysApp.ts
p = "doc_crypto", m = "upd_url.json", h = class extends e {
	constructor(...[e = {}, t = {
		cur: "prj/",
		crypto: !1,
		dip: ""
	}]) {
		super(e, t), this.loaded(e, t);
	}
	async loaded(...[e, t]) {
		await super.loaded(e, t), this.#e = await this.#t.invoke("getInfo"), r.isPackaged = this.#e.isPackaged, this.#n.on("log", (e, t) => console.info("main: %o", t)), this.$path_downloads = this.#e.downloads.replaceAll("\\", "/") + "/", r.isDbg = !!this.#e.env.SKYNOVEL_DBG && !r.isPackaged, r.isDbg && (this.extPort = a(this.#e.env.SKYNOVEL_PORT ?? "3776")), await this.run();
	}
	#e = {
		getAppPath: "",
		isPackaged: !1,
		downloads: "",
		userData: "",
		getVersion: "",
		homepage: "",
		env: {},
		platform: "",
		arch: ""
	};
	#t = new d();
	#n = new f();
	use4ViteElectron(e, t, n, r) {
		return e.startsWith("userdata:/") ? (n.use((e, n) => void this.readFile(t, "base64").then((n) => {
			let r = new Image();
			r.src = `data:image/${t.endsWith(".png") ? "png" : "jpeg"};base64,${n}`, e.data = r;
		}).catch((t) => r.errScript(`FrameMng use ロード失敗です fn:${e.name} ${String(t)}`, !1)).finally(() => n())), !0) : !1;
	}
	#r = (e) => this.#t.invoke("fetch", e);
	#i = (e) => this.#t.invoke("fetchAb", e);
	ensureFile = (e) => this.#t.invoke("ensureFile", e);
	async readFile(e, t) {
		return this.#t.invoke("readFile", e, t);
	}
	writeFile = (e, t, n) => this.#t.invoke("writeFile", e, t, n);
	appendFile = (e, t) => this.#t.invoke("appendFile", e, t);
	outputFile = (e, t) => this.#t.invoke("outputFile", e, t);
	isApp = !0;
	$path_userdata = "";
	$path_downloads = "";
	flush(e = !1) {
		if (e) {
			this.#a = !1, this.flushSub(!0);
			return;
		}
		if (this.#a) return;
		this.#a = !0;
		let { port1: t, port2: n } = new MessageChannel();
		t.onmessage = () => {
			t.close(), this.#o();
		}, n.postMessage(null);
	}
	#a = !1;
	#o = () => {
		this.#a && (this.#a = !1, this.flushSub());
	};
	async initVal(e, t) {
		e["const.sn.isDebugger"] = !1, this.$path_userdata = r.isDbg ? this.#e.getAppPath.slice(0, -3) + ".vscode/" : this.#e.userData.replaceAll("\\", "/") + "/", this.flushSub = (e) => {
			this.#t.invoke("flush", JSON.parse(JSON.stringify(this.data)), e);
		}, await this.#s();
		let n = e["const.sn.isFirstBoot"] = await this.#t.invoke("Store_isEmpty");
		n ? (this.data.sys = o(), this.data.mark = {}, this.data.kidoku = {}) : this.setData(await this.#t.invoke("Store_get"));
		let a = i(this.data.sys, "const.sn.nativeWindow.x", 0), s = i(this.data.sys, "const.sn.nativeWindow.y", 0), c = this.data.sys["const.sn.nativeWindow.w"] || r.stageW, l = this.data.sys["const.sn.nativeWindow.h"] || r.stageH, u = !1;
		this.#l("save_win_inf", (n, { x: r, y: i, w: a, h: o }) => {
			this.data.sys["const.sn.nativeWindow.x"] = r, this.data.sys["const.sn.nativeWindow.y"] = i, this.data.sys["const.sn.nativeWindow.w"] = a, this.data.sys["const.sn.nativeWindow.h"] = o, e["const.sn.screenResolutionX"] = screen.availWidth, e["const.sn.screenResolutionY"] = screen.availHeight, u ? this.flush() : (u = !0, t(this.data));
		}), await this.#t.invoke("inited", this.cfg.oCfg, {
			c: n,
			x: a,
			y: s,
			w: c,
			h: l
		});
	}
	#s = () => this.#t.invoke("Store", {
		cwd: this.$path_userdata + "storage",
		name: this.arg.crypto ? "data_" : "data",
		encryptionKey: this.arg.crypto ? this.stk() : void 0
	});
	init(e, t, n) {
		let r = super.init(e, t, n);
		document.body.style.backgroundColor = "#000", this.#l("shutdown", (e) => this.main?.destroy());
		let i = new MouseEvent("click");
		return this.#l("fire", (e, t) => this.fire(t, i)), r;
	}
	#c = [];
	#l(e, t) {
		this.#c.push(this.#n.on(e, t));
	}
	destroy() {
		for (let e of this.#c) e();
		this.#c = [], super.destroy();
	}
	cvsResize() {
		if (super.cvsResize(), !this.main) return;
		let e = this.main.cvs, t = e.parentElement?.style;
		if (!t) return;
		let n = e.style;
		this.isFullScr ? (t.position = "", t.width = "", t.height = "", n.position = "fixed", n.left = `${String(this.ofsLeft4elm)}px`, n.top = `${String(this.ofsTop4elm)}px`) : (t.position = "relative", t.width = `${String(this.cvsWidth)}px`, t.height = `${String(this.cvsHeight)}px`, n.position = "relative", n.left = "", n.top = "");
	}
	copyBMFolder = (e, t) => {
		let n = `${this.$path_userdata}storage/${String(e)}/`, r = `${this.$path_userdata}storage/${String(t)}/`;
		this.#t.invoke("existsSync", n).then(async (e) => {
			e && await this.#t.invoke("copy", n, r);
		});
	};
	eraseBMFolder = (e) => {
		this.#t.invoke("remove", `${this.$path_userdata}storage/${String(e)}/`);
	};
	close = () => (this.#o(), this.#t.invoke("win_close"), !1);
	_export = () => (this.#o(), this.#t.invoke("zip", this.$path_userdata + "storage/", (this.arg.crypto ? "data_" : "data") + ".json", this.$path_downloads + (this.arg.crypto ? "" : "no_crypto_") + this.cfg.headNs + n("-", "_", "") + ".spd").then(() => {
		r.debugLog && console.log("プレイデータをエクスポートしました"), this.fire("sn:exported", new MouseEvent("click"));
	}).catch((e) => console.error(`[export] err: ${String(e)}`)), !1);
	_import = () => (this.#t.invoke("showOpenDialog", {
		title: "play data import",
		filters: [{
			name: "sn import",
			extensions: ["spd", "swpd"]
		}],
		properties: ["openFile"]
	}).then(async ({ canceled: e, filePaths: [t] }) => {
		!e && t && (/\.swpd$/i.test(t) ? await this.#d(t) : await this.#u(t), r.debugLog && console.log("プレイデータをインポートしました"), this.fire("sn:imported", new MouseEvent("click")));
	}).catch((e) => console.error(`[import] err: ${String(e)}`)), !1);
	async #u(e) {
		let t = this.flush, n;
		this.flush = () => {};
		try {
			await this.#t.invoke("unzip", e, this.$path_userdata + "storage/", {
				name: this.arg.crypto ? "data_" : "data",
				encryptionKey: this.arg.crypto ? this.stk() : void 0,
				ns: this.cfg.oCfg.save_ns
			}), await this.#s(), n = await this.#t.invoke("Store_get"), this.setData(n);
		} finally {
			this.flush = t;
		}
		this.flush(), this.val.updateData(n);
	}
	async #d(e) {
		let t = await this.readFile(e, "utf8"), n = JSON.parse(this.arg.crypto ? await this.dec("json", t) : t);
		{
			let e = this.cfg.oCfg.save_ns, t = n?.sys;
			if (!t) throw Error("セーブデータの内容がありません");
			let r = t["const.sn.cfg.ns"];
			if (r && r !== e) throw Error(`別のゲーム【プロジェクト名=${JSON.stringify(r)}】のプレイデータです`);
		}
		let { sys: r, mark: i, kidoku: a } = n;
		if (!i || !a) throw Error("セーブデータの内容がありません");
		for (let [e, t] of Object.entries(this.data.sys)) e.startsWith("const.sn.nativeWindow.") && (r[e] = t);
		this.setData({
			sys: r,
			mark: i,
			kidoku: a
		}), this.flush(!0), this.val.updateData({
			sys: r,
			mark: i,
			kidoku: a
		});
	}
	navigate_to = (e) => {
		let { url: t } = e;
		if (!t) throw "[navigate_to] urlは必須です";
		let n = (
		// src/urlKind.ts
		function(e) {
			let t = e.replaceAll(/[\t\n\r]/g, "").trim();
			if (t.startsWith("//")) return "os";
			let n = /^([a-z][\d+.a-z-]*):/i.exec(t)?.[1]?.toLowerCase();
			return n === void 0 ? "page" : [
				"http",
				"https",
				"mailto"
			].includes(n) ? "os" : "deny";
		})(t);
		return n === "page" ? globalThis.open(t, "_blank") : n === "os" ? this.#t.invoke("navigate_to", t.startsWith("//") ? "https:" + t : t).catch((e) => s.myTrace(`[navigate_to] ${String(e)}`, "ET")) : s.myTrace(`[navigate_to] 開けるのは http・https・mailto と相対指定だけです url:${t}`, "ET"), !1;
	};
	titleSub(e) {
		this.#t.invoke("win_setTitle", e);
	}
	tglFlscr_sub = async () => this.#t.invoke("isSimpleFullScreen").then(async (e) => {
		this.isFullScr = !e, await this.#t.invoke("setSimpleFullScreen", this.isFullScr);
	});
	update_check = (e) => {
		let { url: t } = e;
		if (!t) throw "[update_check] urlは必須です";
		if (!t.endsWith("/")) throw "[update_check] urlの末尾は/にして下さい";
		return this.#p(t).then(async (e) => {
			r.debugLog && s.myTrace(`[update_check] url=${e}`, "D");
			let t = {
				title: "アプリ更新",
				icon: this.#e.getAppPath + `/${this.arg.crypto ? p : "doc"}/icon.png`,
				buttons: ["OK", "Cancel"],
				defaultId: 0,
				cancelId: 1,
				message: `アプリ【${this.cfg.oCfg.book.title}】に更新があります。
ダウンロードしますか？`
			}, n;
			try {
				n = await this.#r(e + "_index.json");
			} catch (e) {
				await this.#f(t, e);
				return;
			}
			n.ok ? await this.#m(n, e, t) : await this.#h(e, t);
		}).catch((e) => s.myTrace(String(e), "ET")), !1;
	};
	async #f(e, t) {
		s.myTrace(String(t), "E"), await this.#t.invoke("showMessageBox", {
			...e,
			buttons: ["OK"],
			defaultId: 0,
			cancelId: 0,
			message: `アプリ【${this.cfg.oCfg.book.title}】の更新確認に失敗しました。
更新サーバーに接続できません。`,
			detail: "配布元がアップデート機能の提供を終了している可能性があります。" + (this.#e.homepage ? `
配布元にお問い合わせください: ${this.#e.homepage}` : "")
		});
		let { pub_url: n } = this.cfg.oCfg.book;
		if (!n) return;
		let { response: r } = await this.#t.invoke("showMessageBox", {
			...e,
			buttons: ["OK", "Cancel"],
			defaultId: 0,
			cancelId: 1,
			message: "出版者サイトを開きますか？",
			detail: n
		});
		r > 0 || this.#t.invoke("navigate_to", n);
	}
	async #p(e) {
		let t = this.$path_userdata + m;
		try {
			if (!await this.#t.invoke("existsSync", t)) return e;
			let n = await this.readFile(t, "utf8"), { url: i } = JSON.parse(await this.dec("json", n));
			if (!i?.endsWith("/")) throw `${m} の url が不正です（末尾/が必要）`;
			return r.debugLog && s.myTrace(`[update_check] ${m} でURLを上書きしました url=${i}`, "D"), i;
		} catch (t) {
			return s.myTrace(`[update_check] ${m} 読込失敗、既定URLにフォールバック ${String(t)}`, "ET"), e;
		}
	}
	async #m(e, t, n) {
		r.debugLog && s.myTrace("[update_check] _index.jsonを取得しました", "D");
		let i = JSON.parse(e.txt);
		if (!await this.#g(i.version, n)) return;
		let a = this.#e.platform + "_" + this.#e.arch, o = i[a];
		if (o) {
			let { cn: e, path: r, sha512: i } = o;
			await this.#_(t, a + "-" + e, r, i), await this.#v(n);
			return;
		}
		let c = "", l = RegExp("^" + this.#e.platform + "_"), u = Object.entries(i).filter(([e]) => l.test(e));
		for (let [, { path: e }] of u) c += "\n- " + e;
		n.message = `CPU = ${this.#e.arch}
に対応するファイルが見つかりません。同じOSのファイルをすべてダウンロードしますか？`, n.detail = `${String(u.length)} 個ファイルがあります` + c;
		let { response: d } = await this.#t.invoke("showMessageBox", n);
		if (d > 0) return;
		let f = (await Promise.allSettled(u.map(([e, { path: n, cn: r, sha512: i }]) => this.#_(t, e + "-" + r, n, i)))).find((e) => e.status === "rejected");
		if (f) throw f.reason;
		await this.#v(n);
	}
	async #h(e, t) {
		let n = await this.#r(e + `latest${r.isMac ? "-mac" : ""}.yml`);
		if (!n.ok) {
			if (r.debugLog) throw "[update_check] .ymlが見つかりません";
			return;
		}
		r.debugLog && s.myTrace("[update_check] .ymlを取得しました", "D");
		let i = n.txt, a = /version: (.+)/.exec(i)?.[1];
		if (!a) throw "[update_check] .yml に version が見つかりません";
		if (!await this.#g(a, t)) return;
		let o = /path: (.+)/.exec(i);
		if (!o) throw "[update_check] path が見つかりません";
		let [, c] = o;
		if (!c) throw "[update_check] path が見つかりません.";
		r.debugLog && s.myTrace(`[update_check] path=${c}`, "D");
		let l = /sha512: (.+)/.exec(i);
		if (!l) throw "[update_check] sha512 が見つかりません";
		let [, u] = l;
		r.debugLog && s.myTrace(`[update_check] sha=${u ?? ""}=`, "D");
		let [, d, f] = /(.+)(\.\w+)/.exec(c) ?? [
			"",
			"",
			""
		];
		await this.#_(e, d + "-" + this.#e.arch + f, c, u), await this.#v(t);
	}
	async #g(e, t) {
		let n = this.#e.getVersion;
		if (r.debugLog && s.myTrace(`[update_check] 現在ver=${n} 新規ver=${e}`, "D"), e === n) return r.debugLog && s.myTrace("[update_check] バージョン更新なし", "I"), !1;
		t.detail = `現在 NOW ver ${n}
新規 NEW ver ${e}`;
		let { response: i } = await this.#t.invoke("showMessageBox", t);
		return i > 0 ? !1 : (r.debugLog && s.myTrace("[update_check] アプリダウンロード開始", "D"), !0);
	}
	async #_(e, t, n, i) {
		r.debugLog && s.myTrace(`[update_check] アプリファイルDL試行... url=${e + t}`, "D");
		let a = await this.#i(e + t);
		if (!a.ok) throw `[update_check] アプリファイルが見つかりません url=${e + t}`;
		i ? await u(a.ab, i, n) : s.myTrace(`[update_check] 配布元に sha512 の指定が無く、照合できません file=${n}`, "W");
		let o = this.#e.downloads + "/" + n;
		r.debugLog && s.myTrace(`[update_check] pathDL=${o}`, "D"), await this.writeFile(o, new DataView(a.ab));
	}
	async #v(e) {
		r.debugLog && s.myTrace("アプリファイルを保存しました", "D"), e.buttons.pop(), e.message = `アプリ【${this.cfg.oCfg.book.title}】の更新パッケージを
ダウンロードしました`, await this.#t.invoke("showMessageBox", e);
	}
	window = (e) => {
		let n = i(e, "x", Number(this.val.getVal("sys:const.sn.nativeWindow.x", 0))), a = i(e, "y", Number(this.val.getVal("sys:const.sn.nativeWindow.y", 0))), o = i(e, "w", Number(this.val.getVal("sys:const.sn.nativeWindow.w", r.stageW))), c = i(e, "h", Number(this.val.getVal("sys:const.sn.nativeWindow.h", r.stageH)));
		return this.#t.invoke("window", t(e, "centering", !1), n, a, r.stageW, r.stageH).catch((e) => s.myTrace(String(e), "ET")), this.val.setVal_Nochk("sys", "const.sn.nativeWindow.x", n), this.val.setVal_Nochk("sys", "const.sn.nativeWindow.y", a), this.val.setVal_Nochk("sys", "const.sn.nativeWindow.w", o), this.val.setVal_Nochk("sys", "const.sn.nativeWindow.h", c), this.flush(), !1;
	};
	capturePage(e, t, n, r) {
		this.#t.invoke("capturePage", e, t, n).catch((e) => s.myTrace(`[snapshot]保存に失敗しました ${String(e)}`)).finally(r);
	}
	async savePic(e, t) {
		let n = t.slice(t.indexOf(",", 20) + 1);
		await this.ensureFile(e), await this.writeFile(e, n, { encoding: "base64" }), r.debugLog && console.log(`画像ファイル ${e} を保存しました`);
	}
};
export { r as CmnLib, c as Layer, l as PlgLayer, h as SysApp, t as argChk_Boolean, i as argChk_Num };

//# sourceMappingURL=app.js.map