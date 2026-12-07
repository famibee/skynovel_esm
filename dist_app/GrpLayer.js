import { t as e } from "./Layer.js";
import { l as t, s as n, t as r } from "./CmnLib.js";
import { t as i } from "./SpritesMng.js";
import { t as a } from "./Reading.js";
import { C as o, f as s, r as c, s as l } from "./EventListenerCtn.js";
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
}, f = /* @__PURE__ */ o({ GrpLayer: () => p }), p = class o extends e {
	static #e;
	static init(e, t, n, r, a, s) {
		o.#e = n, i.init(t, s, r, e, a);
	}
	static destroy() {
		i.destroy();
	}
	#t = new d(this.ctn, this);
	constructor() {
		super(), r.isDbg && (this.#n = (e) => this.#t.setSp(e), this.cvsResize = () => {
			super.cvsResize(), this.#t.cvsResize();
		});
	}
	#n = () => {};
	#r = "";
	#i = "";
	#a = "";
	lay = (e) => {
		let t = a.procID + `GrpLayer lay name:${this.name_}`, n = this.#o(e, (e) => {
			e && a.endProc(t);
		});
		return n && a.beginProc(t), n;
	};
	#o(r, a) {
		let { fn: o, face: s = "" } = r;
		if (this.#t.sethArg(r), !o) return super.lay(r), this.ctn.children.length > 0 && this.setPos(r), this.#i = "", this.#r = this.#a = s, a(!1), !1;
		let c = "fn" in r, l = "face" in r;
		return this.clearLay({ clear_filter: n(r, "clear_filter", !0) }), c && (this.#i = o), l && (this.#a = s), super.lay(r), r.dx = 0, r.dy = 0, this.#s.destroy(), this.#s = new i(this.#r = o + (s ? "," + s : ""), this.ctn, (n) => {
			("width" in r || "height" in r) && (n.width = t(r, "width", 0), n.height = t(r, "height", 0)), this.#c = n.width, this.#l = n.height, e.setXY(n, r, this.ctn, !0), e.setBlendmode(this.ctn, r), this.#n(n);
		}, (e) => a(e)), this.#s.ret;
	}
	#s = new i();
	#c = 0;
	#l = 0;
	get width() {
		return this.#c;
	}
	get height() {
		return this.#l;
	}
	renderStart(t) {
		if (t) {
			let e = this.ctn.alpha;
			this.ctn.alpha = 1, this.ctn.alpha = e;
			return;
		}
		if (this.#p++ > 0) return;
		this.#d = new l(this.#u), this.#d.visible = !1, this.ctn.addChildAt(this.#d, 0), this.#d.position.set(-this.ctn.x, -this.ctn.y);
		let n = e.renderGate(() => {
			let e = this.ctn.alpha;
			this.ctn.alpha = 1;
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.visible = !1, o.#e.renderer.render(this.ctn, { renderTexture: this.#u }), this.ctn.alpha = e;
			for (let e of this.ctn.children) e.visible = !1;
		}, this.containMovement);
		this.#f = () => {
			n(), this.#d.visible = !0;
		}, o.#e.ticker.add(this.#f);
	}
	#u = s.create({
		width: r.stageW,
		height: r.stageH
	});
	#d = new l();
	#f = () => {};
	#p = 0;
	renderEnd() {
		if (!(this.#p === 0 || --this.#p > 0)) {
			o.#e.ticker.remove(this.#f), this.ctn.removeChild(this.#d);
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.destroy(!0), this.#u = s.create({
				width: r.stageW,
				height: r.stageH
			});
		}
	}
	setPos(t) {
		e.setXY(this.ctn.children[0] ?? this.ctn, t, this.ctn, !0);
	}
	get containMovement() {
		if (this.#r === "") return !1;
		let e = this.ctn.children;
		return this.#r.split(",").some((t, n) => e[n] instanceof c || i.getHFn2VElm(t));
	}
	clearLay(e) {
		super.clearLay(e), this.#s.destroy(), this.#i = "", this.#a = "", this.#r = "";
	}
	record = () => ({
		...super.record(),
		sBkFn: this.#i,
		sBkFace: this.#a
	});
	playback(t, n) {
		super.playback(t, n), t.sBkFn === "" && t.sBkFace === "" ? (this.#i = "", this.#a = "") : n.push(new Promise((n) => this.#o({
			fn: t.sBkFn,
			face: t.sBkFace,
			left: t.x,
			top: t.y,
			alpha: t.alpha,
			blendmode: e.getNum2Blendmode(t.blendMode),
			rotation: t.rotation,
			scale_x: t.scale_x,
			scale_y: t.scale_y
		}, (e) => {
			this.ctn.position.set(t.x, t.y), n();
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