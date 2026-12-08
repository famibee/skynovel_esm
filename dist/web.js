import { t as e } from "./SysBase.js";
import { l as t, s as n, t as r, u as i } from "./CmnLib.js";
import { t as a } from "./Layer.js";
import { t as o } from "./PlgLayer.js";
// src/sn/localStore.ts
var s = {
	get(e) {
		let t = localStorage.getItem(e);
		if (t !== null) try {
			return JSON.parse(t);
		} catch {
			return;
		}
	},
	set(e, t) {
		localStorage.setItem(e, JSON.stringify(t));
	},
	remove(e) {
		localStorage.removeItem(e);
	}
}, c = 160, l = 500, u = new EventTarget(), d = !1;
function f() {
	let e = globalThis.outerWidth - globalThis.innerWidth > c || globalThis.outerHeight - globalThis.innerHeight > c;
	e !== d && (d = e, e && u.dispatchEvent(new Event("open")));
}
globalThis.addEventListener("resize", f, { passive: !0 }), setInterval(f, l);
// src/sn/SysWeb.ts
var p = class a extends e {
	static #e(e, t) {
		let n = document.createElement("a");
		n.href = e, n.download = t, n.click();
	}
	#t;
	constructor(...[e = {}, t = {
		cur: "prj/",
		crypto: !1,
		dip: ""
	}]) {
		super(e, t);
		let n = t.cur.split("/");
		this.#t = n.length > 2 ? n.slice(0, -2).join("/") + "/" : "", this.loaded(e, t);
	}
	async loaded(...[e, i]) {
		await super.loaded(e, i), document.querySelectorAll("[data-prj]").forEach((e) => {
			let t = e.attributes.getNamedItem("data-prj");
			t && e.addEventListener("click", () => {
				this.runSN(t.value);
			}, { passive: !0 });
		}), document.querySelectorAll("[data-reload]").forEach((e) => e.addEventListener("click", () => {
			this.run();
		}, { passive: !0 })), i.dip && (r.hDip = JSON.parse(i.dip));
		let a = new URLSearchParams(location.search), o = a.get("dip");
		if (o && (r.hDip = {
			...r.hDip,
			...JSON.parse(o.replaceAll("%2C", ","))
		}), !n(r.hDip, "oninit_run", !0)) return;
		n(r.hDip, "dbg", !1) && (r.isDbg = !0, this.fetch = (e, t) => fetch(e, {
			...t,
			mode: "cors"
		})), this.extPort = t(r.hDip, "port", this.extPort);
		let s = a.get("cur");
		s && (i.cur = this.#t + s + "/"), await this.run();
	}
	#n = ":";
	async runSN(e) {
		this.arg.cur = this.#t + e + "/", this.#n !== this.arg.cur && (this.#n = this.arg.cur, await this.run());
	}
	async initVal(e, t) {
		let n = encodeURIComponent(document.location.hostname);
		e["const.sn.isDebugger"] = n === "localhost" || n === "127.0.0.1";
		let r = this.cfg.headNs, i = 0, a = 0;
		this.flushSub = this.arg.crypto ? async () => {
			let e = ++i, [t, n, o] = await Promise.all([
				this.enc(JSON.stringify(this.data.sys)),
				this.enc(JSON.stringify(this.data.mark)),
				this.enc(JSON.stringify(this.data.kidoku))
			]);
			e < a || (a = e, s.set(r + "sys_", t), s.set(r + "mark_", n), s.set(r + "kidoku_", o));
		} : () => {
			s.set(r + "sys", this.data.sys), s.set(r + "mark", this.data.mark), s.set(r + "kidoku", this.data.kidoku);
		};
		let o = r + (this.arg.crypto ? "sys_" : "sys");
		if (e["const.sn.isFirstBoot"] = s.get(o) === void 0) {
			this.data.sys = {}, this.data.mark = {}, this.data.kidoku = {}, t(this.data);
			return;
		}
		if (!this.arg.crypto) {
			this.data.sys = s.get(r + "sys"), this.data.mark = s.get(r + "mark"), this.data.kidoku = s.get(r + "kidoku"), t(this.data);
			return;
		}
		let c = "";
		try {
			c = "sys", this.data.sys = JSON.parse(await this.dec("json", s.get(r + "sys_"))), c += String(this.val.getVal("sys:TextLayer.Back.Alpha", 1)), c = "mark", this.data.mark = JSON.parse(await this.dec("json", s.get(r + "mark_"))), c = "kidoku", this.data.kidoku = JSON.parse(await this.dec("json", s.get(r + "kidoku_")));
		} catch (e) {
			console.error(`セーブデータ（${c}）が壊れています。一度クリアする必要があります(a) %o`, e);
		}
		t(this.data);
	}
	init(e, t, n) {
		let r = super.init(e, t, n), i = t.view.parentElement;
		if ("requestFullscreen" in document.body) this.tglFlscr_sub = () => this.isFullScr ? document.exitFullscreen() : i.requestFullscreen(), this.elc.add(document, "fullscreenchange", () => {
			this.isFullScr = !!document.fullscreenElement;
		});
		else {
			let e = document;
			this.tglFlscr_sub = () => this.isFullScr ? e.webkitCancelFullScreen() : i.webkitRequestFullscreen(), this.elc.add(document, "webkitfullscreenchange", () => {
				this.isFullScr = !!e.webkitFullscreenElement;
			});
		}
		return this.cfg.oCfg.debug.devtool || this.elc.add(u, "open", () => {
			console.error("DevToolは禁止されています。許可する場合は【プロジェクト設定】の【devtool】をONに。"), this.main?.destroy();
		}, {
			once: !0,
			passive: !0
		}), r;
	}
	cvsResize() {
		if (super.cvsResize(), !this.isFullScr || !this.main) return;
		let e = this.main.cvs.style;
		e.width = e.height = "";
	}
	pathBaseCnvSnPath4Dbg = "${pathbase}/";
	_export = () => ((async () => {
		let e = JSON.stringify({
			sys: this.data.sys,
			mark: this.data.mark,
			kidoku: this.data.kidoku
		}), t = this.arg.crypto ? await this.enc(e) : e, n = new Blob([t], { type: "text/json" });
		a.#e(URL.createObjectURL(n), (this.arg.crypto ? "" : "no_crypto_") + this.cfg.headNs + i("-", "_", "") + ".swpd"), r.debugLog && console.log("プレイデータをエクスポートしました"), setTimeout(() => this.fire("sn:exported", new MouseEvent("click")), 10);
	})().catch((e) => console.error(`プレイデータのエクスポートに失敗しました ${String(e)}`)), !1);
	_import = () => (new Promise((e, t) => {
		let n = document.createElement("input");
		n.type = "file", n.accept = ".swpd, text/plain", n.onchange = () => {
			let r = n.files?.[0];
			r ? e(r) : t(/* @__PURE__ */ Error("ファイル選択に失敗しました"));
		}, n.click();
	}).then(async (e) => {
		let t = await e.text(), n = JSON.parse(this.arg.crypto ? await this.dec("json", t) : t);
		n.sys["const.sn.cfg.ns"] === this.cfg.oCfg.save_ns ? (this.setData(n), this.flush(), this.val.updateData(n), r.debugLog && console.log("プレイデータをインポートしました"), this.fire("sn:imported", new MouseEvent("click"))) : console.error(`別のゲーム【プロジェクト名=${n.sys["const.sn.cfg.ns"]}】のプレイデータです`);
	}).catch((e) => console.error(`異常なプレイデータです ${String(e)}`)), !1);
	navigate_to = (e) => {
		let { url: t } = e;
		if (!t) throw "[navigate_to] urlは必須です";
		return globalThis.open(t, "_blank"), !1;
	};
	titleSub(e) {
		document.title = e, document.querySelectorAll("[data-title]").forEach((t) => {
			t.textContent = e;
		});
	}
	async savePic(e, t) {
		a.#e(t, e), r.debugLog && console.log("画像ファイルをダウンロードします");
	}
	#r = {};
	async appendFile(e, t) {
		let n = (this.#r[e] ?? "") + t;
		this.#r[e] = n, await this.outputFile(e, n);
	}
	async outputFile(e, t) {
		a.#e(URL.createObjectURL(new Blob([t], { type: "text/json" })), e);
	}
};
export { r as CmnLib, a as Layer, o as PlgLayer, p as SysWeb, n as argChk_Boolean, t as argChk_Num };

//# sourceMappingURL=web.js.map