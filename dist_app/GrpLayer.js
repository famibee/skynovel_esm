import { t as e } from "./Layer.js";
import { c as t, t as n, u } from "./CmnLib.js";
import { t as i } from "./SpritesMng.js";
import { t as a } from "./Reading.js";
import { C as o, f, r, s } from "./EventListenerCtn.js";
// src/sn/DesignCast.ts
var c = class {
	bg_col;
	isLay;
	static init(e, t, n, u, i, a) {}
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
}, d = class extends c {
	constructor(e, t) {
		super("#29e", !0);
	}
	setSp(e) {}
}, 
// src/sn/GrpLayer.ts
l = /* @__PURE__ */ o({ GrpLayer: () => p }), p = class o extends e {
	static #e;
	static init(e, t, n, u, a, f) {
		o.#e = n, i.init(t, f, u, e, a);
	}
	static destroy() {
		i.destroy();
	}
	#t = new d(this.ctn, this);
	constructor() {
		super(), n.isDbg && (this.#n = (e) => this.#t.setSp(e), this.cvsResize = () => {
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
	#o(n, a) {
		let { fn: o, face: f = "" } = n;
		if (this.#t.sethArg(n), !o) return super.lay(n), this.ctn.children.length > 0 && this.setPos(n), this.#i = "", this.#r = this.#a = f, a(!1), !1;
		let r = "fn" in n, s = "face" in n;
		return this.clearLay({ clear_filter: t(n, "clear_filter", !0) }), r && (this.#i = o), s && (this.#a = f), super.lay(n), n.dx = 0, n.dy = 0, this.#s.destroy(), this.#s = new i(this.#r = o + (f ? "," + f : ""), this.ctn, (t) => {
			("width" in n || "height" in n) && (t.width = u(n, "width", 0), t.height = u(n, "height", 0)), this.#c = t.width, this.#l = t.height, e.setXY(t, n, this.ctn, !0), e.setBlendmode(this.ctn, n), this.#n(t);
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
		this.#d = new s(this.#u), this.#d.visible = !1, this.ctn.addChildAt(this.#d, 0), this.#d.position.set(-this.ctn.x, -this.ctn.y);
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
	#u = f.create({
		width: n.stageW,
		height: n.stageH
	});
	#d = new s();
	#f = () => {};
	#p = 0;
	renderEnd() {
		if (!(this.#p === 0 || --this.#p > 0)) {
			o.#e.ticker.remove(this.#f), this.ctn.removeChild(this.#d);
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.destroy(!0), this.#u = f.create({
				width: n.stageW,
				height: n.stageH
			});
		}
	}
	setPos(t) {
		e.setXY(this.ctn.children[0] ?? this.ctn, t, this.ctn, !0);
	}
	get containMovement() {
		if (this.#r === "") return !1;
		let e = this.ctn.children;
		return this.#r.split(",").some((t, n) => e[n] instanceof r || i.getHFn2VElm(t));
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
export { p as GrpLayer, c as n, l as t };

//# sourceMappingURL=GrpLayer.js.map