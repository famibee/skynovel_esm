import { n as e } from "./rolldown-runtime.js";
import { t } from "./Layer.js";
import { l as n, s as r, t as i } from "./CmnLib.js";
import { t as a } from "./SpritesMng.js";
import { t as o } from "./Reading.js";
import { f as s, r as c, s as l } from "./EventListenerCtn.js";
// src/sn/DesignCast.ts
var u = class {
	bg_col;
	isLay;
	static init(e, t, n, r, i, a) {}
	static cvsResizeDesign() {}
	constructor(e, t = !1) {
		this.bg_col = e, this.isLay = t;
	}
	destroy() {}
	gethArg() {
		return this.hArg;
	}
	hArg = {};
	sethArg(e) {
		this.hArg = e;
	}
	setOther(e) {}
	adopt(e) {}
	static enterMode() {}
	static allHide() {}
	set visible(e) {}
	static leaveMode() {}
	cvsResize() {}
	make() {}
	static replaceToken(e) {}
}, d = class extends u {
	constructor(e, t) {
		super("#29e", !0);
	}
	setSp(e) {}
}, f = /* @__PURE__ */ e({ GrpLayer: () => p }), p = class e extends t {
	static #e;
	static init(t, n, r, i, o, s) {
		e.#e = r, a.init(n, s, i, t, o);
	}
	static destroy() {
		a.destroy();
	}
	#t = new d(this.ctn, this);
	constructor() {
		super(), i.isDbg && (this.#n = (e) => this.#t.setSp(e), this.cvsResize = () => {
			super.cvsResize(), this.#t.cvsResize();
		});
	}
	#n = () => {};
	#r = "";
	#i = "";
	#a = "";
	lay = (e) => {
		let t = o.procID + `GrpLayer lay name:${this.name_}`, n = this.#o(e, (e) => {
			e && o.endProc(t);
		});
		return n && o.beginProc(t), n;
	};
	#o(e, i) {
		let { fn: o, face: s = "" } = e;
		if (this.#t.sethArg(e), !o) return super.lay(e), this.ctn.children.length > 0 && this.setPos(e), this.#i = "", this.#r = this.#a = s, i(!1), !1;
		let c = "fn" in e, l = "face" in e;
		return this.clearLay({ clear_filter: r(e, "clear_filter", !0) }), c && (this.#i = o), l && (this.#a = s), super.lay(e), e.dx = 0, e.dy = 0, this.#s.destroy(), this.#s = new a(this.#r = o + (s ? "," + s : ""), this.ctn, (r) => {
			("width" in e || "height" in e) && (r.width = n(e, "width", 0), r.height = n(e, "height", 0)), this.#c = r.width, this.#l = r.height, t.setXY(r, e, this.ctn, !0), t.setBlendmode(this.ctn, e), this.#n(r);
		}, (e) => i(e)), this.#s.ret;
	}
	#s = new a();
	#c = 0;
	#l = 0;
	get width() {
		return this.#c;
	}
	get height() {
		return this.#l;
	}
	renderStart(n) {
		if (n) {
			let e = this.ctn.alpha;
			this.ctn.alpha = 1, this.ctn.alpha = e;
			return;
		}
		if (this.#p++ > 0) return;
		this.#d = new l(this.#u), this.#d.visible = !1, this.ctn.addChildAt(this.#d, 0), this.#d.position.set(-this.ctn.x, -this.ctn.y);
		let r = t.renderGate(() => {
			let t = this.ctn.alpha;
			this.ctn.alpha = 1;
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.visible = !1, e.#e.renderer.render(this.ctn, { renderTexture: this.#u }), this.ctn.alpha = t;
			for (let e of this.ctn.children) e.visible = !1;
		}, this.containMovement);
		this.#f = () => {
			r(), this.#d.visible = !0;
		}, e.#e.ticker.add(this.#f);
	}
	#u = s.create({
		width: i.stageW,
		height: i.stageH
	});
	#d = new l();
	#f = () => {};
	#p = 0;
	renderEnd() {
		if (!(this.#p === 0 || --this.#p > 0)) {
			e.#e.ticker.remove(this.#f), this.ctn.removeChild(this.#d);
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.destroy(!0), this.#u = s.create({
				width: i.stageW,
				height: i.stageH
			});
		}
	}
	setPos(e) {
		t.setXY(this.ctn.children[0] ?? this.ctn, e, this.ctn, !0);
	}
	get containMovement() {
		if (this.#r === "") return !1;
		let e = this.ctn.children;
		return this.#r.split(",").some((t, n) => e[n] instanceof c || a.getHFn2VElm(t));
	}
	clearLay(e) {
		super.clearLay(e), this.#s.destroy(), this.#i = "", this.#a = "", this.#r = "";
	}
	record = () => ({
		...super.record(),
		sBkFn: this.#i,
		sBkFace: this.#a
	});
	playback(e, n) {
		super.playback(e, n), e.sBkFn === "" && e.sBkFace === "" ? (this.#i = "", this.#a = "") : n.push(new Promise((n) => this.#o({
			fn: e.sBkFn,
			face: e.sBkFace,
			left: e.x,
			top: e.y,
			alpha: e.alpha,
			blendmode: t.getNum2Blendmode(e.blendMode),
			rotation: e.rotation,
			scale_x: e.scale_x,
			scale_y: e.scale_y
		}, (t) => {
			this.ctn.position.set(e.x, e.y), n();
		})));
	}
	makeDesignCast(e) {
		this.ctn.visible && e(this.#t);
	}
	cvsResize() {
		super.cvsResize();
	}
	showDesignCast() {
		this.#t.visible = !0;
	}
	dump = () => super.dump() + `, "pic":"${this.#r}"`;
};
export { p as GrpLayer, u as n, f as t };

//# sourceMappingURL=GrpLayer.js.map