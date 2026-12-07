import { _ as e, l as t, m as n, s as r } from "./CmnLib.js";
import { t as i } from "./SpritesMng.js";
import { t as a } from "./Layer.js";
import { _ as o, a as s, c, h as l, o as u, p as d } from "./EventListenerCtn.js";
// src/sn/Button.ts
var f = class f extends l {
	hArg;
	evtMng;
	resolve;
	canFocus;
	static fontFamily = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif";
	static #e = (e, t) => {};
	static #t = (e, t, n, r) => {};
	static init(e) {
		e.oCfg.debug.masume && (f.#e = (e, t) => e.addChild(new c().beginFill(8926088, .2).lineStyle(1, 8926088, 1).drawRect(t.x, t.y, t.width, t.height).endFill()), f.#t = (e, t, n, r) => e.addChild(new c().beginFill(8926088, .2).lineStyle(1, 8926088, 1).drawRect(t.x, t.y, n, r).endFill()));
	}
	static #n(e, t, r) {
		let i = t[r];
		if (!i) return;
		let a;
		try {
			a = JSON.parse(i);
		} catch (e) {
			throw e instanceof SyntaxError ? Error(n(t, r, e.message)) : "fn:Button.ts " + r;
		}
		for (let [t, n] of Object.entries(a)) e[t] = n;
		return a;
	}
	setText(e) {}
	getBtnBounds = () => this.#r;
	#r = new o();
	#i = new i();
	#a;
	constructor(n, o, c, l) {
		if (super(), this.hArg = n, this.evtMng = o, this.resolve = c, this.canFocus = l, this.#a = {
			type: "pic",
			enabled: r(n, "enabled", !0),
			x: this.x = e(n.left ?? 0),
			y: this.y = e(n.top ?? 0),
			rotation: this.angle = t(n, "rotation", this.angle),
			pivot_x: this.pivot.x = t(n, "pivot_x", this.pivot.x),
			pivot_y: this.pivot.y = t(n, "pivot_y", this.pivot.y),
			scale_x: this.scale.x = t(n, "scale_x", this.scale.x),
			scale_y: this.scale.y = t(n, "scale_y", this.scale.y),
			alpha: 1,
			text: "",
			b_pic: "",
			width: 0,
			height: 0
		}, this.getBtnBounds = () => (this.#r.x = this.#a.x, this.#r.y = this.#a.y, this.#r), this.#a.enabled && o.button(n, this, () => this.normal(), () => this.#s(), () => this.#c()), n.pic) {
			this.#a.type = "pic", this.#i = new i(n.pic, this, (e) => {
				this.#l(e), this.#r.width = e.width * this.#a.scale_x, this.#r.height = e.height * this.#a.scale_y;
			}, (e) => c());
			return;
		}
		if (!n.text) throw "textまたはpic属性は必須です";
		let d = t(n, "height", 30), p = new u({
			align: "center",
			dropShadow: !0,
			dropShadowAlpha: .7,
			dropShadowColor: "white",
			dropShadowBlur: 7,
			dropShadowDistance: 0,
			fill: this.#a.enabled ? "black" : "gray",
			fontFamily: f.fontFamily,
			fontSize: d,
			padding: 5
		}), m = f.#n(p, n, "style");
		m && (this.#a = {
			...this.#a,
			...m
		});
		let h = new s(n.text ?? "", p);
		h.alpha = t(n, "alpha", h.alpha), h.width = t(n, "width", 100), h.height = n.height = d, this.setText = (e) => {
			h.text = e;
		}, this.#a = {
			...this.#a,
			type: "text",
			alpha: h.alpha,
			text: h.text,
			width: h.width,
			height: h.height
		};
		let g = !1;
		if (this.#a.width = this.width, this.#a.height = this.height, n.b_pic && (this.#a.b_pic = n.b_pic, this.#i = new i(n.b_pic, this, (e) => {
			this.#o(e, h), this.#a.width = this.width, this.#a.height = this.height;
		}, (e) => {
			a.setBlendmode(this, n), e && c();
		}), g = this.#i.ret), this.addChild(h), this.#r.width = h.width, this.#r.height = h.height, n.b_pic || a.setBlendmode(this, n), f.#e(this, h), !this.#a.enabled) {
			g || c();
			return;
		}
		let _ = p.clone();
		f.#n(_, n, "style_hover") || (_.fill = "white");
		let v = _.clone();
		f.#n(v, n, "style_clicked") || (v.dropShadow = !1), this.normal = () => {
			h.style = p;
		}, this.#s = () => l() ? (h.style = _, !0) : !1, this.#c = () => {
			h.style = v;
		}, g || c();
	}
	destroy() {
		this.normal = () => {}, this.#s = () => !1, this.#c = () => {}, this.evtMng.unButton(this), this.#i.destroy(), super.destroy();
	}
	makeDesignCast(e) {}
	showDesignCast() {}
	cvsResize() {}
	#o(e, t) {
		this.setChildIndex(e, 0), e.alpha = t.alpha, e.setTransform(t.x, t.y, 1, 1, t.rotation, 0, 0, (e.width - t.width) / 2, (e.height - t.height) / 2), e.name = t.name;
	}
	normal = () => {};
	#s = () => !1;
	#c = () => {};
	#l(n) {
		this.#a.alpha = n.alpha = t(this.hArg, "alpha", n.alpha);
		let r = n.width / 3, i = this.#a.enabled ? r : n.width, a = n.height, s = n.texture.baseTexture, c = new d(s, new o(0, 0, r, a)), l = new d(s, new o(r, 0, r, a)), u = new d(s, new o(r * 2, 0, r, a)), p = () => {
			n.texture = c;
		};
		this.#a.enabled && p(), this.normal = p, this.#s = () => this.canFocus() ? (n.texture = u, !0) : !1, this.#c = () => {
			n.texture = l;
		}, "width" in this.hArg ? (this.#a.width = e(this.hArg.width), this.scale.x *= this.#a.width / i) : this.#a.width = i, "height" in this.hArg ? (this.#a.height = e(this.hArg.height), this.scale.y *= this.#a.height / a) : this.#a.height = a, f.#t(this, n, i, a);
	}
};
export { f as Button };

//# sourceMappingURL=Button.js.map