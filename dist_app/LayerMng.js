import { c as e, g as t, h as n, l as r, o as i, s as a, t as o, u as s } from "./CmnLib.js";
import { i as c, r as l, t as u } from "./Reading.js";
import { t as d } from "./Layer.js";
import { GrpLayer as f, n as p } from "./GrpLayer.js";
import { t as m } from "./PlgLayer.js";
import { t as h } from "./SpritesMng.js";
import { TxtLayer as g, n as _ } from "./TxtLayer.js";
import { t as v } from "./RubySpliter.js";
import { n as y } from "./Config.js";
import { n as b } from "./ConfigBase.js";
import { c as x, d as S, f as C, l as w, m as T, o as E, p as D, s as O, u as k } from "./pixi.js";
import { Button as A } from "./Button.js";
import { t as j } from "./EventListenerCtn.js";
import { t as M } from "./DebugMng.js";
// src/sn/Pages.ts
var N = class e {
	cls;
	hArg;
	sys;
	val;
	ret;
	#e;
	constructor(e, t, n, r, i, o, s, c) {
		this.cls = t, this.hArg = i, this.sys = o, this.val = s, this.ret = c;
		let l = o.hFactoryCls[t];
		if (!l) throw `属性 class【${t}】が不正です`;
		let u = l(), d = l();
		u.layname = d.layname = e;
		let f = i[":id_tag"] = `layer:${e} cls:${t} page:`;
		u.ctn.name = u.name = f + "A", d.ctn.name = d.name = f + "B", n.addChild(u.ctn), r.addChild(d.ctn), a(i, "visible", !0), c.isWait = u.lay(i) || d.lay(i), this.#e = {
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
}, P = 1e3, F = class e {
	appPixi;
	val;
	static #e;
	static #t;
	static #n;
	static init(t, n, r) {
		e.#e = t, e.#t = n, e.#n = r;
	}
	constructor(e, t, n) {
		this.appPixi = t, this.val = n, e.add_frame = (e) => this.#o(e), e.let_frame = (e) => this.#f(e), e.set_frame = (e) => this.#p(e), e.frame = (e) => this.#h(e), e.tsy_frame = (e) => this.#g(e);
	}
	#r;
	setEvtMng(e) {
		this.#r = e;
	}
	#i = Object.create(null);
	destroy() {
		for (let e of Object.values(this.#i)) e.parentElement.removeChild(e);
		this.#i = Object.create(null);
		for (let t of Object.values(e.#d)) t.startsWith("blob:") && URL.revokeObjectURL(t);
		e.#d = {}, e.#u = {};
	}
	hideAllFrame() {
		for (let [e, { style: t }] of Object.entries(this.#i)) this.#a[e] = t.display !== "none", t.display = "none";
	}
	#a = Object.create(null);
	restoreAllFrame() {
		for (let [e, t] of Object.entries(this.#a)) {
			let n = this.#i[e];
			n && (n.style.display = t ? "inline" : "none");
		}
		this.#a = Object.create(null);
	}
	#o(t) {
		let { id: n, src: r, alpha: i = 1, scale_x: o = 1, scale_y: s = 1, rotate: c = 0 } = t;
		if (!n) throw "idは必須です";
		if (!r) throw "srcは必須です";
		let l = "const.sn.frm." + n;
		if (this.val.getVal(`tmp:${l}`)) throw `frame【${n}】はすでにあります`;
		let d = a(t, "visible", !0), f = t.b_color ? ` background-color: ${t.b_color};` : "", p = this.#c(t);
		e.#n.cvs.insertAdjacentHTML("beforebegin", `<iframe id="${n}" style="opacity: ${String(i)}; ${f} position: absolute; left:${String(e.#t.ofsLeft4elm + p.x * e.#t.cvsScale)}px; top: ${String(e.#t.ofsTop4elm + p.y * e.#t.cvsScale)}px; z-index: ${String(P)}; border: 0px; overflow: hidden; display: ${d ? "inline" : "none"}; transform: scale(${String(o)}, ${String(s)}) rotate(${String(c)}deg);" width="${String(p.width * e.#t.cvsScale)}" height="${String(p.height * e.#t.cvsScale)}"></iframe>`);
		let m = u.procID + `add_frame id:${n}`;
		u.beginProc(m);
		let h = e.#e.searchPath(r, b.HTML), g = new x().add({
			name: r,
			url: h,
			xhrType: w.XHR_RESPONSE_TYPE.TEXT
		});
		return e.#t.arg.crypto && g.use((t, n) => void e.#t.dec(t.extension, t.data).then((e) => {
			t.data = e, n();
		}).catch((r) => {
			e.#n.errScript(`[add_frame]Html ロード失敗です src:${t.name} ${String(r)}`, !1), n();
		})), g.load((t, a) => {
			let f = document.getElementById(n);
			this.#i[n] = f, this.#s[n] = !1;
			let g = h.lastIndexOf("/") + 1, _ = h.slice(0, g), v = _.slice(0, g);
			f.srcdoc = String(a[r]?.data).replace("sn_repRes();", "").replaceAll(/\s(?:src|href)=(["'])(\S+?)\1/g, (e, t, n) => n.startsWith("../") ? v + e.slice(3) : e.replace("./", "").replace(t, t + _)), f.srcdoc.includes("true/*WEBP*/;") && (f.srcdoc = f.srcdoc.replaceAll(/data-src="(.+?\.)(?:jpe?g|png)/g, (e, t) => `data-src="${t}webp`)), f.onload = () => {
				u.endProc(m), this.val.setVal_Nochk("tmp", l, !0), this.val.setVal_Nochk("tmp", l + ".alpha", i), this.val.setVal_Nochk("tmp", l + ".x", p.x), this.val.setVal_Nochk("tmp", l + ".y", p.y), this.val.setVal_Nochk("tmp", l + ".scale_x", o), this.val.setVal_Nochk("tmp", l + ".scale_y", s), this.val.setVal_Nochk("tmp", l + ".rotate", c), this.val.setVal_Nochk("tmp", l + ".width", p.width), this.val.setVal_Nochk("tmp", l + ".height", p.height), this.val.setVal_Nochk("tmp", l + ".visible", d);
				let t = f.contentWindow;
				this.#r.resvFlameEvent(t.document.body), t.sn_repRes?.((t) => e.#l(t.dataset.src ?? "", t));
			};
		}), !0;
	}
	#s = {};
	getFrmDisabled(e) {
		return this.#s[e];
	}
	#c(e) {
		let t = { ...e };
		return new DOMRect(r(t, "x", 0), r(t, "y", 0), r(t, "width", o.stageW), r(t, "height", o.stageH));
	}
	static #l(t, n, r) {
		let i = this.#d[t];
		if (i) {
			n.src = i, r && (n.onload = () => r(n));
			return;
		}
		let a = this.#u[t];
		if (a) {
			a.push(n);
			return;
		}
		this.#u[t] = [n];
		let [o = "", s = ""] = t.split("?"), c = e.#e.searchPath(o, b.SP_GSM), l = new x().add({
			name: t,
			url: c,
			xhrType: w.XHR_RESPONSE_TYPE.BUFFER
		});
		e.#t.use4ViteElectron(t, c, l, e.#n) || e.#t.arg.crypto && c.endsWith(".bin") && l.use((t, n) => {
			t.extension === "bin" ? e.#t.decAB(t.data).then((e) => {
				t.data = e, e instanceof HTMLImageElement && (t.type = w.TYPE.IMAGE), n();
			}).catch((r) => {
				e.#n.errScript(`FrameMng loadPic ロード失敗です fn:${t.name} ${String(r)}`, !1), n();
			}) : n();
		}), l.load((e, t) => {
			for (let [e, { data: { src: n } }] of Object.entries(t)) {
				let t = this.#d[e] = n + (n.startsWith("blob:") || n.startsWith("data:") ? "" : s ? "?" + s : ""), i = this.#u[e];
				if (i) for (let e of i) e.src = t, r && (e.onload = () => r(e));
				delete this.#u[e];
			}
		});
	}
	static #u = {};
	static #d = {};
	cvsResize() {
		for (let [t, n] of Object.entries(this.#i)) {
			let r = "const.sn.frm." + t, i = Number(this.val.getVal(r + ".x")), a = Number(this.val.getVal(r + ".y")), o = Number(this.val.getVal(r + ".width")), s = Number(this.val.getVal(r + ".height"));
			n.style.left = `${String(e.#t.ofsLeft4elm + i * e.#t.cvsScale)}px`, n.style.top = `${String(e.#t.ofsTop4elm + a * e.#t.cvsScale)}px`, n.width = String(o * e.#t.cvsScale), n.height = String(s * e.#t.cvsScale);
		}
	}
	#f(e) {
		let { id: t, var_name: n } = e;
		if (!t) throw "idは必須です";
		let r = document.getElementById(t);
		if (!r) throw `id【${t}】はフレームではありません`;
		let i = "const.sn.frm." + t;
		if (!this.val.getVal(`tmp:${i}`)) throw `frame【${t}】が読み込まれていません`;
		if (!n) throw "var_nameは必須です";
		let o = r.contentWindow;
		if (!Object.hasOwn(o, n)) throw `frame【${t}】に変数/関数【${n}】がありません。変数は var付きにして下さい`;
		let s = o[n];
		return this.val.setVal_Nochk("tmp", i + "." + n, a(e, "function", !1) ? s() : s), !1;
	}
	#p(e) {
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
	#m = P;
	#h(t) {
		let { id: n } = t;
		if (!n) throw "idは必須です";
		let i = document.getElementById(n);
		if (!i) throw `id【${n}】はフレームではありません`;
		let o = "const.sn.frm." + n;
		if (!this.val.getVal("tmp:" + o)) throw `frame【${n}】が読み込まれていません`;
		let s = i.style;
		if (a(t, "float", !1) ? s.zIndex = String(++this.#m) : "index" in t ? s.zIndex = String(r(t, "index", 0)) : t.dive && (s.zIndex = String(-++this.#m)), "alpha" in t) {
			let e = s.opacity = String(t.alpha);
			this.val.setVal_Nochk("tmp", o + ".alpha", e);
		}
		let c = this.#c(t);
		if (("x" in t || "y" in t) && (s.left = `${String(e.#t.ofsLeft4elm + c.x * e.#t.cvsScale)}px`, s.top = `${String(e.#t.ofsTop4elm + c.y * e.#t.cvsScale)}px`, this.val.setVal_Nochk("tmp", o + ".x", c.x), this.val.setVal_Nochk("tmp", o + ".y", c.y)), "scale_x" in t || "scale_y" in t || "rotate" in t) {
			let e = r(t, "scale_x", 1), n = r(t, "scale_y", 1), i = r(t, "rotate", 0);
			s.transform = `scale(${String(e)}, ${String(n)}) rotate(${String(i)}deg)`, this.val.setVal_Nochk("tmp", o + ".scale_x", e), this.val.setVal_Nochk("tmp", o + ".scale_y", n), this.val.setVal_Nochk("tmp", o + ".rotate", i);
		}
		if ("width" in t && (i.width = String(c.width * e.#t.cvsScale), this.val.setVal_Nochk("tmp", o + ".width", c.width)), "height" in t && (i.height = String(c.height * e.#t.cvsScale), this.val.setVal_Nochk("tmp", o + ".height", c.height)), "visible" in t) {
			let e = a(t, "visible", !0);
			s.display = e ? "inline" : "none", this.val.setVal_Nochk("tmp", o + ".visible", e);
		}
		if ("b_color" in t && (s.backgroundColor = t.b_color), "disabled" in t) {
			let e = this.#s[n] = a(t, "disabled", !0), r = i.contentDocument.body;
			for (let t of [
				...Array.from(r.getElementsByTagName("input")),
				...Array.from(r.getElementsByTagName("select")),
				...Array.from(r.getElementsByTagName("button"))
			]) t.disabled = e;
		}
		return !1;
	}
	#g(t) {
		let { id: n, alpha: i, x: a, y: o, scale_x: s, scale_y: c, rotate: u, width: d, height: f } = t;
		if (!n) throw "idは必須です";
		let p = document.getElementById(n);
		if (!p) throw `id【${n}】はフレームではありません`;
		let m = "const.sn.frm." + n;
		if (!this.val.getVal(`tmp:${m}`, 0)) throw `frame【${n}】が読み込まれていません`;
		let h = {};
		i && (h.a = Number(p.style.opacity)), (a || o || s || c || u) && (h.x = Number(this.val.getVal(`tmp:${m}.x`)), h.y = Number(this.val.getVal(`tmp:${m}.y`)), h.sx = Number(this.val.getVal(`tmp:${m}.scale_x`)), h.sy = Number(this.val.getVal(`tmp:${m}.scale_y`)), h.r = Number(this.val.getVal(`tmp:${m}.rotate`))), d && (h.w = Number(this.val.getVal(`tmp:${m}.width`))), f && (h.h = Number(this.val.getVal(`tmp:${m}.height`)));
		let g = l.cnvTweenArg(t, h), _ = (e) => {};
		i && (r(g, "alpha", 0), _ = (e) => {
			p.style.opacity = String(e.a), this.val.setVal_Nochk("tmp", "alpha", e.a);
		});
		let v = (e) => {}, y = this.#c(g);
		(a || o || s || c || u) && (y.x, y.y, r(g, "scale_x", 1), r(g, "scale_y", 1), r(g, "rotate", 0), v = (t) => {
			p.style.left = `${String(e.#t.ofsLeft4elm + t.x * e.#t.cvsScale)} px`, p.style.top = `${String(e.#t.ofsTop4elm + t.y * e.#t.cvsScale)} px`, p.style.transform = `scale(${String(t.sx)}, ${String(t.sy)}) rotate(${String(t.r)}deg)`, this.val.setVal_Nochk("tmp", m + ".x", t.x), this.val.setVal_Nochk("tmp", m + ".y", t.y), this.val.setVal_Nochk("tmp", m + ".scale_x", t.sx), this.val.setVal_Nochk("tmp", m + ".scale_y", t.sy), this.val.setVal_Nochk("tmp", m + ".rotate", t.r);
		});
		let b = (e) => {};
		d && (y.width, b = (t) => {
			p.width = `${String(t.w * e.#t.cvsScale)} px`, this.val.setVal_Nochk("tmp", m + ".width", t.w);
		});
		let x = (e) => {};
		return f && (y.height, x = (t) => {
			p.height = `${String(t.h * e.#t.cvsScale)} px`, this.val.setVal_Nochk("tmp", m + ".height", t.h);
		}), this.appPixi.stage.interactive = !1, l.tween(`frm\n${n}`, t, h, l.cnvTweenArg(t, h), (e) => {
			_(e), v(e), b(e), x(e);
		}, () => {
			this.appPixi.stage.interactive = !0;
		}, () => {}), !1;
	}
}, I = class {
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
function L(e) {
	return encodeURIComponent(JSON.stringify(e));
}
var R = class b {
	cfg;
	hTag;
	appPixi;
	val;
	main;
	scrItr;
	sys;
	#e;
	#t = new T();
	#n = new T();
	#r;
	#i;
	#a;
	#o = new j();
	constructor(e, t, r, i, a, s, c, u, d) {
		this.cfg = e, this.hTag = t, this.appPixi = r, this.val = i, this.main = a, this.scrItr = s, this.sys = c;
		let _ = () => {
			if (c.cvsResize(), this.cvsResizeDesign(), this.#l) for (let e of this.#S) this.#x[e].fore.cvsResizeChildren();
			else for (let e of this.#S) this.#x[e].fore.cvsResize();
			this.#r.cvsResize(), this.#f.cvsResize();
		};
		if (o.isMobile) this.#o.add(globalThis, "orientationchange", _, { passive: !0 });
		else {
			let e;
			this.#o.add(globalThis, "resize", () => {
				e ||= setTimeout(() => {
					e = void 0, _();
				}, 1e3 / 60 * 10);
			}, { passive: !0 });
		}
		c.cvsResize(), this.#a = new I(this.cfg.oCfg, t, i), g.init(e, t, i, this.#a, (e) => this.#x[e.layname].fore === e, r), f.init(a, e, r, c, u, i), m.setup(r, c, (e) => this.#x[e.layname]?.fore === e), F.init(e, c, a), this.#r = new F(t, r, i), t.loadplugin = (e) => this.#y(e), t.snapshot = (e) => this.#h(e), this.#g = this.sys.isApp ? (e, t, n, r, i) => this.#_(e, t, n, r, i) : (e, t, n, r, i) => this.#v(e, t, n, r, i), t.add_lay = (e) => this.#b(e), t.clear_lay = (e) => this.#k(e), t.finish_trans = () => !1, t.lay = (e) => this.#T(e), t.trans = (e) => this.#F(e), t.wt = (e) => l.wt(e), t.quake = (e) => this.#z(e), t.stop_quake = t.finish_trans, t.wq = t.wt, t.pause_tsy = (e) => l.pause_tsy(e), t.resume_tsy = (e) => l.resume_tsy(e), t.stop_tsy = (e) => l.stop_tsy(e), t.tsy = (e) => this.#B(e), t.wait_tsy = (e) => l.wait_tsy(e), t.add_filter = (e) => this.#V(e), t.clear_filter = (e) => this.#H(e), t.enable_filter = (e) => this.#U(e), t.ch = (e) => this.#G(e), t.clear_text = (e) => this.#$(e), t.current = (e) => this.#J(e), t.endlink = (e) => this.#ee(e), t.er = (e) => this.#te(e), t.graph = (e) => this.#ne(e), t.link = (e) => this.#re(e), t.r = (e) => this.#ie(e), t.ruby2 = (e) => this.#ae(e), t.span = (e) => this.#oe(e), t.tcy = (e) => this.#se(e), t.add_face = (e) => h.add_face(e), t.wv = (e) => h.wv(e), t.dump_lay = (e) => this.#ce(e), t.enable_event = (e) => this.#le(e), t.button = (e) => this.#ue(e), e.existsBreakline && (this.breakLine = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakline", this.#m("grp｜" + L(e));
		}), e.existsBreakpage && (this.breakPage = (e) => {
			delete e.visible, e.id = "break", e.pic = "breakpage", this.#m("grp｜" + L(e));
		}), this.#i = n(String(e.oCfg.init.bg_color));
		let v = new O();
		v.beginFill(this.#i).lineStyle(0, this.#i).drawRect(0, 0, o.stageW, o.stageH).endFill(), this.#t.addChild(v.clone()), this.#n.addChild(v), this.#n.visible = !1, this.#t.name = "page:A", this.#n.name = "page:B", this.#e = r.stage, this.#e.addChild(this.#n), this.#e.addChild(this.#t), this.#e.addChild(this.#M), this.#e.addChild(this.#P), this.#e.name = "stage";
		let y = (e, t) => {
			this.#p(Number(t));
		};
		y("", i.getVal("sys:TextLayer.Back.Alpha", 1)), i.defValTrg("sys:TextLayer.Back.Alpha", y);
		let b = (e, t) => {
			A.fontFamily = t;
		};
		b("", i.getVal("tmp:sn.button.fontFamily", A.fontFamily)), i.defValTrg("tmp:sn.button.fontFamily", b), i.defTmp("const.sn.last_page_text", () => this.currentTxtlayFore?.pageText ?? ""), i.defTmp("const.sn.last_page_plain_text", () => this.currentTxtlayFore?.pagePlainText ?? ""), o.isDbg && (p.init(r, c, s, d, e, this.#x), this.cvsResizeDesign = () => p.cvsResizeDesign(), c.addHook((e, t) => {
			this.#s[e]?.(e, t) && delete this.#s[e];
		}));
	}
	cvsResizeDesign() {}
	#s = {
		attach: (e) => (p.leaveMode(), !1),
		continue: (e) => (p.leaveMode(), !1),
		disconnect: (e) => (p.leaveMode(), !1),
		_enterDesign: (e) => {
			p.enterMode();
			for (let e of this.#S) {
				let t = this.#x[e].fore;
				t.makeDesignCastChildren((e) => e.make()), t.makeDesignCast((e) => e.make());
			}
			return this.#u(this.#C), !1;
		},
		_replaceToken: (e, t) => (p.replaceToken(t), !1),
		_selectNode: (e, t) => (this.#u(t.node), !1)
	};
	#c = "";
	#l = "";
	#u(e) {
		[this.#c = "", this.#l = ""] = e.split("/");
		let t = this.#x[this.#c];
		t && (p.allHide(), this.#l ? t.fore.showDesignCastChildren() : t.fore.showDesignCast());
	}
	getFrmDisabled = (e) => this.#r.getFrmDisabled(e);
	#d = void 0;
	cover(e, t = 0) {
		this.#d &&= (this.#e.removeChild(this.#d), this.#d.destroy(), void 0), e && this.#e.addChild((this.#d = new O()).beginFill(t).lineStyle(0, t).drawRect(0, 0, o.stageW, o.stageH).endFill());
	}
	#f;
	setEvtMng(e) {
		this.#f = e, this.#r.setEvtMng(e), h.setEvtMng(e), l.init(e);
	}
	destroy() {
		for (let e of Object.values(this.#x)) e.destroy();
		this.#o.clear(), f.destroy(), v.destroy(), _.destroy(), g.destroy(), this.#r.destroy(), l.destroy(), g.msecChWait = 10;
	}
	#p(e) {
		for (let t of this.#S) {
			let { fore: n, back: r } = this.#x[t];
			n instanceof g && (n.chgBackAlpha(e), r.chgBackAlpha(e));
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
		return this.currentTxtlayFore ? this.#S.map((e) => this.#x[e].fore).some((e) => e instanceof g && e.click()) : !1;
	}
	#h(e) {
		let t = s("-", "_", "", "_"), n = e.fn ? e.fn.startsWith("userdata:/") ? e.fn : `${y + e.fn + t}.png` : `${y}snapshot${t}.png`, i = this.cfg.searchPath(n), a = r(e, "width", o.stageW), c = r(e, "height", o.stageH);
		return this.#g(e, i, a, c, `snapshot dt:${t}`);
	}
	#g = () => !1;
	#_({ layer: e }, t, n, r, i) {
		if (this.#r.hideAllFrame(), u.beginProc(i), !e) return this.sys.capturePage(t, n, r, () => {
			this.#r.restoreAllFrame(), u.endProc(i);
		}), !0;
		let a = this.#S.map((e) => {
			let { ctn: t } = this.#x[e].fore, n = [t, t.visible];
			return t.visible = !1, n;
		});
		for (let t of this.#I(e)) this.#x[t].fore.ctn.visible = !0;
		return this.sys.capturePage(t, n, r, () => {
			for (let [e, t] of a) e.visible = t;
			this.#r.restoreAllFrame(), u.endProc(i);
		}), !0;
	}
	#v(t, n, r, i, o) {
		u.beginProc(o);
		let s = e(t, "b_color", this.#i), c = D({
			width: r,
			height: i,
			backgroundAlpha: s > 16777216 && n.endsWith(".png") ? 0 : 1,
			antialias: a(t, "smoothing", !1),
			preserveDrawingBuffer: !0,
			backgroundColor: s & 0xffffff,
			autoDensity: !0
		}), l = t.page === "back" ? "back" : "fore", { layer: d } = t;
		return Promise.allSettled(this.#I(d).map((e) => new Promise((t) => this.#x[e][l].snapshot(c, t)))).then(async () => {
			let e = S.create({
				width: c.width,
				height: c.height
			});
			try {
				c.render(this.#e, { renderTexture: e }), await this.sys.savePic(n, c.plugins.extract.base64(e));
			} catch (e) {
				M.myTrace(`[snapshot]保存に失敗しました ${String(e)}`);
			} finally {
				e.destroy();
				for (let e of this.#I(d)) this.#x[e][l].snapshot_end();
				c.destroy(!0), u.endProc(o);
			}
		}), !0;
	}
	#y(e) {
		let { fn: t } = e;
		if (!t) throw "fnは必須です";
		if (!t.endsWith(".css")) throw "サポートされない拡張子です";
		let n = a(e, "join", !0), r = u.procID + `loadplugin fn:${t}`;
		return n && u.beginProc(r), (async () => {
			let e = await fetch(t);
			if (!e.ok) throw Error("Network response was not ok.");
			i(await e.text()), n && u.endProc(r);
		})(), n;
	}
	#b(e) {
		let { layer: t, class: n } = e;
		if (!t) throw "layerは必須です";
		if (t.includes(",")) throw "layer名に「,」は使えません";
		if (t in this.#x) throw `layer【${t}】はすでにあります`;
		if (!n) throw "clsは必須です";
		let r = { isWait: !1 };
		switch (this.#x[t] = new N(t, n, this.#t, this.#n, e, this.sys, this.val, r), this.#S.push(t), n) {
			case "txt":
				this.#C || (this.#Z = () => {}, this.#K = (e) => this.#q(e), this.#J = (e) => this.#Y(e), this.hTag.current({ layer: t }), this.goTxt = () => {
					this.#f.isSkipping ? g.msecChWait = 0 : this.setNormalChWait();
					for (let e of this.#S) {
						let t = this.#x[e].fore;
						t instanceof g && this.#m("gotxt｜", t, !1);
					}
				}), this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", !0);
				break;
			case "grp":
				if (this.#w) break;
				this.#w = t;
		}
		return this.scrItr.recodeDesign(e), this.#D(), r.isWait;
	}
	#x = {};
	#S = [];
	#C = "";
	#w = "";
	#T(e) {
		let t = this.#Q(e), n = this.#x[t], i = n.back.ctn, o = n.fore.ctn;
		if (a(e, "float", !1)) this.#n.setChildIndex(i, this.#n.children.length - 1), this.#t.setChildIndex(o, this.#t.children.length - 1), this.#E();
		else if (e.index) r(e, "index", 0) && (this.#n.setChildIndex(i, e.index), this.#t.setChildIndex(o, e.index), this.#E());
		else if (e.dive) {
			let { dive: n } = e, r = 0;
			if (t === n) throw "[lay] 属性 layerとdiveが同じ【" + n + "】です";
			let a = this.#x[n];
			if (!a) throw "[lay] 属性 dive【" + n + "】が不正です。レイヤーがありません";
			let s = a.back, c = a.fore, l = this.#n.getChildIndex(s.ctn), u = this.#t.getChildIndex(c.ctn);
			r = l < u ? l : u, r > this.#n.getChildIndex(i) && --r, this.#t.setChildIndex(o, r), this.#n.setChildIndex(i, r), this.#E();
		}
		return e[":id_tag"] = n.fore.name.slice(0, -7), this.scrItr.recodeDesign(e), n.lay(e);
	}
	#E() {
		this.#S = this.#R(), this.#D();
	}
	#D() {
		for (let { fore: e, back: t } of Object.values(this.#x)) {
			let n = this.#t.getChildIndex(e.ctn);
			e.setDomZ(n), t.setDomZ(n);
		}
	}
	#O(e, t) {
		return this.#L(e, (n) => {
			let r = this.#x[this.#Q({ layer: n })];
			e.page === "both" ? (t(r.fore), t(r.back)) : t(r.getPage(e));
		});
	}
	#k(e) {
		let t = this.#O(e, (t) => t.clearLay(e));
		return l.stopTsyByLayer(t), !1;
	}
	static #A = "\nprecision mediump float;\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform sampler2D rule;\nuniform float vague;\nuniform float tick;\n\nuniform vec4 inputPixel;\nuniform highp vec4 outputFrame;\nvec2 getUV(vec2 coord) {\n	return coord * inputPixel.xy / outputFrame.zw;\n}\n\nvoid main() {\n	vec4 fg = texture2D(uSampler, vTextureCoord);\n	vec4 ru = texture2D(rule, getUV(vTextureCoord));\n\n	float v = ru.r - tick;\n	gl_FragColor = abs(v) < vague\n		? vec4(fg.rgb, 1) *fg.a *(0.5 +v /vague *0.5)\n		: 0.0 <= v ? fg : vec4(0);\n}";
	#j = S.create({
		width: o.stageW,
		height: o.stageH
	});
	#M = new E(this.#j);
	#N = S.create({
		width: o.stageW,
		height: o.stageH
	});
	#P = new E(this.#N);
	#F(e) {
		let { layer: t } = e, n = /* @__PURE__ */ new Set(), i = this.#I(t).map((e) => (n.add(e), this.#x[e].fore)), a = () => {
			[this.#t, this.#n] = [this.#n, this.#t];
			let e = [];
			for (let [t, r] of Object.entries(this.#x)) {
				if (n.has(t)) {
					r.transPage(e);
					continue;
				}
				let { fore: { ctn: i }, back: { ctn: a } } = r, o = this.#t.getChildIndex(a);
				this.#t.removeChild(a), this.#n.removeChild(i), this.#t.addChildAt(i, o), this.#n.addChildAt(a, o);
			}
			Promise.allSettled(e).then(() => {
				this.#t.visible = !0, this.#n.visible = !1, this.#M.visible = !1, this.#P.visible = !1;
				for (let e of Object.values(this.#x)) e.fore.transUnbake(), e.back.transUnbake();
				this.#D(), u.notifyEndProc(c);
			});
		};
		if (this.#P.filters = [], this.#P.alpha = 1, r(e, "time", 0) === 0 || this.#f.isSkipping) return a(), !1;
		for (let e of Object.values(this.#x)) e.fore.transBake(), e.back.transBake();
		let o = [], s = this.#S.map((e) => {
			let { fore: t, back: r } = this.#x[e], i = n.has(e) ? r : t;
			return i.ctn.visible && o.push(i.ctn), i;
		}), { ticker: f, renderer: p } = this.appPixi;
		p.render(this.#n, { renderTexture: this.#j });
		let m = d.renderGate(() => {
			for (let e of o) p.render(e, {
				renderTexture: this.#j,
				clear: !1
			});
		}, s.some((e) => e.containMovement)), g = () => p.render(this.#t, { renderTexture: this.#N });
		g();
		let _ = d.renderGate(() => {
			this.#t.visible = !0, g(), this.#t.visible = !1;
		}, i.some((e) => e.containMovement)), v = () => {
			m(), this.#M.visible = !0, _(), this.#P.visible = !0;
		}, { glsl: y, rule: x } = e, S = () => {
			f.remove(v), a();
		};
		if (!y && !x) return l.tween(c, e, this.#P, { alpha: 0 }, () => {}, S, () => {}), f.add(v), !1;
		let w = {
			rule: C.EMPTY,
			vague: r(e, "vague", .04),
			tick: 0
		};
		this.#P.filters = [new k(void 0, y ?? b.#A, w)];
		let T = l.tween(c, e, w, { tick: 1 }, () => {}, S, () => {}, !x);
		return x ? new h(x, void 0, (e) => {
			w.rule = e.texture, e.destroy(), f.add(v), T.start();
		}, (e) => {
			e && this.main.resume();
		}).ret : (f.add(v), !1);
	}
	#I(e = "") {
		return e ? e.split(",") : this.#S;
	}
	#L(e, t) {
		let n = this.#I(e.layer);
		for (let e of n) {
			let n = this.#x[e];
			if (!n) throw `存在しないlayer【${e}】です`;
			t(e, n);
		}
		return n;
	}
	#R(e = "") {
		return this.#I(e).sort((e, t) => {
			let n = this.#t.getChildIndex(this.#x[e].fore.ctn), r = this.#t.getChildIndex(this.#x[t].fore.ctn);
			return n < r ? -1 : +(n > r);
		});
	}
	setAllStyle2TxtLay(e) {
		for (let t of this.#S) {
			let n = this.#x[t].fore;
			n instanceof g && n.lay({ style: e });
		}
	}
	#z(e) {
		if (r(e, "time", NaN) === 0) return !1;
		let n = this.#I(e.layer).map((e) => this.#x[e].fore.ctn), { renderer: i, ticker: a } = this.appPixi;
		this.#N.resize(o.stageW, o.stageH);
		let s = () => {
			this.#t.visible = !0;
			for (let e of n) i.render(e, {
				renderTexture: this.#N,
				clear: !1
			});
			this.#t.visible = !1;
		};
		this.#P.visible = !0, this.#P.alpha = 1;
		let d = t(r(e, "hmax", 10)), f = t(r(e, "vmax", 10)), p = d === 0 ? () => {} : () => {
			this.#P.x = Math.round(Math.random() * d * 2) - d;
		}, m = f === 0 ? () => {} : () => {
			this.#P.y = Math.round(Math.random() * f * 2) - f;
		};
		return this.#P.filters = [], l.tween(c, e, this.#P, {
			x: 0,
			y: 0
		}, () => {
			p(), m();
		}, () => {
			a.remove(s), this.#t.visible = !0, this.#P.visible = !1, this.#P.x = 0, this.#P.y = 0, u.notifyEndProc(c);
		}, () => {}), a.add(s), !1;
	}
	#B(e) {
		let { layer: t, render: n, name: r } = e;
		if (!t) throw "layerは必須です";
		let i = this.#Q(e), o = this.#x[i], s = o.fore, c = () => {};
		n && (this.#f.isSkipping ? s.renderStart(!0) : (s.renderStart(!1), c = () => s.renderEnd()));
		let u = l.cnvTweenArg(e, s), f = a(e, "arrive", !1), p = a(e, "backlay", !1), m = o.back.ctn;
		return l.tween(r ?? t, e, s, l.cnvTweenArg(e, s), () => {}, c, () => {
			if (f && Object.assign(s, u), p) for (let e of l.aLayerPrpNm) m[e] = s[e];
		}, !0, i), "filter" in e && (s.ctn.filters = [d.bldFilters(e)], s.aFltHArg = [e]), !1;
	}
	#V(e) {
		return this.#O(e, (t) => {
			let n = t.ctn;
			n.filters ??= [], n.filters = [...n.filters, d.bldFilters(e)], t.aFltHArg.push(e);
		}), !1;
	}
	#H(e) {
		return this.#O(e, (e) => {
			e.ctn.filters = null, e.aFltHArg = [];
		}), !1;
	}
	#U(e) {
		return this.#O(e, (t) => this.#W(t, e)), !1;
	}
	#W(e, n) {
		let i = e.ctn;
		if (!i.filters) throw "フィルターがありません";
		let o = t(r(n, "index", 0)), s = i.filters.length;
		if (s <= o) throw `フィルターの個数（${String(s)}）を越えています`;
		e.aFltHArg[o].enabled = i.filters[o].enabled = a(n, "enabled", !0);
	}
	#G(e) {
		let { text: t } = e;
		if (!t) throw "textは必須です";
		let n = this.#K(e);
		delete e.text, this.setNormalChWait(), this.#f.isSkipping ? e.wait = 0 : "wait" in e && r(e, "wait", NaN), this.#m("add｜" + L(e), n);
		let i = a(e, "record", !0), o = this.val.doRecLog();
		return i || this.val.setVal_Nochk("save", "sn.doRecLog", i), n.tagCh(t.replaceAll("[r]", "\n")), this.val.setVal_Nochk("save", "sn.doRecLog", o), this.#m("add_close｜", n), !1;
	}
	#K = (e) => {
		throw this.#Z(), 0;
	};
	#q(e) {
		let t = this.#Q(e, this.#C), n = this.#x[t].getPage(e);
		if (!(n instanceof g)) throw t + "はTxtLayerではありません";
		return n;
	}
	setNormalChWait() {
		g.msecChWait = this.scrItr.normalWait;
	}
	#J = (e) => {
		throw this.#Z(), 0;
	};
	#Y(e) {
		let { layer: t } = e;
		if (!t) throw "[current] layerは必須です";
		let n = this.#x[t];
		if (!n || !(n.getPage(e) instanceof g)) throw `${t}はTxtLayerではありません`;
		this.#X = n, this.#a.pagebreak(), this.#C = t, this.val.setVal_Nochk("save", "const.sn.mesLayer", t);
		for (let e of this.#S) {
			let { fore: n, back: r } = this.#x[e];
			n instanceof g && (n.isCur = r.isCur = e === t);
		}
		return !1;
	}
	get currentTxtlayForeNeedErr() {
		return this.#Z(), this.currentTxtlayFore;
	}
	get currentTxtlayFore() {
		return this.#X ? this.#X.fore : null;
	}
	#X = void 0;
	#Z = () => {
		throw "文字レイヤーがありません。文字表示や操作する前に、[add_lay layer=（レイヤ名） class=txt]で文字レイヤを追加して下さい";
	};
	#Q(e, t = "") {
		let n = e.layer ?? t;
		if (n.includes(",")) throw "layer名に「,」は使えません";
		if (!(n in this.#x)) throw "属性 layer【" + n + "】が不正です。レイヤーがありません";
		return e.layer = n, n;
	}
	recPagebreak() {
		this.#a.pagebreak();
	}
	#$(e) {
		let t = this.#K(e);
		return e.layer === this.#C && e.page === "fore" && this.#a.pagebreak(), t.clearText(), !1;
	}
	#ee(e) {
		return this.#m("endlink｜", this.#K(e)), !1;
	}
	#te(e) {
		return a(e, "rec_page_break", !0) && this.#a.pagebreak(), this.#X && (this.#X.fore.clearLay(e), this.#X.back.clearLay(e), l.stopTsyByLayer([this.#X.fore.layname])), !1;
	}
	#ne(e) {
		if (!e.pic) throw "[graph] picは必須です";
		return this.#m("grp｜" + L(e), this.#K(e)), !1;
	}
	#re(e) {
		if (!e.fn && !e.label && !e.url) throw "fn,label,url いずれかは必須です";
		return e.fn ??= this.scrItr.scriptFn, e.style ??= "background-color: rgba(255,0,0,0.5);", e.style_hover ??= "background-color: rgba(255,0,0,0.9);", e.style_clicked ??= e.style, this.#m("link｜" + L(e), this.#K(e)), !1;
	}
	#ie(e) {
		return this.#G({
			...e,
			text: "\n"
		});
	}
	#ae(e) {
		let { t, r: n } = e;
		if (!t) throw "[ruby2] tは必須です";
		if (!n) throw "[ruby2] rは必須です";
		return e.text = "｜" + encodeURIComponent(t) + "《" + encodeURIComponent(n) + "》", delete e.t, delete e.r, this.#G(e);
	}
	#oe(e) {
		return this.#m("span｜" + L(e), this.#K(e)), !1;
	}
	#se(e) {
		if (!e.t) throw "[tcy] tは必須です";
		return this.#m("tcy｜" + L(e), this.#K(e)), !1;
	}
	#ce({ layer: e }) {
		console.group("🥟 [dump_lay]");
		for (let t of this.#I(e)) {
			let { fore: e, back: n } = this.#x[t];
			try {
				console.info(`%c${e.name.slice(0, -7)} %o`, `color:#${o.isDarkMode ? "49F" : "05A"};`, JSON.parse(`{"back":{${n.dump()}}, "fore":{${e.dump()}}}`));
			} catch (t) {
				console.error("dump_lay err:%o", t), console.error(`   back:${n.dump()}`), console.error(`   fore:${e.dump()}`);
			}
		}
		return console.groupEnd(), !1;
	}
	#le(e) {
		let t = this.#Q(e, this.#C), n = a(e, "enabled", !0);
		return this.#K(e).enabled = n, this.val.setVal_Nochk("save", "const.sn.layer." + t + ".enabled", n), !1;
	}
	#ue(e) {
		return N.argChk_page(e, "back"), e.fn ??= this.scrItr.scriptFn, this.#K(e).addButton(e), this.scrItr.recodeDesign(e), !1;
	}
	record() {
		let e = {};
		for (let t of this.#S) {
			let n = this.#x[t];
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
			let e = this.#x[r] ??= new N(r, s, this.#t, this.#n, {}, this.sys, this.val, { isWait: !1 });
			e.fore.playback(i, t), e.back.playback(o, t);
		}
		let r = this.#t.children.length;
		return t.push(new Promise((e) => {
			for (let { ln: e, idx: t } of n.sort(({ idx: e }, { idx: t }) => e === t ? 0 : e < t ? -1 : 1)) {
				let n = this.#x[e];
				if (!n) continue;
				let i = r > t ? t : r - 1, { fore: a, back: o } = n;
				this.#t.setChildIndex(a.ctn, i), this.#n.setChildIndex(o.ctn, i);
			}
			this.#D(), e();
		})), t;
	}
};
export { R as LayerMng };

//# sourceMappingURL=LayerMng.js.map