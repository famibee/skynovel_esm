import { i as e, l as t, r as n, s as r, t as i } from "./CmnLib.js";
import { t as a } from "./EventListenerCtn.js";
import { m as o } from "./pixi.js";
// node_modules/motion-utils/dist/es/array.mjs
function s(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function c(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var l = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function u(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var d = () => {}, f = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (d = (e, t, n) => {
	!e && typeof console < "u" && console.warn(u(t, n));
}, f = (e, t, n) => {
	if (!e) throw Error(u(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var p = {}, m = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), h = (e) => typeof e == "object" && !!e, g = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function _(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/motion-utils/dist/es/noop.mjs
var v = /* @__NO_SIDE_EFFECTS__ */ (e) => e, y = (...e) => e.reduce((e, t) => (n) => t(e(n))), b = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, x = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return s(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		c(this.subscriptions, e);
	}
	notify(e, t, n) {
		let r = this.subscriptions.length;
		if (r) {
			if (r === 1) this.subscriptions[0](e, t, n);
			else for (let i = 0; i < r; i++) {
				let r = this.subscriptions[i];
				r && r(e, t, n);
			}
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}, S = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, C = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, w = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, T = /* @__PURE__ */ new Set();
function ee(e, t, n) {
	e || T.has(t) || (console.warn(u(t, n)), T.add(t));
}
// node_modules/motion-utils/dist/es/wrap.mjs
var te = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, E = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function ne(e, t, n, r) {
	return e === t && n === r ? v : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = E(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (E(s + 1e-7, e, n) - i - r);
		}
		return E(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var re = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ie = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), ae = /*@__PURE__*/ ne(.33, 1.53, .69, .99), oe = /*@__PURE__*/ ie(ae), se = /*@__PURE__*/ re(oe), ce = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * oe(e) : .5 * (2 - 2 ** (-10 * (e - 1))), D = (e) => 1 - Math.sin(Math.acos(e)), le = /* @__PURE__ */ ie(D), ue = /* @__PURE__ */ re(D), de = /*@__PURE__*/ ne(.42, 0, 1, 1), fe = /*@__PURE__*/ ne(0, 0, .58, 1), pe = /*@__PURE__*/ ne(.42, 0, .58, 1), me = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function he(e, t) {
	return /* @__PURE__ */ me(e) ? e[te(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var ge = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", _e = {
	linear: v,
	easeIn: de,
	easeInOut: pe,
	easeOut: fe,
	circIn: D,
	circInOut: ue,
	circOut: le,
	backIn: oe,
	backInOut: se,
	backOut: ae,
	anticipate: ce
}, ve = (e) => typeof e == "string", ye = (e) => {
	if (/* @__PURE__ */ ge(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && f(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ ne(t, n, r, i);
	}
	return ve(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && f(_e[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), _e[e]) : e;
}, O = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, be;
function xe() {
	be = void 0;
}
var k = {
	now: () => (be === void 0 && k.set(O.isProcessing || p.useManualTiming ? O.timestamp : performance.now()), be),
	set: (e) => {
		be = e, queueMicrotask(xe);
	}
}, A = (e) => Math.round(e * 1e5) / 1e5, Se = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), Ce = (e) => Se(e) ? we.test(e.split("/*")[0].trim()) : !1, we = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Te(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var j = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, Ee = {
	...j,
	transform: (e) => l(0, 1, e)
}, De = {
	...j,
	default: 1
}, Oe = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
// node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
function ke(e) {
	return e == null;
}
// node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var Ae = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, je = (e, t) => (n) => !!(typeof n == "string" && Ae.test(n) && n.startsWith(e) || t && !ke(n) && Object.prototype.hasOwnProperty.call(n, t)), Me = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(Oe);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, Ne = (e) => l(0, 255, e), Pe = {
	...j,
	transform: (e) => Math.round(Ne(e))
}, M = {
	test: /*@__PURE__*/ je("rgb", "red"),
	parse: /*@__PURE__*/ Me("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + Pe.transform(e) + ", " + Pe.transform(t) + ", " + Pe.transform(n) + ", " + A(Ee.transform(r)) + ")"
}, Fe = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function Ie(e) {
	let t = e.length > 5 ? 2 : 1, n = Fe(e, 3, t);
	return {
		red: parseInt(Fe(e, 0, t), 16),
		green: parseInt(Fe(e, 1, t), 16),
		blue: parseInt(Fe(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var Le = {
	test: /*@__PURE__*/ je("#"),
	parse: Ie,
	transform: M.transform
}, Re = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), N = /*@__PURE__*/ Re("deg"), P = /*@__PURE__*/ Re("%"), F = /*@__PURE__*/ Re("px"), ze = /*@__PURE__*/ Re("vh"), Be = /*@__PURE__*/ Re("vw"), Ve = {
	...P,
	parse: (e) => P.parse(e) / 100,
	transform: (e) => P.transform(e * 100)
}, I = {
	test: /*@__PURE__*/ je("hsl", "hue"),
	parse: /*@__PURE__*/ Me("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + P.transform(A(t)) + ", " + P.transform(A(n)) + ", " + A(Ee.transform(r)) + ")"
}, L = {
	test: (e) => M.test(e) || Le.test(e) || I.test(e),
	parse: (e) => M.test(e) ? M.parse(e) : I.test(e) ? I.parse(e) : Le.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? M.transform(e) : I.transform(e),
	getAnimatableNone: (e) => {
		let t = L.parse(e);
		return t.alpha = 0, L.transform(t);
	}
}, He = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, Ue = /*@__PURE__*/ new RegExp(Oe.source), We = /*@__PURE__*/ new RegExp(He.source, "i");
function Ge(e) {
	return isNaN(e) && typeof e == "string" && (Ue.test(e) || We.test(e));
}
var Ke = "number", qe = "color", Je = "var", Ye = "var(", Xe = "${}", Ze = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function Qe(e) {
	let t = e.toString();
	return Ue.test(t) || We.test(t);
}
function $e(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(Ze, (e) => (L.test(e) ? (r.color.push(a), i.push(qe), n.push(L.parse(e))) : e.startsWith(Ye) ? (r.var.push(a), i.push(Je), n.push(e)) : (r.number.push(a), i.push(Ke), n.push(parseFloat(e))), ++a, Xe)).split(Xe),
		indexes: r,
		types: i
	};
}
function et(e) {
	return $e(e).values;
}
function tt({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === Ke ? A(r[a]) : e === qe ? L.transform(r[a]) : r[a];
		}
		return i;
	};
}
function nt(e) {
	return tt($e(e));
}
var rt = (e) => typeof e == "number" ? 0 : L.test(e) ? L.getAnimatableNone(e) : e, it = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : rt(e);
function at(e) {
	let t = $e(e);
	return tt(t)(t.values.map((e, n) => it(e, t.split[n])));
}
var R = {
	test: Ge,
	parse: et,
	createTransformer: nt,
	getAnimatableNone: at
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function ot(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function st({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = ot(s, r, e + 1 / 3), a = ot(s, r, e), o = ot(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function ct(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var z = (e, t, n) => e + (t - e) * n, lt = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, ut = [
	Le,
	M,
	I
], dt = (e) => ut.find((t) => t.test(e));
function ft(e) {
	let t = dt(e);
	if (!t) return process.env.NODE_ENV !== "production" && d(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === I && (n = st(n)), n;
}
var pt = (e, t) => {
	let n = ft(e), r = ft(t);
	if (!n || !r) return ct(e, t);
	let i = { ...n };
	return (e) => (i.red = lt(n.red, r.red, e), i.green = lt(n.green, r.green, e), i.blue = lt(n.blue, r.blue, e), i.alpha = z(n.alpha, r.alpha, e), M.transform(i));
}, mt = /* @__PURE__ */ new Set(["none", "hidden"]);
function ht(e, t) {
	return mt.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function gt(e, t) {
	return (n) => z(e, t, n);
}
function _t(e) {
	return typeof e == "number" ? gt : typeof e == "string" ? Ce(e) ? ct : L.test(e) ? pt : xt : Array.isArray(e) ? vt : typeof e == "object" ? L.test(e) ? pt : yt : ct;
}
function vt(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => _t(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function yt(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = _t(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function bt(e, t) {
	let n = [], r = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < t.values.length; i++) {
		let a = t.types[i], o = e.indexes[a][r[a]], s = e.values[o] ?? 0;
		n[i] = s, r[a]++;
	}
	return n;
}
var xt = (e, t) => {
	let n = $e(e), r = $e(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? mt.has(e) && !r.values.length || mt.has(t) && !n.values.length ? ht(e, t) : y(vt(bt(n, r), r.values), tt(r)) : (process.env.NODE_ENV !== "production" && d(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), ct(e, t));
}, St = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Ct(e, t) {
	let n = St.exec(e);
	if (!n) return;
	let r = St.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => A(z(a, o, e)) + i;
}
function wt(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return z(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = Ct(e, t);
		if (n) return n;
	}
	return _t(e)(e, t);
}
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var Tt = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
// node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function Et(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	};
	function c(t) {
		o.has(t) && (n.add(t), e()), (a = t)(s);
	}
	let l = {
		schedule: (e, i = !1, s = !1) => {
			let c = s && r, l = c ? t : n;
			return i && o.add(e), c && e !== a && l.delete(e), l.add(e), e;
		},
		cancel: (e) => {
			n.delete(e), o.delete(e);
		},
		process: (e) => {
			if (s = e, r) {
				i = !0;
				return;
			}
			r = !0;
			let o = t;
			t = n, n = o, t.forEach(c), t.clear(), a = void 0, r = !1, i && (i = !1, l.process(e));
		}
	};
	return l;
}
// node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var Dt = 40;
function Ot(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = Tt.reduce((e, t) => (e[t] = Et(a), e), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: m, postRender: h } = o, g = () => {
		let a = p.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Dt), 1)), n.timestamp = o, n.isProcessing = !0, s.process(n), c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), m.process(n), h.process(n), n.isProcessing = !1, r && t && (i = !1, e(g));
	}, _ = () => {
		r = !0, i = !0, n.isProcessing || e(g);
	};
	return {
		schedule: Tt.reduce((e, t) => {
			let n = o[t];
			return e[t] = (e, t = !1, i = !1) => (r || _(), n.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < Tt.length; t++) o[Tt[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: B, cancel: kt, steps: At } = /* @__PURE__ */ Ot(typeof requestAnimationFrame < "u" ? requestAnimationFrame : v, !0, O), jt = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => B.update(t, e),
		stop: () => kt(t),
		now: () => O.isProcessing ? O.timestamp : k.now()
	};
}, Mt = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, Nt = 2e4;
function Pt(e, t = 50, n = Nt, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function Ft(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(Pt(o), Nt);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ C(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var It = 100, Lt = 10, Rt = 1, zt = 800, Bt = .3, Vt = .3, Ht = .01, Ut = 2, Wt = .005, Gt = .5, Kt = .01, qt = 10, Jt = .05, Yt = (e) => e < 0 ? 1 / Math.max(1 + e, Jt) : Math.max(1 - e, Jt);
function Xt(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return $t((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function Zt(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var Qt = 12;
function $t(e, t, n) {
	let r = n;
	for (let n = 1; n < Qt; n++) r -= e(r) / t(r);
	return r;
}
var en = .001;
function tn({ duration: e = zt, bounce: t = Bt }) {
	let n, r;
	process.env.NODE_ENV !== "production" && d(e <= /* @__PURE__ */ S(qt), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = Yt(t);
	e = l(Kt, qt, /* @__PURE__ */ C(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = Zt(t, i), o = Math.exp(-r);
		return en - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = Zt(t * t, i);
		return (-n(t) + en > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = $t(n, r, a), s = o * Xt(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ S(e)
	};
}
var nn = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function rn(e, t) {
	if (nn(e, t)) return e;
	process.env.NODE_ENV !== "production" && d(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function an(e) {
	let t = rn(e.stiffness), n = rn(e.damping, !0), r = rn(e.mass), i = {
		...e,
		stiffness: t ?? It,
		damping: n ?? Lt,
		mass: r ?? Rt,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = Yt(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * Xt(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, tn(i)), i.isResolvedFromDuration = !0;
		nn(i.stiffness) && nn(i.damping, !0) || (i.stiffness = It, i.damping = Lt);
	}
	return i;
}
function on(e = Vt, t = Bt) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = an({ ...n }), f = (e) => u ? 0 : -/* @__PURE__ */ C(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ C(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? Ht : Ut), g.restDelta = n.restDelta || (e ? Wt : Gt);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = Zt(m, p), t = {
			A: 0,
			sinC: 0,
			cosC: 0,
			t: -1,
			env: 0,
			sin: 0,
			cos: 0
		};
		b = () => {
			t.A = (g.velocity + h * g.delta) / e, t.sinC = h * t.A + g.delta * e, t.cosC = h * g.delta - t.A * e;
		};
		let n = (n) => {
			n !== t.t && (t.t = n, t.env = Math.exp(-h * n), t.sin = Math.sin(e * n), t.cos = Math.cos(e * n));
		};
		v = (e) => (n(e), g.target - t.env * (t.A * t.sin + g.delta * t.cos)), y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos));
	} else if (p === 1) {
		v = (e) => g.target - Math.exp(-m * e) * (g.delta + (g.velocity + m * g.delta) * e);
		let e = { C: 0 };
		b = () => {
			e.C = g.velocity + m * g.delta;
		}, y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity);
	} else {
		let e = m * Math.sqrt(p * p - 1), t = h - e, n = h + e, r = e < 1 || d ? 1e400 : 300 / e, i = (e, t) => Math.exp(t > r ? (h - e) * r - h * t : -e * t), a = {
			S: 0,
			F: 0
		};
		b = () => {
			let t = (g.velocity + h * g.delta) / e;
			a.S = (g.delta + t) / 2, a.F = (g.delta - t) / 2;
		}, v = (e) => g.target - a.S * i(t, e) - a.F * i(n, e), y = (e) => t * a.S * i(t, e) + n * a.F * i(n, e);
	}
	b();
	let x = u && l || null, w = {
		calculatedDuration: x,
		retarget: (e, t) => {
			g.target = e[e.length - 1], g.delta = g.target - e[0], g.velocity = f(t), n.restSpeed && n.restDelta || _(), w.calculatedDuration = x, a.done = !1, b();
		},
		velocity: (e) => /* @__PURE__ */ S(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ S(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(Pt(w), Nt), t = Mt((t) => w.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return w;
}
var sn = /* @__PURE__ */ Object.assign(on, { applyToOptions: (e) => {
	let t = Ft(e, 100, on);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ S(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function cn({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = sn({
			keyframes: [f.value, m(f.value)],
			velocity: -v(e) / r * 1e3,
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return S(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !x && b === void 0 && (t = !0, y(e), S(e)), b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f);
		}
	};
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function ln(e, t, n) {
	let r = [], i = p.mix || wt, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = y(Array.isArray(t) ? t[o] || v : t, a)), r.push(a);
	}
	return r;
}
function un(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && f(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = ln(t, r, i), c = s.length, u = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ b(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => u(l(e[0], e[a - 1], t)) : u;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function dn(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ b(0, t, r);
		e.push(z(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function V(e) {
	let t = [0];
	return dn(t, e.length - 1), t;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function fn(e, t) {
	return e.map((e) => e * t);
}
// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function pn(e, t) {
	return e.map(() => t || pe).splice(0, e.length - 1);
}
function H({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
	let a = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ me(r) ? r.map(ye) : ye(r) || pe, s = {
		done: !1,
		value: t[0]
	}, c = -1;
	if (!a) {
		for (let e = 1; e < t.length; e++) if (t[e] !== t[e - 1]) {
			if (c >= 0) {
				c = -2;
				break;
			}
			c = e - 1;
		}
	}
	if (c >= 0) {
		let r = n && n.length === t.length ? n : V(t), i = r[c] * e, a = r[c + 1] * e, l = t[c], u = t[c + 1], d = Array.isArray(o) ? o[c] : o, f = (p.mix || wt)(l, u), m = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < i ? f(0) : c < m && (t >= a || !e) ? typeof u == "number" ? u : f(1) : f(d(t >= a || !e ? 1 : t <= i ? 0 : (t - i) / (a - i))), s.done = t >= e, s)
		};
	}
	let l = un(fn(n && n.length === t.length ? n : V(t), e), t, {
		ease: Array.isArray(o) ? o : pn(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = l(t), s.done = t >= e, s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var mn = 5;
function hn(e, t, n) {
	let r = Math.max(t - mn, 0);
	return /* @__PURE__ */ w(n - e(r), t - r);
}
function gn(e, t, n = 0) {
	return t <= 0 ? n : e.velocity ? e.velocity(t) : hn((t) => e.next(t).value, t, e.next(t).value);
}
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function _n(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var vn = {
	decay: cn,
	inertia: cn,
	tween: H,
	keyframes: H,
	spring: sn
};
function yn(e) {
	typeof e.type == "string" && (e.type = vn[e.type]);
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var bn = 40, xn = (e, t) => t - e > bn && !p.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function Sn(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: k.now(),
		frameTimestamp: O.timestamp,
		frameIsProcessing: O.isProcessing
	};
}
function Cn(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...Sn("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var wn = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		}), this._finished;
	}
	updateFinished() {
		this._finished = this._resolve = void 0, this.isResolved = !1;
	}
	notifyFinished() {
		this.isResolved = !0, this._resolve?.();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, Tn = (e) => e / 100, En = (e) => Math.round(e * 1e4) / 1e4, U = class extends wn {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options, t = k.now();
			e && e.updatedAt !== t && this.tick(e.updatedAt = t), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), Cn(this, this.options);
	}
	initAnimation() {
		let { options: e } = this;
		yn(e);
		let { type: t = H, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || H;
		process.env.NODE_ENV !== "production" && s !== H && f(o.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${o}`, "spring-two-frames"), this.mixKeyframes = void 0, s !== H && typeof o[0] != "number" && (this.mixKeyframes = y(Tn, e.mixer?.(o[0], o[1]) || wt(o[0], o[1])), o = [0, 100]);
		let c = s(o === e.keyframes ? e : {
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = Pt(c));
		let { calculatedDuration: l } = c;
		this.calculatedDuration = l, this.resolvedDuration = l + r, this.totalDuration = this.resolvedDuration * (n + 1) - r, this.generator = c;
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	tick(e, t = !1) {
		let { generator: n, totalDuration: r, calculatedDuration: i } = this;
		if (this.startTime === null) return n.next(0);
		let { delay: a = 0, keyframes: o, type: s, onUpdate: c, finalKeyframe: l } = this.options;
		this.startTime === this.pendingStartTime && (this.startTime = xn(this.startTime, e)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let u = this.currentTime - a * (this.playbackSpeed >= 0 ? 1 : -1), d = this.playbackSpeed >= 0 ? u < 0 : u > r;
		this.currentTime = Math.max(u, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
		let f = this.generate(this.currentTime, d), { done: p } = f;
		d || (p = this.playbackSpeed >= 0 ? i < 1e400 ? this.currentTime >= r : p : this.currentTime <= 0);
		let m = this.holdTime === null && (this.state === "finished" || this.state === "running" && p);
		return m && s !== cn && (f.value = _n(o, this.options, l, this.speed)), c && c(f.value), m && this.finish(), f;
	}
	at(e) {
		return this.holdTime ?? En((e - this.startTime) * this.playbackSpeed);
	}
	sampleAt(e, t) {
		let { options: n, totalDuration: r } = this, i = this.at(e) - (n.delay || 0);
		return i >= r && n.type !== cn ? _n(n.keyframes, n, t ? void 0 : n.finalKeyframe) : this.generate(Math.max(i, 0), i < 0).value;
	}
	generate(e, t) {
		let { generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o } = this, { keyframes: s, repeat: c, repeatType: u, repeatDelay: d } = this.options, f = e, p = n;
		if (c) {
			let t = Math.min(e, r) / o, n = Math.floor(t), i = t % 1;
			!i && t >= 1 && (i = 1), i === 1 && n--, n = Math.min(n, c + 1), n % 2 && (u === "reverse" ? (i = 1 - i, d && (i -= d / o)) : u === "mirror" && (p = a)), f = l(0, 1, i) * o;
		}
		let m;
		return t ? (this.delayState.value = s[0], m = this.delayState) : m = p.next(f), i && !t && (m.value = i(m.value)), m;
	}
	get duration() {
		return /* @__PURE__ */ C(this.calculatedDuration);
	}
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ C(this.options.delay ?? 0);
	}
	get time() {
		return /* @__PURE__ */ C(this.currentTime);
	}
	set time(e) {
		this.state === "finished" && this.updateFinished(), e = /* @__PURE__ */ S(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		return gn(this.generator, this.currentTime, this.options.velocity);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(k.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ C(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = jt, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? (this.pendingStartTime = n) : this.startTime = n - this.holdTime / (this.playbackSpeed || 1), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(k.now()), this.holdTime = this.currentTime;
	}
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
	}
	finish() {
		this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
	}
	cancel() {
		this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
	}
	teardown() {
		this.state = "idle", this.driver?.stop(), this.driver = void 0, this.startTime = this.holdTime = null;
	}
	sample(e) {
		return this.startTime = 0, this.tick(e, !0);
	}
	attachTimeline(e) {
		return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
	}
}, Dn = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function On(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(Oe) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!Dn.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var kn = /\b([a-z-]*)\(.*?\)/gu, An = {
	...R,
	getAnimatableNone: (e) => {
		let t = e.match(kn);
		return t ? t.map(On).join(" ") : e;
	}
}, jn = {
	...R,
	getAnimatableNone: (e) => {
		let t = R.parse(e);
		return R.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, Mn = {
	...j,
	transform: Math.round
}, Nn = {
	rotate: N,
	pathRotation: N,
	rotateX: N,
	rotateY: N,
	rotateZ: N,
	scale: De,
	scaleX: De,
	scaleY: De,
	scaleZ: De,
	skew: N,
	skewX: N,
	skewY: N,
	distance: F,
	translateX: F,
	translateY: F,
	translateZ: F,
	x: F,
	y: F,
	z: F,
	perspective: F,
	transformPerspective: F,
	opacity: Ee,
	originX: Ve,
	originY: Ve,
	originZ: F
}, W = {
	borderWidth: F,
	borderTopWidth: F,
	borderRightWidth: F,
	borderBottomWidth: F,
	borderLeftWidth: F,
	borderRadius: F,
	borderTopLeftRadius: F,
	borderTopRightRadius: F,
	borderBottomRightRadius: F,
	borderBottomLeftRadius: F,
	width: F,
	maxWidth: F,
	height: F,
	maxHeight: F,
	top: F,
	right: F,
	bottom: F,
	left: F,
	inset: F,
	insetBlock: F,
	insetBlockStart: F,
	insetBlockEnd: F,
	insetInline: F,
	insetInlineStart: F,
	insetInlineEnd: F,
	padding: F,
	paddingTop: F,
	paddingRight: F,
	paddingBottom: F,
	paddingLeft: F,
	paddingBlock: F,
	paddingBlockStart: F,
	paddingBlockEnd: F,
	paddingInline: F,
	paddingInlineStart: F,
	paddingInlineEnd: F,
	margin: F,
	marginTop: F,
	marginRight: F,
	marginBottom: F,
	marginLeft: F,
	marginBlock: F,
	marginBlockStart: F,
	marginBlockEnd: F,
	marginInline: F,
	marginInlineStart: F,
	marginInlineEnd: F,
	fontSize: F,
	backgroundPositionX: F,
	backgroundPositionY: F,
	...Nn,
	zIndex: Mn,
	fillOpacity: Ee,
	strokeOpacity: Ee,
	numOctaves: Mn
}, Pn = {
	...W,
	color: L,
	backgroundColor: L,
	outlineColor: L,
	fill: L,
	stroke: L,
	borderColor: L,
	borderTopColor: L,
	borderRightColor: L,
	borderBottomColor: L,
	borderLeftColor: L,
	filter: An,
	WebkitFilter: An,
	mask: jn,
	WebkitMask: jn
}, Fn = (e) => Pn[e], In = /*@__PURE__*/ new Set([An, jn]), Ln, Rn, zn;
function Bn(e, t) {
	if (e === Ln && t === Rn) return zn;
	let n = Fn(e);
	return In.has(n) || (n = R), zn = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, Ln = e, Rn = t, zn;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function Vn(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var G = (e) => e * 180 / Math.PI, Hn = (e) => Wn(G(Math.atan2(e[1], e[0]))), Un = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: Hn,
	rotateZ: Hn,
	skewX: (e) => G(Math.atan(e[1])),
	skewY: (e) => G(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Wn = (e) => (e %= 360, e < 0 && (e += 360), e), Gn = Hn, Kn = (e) => Math.hypot(e[0], e[1]), qn = (e) => Math.hypot(e[4], e[5]), Jn = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: Kn,
	scaleY: qn,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (Kn(e) + qn(e)) / 2,
	rotateX: (e) => Wn(G(Math.atan2(e[6], e[5]))),
	rotateY: (e) => Wn(G(Math.atan2(-e[2], e[0]))),
	rotateZ: Gn,
	rotate: Gn,
	skewX: (e) => G(Math.atan(e[4])),
	skewY: (e) => G(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Yn(e) {
	return +!!e.includes("scale");
}
function Xn(e, t) {
	if (!e || e === "none") return Yn(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return Yn(t);
	let r = (n[1] ? Jn : Un)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var Zn = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return Xn(n, t);
}, K = [
	"transformPerspective",
	"x",
	"y",
	"z",
	"translateX",
	"translateY",
	"translateZ",
	"scale",
	"scaleX",
	"scaleY",
	"scaleZ",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skew",
	"skewX",
	"skewY"
], q = /* @__PURE__ */ new Set([...K, "pathRotation"]), Qn = (e) => e === j || e === F, $n = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), er = /* @__PURE__ */ K.filter((e) => !$n.has(e));
function tr(e) {
	let t = [];
	return er.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = +!!n.startsWith("scale");
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var nr = /* @__PURE__ */ new Set(["bottom", "right"]);
function rr(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var ir = ({ transform: e }) => Xn(e, "x"), ar = ({ transform: e }) => Xn(e, "y"), or = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => rr(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => rr(e, i, "y", t, n, r),
	top: ({ top: e }) => parseFloat(e),
	left: ({ left: e }) => parseFloat(e),
	bottom: ({ top: e }, t) => {
		let { y: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	right: ({ left: e }, t) => {
		let { x: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	x: ir,
	y: ar,
	translateX: ir,
	translateY: ar
}, J = /* @__PURE__ */ new Set(), sr = !1, cr = !1, lr = !1;
function ur() {
	if (cr) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		J.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), nr.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = tr(e);
			t.length && (r.set(e, t), e.render());
		}), e.forEach((e) => e.measureInitialState()), t.forEach((e) => {
			e.render();
			let t = r.get(e);
			t && t.forEach(([t, n]) => {
				e.getValue(t)?.set(n);
			});
		}), e.forEach((e) => e.measureEndState()), e.forEach((e) => {
			e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
		});
	}
	cr = !1, sr = !1, J.forEach((e) => e.complete(lr)), J.clear();
}
function dr() {
	J.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (cr = !0);
	});
}
function fr() {
	lr = !0, dr(), ur(), lr = !1;
}
function pr(e, t, n) {
	if (typeof e == "string") {
		if (m(e) || g(e)) return parseFloat(e);
		if (!R.test(e) && R.test(n)) return Bn(t, n);
	}
	return e ?? void 0;
}
var mr = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (J.add(this), sr || (sr = !0, B.read(dr), B.resolveKeyframes(ur))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = pr(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		Vn(e);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), J.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (J.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
}, hr = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function gr(e, t, n) {
	hr(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var _r = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function vr(e, t) {
	let n = /* @__PURE__ */ _(e);
	return () => _r[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var yr = /* @__PURE__ */ vr(() => window.ScrollTimeline !== void 0, "scrollTimeline"), br = /*@__PURE__*/ vr(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), Y = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, xr = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ Y([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ Y([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ Y([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ Y([
		.33,
		1.53,
		.69,
		.99
	])
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function Sr(e, t) {
	if (e) return typeof e == "function" ? br() ? Mt(e, t) : "ease-out" : /* @__PURE__ */ ge(e) ? Y(e) : Array.isArray(e) ? e.map((e) => Sr(e, t) || xr.easeOut) : xr[e];
}
// node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function Cr(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = Sr(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), e.animate(u, f);
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function wr(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function Tr({ type: e, ...t }) {
	return wr(e) && br() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var Er = class extends wn {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e, typeof process < "u" && process.env.NODE_ENV !== "production" && f(typeof e.type != "string", "Mini animate() doesn't support \"type\" as a string.", "mini-spring");
		let c = Tr(e);
		this.animation = Cr(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
			if (this.animation.onfinish = null, this.finishedTime = this.time, !i) {
				let e = _n(r, this.options, o, this.speed);
				this.updateMotionValue?.(e), gr(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		}, Cn(this, e, c);
	}
	play() {
		this.isStopped || (this.manualStartTime = null, this.animation.onfinish = this.onFinish, this.animation.play(), this.state === "finished" && this.updateFinished());
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.isStopped || (this.animation.onfinish = this.onFinish), this.animation.finish?.();
	}
	cancel() {
		this.animation.onfinish = null;
		try {
			this.animation.cancel();
		} catch {}
	}
	stop() {
		this.isStopped || (this.isStopped = !0, this.state !== "idle" && this.finishedTime === null && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel()));
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ C(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ C(e);
	}
	get time() {
		return /* @__PURE__ */ C(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ S(e), t && (this.animation.pause(), this.updateFinished());
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, onAttach: t, observe: n }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = this.onFinish = null, e && yr() ? (this.animation.timeline = e, t?.(this.animation), v) : n(this);
	}
}, Dr = {
	anticipate: ce,
	backInOut: se,
	circInOut: ue
};
function Or(e) {
	return e in Dr;
}
function kr(e) {
	typeof e.ease == "string" && Or(e.ease) && (e.ease = Dr[e.ease]);
}
var Ar = class extends Er {
	constructor(e) {
		kr(e), yn(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	elapsed() {
		return this.state === "running" ? (k.now() - this.startTime) * this.speed : this.time * 1e3;
	}
	sample(e) {
		if (!this.sampler) {
			let { motionValue: e, onUpdate: t, onComplete: n, onPlay: r, onStop: i, element: a, ...o } = this.options;
			this.sampler = new U({
				...o,
				autoplay: !1
			}), this.sampler.stop();
		}
		return this.sampler.sample(Math.max(0, e)).value;
	}
	liveValue() {
		let { state: e } = this;
		if (e === "running" || e === "paused") return this.sample(this.elapsed());
	}
	updateMotionValue(e) {
		let { motionValue: t, element: n, name: r } = this.options;
		if (!t) return;
		if (e !== void 0) {
			t.set(e);
			return;
		}
		let { speed: i } = this, a = this.elapsed(), o = this.state === "running" && i ? l(0, 10, a) : 0, s = this.sample(a);
		n && r && gr(n, r, s), t.setWithVelocity(this.sample(a - o * Math.sign(i)), s, o / Math.abs(i || 1));
	}
}, jr = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (R.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function Mr(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Nr(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = jr(i, t), s = jr(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && d(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : Mr(e) || (n === "spring" || wr(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function Pr(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var Fr = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), Ir = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Lr(e) {
	for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && Ir.test(e[t])) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
var Rr = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), zr = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]), Br = () => !p.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Vr(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e;
	if (!n || !(Fr.has(n) || zr.has(n))) return !1;
	let c = t?.owner?.current;
	if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
	let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
	return Br() && (Fr.has(n) || zr.has(n) && Lr(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia" && !Rr(e);
}
// node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var Hr = (e, t) => t && typeof e == "number" ? t.transform(e) : e, Ur = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
};
K.length;
var Wr = {}, Gr = (e, t, n = Hr(t, Nn[e])) => (Wr[e] || (Wr[e] = (Ur[e] || e) + "(")) + n + ")", Kr = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale"), qr = /* @__PURE__ */ new WeakMap(), Jr = 200, Yr = .001, Xr = .1, Zr = .001, Qr = 100, $r = 100, ei = /* @__PURE__ */ new Set([
	"linear",
	"easeIn",
	"easeOut",
	"easeInOut"
]), ti = (e) => ei.has(e), ni = /* @__PURE__ */ new WeakMap(), ri = (e, t) => {
	let n = ni.get(e);
	return n?.[0] !== t && (n = [t, "linear(" + V(Array(t + 1)).map((t) => En(e(t)) + " " + En(t * 100) + "%") + ")"], ni.set(e, n)), n[1];
}, ii = (e, t) => Math.min(Jr, Math.max(2, Math.ceil((t - e) / 10))), ai = (e, t) => Math.abs(e - t) <= Yr, oi = (e, t) => e - t, si = (e, t, n) => V(Array(n + 1)).map((n) => z(e, t, n)), ci = (e) => e.motionValue.owner, li = (e) => qr.get(e), ui = ({ state: e }) => e === "idle" || e === "finished", di = (e, t) => e.latestValues ? e.latestValues[t] : e.getValue(t)?.get(), fi = ({ name: e, motionValue: t }) => e && K.includes(e) && t?.owner?.current instanceof HTMLElement && Br() && br();
function pi(e) {
	let t = ci(e), { onUpdate: n, transformTemplate: r } = t.getProps();
	return !e.isHandoff && !n && !e.hasOnUpdate && !r && e.type !== "inertia" && (di(t, "transform") || "none") === "none" && !di(t, "pathRotation") && !t.projection?.isProjecting() && !Rr(e);
}
var mi = class {
	constructor(e, t, n, r) {
		this.element = e, this.update = t, this.makeDriver = n, this.animation = r;
	}
	get js() {
		return this.driver ||= this.makeDriver(this.update);
	}
	now() {
		return this.driver || this.makeDriver !== jt ? this.js.now() : O.isProcessing ? O.timestamp : k.now();
	}
	start(e = !0) {
		let t = li(this.element);
		!t || t.isJS ? this.js.start(e) : t.schedule(!1, !e);
	}
	stopJS() {
		this.driver?.stop();
	}
	stop() {
		this.stopJS();
		let e = li(this.element);
		e && !e.isFinishing && e.release(this.animation);
	}
}, hi, gi = class extends U {
	constructor(e) {
		let t = ci(e).current, { driver: n = jt } = e, r, i = pi(e);
		e.driver = (e) => new mi(t, e, n, r), super(e), r = this;
		let a = this.driver;
		a && (a.animation = this), this.canAccelerate = i;
		let { stop: o } = this;
		this.stop = () => {
			this.isAccelerated() && this.sync(), o();
		};
	}
	offsets() {
		let { keyframes: e, times: t } = this.options;
		return t || (this.offsetsOf !== e && (this.offsetsOf = e, this.cachedOffsets = V(e)), this.cachedOffsets);
	}
	get group() {
		return li(ci(this.options).current);
	}
	get js() {
		return this.driver?.js;
	}
	stopJS() {
		this.driver?.stopJS();
	}
	get name() {
		return this.options.name;
	}
	timing() {
		let { startTime: e, speed: t, totalDuration: n } = this, { delay: r = 0, repeatType: i } = this.options;
		return this.holdTime === null ? n === 1e400 ? [e + r / t, this.resolvedDuration * (i === "loop" ? 1 : 2) / t || 1] : [e + (r + n) / t, 0] : [1e400, 0];
	}
	isAccelerated() {
		let { group: e, state: t } = this;
		return e?.tracks.has(this) && !e.isJS && this.canAccelerate && (t === "running" || t === "paused");
	}
	liveValue() {
		return this.isAccelerated() ? this.sampleAt(k.now()) : void 0;
	}
	tween() {
		let { keyframes: e, type: t, repeat: n, delay: r = 0 } = this.options, i = -1;
		if (n || t !== H || this.holdTime !== null) return;
		for (let t = 1; t < e.length; t++) if (e[t] !== e[t - 1]) {
			if (i >= 0) return;
			i = t - 1;
		}
		let { ease: a } = this.options;
		/* @__PURE__ */ me(a) && (a = a[i]);
		let o = this.offsets(), s = (e) => this.startTime + (r + o[e] * this.totalDuration) / this.speed;
		if (i >= 0) {
			let e = /* @__PURE__ */ ge(a) ? Y(a) : ti(a) ? xr[a] : ye(a);
			return [
				s(i),
				s(i + 1),
				typeof e == "string" || ai(e(0), 0) && ai(e(1), 1) ? e : void 0
			];
		}
	}
	boundaries(e, t) {
		let { startTime: n, speed: r, resolvedDuration: i, options: a } = this, { delay: o = 0, repeat: s = 0, repeatDelay: c = 0, repeatType: l, type: u } = a, d = (u || H) === H ? this.offsets() : [0, 1], f = n + o / r, p = [];
		if (this.holdTime !== null || !(i > 0)) return p;
		for (let n = Math.max(0, Math.floor((e - f) * r / i)); n <= s; n++) {
			let a = f + n * i / r;
			if (a > t) break;
			for (let o of d) {
				let s = a + (n % 2 && l && l !== "loop" ? 1 - o : o) * (i - c) / r;
				s > e && s < t && p.push(s);
			}
		}
		return p;
	}
	numberAt(e) {
		return parseFloat(this.sampleAt(e, !0));
	}
	sync() {
		let e = k.now(), t = this.sampleAt(e, !0);
		this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(e - 10, !0) : t, t, 10);
	}
	play() {
		this.isStopped || ((this.group || yi(ci(this.options))).tracks.add(this), super.play());
	}
	pause() {
		super.pause(), this.isAccelerated() && this.group.schedule(!1);
	}
	complete() {
		super.complete();
		let { group: e } = this;
		e && !e.isJS && this.tick(k.now());
	}
	get time() {
		return this.isAccelerated() ? /* @__PURE__ */ C(l(0, this.totalDuration, this.at(k.now()) - (this.options.delay || 0))) : super.time;
	}
	set time(e) {
		(hi ??= Object.getOwnPropertyDescriptor(U.prototype, "time").set).call(this, e);
	}
	attachTimeline(e) {
		return this.canAccelerate = !1, this.group?.demote(!0), super.attachTimeline(e);
	}
}, _i, vi = (e) => {
	_i || queueMicrotask(() => {
		let e = _i;
		_i = void 0, e.forEach((e) => e());
	}), (_i ||= []).push(e);
};
function yi(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = {}, a = [], o = /* @__PURE__ */ new Map(), s = [], c = !1, l = !1, u = !1, d = !1, f = -1e400, p, m = 1e400, h, g = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, _ = (t, n) => {
		let o = {};
		for (let s of t === void 0 ? K : a) {
			let a = r.get(s), c = t === void 0 ? di(e, s) : a ? a.sampleAt(n > t && !a.timing()[1] ? n : t) : i[s];
			c !== void 0 && (o[s] = c);
		}
		return o;
	}, v = (e, t) => {
		let n = "";
		for (let r in e) {
			let i = e[r];
			t && Kr(r, i) || (n += Gr(r, i) + " ");
		}
		return (t ? n.trim() : n) || "none";
	}, y = (e, t) => v(_(e, t)), x = (e = _()) => {
		t.style.transform = v(e, !0);
	}, S = (e) => {
		e.onfinish = e.oncancel = null, e.cancel();
	}, C = (e = !0) => {
		clearTimeout(p), m = 1e400, h = void 0, e && x(), s.forEach(({ animation: e }) => S(e)), s = [];
	}, w = (e, n) => new Animation(new KeyframeEffect(t, e, n)), T = (e, t, n = 1e400) => {
		let r = {
			animation: e,
			offset: t,
			end: n
		};
		e.startTime = k.now() + t, n < 1e400 && (e.onfinish = () => {
			r.isDone = !0, s.some((e) => e.end === 1e400) && (S(e), s = s.filter((e) => e !== r)), D.schedule(!1);
		}), e.oncancel = () => s.includes(r) && D.demote(), s.push(r);
	}, ee = (e, t, n) => {
		let r = (t, n) => Math.abs(e(n) - e(t)), i = r(t, n);
		for (; n - t > .01;) {
			let e = (t + n) / 2;
			r(t, e) > r(e, n) ? n = e : t = e;
		}
		return r(t, n) > i / 2 ? [t, n] : [];
	}, te = (e, t, n, r) => {
		let i = ii(t, n);
		if (r.length * 4 > i) return;
		let a;
		for (let r of e) {
			let e = r.numberAt(t), i = (r.numberAt((t + n) / 2) - e) / (r.numberAt(n) - e);
			if (i === i) {
				if (a === void 0) a = i;
				else if (!ai(i, a)) return;
			}
		}
		let o = si(t, n, i).concat(r).sort(oi), s = (e) => /* @__PURE__ */ b(t, n, e), c, l;
		for (let n of e) {
			let e = n.numberAt(t), r = o.map((t) => n.numberAt(t) - e), i = r[r.length - 1], a = r.some((e) => Math.abs(e) * Yr > Math.abs(i)) ? 0 : i, s = r.map((e) => a ? e / a : e);
			if (a && !c) c = s, l = (t) => (n.numberAt(t) - e) / a;
			else if (s.some((e, t) => !ai(e, a && c[t]))) return;
		}
		if (!c || c.every((e, t) => ai(e, s(o[t])))) return "linear";
		let u = [], d = (e, t = l(e)) => u.push(En(t) + " " + En(s(e) * 100) + "%");
		return c.forEach((e, t) => {
			t && Math.abs(e - c[t - 1]) > .2 && ee(l, o[t - 1], o[t]).forEach((e) => d(e)), d(o[t], e);
		}), "linear(" + u + ")";
	}, E = (e, t, n, r) => {
		let i = [t], a = [], o = n, s = t;
		for (let r of e) {
			let e = r.tween();
			if (e?.[2] !== "linear") {
				let [i, c] = r.timing(), [l, u] = e || [t, c ? n : i];
				o = Math.min(o, l), s = Math.max(s, u), a.push(r);
			}
		}
		o = Math.max(t, o), s = Math.min(n, s);
		let c = (e, t) => a.every((n) => !(Math.abs(n.numberAt((e + t) / 2) - (n.numberAt(e) + n.numberAt(t)) / 2) > (n.name.startsWith("scale") ? Zr : Xr))), l = (t, n, r) => {
			if (n - t < 1 || c(t, n)) i.push(n);
			else if (r < 4) l(t, (t + n) / 2, r + 1), l((t + n) / 2, n, r + 1);
			else {
				for (let r of e) i.push(...ee((e) => r.numberAt(e), t, n));
				i.push(n);
			}
		}, u = s > o ? si(o, s, Math.ceil((s - o) / 100)) : [];
		u.push(n);
		for (let e of r) u.push(e, Math.min(e + .01, n));
		let d = t;
		for (let e of u.sort(oi)) e > d && l(d, e, 0), d = e;
		return i.sort(oi);
	}, ne = (e) => {
		let t;
		for (let n of e) {
			let e = n.tween();
			if (!e || t && (Math.abs(e[0] - t[0]) > 1 || Math.abs(e[1] - t[1]) > 1)) return;
			t = [
				e[0],
				e[1],
				!t || e[2] === t[2] ? e[2] : void 0
			];
		}
		return t;
	}, re = (e, t, n, r, i = { fill: "both" }, a) => {
		let o = r ? [] : e.flatMap((e) => e.boundaries(t, n)), s = r || te(e, t, n, o), c = s ? [t, n] : E(e, t, n, o), l = c.map((e) => y(e, a)), u = { transform: l };
		return s || (u.offset = c.map((e) => /* @__PURE__ */ b(t, n, e))), l.every((e) => e === l[0]) && (x(_(t, a)), u = null), w(u, {
			...i,
			duration: n - t,
			easing: s || "linear"
		});
	}, ie = (e) => {
		let t = k.now() + e;
		t < m && (clearTimeout(p), m = t, p = setTimeout(() => {
			m = 1e400, D.schedule(!1);
		}, e));
	}, ae = (t) => {
		let c = t, l = 0, u = 0, d = [], f = [], p = /* @__PURE__ */ new Set();
		r.clear(), o = /* @__PURE__ */ new Map();
		for (let e of n) {
			r.set(e.name, e);
			let [n, i] = e.timing(), a = n === 1e400;
			if (o.set(e, [
				e.at(t),
				e.speed,
				a
			]), !a) {
				if (e.speed < 0) return;
				if (i) {
					if (l) {
						let e = (n - u) / i;
						if (Math.abs(i - l) > 1 || Math.abs(e - Math.round(e)) * l > 1) return;
					} else l = i, u = n;
					f.push(e);
				} else p.add(n);
				d.push(e), c = Math.max(c, n);
			}
		}
		i = {}, a = K.filter((t) => {
			if (r.has(t)) return !0;
			let n = i[t] = di(e, t);
			return n !== void 0 && !Kr(t, n);
		}), C(!1);
		let m = !l && ne(d);
		try {
			if (c > t) {
				let e;
				if (m && m[1] > t) {
					let [n, r, i] = m;
					if (n - t > $r) return d.forEach((e) => e.sync()), ie(h = n - t - $r), !0;
					e = typeof i == "string" ? i : i ? ri(i, ii(n, r)) : te(d, n, r, []), e && T(re(d, n, r, e, {
						fill: "both",
						endDelay: c - r
					}), n - t, c - n);
				}
				e || T(re(d, t, c), 0, c - t), p.forEach((e) => e < c - 1 && T(w(null, { duration: e - t }), 0, e - t));
			}
			if (l) {
				let e = u + Math.floor((c - u) / l) * l;
				T(re(f, e, e + l, void 0, {
					iterations: 1e400,
					iterationStart: (c - e) / l,
					fill: "forwards"
				}, c), c - t);
			}
		} catch {
			return;
		}
		return s.length || C(), !0;
	}, oe = (e, t) => {
		let r, i = 0;
		for (let t of n) {
			let n = o.get(t);
			if (!n) return !1;
			let [a, c, l] = n, u = t.at(e), d = t.timing()[0] === 1e400;
			if (l) {
				if (d && (u === a || !s.length)) continue;
				return !1;
			}
			let f = (u - a) / c, p = d ? 0 : t.speed / c;
			if (r === void 0) r = f, i = p;
			else if (Math.abs(f - r) > 1 || p !== i) return !1;
		}
		if (r === void 0) return !0;
		if (!s.length) {
			if (h === void 0 || t && i) return !1;
			if (i) {
				let e = (h - r) / i;
				if (e < 1) return !1;
				ie(e);
			}
			return !0;
		}
		for (let { offset: e, end: n, isDone: i } of s) {
			let a = r - e;
			if (n < 1e400 && (i ? a < n - 1 : a < 0 && (t || e <= 0) || a >= n)) return !1;
		}
		for (let { animation: t, offset: n, isDone: a } of s) {
			if (a) continue;
			let o = r - n;
			i && t.updatePlaybackRate && t.playState === "running" && Math.abs(Number(t.currentTime) - o) < 20 ? t.playbackRate !== i && t.updatePlaybackRate(i) : i ? (t.playbackRate !== i && (t.playbackRate = i), t.startTime = e - o / i) : (t.startTime = null, t.currentTime = o);
		}
		return !0;
	}, se = () => !n.size && (u = !0, li(t) === D && qr.delete(t), D.isJS || C(), !0), ce = () => {
		let t = k.now();
		if (D.isJS || (D.isFinishing = !0, n.forEach((n) => {
			let [r, a] = n.timing();
			n.state === "running" && n.speed > 0 && !a && r <= t + 1 && (n.complete(), i[n.name] = di(e, n.name), o.has(n) || (c = !0));
		}), D.isFinishing = !1), l = !1, u || (n.forEach((e) => ui(e) && n.delete(e)), se())) return;
		for (let e of n) if (!e.canAccelerate) return D.demote(!0);
		D.isJS && (D.isJS = !1, c = !0, n.forEach((e) => e.stopJS()));
		let r = c, a = d;
		if (c = d = !1, r || !oe(t, a)) {
			if (a) {
				if (t - f < Qr) return D.demote();
				f = t;
			}
			if (!ae(t)) return D.demote();
		} else if (h !== void 0 && !a) return;
		n.forEach((e) => e.timing()[0] === 1e400 && e.sync());
	}, D = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule(e, t) {
			u || (c ||= e, d ||= !!t, l || (l = !0, O.isProcessing ? B.render(ce, !1, !0) : vi(ce)));
		},
		release(e) {
			ui(e) && n.delete(e), se() || D.schedule(!0);
		},
		check() {
			if (!D.isJS) {
				for (let t in i) if (di(e, t) !== i[t] && !g(t)) return D.schedule(!0, !0);
			}
		},
		demote(e) {
			if (!(D.isJS || u)) return n.forEach((t) => {
				t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
			}), D.isJS = !0, o = /* @__PURE__ */ new Map(), C(), n.forEach((e) => e.state === "running" && e.js?.start()), !0;
		}
	};
	return qr.set(t, D), D;
}
// node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
var bi = class extends wn {
	constructor(e) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = k.now();
		let { keyframes: t, name: n, motionValue: r, element: i } = e, a = e;
		a.autoplay ??= !0, a.delay ??= 0, a.type ??= "keyframes", a.repeat ??= 0, a.repeatDelay ??= 0, a.repeatType ??= "loop";
		let o = i?.KeyframeResolver || mr;
		this.keyframeResolver = new o(t, (e, t, n) => this.onKeyframesResolved(e, t, a, !n), n, r, i), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, r) {
		this.keyframeResolver = void 0;
		let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
		this.resolvedAt = k.now();
		let u = Nr(e, i, a, o);
		u || ((p.instantAnimations || !s) && l?.(_n(e, n, t)), e[0] = e[e.length - 1], Pr(n), n.repeat = 0);
		let { onComplete: d } = n;
		n.finalKeyframe = t, n.keyframes = e, n.onComplete = () => {
			d?.(), this.notifyFinished();
		};
		let f = u && !c && Vr(n), m = !f && fi(n);
		r && (f || m || this.resolvedAt !== this.createdAt) && (n.startTime ??= xn(this.createdAt, this.resolvedAt));
		let h;
		if (f) {
			n.element = n.motionValue?.owner?.current;
			try {
				h = new Ar(n);
			} catch {
				h = new U(n);
			}
		} else h = m ? new gi(n) : new U(n);
		this.pendingTimeline &&= (this.stopTimeline = h.attachTimeline(this.pendingTimeline), void 0), this._animation = h;
	}
	get finished() {
		return this._animation ? this._animation.finished : super.finished;
	}
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
	liveValue() {
		return this._animation?.liveValue?.();
	}
	get animation() {
		return this._animation || (this.keyframeResolver?.resume(), fr()), this._animation;
	}
	get duration() {
		return this.animation.duration;
	}
	get iterationDuration() {
		return this.animation.iterationDuration;
	}
	get time() {
		return this.animation.time;
	}
	set time(e) {
		this.animation.time = e;
	}
	get speed() {
		return this.animation.speed;
	}
	get state() {
		return this.animation.state;
	}
	set speed(e) {
		this.animation.speed = e;
	}
	get startTime() {
		return this.animation.startTime;
	}
	attachTimeline(e) {
		return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
	}
	play() {
		this.animation.play();
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.complete();
	}
	cancel() {
		this._animation?.cancel(), this.keyframeResolver?.cancel();
	}
}, xi = class {
	constructor(e) {
		this.stop = () => {
			for (let e of this.animations) e.stop();
		}, this.animations = e.filter(Boolean);
	}
	get finished() {
		return Promise.all(this.animations.map((e) => e.finished));
	}
	getAll(e) {
		return this.animations[0][e];
	}
	attachTimeline(e) {
		let t = this.animations.map((t) => t.attachTimeline(e));
		return () => {
			t.forEach((e, t) => {
				e && e(), this.animations[t].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(e) {
		for (let t of this.animations) t.time = e;
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(e) {
		for (let t of this.animations) t.speed = e;
	}
	get state() {
		return this.getAll("state");
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		return Si(this.animations, "duration");
	}
	get iterationDuration() {
		return Si(this.animations, "iterationDuration");
	}
	play() {
		for (let e of this.animations) e.play();
	}
	pause() {
		for (let e of this.animations) e.pause();
	}
	cancel() {
		for (let e of this.animations) e.cancel();
	}
	complete() {
		for (let e of this.animations) e.complete();
	}
};
function Si(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var Ci = class extends xi {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
}, wi = 30, Ti = (e) => !isNaN(parseFloat(e)), Ei = { current: void 0 }, Di = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = k.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = k.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Ti(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && ee(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? this.onChangeSubscribe(t) : ((n = this.events)[e] || (n[e] = new x())).add(t);
	}
	onChangeSubscribe(e) {
		let { events: t } = this;
		return !t.change && !this.changeSubscriber ? this.changeSubscriber = e : (t.change || (t.change = new x(), t.change.add(this.changeSubscriber), this.changeSubscriber = void 0), t.change.add(e)), () => {
			this.changeSubscriber === e ? this.changeSubscriber = void 0 : t.change?.remove(e), this.stopIfUnobserved();
		};
	}
	stopIfUnobserved() {
		B.read(() => {
			!this.changeSubscriber && !this.events.change?.getSize() && this.stop();
		});
	}
	clearListeners() {
		this.changeSubscriber = void 0;
		for (let e in this.events) this.events[e].clear();
	}
	attach(e, t) {
		this.passiveEffect = e, this.stopPassiveEffect = t;
	}
	set(e) {
		this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		t && (this.updatedAt = k.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
	}
	dirty() {
		let { current: e, changeSubscriber: t } = this;
		t ? t(e) : this.events.change?.notify(e);
	}
	addDependent(e) {
		(this.dependents ||= /* @__PURE__ */ new Set()).add(e);
	}
	removeDependent(e) {
		this.dependents?.delete(e);
	}
	get() {
		Ei.current?.push(this);
		let e = this.animation?.liveValue?.();
		return e === void 0 ? this.current : e;
	}
	getCurrent() {
		return this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		let e = k.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > wi) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, wi);
		return /* @__PURE__ */ w(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
	}
	start(e) {
		return new Promise((t) => this.run(e, t));
	}
	run(e, t) {
		this.stop(), this.hasAnimated = !0;
		let n = !1, r;
		r = e(() => {
			n = !0, this.events.animationComplete?.notify(), this.animation === r && (this.animation = void 0), t?.();
		}), n || (this.animation = r), this.events.animationStart?.notify();
	}
	stop() {
		this.animation && (this.animation.stop(), this.events.animationCancel?.notify()), this.animation = void 0;
	}
	isAnimating() {
		return !!this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
	}
};
function Oi(e, t) {
	return new Di(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function ki(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function Ai(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : ki(n, e);
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var ji = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, Mi = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), Ni = {
	type: "keyframes",
	duration: .8
}, Pi = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, Fi = (e, { keyframes: t }) => t.length > 2 ? Ni : q.has(e) ? e.startsWith("scale") ? Mi(t[1]) : ji : Pi, Ii = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed",
	"out",
	"mixer"
]);
function Li(e) {
	for (let t in e) if (!Ii.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var Ri = (e, t, n, r = {}, i, a) => (o) => {
	let s = Ai(r, e) || {}, c = s.delay || r.delay || 0, { elapsed: l = 0 } = r;
	l -= /* @__PURE__ */ S(c);
	let u = {
		keyframes: Array.isArray(n) ? n : [null, n],
		ease: "easeOut",
		velocity: t.getVelocity(),
		...s,
		delay: -l,
		onUpdate: (e) => {
			t.set(e), s.onUpdate && s.onUpdate(e);
		},
		onComplete: () => {
			o(), s.onComplete && s.onComplete();
		},
		name: e,
		motionValue: t,
		element: a ? void 0 : i,
		hasOnUpdate: !!s.onUpdate
	};
	Li(s) || Object.assign(u, Fi(e, u)), u.duration &&= /* @__PURE__ */ S(u.duration), u.repeatDelay &&= /* @__PURE__ */ S(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
	let d = !1;
	if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Pr(u), u.delay === 0 && (d = !0)), (p.instantAnimations || p.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, Pr(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a && t.get() !== void 0) {
		let e = _n(u.keyframes, s);
		if (e !== void 0) {
			B.update(() => {
				u.onUpdate(e), u.onComplete();
			});
			return;
		}
	}
	return s.isSync ? new U(u) : new bi(u);
}, zi = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Bi(e) {
	let t = zi.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var Vi = 4;
function Hi(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && f(n <= Vi, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = Bi(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return m(e) ? parseFloat(e) : e;
	}
	return Ce(i) ? Hi(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var Ui = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...K
]), Wi = (e) => !!(e && e.getVelocity), Gi = {
	test: (e) => e === "auto",
	parse: (e) => e
}, Ki = (e) => (t) => t.test(e), qi = [
	j,
	F,
	P,
	N,
	Be,
	ze,
	Gi
], Ji = (e) => qi.find(Ki(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function Yi(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || g(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Xi = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function Zi(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !Xi.has(t) && Qe(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = Bn(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var Qi = class extends mr {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i, !0);
	}
	scheduleResolve() {
		if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement)) return this.complete();
		super.scheduleResolve();
	}
	canReadNow() {
		let { unresolvedKeyframes: e, element: t, motionValue: n } = this, r = e[0] ?? n?.get();
		if (!t?.current || r === void 0) return !1;
		for (let t = 0; t < e.length; t++) if (Te(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), Ce(r))) {
				let i = Hi(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !Ui.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = Ji(r), o = Ji(i);
		if (Te(r) !== Te(i) && or[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (Qn(a) && Qn(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else or[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || Yi(e[t])) && n.push(t);
		n.length && Zi(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return or[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
	}
	measureInitialState() {
		let { element: e, unresolvedKeyframes: t, name: n } = this;
		if (!e?.current) return;
		n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), t[0] = this.measuredOrigin;
		let r = t[t.length - 1];
		r !== void 0 && this.motionValue?.jump(r, !1);
	}
	measureEndState() {
		let { element: e, unresolvedKeyframes: t } = this;
		if (!e?.current) return;
		this.motionValue?.jump(this.measuredOrigin, !1);
		let n = t.length - 1, r = t[n];
		t[n] = this.measure(), r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r), this.resolveNoneKeyframes();
	}
}, $i = [];
function ea(e) {
	process.env.NODE_ENV !== "production" && f(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), ta(e), $i.unshift(e);
}
function ta(e) {
	c($i, e);
}
function na(e) {
	return $i.find((t) => t.test(e));
}
function ra(e, t, n = {}, r) {
	let i = [], { velocity: a, path: o } = n, s = n.reduceMotion ?? r?.shouldReduceMotion;
	o?.animateValues && r && (t = { ...t }, o.animateValues(e, t, n, 0, i));
	for (let o in t) {
		if (o === "transition" || o === "transitionEnd") continue;
		let c = t[o];
		if (c === void 0) continue;
		let l = e(o), u = l.get();
		u !== void 0 && !l.isAnimating() && !Array.isArray(c) && c === u && !a ? B.update(() => l.set(c)) : (l.run(Ri(o, l, c, s && Ui.has(o) ? { type: !1 } : n, r)), l.animation && i.push(l.animation));
	}
	let { transitionEnd: c } = t;
	if (c) {
		let t = () => B.update(() => {
			for (let t in c) e(t).set(c[t]);
		});
		i.length ? Promise.all(i).then(t) : t();
	}
	return i;
}
function ia(e, t, n, r, i) {
	let a, o = !1, s = ra((r) => {
		let s = a?.[r] ?? e.get(t, r);
		if (!s) {
			let c;
			if (!i) {
				let i = n[r];
				c = aa(i) ?? e.read(t, r, i), process.env.NODE_ENV !== "production" && f(c !== void 0, `"${r}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value");
			}
			s = Oi(c, { owner: i }), o ? e(t, { [r]: s }) : (a ||= {})[r] = s;
		}
		return s;
	}, n, r, i);
	return o = !0, a && e(t, a), s;
}
function aa(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function oa(e) {
	return h(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function sa(e) {
	return h(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var X = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function ca(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : X.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/effects/MotionValueState.mjs
var la = class {
	constructor(e = B.render) {
		this.step = e, this.values = /* @__PURE__ */ new Map(), this.pending = [], this.numPending = 0, this.flush = () => {
			let { pending: e, numPending: t } = this;
			this.numPending = 0;
			for (let n = 0; n < t; n++) e[n]();
		};
	}
	set(e, t, n, r) {
		if (this.values.get(e)?.onRemove(), r) for (let e of this.values.values()) e.value === r && (n = e.render);
		let i = () => n && this.schedule(n);
		t.get() !== void 0 && i();
		let a = t.on("change", i), o = () => {
			a(), n && !r && this.cancel(n), this.values.get(e)?.onRemove === o && this.values.delete(e);
		};
		return this.values.set(e, {
			value: t,
			render: r ? void 0 : n,
			onRemove: o
		}), o;
	}
	get(e) {
		return this.values.get(e)?.value;
	}
	release() {
		let e = /* @__PURE__ */ new Map();
		return this.values.forEach((t, n) => {
			e.set(n, t.value), t.onRemove();
		}), this.transformKeys = this.transformValues = void 0, e;
	}
	schedule(e) {
		let { pending: t, numPending: n } = this;
		for (let r = 0; r < n; r++) if (t[r] === e) return;
		n || this.step(this.flush), t[this.numPending++] = e;
	}
	cancel(e) {
		let { pending: t } = this;
		for (let n = 0; n < this.numPending; n++) if (t[n] === e) {
			t[n] = t[--this.numPending];
			return;
		}
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function ua(e, { step: t, ...n } = {}) {
	let r = /* @__PURE__ */ new WeakMap();
	return Object.assign((n, i) => {
		let a = r.get(n) ?? new la(t);
		r.set(n, a);
		let o = [];
		for (let t in i) {
			let r = e(n, a, t, i[t]);
			o.push(r);
		}
		return () => {
			for (let e of o) e();
		};
	}, n, {
		get: (e, t) => r.get(e)?.get(t),
		flush: (e) => r.get(e)?.flush(),
		state: (e) => r.get(e)
	});
}
// node_modules/motion-dom/dist/es/effects/style/transform.mjs
function da(e) {
	let t = "", { transformKeys: n = [], transformValues: r = {} } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e], a = r[i].getCurrent();
		a !== void 0 && (Kr(i, a) || (t += (t && " ") + Gr(i, a)));
	}
	let i = e.get("pathRotation")?.get();
	return i && (t += (t && " ") + Gr("rotate", i)), t || "none";
}
// node_modules/motion-dom/dist/es/effects/style/index.mjs
var fa = /* @__PURE__ */ new Set([
	"originX",
	"originY",
	"originZ"
]), pa = (e, t) => Hr(e.get(t)?.get(), W[t]), ma = (e, t, n, r) => {
	let i, a;
	if (q.has(n)) {
		if (n !== "pathRotation") {
			let e = t.transformKeys ??= [];
			(t.transformValues ??= {})[n] = r, e.includes(n) || (e.push(n), e.sort((e, t) => K.indexOf(e) - K.indexOf(t)));
		}
		t.get("transform") || (!oa(e) && !t.get("transformBox") && ma(e, t, "transformBox", new Di("fill-box")), t.set("transform", new Di("none"), () => {
			qr.get(e)?.check(), e.style.transform = da(t);
		})), a = t.get("transform");
	} else fa.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new Di(""), () => {
		let n = pa(t, "originX") ?? "50%", r = pa(t, "originY") ?? "50%", i = pa(t, "originZ") ?? 0;
		e.style.transformOrigin = `${n} ${r} ${i}`;
	}), a = t.get("transformOrigin")) : i = hr(n) ? () => {
		e.style.setProperty(n, r.getCurrent());
	} : () => {
		e.style[n] = Hr(r.getCurrent(), W[n]);
	};
	return t.set(n, r, i, a);
}, ha = (e) => oa(e) || sa(e), ga = (e, t) => {
	if (q.has(t)) return Zn(e, t);
	let n = getComputedStyle(e), r = hr(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, _a = /*@__PURE__*/ ua(ma, {
	test: ha,
	read: ga
});
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function va(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ya = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
// node_modules/motion-dom/dist/es/effects/attr/index.mjs
function ba(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var xa = (e, t, n, r, i = n) => {
	let a = ba(e, i);
	!a && (i.startsWith("data") || i.startsWith("aria")) && (i = va(i));
	let o = W[n] || W[i], s = a ? () => {
		e[i] = Hr(r.get(), W[n]);
	} : () => {
		let t = Hr(r.get(), o);
		t == null ? e.removeAttribute(i) : e.setAttribute(i, String(t));
	};
	return t.set(n, r, s);
};
// node_modules/motion-dom/dist/es/effects/svg/index.mjs
function Sa(e, t, n, r) {
	return B.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, r, () => {
		let t = r.get();
		e.setAttribute("stroke-dashoffset", `${-t}`);
	}) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new Di("1 1"), () => {
		let n = t.get("pathLength")?.get() ?? 1, r = t.get("pathSpacing")?.get();
		e.setAttribute("stroke-dasharray", `${n} ${r ?? 1 - Number(n)}`);
	}), t.set(n, r, void 0, t.get("stroke-dasharray")));
}
var Ca = /*@__PURE__*/ ua((e, t, n, r) => n.startsWith("path") && !q.has(n) ? Sa(e, t, n, r) : n.startsWith("attr") ? xa(e, t, n, r, wa(n)) : n === "d" ? t.set(n, r, () => {
	let t = r.get()?.replace(/path\(|["')]/g, "");
	t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
}) : (q.has(n) || fa.has(n) || hr(n) || n in e.style ? ma : xa)(e, t, n, r), {
	test: sa,
	read: (e, t) => q.has(t) ? W[t]?.default || 0 : hr(t) || ya.includes(t) ? ga(e, t) || e.getAttribute(va(t)) || 0 : (t = wa(t), e.getAttribute(va(t)) ?? e.getAttribute(t) ?? void 0)
});
function wa(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function Ta({ top: e, left: t, right: n, bottom: r }) {
	return {
		x: {
			min: t,
			max: n
		},
		y: {
			min: e,
			max: r
		}
	};
}
function Ea(e, t) {
	if (!t) return e;
	let n = t({
		x: e.left,
		y: e.top
	}), r = t({
		x: e.right,
		y: e.bottom
	});
	return {
		top: n.y,
		left: n.x,
		bottom: r.y,
		right: r.x
	};
}
// node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function Da(e, t) {
	return Ta(Ea(e.getBoundingClientRect(), t));
}
// node_modules/motion-dom/dist/es/animation/animate/element.mjs
var Oa = {}, ka = (e) => sa(e) ? Ca : _a, Aa = class {
	constructor(e, t) {
		this.effect = e, this.current = t, this.KeyframeResolver = Qi;
	}
	getValue(e) {
		return this.effect.get(this.current, e);
	}
	readValue(e, t) {
		return this.effect.read(this.current, e, t);
	}
	render() {
		this.effect.flush(this.current);
	}
	measureViewportBox() {
		return Da(this.current);
	}
	getProps() {
		return Oa;
	}
};
function ja(e, t, n, r) {
	if (X.current?.track(e), r) return ra((e) => r.getValue(e, null), t, n, r);
	let i = ka(e);
	return ia(i, e, t, n, new Aa(i, e));
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var Ma = /*@__PURE__*/ ua((e, t, n, r) => t.set(n, r, () => {
	e[n] = r.get();
}), {
	test: (e) => h(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	}
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function Na(e, t, n) {
	let r = Wi(e) ? e : Oi(e);
	return r.run(Ri("", r, t, n)), r.animation;
}
// node_modules/motion-dom/dist/es/render/store.mjs
var Pa = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function Fa(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function Ia(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && Fa(t) ? ca(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function La(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function Ra(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function za(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : Ra(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function Ba(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (c(e, i), r--);
	}
}
function Va(e, t, n, r, i, a) {
	Ba(e, i, a);
	for (let o = 0; o < t.length; o++) e.push({
		value: t[o],
		at: z(i, a, r[o]),
		easing: /* @__PURE__ */ he(n, o)
	});
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function Ha(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function Ua(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var Wa = "easeInOut", Ga = 20;
function Ka(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), f = 0, p = 0, m = 0, h = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : za(p, e, f, u);
		for (let n = 0; n < e.length; n++) {
			let g = e[n];
			if (typeof g == "string") {
				u.set(g, p);
				continue;
			}
			if (!Array.isArray(g)) {
				let e = g.at === void 0 ? p : s(g.at);
				"sequence" in g ? (f = p = e, p = h(g.sequence, e), f = e, a = Math.max(a, p)) : u.set(g.name, e);
				continue;
			}
			let [_, v, y = {}] = g;
			y.at !== void 0 && (p = s(y.at));
			let b = 0, x = (e, n, r, a = 0, s = 0) => {
				let c = Ya(e), { delay: l = 0, times: u = V(c), type: f = t.type || "keyframes", repeat: h, repeatType: g, repeatDelay: _ = 0, ...v } = n, { ease: y = t.ease || "easeOut", duration: x } = n;
				r.mixer ||= n.mixer;
				let C = typeof l == "function" ? l(a, s) : l, w = c.length, T = wr(f) ? f : i?.[f || "keyframes"];
				if (w <= 2 && T) {
					let e = 100;
					if (w === 2 && Qa(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						...v
					};
					x !== void 0 && (n.duration = /* @__PURE__ */ S(x));
					let r = Ft(n, e, T);
					y = r.ease, x = r.duration;
				}
				x ??= o;
				let ee = p + C;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let te = u.length - c.length;
				if (te > 0 && dn(u, te), c.length === 1 && c.unshift(null), h && typeof process < "u" && process.env.NODE_ENV !== "production" && d(h < Ga, `Sequence segments can't repeat ${h} times — ignoring repeat option. Use a value below ${Ga} or apply repeat at the sequence level instead.`), h && h < Ga) {
					let e = x > 0 ? _ / x : 0;
					x = La(x, h, _);
					let t = [...c], n = [...u];
					y = Array.isArray(y) ? [...y] : [y];
					let r = [...y], i = g === "reverse" || g === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), g === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ ie(e) : e)));
					for (let s = 0; s < h; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), y.push(e === 0 ? "linear" : /* @__PURE__ */ he(f, e - 1));
					}
					Ha(u, h, e);
				}
				let E = ee + x;
				Va(r, c, y, u, ee, E), b = Math.max(C + x, b), m = Math.max(E, m);
			};
			if (Wi(_)) {
				let e = qa(_, c);
				x(v, y, Ja("default", e));
			} else {
				let e = Ia(_, v, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					v = v, y = y;
					let r = qa(e[n], c);
					for (let e in v) x(v[e], Xa(y, e), Ja(e, r), n, t);
				}
			}
			f = p, p += b, a = Math.max(a, p);
		}
		return a;
	};
	h(e, 0), a && (a.duration = m, a.labels = u);
	let { type: g, ..._ } = t;
	return c.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(Ua);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ b(0, m, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(Wa)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
				keyframes: {},
				transition: {}
			});
			let u = s.get(r);
			u.keyframes[i] = o, u.transition[i] = {
				..._,
				duration: m,
				ease: l,
				times: c,
				mixer: a.mixer || t.mixer,
				...n
			};
		}
	}), s;
}
function qa(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function Ja(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function Ya(e) {
	return Array.isArray(e) ? e : [e];
}
function Xa(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var Za = (e) => typeof e == "number", Qa = (e) => e.every(Za);
// node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function $a(e, t) {
	return Wi(e) || typeof e == "number" || typeof e == "string" && !Fa(t);
}
function eo(e, t, n, r) {
	let i = [];
	if ($a(e, t)) i.push(Na(e, Fa(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return i;
		let a = Ia(e, t, r), o = a.length;
		process.env.NODE_ENV !== "production" && f(!!o, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < o; e++) {
			let r = a[e], s = { ...n };
			"delay" in s && typeof s.delay == "function" && (s.delay = s.delay(e, o)), r instanceof Element ? i.push(...ja(r, t, s, Pa.get(r))) : i.push(...ia(na(r) ?? Ma, r, t, s));
		}
	}
	return i;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function to(e, t, n, r) {
	let i = [], a = Ka(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = Oi(0);
			return n.on("change", t), e.length === 1 ? [n, [0, 1]] : e.length === 2 ? [
				n,
				[0, 1],
				e[1]
			] : [
				n,
				e[1],
				e[2]
			];
		}
		return e;
	}), t, n, { spring: sn }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion;
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...eo(n, e, {
			...t,
			reduceMotion: o
		}));
	}), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var no = 0;
function Z({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function ro(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var io = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function ao(e) {
	e.pause(), e.time = 0, e.stop();
}
var oo = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = X.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new Ci(n), this.watch()) : (this.invalidate(), this.flush());
	}
	add(t, n) {
		return t instanceof e && t.adopt(this), this.push({
			item: t,
			at: n
		});
	}
	call(e, t) {
		return this.push({
			item: e,
			at: t,
			marker: {
				name: "_m" + no++,
				time: 0,
				callback: e
			}
		});
	}
	addPause(e, t) {
		return this.push({
			item: t || {},
			at: e,
			marker: {
				name: "_m" + no++,
				time: 0,
				callback: t,
				pause: !0
			}
		});
	}
	move(e, t) {
		return this.entries.forEach((n) => {
			n.item === e && (n.at = t);
		}), this.invalidate();
	}
	remove(t) {
		return t instanceof e && (t.parent = void 0), this.entries = this.entries.filter((e) => e.item !== t), this.invalidate();
	}
	clear() {
		return this.entries = [], this.invalidate();
	}
	getLabelTime(e) {
		return this.flush(), this.labels.get(e);
	}
	seek(e) {
		return this.time = this.resolve(e), this;
	}
	playTo(e) {
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = Z(this.options, n, r), a = Z(this.options, n, t, i)[1], o = Math.abs(this.speed);
		return this.speed = a < r ? -o : o, this.stopAt = t, this.clock || this.invalidate(), this.play(), this;
	}
	reverse() {
		return this.speed = -this.speed, this.play(), this;
	}
	get progress() {
		return this.duration ? this.time / this.duration : 0;
	}
	set progress(e) {
		this.time = e * this.duration;
	}
	get time() {
		return this.active()?.time ?? 0;
	}
	set time(e) {
		this.flush(), this.prevTime = e, this.group && (this.group.time = e), this.repeatIndex = this.currentRepeat();
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		this.playbackSpeed = e, this.group && (this.group.speed = e);
	}
	get duration() {
		return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
	}
	get iterationDuration() {
		return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
	}
	get state() {
		return this.active()?.state ?? "idle";
	}
	get startTime() {
		return this.active()?.startTime ?? null;
	}
	play() {
		this.flush(), this.isPaused = !1, this.group?.play(), this.isDone && (this.newFinished(), this.watch());
	}
	pause() {
		this.flush(), this.isPaused = !0, this.group?.pause();
	}
	cancel() {
		this.flush(), this.group?.cancel();
	}
	complete() {
		this.flush(), this.group?.complete();
	}
	attachTimeline(e) {
		return this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
			this.scrollTimeline = void 0, this.detachScroll?.();
		};
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
	active() {
		return this.flush(), this.group?.animations.length ? this.group : void 0;
	}
	push(e) {
		return this.entries.push(e), this.invalidate();
	}
	invalidate() {
		return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
	}
	flush() {
		this.isDirty && !this.parent && !this.isKilled && this.build();
	}
	adopt(e) {
		this.group &&= (ao(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, ao(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = X.current;
		X.current = this.motionScope;
		let h;
		try {
			h = to(this.toSequence(f), {
				defaultTransition: r,
				...d
			}, l, p);
		} finally {
			X.current = m;
		}
		let g = p.labels, _ = d.duration ?? p.duration, v = p.duration ? _ / p.duration : 1;
		if (g.forEach((e, t) => g.set(t, e * v)), this.markers = [], f.forEach((e, t) => {
			e.time = g.get(t), g.delete(t), _ = Math.max(_, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = g, this.totalDuration = _, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = Oi(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = Na(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new Ci(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = Z(this.options, e, n);
		n > b && (n = Z(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), io(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? io(n, r) : r === void 0 ? n : Array.isArray(n) ? ro(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : Ra(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return Z(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
	}
	onClock(e) {
		let t = this.prevTime;
		if (this.prevTime = e, this.isRebuilding) return;
		let { onUpdate: n, onRepeat: r, repeatType: i = "loop" } = this.options;
		n?.(e);
		let a = this.currentRepeat(), o = a > this.repeatIndex ? 1 : -1;
		for (; a !== this.repeatIndex;) {
			let e = this.speed > 0 == (i === "loop" || !(this.repeatIndex % 2)), n = e ? this.totalDuration : 0;
			if (this.cross(t, n)) return;
			this.repeatIndex += o, r?.(), t = i === "loop" ? e ? -1 : 1e400 : n;
		}
		this.cross(t, e);
	}
	cross(e, t) {
		if (e === t) return;
		let n = t > e, r = (r) => n ? r > e && r <= t : r < e && r >= t, i = n ? this.markers : [...this.markers].reverse();
		for (let e of i) if (r(e.time) && (e.callback?.(n ? 1 : -1), e.pause)) return this.pauseAt(e.time);
		if (this.stopAt !== void 0 && r(this.stopAt)) return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
	}
	pauseAt(e) {
		return this.pause(), this.time = Z(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
	}
	watch() {
		let e = this.group;
		e.finished.then(() => {
			if (e !== this.group || this.isDone) return;
			this.isDone = !0;
			let { onComplete: t, onReverseComplete: n } = this.options, r = this.speed < 0 && n || t, i = this.resolveFinished;
			r?.(), i();
		});
	}
	newFinished() {
		this.isDone = !1, this.finished = new Promise((e) => {
			this.resolveFinished = e;
		});
		let { scope: e } = this.options, t = this.motionScope?.add(() => {
			this.isKilled = !0, this.stop();
		});
		e?.animations.push(this), this.finished.then(() => {
			t?.(), e && c(e.animations, this);
		});
	}
};
// node_modules/framer-motion/dist/es/animation/animate/index.mjs
function so(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function co(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = X.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (so(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new oo(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new oo([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
				u || (() => {}),
				Array.isArray(i) ? i : [e, i],
				{
					...l,
					onUpdate: void 0
				}
			] : [
				e,
				i,
				l
			]], {
				...s,
				onComplete: n,
				scope: t
			}, eo(e, i, l, t));
		}
		return c;
	}
	return i;
}
var lo = /* @__PURE__ */ Object.assign(/* @__PURE__ */ co(), {
	addEffect: ea,
	removeEffect: ta
}), uo = class {
	#e;
	#t = {};
	#n = 0;
	#r = 0;
	#i = (e) => e;
	#a = 0;
	#o = !1;
	#s;
	#c;
	#l;
	#u;
	#d = !1;
	constructor(e) {
		this.#e = e;
	}
	to(e, t) {
		return this.#t = e, this.#n = Math.max(t, 0) / 1e3, this;
	}
	onUpdate(e) {
		return this.#s = e, this;
	}
	onComplete(e) {
		return this.#c = e, this;
	}
	easing(e) {
		return this.#i = e, this;
	}
	delay(e) {
		return this.#r = e / 1e3, this;
	}
	repeat(e) {
		return this.#a = e, this;
	}
	yoyo(e) {
		return this.#o = e, this;
	}
	chain(e) {
		return this.#l = e, this;
	}
	start() {
		if (this.#u) return this;
		let e = {};
		for (let t of Object.keys(this.#t)) e[t] = this.#e[t];
		return this.#u = lo(e, this.#t, {
			duration: this.#n,
			delay: this.#r,
			ease: this.#i,
			repeat: this.#a,
			...this.#o ? { repeatType: "reverse" } : {},
			reduceMotion: !1,
			onUpdate: () => {
				this.#d || (Object.assign(this.#e, e), this.#s?.(this.#e));
			},
			onComplete: () => this.#f()
		}), this;
	}
	#f() {
		this.#d || (Object.assign(this.#e, this.#t), this.#s?.(this.#e), this.#d = !0, this.#c?.(), this.#l?.start());
	}
	stop() {
		return this.#u?.stop(), this;
	}
	end() {
		if (this.#d) return this;
		let e = {}, t = this, n = this;
		for (; t;) Object.assign(e, t.#t), t.#u?.stop(), t.#d = !0, n = t, t = t.#l;
		return Object.assign(this.#e, e), this.#s?.(this.#e), n.#c?.(), this;
	}
	kill() {
		let e = this;
		for (; e;) e.#u?.stop(), e.#d = !0, e = e.#l;
	}
	pause() {
		return this.#u?.pause(), this;
	}
	resume() {
		return this.#u?.play(), this;
	}
	isPaused() {
		return this.#u?.state === "paused";
	}
}, fo = "trans\n", po = "tsy nm:", mo = class e {
	static #e = {};
	static #t;
	static init(t) {
		e.destroy(), e.#t = t;
	}
	static destroy() {
		e.stopAllTw();
	}
	static stopAllTw() {
		for (let t of Object.values(e.#e)) t.tw?.kill();
		e.#e = {};
	}
	static get liveCount() {
		return Object.keys(e.#e).length;
	}
	static setTwProp(e, n) {
		let i = t(n, "repeat", 1);
		return e.delay(t(n, "delay", 0)).easing(this.ease(n.ease)).repeat(i > 0 ? i - 1 : 1e400).yoyo(r(n, "yoyo", !1));
	}
	static #n(e) {
		return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
	}
	static #r = {
		"Back.In": (e) => e === 1 ? 1 : e * e * (2.70158 * e - 1.70158),
		"Back.InOut": (e) => {
			let t = 2.5949095;
			return (e *= 2) < 1 ? .5 * (e * e * (3.5949095 * e - t)) : .5 * ((e -= 2) * e * (3.5949095 * e + t) + 2);
		},
		"Back.Out": (e) => e === 0 ? 0 : --e * e * (2.70158 * e + 1.70158) + 1,
		"Bounce.In": (t) => 1 - e.#n(1 - t),
		"Bounce.InOut": (t) => t < .5 ? (1 - e.#n(1 - t * 2)) * .5 : e.#n(t * 2 - 1) * .5 + .5,
		"Bounce.Out": (t) => e.#n(t),
		"Circular.In": (e) => 1 - Math.sqrt(1 - e * e),
		"Circular.InOut": (e) => (e *= 2) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1),
		"Circular.Out": (e) => Math.sqrt(1 - --e * e),
		"Cubic.In": (e) => e * e * e,
		"Cubic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2),
		"Cubic.Out": (e) => --e * e * e + 1,
		"Elastic.In": (e) => e === 0 ? 0 : e === 1 ? 1 : -(2 ** (10 * (e - 1))) * Math.sin((e - 1.1) * 5 * Math.PI),
		"Elastic.InOut": (e) => e === 0 ? 0 : e === 1 ? 1 : (e *= 2, e < 1 ? -.5 * 2 ** (10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) : .5 * 2 ** (-10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) + 1),
		"Elastic.Out": (e) => e === 0 ? 0 : e === 1 ? 1 : 2 ** (-10 * e) * Math.sin((e - .1) * 5 * Math.PI) + 1,
		"Exponential.In": (e) => e === 0 ? 0 : 1024 ** (e - 1),
		"Exponential.InOut": (e) => e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? .5 * 1024 ** (e - 1) : .5 * (-(2 ** (-10 * (e - 1))) + 2),
		"Exponential.Out": (e) => e === 1 ? 1 : 1 - 2 ** (-10 * e),
		"Linear.None": (e) => e,
		"Quadratic.In": (e) => e * e,
		"Quadratic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e : -.5 * (--e * (e - 2) - 1),
		"Quadratic.Out": (e) => e * (2 - e),
		"Quartic.In": (e) => e * e * e * e,
		"Quartic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e * e : -.5 * ((e -= 2) * e * e * e - 2),
		"Quartic.Out": (e) => 1 - --e * e * e * e,
		"Quintic.In": (e) => e * e * e * e * e,
		"Quintic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e * e * e : .5 * ((e -= 2) * e * e * e * e + 2),
		"Quintic.Out": (e) => --e * e * e * e * e + 1,
		"Sinusoidal.In": (e) => 1 - Math.sin((1 - e) * Math.PI / 2),
		"Sinusoidal.InOut": (e) => .5 * (1 - Math.sin(Math.PI * (.5 - e))),
		"Sinusoidal.Out": (e) => Math.sin(e * Math.PI / 2)
	};
	static ease(e) {
		if (!e) return (e) => e;
		let t = this.#r[e];
		if (!t) throw "異常なease指定です";
		return t;
	}
	static aLayerPrpNm = [
		"alpha",
		"height",
		"rotation",
		"scale_x",
		"scale_y",
		"pivot_x",
		"pivot_y",
		"width",
		"x",
		"y"
	];
	static cnvTweenArg(t, n) {
		let r = {};
		for (let i of e.aLayerPrpNm) {
			let e = t[i];
			if (!e) continue;
			let a = String(e), o = a.startsWith("="), s = o ? a.slice(1) : a;
			if (!s) continue;
			let [c = "0", l] = s.split(","), u = r[i] = parseFloat(c);
			l && (r[i] += Math.round(Math.random() * (parseFloat(l) - u + 1))), o && (r[i] += parseFloat(n[i]));
		}
		return r;
	}
	static tween(e, n, r, a, o, s, c, l = !0, u = "") {
		let d = this.#t.isSkipping ? 0 : t(n, "time", NaN);
		this.#e[e]?.tw?.kill();
		let f = new uo(r).to(a, d).onUpdate((e) => o(e));
		this.setTwProp(f, n), this.#e[e] = {
			tw: f,
			onEnd: c,
			layer: u
		};
		let { path: p } = n, m = f;
		if (p) {
			i.debugLog && console.group(`🍝 [${n[":タグ名"] ?? ""}] path=${p}= start(${String(r.x)},${String(r.y)},${String(r.alpha)})`);
			for (let { groups: e } of p.matchAll(this.#i)) {
				let { x: t, x2: a, y: o, y2: s, o: c, o2: l, json: u } = e, f = {};
				if (u) try {
					f = JSON.parse(u);
				} catch (e) {
					console.error(`🍝 json=${u} ` + String(e));
					continue;
				}
				else {
					let e = t ?? a;
					e && (f.x = e);
					let n = o ?? s;
					n && (f.y = n);
					let r = c ?? l;
					r && (f.alpha = Number(r));
				}
				let p = this.cnvTweenArg(f, r);
				i.debugLog && console.info(`🍝 ${u ?? `{x:${String(t)} y:${String(o)} o:${String(c)}}`} => hTo:${JSON.stringify(p)}`);
				let h = new uo(r).to(p, d);
				this.setTwProp(h, n), m.chain(h), m = h;
			}
			i.debugLog && console.groupEnd();
		}
		m.onComplete(() => {
			let t = this.#e[e];
			t?.tw && (delete this.#e[e], t.tw = void 0, f.stop(), t.onEnd?.(), s(), $.notifyEndProc(po + e));
		});
		let { chain: h } = n;
		if (h) {
			let e = this.#e[h];
			if (!e?.tw) throw `${h}は存在しない・または終了したトゥイーンです`;
			delete e.onEnd, e.tw.chain(f);
		} else l && f.start();
		return f;
	}
	static #i = /\(\s*(?:(?<x>[-=\d.]+)|(['"])(?<x2>.*?)\2)?(?:\s*,\s*(?:(?<y>[-=\d.]+)|(['"])(?<y2>.*?)\5)?(?:\s*,\s*(?:(?<o>[-=\d.]+)|(['"])(?<o2>.*?)\8))?)?|(?<json>\{[^{}]*})/g;
	static wt(e) {
		if (!this.#e["trans\n"]?.tw) return !1;
		let t = () => this.stopEndTrans();
		return $.beginProc(fo, t, !0, r(e, "canskip", !0) ? t : void 0), !0;
	}
	static stopEndTrans() {
		this.#e[fo]?.tw?.stop().end();
	}
	static stopTsyByLayer(e) {
		for (let [t, n] of Object.entries(this.#e)) n.layer && e.includes(n.layer) && (n.tw?.kill(), delete this.#e[t]);
	}
	static wait_tsy(e) {
		let t = this.#a(e), n = this.#e[t]?.tw;
		if (!n) return !1;
		let i = () => n.end();
		return $.beginProc(po + t, i, !0, r(e, "canskip", !0) ? i : void 0), !0;
	}
	static #a(e) {
		let { layer: t = "", id: n, name: r } = e, i = n ? `frm\n${n}` : r ?? t;
		if (!i) throw "トゥイーンが指定されていません";
		return i;
	}
	static stop_tsy(e) {
		let t = this.#a(e);
		return this.#e[t]?.tw?.stop().end(), !1;
	}
	static pause_tsy(e) {
		let t = this.#a(e);
		return this.#e[t]?.tw?.pause(), !1;
	}
	static resume_tsy(e) {
		let t = this.#a(e);
		return this.#e[t]?.tw?.resume(), !1;
	}
}, Q = class e {
	static #e = /* @__PURE__ */ new Set();
	static #t;
	static get rs() {
		return this.#t;
	}
	constructor() {
		e.#t = this;
	}
	static #n = {};
	static #r = {};
	static setEvt2Fnc(e, t, n) {
		e ? this.#r[t] = n : this.#n[t] = n;
	}
	static getEvt2Fnc = (e) => this.#n[e] ?? this.#r[e];
	static clear_eventer(e, t, n) {
		if (!e.startsWith("dom=")) return;
		let r = t ? this.#r[n] : this.#n[n];
		r && this.getHtmlElmList(e).el.forEach((e) => e.removeEventListener("click", r)), t ? delete this.#r[n] : delete this.#n[n];
	}
	static popLocalEvts() {
		let e = this.#n;
		return this.#n = {}, e;
	}
	static pushLocalEvts(e) {
		this.#n = e;
	}
	static clear_event(e) {
		let t = r(e, "global", !1), n = t ? this.#r : this.#n;
		for (let [e, t] of Object.entries(n)) e.startsWith("dom=") && this.getHtmlElmList(e).el.forEach((e) => e.removeEventListener("click", t));
		return t ? this.#r = {} : this.#n = {}, !1;
	}
	static getHtmlElmList(e) {
		let t = e.indexOf(":"), n = "";
		if (t >= 0) {
			let r = e.slice(4, t), i = `const.sn.frm.${r}`;
			if (!$.val.getVal(`tmp:${i}`, 0)) throw `HTML【${r}】が読み込まれていません`;
			let a = document.getElementById(r);
			if (!a) throw `HTML【${r}】の要素(id=${r})がありません`;
			let o = a.contentWindow;
			return n = e.slice(t + 1), {
				el: o.document.querySelectorAll(n),
				id: r,
				sel: n
			};
		}
		return n = e.slice(4), {
			el: document.querySelectorAll(n),
			id: "",
			sel: n
		};
	}
	static waitRsvEvent(e, t) {
		$.val.saveKidoku(), t ? this.#n.click = this.#n.enter = this.#n.arrowdown = this.#n["wheel.y>0"] = () => t() : (delete this.#n.click, delete this.#n.enter, delete this.#n.arrowdown, delete this.#n["wheel.y>0"]), this.getEvt2Fnc = e ? (e) => this.#n[e] ?? this.#r[e] : (e) => this.#n[e], $.scrItr.noticeWait(), i.debugLog && console.log("🎍 wait event... %o", {
			local: Object.keys(this.#n),
			global: Object.keys(this.#r)
		});
	}
	static waitRsvEvent4Paging() {
		if (this.waitRsvEvent(!0), this.aKeysAtPaging.length === 0) {
			this.getEvt2Fnc = (e) => this.#n[e] ?? this.#r[e];
			return;
		}
		let e = {};
		for (let t of this.aKeysAtPaging) {
			let n = this.#r[t];
			n && (e[t] = n);
		}
		this.getEvt2Fnc = (t) => this.#n[t] ?? e[t];
	}
	fire(t, r) {
		let i = t.toLowerCase(), a = e.#i.exec(i)?.[0] ?? "";
		switch (a) {
			case "click":
			case "rightclick":
			case "middleclick":
			case "enter":
			case "arrowdown":
			case "btn":
				if ($.evtMng.isSkipping) break;
				if (!e.isFirstFire()) return;
		}
		if (a === "enter") {
			let e = $.fcs.getFocus();
			if (e instanceof o) {
				e.emit(n, new PointerEvent(n));
				return;
			}
		}
		let s = e.getEvt2Fnc(i);
		s && (r.stopImmediatePropagation?.(), (i.startsWith("dom=") || !$.layMng.clickTxtLay()) && s(r));
	}
	static #i = /btn|\w+$/;
	get skip_enabled() {
		return $.skip_enabled;
	}
	isWait = !1;
	static #a = !1;
	static isFirstFire() {
		return !e.#a && (e.#a = !0, !0);
	}
	static resetFired() {
		e.#a = !1;
	}
	static aPage;
	static lenPage = 0;
	static posPage = 0;
	static styPaging;
	static INI_STYPAGE = "color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;";
	static aKeysAtPaging = [];
	static recodePage(e = !1) {
		if (!$.val.getVal("save:sn.doRecLog")) return;
		let { fn: t, idx: n } = $.scrItr.nowScrIdx(), r = `${String(n - 1)}:` + t;
		if (this.aPage.findIndex((e) => e.key === r) > -1) return;
		i.debugLog && console.log(`📜 %crecodePage === week:${String(e)} lenPage:${String(this.lenPage)} len:${String(this.aPage.length)} POP:${String(this.aPage.at(-1)?.week)}`, "color:#3B0;"), this.aPage.at(-1)?.week && this.aPage.pop();
		let { max_len: a } = $.cfg.oCfg.log, o = $.scrItr.nowMark();
		o.hSave["const.sn.sLog"] = "[]", this.aPage.push({
			key: r,
			week: e,
			fn: $.val.getVal("save:const.sn.scriptFn", t),
			index: $.val.getVal("save:const.sn.scriptIdx", 0),
			mark: o
		}) > a && (this.aPage = this.aPage.slice(-a)), this.lenPage = this.aPage.length, i.debugLog && (console.log(`   %clenPage:${String(this.lenPage)} (base=${o.hPages.base.fore.sBkFn} 0=${o.hPages[0].fore.sBkFn} mes=${String(/color: \w+;/.exec((o.hPages.mes?.fore).txs.cssText))})%c mark:%o`, "color:#3B0;", "", o), console.table(this.aPage)), $.val.setVal_Nochk("sys", "const.sn.aPageLog", JSON.stringify(this.aPage));
	}
	static playbackPage(e, t) {
		this.aPage = JSON.parse(e), this.lenPage = this.aPage.length, this.posPage >= this.lenPage && (this.posPage = this.lenPage - 1), this.styPaging = t;
	}
	beginProc() {
		new go();
	}
	endProc() {
		new ho();
	}
	l(t) {
		if (!$.tagL_enabled) return !1;
		if (e.recodePage(!0), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecLineWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if ("ps".includes(String($.val.getVal("sys:sn.skip.mode")))) return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakLine(t), $.goTxt()), new _o(t), !0;
	}
	p(t) {
		if (e.recodePage(), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecPageWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if (String($.val.getVal("sys:sn.skip.mode")) === "s") return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakPage(t), $.goTxt()), new _o(t), !0;
	}
	s(t) {
		return e.recodePage(), $.cancelAutoSkip(), new _o(t), !0;
	}
	wait(n) {
		let i = t(n, "time", NaN);
		if ($.skip_enabled) return !$.skip_all && !$.scrItr.isNextKidoku && $.cancelAutoSkip(), !1;
		let a = new uo({ v: 0 }), o = "wait", s = () => {
			a.stop(), $.notifyEndProc(o);
		};
		a.to({ v: 1 }, i).onComplete(s).start(), e.#e.add(a);
		let c = r(n, "canskip", !0);
		return $.beginProc(o, s, !0, c ? s : void 0), !0;
	}
	page(t) {
		if (!("clear" in t || "to" in t || "style" in t)) throw "clear,style,to いずれかは必須です";
		let { key: n, style: i } = t;
		return n && (e.aKeysAtPaging = n.split(",")), i ? (e.styPaging = i, $.val.setVal_Nochk("save", "const.sn.styPaging", i), !1) : (r(t, "clear", !1) && (e.aPage = [], e.lenPage = 0, e.posPage = 0, $.val.setVal_Nochk("sys", "const.sn.aPageLog", "[]"), $.val.setVal_Nochk("save", "const.sn.styPaging", e.INI_STYPAGE)), !1);
	}
	static destroy() {
		for (let t of e.#e) t.kill();
		e.#e.clear(), this.#n = {}, this.#r = {}, this.aPage = [], this.lenPage = 0, this.posPage = 0;
	}
}, ho = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_go", "color:#3B0;"), $.main.resume();
	}
	fire(e, t) {}
}, go = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_proc", "color:#3B0;");
	}
}, _o = class extends Q {
	constructor(e) {
		super(), i.debugLog && console.log("📖 => %cReadingState_wait", "color:#3B0;");
		let t = () => {}, n = r(e, "global", !0);
		switch (e[":タグ名"]) {
			case "wait": return;
			case "s":
				Q.waitRsvEvent(n);
				return;
			case "p":
				t = () => {
					r(e, "er", !1) && $.hTag.er(e), new ho();
				};
				break;
			default: t = () => new ho();
		}
		Q.waitRsvEvent(n, t);
	}
	isWait = !0;
	page(e) {
		let t = super.page(e), { to: n } = e;
		if (!n) return t;
		if (Q.lenPage < 2) return !1;
		switch (n) {
			case "oldest":
				e.to = "prev", Q.posPage = 1;
				break;
			case "newest":
			case "prev":
				e.to = "prev", Q.posPage = Q.lenPage - 1;
				break;
			default: return !1;
		}
		return vo.go(e);
	}
}, vo = class e extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_page", "color:#3B0;"), $.val.setVal_Nochk("tmp", "const.sn.isPaging", !0);
	}
	static go(t) {
		return new e().page(t);
	}
	#e = !0;
	get skip_enabled() {
		return this.#e;
	}
	isWait = !1;
	beginProc() {
		$.main.stop();
	}
	endProc() {
		$.main.resume();
	}
	l(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new ho().l(e)) : (r(e, "visible", !0) && $.layMng.breakLine(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.aPage[Q.posPage]?.week ? (Q.waitRsvEvent4Paging(), !0) : !1) : super.l(e);
	}
	p(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new ho().p(e)) : (r(e, "visible", !0) && $.layMng.breakPage(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.waitRsvEvent4Paging(), !0) : super.p(e);
	}
	s(e) {
		return new _o(e), !0;
	}
	wait() {
		return !1;
	}
	page(e) {
		let { to: t, style: n, clear: r } = e;
		if (n || r) return !1;
		switch (i.debugLog && console.log(`📜 %cpage() pos:${String(Q.posPage)}%c len:${String(Q.lenPage)} to:${String(t)}`, "color:#3B0;", ""), t) {
			case "oldest":
				if (Q.posPage === 0) return !1;
				Q.posPage = 0;
				break;
			case "prev":
				if (Q.posPage === 0) return !1;
				--Q.posPage;
				break;
			case "next":
				if (Q.posPage === Q.lenPage - 1) return !1;
				++Q.posPage;
				break;
			case "newest":
				if (Q.posPage === Q.lenPage - 1) return !1;
				Q.posPage = Q.lenPage - 1;
				break;
			case "exit":
				Q.posPage = Q.lenPage - 1;
				break;
			case "load":
				Q.lenPage = Q.posPage + 1, Q.aPage = Q.aPage.slice(0, Q.lenPage), this.#t();
				break;
			default: throw `属性to「${String(t)}」は異常です`;
		}
		Q.posPage === Q.lenPage - 1 && this.#t();
		let a = Q.aPage[Q.posPage];
		if (!a) throw `posPage異常:${String(Q.posPage)}`;
		let { fn: o, index: s, mark: c } = a;
		if (i.debugLog) {
			let e = $.scrItr.nowMark(), { week: t } = Q.aPage[Q.posPage] ?? { week: !1 };
			console.log(`   -- fn:${o} i:${String(s)} pos:${String(Q.posPage)} (base=%c${(e.hPages.base?.fore).sBkFn}%c 0=%c${(e.hPages[0]?.fore).sBkFn}%c mes=%c${String(/color: \w+;/.exec((e.hPages.mes?.fore).txs.cssText))}%c) week:${String(t)} A:${String(Q.posPage === Q.lenPage - 1)}\n   styPaging=%c${Q.styPaging}%c\n   mark:%o`, "background-color:#3B0; color:#000;", "", "background-color:#B4F; color:#000;", "", "color:#B68;", "", Q.styPaging, "", c);
		}
		return $.scrItr.loadFromMark({
			fn: o,
			index: s
		}, c);
	}
	#t() {
		$.val.setVal_Nochk("tmp", "const.sn.isPaging", !1), this.#e = !1;
	}
}, $ = class {
	static beginProc(t, r, a = !0, o) {
		if (i.debugLog && console.log(`📖.beginProc id:%c${t}%c onNotify:${String(r)} endProc:${String(a)} onClickSkip:${String(o)}`, "color:#3B0;", ""), this.#e(), this.#r = t, r) {
			let { promise: e, resolve: t } = Promise.withResolvers();
			e.then((e) => {
				i.debugLog && console.log(`📖.callBack id:%c${e}%c`, "color:#3B0;", ""), r(), a ? this.endProc(e) : this.#e();
			}), this.#n = t;
		}
		if (o) {
			let r = () => {
				this.cancelAutoSkip(), Q.isFirstFire(), o(), a && this.endProc(t);
			};
			this.#t.add(this.main.cvs, n, (e) => {
				e.stopPropagation(), r();
			}), this.#t.add(document, e, (e) => {
				e.isComposing || (e.stopPropagation(), r());
			}), this.procWheel4wle(this.#t, r);
		}
		Q.rs.beginProc();
	}
	static #e() {
		this.#r = "", this.#n = () => {}, this.#t.clear();
	}
	static #t = new a();
	static #n = () => {};
	static notifyEndProc(e) {
		i.debugLog && console.log(`📖.notifyEndProc id:%c${e}%c=${String(this.#r === e)}`, "color:#3B0;", ""), this.#r === e && this.#n(e);
	}
	static endProc(e) {
		i.debugLog && console.log(`📖.endProc id:%c${e}%c=${String(this.#r === e)}`, "color:#3B0;", ""), this.#r === e && (Q.rs.endProc(), this.#e());
	}
	static #r = "";
	static get procID() {
		return `RP_${this.scrItr.scriptFn}:${String(this.scrItr.idxToken)}_`;
	}
	static fire(e, t, n = !1) {
		n && this.cancelAutoSkip(), Q.rs.fire(e, t);
	}
	static get isSkipping() {
		return Q.rs.skip_enabled;
	}
	static get isWait() {
		return Q.rs.isWait;
	}
	static tagL_enabled = !0;
	static skip_all = !1;
	static skip_enabled = !1;
	static auto_enabled = !1;
	static cfg;
	static hTag;
	static main;
	static val;
	static scrItr;
	static layMng;
	static goTxt = () => {};
	static get needGoTxt() {
		return this.layMng.needGoTxt;
	}
	static evtMng;
	static sndMng;
	static procWheel4wle;
	static fcs;
	static init(e, t, n, r, i, a, o, s, c) {
		this.cfg = e, this.hTag = t, this.main = n, this.val = r, this.scrItr = i, this.layMng = a, this.goTxt = () => a.goTxt(), this.evtMng = o, this.sndMng = s, this.procWheel4wle = c, r.defTmp("sn.tagL.enabled", () => this.tagL_enabled), r.defValTrg("tmp:sn.tagL.enabled", (e, t) => {
			this.tagL_enabled = String(t) !== "false";
		}), r.defTmp("sn.skip.all", () => this.skip_all), r.defValTrg("tmp:sn.skip.all", (e, t) => {
			this.skip_all = String(t) !== "false";
		}), r.defTmp("sn.skip.enabled", () => this.skip_enabled), r.defValTrg("tmp:sn.skip.enabled", (e, t) => {
			this.skip_enabled = String(t) !== "false";
		}), r.defTmp("sn.auto.enabled", () => this.auto_enabled), r.defValTrg("tmp:sn.auto.enabled", (e, t) => {
			this.auto_enabled = String(t) !== "false";
		}), t.l = (e) => Q.rs.l(e), t.p = (e) => Q.rs.p(e), t.s = (e) => Q.rs.s(e), t.wait = (e) => Q.rs.wait(e), t.waitclick = (e) => Q.rs.s(e), t.page = (e) => Q.rs.page(e), new go(), t.jump({ fn: "main" });
	}
	static setFcs(e) {
		this.fcs = e;
	}
	static destroy() {
		Q.destroy();
	}
	static cancelAutoSkip() {
		this.tagL_enabled || (this.tagL_enabled = !0, this.val.setVal_Nochk("tmp", "sn.tagL.enabled", !0)), this.skip_enabled && (this.skip_enabled = !1, this.val.setVal_Nochk("tmp", "sn.skip.enabled", !1)), this.auto_enabled && (this.auto_enabled = !1, this.val.setVal_Nochk("tmp", "sn.auto.enabled", !1));
	}
};
export { uo as a, fo as i, Q as n, mo as r, $ as t };

//# sourceMappingURL=Reading.js.map