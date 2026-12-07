import { _ as e, l as t, p as n, s as r, t as i } from "./CmnLib.js";
import { S as a, n as o, p as s, s as c } from "./EventListenerCtn.js";
// src/sn/Layer.ts
var { BlurFilter: l, ColorMatrixFilter: u, NoiseFilter: d } = o, f = class o {
	layname = "";
	name_ = "";
	set name(e) {
		this.name_ = e;
	}
	get name() {
		return this.name_;
	}
	ctn = new c(s.EMPTY);
	get alpha() {
		return this.ctn.alpha;
	}
	set alpha(e) {
		this.ctn.alpha = e;
	}
	get height() {
		return this.ctn.height;
	}
	get rotation() {
		return this.ctn.angle;
	}
	set rotation(e) {
		this.ctn.angle = e;
	}
	get scale_x() {
		return this.ctn.scale.x;
	}
	set scale_x(e) {
		this.ctn.scale.x = e;
	}
	get scale_y() {
		return this.ctn.scale.y;
	}
	set scale_y(e) {
		this.ctn.scale.y = e;
	}
	get width() {
		return this.ctn.width;
	}
	get x() {
		return this.ctn.x;
	}
	set x(e) {
		this.procSetX(e), this.ctn.x = e;
	}
	procSetX(e) {}
	get y() {
		return this.ctn.y;
	}
	set y(e) {
		this.procSetY(e), this.ctn.y = e;
	}
	procSetY(e) {}
	destroy() {}
	lay(e) {
		let n = this.ctn;
		return "alpha" in e && (n.alpha = t(e, "alpha", 1)), o.setBlendmode(n, e), ("pivot_x" in e || "pivot_y" in e) && n.pivot.set(t(e, "pivot_x", n.pivot.x), t(e, "pivot_y", n.pivot.y)), "rotation" in e && (n.angle = t(e, "rotation", 0)), ("scale_x" in e || "scale_y" in e) && n.scale.set(t(e, "scale_x", n.scale.x), t(e, "scale_y", n.scale.y)), "visible" in e && (n.visible = r(e, "visible", !0)), "filter" in e && (n.filters = [o.bldFilters(e)], this.aFltHArg = [e]), !1;
	}
	aFltHArg = [];
	static bldFilters(e) {
		let { filter: t = "" } = e, n = o.hBldFilter[t];
		if (!n) throw "filter が異常です";
		let i = n(e);
		i.enabled = r(e, "enable_filter", !0);
		let { blendmode: a } = e;
		return a && (i.blendMode = o.getBlendmodeNum(a)), i;
	}
	static hBldFilter = {
		blur: (n) => {
			let i = new l(t(n, "strength", 8), t(n, "quality", 4), "resolution" in n ? t(n, "resolution", 0) : void 0, t(n, "kernel_size", 5));
			return i.blurX = e(t(n, "blur_x", 2)), i.blurY = e(t(n, "blur_y", 2)), i.repeatEdgePixels = r(n, "repeat_edge_pixels", !1), i;
		},
		noise: (e) => new d(t(e, "noise", .5), "seed" in e ? t(e, "seed", 0) : void 0),
		color_matrix: (n) => {
			let r = new u();
			r.alpha = e(t(n, "alpha", 1));
			let { matrix: i = "" } = n;
			if (i) {
				let t = i.split(","), n = t.length;
				if (n !== 20) throw `matrix の個数（${String(n)}）が 20 ではありません`;
				for (let i = 0; i < n; ++i) r.matrix[i] = e(t[i]);
			} else r.matrix[0] = e(t(n, "rtor", 1)), r.matrix[1] = e(t(n, "gtor", 0)), r.matrix[2] = e(t(n, "btor", 0)), r.matrix[3] = e(t(n, "ator", 0)), r.matrix[4] = e(t(n, "pr", 0)), r.matrix[5] = e(t(n, "rtog", 0)), r.matrix[6] = e(t(n, "gtog", 1)), r.matrix[7] = e(t(n, "btog", 0)), r.matrix[8] = e(t(n, "atog", 0)), r.matrix[9] = e(t(n, "pg", 0)), r.matrix[10] = e(t(n, "rtob", 0)), r.matrix[11] = e(t(n, "gtob", 0)), r.matrix[12] = e(t(n, "btob", 1)), r.matrix[13] = e(t(n, "atob", 0)), r.matrix[14] = e(t(n, "pb", 0)), r.matrix[15] = e(t(n, "rtoa", 0)), r.matrix[16] = e(t(n, "gtoa", 0)), r.matrix[17] = e(t(n, "btoa", 0)), r.matrix[18] = e(t(n, "atoa", 1)), r.matrix[19] = e(t(n, "pa", 0));
			return r;
		},
		black_and_white: o.#e((e, t) => e.blackAndWhite(r(t, "multiply", !1))),
		brightness: o.#e((e, n) => e.brightness(t(n, "b", .5), r(n, "multiply", !1))),
		browni: o.#e((e, t) => e.browni(r(t, "multiply", !0))),
		color_tone: o.#e((e, n) => e.colorTone(t(n, "desaturation", .5), t(n, "toned", .5), t(n, "light_color", 0xffe580), t(n, "dark_color", 0xffe580), r(n, "multiply", !1))),
		contrast: o.#e((e, n) => e.contrast(t(n, "amount", .5), r(n, "multiply", !1))),
		grayscale: o.#e((e, n) => e.grayscale(t(n, "scale", .5), r(n, "multiply", !1))),
		hue: o.#e((e, n) => e.hue(t(n, "f_rotation", 90), r(n, "multiply", !1))),
		kodachrome: o.#e((e, t) => e.kodachrome(r(t, "multiply", !0))),
		lsd: o.#e((e, t) => e.lsd(r(t, "multiply", !1))),
		negative: o.#e((e, t) => e.negative(r(t, "multiply", !1))),
		night: o.#e((e, n) => e.night(t(n, "intensity", .5), r(n, "multiply", !1))),
		polaroid: o.#e((e, t) => e.polaroid(r(t, "multiply", !1))),
		predator: o.#e((e, n) => e.predator(t(n, "amount", .5), r(n, "multiply", !1))),
		saturate: o.#e((e, n) => e.saturate(t(n, "amount", .5), r(n, "multiply", !1))),
		sepia: o.#e((e, t) => e.sepia(r(t, "multiply", !1))),
		technicolor: o.#e((e, t) => e.technicolor(r(t, "multiply", !0))),
		tint: o.#e((e, n) => e.tint(t(n, "f_color", 8947848), r(n, "multiply", !1))),
		to_bgr: o.#e((e, t) => e.toBGR(r(t, "multiply", !1))),
		vintage: o.#e((e, t) => e.vintage(r(t, "multiply", !0)))
	};
	static #e(e) {
		return (t) => {
			let n = new u();
			return e(n, t), n;
		};
	}
	static setBlendmode(e, t) {
		let { blendmode: n } = t;
		if (!n) return;
		let r = o.getBlendmodeNum(n);
		e instanceof c && (e.blendMode = r);
		for (let t of e.children) t instanceof c && (t.blendMode = r);
	}
	static getBlendmodeNum(e) {
		if (!e) return a.NORMAL;
		let t = o.#t[e];
		if (t !== void 0) return t;
		throw `${e} はサポートされない blendmode です`;
	}
	static #t = {
		normal: a.NORMAL,
		add: a.ADD,
		multiply: a.MULTIPLY,
		screen: a.SCREEN
	};
	static getNum2Blendmode(e) {
		return o.#n[e] ?? "normal";
	}
	static #n = {
		0: "normal",
		1: "add",
		2: "multiply",
		3: "screen"
	};
	get containMovement() {
		return !1;
	}
	renderStart(e) {}
	renderEnd() {}
	static renderGate(e, t) {
		if (t) return e;
		let n = () => {
			n = () => {}, e();
		};
		return () => n();
	}
	setDomZ(e) {}
	transBake() {}
	transUnbake() {}
	clearLay(e) {
		this.ctn.alpha = 1, this.ctn.blendMode = a.NORMAL, this.ctn.pivot.set(0, 0), this.ctn.angle = 0, this.ctn.scale.set(1, 1), r(e, "clear_filter", !1) && (this.ctn.filters = null, this.aFltHArg = []);
	}
	copy(e, t) {
		let n = this.name_;
		this.playback(e.record(), t), this.name = n;
	}
	record() {
		return {
			name: this.name_,
			idx: this.ctn.parent.getChildIndex(this.ctn),
			alpha: this.ctn.alpha,
			blendMode: this.ctn.blendMode,
			rotation: this.ctn.angle,
			scale_x: this.ctn.scale.x,
			scale_y: this.ctn.scale.y,
			pivot_x: this.ctn.pivot.x,
			pivot_y: this.ctn.pivot.y,
			x: this.ctn.x,
			y: this.ctn.y,
			visible: this.ctn.visible,
			aFltHArg: this.aFltHArg
		};
	}
	playback(e, t) {
		this.name = e.name, this.clearLay({ clear_filter: !0 }), this.ctn.alpha = e.alpha, this.ctn.blendMode = e.blendMode, this.ctn.angle = e.rotation, this.ctn.scale.set(e.scale_x, e.scale_y), this.ctn.pivot.set(e.pivot_x, e.pivot_y), this.ctn.position.set(e.x, e.y), this.ctn.visible = e.visible, this.aFltHArg = e.aFltHArg ?? [], this.ctn.filters = this.aFltHArg.length === 0 ? null : this.aFltHArg.map((e) => o.bldFilters(e));
	}
	snapshot(e, t) {
		e.render(this.ctn, { clear: !1 }), t();
	}
	snapshot_end() {}
	makeDesignCast(e) {}
	makeDesignCastChildren(e) {}
	showDesignCast() {}
	showDesignCastChildren() {}
	cvsResize() {}
	cvsResizeChildren() {}
	dump() {
		return ` "idx":${String(this.ctn.parent.getChildIndex(this.ctn))}, "visible":"${String(this.ctn.visible)}", "left":${String(this.ctn.x)}, "top":${String(this.ctn.y)}, "alpha":${String(this.ctn.alpha)}, "rotation":${String(this.ctn.angle)}, "name":"${this.name_}", "scale_x":${String(this.ctn.scale.x)}, "scale_y":${String(this.ctn.scale.y)}, "filters": [${this.aFltHArg.map((e) => `"${e.filter ?? ""}"`).join(",")}]`;
	}
	static #r(e, t) {
		let n = e.getBounds(), r = t.scale.x < 0 ? -t.scale.x : t.scale.x, i = t.scale.y < 0 ? -t.scale.y : t.scale.y;
		return {
			b_width: r === 1 ? n.width : n.width * r,
			b_height: i === 1 ? n.height : n.height * i
		};
	}
	static setXY(e, r, a, s = !1, c = !1) {
		if (r.pos) {
			o.setXYByPos(e, r.pos, a);
			return;
		}
		let { b_width: l, b_height: u } = o.#r(e, a), d = a.x;
		"left" in r ? (d = t(r, "left", 0), d > -1 && d < 1 && (d *= i.stageW)) : "center" in r ? (d = t(r, "center", 0), d > -1 && d < 1 && (d *= i.stageW), d -= (c ? l / 3 : l) / 2) : "right" in r ? (d = t(r, "right", 0), d > -1 && d < 1 && (d *= i.stageW), d -= c ? l / 3 : l) : "s_right" in r && (d = t(r, "s_right", 0), d > -1 && d < 1 && (d *= i.stageW), d = i.stageW - d - (c ? l / 3 : l)), a.x = n(a.scale.x < 0 ? d + (c ? l / 3 : l) : d);
		let f = a.y;
		"top" in r ? (f = t(r, "top", 0), f > -1 && f < 1 && (f *= i.stageH)) : "middle" in r ? (f = t(r, "middle", 0), f > -1 && f < 1 && (f *= i.stageH), f -= u / 2) : "bottom" in r ? (f = t(r, "bottom", 0), f > -1 && f < 1 && (f *= i.stageH), f -= u) : "s_bottom" in r && (f = t(r, "s_bottom", 0), f > -1 && f < 1 && (f *= i.stageH), f = i.stageH - f - u), a.y = n(a.scale.y < 0 ? f + u : f), s && ("left" in r || "center" in r || "right" in r || "s_right" in r || "top" in r || "middle" in r || "bottom" in r || "s_bottom" in r || o.setXYByPos(e, "c", a));
	}
	static setXYByPos(e, t, r) {
		if (t === "stay") return;
		let { b_width: a, b_height: s } = o.#r(e, r), c = 0;
		c = !t || t === "c" ? i.stageW * .5 : t === "r" ? i.stageW - a * .5 : t === "l" ? a * .5 : n(t), r.x = n(c - a * .5), r.y = i.stageH - s, r.scale.x < 0 && (r.x += a), r.scale.y < 0 && (r.y += s);
	}
	static setXYCenter(e) {
		let t = e.getBounds();
		e.x = (i.stageW - t.width) * .5, e.y = (i.stageH - t.height) * .5;
	}
};
export { f as t };

//# sourceMappingURL=Layer.js.map