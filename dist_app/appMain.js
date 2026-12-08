import { BrowserWindow as e, app as t, dialog as n, ipcMain as r, screen as i, shell as a } from "electron";
import { existsSync as o } from "node:fs";
import { appendFile as s, readFile as c, readdir as l, rename as u, writeFile as d } from "node:fs/promises";
import { copy as f, ensureDir as p, ensureFile as m, outputFile as h, remove as g } from "fs-extra/esm";
import _ from "electron-store";
import { relative as v, resolve as y, sep as b } from "node:path";
import x from "adm-zip";
// src/unzipSave.ts
async function S(e, t, n) {
	let r = new x();
	for (let n of await l(e, {
		recursive: !0,
		withFileTypes: !0
	})) {
		if (!n.isFile() || n.name === ".DS_Store" || n.name.startsWith("._")) continue;
		let i = y(n.parentPath, n.name), a = v(e, i).split(b).join("/");
		a !== t && /^data_?\.json(\..*)?$/i.test(a.replace(/[. ]+$/, "")) || r.addFile(a, await c(i));
	}
	await r.writeZipPromise(n);
}
async function C(e, t, n) {
	await E(t);
	let r = new x(e), i = w(t), a = i + ".import_tmp", s = T(t);
	await g(a);
	try {
		await p(a), r.extractAllTo(a, !0), await D(a), n?.(a);
		let e = o(i);
		e && (await g(s), await u(i, s));
		try {
			await u(a, i);
		} catch (t) {
			throw e && await u(s, i), t;
		}
		e && await g(s).catch((e) => console.error(e));
	} finally {
		await g(a);
	}
}
var w = (e) => e.replace(/[/\\]+$/, ""), T = (e) => w(e) + ".import_bak";
async function E(e) {
	let t = w(e), n = T(e);
	!o(t) && o(n) && await u(n, t);
}
async function D(e) {
	if (!o(e + "/data_.json")) {
		if (!o(e + "/data.json")) throw Error("セーブデータのファイルではありません");
		if (!JSON.parse(await c(e + "/data.json", "utf8"))?.sys) throw Error("セーブデータの内容がありません");
	}
}
// src/chkNs.ts
function O(e, t) {
	let n = e?.sys;
	if (!n) throw Error("セーブデータの内容がありません");
	let r = n["const.sn.cfg.ns"];
	if (r && r !== t) throw Error(`別のゲーム【プロジェクト名=${JSON.stringify(r)}】のプレイデータです`);
}
// src/appMain_cmn.ts
var k = class e {
	bw;
	version;
	static init(t) {
		e.#e = t, _.initRenderer();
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
	constructor(t, r, i = "") {
		this.bw = t, this.version = r;
		let l = e.#e;
		this.#t = process.platform === "win32", t.webContents.on("devtools-opened", () => this.#l()), l.handle("openDevTools", () => t.webContents.openDevTools()), this.#n.getVersion = r, this.#n.homepage = i, l.handle("getInfo", () => this.#n), l.handle("inited", (e, t, n) => this.#s(t, n)), l.handle("fetch", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				txt: await n.text()
			};
		}), l.handle("fetchAb", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				ab: await n.arrayBuffer()
			};
		}), l.handle("existsSync", (e, t) => o(t)), l.handle("copy", (e, t, n) => f(t, n)), l.handle("remove", (e, t) => g(t)), l.handle("ensureFile", (e, t) => m(t)), l.handle("readFile", (e, t, n) => c(t, n)), l.handle("writeFile", (e, t, n, r) => d(t, n, r)), l.handle("appendFile", (e, t, n) => s(t, n).catch((e) => console.error(e))), l.handle("outputFile", (e, t, n) => h(t, n).catch((e) => console.error(e))), l.handle("win_close", () => t.close()), l.handle("win_setTitle", (e, n) => t.setTitle(n)), l.handle("showMessageBox", (e, r) => n.showMessageBox(t, r)), l.handle("showOpenDialog", (e, r) => n.showOpenDialog(t, r)), l.handle("capturePage", (e, n, r, i) => t.webContents.capturePage().then(async (e) => {
			await m(n);
			let t = e.resize({
				width: r,
				height: i,
				quality: "best"
			}), a = n.endsWith(".png") ? t.toPNG() : t.toJPEG(80);
			await d(n, a);
		})), l.handle("navigate_to", async (e, t) => {
			let { protocol: n, href: r } = new URL(t);
			if (![
				"http:",
				"https:",
				"mailto:"
			].includes(n)) throw Error(`開けないURLです url:${t}`);
			await a.openExternal(r);
		});
		let u, p, v, y = () => {
			if (!p) return;
			let e = p;
			p = void 0;
			try {
				u.store = e;
			} catch (e) {
				console.error(`セーブデータの書き込みに失敗しました ${String(e)}`);
			}
		}, b = () => {
			v = setTimeout(() => {
				v = void 0, p && (y(), b());
			}, 500);
		};
		t.on("close", y), l.handle("Store", async (e, t) => {
			t.cwd && await E(t.cwd), y(), u = new _(t);
		}), l.handle("flush", (e, t, n) => {
			p = t, (n || !v) && (y(), v || b());
		}), l.handle("Store_isEmpty", () => (y(), u.size === 0)), l.handle("Store_get", () => (y(), u.store)), l.handle("zip", (e, t, n, r) => (y(), S(t, n, r))), l.handle("unzip", (e, t, n, r) => {
			y();
			let { name: i, encryptionKey: a, ns: o } = r;
			return C(t, n, (e) => {
				O(new _({
					cwd: e,
					name: i,
					...a ? { encryptionKey: a } : {}
				}).store, o);
			});
		}), l.handle("isSimpleFullScreen", () => t.simpleFullScreen), this.#t ? (l.handle("setSimpleFullScreen", (e, n) => {
			this.#p = () => {}, t.setSimpleFullScreen(n), n || (t.setPosition(this.#r, this.#i), t.setContentSize(this.#a, this.#o)), this.#p = () => this.#m();
		}), t.on("enter-full-screen", () => {
			this.#p = () => {}, t.setContentSize(this.#d.width, this.#d.height), this.#p = () => this.#m();
		}), t.on("leave-full-screen", () => {
			this.#g(!1, this.#r, this.#i, this.#a, this.#o);
		})) : l.handle("setSimpleFullScreen", (e, n) => {
			t.setSimpleFullScreen(n), n || t.setContentSize(this.#a, this.#o);
		}), l.handle("window", (e, t, n, r, i, a) => this.#g(t, n, r, i, a)), t.on("move", () => this.#p()), t.on("resize", () => this.#p()), this.#u();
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
		let e = i.getCursorScreenPoint(), t = i.getDisplayNearestPoint(e);
		this.#d = t.workAreaSize;
	}
	#d;
	#f(e, t, n, r) {
		return i.getAllDisplays().some(({ bounds: i }) => e >= i.x && t >= i.y && e + n <= i.x + i.width && t + r <= i.y + i.height);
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
}, A = class {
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
}, M = class t extends k {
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