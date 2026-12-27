import { BrowserWindow as e, app as t, dialog as n, ipcMain as r, nativeImage as i, screen as a, shell as o } from "electron";
import { existsSync as s } from "node:fs";
import { appendFile as c, readFile as l, readdir as u, rename as d, writeFile as f } from "node:fs/promises";
import { copy as p, ensureDir as m, ensureFile as h, outputFile as g, remove as _ } from "fs-extra/esm";
import v from "electron-store";
import { relative as y, resolve as b, sep as x } from "node:path";
import S from "adm-zip";
// src/unzipSave.ts
async function C(e, t, n) {
	let r = new S();
	for (let n of await u(e, {
		recursive: !0,
		withFileTypes: !0
	})) {
		if (!n.isFile() || n.name === ".DS_Store" || n.name.startsWith("._")) continue;
		let i = b(n.parentPath, n.name), a = y(e, i).split(x).join("/");
		a !== t && /^data_?\.json(\..*)?$/i.test(a.replace(/[. ]+$/, "")) || r.addFile(a, await l(i));
	}
	await r.writeZipPromise(n);
}
async function w(e, t, n) {
	await D(t);
	let r = new S(e), i = T(t), a = i + ".import_tmp", o = E(t);
	await _(a);
	try {
		await m(a), r.extractAllTo(a, !0), await O(a), n?.(a);
		let e = s(i);
		e && (await _(o), await d(i, o));
		try {
			await d(a, i);
		} catch (t) {
			throw e && await d(o, i), t;
		}
		e && await _(o).catch((e) => console.error(e));
	} finally {
		await _(a);
	}
}
var T = (e) => e.replace(/[/\\]+$/, ""), E = (e) => T(e) + ".import_bak";
async function D(e) {
	let t = T(e), n = E(e);
	!s(t) && s(n) && await d(n, t);
}
async function O(e) {
	if (!s(e + "/data_.json")) {
		if (!s(e + "/data.json")) throw Error("セーブデータのファイルではありません");
		if (!JSON.parse(await l(e + "/data.json", "utf8"))?.sys) throw Error("セーブデータの内容がありません");
	}
}
// src/appMain_cmn.ts
var k = class e {
	bw;
	version;
	static init(t) {
		e.#e = t, v.initRenderer();
	}
	static #e;
	#t;
	#n = {
		getAppPath: t.getAppPath(),
		isPackaged: t.isPackaged,
		downloads: t.getPath("downloads"),
		userData: t.getPath("userData"),
		getVersion: "",
		homepage: "",
		env: { ...process.env },
		platform: process.platform,
		arch: process.arch
	};
	#r = 0;
	#i = 0;
	#a = 0;
	#o = 0;
	constructor(t, r, a = "") {
		this.bw = t, this.version = r;
		let u = e.#e;
		this.#t = process.platform === "win32", t.webContents.on("devtools-opened", () => this.#l()), u.handle("openDevTools", () => t.webContents.openDevTools()), this.#n.getVersion = r, this.#n.homepage = a, u.handle("getInfo", () => this.#n), u.handle("inited", (e, t, n) => this.#s(t, n)), u.handle("fetch", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				txt: await n.text()
			};
		}), u.handle("fetchAb", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				ab: await n.arrayBuffer()
			};
		}), u.handle("existsSync", (e, t) => s(t)), u.handle("copy", (e, t, n) => p(t, n)), u.handle("remove", (e, t) => _(t)), u.handle("ensureFile", (e, t) => h(t)), u.handle("readFile", (e, t, n) => l(t, n)), u.handle("writeFile", (e, t, n, r) => f(t, n, r)), u.handle("appendFile", (e, t, n) => c(t, n).catch((e) => console.error(e))), u.handle("outputFile", (e, t, n) => g(t, n).catch((e) => console.error(e))), u.handle("win_close", () => t.close()), u.handle("win_setTitle", (e, n) => t.setTitle(n)), u.handle("showMessageBox", (e, r) => n.showMessageBox(t, r)), u.handle("showOpenDialog", (e, r) => n.showOpenDialog(t, r));
		let d = async (e, t) => {
			let n;
			return Promise.race([e, new Promise((e, r) => {
				n = setTimeout(() => r(/* @__PURE__ */ Error(`${t}が時間内に返りません`)), 3e3);
			})]).finally(() => clearTimeout(n));
		}, m = async (e) => {
			let n = e.endsWith(".png") ? {
				format: "png",
				optimizeForSpeed: !0
			} : {
				format: "jpeg",
				quality: 100
			}, r = t.webContents;
			if (r.debugger.isAttached()) return console.error("capturePage: すでにデバッガが使われているので capturePage() で撮ります"), d(r.capturePage(), "capturePage()");
			try {
				r.debugger.attach("1.3");
			} catch (e) {
				return console.error(`capturePage: デバッガを使えないので capturePage() で撮ります ${String(e)}`), d(r.capturePage(), "capturePage()");
			}
			try {
				let { data: e } = await d(r.debugger.sendCommand("Page.captureScreenshot", {
					...n,
					fromSurface: !0
				}), "Page.captureScreenshot");
				return i.createFromBuffer(Buffer.from(e, "base64"));
			} catch (e) {
				return console.error(`capturePage: Page.captureScreenshot に失敗したので capturePage() で撮ります ${String(e)}`), await d(r.capturePage(), "capturePage()");
			} finally {
				try {
					r.debugger.detach();
				} catch {}
			}
		}, y = Promise.resolve(), b = (e) => {
			let t = () => m(e), n = y.then(t, t);
			return y = n.catch(() => {}), n;
		};
		u.handle("capturePage", (e, t, n, r) => b(t).then(async (e) => {
			if (e.isEmpty()) throw Error("撮影した画像が空です");
			await h(t);
			let i = e.resize({
				width: n,
				height: r,
				quality: "best"
			}), a = t.endsWith(".png") ? i.toPNG() : i.toJPEG(80);
			await f(t, a);
		})), u.handle("navigate_to", async (e, t) => {
			let { protocol: n, href: r } = new URL(t);
			if (![
				"http:",
				"https:",
				"mailto:"
			].includes(n)) throw Error(`開けないURLです url:${t}`);
			await o.openExternal(r);
		});
		let x, S, T, E = () => {
			if (!S) return;
			let e = S;
			S = void 0;
			try {
				x.store = e;
			} catch (e) {
				console.error(`セーブデータの書き込みに失敗しました ${String(e)}`);
			}
		}, O = () => {
			T = setTimeout(() => {
				T = void 0, S && (E(), O());
			}, 500);
		};
		t.on("close", E), u.handle("Store", async (e, t) => {
			t.cwd && await D(t.cwd), E(), x = new v(t);
		}), u.handle("flush", (e, t, n) => {
			S = t, (n || !T) && (E(), T || O());
		}), u.handle("Store_isEmpty", () => (E(), x.size === 0)), u.handle("Store_get", () => (E(), x.store)), u.handle("zip", (e, t, n, r) => (E(), C(t, n, r))), u.handle("unzip", (e, t, n, r) => {
			E();
			let { name: i, encryptionKey: a, ns: o } = r;
			return w(t, n, (e) => {
				{
					let t = new v({
						cwd: e,
						name: i,
						...a ? { encryptionKey: a } : {}
					}).store, n = o, r = t?.sys;
					if (!r) throw Error("セーブデータの内容がありません");
					let s = r["const.sn.cfg.ns"];
					if (s && s !== n) throw Error(`別のゲーム【プロジェクト名=${JSON.stringify(s)}】のプレイデータです`);
				}
			});
		}), u.handle("isSimpleFullScreen", () => t.simpleFullScreen), this.#t ? (u.handle("setSimpleFullScreen", (e, n) => {
			this.#p = () => {}, t.setSimpleFullScreen(n), n || (t.setPosition(this.#r, this.#i), t.setContentSize(this.#a, this.#o)), this.#p = () => this.#m();
		}), t.on("enter-full-screen", () => {
			this.#p = () => {}, t.setContentSize(this.#d.width, this.#d.height), this.#p = () => this.#m();
		}), t.on("leave-full-screen", () => {
			this.#g(!1, this.#r, this.#i, this.#a, this.#o);
		})) : u.handle("setSimpleFullScreen", (e, n) => {
			t.setSimpleFullScreen(n), n || t.setContentSize(this.#a, this.#o);
		}), u.handle("window", (e, t, n, r, i, a) => this.#g(t, n, r, i, a)), t.on("move", () => this.#p()), t.on("resize", () => this.#p()), this.#u();
	}
	#s(e, t) {
		let { width: n, height: r } = e.window, { c: i, x: a, y: o, w: s } = t;
		this.#c = n / r;
		let c = s === n ? r : s / this.#c;
		this.#t || this.bw.setAspectRatio(this.#c), this.#g(i, a, o, s, c), this.bw.show(), this.#p = () => this.#m(), e.debug.devtool ? (this.#l = () => {}, this.openDevTools = () => this.bw.webContents.openDevTools({ mode: "detach" }), this.openDevTools()) : this.#l = () => {
			this.bw.webContents.closeDevTools(), this.bw.setTitle("DevToolは禁止されています。許可する場合は【プロジェクト設定】の【devtool】をONに。"), this.sendShutdown();
		};
	}
	#c = 0;
	#l = () => this.bw.webContents.closeDevTools();
	#u() {
		let e = a.getCursorScreenPoint(), t = a.getDisplayNearestPoint(e);
		this.#d = t.workAreaSize;
	}
	#d;
	#f(e, t, n, r) {
		return a.getAllDisplays().some(({ bounds: i }) => e >= i.x && t >= i.y && e + n <= i.x + i.width && t + r <= i.y + i.height);
	}
	#p = () => {};
	#m() {
		if (this.#h) return;
		this.#p = () => {};
		let [e, t] = this.bw.getPosition(), [n, r] = this.bw.getContentSize();
		this.#h = setTimeout(() => {
			this.#h = void 0;
			let [i = 0, a = 0] = this.bw.getPosition(), [o = 0, s = 0] = this.bw.getContentSize();
			if (e !== i || t !== a || n !== o || r !== s) {
				this.#m();
				return;
			}
			this.#p = () => this.#m();
			let c = o, l = s;
			this.#t && (n === o ? l = o / this.#c : c = s * this.#c), this.#g(!1, i, a, c, l);
		}, 1e3 / 60 * 10);
	}
	#h = void 0;
	#g(e, t, n, r, i) {
		if (this.bw.simpleFullScreen) return;
		let a = e || !this.#f(t, n, r, i);
		this.#p = () => {};
		let o = this.#r = Math.round(a ? (this.#d.width - r) * .5 : t), s = this.#i = Math.round(a ? (this.#d.height - i) * .5 : n);
		this.bw.setPosition(o, s);
		let c = this.#a = Math.round(r), l = this.#o = Math.round(i);
		this.bw.setContentSize(c, l), a || this.#u(), this.sendSaveWinInf({
			x: o,
			y: s,
			w: c,
			h: l
		}), this.#p = () => this.#m();
	}
	sendShutdown() {}
	sendSaveWinInf(e) {}
	openDevTools = () => {};
}, 
// src/IpcMain.ts
A = class {
	#e = [];
	#t = [];
	on(e, t) {
		this.#e.push(e), r.on(e, (e, ...n) => void t(e, ...n));
	}
	handle(e, t) {
		this.#t.push(e), r.handle(e, t);
	}
	dispose() {
		this.#e.forEach((e) => r.removeAllListeners(e)), this.#e = [], this.#t.forEach((e) => r.removeHandler(e)), this.#t = [];
	}
}, j = class {
	send(e, t, ...n) {
		e.send(t, ...n);
	}
}, 
// src/appMain.ts
M = class t extends k {
	static initRenderer(n, r, i = "") {
		let a, o = () => {};
		try {
			k.init(new A()), a = new e({
				show: !1,
				minWidth: 300,
				minHeight: 300,
				acceptFirstMouse: !0,
				maximizable: !1,
				webPreferences: {
					preload: n,
					sandbox: !1
				}
			});
			let s = new t(a, r, i);
			o = () => s.openDevTools();
		} catch (e) {
			throw console.error(`early err:${String(e)}`), o(), "initRenderer error";
		}
		return a;
	}
	#e = new j();
	sendShutdown() {
		this.#e.send(this.bw.webContents, "shutdown");
	}
	sendSaveWinInf(e) {
		this.#e.send(this.bw.webContents, "save_win_inf", e);
	}
};
export { M as appMain };

//# sourceMappingURL=appMain.js.map