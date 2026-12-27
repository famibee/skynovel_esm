import { c as e, f as t, m as n, u as r } from "./CmnLib.js";
import { t as i } from "./DebugMng.js";
import { n as a } from "./ConfigBase.js";
import { t as o } from "./Layer.js";
import { t as d } from "./Reading.js";
import { S as c, _ as m, l, p, r as f, s, u, v as h } from "./EventListenerCtn.js";
// src/sn/SpritesMng.ts
var g = class g {
	csvFn;
	ctn;
	fncFirstComp;
	fncAllComp;
	static #e;
	static #t;
	static #n;
	static #r;
	static init(e, t, n, r, i) {
		g.#e = e, g.#t = t, g.#n = n, g.#r = r, n.arg.crypto && (g.#m = (e, t, n) => g.#g(e, t, n), g.#v = (e, t, n) => g.#y(e, t, n));
		let a = () => {
			let e = g.#a * g.#i;
			for (let t of Object.values(g.#x)) t.volume = e;
		};
		i.setNoticeChgVolume((e) => {
			g.#a = e, a();
		}, (e) => {
			g.#i = e, a();
		});
	}
	static #i = 1;
	static #a = 1;
	static #o;
	static setEvtMng(e) {
		g.#o = e;
	}
	constructor(e = "", t, n = () => {}, r = () => {}) {
		this.csvFn = e, this.ctn = t, this.fncFirstComp = n, this.fncAllComp = r, e && (this.#s = t ? (e) => {
			t.addChild(e), this.#c.push(e), this.#l.push(e.name), g.#u[e.name] = (g.#u[e.name] ?? 0) + 1;
		} : () => {}, this.ret = g.#d(e, (e) => this.fncFirstComp(e), (e) => this.fncAllComp(e, this), (e) => this.#s(e)));
	}
	ret = !1;
	#s;
	#c = [];
	#l = [];
	get aSprite() {
		return this.#c;
	}
	static #u = {};
	toBottom() {
		this.#c.forEach((e, t) => {
			this.ctn?.setChildIndex(e, t);
		});
	}
	destroy() {
		this.fncFirstComp = () => {}, this.fncAllComp = () => {}, this.#s = (e) => e.destroy();
		for (let e of this.#c) e.parent?.removeChild(e), e.destroy();
		for (let e of this.#l) {
			let t = (g.#u[e] ?? 1) - 1;
			t > 0 ? g.#u[e] = t : (delete g.#u[e], g.stopVideo(e));
		}
		this.#c = [], this.#l = [];
	}
	static destroy() {
		g.#f = {}, g.#u = {};
		for (let { aTex: e, own: t } of Object.values(g.#p)) if (t) for (let t of e) t.destroy();
		g.#p = {};
		for (let e of Object.values(g.#x)) {
			e.pause();
			let { src: t } = e;
			e.removeAttribute("src"), e.load(), t.startsWith("blob:") && URL.revokeObjectURL(t);
		}
		g.#x = {};
	}
	static #d(e, t, n, r) {
		if (!e) return !1;
		let i = !1;
		if (e.startsWith("data:")) {
			let a = () => {
				let a = s.from(e);
				r(a), t(a), n(i);
			};
			return e in h ? a() : (i = !0, new l().add(e, e).load(a)), i;
		}
		let o = [], d = new l();
		for (let t of e.split(",")) {
			if (!t) throw "face属性に空要素が含まれます";
			let { dx: e, dy: n, blendmode: r, fn: m } = g.#f[t] ?? {
				fn: t,
				dx: 0,
				dy: 0,
				blendmode: c.NORMAL
			};
			if (o.push({
				fn: m,
				fnc: (t) => {
					t.transform && (t.x = e, t.y = n, t.blendMode = r);
				}
			}), m in g.#p || m in h || m in l.shared.resources) continue;
			i = !0;
			let p = g.#e.searchPath(m, a.SP_GSM), f = this.#n.arg.crypto ? { xhrType: p.endsWith(".json") ? u.XHR_RESPONSE_TYPE.TEXT : u.XHR_RESPONSE_TYPE.BUFFER } : {};
			d.add({
				...f,
				name: m,
				url: p
			});
		}
		let m = o.at(0);
		m && (m.fnc = t);
		let p = (e, t) => {
			try {
				for (let { fn: e, fnc: n } of o) {
					let i = g.#b(e, t);
					i.name = e, r(i), n(i);
				}
			} finally {
				n(i);
			}
		};
		return i ? d.pre((e, t) => {
			if (e.loadType === u.LOAD_TYPE.VIDEO) {
				let t = document.createElement("video");
				t.addEventListener("error", (n) => {
					n.target !== t && !e.isComplete && e.abort("video load error");
				}, { capture: !0 }), e.metadata.loadElement = t;
			}
			t();
		}).use((e, t) => {
			try {
				if (e.error && e.loadType === u.LOAD_TYPE.VIDEO) {
					this.#r.errScript(`画像/動画ロード失敗です fn:${e.name} ${e.error.message}`, !1), t();
					return;
				}
				if (e.extension === "json") {
					this.#n.dec("json", e.data).then((n) => g.#v(n, e, t)).catch((n) => {
						this.#r.errScript(`画像/動画ロード失敗です fn:${e.name} ${String(n)}`, !1), t();
					});
					return;
				}
				this.#n.decAB(e.data).then((n) => g.#m(n, e, t)).catch((n) => {
					this.#r.errScript(`画像/動画ロード失敗です fn:${e.name} ${String(n)}`, !1), t();
				});
			} catch (n) {
				let r = `画像/動画ロード失敗です fn:${e.name} ${String(n)}`;
				g.#o.isSkipping ? console.warn(r) : console.error("%c" + r, "color:#FF3300;"), t();
			}
		}).load(p) : queueMicrotask(() => p(0, {})), i;
	}
	static #f = {};
	static #p = {};
	static #m = (e, { type: t, name: n, data: r }, i) => {
		t === u.TYPE.VIDEO && (r.volume = g.#a, g.#x[n] = g.#_(r)), i();
	};
	static #h(e) {
		let t = /([^\d]+)\d+\.(\w+)/.exec(e[0] ?? "");
		if (!t) return [];
		let [, r = "", i = ""] = t, a = r.length, o = -i.length - 1;
		return e.sort((e, t) => n(e.slice(a, o)) > n(t.slice(a, o)) ? 1 : -1);
	}
	static #g(e, t, n) {
		t.data = e, e instanceof HTMLImageElement ? p.fromLoader(e, t.url, t.name).then((r) => {
			t.texture = r, t.type = u.TYPE.IMAGE, n(), URL.revokeObjectURL(e.src);
		}).catch((e) => {
			this.#r.errScript(`画像/動画ロード失敗です fn:${String(t.name)} ${String(e)}`, !1), n();
		}) : (e instanceof HTMLVideoElement && (e.volume = g.#a, g.#x[t.name] = g.#_(e), t.type = u.TYPE.VIDEO), n());
	}
	static #_(e) {
		return g.#t.getVal("const.sn.needClick2Play") && (i.trace_beforeNew(`[lay系] ${i.strPos()}未クリック状態で動画を自動再生します。音声はミュートされます`, "W"), e.muted = !0), e.setAttribute("playsinline", ""), e;
	}
	static #v = (e, { type: t, spritesheet: n, name: r, data: i }, a) => {
		if (t === u.TYPE.JSON) {
			let e = n._frameKeys;
			g.#h(e), g.#p[r] = {
				aTex: e.map((e) => p.from(e)),
				meta: i.meta
			};
		}
		a();
	};
	static #y(e, n, r) {
		let { meta: i, frames: o } = n.data = JSON.parse(e);
		if (n.type = u.TYPE.JSON, !i?.image) {
			r();
			return;
		}
		let d = t(i.image), c = g.#e.searchPath(d, a.SP_GSM);
		new l().use((e, t) => {
			this.#n.decAB(e.data).then((n) => {
				e.data = n, n instanceof HTMLImageElement ? (e.type = u.TYPE.IMAGE, t(), URL.revokeObjectURL(n.src)) : t();
			}).catch((n) => {
				this.#r.errScript(`画像/動画ロード失敗です dec2res4Cripto fn:${e.name} ${String(n)}`, !1), t();
			});
		}).add({
			name: d,
			url: c,
			xhrType: u.XHR_RESPONSE_TYPE.BUFFER
		}).load((e, t) => {
			try {
				for (let { data: t } of Object.values(e.resources)) {
					let { baseTexture: e } = p.from(t), r = Object.values(o);
					g.#p[n.name] = {
						aTex: r.map(({ frame: { x: t, y: n, w: r, h: i } }) => new p(e, new m(t, n, r, i))),
						meta: i,
						own: !0
					};
				}
			} finally {
				r();
			}
		});
	}
	static #b(e, t) {
		let n = g.#p[e];
		if (n) {
			let e = new f(n.aTex);
			return e.animationSpeed = n.meta.animationSpeed ?? 1, e.play(), e;
		}
		if (e in h) return s.from(e);
		let r = g.#x[e];
		if (r) return s.from(r);
		let i = t[e];
		return i ? new s(i.texture) : new s();
	}
	static #x = {};
	static getHFn2VElm(e) {
		return g.#x[e];
	}
	static wv(t) {
		let { fn: n } = t;
		if (!n) throw "fnは必須です";
		let r = g.#x[n];
		if (!r || r.loop) return !1;
		if (g.#o.isSkipping || r.ended || r.error) return g.stopVideo(n), !1;
		let i = "wv fn:" + n, a = e(t, "stop", !0), o = () => {
			a && g.stopVideo(n);
		};
		d.beginProc(i, o, !0, e(t, "canskip", !0) ? o : void 0);
		for (let e of ["ended", "error"]) r.addEventListener(e, () => d.notifyEndProc(i), {
			once: !0,
			passive: !0
		});
		return !0;
	}
	static stopVideo(e) {
		let t = g.#x[e];
		t && (delete g.#x[e], t.pause(), Number.isFinite(t.duration) && (t.currentTime = t.duration));
	}
	static add_face(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		if (t in g.#f) throw "一つのname（" + t + "）に対して同じ画像を複数割り当てられません";
		let { fn: n = t } = e;
		return g.#f[t] = {
			fn: n,
			dx: r(e, "dx", 0),
			dy: r(e, "dy", 0),
			blendmode: o.getBlendmodeNum(e.blendmode ?? "")
		}, !1;
	}
};
export { g as t };

//# sourceMappingURL=SpritesMng.js.map