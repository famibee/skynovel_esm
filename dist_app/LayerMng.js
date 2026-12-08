import { _ as e, c as t, g as n, h as r, l as i, o as a, s as o, t as s, u as c } from "./CmnLib.js";
import { i as l, r as u, t as d } from "./Reading.js";
import { t as f } from "./Layer.js";
import { GrpLayer as p, n as m } from "./GrpLayer.js";
import { t as h } from "./PlgLayer.js";
import { t as g } from "./SpritesMng.js";
import { TxtLayer as _, n as v } from "./TxtLayer.js";
import { t as y } from "./RubySpliter.js";
import { n as b } from "./Config.js";
import { n as x } from "./ConfigBase.js";
import { b as S, c as C, d as w, f as T, g as E, h as D, l as O, m as k, p as A, s as j, t as M, u as N } from "./EventListenerCtn.js";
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
	constructor(e, t, n, r, i, a, s, c) {
		this.cls = t, this.hArg = i, this.sys = a, this.val = s, this.ret = c;
		let l = a.hFactoryCls[t];
		if (!l) throw `属性 class【${t}】が不正です`;
		let u = l(), d = l();
		u.layname = d.layname = e;
		let f = i[":id_tag"] = `layer:${e} cls:${t} page:`;
		u.ctn.name = u.name = f + "A", d.ctn.name = d.name = f + "B", n.addChild(u.ctn), r.addChild(d.ctn), o(i, "visible", !0), c.isWait = u.lay(i) || d.lay(i), this.#e = {
			fore: u,
			back: d
		}, r.visible = !1;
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
}, L = 1e3, R = class e {
	appPixi;
	val;
	static #e;
	static #t;
	static #n;
	static init(t, n, r) {
		e.#e = t, e.#t = n, e.#n = r;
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
		for (let t of Object.values(e.#h)) t.startsWith("blob:") && URL.revokeObjectURL(t);
		e.#h = {}, e.#m = {};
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
	#l(t) {
		let { id: r, src: i, alpha: a = 1, scale_x: s = 1, scale_y: c = 1, rotate: l = 0 } = t;
		if (!r) throw "idは必須です";
		if (!i) throw "srcは必須です";
		let u = "const.sn.frm." + r;
		if (this.val.getVal(`tmp:${u}`)) throw `frame【${r}】はすでにあります`;
		let f = o(t, "visible", !0), p = t.b_color ? ` background-color: ${t.b_color};` : "", m = this.#f(t);
		e.#n.cvs.insertAdjacentHTML("beforebegin", `<iframe id="${r}" style="opacity: ${String(a)}; ${p} position: absolute; left:${String(e.#t.ofsLeft4elm + m.x * e.#t.cvsScale)}px; top: ${String(e.#t.ofsTop4elm + m.y * e.#t.cvsScale)}px; z-index: ${String(L)}; border: 0px; overflow: hidden; display: ${f ? "inline" : "none"}; transform: scale(${String(s)}, ${String(c)}) rotate(${String(l)}deg);" width="${String(m.width * e.#t.cvsScale)}" height="${String(m.height * e.#t.cvsScale)}"></iframe>`), this.#o.push(e.#n.cvs.previousElementSibling);
		let h = d.procID + `add_frame id:${r}`, g = e.#e.searchPath(i, x.HTML);
		d.beginProc(h);
		let _ = new O().add({
			name: i,
			url: g,
			xhrType: N.XHR_RESPONSE_TYPE.TEXT
		});
		return e.#t.arg.crypto && _.use((t, n) => void e.#t.dec(t.extension, t.data).then((e) => {
			t.data = e, n();
		}).catch((r) => {
			e.#n.errScript(`[add_frame]Html ロード失敗です src:${t.name} ${String(r)}`, !1), n();
		})), _.load((t, o) => {
			if (this.#s) return;
			let p = document.getElementById(r);
			this.#i[r] = p, this.#u[r] = !1;
			let _ = g.slice(0, g.lastIndexOf("/") + 1);
			p.srcdoc = String(o[i]?.data).replace("sn_repRes();", "").replaceAll(/\s(?:src|href)=(["'])(\S+?)\1/g, (e, t, r) => e.replace(t + r + t, () => t + n(r, _) + t)), p.srcdoc.includes("true/*WEBP*/;") && (p.srcdoc = p.srcdoc.replaceAll(/data-src="(.+?\.)(?:jpe?g|png)/g, (e, t) => `data-src="${t}webp`));
			let v = !0, y = () => {
				v = !1, d.endProc(h), this.val.setVal_Nochk("tmp", u, !0), this.val.setVal_Nochk("tmp", u + ".alpha", a), this.val.setVal_Nochk("tmp", u + ".x", m.x), this.val.setVal_Nochk("tmp", u + ".y", m.y), this.val.setVal_Nochk("tmp", u + ".scale_x", s), this.val.setVal_Nochk("tmp", u + ".scale_y", c), this.val.setVal_Nochk("tmp", u + ".rotate", l), this.val.setVal_Nochk("tmp", u + ".width", m.width), this.val.setVal_Nochk("tmp", u + ".height", m.height), this.val.setVal_Nochk("tmp", u + ".visible", f);
			};
			p.onload = () => {
				v && y();
				let t = p.contentWindow;
				this.#a.get(r)?.(), this.#a.delete(r), p.contentDocument?.body && (this.#a.set(r, this.#r.resvFlameEvent(t.document.body)), this.#u[r] && this.#d(p, !0), t.sn_repRes?.((t) => e.#p(t.dataset.src ?? "", t)));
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
		return new DOMRect(i(t, "x", 0), i(t, "y", 0), i(t, "width", s.stageW), i(t, "height", s.stageH));
	}
	static #p(t, n, r) {
		let i = this.#h[t];
		if (i) {
			n.src = i, r && (n.onload = () => r(n));
			return;
		}
		let a = this.#m[t];
		if (a) {
			a.push(n);
			return;
		}
		this.#m[t] = [n];
		let [o = "", s = ""] = t.split("?"), c = e.#e.searchPath(o, x.SP_GSM), l = new O().add({
			name: t,
			url: c,
			xhrType: N.XHR_RESPONSE_TYPE.BUFFER
		});
		e.#t.use4ViteElectron(t, c, l, e.#n) || e.#t.arg.crypto && c.endsWith(".bin") && l.use((t, n) => {
			t.extension === "bin" ? e.#t.decAB(t.data).then((e) => {
				t.data = e, e instanceof HTMLImageElement && (t.type = N.TYPE.IMAGE), n();
			}).catch((r) => {
				e.#n.errScript(`FrameMng loadPic ロード失敗です fn:${t.name} ${String(r)}`, !1), n();
			}) : n();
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
		for (let [t, n] of Object.entries(this.#i)) {
			let r = "const.sn.frm." + t, i = Number(this.val.getVal(r + ".x")), a = Number(this.val.getVal(r + ".y")), o = Number(this.val.getVal(r + ".width")), s = Number(this.val.getVal(r + ".height"));
			n.style.left = `${String(e.#t.ofsLeft4elm + i * e.#t.cvsScale)}px`, n.style.top = `${String(e.#t.ofsTop4elm + a * e.#t.cvsScale)}px`, n.width = String(o * e.#t.cvsScale), n.height = String(s * e.#t.cvsScale);
		}
	}
	#g(e) {
		let { id: t, var_name: n } = e;
		if (!t) throw "idは必須です";
		let r = document.getElementById(t);
		if (!r) throw `id【${t}】はフレームではありません`;
		let i = "const.sn.frm." + t;
		if (!this.val.getVal(`tmp:${i}`)) throw `frame【${t}】が読み込まれていません`;
		if (!n) throw "var_nameは必須です";
		let a = r.contentWindow;
		if (!Object.hasOwn(a, n)) throw `frame【${t}】に変数/関数【${n}】がありません。変数は var付きにして下さい`;
		let s = a[n];
		return this.val.setVal_Nochk("tmp", i + "." + n, o(e, "function", !1) ? s() : s), !1;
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
	#y(t) {
		let { id: n } = t;
		if (!n) throw "idは必須です";
		let r = document.getElementById(n);
		if (!r) throw `id【${n}】はフレームではありません`;
		let a = "const.sn.frm." + n;
		if (!this.val.getVal("tmp:" + a)) throw `frame【${n}】が読み込まれていません`;
		let s = r.style;
		if (o(t, "float", !1) ? s.zIndex = String(++this.#v) : "index" in t ? s.zIndex = String(i(t, "index", 0)) : t.dive && (s.zIndex = String(-++this.#v)), "alpha" in t) {
			let e = s.opacity = String(t.alpha);
			this.val.setVal_Nochk("tmp", a + ".alpha", e);
		}
		let c = (e) => Number(this.val.getVal(`tmp:${a}.${e}`)), l = this.#f({
			x: c("x"),
			y: c("y"),
			width: c("width"),
			height: c("height"),
			...t
		});
		if (("x" in t || "y" in t) && (s.left = `${String(e.#t.ofsLeft4elm + l.x * e.#t.cvsScale)}px`, s.top = `${String(e.#t.ofsTop4elm + l.y * e.#t.cvsScale)}px`, this.val.setVal_Nochk("tmp", a + ".x", l.x), this.val.setVal_Nochk("tmp", a + ".y", l.y)), "scale_x" in t || "scale_y" in t || "rotate" in t) {
			let e = i(t, "scale_x", c("scale_x")), n = i(t, "scale_y", c("scale_y")), r = i(t, "rotate", c("rotate"));
			s.transform = `scale(${String(e)}, ${String(n)}) rotate(${String(r)}deg)`, this.val.setVal_Nochk("tmp", a + ".scale_x", e), this.val.setVal_Nochk("tmp", a + ".scale_y", n), this.val.setVal_Nochk("tmp", a + ".rotate", r);
		}
		if ("width" in t && (r.width = String(l.width * e.#t.cvsScale), this.val.setVal_Nochk("tmp", a + ".width", l.width)), "height" in t && (r.height = String(l.height * e.#t.cvsScale), this.val.setVal_Nochk("tmp", a + ".height", l.height)), "visible" in t) {
			let e = o(t, "visible", !0);
			s.display = e ? "inline" : "none", this.val.setVal_Nochk("tmp", a + ".visible", e);
		}
		if ("b_color" in t && (s.backgroundColor = t.b_color), "disabled" in t) {
			let e = this.#u[n] = o(t, "disabled", !0);
			this.#d(r, e);
		}
		return !1;
	}
	#b(t) {
		let { id: n } = t;
		if (!n) throw "idは必須です";
		let r = document.getElementById(n);
		if (!r) throw `id【${n}】はフレームではありません`;
		let i = "const.sn.frm." + n;
		if (!this.val.getVal(`tmp:${i}`, 0)) throw `frame【${n}】が読み込まれていません`;
		let a = (e) => Number(this.val.getVal(`tmp:${i}.${e}`)), o = r.style, s = (t, n) => `${String(t + n * e.#t.cvsScale)}px`, c = (t) => String(t * e.#t.cvsScale), l = () => {
			o.transform = `scale(${String(a("scale_x"))}, ${String(a("scale_y"))}) rotate(${String(a("rotate"))}deg)`;
		}, d = {
			alpha: (e) => {
				o.opacity = String(e);
			},
			x: (t) => {
				o.left = s(e.#t.ofsLeft4elm, t);
			},
			y: (t) => {
				o.top = s(e.#t.ofsTop4elm, t);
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
		}, f = {};
		for (let [e, t] of Object.entries(d)) Object.defineProperty(f, e, {
			enumerable: !0,
			get: e === "alpha" ? () => Number(o.opacity) : () => a(e),
			set: (n) => {
				this.val.setVal_Nochk("tmp", `${i}.${e}`, n), t(n);
			}
		});
		let p = u.cnvTweenArg(t, f);
		for (let e of Object.keys(p)) if (!(e in d)) throw `[tsy_frame]属性 ${e} はフレームでは使えません`;
		for (let [e, n] of Object.entries(p)) if (Number.isNaN(n)) throw `[tsy_frame]属性 ${e} の値【${String(t[e])}】が数値ではありません`;
		let m = () => {
			this.appPixi.stage.interactive = !0;
		};
		return u.tween(`frm\n${n}`, t, f, p, () => {}, m, () => {}, !0, "", m), this.appPixi.stage.interactive = !1, !1;
	}
}, z = class {
	oCfg;
	hTag;
	val;
	#e = { text: "" };
	#t = [];
	constructor(e, t, n) {
		this.oCfg = e, this.hTag = t, this.val = n, t.rec_ch = (e) => this.#n(e), t.rec_r = (e) => this.#r(e), t.reset_rec = (e) => this.#i(e), n.defTmp("const.sn.log.json", () => {
			this.#e.text = this.#e.text.replaceAll("</span><span class='sn_ch'>", "");
			let e = [...this.#t, this.#e];
			return JSON.stringify(e);
		}), this.recText("");
	}
	recText(e) {
		this.#e.text = e, this.val.setVal_Nochk("save", "const.sn.sLog", String(this.val.getVal("const.sn.log.json")));
	}
	#n(e) {
		return this.#e = {
			...e,
			text: this.#e.text
		}, e.text ? (e.record = !0, e.style ??= "", e.style += "display: none;", e.wait = 0, this.hTag.ch(e)) : (this.val.setVal_Nochk("save", "const.sn.sLog", String(this.val.getVal("const.sn.log.json"))), !1);
	}
	#r(e) {
		return this.#n({
			...e,
			text: "[r]"
		});
	}
	#i(e) {
		return this.#t = [], e.text ??= "", this.#e = { text: e.text }, this.val.setVal_Nochk("save", "const.sn.sLog", JSON.stringify([this.#e])), !1;
	}
	pagebreak() {
		this.#e.text = this.#e.text.replaceAll("</span><span class='sn_ch'>", ""), this.#e.text && (this.#t.push(this.#e) > this.oCfg.log.max_len && (this.#t = this.#t.slice(-this.oCfg.log.max_len)), this.#e = { text: "" });
	}
	playback() {
		this.#t = JSON.parse(String(this.val.getVal("save:const.sn.sLog"))), this.#e = { text: "" };
	}
};
// src/sn/LayerMng.ts
function B(e) {
	return encodeURIComponent(JSON.stringify(e));
}
var V = class n {
	cfg;
	hTag;
	appPixi;
	val;
	main;
	scrItr;
	sys;
	#e;
	#t = new D();
	#n = new D();
	#r;
	#i;
	#a;
	#o;
	#s = new M();
	constructor(e, t, n, i, a, o, c, l, d) {
		this.cfg = e, this.hTag = t, this.appPixi = n, this.val = i, this.main = a, this.scrItr = o, this.sys = c;
		let f = () => {
			if (c.cvsResize(), this.cvsResizeDesign(), this.#u) for (let e of this.#T) this.#w[e].fore.cvsResizeChildren();
			else for (let e of this.#T) this.#w[e].fore.cvsResize();
			this.#r.cvsResize(), this.#p.cvsResize();
		};
		if (s.isMobile) this.#s.add(globalThis, "orientationchange", f, { passive: !0 });
		else {
			let e;
			this.#s.add(globalThis, "resize", () => {
				e ||= setTimeout(() => {
					e = void 0, f();
				}, 1e3 / 60 * 10);
			}, { passive: !0 });
		}
		c.cvsResize(), this.#o = new z(this.cfg.oCfg, t, i), _.init(e, t, i, this.#o, (e) => this.#w[e.layname].fore === e, n), p.init(a, e, n, c, l, i), h.setup(n, c, (e) => this.#w[e.layname]?.fore === e), R.init(e, c, a), this.#r = new R(t, n, i), t.loadplugin = (e) => this.#x(e), t.snapshot = (e) => this.#g(e), this.#_ = this.sys.isApp ? (e, t, n, r, i) => this.#v(e, t, n, r, i) : (e, t, n, r, i) => this.#y(e, t, n, r, i), t.add_lay = (e) => this.#S(e), t.clear_lay = (e) => this.#M(e), t.finish_trans = () => !1, t.lay = (e) => this.#O(e), t.trans = (e) => this.#R(e), t.wt = (e) => u.wt(e), t.quake = (e) => this.#H(e), t.stop_quake = t.finish_trans, t.wq = t.wt, t.pause_tsy = (e) => u.pause_tsy(e), t.resume_tsy = (e) => u.resume_tsy(e), t.stop_tsy = (e) => u.stop_tsy(e), t.tsy = (e) => this.#U(e), t.wait_tsy = (e) => u.wait_tsy(e), t.add_filter = (e) => this.#W(e), t.clear_filter = (e) => this.#G(e), t.enable_filter = (e) => this.#K(e), t.ch = (e) => this.#J(e), t.clear_text = (e) => this.#re(e), t.current = (e) => this.#Z(e), t.endlink = (e) => this.#ie(e), t.er = (e) => this.#ae(e), t.graph = (e) => this.#oe(e), t.link = (e) => this.#se(e), t.r = (e) => this.#ce(e), t.ruby2 = (e) => this.#le(e), t.span = (e) => this.#ue(e), t.tcy = (e) => this.#de(e), t.add_face = (e) => g.add_face(e), t.wv = (e) => g.wv(e), t.dump_lay = (e) => this.#fe(e), t.enable_event = (e) => this.#pe(e), t.button = (e) => this.#me(e), e.existsBreakline && (this.breakLine = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakline", this.#h("grp｜" + B(e));
		}), e.existsBreakpage && (this.breakPage = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakpage", this.#h("grp｜" + B(e));
		}), this.#i = r(String(e.oCfg.init.bg_color));
		let v = new C();
		v.beginFill(this.#i).lineStyle(0, this.#i).drawRect(0, 0, s.stageW, s.stageH).endFill();
		let y = v.clone();
		this.#t.addChild(y), this.#n.addChild(v), this.#a = [y, v], this.#n.visible = !1, this.#t.name = "page:A", this.#n.name = "page:B", this.#e = n.stage, this.#e.addChild(this.#n), this.#e.addChild(this.#t), this.#e.addChild(this.#F), this.#e.addChild(this.#L), this.#e.name = "stage";
		let b = (e, t) => {
			this.#m(Number(t));
		};
		b("", i.getVal("sys:TextLayer.Back.Alpha", 1)), i.defValTrg("sys:TextLayer.Back.Alpha", b);
		let x = (e, t) => {
			P.fontFamily = t;
		};
		x("", i.getVal("tmp:sn.button.fontFamily", P.fontFamily)), i.defValTrg("tmp:sn.button.fontFamily", x), i.defTmp("const.sn.last_page_text", () => this.currentTxtlayFore?.pageText ?? ""), i.defTmp("const.sn.last_page_plain_text", () => this.currentTxtlayFore?.pagePlainText ?? ""), s.isDbg && (m.init(n, c, o, d, e, this.#w), this.cvsResizeDesign = () => m.cvsResizeDesign(), c.addHook((e, t) => {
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
			for (let e of this.#T) {
				let t = this.#w[e].fore;
				t.makeDesignCastChildren((e) => e.make()), t.makeDesignCast((e) => e.make());
			}
			return this.#d(this.#E), !1;
		},
		_replaceToken: (e, t) => (m.replaceToken(t), !1),
		_selectNode: (e, t) => (this.#d(t.node), !1)
	};
	#l = "";
	#u = "";
	#d(e) {
		[this.#l = "", this.#u = ""] = e.split("/");
		let t = this.#w[this.#l];
		t && (m.allHide(), this.#u ? t.fore.showDesignCastChildren() : t.fore.showDesignCast());
	}
	getFrmDisabled = (e) => this.#r.getFrmDisabled(e);
	#f = void 0;
	cover(e, t = 0) {
		this.#f &&= (this.#e.removeChild(this.#f), this.#f.destroy(), void 0), e && this.#e.addChild((this.#f = new C()).beginFill(t).lineStyle(0, t).drawRect(0, 0, s.stageW, s.stageH).endFill());
	}
	#p;
	setEvtMng(e) {
		this.#p = e, this.#r.setEvtMng(e), g.setEvtMng(e), u.init(e);
	}
	destroy() {
		for (let e of Object.values(this.#w)) e.destroy();
		this.#s.clear(), p.destroy(), y.destroy(), v.destroy(), _.destroy(), this.#r.destroy(), u.destroy(), _.msecChWait = 10;
	}
	#m(e) {
		for (let t of this.#T) {
			let { fore: n, back: r } = this.#w[t];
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
		return this.currentTxtlayFore ? this.#T.map((e) => this.#w[e].fore).some((e) => e instanceof _ && e.click()) : !1;
	}
	#g(e) {
		let t = c("-", "_", "", "_"), n = e.fn ? e.fn.startsWith("userdata:/") ? e.fn : `${b + e.fn + t}.png` : `${b}snapshot${t}.png`, r = this.cfg.searchPath(n), a = i(e, "width", s.stageW), o = i(e, "height", s.stageH);
		for (let t of this.#z(e.layer)) if (!this.#w[t]) throw `存在しないlayer【${t}】です`;
		return this.#_(e, r, a, o, `snapshot dt:${t}`);
	}
	#_ = () => !1;
	#v({ layer: e }, t, n, r, i) {
		if (this.#r.hideAllFrame(), d.beginProc(i), !e) return this.sys.capturePage(t, n, r, () => {
			this.#r.restoreAllFrame(), d.endProc(i);
		}), !0;
		let a = this.#T.map((e) => {
			let { ctn: t } = this.#w[e].fore, n = [t, t.visible];
			return t.visible = !1, n;
		});
		for (let t of this.#z(e)) this.#w[t].fore.ctn.visible = !0;
		return this.sys.capturePage(t, n, r, () => {
			for (let [e, t] of a) e.visible = t;
			this.#r.restoreAllFrame(), d.endProc(i);
		}), !0;
	}
	#y(e, n, r, i, a) {
		let s = t(e, "b_color", this.#i), c = k({
			width: r,
			height: i,
			backgroundAlpha: s > 16777216 && n.endsWith(".png") ? 0 : 1,
			antialias: o(e, "smoothing", !1),
			preserveDrawingBuffer: !0,
			backgroundColor: s & 0xffffff,
			autoDensity: !0
		}), l = e.page === "back" ? "back" : "fore", { layer: u } = e;
		return d.beginProc(a), Promise.allSettled(this.#z(u).map((e) => new Promise((t) => this.#w[e][l].snapshot(c, t)))).then(async () => {
			let e = T.create({
				width: c.width,
				height: c.height
			});
			try {
				let t = S(s & 0xffffff), r = s > 16777216 && n.endsWith(".png") ? 0 : 1;
				e.baseTexture.clearColor = [
					t[0] * r,
					t[1] * r,
					t[2] * r,
					r
				], this.#b(c, e, l, u), await this.sys.savePic(n, c.plugins.extract.base64(e));
			} catch (e) {
				F.myTrace(`[snapshot]保存に失敗しました ${String(e)}`);
			} finally {
				e.destroy();
				for (let e of this.#z(u)) this.#w[e][l].snapshot_end();
				c.destroy(!0), d.endProc(a);
			}
		}), !0;
	}
	#b(e, t, n, r) {
		let i = this.#z(r), a = [
			this.#t,
			this.#n,
			...this.#a,
			...this.#T.map((e) => this.#w[e][n].ctn)
		].map((e) => [e, e.visible]);
		this.#t.visible = n === "fore", this.#n.visible = n === "back";
		for (let e of this.#a) e.visible = !1;
		if (r) for (let e of this.#T) this.#w[e][n].ctn.visible = i.includes(e);
		try {
			e.render(this.#e, {
				renderTexture: t,
				transform: new E().scale(t.width / s.stageW, t.height / s.stageH)
			});
		} finally {
			for (let [e, t] of a) e.visible = t;
		}
	}
	#x(e) {
		let { fn: t } = e;
		if (!t) throw "fnは必須です";
		if (!t.endsWith(".css")) throw "サポートされない拡張子です";
		let n = o(e, "join", !0), r = d.procID + `loadplugin fn:${t}`;
		return n && d.beginProc(r), (async () => {
			let e = await fetch(t);
			if (!e.ok) throw Error("Network response was not ok.");
			a(await e.text()), n && d.endProc(r);
		})().catch((e) => {
			this.main.errScript(`[loadplugin] 読み込みに失敗しました fn:${t} ${String(e)}`, !1), n && d.endProc(r);
		}), n;
	}
	#S(e) {
		let { layer: t, class: n } = e;
		if (!t) throw "layerは必須です";
		if (t.includes(",")) throw "layer名に「,」は使えません";
		if (t in this.#w) throw `layer【${t}】はすでにあります`;
		if (!n) throw "clsは必須です";
		let r = { isWait: !1 };
		return this.#w[t] = new I(t, n, this.#t, this.#n, e, this.sys, this.val, r), this.#C(t, n), n === "txt" && this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", !0), this.scrItr.recodeDesign(e), this.#A(), r.isWait;
	}
	#C(e, t) {
		switch (this.#T.push(e), t) {
			case "txt":
				this.#E || (this.#te = () => {}, this.#Y = (e) => this.#X(e), this.#Z = (e) => this.#Q(e), this.hTag.current({ layer: e }), this.goTxt = () => {
					this.#p.isSkipping ? _.msecChWait = 0 : this.setNormalChWait();
					for (let e of this.#T) {
						let t = this.#w[e].fore;
						t instanceof _ && this.#h("gotxt｜", t, !1);
					}
				});
				break;
			case "grp":
				if (this.#D) break;
				this.#D = e;
		}
	}
	#w = {};
	#T = [];
	#E = "";
	#D = "";
	#O(e) {
		let t = this.#ne(e), n = this.#w[t], r = n.back.ctn, a = n.fore.ctn;
		if (o(e, "float", !1)) this.#n.setChildIndex(r, this.#n.children.length - 1), this.#t.setChildIndex(a, this.#t.children.length - 1), this.#k();
		else if (e.index) i(e, "index", 0) && (this.#n.setChildIndex(r, e.index), this.#t.setChildIndex(a, e.index), this.#k());
		else if (e.dive) {
			let { dive: n } = e, i;
			if (t === n) throw "[lay] 属性 layerとdiveが同じ【" + n + "】です";
			let o = this.#w[n];
			if (!o) throw "[lay] 属性 dive【" + n + "】が不正です。レイヤーがありません";
			let s = o.back, c = o.fore, l = this.#n.getChildIndex(s.ctn), u = this.#t.getChildIndex(c.ctn);
			i = l < u ? l : u, i > this.#n.getChildIndex(r) && --i, this.#t.setChildIndex(a, i), this.#n.setChildIndex(r, i), this.#k();
		}
		return e[":id_tag"] = n.fore.name.slice(0, -7), this.scrItr.recodeDesign(e), n.lay(e);
	}
	#k() {
		this.#T = this.#V(), this.#A();
	}
	#A() {
		for (let { fore: e, back: t } of Object.values(this.#w)) {
			let n = this.#t.getChildIndex(e.ctn);
			e.setDomZ(n), t.setDomZ(n);
		}
	}
	#j(e, t) {
		return this.#B(e, (n) => {
			let r = this.#w[this.#ne({ layer: n })];
			e.page === "both" ? (t(r.fore), t(r.back)) : t(r.getPage(e));
		});
	}
	#M(e) {
		let t = this.#j(e, (t) => t.clearLay(e));
		return u.stopTsyByLayer(t), !1;
	}
	static #N = "\nprecision mediump float;\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform sampler2D rule;\nuniform float vague;\nuniform float tick;\n\nuniform vec4 inputPixel;\nuniform highp vec4 outputFrame;\nvec2 getUV(vec2 coord) {\n	return coord * inputPixel.xy / outputFrame.zw;\n}\n\nvoid main() {\n	vec4 fg = texture2D(uSampler, vTextureCoord);\n	vec4 ru = texture2D(rule, getUV(vTextureCoord));\n\n	float v = ru.r - tick;\n	gl_FragColor = abs(v) < vague\n		? vec4(fg.rgb, 1) *fg.a *(0.5 +v /vague *0.5)\n		: 0.0 <= v ? fg : vec4(0);\n}";
	#P = T.create({
		width: s.stageW,
		height: s.stageH
	});
	#F = new j(this.#P);
	#I = T.create({
		width: s.stageW,
		height: s.stageH
	});
	#L = new j(this.#I);
	#R(e) {
		let { layer: t } = e, r = /* @__PURE__ */ new Set(), a = this.#z(t).map((e) => (r.add(e), this.#w[e].fore)), o = () => {
			[this.#t, this.#n] = [this.#n, this.#t];
			let e = [];
			for (let [t, n] of Object.entries(this.#w)) {
				if (r.has(t)) {
					n.transPage(e);
					continue;
				}
				let { fore: { ctn: i }, back: { ctn: a } } = n, o = this.#t.getChildIndex(a);
				this.#t.removeChild(a), this.#n.removeChild(i), this.#t.addChildAt(i, o), this.#n.addChildAt(a, o);
			}
			Promise.allSettled(e).then(() => {
				this.#t.visible = !0, this.#n.visible = !1, this.#F.visible = !1, this.#L.visible = !1;
				for (let e of Object.values(this.#w)) e.fore.transUnbake(), e.back.transUnbake();
				this.#A(), d.notifyEndProc(l);
			});
		};
		if (this.#L.filters = [], this.#L.alpha = 1, i(e, "time", 0) === 0 || this.#p.isSkipping) return o(), !1;
		for (let e of Object.values(this.#w)) e.fore.transBake(), e.back.transBake();
		let s = [], c = this.#T.map((e) => {
			let { fore: t, back: n } = this.#w[e], i = r.has(e) ? n : t;
			return i.ctn.visible && s.push(i.ctn), i;
		}), { ticker: p, renderer: m } = this.appPixi;
		m.render(this.#n, { renderTexture: this.#P });
		let h = f.renderGate(() => {
			for (let e of s) m.render(e, {
				renderTexture: this.#P,
				clear: !1
			});
		}, c.some((e) => e.containMovement)), _ = () => m.render(this.#t, { renderTexture: this.#I });
		_();
		let v = f.renderGate(() => {
			this.#t.visible = !0, _(), this.#t.visible = !1;
		}, a.some((e) => e.containMovement)), y = () => {
			h(), this.#F.visible = !0, v(), this.#L.visible = !0;
		}, { glsl: b, rule: x } = e, S = () => {
			p.remove(y), o();
		};
		if (!b && !x) return u.tween(l, e, this.#L, { alpha: 0 }, () => {}, S, () => {}), p.add(y), !1;
		let C = {
			rule: A.EMPTY,
			vague: i(e, "vague", .04),
			tick: 0
		};
		this.#L.filters = [new w(void 0, b ?? n.#N, C)];
		let T = u.tween(l, e, C, { tick: 1 }, () => {}, S, () => {}, !x);
		return x ? new g(x, void 0, (e) => {
			C.rule = e.texture, e.destroy(), T.isFinished || (p.add(y), T.start());
		}, (e) => {
			e && this.main.resume();
		}).ret : (p.add(y), !1);
	}
	#z(e = "") {
		return e ? e.split(",") : this.#T;
	}
	#B(e, t) {
		let n = this.#z(e.layer);
		for (let e of n) {
			let n = this.#w[e];
			if (!n) throw `存在しないlayer【${e}】です`;
			t(e, n);
		}
		return n;
	}
	#V(e = "") {
		return this.#z(e).sort((e, t) => {
			let n = this.#t.getChildIndex(this.#w[e].fore.ctn), r = this.#t.getChildIndex(this.#w[t].fore.ctn);
			return n < r ? -1 : +(n > r);
		});
	}
	setAllStyle2TxtLay(e) {
		for (let t of this.#T) {
			let n = this.#w[t].fore;
			n instanceof _ && n.lay({ style: e });
		}
	}
	#H(t) {
		if (i(t, "time", NaN) === 0) return !1;
		let n = this.#z(t.layer).map((e) => this.#w[e].fore.ctn), { renderer: r, ticker: a } = this.appPixi;
		this.#I.resize(s.stageW, s.stageH);
		let o = () => {
			this.#t.visible = !0;
			for (let e of n) r.render(e, {
				renderTexture: this.#I,
				clear: !1
			});
			this.#t.visible = !1;
		};
		this.#L.visible = !0, this.#L.alpha = 1;
		let c = e(i(t, "hmax", 10)), f = e(i(t, "vmax", 10)), p = c === 0 ? () => {} : () => {
			this.#L.x = Math.round(Math.random() * c * 2) - c;
		}, m = f === 0 ? () => {} : () => {
			this.#L.y = Math.round(Math.random() * f * 2) - f;
		};
		return this.#L.filters = [], u.tween(l, t, this.#L, {
			x: 0,
			y: 0
		}, () => {
			p(), m();
		}, () => {
			a.remove(o), this.#t.visible = !0, this.#L.visible = !1, this.#L.x = 0, this.#L.y = 0, d.notifyEndProc(l);
		}, () => {}), a.add(o), !1;
	}
	#U(e) {
		let { layer: t, render: n, name: r } = e;
		if (!t) throw "layerは必須です";
		let i = this.#ne(e), a = this.#w[i], s = a.fore, c = this.#p.isSkipping, l = n && !c ? () => s.renderEnd() : () => {}, d = u.cnvTweenArg(e, s), p = o(e, "arrive", !1), m = o(e, "backlay", !1), h = a.back.ctn;
		return u.tween(r ?? t, e, s, d, () => {}, l, () => {
			if (p && Object.assign(s, d), m) for (let e of u.aLayerPrpNm) h[e] = s[e];
		}, !0, i, l), n && s.renderStart(c), "filter" in e && (s.ctn.filters = [f.bldFilters(e)], s.aFltHArg = [e]), !1;
	}
	#W(e) {
		return this.#j(e, (t) => {
			let n = t.ctn;
			n.filters ??= [], n.filters = [...n.filters, f.bldFilters(e)], t.aFltHArg.push(e);
		}), !1;
	}
	#G(e) {
		return this.#j(e, (e) => {
			e.ctn.filters = null, e.aFltHArg = [];
		}), !1;
	}
	#K(e) {
		return this.#j(e, (t) => this.#q(t, e)), !1;
	}
	#q(t, n) {
		let r = t.ctn;
		if (!r.filters) throw "フィルターがありません";
		let a = e(i(n, "index", 0)), s = r.filters.length;
		if (s <= a) throw `フィルターの個数（${String(s)}）を越えています`;
		t.aFltHArg[a].enabled = r.filters[a].enabled = o(n, "enabled", !0);
	}
	#J(e) {
		let { text: t } = e;
		if (!t) throw "textは必須です";
		let n = this.#Y(e);
		delete e.text, this.setNormalChWait(), this.#p.isSkipping ? e.wait = 0 : "wait" in e && i(e, "wait", NaN), this.#h("add｜" + B(e), n);
		let r = o(e, "record", !0), a = this.val.doRecLog();
		return r || this.val.setVal_Nochk("save", "sn.doRecLog", r), n.tagCh(t.replaceAll("[r]", "\n")), this.val.setVal_Nochk("save", "sn.doRecLog", a), this.#h("add_close｜", n), !1;
	}
	#Y = (e) => {
		throw this.#te(), 0;
	};
	#X(e) {
		let t = this.#ne(e, this.#E), n = this.#w[t].getPage(e);
		if (!(n instanceof _)) throw t + "はTxtLayerではありません";
		return n;
	}
	setNormalChWait() {
		_.msecChWait = this.scrItr.normalWait;
	}
	#Z = (e) => {
		throw this.#te(), 0;
	};
	#Q(e) {
		let { layer: t } = e;
		if (!t) throw "[current] layerは必須です";
		let n = this.#w[t];
		if (!n || !(n.getPage(e) instanceof _)) throw `${t}はTxtLayerではありません`;
		return this.#o.pagebreak(), this.#$(t, n), !1;
	}
	#$(e, t) {
		this.#ee = t, this.#E = e, this.val.setVal_Nochk("save", "const.sn.mesLayer", e);
		for (let t of this.#T) {
			let { fore: n, back: r } = this.#w[t];
			n instanceof _ && (n.isCur = t === e, r instanceof _ && (r.isCur = n.isCur));
		}
	}
	get currentTxtlayForeNeedErr() {
		return this.#te(), this.currentTxtlayFore;
	}
	get currentTxtlayFore() {
		if (!this.#ee) return null;
		let { fore: e } = this.#ee;
		return e instanceof _ ? e : null;
	}
	#ee = void 0;
	#te = () => {
		throw "文字レイヤーがありません。文字表示や操作する前に、[add_lay layer=（レイヤ名） class=txt]で文字レイヤを追加して下さい";
	};
	#ne(e, t = "") {
		let n = e.layer ?? t;
		if (n.includes(",")) throw "layer名に「,」は使えません";
		if (!(n in this.#w)) throw "属性 layer【" + n + "】が不正です。レイヤーがありません";
		return e.layer = n, n;
	}
	recPagebreak() {
		this.#o.pagebreak();
	}
	#re(e) {
		let t = this.#Y(e);
		return e.layer === this.#E && e.page === "fore" && this.#o.pagebreak(), t.clearText(), !1;
	}
	#ie(e) {
		return this.#h("endlink｜", this.#Y(e)), !1;
	}
	#ae(e) {
		return o(e, "rec_page_break", !0) && this.#o.pagebreak(), this.#ee && (this.#ee.fore.clearLay(e), this.#ee.back.clearLay(e), u.stopTsyByLayer([this.#ee.fore.layname])), !1;
	}
	#oe(e) {
		if (!e.pic) throw "[graph] picは必須です";
		return this.#h("grp｜" + B(e), this.#Y(e)), !1;
	}
	#se(e) {
		if (!e.fn && !e.label && !e.url) throw "fn,label,url いずれかは必須です";
		return e.fn ??= this.scrItr.scriptFn, e.style ??= "background-color: rgba(255,0,0,0.5);", e.style_hover ??= "background-color: rgba(255,0,0,0.9);", e.style_clicked ??= e.style, this.#h("link｜" + B(e), this.#Y(e)), !1;
	}
	#ce(e) {
		return this.#J({
			...e,
			text: "\n"
		});
	}
	#le(e) {
		let { t, r: n } = e;
		if (!t) throw "[ruby2] tは必須です";
		if (!n) throw "[ruby2] rは必須です";
		return e.text = "｜" + encodeURIComponent(t) + "《" + encodeURIComponent(n) + "》", delete e.t, delete e.r, this.#J(e);
	}
	#ue(e) {
		return this.#h("span｜" + B(e), this.#Y(e)), !1;
	}
	#de(e) {
		if (!e.t) throw "[tcy] tは必須です";
		return this.#h("tcy｜" + B(e), this.#Y(e)), !1;
	}
	#fe({ layer: e }) {
		console.group("🥟 [dump_lay]");
		for (let t of this.#z(e)) {
			let { fore: e, back: n } = this.#w[t];
			try {
				console.info(`%c${e.name.slice(0, -7)} %o`, `color:#${s.isDarkMode ? "49F" : "05A"};`, JSON.parse(`{"back":{${n.dump()}}, "fore":{${e.dump()}}}`));
			} catch (t) {
				console.error("dump_lay err:%o", t), console.error(`   back:${n.dump()}`), console.error(`   fore:${e.dump()}`);
			}
		}
		return console.groupEnd(), !1;
	}
	#pe(e) {
		let t = this.#ne(e, this.#E), n = o(e, "enabled", !0);
		return this.#Y(e).enabled = n, this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", n), !1;
	}
	#me(e) {
		return I.argChk_page(e, "back"), e.fn ??= this.scrItr.scriptFn, this.#Y(e).addButton(e), this.scrItr.recodeDesign(e), !1;
	}
	record() {
		let e = {};
		for (let t of this.#T) {
			let n = this.#w[t];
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
			let e = this.#w[r];
			e || (e = this.#w[r] = new I(r, s, this.#t, this.#n, {}, this.sys, this.val, { isWait: !1 }), this.#C(r, s)), e.fore.playback(i, t), e.back.playback(o, t);
		}
		let r = this.#t.children.length;
		t.push(new Promise((e) => {
			for (let { ln: e, idx: t } of n.sort(({ idx: e }, { idx: t }) => e === t ? 0 : e < t ? -1 : 1)) {
				let n = this.#w[e];
				if (!n) continue;
				let i = r > t ? t : r - 1, { fore: a, back: o } = n;
				this.#t.setChildIndex(a.ctn, i), this.#n.setChildIndex(o.ctn, i);
			}
			this.#k(), e();
		}));
		let i = String(this.val.getVal("save:const.sn.mesLayer")), a = this.#w[i];
		return a?.fore instanceof _ && this.#$(i, a), t;
	}
};
export { V as LayerMng };

//# sourceMappingURL=LayerMng.js.map