import { c as e, m as t, t as n, u as r, v as i } from "./CmnLib.js";
import { S as a, n as o, p as c, s } from "./EventListenerCtn.js";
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
	ctn = new s(c.EMPTY);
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
	lay(t) {
		let n = this.ctn;
		return "alpha" in t && (n.alpha = r(t, "alpha", 1)), o.setBlendmode(n, t), ("pivot_x" in t || "pivot_y" in t) && n.pivot.set(r(t, "pivot_x", n.pivot.x), r(t, "pivot_y", n.pivot.y)), "rotation" in t && (n.angle = r(t, "rotation", 0)), ("scale_x" in t || "scale_y" in t) && n.scale.set(r(t, "scale_x", n.scale.x), r(t, "scale_y", n.scale.y)), "visible" in t && (n.visible = e(t, "visible", !0)), "filter" in t && (n.filters = [o.bldFilters(t)], this.aFltHArg = [t]), !1;
	}
	aFltHArg = [];
	static bldFilters(t) {
		let { filter: n = "" } = t, r = o.hBldFilter[n];
		if (!r) throw "filter が異常です";
		let i = r(t);
		i.enabled = e(t, "enable_filter", !0);
		let { blendmode: a } = t;
		return a && (i.blendMode = o.getBlendmodeNum(a)), i;
	}
	static hBldFilter = {
		blur: (t) => {
			let n = new l(r(t, "strength", 8), r(t, "quality", 4), "resolution" in t ? r(t, "resolution", 0) : void 0, r(t, "kernel_size", 5));
			return n.blurX = i(r(t, "blur_x", 2)), n.blurY = i(r(t, "blur_y", 2)), n.repeatEdgePixels = e(t, "repeat_edge_pixels", !1), n;
		},
		noise: (e) => new d(r(e, "noise", .5), "seed" in e ? r(e, "seed", 0) : void 0),
		color_matrix: (e) => {
			let t = new u();
			t.alpha = i(r(e, "alpha", 1));
			let { matrix: n = "" } = e;
			if (n) {
				let e = n.split(","), r = e.length;
				if (r !== 20) throw `matrix の個数（${String(r)}）が 20 ではありません`;
				for (let n = 0; n < r; ++n) t.matrix[n] = i(e[n]);
			} else t.matrix[0] = i(r(e, "rtor", 1)), t.matrix[1] = i(r(e, "gtor", 0)), t.matrix[2] = i(r(e, "btor", 0)), t.matrix[3] = i(r(e, "ator", 0)), t.matrix[4] = i(r(e, "pr", 0)), t.matrix[5] = i(r(e, "rtog", 0)), t.matrix[6] = i(r(e, "gtog", 1)), t.matrix[7] = i(r(e, "btog", 0)), t.matrix[8] = i(r(e, "atog", 0)), t.matrix[9] = i(r(e, "pg", 0)), t.matrix[10] = i(r(e, "rtob", 0)), t.matrix[11] = i(r(e, "gtob", 0)), t.matrix[12] = i(r(e, "btob", 1)), t.matrix[13] = i(r(e, "atob", 0)), t.matrix[14] = i(r(e, "pb", 0)), t.matrix[15] = i(r(e, "rtoa", 0)), t.matrix[16] = i(r(e, "gtoa", 0)), t.matrix[17] = i(r(e, "btoa", 0)), t.matrix[18] = i(r(e, "atoa", 1)), t.matrix[19] = i(r(e, "pa", 0));
			return t;
		},
		black_and_white: o.#e((t, n) => t.blackAndWhite(e(n, "multiply", !1))),
		brightness: o.#e((t, n) => t.brightness(r(n, "b", .5), e(n, "multiply", !1))),
		browni: o.#e((t, n) => t.browni(e(n, "multiply", !0))),
		color_tone: o.#e((t, n) => t.colorTone(r(n, "desaturation", .5), r(n, "toned", .5), r(n, "light_color", 0xffe580), r(n, "dark_color", 0xffe580), e(n, "multiply", !1))),
		contrast: o.#e((t, n) => t.contrast(r(n, "amount", .5), e(n, "multiply", !1))),
		grayscale: o.#e((t, n) => t.grayscale(r(n, "scale", .5), e(n, "multiply", !1))),
		hue: o.#e((t, n) => t.hue(r(n, "f_rotation", 90), e(n, "multiply", !1))),
		kodachrome: o.#e((t, n) => t.kodachrome(e(n, "multiply", !0))),
		lsd: o.#e((t, n) => t.lsd(e(n, "multiply", !1))),
		negative: o.#e((t, n) => t.negative(e(n, "multiply", !1))),
		night: o.#e((t, n) => t.night(r(n, "intensity", .5), e(n, "multiply", !1))),
		polaroid: o.#e((t, n) => t.polaroid(e(n, "multiply", !1))),
		predator: o.#e((t, n) => t.predator(r(n, "amount", .5), e(n, "multiply", !1))),
		saturate: o.#e((t, n) => t.saturate(r(n, "amount", .5), e(n, "multiply", !1))),
		sepia: o.#e((t, n) => t.sepia(e(n, "multiply", !1))),
		technicolor: o.#e((t, n) => t.technicolor(e(n, "multiply", !0))),
		tint: o.#e((t, n) => t.tint(r(n, "f_color", 8947848), e(n, "multiply", !1))),
		to_bgr: o.#e((t, n) => t.toBGR(e(n, "multiply", !1))),
		vintage: o.#e((t, n) => t.vintage(e(n, "multiply", !0)))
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
		e instanceof s && (e.blendMode = r);
		for (let t of e.children) t instanceof s && (t.blendMode = r);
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
	clearLay(t) {
		this.ctn.alpha = 1, this.ctn.blendMode = a.NORMAL, this.ctn.pivot.set(0, 0), this.ctn.angle = 0, this.ctn.scale.set(1, 1), e(t, "clear_filter", !1) && (this.ctn.filters = null, this.aFltHArg = []);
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
	static setXY(e, i, a, c = !1, s = !1) {
		if (i.pos) {
			o.setXYByPos(e, i.pos, a);
			return;
		}
		let { b_width: l, b_height: u } = o.#r(e, a), d = a.x;
		"left" in i ? (d = r(i, "left", 0)) > -1 && d < 1 && (d *= n.stageW) : "center" in i ? ((d = r(i, "center", 0)) > -1 && d < 1 && (d *= n.stageW), d -= (s ? l / 3 : l) / 2) : "right" in i ? ((d = r(i, "right", 0)) > -1 && d < 1 && (d *= n.stageW), d -= s ? l / 3 : l) : "s_right" in i && ((d = r(i, "s_right", 0)) > -1 && d < 1 && (d *= n.stageW), d = n.stageW - d - (s ? l / 3 : l)), a.x = t(a.scale.x < 0 ? d + (s ? l / 3 : l) : d);
		let f = a.y;
		"top" in i ? (f = r(i, "top", 0)) > -1 && f < 1 && (f *= n.stageH) : "middle" in i ? ((f = r(i, "middle", 0)) > -1 && f < 1 && (f *= n.stageH), f -= u / 2) : "bottom" in i ? ((f = r(i, "bottom", 0)) > -1 && f < 1 && (f *= n.stageH), f -= u) : "s_bottom" in i && ((f = r(i, "s_bottom", 0)) > -1 && f < 1 && (f *= n.stageH), f = n.stageH - f - u), a.y = t(a.scale.y < 0 ? f + u : f), c && ("left" in i || "center" in i || "right" in i || "s_right" in i || "top" in i || "middle" in i || "bottom" in i || "s_bottom" in i || o.setXYByPos(e, "c", a));
	}
	static setXYByPos(e, r, i) {
		if (r === "stay") return;
		let { b_width: a, b_height: c } = o.#r(e, i), s;
		s = !r || r === "c" ? n.stageW * .5 : r === "r" ? n.stageW - a * .5 : r === "l" ? a * .5 : t(r), i.x = t(s - a * .5), i.y = n.stageH - c, i.scale.x < 0 && (i.x += a), i.scale.y < 0 && (i.y += c);
	}
	static setXYCenter(e) {
		let t = e.getBounds();
		e.x = (n.stageW - t.width) * .5, e.y = (n.stageH - t.height) * .5;
	}
};
export { f as t };

//# sourceMappingURL=Layer.js.map