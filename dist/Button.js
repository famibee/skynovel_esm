import { c as e, h as t, u, v } from "./CmnLib.js";
import { t as i } from "./SpritesMng.js";
import { t as s } from "./Layer.js";
import { _, a, c, h, o, p } from "./EventListenerCtn.js";
// src/sn/Button.ts
var f = class f extends h {
	hArg;
	evtMng;
	resolve;
	canFocus;
	static fontFamily = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif";
	static #e = (e, t) => {};
	static #t = (e, t, u, v) => {};
	static init(e) {
		e.oCfg.debug.masume && (f.#e = (e, t) => e.addChild(new c().beginFill(8926088, .2).lineStyle(1, 8926088, 1).drawRect(t.x, t.y, t.width, t.height).endFill()), f.#t = (e, t, u, v) => e.addChild(new c().beginFill(8926088, .2).lineStyle(1, 8926088, 1).drawRect(t.x, t.y, u, v).endFill()));
	}
	static #n(e, u, v) {
		let i = u[v], s;
		if (i) {
			try {
				s = JSON.parse(i);
			} catch (e) {
				throw e instanceof SyntaxError ? Error(t(u, v, e.message), { cause: e }) : "fn:Button.ts " + v;
			}
			return Object.assign(e, s), s;
		}
	}
	setText(e) {}
	getBtnBounds = () => this.#r;
	#r = new _();
	#i = new i();
	#a;
	constructor(t, _, c, h) {
		if (super(), this.hArg = t, this.evtMng = _, this.resolve = c, this.canFocus = h, this.#a = {
			type: "pic",
			enabled: e(t, "enabled", !0),
			x: this.x = v(t.left ?? 0),
			y: this.y = v(t.top ?? 0),
			rotation: this.angle = u(t, "rotation", this.angle),
			pivot_x: this.pivot.x = u(t, "pivot_x", this.pivot.x),
			pivot_y: this.pivot.y = u(t, "pivot_y", this.pivot.y),
			scale_x: this.scale.x = u(t, "scale_x", this.scale.x),
			scale_y: this.scale.y = u(t, "scale_y", this.scale.y),
			alpha: 1,
			text: "",
			b_pic: "",
			width: 0,
			height: 0
		}, this.getBtnBounds = () => (this.#r.x = this.#a.x, this.#r.y = this.#a.y, this.#r), this.#a.enabled && _.button(t, this, () => this.normal(), () => this.#s(), () => this.#c()), t.pic) {
			this.#a.type = "pic", this.#i = new i(t.pic, this, (e) => {
				this.#l(e), this.#r.width = e.width * this.#a.scale_x, this.#r.height = e.height * this.#a.scale_y;
			}, (e) => c());
			return;
		}
		if (!t.text) throw "textまたはpic属性は必須です";
		let p = u(t, "height", 30), d = new o({
			align: "center",
			dropShadow: !0,
			dropShadowAlpha: .7,
			dropShadowColor: "white",
			dropShadowBlur: 7,
			dropShadowDistance: 0,
			fill: this.#a.enabled ? "black" : "gray",
			fontFamily: f.fontFamily,
			fontSize: p,
			padding: 5
		}), m = f.#n(d, t, "style");
		m && (this.#a = {
			...this.#a,
			...m
		});
		let l = new a(t.text ?? "", d);
		l.alpha = u(t, "alpha", l.alpha), l.width = u(t, "width", 100), l.height = t.height = p, this.setText = (e) => {
			l.text = e;
		}, this.#a = {
			...this.#a,
			type: "text",
			alpha: l.alpha,
			text: l.text,
			width: l.width,
			height: l.height
		};
		let g = !1;
		if (this.#a.width = this.width, this.#a.height = this.height, t.b_pic && (this.#a.b_pic = t.b_pic, this.#i = new i(t.b_pic, this, (e) => {
			this.#o(e, l), this.#a.width = this.width, this.#a.height = this.height;
		}, (e) => {
			s.setBlendmode(this, t), e && c();
		}), g = this.#i.ret), this.addChild(l), this.#r.width = l.width, this.#r.height = l.height, t.b_pic || s.setBlendmode(this, t), f.#e(this, l), !this.#a.enabled) {
			g || c();
			return;
		}
		let n = d.clone();
		f.#n(n, t, "style_hover") || (n.fill = "white");
		let r = n.clone();
		f.#n(r, t, "style_clicked") || (r.dropShadow = !1), this.normal = () => {
			l.style = d;
		}, this.#s = () => h() ? (l.style = n, !0) : !1, this.#c = () => {
			l.style = r;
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
	#l(e) {
		this.#a.alpha = e.alpha = u(this.hArg, "alpha", e.alpha);
		let t = e.width / 3, i = this.#a.enabled ? t : e.width, s = e.height, a = e.texture.baseTexture, c = new p(a, new _(0, 0, t, s)), h = new p(a, new _(t, 0, t, s)), o = new p(a, new _(t * 2, 0, t, s)), d = () => {
			e.texture = c;
		};
		this.#a.enabled && d(), this.normal = d, this.#s = () => this.canFocus() ? (e.texture = o, !0) : !1, this.#c = () => {
			e.texture = h;
		}, "width" in this.hArg ? (this.#a.width = v(this.hArg.width), this.scale.x *= this.#a.width / i) : this.#a.width = i, "height" in this.hArg ? (this.#a.height = v(this.hArg.height), this.scale.y *= this.#a.height / s) : this.#a.height = s, f.#t(this, e, i, s);
	}
};
export { f as Button };

//# sourceMappingURL=Button.js.map