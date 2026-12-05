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
import { c as S, d as C, f as w, l as T, m as E, o as D, p as O, s as k, u as A } from "./pixi.js";
import { Button as j } from "./Button.js";
import { t as M } from "./EventListenerCtn.js";
import { t as N } from "./DebugMng.js";
// src/sn/Pages.ts
var P = class e {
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
}, F = 1e3, I = class e {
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
		e.#n.cvs.insertAdjacentHTML("beforebegin", `<iframe id="${r}" style="opacity: ${String(a)}; ${p} position: absolute; left:${String(e.#t.ofsLeft4elm + m.x * e.#t.cvsScale)}px; top: ${String(e.#t.ofsTop4elm + m.y * e.#t.cvsScale)}px; z-index: ${String(F)}; border: 0px; overflow: hidden; display: ${f ? "inline" : "none"}; transform: scale(${String(s)}, ${String(c)}) rotate(${String(l)}deg);" width="${String(m.width * e.#t.cvsScale)}" height="${String(m.height * e.#t.cvsScale)}"></iframe>`), this.#o.push(e.#n.cvs.previousElementSibling);
		let h = d.procID + `add_frame id:${r}`;
		d.beginProc(h);
		let g = e.#e.searchPath(i, x.HTML), _ = new S().add({
			name: i,
			url: g,
			xhrType: T.XHR_RESPONSE_TYPE.TEXT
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
		let [o = "", s = ""] = t.split("?"), c = e.#e.searchPath(o, x.SP_GSM), l = new S().add({
			name: t,
			url: c,
			xhrType: T.XHR_RESPONSE_TYPE.BUFFER
		});
		e.#t.use4ViteElectron(t, c, l, e.#n) || e.#t.arg.crypto && c.endsWith(".bin") && l.use((t, n) => {
			t.extension === "bin" ? e.#t.decAB(t.data).then((e) => {
				t.data = e, e instanceof HTMLImageElement && (t.type = T.TYPE.IMAGE), n();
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
	#v = F;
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
}, L = class {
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
function R(e) {
	return encodeURIComponent(JSON.stringify(e));
}
var z = class n {
	cfg;
	hTag;
	appPixi;
	val;
	main;
	scrItr;
	sys;
	#e;
	#t = new E();
	#n = new E();
	#r;
	#i;
	#a;
	#o = new M();
	constructor(e, t, n, i, a, o, c, l, d) {
		this.cfg = e, this.hTag = t, this.appPixi = n, this.val = i, this.main = a, this.scrItr = o, this.sys = c;
		let f = () => {
			if (c.cvsResize(), this.cvsResizeDesign(), this.#l) for (let e of this.#C) this.#S[e].fore.cvsResizeChildren();
			else for (let e of this.#C) this.#S[e].fore.cvsResize();
			this.#r.cvsResize(), this.#f.cvsResize();
		};
		if (s.isMobile) this.#o.add(globalThis, "orientationchange", f, { passive: !0 });
		else {
			let e;
			this.#o.add(globalThis, "resize", () => {
				e ||= setTimeout(() => {
					e = void 0, f();
				}, 1e3 / 60 * 10);
			}, { passive: !0 });
		}
		c.cvsResize(), this.#a = new L(this.cfg.oCfg, t, i), _.init(e, t, i, this.#a, (e) => this.#S[e.layname].fore === e, n), p.init(a, e, n, c, l, i), h.setup(n, c, (e) => this.#S[e.layname]?.fore === e), I.init(e, c, a), this.#r = new I(t, n, i), t.loadplugin = (e) => this.#y(e), t.snapshot = (e) => this.#h(e), this.#g = this.sys.isApp ? (e, t, n, r, i) => this.#_(e, t, n, r, i) : (e, t, n, r, i) => this.#v(e, t, n, r, i), t.add_lay = (e) => this.#b(e), t.clear_lay = (e) => this.#A(e), t.finish_trans = () => !1, t.lay = (e) => this.#E(e), t.trans = (e) => this.#I(e), t.wt = (e) => u.wt(e), t.quake = (e) => this.#B(e), t.stop_quake = t.finish_trans, t.wq = t.wt, t.pause_tsy = (e) => u.pause_tsy(e), t.resume_tsy = (e) => u.resume_tsy(e), t.stop_tsy = (e) => u.stop_tsy(e), t.tsy = (e) => this.#V(e), t.wait_tsy = (e) => u.wait_tsy(e), t.add_filter = (e) => this.#H(e), t.clear_filter = (e) => this.#U(e), t.enable_filter = (e) => this.#W(e), t.ch = (e) => this.#K(e), t.clear_text = (e) => this.#te(e), t.current = (e) => this.#Y(e), t.endlink = (e) => this.#ne(e), t.er = (e) => this.#re(e), t.graph = (e) => this.#ie(e), t.link = (e) => this.#ae(e), t.r = (e) => this.#oe(e), t.ruby2 = (e) => this.#se(e), t.span = (e) => this.#ce(e), t.tcy = (e) => this.#le(e), t.add_face = (e) => g.add_face(e), t.wv = (e) => g.wv(e), t.dump_lay = (e) => this.#ue(e), t.enable_event = (e) => this.#de(e), t.button = (e) => this.#fe(e), e.existsBreakline && (this.breakLine = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakline", this.#m("grp｜" + R(e));
		}), e.existsBreakpage && (this.breakPage = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakpage", this.#m("grp｜" + R(e));
		}), this.#i = r(String(e.oCfg.init.bg_color));
		let v = new k();
		v.beginFill(this.#i).lineStyle(0, this.#i).drawRect(0, 0, s.stageW, s.stageH).endFill(), this.#t.addChild(v.clone()), this.#n.addChild(v), this.#n.visible = !1, this.#t.name = "page:A", this.#n.name = "page:B", this.#e = n.stage, this.#e.addChild(this.#n), this.#e.addChild(this.#t), this.#e.addChild(this.#N), this.#e.addChild(this.#F), this.#e.name = "stage";
		let y = (e, t) => {
			this.#p(Number(t));
		};
		y("", i.getVal("sys:TextLayer.Back.Alpha", 1)), i.defValTrg("sys:TextLayer.Back.Alpha", y);
		let b = (e, t) => {
			j.fontFamily = t;
		};
		b("", i.getVal("tmp:sn.button.fontFamily", j.fontFamily)), i.defValTrg("tmp:sn.button.fontFamily", b), i.defTmp("const.sn.last_page_text", () => this.currentTxtlayFore?.pageText ?? ""), i.defTmp("const.sn.last_page_plain_text", () => this.currentTxtlayFore?.pagePlainText ?? ""), s.isDbg && (m.init(n, c, o, d, e, this.#S), this.cvsResizeDesign = () => m.cvsResizeDesign(), c.addHook((e, t) => {
			this.#s[e]?.(e, t) && delete this.#s[e];
		}));
	}
	cvsResizeDesign() {}
	#s = {
		attach: (e) => (m.leaveMode(), !1),
		continue: (e) => (m.leaveMode(), !1),
		disconnect: (e) => (m.leaveMode(), !1),
		_enterDesign: (e) => {
			m.enterMode();
			for (let e of this.#C) {
				let t = this.#S[e].fore;
				t.makeDesignCastChildren((e) => e.make()), t.makeDesignCast((e) => e.make());
			}
			return this.#u(this.#w), !1;
		},
		_replaceToken: (e, t) => (m.replaceToken(t), !1),
		_selectNode: (e, t) => (this.#u(t.node), !1)
	};
	#c = "";
	#l = "";
	#u(e) {
		[this.#c = "", this.#l = ""] = e.split("/");
		let t = this.#S[this.#c];
		t && (m.allHide(), this.#l ? t.fore.showDesignCastChildren() : t.fore.showDesignCast());
	}
	getFrmDisabled = (e) => this.#r.getFrmDisabled(e);
	#d = void 0;
	cover(e, t = 0) {
		this.#d &&= (this.#e.removeChild(this.#d), this.#d.destroy(), void 0), e && this.#e.addChild((this.#d = new k()).beginFill(t).lineStyle(0, t).drawRect(0, 0, s.stageW, s.stageH).endFill());
	}
	#f;
	setEvtMng(e) {
		this.#f = e, this.#r.setEvtMng(e), g.setEvtMng(e), u.init(e);
	}
	destroy() {
		for (let e of Object.values(this.#S)) e.destroy();
		this.#o.clear(), p.destroy(), y.destroy(), v.destroy(), _.destroy(), this.#r.destroy(), u.destroy(), _.msecChWait = 10;
	}
	#p(e) {
		for (let t of this.#C) {
			let { fore: n, back: r } = this.#S[t];
			n instanceof _ && (n.chgBackAlpha(e), r.chgBackAlpha(e));
		}
	}
	#m = (e, t = this.currentTxtlayForeNeedErr, n = !0) => t.tagCh("｜&emsp;《" + e + "》");
	goTxt = () => {};
	get needGoTxt() {
		return this.currentTxtlayFore?.needGoTxt ?? !1;
	}
	breakLine = (e) => {};
	breakPage = (e) => {};
	clearBreak() {
		this.currentTxtlayFore && (this.clearBreak = () => this.#m("del｜break"), this.clearBreak());
	}
	clickTxtLay() {
		return this.currentTxtlayFore ? this.#C.map((e) => this.#S[e].fore).some((e) => e instanceof _ && e.click()) : !1;
	}
	#h(e) {
		let t = c("-", "_", "", "_"), n = e.fn ? e.fn.startsWith("userdata:/") ? e.fn : `${b + e.fn + t}.png` : `${b}snapshot${t}.png`, r = this.cfg.searchPath(n), a = i(e, "width", s.stageW), o = i(e, "height", s.stageH);
		return this.#g(e, r, a, o, `snapshot dt:${t}`);
	}
	#g = () => !1;
	#_({ layer: e }, t, n, r, i) {
		if (this.#r.hideAllFrame(), d.beginProc(i), !e) return this.sys.capturePage(t, n, r, () => {
			this.#r.restoreAllFrame(), d.endProc(i);
		}), !0;
		let a = this.#C.map((e) => {
			let { ctn: t } = this.#S[e].fore, n = [t, t.visible];
			return t.visible = !1, n;
		});
		for (let t of this.#L(e)) this.#S[t].fore.ctn.visible = !0;
		return this.sys.capturePage(t, n, r, () => {
			for (let [e, t] of a) e.visible = t;
			this.#r.restoreAllFrame(), d.endProc(i);
		}), !0;
	}
	#v(e, n, r, i, a) {
		d.beginProc(a);
		let s = t(e, "b_color", this.#i), c = O({
			width: r,
			height: i,
			backgroundAlpha: s > 16777216 && n.endsWith(".png") ? 0 : 1,
			antialias: o(e, "smoothing", !1),
			preserveDrawingBuffer: !0,
			backgroundColor: s & 0xffffff,
			autoDensity: !0
		}), l = e.page === "back" ? "back" : "fore", { layer: u } = e;
		return Promise.allSettled(this.#L(u).map((e) => new Promise((t) => this.#S[e][l].snapshot(c, t)))).then(async () => {
			let e = C.create({
				width: c.width,
				height: c.height
			});
			try {
				c.render(this.#e, { renderTexture: e }), await this.sys.savePic(n, c.plugins.extract.base64(e));
			} catch (e) {
				N.myTrace(`[snapshot]保存に失敗しました ${String(e)}`);
			} finally {
				e.destroy();
				for (let e of this.#L(u)) this.#S[e][l].snapshot_end();
				c.destroy(!0), d.endProc(a);
			}
		}), !0;
	}
	#y(e) {
		let { fn: t } = e;
		if (!t) throw "fnは必須です";
		if (!t.endsWith(".css")) throw "サポートされない拡張子です";
		let n = o(e, "join", !0), r = d.procID + `loadplugin fn:${t}`;
		return n && d.beginProc(r), (async () => {
			let e = await fetch(t);
			if (!e.ok) throw Error("Network response was not ok.");
			a(await e.text()), n && d.endProc(r);
		})().catch((e) => this.main.errScript(`[loadplugin] 読み込みに失敗しました fn:${t} ${String(e)}`, !1)), n;
	}
	#b(e) {
		let { layer: t, class: n } = e;
		if (!t) throw "layerは必須です";
		if (t.includes(",")) throw "layer名に「,」は使えません";
		if (t in this.#S) throw `layer【${t}】はすでにあります`;
		if (!n) throw "clsは必須です";
		let r = { isWait: !1 };
		return this.#S[t] = new P(t, n, this.#t, this.#n, e, this.sys, this.val, r), this.#x(t, n), n === "txt" && this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", !0), this.scrItr.recodeDesign(e), this.#O(), r.isWait;
	}
	#x(e, t) {
		switch (this.#C.push(e), t) {
			case "txt":
				this.#w || (this.#$ = () => {}, this.#q = (e) => this.#J(e), this.#Y = (e) => this.#X(e), this.hTag.current({ layer: e }), this.goTxt = () => {
					this.#f.isSkipping ? _.msecChWait = 0 : this.setNormalChWait();
					for (let e of this.#C) {
						let t = this.#S[e].fore;
						t instanceof _ && this.#m("gotxt｜", t, !1);
					}
				});
				break;
			case "grp":
				if (this.#T) break;
				this.#T = e;
		}
	}
	#S = {};
	#C = [];
	#w = "";
	#T = "";
	#E(e) {
		let t = this.#ee(e), n = this.#S[t], r = n.back.ctn, a = n.fore.ctn;
		if (o(e, "float", !1)) this.#n.setChildIndex(r, this.#n.children.length - 1), this.#t.setChildIndex(a, this.#t.children.length - 1), this.#D();
		else if (e.index) i(e, "index", 0) && (this.#n.setChildIndex(r, e.index), this.#t.setChildIndex(a, e.index), this.#D());
		else if (e.dive) {
			let { dive: n } = e, i = 0;
			if (t === n) throw "[lay] 属性 layerとdiveが同じ【" + n + "】です";
			let o = this.#S[n];
			if (!o) throw "[lay] 属性 dive【" + n + "】が不正です。レイヤーがありません";
			let s = o.back, c = o.fore, l = this.#n.getChildIndex(s.ctn), u = this.#t.getChildIndex(c.ctn);
			i = l < u ? l : u, i > this.#n.getChildIndex(r) && --i, this.#t.setChildIndex(a, i), this.#n.setChildIndex(r, i), this.#D();
		}
		return e[":id_tag"] = n.fore.name.slice(0, -7), this.scrItr.recodeDesign(e), n.lay(e);
	}
	#D() {
		this.#C = this.#z(), this.#O();
	}
	#O() {
		for (let { fore: e, back: t } of Object.values(this.#S)) {
			let n = this.#t.getChildIndex(e.ctn);
			e.setDomZ(n), t.setDomZ(n);
		}
	}
	#k(e, t) {
		return this.#R(e, (n) => {
			let r = this.#S[this.#ee({ layer: n })];
			e.page === "both" ? (t(r.fore), t(r.back)) : t(r.getPage(e));
		});
	}
	#A(e) {
		let t = this.#k(e, (t) => t.clearLay(e));
		return u.stopTsyByLayer(t), !1;
	}
	static #j = "\nprecision mediump float;\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform sampler2D rule;\nuniform float vague;\nuniform float tick;\n\nuniform vec4 inputPixel;\nuniform highp vec4 outputFrame;\nvec2 getUV(vec2 coord) {\n	return coord * inputPixel.xy / outputFrame.zw;\n}\n\nvoid main() {\n	vec4 fg = texture2D(uSampler, vTextureCoord);\n	vec4 ru = texture2D(rule, getUV(vTextureCoord));\n\n	float v = ru.r - tick;\n	gl_FragColor = abs(v) < vague\n		? vec4(fg.rgb, 1) *fg.a *(0.5 +v /vague *0.5)\n		: 0.0 <= v ? fg : vec4(0);\n}";
	#M = C.create({
		width: s.stageW,
		height: s.stageH
	});
	#N = new D(this.#M);
	#P = C.create({
		width: s.stageW,
		height: s.stageH
	});
	#F = new D(this.#P);
	#I(e) {
		let { layer: t } = e, r = /* @__PURE__ */ new Set(), a = this.#L(t).map((e) => (r.add(e), this.#S[e].fore)), o = () => {
			[this.#t, this.#n] = [this.#n, this.#t];
			let e = [];
			for (let [t, n] of Object.entries(this.#S)) {
				if (r.has(t)) {
					n.transPage(e);
					continue;
				}
				let { fore: { ctn: i }, back: { ctn: a } } = n, o = this.#t.getChildIndex(a);
				this.#t.removeChild(a), this.#n.removeChild(i), this.#t.addChildAt(i, o), this.#n.addChildAt(a, o);
			}
			Promise.allSettled(e).then(() => {
				this.#t.visible = !0, this.#n.visible = !1, this.#N.visible = !1, this.#F.visible = !1;
				for (let e of Object.values(this.#S)) e.fore.transUnbake(), e.back.transUnbake();
				this.#O(), d.notifyEndProc(l);
			});
		};
		if (this.#F.filters = [], this.#F.alpha = 1, i(e, "time", 0) === 0 || this.#f.isSkipping) return o(), !1;
		for (let e of Object.values(this.#S)) e.fore.transBake(), e.back.transBake();
		let s = [], c = this.#C.map((e) => {
			let { fore: t, back: n } = this.#S[e], i = r.has(e) ? n : t;
			return i.ctn.visible && s.push(i.ctn), i;
		}), { ticker: p, renderer: m } = this.appPixi;
		m.render(this.#n, { renderTexture: this.#M });
		let h = f.renderGate(() => {
			for (let e of s) m.render(e, {
				renderTexture: this.#M,
				clear: !1
			});
		}, c.some((e) => e.containMovement)), _ = () => m.render(this.#t, { renderTexture: this.#P });
		_();
		let v = f.renderGate(() => {
			this.#t.visible = !0, _(), this.#t.visible = !1;
		}, a.some((e) => e.containMovement)), y = () => {
			h(), this.#N.visible = !0, v(), this.#F.visible = !0;
		}, { glsl: b, rule: x } = e, S = () => {
			p.remove(y), o();
		};
		if (!b && !x) return u.tween(l, e, this.#F, { alpha: 0 }, () => {}, S, () => {}), p.add(y), !1;
		let C = {
			rule: w.EMPTY,
			vague: i(e, "vague", .04),
			tick: 0
		};
		this.#F.filters = [new A(void 0, b ?? n.#j, C)];
		let T = u.tween(l, e, C, { tick: 1 }, () => {}, S, () => {}, !x);
		return x ? new g(x, void 0, (e) => {
			C.rule = e.texture, e.destroy(), T.isFinished || (p.add(y), T.start());
		}, (e) => {
			e && this.main.resume();
		}).ret : (p.add(y), !1);
	}
	#L(e = "") {
		return e ? e.split(",") : this.#C;
	}
	#R(e, t) {
		let n = this.#L(e.layer);
		for (let e of n) {
			let n = this.#S[e];
			if (!n) throw `存在しないlayer【${e}】です`;
			t(e, n);
		}
		return n;
	}
	#z(e = "") {
		return this.#L(e).sort((e, t) => {
			let n = this.#t.getChildIndex(this.#S[e].fore.ctn), r = this.#t.getChildIndex(this.#S[t].fore.ctn);
			return n < r ? -1 : +(n > r);
		});
	}
	setAllStyle2TxtLay(e) {
		for (let t of this.#C) {
			let n = this.#S[t].fore;
			n instanceof _ && n.lay({ style: e });
		}
	}
	#B(t) {
		if (i(t, "time", NaN) === 0) return !1;
		let n = this.#L(t.layer).map((e) => this.#S[e].fore.ctn), { renderer: r, ticker: a } = this.appPixi;
		this.#P.resize(s.stageW, s.stageH);
		let o = () => {
			this.#t.visible = !0;
			for (let e of n) r.render(e, {
				renderTexture: this.#P,
				clear: !1
			});
			this.#t.visible = !1;
		};
		this.#F.visible = !0, this.#F.alpha = 1;
		let c = e(i(t, "hmax", 10)), f = e(i(t, "vmax", 10)), p = c === 0 ? () => {} : () => {
			this.#F.x = Math.round(Math.random() * c * 2) - c;
		}, m = f === 0 ? () => {} : () => {
			this.#F.y = Math.round(Math.random() * f * 2) - f;
		};
		return this.#F.filters = [], u.tween(l, t, this.#F, {
			x: 0,
			y: 0
		}, () => {
			p(), m();
		}, () => {
			a.remove(o), this.#t.visible = !0, this.#F.visible = !1, this.#F.x = 0, this.#F.y = 0, d.notifyEndProc(l);
		}, () => {}), a.add(o), !1;
	}
	#V(e) {
		let { layer: t, render: n, name: r } = e;
		if (!t) throw "layerは必須です";
		let i = this.#ee(e), a = this.#S[i], s = a.fore, c = this.#f.isSkipping, l = n && !c ? () => s.renderEnd() : () => {}, d = u.cnvTweenArg(e, s), p = o(e, "arrive", !1), m = o(e, "backlay", !1), h = a.back.ctn;
		return u.tween(r ?? t, e, s, d, () => {}, l, () => {
			if (p && Object.assign(s, d), m) for (let e of u.aLayerPrpNm) h[e] = s[e];
		}, !0, i, l), n && s.renderStart(c), "filter" in e && (s.ctn.filters = [f.bldFilters(e)], s.aFltHArg = [e]), !1;
	}
	#H(e) {
		return this.#k(e, (t) => {
			let n = t.ctn;
			n.filters ??= [], n.filters = [...n.filters, f.bldFilters(e)], t.aFltHArg.push(e);
		}), !1;
	}
	#U(e) {
		return this.#k(e, (e) => {
			e.ctn.filters = null, e.aFltHArg = [];
		}), !1;
	}
	#W(e) {
		return this.#k(e, (t) => this.#G(t, e)), !1;
	}
	#G(t, n) {
		let r = t.ctn;
		if (!r.filters) throw "フィルターがありません";
		let a = e(i(n, "index", 0)), s = r.filters.length;
		if (s <= a) throw `フィルターの個数（${String(s)}）を越えています`;
		t.aFltHArg[a].enabled = r.filters[a].enabled = o(n, "enabled", !0);
	}
	#K(e) {
		let { text: t } = e;
		if (!t) throw "textは必須です";
		let n = this.#q(e);
		delete e.text, this.setNormalChWait(), this.#f.isSkipping ? e.wait = 0 : "wait" in e && i(e, "wait", NaN), this.#m("add｜" + R(e), n);
		let r = o(e, "record", !0), a = this.val.doRecLog();
		return r || this.val.setVal_Nochk("save", "sn.doRecLog", r), n.tagCh(t.replaceAll("[r]", "\n")), this.val.setVal_Nochk("save", "sn.doRecLog", a), this.#m("add_close｜", n), !1;
	}
	#q = (e) => {
		throw this.#$(), 0;
	};
	#J(e) {
		let t = this.#ee(e, this.#w), n = this.#S[t].getPage(e);
		if (!(n instanceof _)) throw t + "はTxtLayerではありません";
		return n;
	}
	setNormalChWait() {
		_.msecChWait = this.scrItr.normalWait;
	}
	#Y = (e) => {
		throw this.#$(), 0;
	};
	#X(e) {
		let { layer: t } = e;
		if (!t) throw "[current] layerは必須です";
		let n = this.#S[t];
		if (!n || !(n.getPage(e) instanceof _)) throw `${t}はTxtLayerではありません`;
		return this.#a.pagebreak(), this.#Z(t, n), !1;
	}
	#Z(e, t) {
		this.#Q = t, this.#w = e, this.val.setVal_Nochk("save", "const.sn.mesLayer", e);
		for (let t of this.#C) {
			let { fore: n, back: r } = this.#S[t];
			n instanceof _ && (n.isCur = r.isCur = t === e);
		}
	}
	get currentTxtlayForeNeedErr() {
		return this.#$(), this.currentTxtlayFore;
	}
	get currentTxtlayFore() {
		return this.#Q ? this.#Q.fore : null;
	}
	#Q = void 0;
	#$ = () => {
		throw "文字レイヤーがありません。文字表示や操作する前に、[add_lay layer=（レイヤ名） class=txt]で文字レイヤを追加して下さい";
	};
	#ee(e, t = "") {
		let n = e.layer ?? t;
		if (n.includes(",")) throw "layer名に「,」は使えません";
		if (!(n in this.#S)) throw "属性 layer【" + n + "】が不正です。レイヤーがありません";
		return e.layer = n, n;
	}
	recPagebreak() {
		this.#a.pagebreak();
	}
	#te(e) {
		let t = this.#q(e);
		return e.layer === this.#w && e.page === "fore" && this.#a.pagebreak(), t.clearText(), !1;
	}
	#ne(e) {
		return this.#m("endlink｜", this.#q(e)), !1;
	}
	#re(e) {
		return o(e, "rec_page_break", !0) && this.#a.pagebreak(), this.#Q && (this.#Q.fore.clearLay(e), this.#Q.back.clearLay(e), u.stopTsyByLayer([this.#Q.fore.layname])), !1;
	}
	#ie(e) {
		if (!e.pic) throw "[graph] picは必須です";
		return this.#m("grp｜" + R(e), this.#q(e)), !1;
	}
	#ae(e) {
		if (!e.fn && !e.label && !e.url) throw "fn,label,url いずれかは必須です";
		return e.fn ??= this.scrItr.scriptFn, e.style ??= "background-color: rgba(255,0,0,0.5);", e.style_hover ??= "background-color: rgba(255,0,0,0.9);", e.style_clicked ??= e.style, this.#m("link｜" + R(e), this.#q(e)), !1;
	}
	#oe(e) {
		return this.#K({
			...e,
			text: "\n"
		});
	}
	#se(e) {
		let { t, r: n } = e;
		if (!t) throw "[ruby2] tは必須です";
		if (!n) throw "[ruby2] rは必須です";
		return e.text = "｜" + encodeURIComponent(t) + "《" + encodeURIComponent(n) + "》", delete e.t, delete e.r, this.#K(e);
	}
	#ce(e) {
		return this.#m("span｜" + R(e), this.#q(e)), !1;
	}
	#le(e) {
		if (!e.t) throw "[tcy] tは必須です";
		return this.#m("tcy｜" + R(e), this.#q(e)), !1;
	}
	#ue({ layer: e }) {
		console.group("🥟 [dump_lay]");
		for (let t of this.#L(e)) {
			let { fore: e, back: n } = this.#S[t];
			try {
				console.info(`%c${e.name.slice(0, -7)} %o`, `color:#${s.isDarkMode ? "49F" : "05A"};`, JSON.parse(`{"back":{${n.dump()}}, "fore":{${e.dump()}}}`));
			} catch (t) {
				console.error("dump_lay err:%o", t), console.error(`   back:${n.dump()}`), console.error(`   fore:${e.dump()}`);
			}
		}
		return console.groupEnd(), !1;
	}
	#de(e) {
		let t = this.#ee(e, this.#w), n = o(e, "enabled", !0);
		return this.#q(e).enabled = n, this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", n), !1;
	}
	#fe(e) {
		return P.argChk_page(e, "back"), e.fn ??= this.scrItr.scriptFn, this.#q(e).addButton(e), this.scrItr.recodeDesign(e), !1;
	}
	record() {
		let e = {};
		for (let t of this.#C) {
			let n = this.#S[t];
			e[t] = {
				cls: n.cls,
				fore: n.fore.record(),
				back: n.back.record()
			};
		}
		return e;
	}
	playback(e) {
		this.#a.playback();
		let t = [], n = [];
		for (let [r, { fore: i, fore: { idx: a }, back: o, cls: s }] of Object.entries(e)) {
			n.push({
				ln: r,
				idx: a
			});
			let e = this.#S[r];
			e || (e = this.#S[r] = new P(r, s, this.#t, this.#n, {}, this.sys, this.val, { isWait: !1 }), this.#x(r, s)), e.fore.playback(i, t), e.back.playback(o, t);
		}
		let r = this.#t.children.length;
		t.push(new Promise((e) => {
			for (let { ln: e, idx: t } of n.sort(({ idx: e }, { idx: t }) => e === t ? 0 : e < t ? -1 : 1)) {
				let n = this.#S[e];
				if (!n) continue;
				let i = r > t ? t : r - 1, { fore: a, back: o } = n;
				this.#t.setChildIndex(a.ctn, i), this.#n.setChildIndex(o.ctn, i);
			}
			this.#D(), e();
		}));
		let i = String(this.val.getVal("save:const.sn.mesLayer")), a = this.#S[i];
		return a?.fore instanceof _ && this.#Z(i, a), t;
	}
};
export { z as LayerMng };

//# sourceMappingURL=LayerMng.js.map