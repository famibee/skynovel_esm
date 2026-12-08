import { d as e, l as t, p as n, s as r } from "./CmnLib.js";
import { t as i } from "./DebugMng.js";
import { n as a } from "./ConfigBase.js";
import { t as o } from "./Layer.js";
import { t as s } from "./Reading.js";
import { S as c, _ as l, l as u, p as d, r as f, s as p, u as m, v as h } from "./EventListenerCtn.js";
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
		g.#e = e, g.#t = t, g.#n = n, g.#r = r, n.arg.crypto && (g.#f = (e, t, n) => g.#m(e, t, n), g.#g = (e, t, n) => g.#_(e, t, n));
		let a = () => {
			let e = g.#a * g.#i;
			for (let t of Object.values(g.#y)) t.volume = e;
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
			t.addChild(e), this.#c.push(e);
		} : () => {}, this.ret = g.#l(e, (e) => this.fncFirstComp(e), (e) => this.fncAllComp(e), (e) => this.#s(e)));
	}
	ret = !1;
	#s;
	#c = [];
	destroy() {
		this.fncFirstComp = () => {}, this.fncAllComp = () => {}, this.#s = (e) => e.destroy();
		for (let e of this.#c) g.stopVideo(e.name), e.parent?.removeChild(e), e.destroy();
		this.#c = [];
	}
	static destroy() {
		g.#u = {};
		for (let { aTex: e, own: t } of Object.values(g.#d)) if (t) for (let t of e) t.destroy();
		g.#d = {};
		for (let e of Object.values(g.#y)) {
			e.pause();
			let { src: t } = e;
			e.removeAttribute("src"), e.load(), t.startsWith("blob:") && URL.revokeObjectURL(t);
		}
		g.#y = {};
	}
	static #l(e, t, n, r) {
		if (!e) return !1;
		let i = !1;
		if (e.startsWith("data:")) {
			let a = () => {
				let a = p.from(e);
				r(a), t(a), n(i);
			};
			return e in h ? a() : (i = !0, new u().add(e, e).load(a)), i;
		}
		let o = [], s = new u();
		for (let t of e.split(",")) {
			if (!t) throw "face属性に空要素が含まれます";
			let { dx: e, dy: n, blendmode: r, fn: l } = g.#u[t] ?? {
				fn: t,
				dx: 0,
				dy: 0,
				blendmode: c.NORMAL
			};
			if (o.push({
				fn: l,
				fnc: (t) => {
					t.transform && (t.x = e, t.y = n, t.blendMode = r);
				}
			}), l in g.#d || l in h || l in u.shared.resources) continue;
			i = !0;
			let d = g.#e.searchPath(l, a.SP_GSM), f = this.#n.arg.crypto ? { xhrType: d.endsWith(".json") ? m.XHR_RESPONSE_TYPE.TEXT : m.XHR_RESPONSE_TYPE.BUFFER } : {};
			s.add({
				...f,
				name: l,
				url: d
			});
		}
		let l = o.at(0);
		l && (l.fnc = t);
		let d = (e, t) => {
			try {
				for (let { fn: e, fnc: n } of o) {
					let i = g.#v(e, t);
					i.name = e, r(i), n(i);
				}
			} finally {
				n(i);
			}
		};
		return i ? s.pre((e, t) => {
			if (e.loadType === m.LOAD_TYPE.VIDEO) {
				let t = document.createElement("video");
				t.addEventListener("error", (n) => {
					n.target !== t && !e.isComplete && e.abort("video load error");
				}, { capture: !0 }), e.metadata.loadElement = t;
			}
			t();
		}).use((e, t) => {
			try {
				if (e.error && e.loadType === m.LOAD_TYPE.VIDEO) {
					this.#r.errScript(`画像/動画ロード失敗です fn:${e.name} ${e.error.message}`, !1), t();
					return;
				}
				if (e.extension === "json") {
					this.#n.dec("json", e.data).then((n) => g.#g(n, e, t)).catch((n) => {
						this.#r.errScript(`画像/動画ロード失敗です fn:${e.name} ${String(n)}`, !1), t();
					});
					return;
				}
				this.#n.decAB(e.data).then((n) => g.#f(n, e, t)).catch((n) => {
					this.#r.errScript(`画像/動画ロード失敗です fn:${e.name} ${String(n)}`, !1), t();
				});
			} catch (n) {
				let r = `画像/動画ロード失敗です fn:${e.name} ${String(n)}`;
				g.#o.isSkipping ? console.warn(r) : console.error("%c" + r, "color:#FF3300;"), t();
			}
		}).load(d) : queueMicrotask(() => d(0, {})), i;
	}
	static #u = {};
	static #d = {};
	static #f = (e, { type: t, name: n, data: r }, i) => {
		switch (t) {
			case m.TYPE.VIDEO: {
				let e = r;
				e.volume = g.#a, g.#y[n] = g.#h(e);
			}
		}
		i();
	};
	static #p(e) {
		let t = /([^\d]+)\d+\.(\w+)/.exec(e[0] ?? "");
		if (!t) return [];
		let [, r = "", i = ""] = t, a = r.length, o = -i.length - 1;
		return e.sort((e, t) => n(e.slice(a, o)) > n(t.slice(a, o)) ? 1 : -1);
	}
	static #m(e, t, n) {
		t.data = e, e instanceof HTMLImageElement ? d.fromLoader(e, t.url, t.name).then((r) => {
			t.texture = r, t.type = m.TYPE.IMAGE, n(), URL.revokeObjectURL(e.src);
		}).catch((e) => {
			this.#r.errScript(`画像/動画ロード失敗です fn:${String(t.name)} ${String(e)}`, !1), n();
		}) : (e instanceof HTMLVideoElement && (e.volume = g.#a, g.#y[t.name] = g.#h(e), t.type = m.TYPE.VIDEO), n());
	}
	static #h(e) {
		return g.#t.getVal("const.sn.needClick2Play") && (i.trace_beforeNew(`[lay系] ${i.strPos()}未クリック状態で動画を自動再生します。音声はミュートされます`, "W"), e.muted = !0), e.setAttribute("playsinline", ""), e;
	}
	static #g = (e, { type: t, spritesheet: n, name: r, data: i }, a) => {
		switch (t) {
			case m.TYPE.JSON: {
				let e = n._frameKeys;
				g.#p(e), g.#d[r] = {
					aTex: e.map((e) => d.from(e)),
					meta: i.meta
				};
			}
		}
		a();
	};
	static #_(t, n, r) {
		let { meta: i, frames: o } = n.data = JSON.parse(t);
		if (n.type = m.TYPE.JSON, !i?.image) {
			r();
			return;
		}
		let s = e(i.image), c = g.#e.searchPath(s, a.SP_GSM);
		new u().use((e, t) => {
			this.#n.decAB(e.data).then((n) => {
				e.data = n, n instanceof HTMLImageElement ? (e.type = m.TYPE.IMAGE, t(), URL.revokeObjectURL(n.src)) : t();
			}).catch((n) => {
				this.#r.errScript(`画像/動画ロード失敗です dec2res4Cripto fn:${e.name} ${String(n)}`, !1), t();
			});
		}).add({
			name: s,
			url: c,
			xhrType: m.XHR_RESPONSE_TYPE.BUFFER
		}).load((e, t) => {
			try {
				for (let { data: t } of Object.values(e.resources)) {
					let { baseTexture: e } = d.from(t), r = Object.values(o);
					g.#d[n.name] = {
						aTex: r.map(({ frame: { x: t, y: n, w: r, h: i } }) => new d(e, new l(t, n, r, i))),
						meta: i,
						own: !0
					};
				}
			} finally {
				r();
			}
		});
	}
	static #v(e, t) {
		let n = g.#d[e];
		if (n) {
			let e = new f(n.aTex);
			return e.animationSpeed = n.meta.animationSpeed ?? 1, e.play(), e;
		}
		if (e in h) return p.from(e);
		let r = g.#y[e];
		if (r) return p.from(r);
		let i = t[e];
		return i ? new p(i.texture) : new p();
	}
	static #y = {};
	static getHFn2VElm(e) {
		return g.#y[e];
	}
	static wv(e) {
		let { fn: t } = e;
		if (!t) throw "fnは必須です";
		let n = g.#y[t];
		if (!n || n.loop) return !1;
		if (g.#o.isSkipping || n.ended || n.error) return g.stopVideo(t), !1;
		let i = "wv fn:" + t, a = r(e, "stop", !0), o = () => {
			a && g.stopVideo(t);
		};
		s.beginProc(i, o, !0, r(e, "canskip", !0) ? o : void 0);
		for (let e of ["ended", "error"]) n.addEventListener(e, () => s.notifyEndProc(i), {
			once: !0,
			passive: !0
		});
		return !0;
	}
	static stopVideo(e) {
		let t = g.#y[e];
		t && (delete g.#y[e], t.pause(), Number.isFinite(t.duration) && (t.currentTime = t.duration));
	}
	static add_face(e) {
		let { name: n } = e;
		if (!n) throw "nameは必須です";
		if (n in g.#u) throw "一つのname（" + n + "）に対して同じ画像を複数割り当てられません";
		let { fn: r = n } = e;
		return g.#u[n] = {
			fn: r,
			dx: t(e, "dx", 0),
			dy: t(e, "dy", 0),
			blendmode: o.getBlendmodeNum(e.blendmode ?? "")
		}, !1;
	}
};
export { g as t };

//# sourceMappingURL=SpritesMng.js.map