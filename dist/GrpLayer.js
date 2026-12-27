import { n as e } from "./rolldown-runtime.js";
import { t } from "./Layer.js";
import { l, s, t as i } from "./CmnLib.js";
import { t as a } from "./SpritesMng.js";
import { t as o } from "./Reading.js";
import { f, r, s as n } from "./EventListenerCtn.js";
// src/sn/DesignCast.ts
var u = class {
	bg_col;
	isLay;
	static init(e, t, l, s, i, a) {}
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
}, 
// src/sn/GrpLayer.ts
c = /* @__PURE__ */ e({ GrpLayer: () => p }), p = class e extends t {
	static #e;
	static init(t, l, s, i, o, f) {
		e.#e = s, a.init(l, f, i, t, o);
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
		let t = o.procID + `GrpLayer lay name:${this.name_}`, l = this.#o(e, (e) => {
			e && o.endProc(t);
		});
		return l && o.beginProc(t), l;
	};
	#o(e, i) {
		let { fn: o, face: f = "" } = e;
		if (this.#t.sethArg(e), !o) return super.lay(e), this.ctn.children.length > 0 && this.setPos(e), this.#i = "", this.#r = this.#a = f, i(!1), !1;
		let r = "fn" in e, n = "face" in e;
		return this.clearLay({ clear_filter: s(e, "clear_filter", !0) }), r && (this.#i = o), n && (this.#a = f), super.lay(e), e.dx = 0, e.dy = 0, this.#s.destroy(), this.#s = new a(this.#r = o + (f ? "," + f : ""), this.ctn, (s) => {
			("width" in e || "height" in e) && (s.width = l(e, "width", 0), s.height = l(e, "height", 0)), this.#c = s.width, this.#l = s.height, t.setXY(s, e, this.ctn, !0), t.setBlendmode(this.ctn, e), this.#n(s);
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
	renderStart(l) {
		if (l) {
			let e = this.ctn.alpha;
			this.ctn.alpha = 1, this.ctn.alpha = e;
			return;
		}
		if (this.#p++ > 0) return;
		this.#d = new n(this.#u), this.#d.visible = !1, this.ctn.addChildAt(this.#d, 0), this.#d.position.set(-this.ctn.x, -this.ctn.y);
		let s = t.renderGate(() => {
			let t = this.ctn.alpha;
			this.ctn.alpha = 1;
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.visible = !1, e.#e.renderer.render(this.ctn, { renderTexture: this.#u }), this.ctn.alpha = t;
			for (let e of this.ctn.children) e.visible = !1;
		}, this.containMovement);
		this.#f = () => {
			s(), this.#d.visible = !0;
		}, e.#e.ticker.add(this.#f);
	}
	#u = f.create({
		width: i.stageW,
		height: i.stageH
	});
	#d = new n();
	#f = () => {};
	#p = 0;
	renderEnd() {
		if (!(this.#p === 0 || --this.#p > 0)) {
			e.#e.ticker.remove(this.#f), this.ctn.removeChild(this.#d);
			for (let e of this.ctn.children) e.visible = !0;
			this.#d.destroy(!0), this.#u = f.create({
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
		return this.#r.split(",").some((t, l) => e[l] instanceof r || a.getHFn2VElm(t));
	}
	clearLay(e) {
		super.clearLay(e), this.#s.destroy(), this.#i = "", this.#a = "", this.#r = "";
	}
	record = () => ({
		...super.record(),
		sBkFn: this.#i,
		sBkFace: this.#a
	});
	playback(e, l) {
		super.playback(e, l), e.sBkFn === "" && e.sBkFace === "" ? (this.#i = "", this.#a = "") : l.push(new Promise((l) => this.#o({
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
			this.ctn.position.set(e.x, e.y), l();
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
export { p as GrpLayer, u as n, c as t };

//# sourceMappingURL=GrpLayer.js.map