import { _ as e, l as t, m as n, s } from "./CmnLib.js";
import { t as i } from "./SpritesMng.js";
import { t as r } from "./Layer.js";
import { _, a, c, h, o, p } from "./EventListenerCtn.js";
// src/sn/Button.ts
var f = class f extends h {
	hArg;
	evtMng;
	resolve;
	canFocus;
	static fontFamily = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif";
	static #e = (e, t) => {};
	static #t = (e, t, n, s) => {};
	static init(e) {
		e.oCfg.debug.masume && (f.#e = (e, t) => e.addChild(new c().beginFill(8926088, .2).lineStyle(1, 8926088, 1).drawRect(t.x, t.y, t.width, t.height).endFill()), f.#t = (e, t, n, s) => e.addChild(new c().beginFill(8926088, .2).lineStyle(1, 8926088, 1).drawRect(t.x, t.y, n, s).endFill()));
	}
	static #n(e, t, s) {
		let i = t[s], r;
		if (i) {
			try {
				r = JSON.parse(i);
			} catch (e) {
				throw e instanceof SyntaxError ? Error(n(t, s, e.message), { cause: e }) : "fn:Button.ts " + s;
			}
			return Object.assign(e, r), r;
		}
	}
	setText(e) {}
	getBtnBounds = () => this.#r;
	#r = new _();
	#i = new i();
	#a;
	constructor(n, _, c, h) {
		if (super(), this.hArg = n, this.evtMng = _, this.resolve = c, this.canFocus = h, this.#a = {
			type: "pic",
			enabled: s(n, "enabled", !0),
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
		}, this.getBtnBounds = () => (this.#r.x = this.#a.x, this.#r.y = this.#a.y, this.#r), this.#a.enabled && _.button(n, this, () => this.normal(), () => this.#s(), () => this.#c()), n.pic) {
			this.#a.type = "pic", this.#i = new i(n.pic, this, (e) => {
				this.#l(e), this.#r.width = e.width * this.#a.scale_x, this.#r.height = e.height * this.#a.scale_y;
			}, (e) => c());
			return;
		}
		if (!n.text) throw "textまたはpic属性は必須です";
		let p = t(n, "height", 30), d = new o({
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
		}), m = f.#n(d, n, "style");
		m && (this.#a = {
			...this.#a,
			...m
		});
		let l = new a(n.text ?? "", d);
		l.alpha = t(n, "alpha", l.alpha), l.width = t(n, "width", 100), l.height = n.height = p, this.setText = (e) => {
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
		if (this.#a.width = this.width, this.#a.height = this.height, n.b_pic && (this.#a.b_pic = n.b_pic, this.#i = new i(n.b_pic, this, (e) => {
			this.#o(e, l), this.#a.width = this.width, this.#a.height = this.height;
		}, (e) => {
			r.setBlendmode(this, n), e && c();
		}), g = this.#i.ret), this.addChild(l), this.#r.width = l.width, this.#r.height = l.height, n.b_pic || r.setBlendmode(this, n), f.#e(this, l), !this.#a.enabled) {
			g || c();
			return;
		}
		let u = d.clone();
		f.#n(u, n, "style_hover") || (u.fill = "white");
		let v = u.clone();
		f.#n(v, n, "style_clicked") || (v.dropShadow = !1), this.normal = () => {
			l.style = d;
		}, this.#s = () => h() ? (l.style = u, !0) : !1, this.#c = () => {
			l.style = v;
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
		let s = n.width / 3, i = this.#a.enabled ? s : n.width, r = n.height, a = n.texture.baseTexture, c = new p(a, new _(0, 0, s, r)), h = new p(a, new _(s, 0, s, r)), o = new p(a, new _(s * 2, 0, s, r)), d = () => {
			n.texture = c;
		};
		this.#a.enabled && d(), this.normal = d, this.#s = () => this.canFocus() ? (n.texture = o, !0) : !1, this.#c = () => {
			n.texture = h;
		}, "width" in this.hArg ? (this.#a.width = e(this.hArg.width), this.scale.x *= this.#a.width / i) : this.#a.width = i, "height" in this.hArg ? (this.#a.height = e(this.hArg.height), this.scale.y *= this.#a.height / r) : this.#a.height = r, f.#t(this, n, i, r);
	}
};
export { f as Button };

//# sourceMappingURL=Button.js.map