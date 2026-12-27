import { _ as e, c as t, d as n, g as r, l as i, s as a, t as o, u as s, v as c } from "./CmnLib.js";
import { i as l, r as u, t as d } from "./Reading.js";
import { t as T } from "./Layer.js";
import { GrpLayer as p, n as m } from "./GrpLayer.js";
import { t as D } from "./PlgLayer.js";
import { t as E } from "./SpritesMng.js";
import { TxtLayer as _, n as v } from "./TxtLayer.js";
import { t as y } from "./RubySpliter.js";
import { n as S } from "./Config.js";
import { n as x } from "./ConfigBase.js";
import { b, c as C, d as w, f, g, h, l as O, m as k, p as A, s as j, t as M, u as N } from "./EventListenerCtn.js";
import { Button as P } from "./Button.js";
import { t as F } from "./DebugMng.js";
// src/sn/Pages.ts
var I = class e {
	cls;
	hArg;
	sys;
	val;
	ret;
	#e;
	constructor(e, n, r, i, a, o, s, c) {
		this.cls = n, this.hArg = a, this.sys = o, this.val = s, this.ret = c;
		let l = o.hFactoryCls[n];
		if (!l) throw `属性 class【${n}】が不正です`;
		let u = l(), d = l();
		u.layname = d.layname = e;
		let T = a[":id_tag"] = `layer:${e} cls:${n} page:`;
		u.ctn.name = u.name = T + "A", d.ctn.name = d.name = T + "B", r.addChild(u.ctn), i.addChild(d.ctn), t(a, "visible", !0), c.isWait = u.lay(a) || d.lay(a), this.#e = {
			fore: u,
			back: d
		}, i.visible = !1;
		let p = `const.sn.lay.${e}`;
		s.setVal_Nochk("tmp", p, !0);
		let m = {
			alpha: (e) => e.alpha,
			height: (e) => e.height,
			visible: (e) => e.ctn.visible,
			width: (e) => e.width,
			x: (e) => e.x,
			y: (e) => e.y
		};
		for (let e of ["fore", "back"]) for (let [t, n] of Object.entries(m)) s.defTmp(`${p}.${e}.${t}`, () => n(this.#e[e]));
	}
	destroy() {
		this.#e.fore.destroy(), this.#e.back.destroy();
	}
	lay = (e) => this.getPage(e).lay(e);
	getPage = (t) => e.argChk_page(t, "fore") === "back" ? this.#e.back : this.#e.fore;
	static argChk_page(e, t) {
		let n = e.page ?? t;
		if (n === "fore" || n === "back") return e.page = n, n;
		throw Error("属性 page【" + n + "】が不正です");
	}
	get fore() {
		return this.#e.fore;
	}
	get back() {
		return this.#e.back;
	}
	transPage(e) {
		[this.#e.back, this.#e.fore] = [this.#e.fore, this.#e.back], this.#e.back.copy(this.#e.fore, e);
	}
}, 
// src/sn/FrameMng.ts
L = 1e3, R = class n {
	appPixi;
	val;
	static #e;
	static #t;
	static #n;
	static init(e, t, r) {
		n.#e = e, n.#t = t, n.#n = r;
	}
	constructor(e, t, n) {
		this.appPixi = t, this.val = n, e.add_frame = (e) => this.#l(e), e.let_frame = (e) => this.#g(e), e.set_frame = (e) => this.#_(e), e.frame = (e) => this.#y(e), e.tsy_frame = (e) => this.#b(e);
	}
	#r;
	setEvtMng(e) {
		this.#r = e;
	}
	#i = Object.create(null);
	#a = /* @__PURE__ */ new Map();
	#o = [];
	#s = !1;
	destroy() {
		this.#s = !0;
		for (let e of this.#o) e.remove();
		this.#o = [], this.#i = Object.create(null);
		for (let e of Object.values(n.#h)) e.startsWith("blob:") && URL.revokeObjectURL(e);
		n.#h = {}, n.#m = {};
	}
	hideAllFrame() {
		for (let [e, { style: t }] of Object.entries(this.#i)) this.#c[e] = t.display !== "none", t.display = "none";
	}
	#c = Object.create(null);
	restoreAllFrame() {
		for (let [e, t] of Object.entries(this.#c)) {
			let n = this.#i[e];
			n && (n.style.display = t ? "inline" : "none");
		}
		this.#c = Object.create(null);
	}
	#l(r) {
		let { id: i, src: a, alpha: o = 1, scale_x: s = 1, scale_y: c = 1, rotate: l = 0 } = r;
		if (!i) throw "idは必須です";
		if (!a) throw "srcは必須です";
		let u = "const.sn.frm." + i;
		if (this.val.getVal(`tmp:${u}`)) throw `frame【${i}】はすでにあります`;
		let T = t(r, "visible", !0), p = r.b_color ? ` background-color: ${r.b_color};` : "", m = this.#f(r);
		n.#n.cvs.insertAdjacentHTML("beforebegin", `<iframe id="${i}" style="opacity: ${String(o)}; ${p} position: absolute; left:${String(n.#t.ofsLeft4elm + m.x * n.#t.cvsScale)}px; top: ${String(n.#t.ofsTop4elm + m.y * n.#t.cvsScale)}px; z-index: ${String(L)}; border: 0px; overflow: hidden; display: ${T ? "inline" : "none"}; transform: scale(${String(s)}, ${String(c)}) rotate(${String(l)}deg);" width="${String(m.width * n.#t.cvsScale)}" height="${String(m.height * n.#t.cvsScale)}"></iframe>`), this.#o.push(n.#n.cvs.previousElementSibling);
		let D = d.procID + `add_frame id:${i}`, E = n.#e.searchPath(a, x.HTML);
		d.beginProc(D);
		let _ = new O().add({
			name: a,
			url: E,
			xhrType: N.XHR_RESPONSE_TYPE.TEXT
		});
		return n.#t.arg.crypto && _.use((e, t) => void n.#t.dec(e.extension, e.data).then((n) => {
			e.data = n, t();
		}).catch((r) => {
			n.#n.errScript(`[add_frame]Html ロード失敗です src:${e.name} ${String(r)}`, !1), t();
		})), _.load((t, r) => {
			if (this.#s) return;
			let p = document.getElementById(i);
			this.#i[i] = p, this.#u[i] = !1;
			let _ = E.slice(0, E.lastIndexOf("/") + 1);
			p.srcdoc = String(r[a]?.data).replace("sn_repRes();", "").replaceAll(/\s(?:src|href)=(["'])(\S+?)\1/g, (t, n, r) => t.replace(n + r + n, () => n + e(r, _) + n)), p.srcdoc.includes("true/*WEBP*/;") && (p.srcdoc = p.srcdoc.replaceAll(/data-src="(.+?\.)(?:jpe?g|png)/g, (e, t) => `data-src="${t}webp`));
			let v = !0, y = () => {
				v = !1, d.endProc(D), this.val.setVal_Nochk("tmp", u, !0), this.val.setVal_Nochk("tmp", u + ".alpha", o), this.val.setVal_Nochk("tmp", u + ".x", m.x), this.val.setVal_Nochk("tmp", u + ".y", m.y), this.val.setVal_Nochk("tmp", u + ".scale_x", s), this.val.setVal_Nochk("tmp", u + ".scale_y", c), this.val.setVal_Nochk("tmp", u + ".rotate", l), this.val.setVal_Nochk("tmp", u + ".width", m.width), this.val.setVal_Nochk("tmp", u + ".height", m.height), this.val.setVal_Nochk("tmp", u + ".visible", T);
			};
			p.onload = () => {
				v && y();
				let e = p.contentWindow;
				this.#a.get(i)?.(), this.#a.delete(i), p.contentDocument?.body && (this.#a.set(i, this.#r.resvFlameEvent(e.document.body)), this.#u[i] && this.#d(p, !0), e.sn_repRes?.((e) => n.#p(e.dataset.src ?? "", e)));
			};
		}), !0;
	}
	#u = {};
	#d(e, t) {
		let n = e.contentDocument?.body;
		if (n) for (let e of [
			...Array.from(n.getElementsByTagName("input")),
			...Array.from(n.getElementsByTagName("select")),
			...Array.from(n.getElementsByTagName("button")),
			...Array.from(n.getElementsByTagName("textarea"))
		]) e.disabled = t;
	}
	getFrmDisabled(e) {
		return this.#u[e];
	}
	#f(e) {
		let t = { ...e };
		return new DOMRect(s(t, "x", 0), s(t, "y", 0), s(t, "width", o.stageW), s(t, "height", o.stageH));
	}
	static #p(e, t, r) {
		let i = this.#h[e];
		if (i) {
			t.src = i, r && (t.onload = () => r(t));
			return;
		}
		let a = this.#m[e];
		if (a) {
			a.push(t);
			return;
		}
		this.#m[e] = [t];
		let [o = "", s = ""] = e.split("?"), c = n.#e.searchPath(o, x.SP_GSM), l = new O().add({
			name: e,
			url: c,
			xhrType: N.XHR_RESPONSE_TYPE.BUFFER
		});
		n.#t.use4ViteElectron(e, c, l, n.#n) || n.#t.arg.crypto && c.endsWith(".bin") && l.use((e, t) => {
			e.extension === "bin" ? n.#t.decAB(e.data).then((n) => {
				e.data = n, n instanceof HTMLImageElement && (e.type = N.TYPE.IMAGE), t();
			}).catch((r) => {
				n.#n.errScript(`FrameMng loadPic ロード失敗です fn:${e.name} ${String(r)}`, !1), t();
			}) : t();
		}), l.load((e, t) => {
			for (let [e, { data: { src: n } }] of Object.entries(t)) {
				let t = this.#h[e] = n + (n.startsWith("blob:") || n.startsWith("data:") ? "" : s ? "?" + s : ""), i = this.#m[e];
				if (i) for (let e of i) e.src = t, r && (e.onload = () => r(e));
				delete this.#m[e];
			}
		});
	}
	static #m = {};
	static #h = {};
	cvsResize() {
		for (let [e, t] of Object.entries(this.#i)) {
			let r = "const.sn.frm." + e, i = Number(this.val.getVal(r + ".x")), a = Number(this.val.getVal(r + ".y")), o = Number(this.val.getVal(r + ".width")), s = Number(this.val.getVal(r + ".height"));
			t.style.left = `${String(n.#t.ofsLeft4elm + i * n.#t.cvsScale)}px`, t.style.top = `${String(n.#t.ofsTop4elm + a * n.#t.cvsScale)}px`, t.width = String(o * n.#t.cvsScale), t.height = String(s * n.#t.cvsScale);
		}
	}
	#g(e) {
		let { id: n, var_name: r } = e;
		if (!n) throw "idは必須です";
		let i = document.getElementById(n);
		if (!i) throw `id【${n}】はフレームではありません`;
		let a = "const.sn.frm." + n;
		if (!this.val.getVal(`tmp:${a}`)) throw `frame【${n}】が読み込まれていません`;
		if (!r) throw "var_nameは必須です";
		let o = i.contentWindow;
		if (!Object.hasOwn(o, r)) throw `frame【${n}】に変数/関数【${r}】がありません。変数は var付きにして下さい`;
		let s = o[r];
		return this.val.setVal_Nochk("tmp", a + "." + r, t(e, "function", !1) ? s() : s), !1;
	}
	#_(e) {
		let { id: t, var_name: n, text: r } = e;
		if (!t) throw "idは必須です";
		let i = document.getElementById(t);
		if (!i) throw `id【${t}】はフレームではありません`;
		let a = "const.sn.frm." + t;
		if (!this.val.getVal(`tmp:${a}`)) throw `frame【${t}】が読み込まれていません`;
		if (!n) throw "var_nameは必須です";
		if (!r) throw "textは必須です";
		this.val.setVal_Nochk("tmp", a + "." + n, r);
		let o = i.contentWindow;
		return o[n] = r, !1;
	}
	#v = L;
	#y(e) {
		let { id: r } = e;
		if (!r) throw "idは必須です";
		let i = document.getElementById(r);
		if (!i) throw `id【${r}】はフレームではありません`;
		let a = "const.sn.frm." + r;
		if (!this.val.getVal("tmp:" + a)) throw `frame【${r}】が読み込まれていません`;
		let o = i.style;
		if (t(e, "float", !1) ? o.zIndex = String(++this.#v) : "index" in e ? o.zIndex = String(s(e, "index", 0)) : e.dive && (o.zIndex = String(-++this.#v)), "alpha" in e) {
			let t = o.opacity = String(e.alpha);
			this.val.setVal_Nochk("tmp", a + ".alpha", t);
		}
		let c = (e) => Number(this.val.getVal(`tmp:${a}.${e}`)), l = this.#f({
			x: c("x"),
			y: c("y"),
			width: c("width"),
			height: c("height"),
			...e
		});
		if (("x" in e || "y" in e) && (o.left = `${String(n.#t.ofsLeft4elm + l.x * n.#t.cvsScale)}px`, o.top = `${String(n.#t.ofsTop4elm + l.y * n.#t.cvsScale)}px`, this.val.setVal_Nochk("tmp", a + ".x", l.x), this.val.setVal_Nochk("tmp", a + ".y", l.y)), "scale_x" in e || "scale_y" in e || "rotate" in e) {
			let t = s(e, "scale_x", c("scale_x")), n = s(e, "scale_y", c("scale_y")), r = s(e, "rotate", c("rotate"));
			o.transform = `scale(${String(t)}, ${String(n)}) rotate(${String(r)}deg)`, this.val.setVal_Nochk("tmp", a + ".scale_x", t), this.val.setVal_Nochk("tmp", a + ".scale_y", n), this.val.setVal_Nochk("tmp", a + ".rotate", r);
		}
		if ("width" in e && (i.width = String(l.width * n.#t.cvsScale), this.val.setVal_Nochk("tmp", a + ".width", l.width)), "height" in e && (i.height = String(l.height * n.#t.cvsScale), this.val.setVal_Nochk("tmp", a + ".height", l.height)), "visible" in e) {
			let n = t(e, "visible", !0);
			o.display = n ? "inline" : "none", this.val.setVal_Nochk("tmp", a + ".visible", n);
		}
		if ("b_color" in e && (o.backgroundColor = e.b_color), "disabled" in e) {
			let n = this.#u[r] = t(e, "disabled", !0);
			this.#d(i, n);
		}
		return !1;
	}
	#b(e) {
		let { id: t } = e;
		if (!t) throw "idは必須です";
		let r = document.getElementById(t);
		if (!r) throw `id【${t}】はフレームではありません`;
		let i = "const.sn.frm." + t;
		if (!this.val.getVal(`tmp:${i}`, 0)) throw `frame【${t}】が読み込まれていません`;
		let a = (e) => Number(this.val.getVal(`tmp:${i}.${e}`)), o = r.style, s = (e, t) => `${String(e + t * n.#t.cvsScale)}px`, c = (e) => String(e * n.#t.cvsScale), l = () => {
			o.transform = `scale(${String(a("scale_x"))}, ${String(a("scale_y"))}) rotate(${String(a("rotate"))}deg)`;
		}, d = {
			alpha: (e) => {
				o.opacity = String(e);
			},
			x: (e) => {
				o.left = s(n.#t.ofsLeft4elm, e);
			},
			y: (e) => {
				o.top = s(n.#t.ofsTop4elm, e);
			},
			scale_x: l,
			scale_y: l,
			rotate: l,
			width: (e) => {
				r.width = c(e);
			},
			height: (e) => {
				r.height = c(e);
			}
		}, T = {};
		for (let [e, t] of Object.entries(d)) Object.defineProperty(T, e, {
			enumerable: !0,
			get: e === "alpha" ? () => Number(o.opacity) : () => a(e),
			set: (n) => {
				this.val.setVal_Nochk("tmp", `${i}.${e}`, n), t(n);
			}
		});
		let p = u.cnvTweenArg(e, T);
		for (let e of Object.keys(p)) if (!(e in d)) throw `[tsy_frame]属性 ${e} はフレームでは使えません`;
		for (let [t, n] of Object.entries(p)) if (Number.isNaN(n)) throw `[tsy_frame]属性 ${t} の値【${String(e[t])}】が数値ではありません`;
		let m = () => {
			this.appPixi.stage.interactive = !0;
		};
		return u.tween(`frm
${t}`, e, T, p, () => {}, m, () => {}, !0, "", m), this.appPixi.stage.interactive = !1, !1;
	}
}, 
// src/sn/Log.ts
z = class {
	oCfg;
	hTag;
	val;
	#e = { text: "" };
	#t = [];
	constructor(e, t, n) {
		this.oCfg = e, this.hTag = t, this.val = n, t.rec_ch = (e) => this.#i(e), t.rec_r = (e) => this.#a(e), t.reset_rec = (e) => this.#o(e), n.defTmp("const.sn.log.json", () => {
			this.#e.text = this.#e.text.replaceAll("</span><span class='sn_ch'>", "");
			let e = [...this.#t, this.#e];
			return JSON.stringify(e);
		}), this.recText("");
	}
	recText(e) {
		this.#e.text = e, this.#n(String(this.val.getVal("const.sn.log.json")));
	}
	#n(e) {
		this.val.setVal_Nochk("save", "const.sn.sLog", e), this.val.setVal_Nochk("save", "const.sn.sLogDrop", this.#r);
	}
	#r = 0;
	#i(e) {
		return this.#e = {
			...e,
			text: this.#e.text
		}, e.text ? (e.record = !0, e.style ??= "", e.style += "display: none;", e.wait = 0, this.hTag.ch(e)) : (this.#n(String(this.val.getVal("const.sn.log.json"))), !1);
	}
	#a(e) {
		return this.#i({
			...e,
			text: "[r]"
		});
	}
	#o(e) {
		return this.#r += this.#t.length + 1, this.#t = [], e.text ??= "", this.#e = { text: e.text }, this.#n(JSON.stringify([this.#e])), !1;
	}
	pagebreak() {
		if (this.#e.text = this.#e.text.replaceAll("</span><span class='sn_ch'>", ""), !this.#e.text) return;
		let e = this.#t.push(this.#e) - this.oCfg.log.max_len;
		e > 0 && (this.#t = this.#t.slice(e), this.#r += e), this.#e = { text: "" };
	}
	playback() {
		this.#t = JSON.parse(String(this.val.getVal("save:const.sn.sLog"))), this.#e = { text: "" }, this.#r = Number(this.val.getVal("save:const.sn.sLogDrop") ?? 0);
	}
};
// src/sn/LayerMng.ts
function B(e) {
	return encodeURIComponent(JSON.stringify(e));
}
var V = class e {
	cfg;
	hTag;
	appPixi;
	val;
	main;
	scrItr;
	sys;
	#e;
	#t = new h();
	#n = new h();
	#r;
	#i;
	#a;
	#o;
	#s = new M();
	constructor(e, t, n, i, a, s, c, l, d) {
		this.cfg = e, this.hTag = t, this.appPixi = n, this.val = i, this.main = a, this.scrItr = s, this.sys = c;
		let T = () => {
			if (c.cvsResize(), this.cvsResizeDesign(), this.#u) for (let e of this.#E) this.#T[e].fore.cvsResizeChildren();
			else for (let e of this.#E) this.#T[e].fore.cvsResize();
			this.#r.cvsResize(), this.#p.cvsResize();
		};
		if (o.isMobile) this.#s.add(globalThis, "orientationchange", T, { passive: !0 });
		else {
			let e;
			this.#s.add(globalThis, "resize", () => {
				e ||= setTimeout(() => {
					e = void 0, T();
				}, 1e3 / 60 * 10);
			}, { passive: !0 });
		}
		c.cvsResize(), this.#o = new z(this.cfg.oCfg, t, i), _.init(e, t, i, this.#o, (e) => this.#T[e.layname].fore === e, n), p.init(a, e, n, c, l, i), D.setup(n, c, (e) => this.#T[e.layname]?.fore === e), R.init(e, c, a), this.#r = new R(t, n, i), t.loadplugin = (e) => this.#S(e), t.snapshot = (e) => this.#g(e), this.#_ = this.sys.isApp ? (e, t, n, r, i) => this.#v(e, t, n, r, i) : (e, t, n, r, i) => this.#b(e, t, n, r, i), t.add_lay = (e) => this.#C(e), t.clear_lay = (e) => this.#N(e), t.finish_trans = () => !1, t.lay = (e) => this.#k(e), t.trans = (e) => this.#z(e), t.wt = (e) => u.wt(e), t.quake = (e) => this.#U(e), t.stop_quake = t.finish_trans, t.wq = t.wt, t.pause_tsy = (e) => u.pause_tsy(e), t.resume_tsy = (e) => u.resume_tsy(e), t.stop_tsy = (e) => u.stop_tsy(e), t.tsy = (e) => this.#W(e), t.wait_tsy = (e) => u.wait_tsy(e), t.add_filter = (e) => this.#G(e), t.clear_filter = (e) => this.#K(e), t.enable_filter = (e) => this.#q(e), t.ch = (e) => this.#Y(e), t.clear_text = (e) => this.#ie(e), t.current = (e) => this.#Q(e), t.endlink = (e) => this.#ae(e), t.er = (e) => this.#oe(e), t.graph = (e) => this.#se(e), t.link = (e) => this.#ce(e), t.r = (e) => this.#le(e), t.ruby2 = (e) => this.#ue(e), t.span = (e) => this.#de(e), t.tcy = (e) => this.#fe(e), t.add_face = (e) => E.add_face(e), t.wv = (e) => E.wv(e), t.dump_lay = (e) => this.#pe(e), t.enable_event = (e) => this.#me(e), t.button = (e) => this.#he(e), e.existsBreakline && (this.breakLine = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakline", this.#h("grp｜" + B(e));
		}), e.existsBreakpage && (this.breakPage = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakpage", this.#h("grp｜" + B(e));
		}), this.#i = r(String(e.oCfg.init.bg_color));
		let v = new C();
		v.beginFill(this.#i).lineStyle(0, this.#i).drawRect(0, 0, o.stageW, o.stageH).endFill();
		let y = v.clone();
		this.#t.addChild(y), this.#n.addChild(v), this.#a = [y, v], this.#n.visible = !1, this.#t.name = "page:A", this.#n.name = "page:B", this.#e = n.stage, this.#e.addChild(this.#n), this.#e.addChild(this.#t), this.#e.addChild(this.#I), this.#e.addChild(this.#R), this.#e.name = "stage";
		let S = (e, t) => {
			this.#m(Number(t));
		};
		S("", i.getVal("sys:TextLayer.Back.Alpha", 1)), i.defValTrg("sys:TextLayer.Back.Alpha", S);
		let x = (e, t) => {
			P.fontFamily = t;
		};
		x("", i.getVal("tmp:sn.button.fontFamily", P.fontFamily)), i.defValTrg("tmp:sn.button.fontFamily", x), i.defTmp("const.sn.last_page_text", () => this.currentTxtlayFore?.pageText ?? ""), i.defTmp("const.sn.last_page_plain_text", () => this.currentTxtlayFore?.pagePlainText ?? ""), o.isDbg && (m.init(n, c, s, d, e, this.#T), this.cvsResizeDesign = () => m.cvsResizeDesign(), c.addHook((e, t) => {
			this.#c[e]?.(e, t) && delete this.#c[e];
		}));
	}
	cvsResizeDesign() {}
	#c = {
		attach: (e) => (m.leaveMode(), !1),
		continue: (e) => (m.leaveMode(), !1),
		disconnect: (e) => (m.leaveMode(), !1),
		_enterDesign: (e) => {
			m.enterMode();
			for (let e of this.#E) {
				let t = this.#T[e].fore;
				t.makeDesignCastChildren((e) => e.make()), t.makeDesignCast((e) => e.make());
			}
			return this.#d(this.#D), !1;
		},
		_replaceToken: (e, t) => (m.replaceToken(t), !1),
		_selectNode: (e, t) => (this.#d(t.node), !1)
	};
	#l = "";
	#u = "";
	#d(e) {
		[this.#l = "", this.#u = ""] = e.split("/");
		let t = this.#T[this.#l];
		t && (m.allHide(), this.#u ? t.fore.showDesignCastChildren() : t.fore.showDesignCast());
	}
	getFrmDisabled = (e) => this.#r.getFrmDisabled(e);
	#f = void 0;
	cover(e, t = 0) {
		this.#f &&= (this.#e.removeChild(this.#f), this.#f.destroy(), void 0), e && this.#e.addChild((this.#f = new C()).beginFill(t).lineStyle(0, t).drawRect(0, 0, o.stageW, o.stageH).endFill());
	}
	#p;
	setEvtMng(e) {
		this.#p = e, this.#r.setEvtMng(e), E.setEvtMng(e), u.init(e);
	}
	destroy() {
		for (let e of Object.values(this.#T)) e.destroy();
		this.#s.clear(), p.destroy(), y.destroy(), v.destroy(), _.destroy(), this.#r.destroy(), u.destroy(), _.msecChWait = 10;
	}
	#m(e) {
		for (let t of this.#E) {
			let { fore: n, back: r } = this.#T[t];
			n instanceof _ && (n.chgBackAlpha(e), r instanceof _ && r.chgBackAlpha(e));
		}
	}
	#h = (e, t = this.currentTxtlayForeNeedErr, n = !0) => t.tagCh("｜&emsp;《" + e + "》");
	goTxt = () => {};
	get needGoTxt() {
		return this.currentTxtlayFore?.needGoTxt ?? !1;
	}
	breakLine = (e) => {};
	breakPage = (e) => {};
	clearBreak() {
		this.currentTxtlayFore && (this.clearBreak = () => this.#h("del｜break"), this.clearBreak());
	}
	clickTxtLay() {
		return this.currentTxtlayFore ? this.#E.map((e) => this.#T[e].fore).some((e) => e instanceof _ && e.click()) : !1;
	}
	#g(e) {
		let t = n("-", "_", "", "_"), r = e.fn ? e.fn.startsWith("userdata:/") ? e.fn : `${S + e.fn + t}.png` : `${S}snapshot${t}.png`, i = this.cfg.searchPath(r), a = s(e, "width", o.stageW), c = s(e, "height", o.stageH);
		for (let t of this.#B(e.layer)) if (!this.#T[t]) throw `存在しないlayer【${t}】です`;
		return this.#_(e, i, a, c, `snapshot dt:${t}`);
	}
	#_ = () => !1;
	#v({ layer: e }, t, n, r, i) {
		if (this.#r.hideAllFrame(), d.beginProc(i), !e) return this.#y(t, n, r, () => {
			this.#r.restoreAllFrame(), d.endProc(i);
		}), !0;
		let a = this.#E.map((e) => {
			let { ctn: t } = this.#T[e].fore, n = [t, t.visible];
			return t.visible = !1, n;
		});
		for (let t of this.#B(e)) this.#T[t].fore.ctn.visible = !0;
		return this.#y(t, n, r, () => {
			for (let [e, t] of a) e.visible = t;
			this.#r.restoreAllFrame(), d.endProc(i);
		}), !0;
	}
	#y(e, t, n, r) {
		setTimeout(() => this.sys.capturePage(e, t, n, r), 0);
	}
	#b(e, n, r, a, o) {
		let s = i(e, "b_color", this.#i), c = k({
			width: r,
			height: a,
			backgroundAlpha: s > 16777216 && n.endsWith(".png") ? 0 : 1,
			antialias: t(e, "smoothing", !1),
			preserveDrawingBuffer: !0,
			backgroundColor: s & 0xffffff,
			autoDensity: !0
		}), l = e.page === "back" ? "back" : "fore", { layer: u } = e;
		return d.beginProc(o), Promise.allSettled(this.#B(u).map((e) => new Promise((t) => this.#T[e][l].snapshot(c, t)))).then(async () => {
			let e = f.create({
				width: c.width,
				height: c.height
			});
			try {
				let t = b(s & 0xffffff), r = s > 16777216 && n.endsWith(".png") ? 0 : 1;
				e.baseTexture.clearColor = [
					t[0] * r,
					t[1] * r,
					t[2] * r,
					r
				], this.#x(c, e, l, u), await this.sys.savePic(n, c.plugins.extract.base64(e));
			} catch (e) {
				F.myTrace(`[snapshot]保存に失敗しました ${String(e)}`);
			} finally {
				e.destroy();
				for (let e of this.#B(u)) this.#T[e][l].snapshot_end();
				c.destroy(!0), d.endProc(o);
			}
		}), !0;
	}
	#x(e, t, n, r) {
		let i = this.#B(r), a = [
			this.#t,
			this.#n,
			...this.#a,
			...this.#E.map((e) => this.#T[e][n].ctn)
		].map((e) => [e, e.visible]);
		this.#t.visible = n === "fore", this.#n.visible = n === "back";
		for (let e of this.#a) e.visible = !1;
		if (r) for (let e of this.#E) this.#T[e][n].ctn.visible = i.includes(e);
		try {
			e.render(this.#e, {
				renderTexture: t,
				transform: new g().scale(t.width / o.stageW, t.height / o.stageH)
			});
		} finally {
			for (let [e, t] of a) e.visible = t;
		}
	}
	#S(e) {
		let { fn: n } = e;
		if (!n) throw "fnは必須です";
		if (!n.endsWith(".css")) throw "サポートされない拡張子です";
		let r = t(e, "join", !0), i = d.procID + `loadplugin fn:${n}`;
		return r && d.beginProc(i), (async () => {
			let e = await fetch(n);
			if (!e.ok) throw Error("Network response was not ok.");
			a(await e.text()), r && d.endProc(i);
		})().catch((e) => {
			this.main.errScript(`[loadplugin] 読み込みに失敗しました fn:${n} ${String(e)}`, !1), r && d.endProc(i);
		}), r;
	}
	#C(e) {
		let { layer: t, class: n } = e;
		if (!t) throw "layerは必須です";
		if (t.includes(",")) throw "layer名に「,」は使えません";
		if (t in this.#T) throw `layer【${t}】はすでにあります`;
		if (!n) throw "clsは必須です";
		let r = { isWait: !1 };
		return this.#T[t] = new I(t, n, this.#t, this.#n, e, this.sys, this.val, r), this.#w(t, n), n === "txt" && this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", !0), this.scrItr.recodeDesign(e), this.#j(), r.isWait;
	}
	#w(e, t) {
		switch (this.#E.push(e), t) {
			case "txt":
				this.#D || (this.#ne = () => {}, this.#X = (e) => this.#Z(e), this.#Q = (e) => this.#$(e), this.hTag.current({ layer: e }), this.goTxt = () => {
					this.#p.isSkipping ? _.msecChWait = 0 : this.setNormalChWait();
					for (let e of this.#E) {
						let t = this.#T[e].fore;
						t instanceof _ && this.#h("gotxt｜", t, !1);
					}
				});
				break;
			case "grp":
				if (this.#O) break;
				this.#O = e;
		}
	}
	#T = {};
	#E = [];
	#D = "";
	#O = "";
	#k(e) {
		let n = this.#re(e), r = this.#T[n], i = r.back.ctn, a = r.fore.ctn;
		if (t(e, "float", !1)) this.#n.setChildIndex(i, this.#n.children.length - 1), this.#t.setChildIndex(a, this.#t.children.length - 1), this.#A();
		else if (e.index) s(e, "index", 0) && (this.#n.setChildIndex(i, e.index), this.#t.setChildIndex(a, e.index), this.#A());
		else if (e.dive) {
			let { dive: t } = e, r;
			if (n === t) throw "[lay] 属性 layerとdiveが同じ【" + t + "】です";
			let o = this.#T[t];
			if (!o) throw "[lay] 属性 dive【" + t + "】が不正です。レイヤーがありません";
			let s = o.back, c = o.fore, l = this.#n.getChildIndex(s.ctn), u = this.#t.getChildIndex(c.ctn);
			(r = l < u ? l : u) > this.#n.getChildIndex(i) && --r, this.#t.setChildIndex(a, r), this.#n.setChildIndex(i, r), this.#A();
		}
		return e[":id_tag"] = r.fore.name.slice(0, -7), this.scrItr.recodeDesign(e), r.lay(e);
	}
	#A() {
		this.#E = this.#H(), this.#j();
	}
	#j() {
		for (let { fore: e, back: t } of Object.values(this.#T)) {
			let n = this.#t.getChildIndex(e.ctn);
			e.setDomZ(n), t.setDomZ(n);
		}
	}
	#M(e, t) {
		return this.#V(e, (n) => {
			let r = this.#T[this.#re({ layer: n })];
			e.page === "both" ? (t(r.fore), t(r.back)) : t(r.getPage(e));
		});
	}
	#N(e) {
		let t = this.#M(e, (t) => t.clearLay(e));
		return u.stopTsyByLayer(t), !1;
	}
	static #P = "\nprecision mediump float;\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform sampler2D rule;\nuniform float vague;\nuniform float tick;\n\nuniform vec4 inputPixel;\nuniform highp vec4 outputFrame;\nvec2 getUV(vec2 coord) {\n	return coord * inputPixel.xy / outputFrame.zw;\n}\n\nvoid main() {\n	vec4 fg = texture2D(uSampler, vTextureCoord);\n	vec4 ru = texture2D(rule, getUV(vTextureCoord));\n\n	float v = ru.r - tick;\n	gl_FragColor = abs(v) < vague\n		? vec4(fg.rgb, 1) *fg.a *(0.5 +v /vague *0.5)\n		: 0.0 <= v ? fg : vec4(0);\n}";
	#F = f.create({
		width: o.stageW,
		height: o.stageH
	});
	#I = new j(this.#F);
	#L = f.create({
		width: o.stageW,
		height: o.stageH
	});
	#R = new j(this.#L);
	#z(t) {
		let { layer: n } = t, r = /* @__PURE__ */ new Set(), i = this.#B(n).map((e) => (r.add(e), this.#T[e].fore)), a = () => {
			[this.#t, this.#n] = [this.#n, this.#t];
			let e = [];
			for (let [t, n] of Object.entries(this.#T)) {
				if (r.has(t)) {
					n.transPage(e);
					continue;
				}
				let { fore: { ctn: i }, back: { ctn: a } } = n, o = this.#t.getChildIndex(a);
				this.#t.removeChild(a), this.#n.removeChild(i), this.#t.addChildAt(i, o), this.#n.addChildAt(a, o);
			}
			Promise.allSettled(e).then(() => {
				this.#t.visible = !0, this.#n.visible = !1, this.#I.visible = !1, this.#R.visible = !1;
				for (let e of Object.values(this.#T)) e.fore.transUnbake(), e.back.transUnbake();
				this.#j(), d.notifyEndProc(l);
			});
		};
		if (this.#R.filters = [], this.#R.alpha = 1, s(t, "time", 0) === 0 || this.#p.isSkipping) return a(), !1;
		for (let e of Object.values(this.#T)) e.fore.transBake(), e.back.transBake();
		let o = [], c = this.#E.map((e) => {
			let { fore: t, back: n } = this.#T[e], i = r.has(e) ? n : t;
			return i.ctn.visible && o.push(i.ctn), i;
		}), { ticker: p, renderer: m } = this.appPixi;
		m.render(this.#n, { renderTexture: this.#F });
		let D = T.renderGate(() => {
			for (let e of o) m.render(e, {
				renderTexture: this.#F,
				clear: !1
			});
		}, c.some((e) => e.containMovement)), _ = () => m.render(this.#t, { renderTexture: this.#L });
		_();
		let v = T.renderGate(() => {
			this.#t.visible = !0, _(), this.#t.visible = !1;
		}, i.some((e) => e.containMovement)), y = () => {
			D(), this.#I.visible = !0, v(), this.#R.visible = !0;
		}, { glsl: S, rule: x } = t, b = () => {
			p.remove(y), a();
		};
		if (!S && !x) return u.tween(l, t, this.#R, { alpha: 0 }, () => {}, b, () => {}), p.add(y), !1;
		let C = {
			rule: A.EMPTY,
			vague: s(t, "vague", .04),
			tick: 0
		};
		this.#R.filters = [new w(void 0, S ?? e.#P, C)];
		let f = u.tween(l, t, C, { tick: 1 }, () => {}, b, () => {}, !x);
		return x ? new E(x, void 0, (e) => {
			C.rule = e.texture, e.destroy(), f.isFinished || (p.add(y), f.start());
		}, (e) => {
			e && this.main.resume();
		}).ret : (p.add(y), !1);
	}
	#B(e = "") {
		return e ? e.split(",") : this.#E;
	}
	#V(e, t) {
		let n = this.#B(e.layer);
		for (let e of n) {
			let n = this.#T[e];
			if (!n) throw `存在しないlayer【${e}】です`;
			t(e, n);
		}
		return n;
	}
	#H(e = "") {
		return this.#B(e).sort((e, t) => {
			let n = this.#t.getChildIndex(this.#T[e].fore.ctn), r = this.#t.getChildIndex(this.#T[t].fore.ctn);
			return n < r ? -1 : +(n > r);
		});
	}
	setAllStyle2TxtLay(e) {
		for (let t of this.#E) {
			let n = this.#T[t].fore;
			n instanceof _ && n.lay({ style: e });
		}
	}
	#U(e) {
		if (s(e, "time", NaN) === 0) return !1;
		let t = this.#B(e.layer).map((e) => this.#T[e].fore.ctn), { renderer: n, ticker: r } = this.appPixi;
		this.#L.resize(o.stageW, o.stageH);
		let i = () => {
			this.#t.visible = !0;
			for (let e of t) n.render(e, {
				renderTexture: this.#L,
				clear: !1
			});
			this.#t.visible = !1;
		};
		this.#R.visible = !0, this.#R.alpha = 1;
		let a = c(s(e, "hmax", 10)), T = c(s(e, "vmax", 10)), p = a === 0 ? () => {} : () => {
			this.#R.x = Math.round(Math.random() * a * 2) - a;
		}, m = T === 0 ? () => {} : () => {
			this.#R.y = Math.round(Math.random() * T * 2) - T;
		};
		return this.#R.filters = [], u.tween(l, e, this.#R, {
			x: 0,
			y: 0
		}, () => {
			p(), m();
		}, () => {
			r.remove(i), this.#t.visible = !0, this.#R.visible = !1, this.#R.x = 0, this.#R.y = 0, d.notifyEndProc(l);
		}, () => {}), r.add(i), !1;
	}
	#W(e) {
		let { layer: n, render: r, name: i } = e;
		if (!n) throw "layerは必須です";
		let a = this.#re(e), o = this.#T[a], s = o.fore, c = this.#p.isSkipping, l = r && !c ? () => s.renderEnd() : () => {}, d = u.cnvTweenArg(e, s), p = t(e, "arrive", !1), m = t(e, "backlay", !1), D = o.back.ctn;
		return u.tween(i ?? n, e, s, d, () => {}, l, () => {
			if (p && Object.assign(s, d), m) for (let e of u.aLayerPrpNm) D[e] = s[e];
		}, !0, a, l), r && s.renderStart(c), "filter" in e && (s.ctn.filters = [T.bldFilters(e)], s.aFltHArg = [e]), !1;
	}
	#G(e) {
		return this.#M(e, (t) => {
			let n = t.ctn;
			n.filters ??= [], n.filters = [...n.filters, T.bldFilters(e)], t.aFltHArg.push(e);
		}), !1;
	}
	#K(e) {
		return this.#M(e, (e) => {
			e.ctn.filters = null, e.aFltHArg = [];
		}), !1;
	}
	#q(e) {
		return this.#M(e, (t) => this.#J(t, e)), !1;
	}
	#J(e, n) {
		let r = e.ctn;
		if (!r.filters) throw "フィルターがありません";
		let i = c(s(n, "index", 0)), a = r.filters.length;
		if (a <= i) throw `フィルターの個数（${String(a)}）を越えています`;
		e.aFltHArg[i].enabled = r.filters[i].enabled = t(n, "enabled", !0);
	}
	#Y(e) {
		let { text: n } = e;
		if (!n) throw "textは必須です";
		let r = this.#X(e);
		delete e.text, this.setNormalChWait(), this.#p.isSkipping ? e.wait = 0 : "wait" in e && s(e, "wait", NaN), this.#h("add｜" + B(e), r);
		let i = t(e, "record", !0), a = this.val.doRecLog();
		return i || this.val.setVal_Nochk("save", "sn.doRecLog", i), r.tagCh(n.replaceAll("[r]", "\n")), this.val.setVal_Nochk("save", "sn.doRecLog", a), this.#h("add_close｜", r), !1;
	}
	#X = (e) => {
		throw this.#ne(), 0;
	};
	#Z(e) {
		let t = this.#re(e, this.#D), n = this.#T[t].getPage(e);
		if (!(n instanceof _)) throw t + "はTxtLayerではありません";
		return n;
	}
	setNormalChWait() {
		_.msecChWait = this.scrItr.normalWait;
	}
	#Q = (e) => {
		throw this.#ne(), 0;
	};
	#$(e) {
		let { layer: t } = e;
		if (!t) throw "[current] layerは必須です";
		let n = this.#T[t];
		if (!n || !(n.getPage(e) instanceof _)) throw `${t}はTxtLayerではありません`;
		return this.#o.pagebreak(), this.#ee(t, n), !1;
	}
	#ee(e, t) {
		this.#te = t, this.#D = e, this.val.setVal_Nochk("save", "const.sn.mesLayer", e);
		for (let t of this.#E) {
			let { fore: n, back: r } = this.#T[t];
			n instanceof _ && (n.isCur = t === e, r instanceof _ && (r.isCur = n.isCur));
		}
	}
	get currentTxtlayForeNeedErr() {
		return this.#ne(), this.currentTxtlayFore;
	}
	get currentTxtlayFore() {
		if (!this.#te) return null;
		let { fore: e } = this.#te;
		return e instanceof _ ? e : null;
	}
	#te = void 0;
	#ne = () => {
		throw "文字レイヤーがありません。文字表示や操作する前に、[add_lay layer=（レイヤ名） class=txt]で文字レイヤを追加して下さい";
	};
	#re(e, t = "") {
		let n = e.layer ?? t;
		if (n.includes(",")) throw "layer名に「,」は使えません";
		if (!(n in this.#T)) throw "属性 layer【" + n + "】が不正です。レイヤーがありません";
		return e.layer = n, n;
	}
	recPagebreak() {
		this.#o.pagebreak();
	}
	#ie(e) {
		let t = this.#X(e);
		return e.layer === this.#D && e.page === "fore" && this.#o.pagebreak(), t.clearText(), !1;
	}
	#ae(e) {
		return this.#h("endlink｜", this.#X(e)), !1;
	}
	#oe(e) {
		return t(e, "rec_page_break", !0) && this.#o.pagebreak(), this.#te && (this.#te.fore.clearLay(e), this.#te.back.clearLay(e), u.stopTsyByLayer([this.#te.fore.layname])), !1;
	}
	#se(e) {
		if (!e.pic) throw "[graph] picは必須です";
		return this.#h("grp｜" + B(e), this.#X(e)), !1;
	}
	#ce(e) {
		if (!e.fn && !e.label && !e.url) throw "fn,label,url いずれかは必須です";
		return e.fn ??= this.scrItr.scriptFn, e.style ??= "background-color: rgba(255,0,0,0.5);", e.style_hover ??= "background-color: rgba(255,0,0,0.9);", e.style_clicked ??= e.style, this.#h("link｜" + B(e), this.#X(e)), !1;
	}
	#le(e) {
		return this.#Y({
			...e,
			text: "\n"
		});
	}
	#ue(e) {
		let { t, r: n } = e;
		if (!t) throw "[ruby2] tは必須です";
		if (!n) throw "[ruby2] rは必須です";
		return e.text = "｜" + encodeURIComponent(t) + "《" + encodeURIComponent(n) + "》", delete e.t, delete e.r, this.#Y(e);
	}
	#de(e) {
		return this.#h("span｜" + B(e), this.#X(e)), !1;
	}
	#fe(e) {
		if (!e.t) throw "[tcy] tは必須です";
		return this.#h("tcy｜" + B(e), this.#X(e)), !1;
	}
	#pe({ layer: e }) {
		console.group("🥟 [dump_lay]");
		for (let t of this.#B(e)) {
			let { fore: e, back: n } = this.#T[t];
			try {
				console.info(`%c${e.name.slice(0, -7)} %o`, `color:#${o.isDarkMode ? "49F" : "05A"};`, JSON.parse(`{"back":{${n.dump()}}, "fore":{${e.dump()}}}`));
			} catch (t) {
				console.error("dump_lay err:%o", t), console.error(`   back:${n.dump()}`), console.error(`   fore:${e.dump()}`);
			}
		}
		return console.groupEnd(), !1;
	}
	#me(e) {
		let n = this.#re(e, this.#D), r = t(e, "enabled", !0);
		return this.#X(e).enabled = r, this.val.setVal_Nochk("save", "const.sn.layer." + n + ".enabled", r), !1;
	}
	#he(e) {
		return I.argChk_page(e, "back"), e.fn ??= this.scrItr.scriptFn, this.#X(e).addButton(e), this.scrItr.recodeDesign(e), !1;
	}
	record() {
		let e = {};
		for (let t of this.#E) {
			let n = this.#T[t];
			e[t] = {
				cls: n.cls,
				fore: n.fore.record(),
				back: n.back.record()
			};
		}
		return e;
	}
	playback(e) {
		this.#o.playback();
		let t = [], n = [];
		for (let [r, { fore: i, fore: { idx: a }, back: o, cls: s }] of Object.entries(e)) {
			n.push({
				ln: r,
				idx: a
			});
			let e = this.#T[r];
			e || (e = this.#T[r] = new I(r, s, this.#t, this.#n, {}, this.sys, this.val, { isWait: !1 }), this.#w(r, s)), e.fore.playback(i, t), e.back.playback(o, t);
		}
		let r = this.#t.children.length;
		t.push(new Promise((e) => {
			for (let { ln: e, idx: t } of n.sort(({ idx: e }, { idx: t }) => e === t ? 0 : e < t ? -1 : 1)) {
				let n = this.#T[e];
				if (!n) continue;
				let i = r > t ? t : r - 1, { fore: a, back: o } = n;
				this.#t.setChildIndex(a.ctn, i), this.#n.setChildIndex(o.ctn, i);
			}
			this.#A(), e();
		}));
		let i = String(this.val.getVal("save:const.sn.mesLayer")), a = this.#T[i];
		return a?.fore instanceof _ && this.#ee(i, a), t;
	}
};
export { V as LayerMng };

//# sourceMappingURL=LayerMng.js.map