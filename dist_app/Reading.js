import { i as e, l as t, r as n, s as r, t as i } from "./CmnLib.js";
import { h as a, t as o } from "./EventListenerCtn.js";
// node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
var s = class {
	constructor(e) {
		this.stop = () => {
			for (let e of this.animations) e.stop();
		};
		let t = /* @__PURE__ */ new Set();
		for (let n of e) n && t.add(n.grouped || n);
		this.animations = [...t];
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
		return c(this.animations, "duration");
	}
	get iterationDuration() {
		return c(this.animations, "iterationDuration");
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
function c(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var l = class extends s {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// node_modules/motion-utils/dist/es/array.mjs
function u(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function d(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var f = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function p(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var m = () => {}, h = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (m = (e, t, n) => {
	!e && typeof console < "u" && console.warn(p(t, n));
}, h = (e, t, n) => {
	if (!e) throw Error(p(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var g = {}, _ = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), v = (e) => typeof e == "object" && !!e, y = (e) => /^0[^.\s]+$/u.test(e), b = /* @__NO_SIDE_EFFECTS__ */ (e) => e, x = (...e) => e.reduce((e, t) => (n) => t(e(n))), S = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, C = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return u(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		d(this.subscriptions, e);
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
}, w = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, T = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, E = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, D = /* @__PURE__ */ new Set();
function O(e, t, n) {
	e || D.has(t) || (console.warn(p(t, n)), D.add(t));
}
// node_modules/motion-utils/dist/es/wrap.mjs
var ee = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, te = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function ne(e, t, n, r) {
	return e === t && n === r ? b : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = te(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (te(s + 1e-7, e, n) - i - r);
		}
		return te(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var re = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ie = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), ae = /*@__PURE__*/ ne(.33, 1.53, .69, .99), oe = /*@__PURE__*/ ie(ae), se = /*@__PURE__*/ re(oe), ce = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * oe(e) : .5 * (2 - 2 ** (-10 * (e - 1))), le = (e) => 1 - Math.sin(Math.acos(e)), ue = /* @__PURE__ */ ie(le), k = /* @__PURE__ */ re(le), A = /*@__PURE__*/ ne(.42, 0, 1, 1), de = /*@__PURE__*/ ne(0, 0, .58, 1), fe = /*@__PURE__*/ ne(.42, 0, .58, 1), pe = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function me(e, t) {
	return /* @__PURE__ */ pe(e) ? e[ee(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var he = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", ge = {
	linear: b,
	easeIn: A,
	easeInOut: fe,
	easeOut: de,
	circIn: le,
	circInOut: k,
	circOut: ue,
	backIn: oe,
	backInOut: se,
	backOut: ae,
	anticipate: ce
}, _e = (e) => typeof e == "string", et = (e) => {
	if (/* @__PURE__ */ he(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && h(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ ne(t, n, r, i);
	}
	return _e(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && h(ge[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), ge[e]) : e;
}, j = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, tt;
function nt() {
	tt = void 0;
}
var M = {
	now: () => (tt === void 0 && M.set(j.isProcessing || g.useManualTiming ? j.timestamp : performance.now()), tt),
	set: (e) => {
		tt = e, queueMicrotask(nt);
	}
}, rt = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function it(e, t, n) {
	rt(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var at = (e, t, n) => e.animate(t, n), ot = (e, t, n) => new Animation(new KeyframeEffect(e, t, n));
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function st(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var ct = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, lt = 2e4;
function ut(e, t = 50, n = lt, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function dt(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(ut(o), lt);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ T(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var ft = 100, pt = 10, mt = 1, ht = 800, gt = .3, _t = .3, en = .01, tn = 2, nn = .005, rn = .5, an = .01, on = 10, sn = .05, cn = (e) => e < 0 ? 1 / Math.max(1 + e, sn) : Math.max(1 - e, sn);
function ln(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return fn((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function un(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var dn = 12;
function fn(e, t, n) {
	let r = n;
	for (let n = 1; n < dn; n++) r -= e(r) / t(r);
	return r;
}
var pn = .001;
function mn({ duration: e = ht, bounce: t = gt }) {
	let n, r;
	process.env.NODE_ENV !== "production" && m(e <= /* @__PURE__ */ w(on), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = cn(t);
	e = f(an, on, /* @__PURE__ */ T(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = un(t, i), o = Math.exp(-r);
		return pn - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = un(t * t, i);
		return (-n(t) + pn > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = fn(n, r, a), s = o * ln(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ w(e)
	};
}
var hn = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function gn(e, t) {
	if (hn(e, t)) return e;
	process.env.NODE_ENV !== "production" && m(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function _n(e) {
	let t = gn(e.stiffness), n = gn(e.damping, !0), r = gn(e.mass), i = {
		...e,
		stiffness: t ?? ft,
		damping: n ?? pt,
		mass: r ?? mt,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = cn(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * ln(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, mn(i)), i.isResolvedFromDuration = !0;
		hn(i.stiffness) && hn(i.damping, !0) || (i.stiffness = ft, i.damping = pt);
	}
	return i;
}
function er(e = _t, t = gt) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = _n(n), f = (e) => u ? 0 : -/* @__PURE__ */ T(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ T(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? en : tn), g.restDelta = n.restDelta || (e ? nn : rn);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = un(m, p), t = {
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
		let e = { C: 0 };
		b = () => {
			e.C = g.velocity + m * g.delta;
		}, v = (t) => g.target - Math.exp(-m * t) * (g.delta + e.C * t), y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity);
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
	let x = u && l || null, S = {
		calculatedDuration: x,
		retarget: (e, t) => {
			g.target = e[e.length - 1], g.delta = g.target - e[0], g.velocity = f(t), n.restSpeed && n.restDelta || _(), S.calculatedDuration = x, a.done = !1, b();
		},
		velocity: (e) => /* @__PURE__ */ w(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ w(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(ut(S), lt), t = ct((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var tr = /* @__PURE__ */ Object.assign(er, { applyToOptions: (e) => {
	let t = dt(e, 100, er);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ w(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function nr({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = tr({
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
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var rr = [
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
function ir(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s;
	function c(t) {
		o.has(t) && (n.add(t), e());
		try {
			(a = t)(s);
		} catch (e) {
			queueMicrotask(() => {
				throw e;
			});
		}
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
var ar = 40, or = /* @__PURE__ */ function(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of rr) {
		let t = o[e] = ir(a);
		s[e] = (e, n = !1, i = !1) => (r || v(), t.schedule(e, n, i));
	}
	let { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: h } = o, _ = () => {
		let a = g.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, ar), 1)), n.timestamp = o, n.isProcessing = !0, c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), h.process(n), n.isProcessing = !1, r && t && (i = !1, e(_));
	}, v = () => {
		r = !0, i = !0, n.isProcessing || e(_);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t = 0; t < rr.length; t++) o[rr[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}(typeof requestAnimationFrame < "u" ? requestAnimationFrame : b, !0, j), N = or.schedule, sr = or.cancel, cr = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => N.update(t, e),
		stop: () => sr(t),
		now: () => j.isProcessing ? j.timestamp : M.now()
	};
}, lr = (e) => Math.round(e * 1e5) / 1e5, ur = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), dr = (e) => ur(e) ? fr.test(e.split("/*")[0].trim()) : !1, fr = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function pr(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var mr = (e) => typeof e == "number", hr = {
	test: mr,
	parse: parseFloat,
	transform: (e) => e
}, gr = {
	test: mr,
	parse: parseFloat,
	transform: (e) => f(0, 1, e)
}, _r = {
	test: mr,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, ei = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, ti = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, ni = (e, t) => (n) => !!(typeof n == "string" && ti.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), ri = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(ei);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, ii = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(f(0, 255, e))
}, ai = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + ii.transform(e) + ", " + ii.transform(t) + ", " + ii.transform(n) + ", " + lr(gr.transform(r)) + ")", oi = {
	test: /*@__PURE__*/ ni("rgb", "red"),
	parse: /*@__PURE__*/ ri("red", "green", "blue"),
	transform: ai
}, si = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
}, ci = {
	test: /*@__PURE__*/ ni("#"),
	parse: function(e) {
		let t = e.length > 5 ? 2 : 1, n = si(e, 3, t);
		return {
			red: parseInt(si(e, 0, t), 16),
			green: parseInt(si(e, 1, t), 16),
			blue: parseInt(si(e, 2, t), 16),
			alpha: n ? parseInt(n, 16) / 255 : 1
		};
	},
	transform: ai
}, li = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), P = /*@__PURE__*/ li("deg"), ui = /*@__PURE__*/ li("%"), F = /*@__PURE__*/ li("px"), di = /*@__PURE__*/ li("vh"), fi = /*@__PURE__*/ li("vw"), pi = {
	...ui,
	parse: (e) => ui.parse(e) / 100,
	transform: (e) => ui.transform(e * 100)
}, mi = {
	test: /*@__PURE__*/ ni("hsl", "hue"),
	parse: /*@__PURE__*/ ri("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + ui.transform(lr(t)) + ", " + ui.transform(lr(n)) + ", " + lr(gr.transform(r)) + ")"
}, I = {
	test: (e) => oi.test(e) || ci.test(e) || mi.test(e),
	parse: (e) => oi.test(e) ? oi.parse(e) : mi.test(e) ? mi.parse(e) : ci.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? oi.transform(e) : mi.transform(e),
	getAnimatableNone: (e) => {
		let t = I.parse(e);
		return t.alpha = 0, I.transform(t);
	}
}, hi = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, gi = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i, _i = "number", ea = "color", ta = "var", na = "var(", ra = "${}", ia = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function aa(e) {
	let t = e.toString();
	return hi.test(t) || gi.test(t);
}
function oa(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(ia, (e) => (I.test(e) ? (r.color.push(a), i.push(ea), n.push(I.parse(e))) : e.startsWith(na) ? (r.var.push(a), i.push(ta), n.push(e)) : (r.number.push(a), i.push(_i), n.push(parseFloat(e))), ++a, ra)).split(ra),
		indexes: r,
		types: i
	};
}
function sa({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === _i ? lr(r[a]) : e === ea ? I.transform(r[a]) : r[a];
		}
		return i;
	};
}
var ca = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : I.test(e) ? I.getAnimatableNone(e) : e, L = {
	test: function(e) {
		return isNaN(e) && typeof e == "string" && aa(e);
	},
	parse: function(e) {
		return oa(e).values;
	},
	createTransformer: function(e) {
		return sa(oa(e));
	},
	getAnimatableNone: function(e) {
		let t = oa(e);
		return sa(t)(t.values.map((e, n) => ca(e, t.split[n])));
	}
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function la(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function ua({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = la(s, r, e + 1 / 3), a = la(s, r, e), o = la(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function da(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var fa = (e, t, n) => e + (t - e) * n, pa = (e, t) => (n) => fa(e, t, n), ma = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, ha = [
	ci,
	oi,
	mi
], ga = (e) => ha.find((t) => t.test(e));
function _a(e) {
	let t = ga(e);
	if (!t) return process.env.NODE_ENV !== "production" && m(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === mi && (n = ua(n)), n;
}
var eo = (e, t) => {
	let n = _a(e), r = _a(t);
	if (!n || !r) return da(e, t);
	let i = { ...n };
	return (e) => (i.red = ma(n.red, r.red, e), i.green = ma(n.green, r.green, e), i.blue = ma(n.blue, r.blue, e), i.alpha = fa(n.alpha, r.alpha, e), oi.transform(i));
}, to = /* @__PURE__ */ new Set(["none", "hidden"]);
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function no(e) {
	return typeof e == "number" ? pa : typeof e == "string" ? dr(e) ? da : I.test(e) ? eo : oo : Array.isArray(e) ? ro : typeof e == "object" ? I.test(e) ? eo : io : da;
}
function ro(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => no(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function io(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = no(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function ao(e, t) {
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
var oo = (e, t) => {
	let n = oa(e), r = oa(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? to.has(e) && !r.values.length || to.has(t) && !n.values.length ? function(e, t) {
		return to.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
	}(e, t) : x(ro(ao(n, r), r.values), sa(r)) : (process.env.NODE_ENV !== "production" && m(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), da(e, t));
}, so = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function co(e, t) {
	let n = so.exec(e);
	if (!n) return;
	let r = so.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => lr(fa(a, o, e)) + i;
}
function lo(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return fa(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = co(e, t);
		if (n) return n;
	}
	return no(e)(e, t);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function uo(e, t, n) {
	let r = [], i = g.mix || lo, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = x(Array.isArray(t) ? t[o] || b : t, a)), r.push(a);
	}
	return r;
}
function fo(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && h(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = uo(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ S(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(f(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function po(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
function R(e) {
	return mo(e, lo, fo);
}
function mo({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }, a, o) {
	let s = typeof t[0] == "number" ? void 0 : i, c = /* @__PURE__ */ pe(r) ? r.map(et) : et(r) || fe, l = {
		done: !1,
		value: t[0]
	}, u = o ? -1 : 0;
	if (o && !s) {
		for (let e = 1; e < t.length; e++) if (t[e] !== t[e - 1]) {
			if (u >= 0) {
				u = -2;
				break;
			}
			u = e - 1;
		}
	}
	let d = n && n.length === t.length ? n : po(t);
	if (u >= 0 || !o) {
		let n = d[u] * e, r = d[u + 1] * e, i = t[u], o = t[u + 1], s = Array.isArray(c) ? c[u] : c, f = (g.mix || a)(i, o), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (l.value = u && t < n ? f(0) : u < p && (t >= r || !e) ? typeof o == "number" ? o : f(1) : f(s(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), l.done = t >= e, l)
		};
	}
	let f = o(function(e, t) {
		return e.map((e) => e * t);
	}(d, e), t, {
		ease: Array.isArray(c) ? c : function(e, t) {
			return e.map(() => t || fe).splice(0, e.length - 1);
		}(t, c),
		mixer: s
	});
	return {
		calculatedDuration: e,
		next: (t) => (l.value = f(t), l.done = t >= e, l)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var ho = {
	decay: nr,
	inertia: nr,
	spring: tr
};
function go(e, t) {
	let { type: n } = e;
	typeof n == "string" && (e.type = n === "tween" || n === "keyframes" ? t : ho[n]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function _o(e, t) {
	let { options: n } = e;
	go(n, R);
	let { type: r, repeat: i = 0, repeatDelay: a = 0, repeatType: o, velocity: s = 0 } = n, { keyframes: c } = n, l = r || R;
	if (t && l === R && o !== "mirror") {
		es(e, n.duration ?? 300, i, a), e.generator = void 0, e.mixKeyframes = void 0;
		return;
	}
	if (process.env.NODE_ENV !== "production" && l !== R && h(c.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${c}`, "spring-two-frames"), e.mixKeyframes = void 0, l !== R && typeof c[0] != "number") {
		let t = n.mixer?.(c[0], c[1]) || lo(c[0], c[1]);
		e.mixKeyframes = (e) => t(e / 100), c = [0, 100];
	}
	let u = l(c === n.keyframes ? n : {
		...n,
		keyframes: c
	});
	o === "mirror" && (e.mirroredGenerator = l({
		...n,
		keyframes: [...c].reverse(),
		velocity: -s
	})), u.calculatedDuration === null && (u.calculatedDuration = ut(u)), es(e, u.calculatedDuration, i, a), e.generator = u;
}
function es(e, t, n, r) {
	e.calculatedDuration = t, e.resolvedDuration = t + r, e.totalDuration = e.resolvedDuration * (n + 1) - r;
}
function ts(e, t, n) {
	let { generator: r, totalDuration: i, mixKeyframes: a, mirroredGenerator: o, resolvedDuration: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d } = e.options;
	if (n) {
		let t = e.delayState ||= {
			done: !1,
			value: void 0
		};
		return t.value = c[0], t;
	}
	let p = t, m = r;
	if (l) {
		let e = Math.min(t, i) / s, n = Math.floor(e), r = e % 1;
		!r && e >= 1 && (r = 1), r === 1 && n--, (n = Math.min(n, l + 1)) % 2 && (u === "reverse" ? (r = 1 - r, d && (r -= d / s)) : u === "mirror" && (m = o)), p = f(0, 1, r) * s;
	}
	let h = m.next(p);
	return a && (h.value = a(h.value)), h;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var ns = 40, rs = (e, t) => t - e > ns && !g.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function is(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: M.now(),
		frameTimestamp: j.timestamp,
		frameIsProcessing: j.isProcessing
	};
}
var as = () => !!globalThis.__MOTION_INSPECT__;
function os(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...is("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var ss = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		});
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
}, cs = /* @__PURE__ */ new WeakMap(), ls = {}, us = /* @__PURE__ */ new Set(), ds = (e, t) => {
	t ? us.add(e) : us.delete(e), us.size;
}, fs = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map(), ps = (e) => e.size >= 6, ms = () => ps(z) || ps(fs), hs = /* @__PURE__ */ new Set(), B = 1e3 / 60, gs = B, _s = 0, ec = 0, V = 0, tc = 0, nc = 0, rc = 0, ic = 0, ac, oc = () => tc = performance.now(), sc = 4, cc = () => {
	let e = performance.now();
	if (!V || e - tc > 500) return ic = 0;
	rc += Math.max(e - ic - sc - 1, 0), ic = e, setTimeout(cc, sc);
}, lc = {
	computer: 2e3,
	touch: 100,
	max: 500
}, uc, dc = () => typeof matchMedia < "u" && (uc ||= matchMedia("(pointer:coarse)")).matches, fc = (e) => Math.max(z.size, fs.size) > e, pc = () => fc(dc() ? lc.touch : lc.computer), mc = (e) => gs > B * e && _s > (fc(lc.max) && dc() ? fc(lc.max * 2) ? 1e400 : B : Math.max(B, ec) / 4), hc = !1, gc = 0, _c = 0, el = 30, tl = (e) => e.schedule(!0), nl = (e) => {
	hc = e, gc = 12, _c = 0, e ? (hs.forEach(tl), hs.clear()) : us.forEach(al);
}, rl = () => {
	let { timestamp: e } = j;
	if (V && e - V < 500 && (gs += (Math.min(e - V, 100) - gs) * .1, _s += (Math.max(rc - nc, 0) - _s) * .1, ec += (nc - ec) * .1, B = Math.max(4, Math.min(B, gs))), V = e, rc = 0, nc = (tc = performance.now()) - e, !ac && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		ac = e.port2, e.port1.onmessage = () => {
			nc += performance.now() - tc, requestAnimationFrame(oc);
		};
	}
	ic || (ic = tc, setTimeout(cc, sc)), ac?.postMessage(0), gc && --gc || (hc ? mc(1.1) ? _c = 0 : ++_c >= el && (el *= 2, nl(!1)) : mc(1.25) ? nl(!0) : us.forEach(al));
}, il = (e) => !!(ls.mark = cl) && ms() && !hc && pc() && !!hs.add(e), al = (e) => e.isScrolling || il(e) && e.demote(!0), ol = (e) => hs.delete(e), sl = () => {
	fs = z, z = /* @__PURE__ */ new Map(), fs.forEach((e, t) => e?.animation?.state === "running" && z.set(t, e)), ms() && pc() ? rl() : (nl(!0), hc = !1, gc = V = _s = ec = 0, gs = B = 1e3 / 60, el = 30), fs.size ? N.postRender(sl) : V = 0;
}, cl = (e, t) => {
	z.has(e) ? t && z.set(e, t) : (z.size || N.postRender(sl), z.set(e, t));
}, ll = class extends ss {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => pl(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), _o(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && ul(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? cu(this.parent, this, gl(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || _o(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== nr ? st(r.keyframes, r, t ? void 0 : r.finalKeyframe) : ts(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (uu(e, this), this.generator || _o(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = ru(this, ...t);
			n.playbackRate = e.playbackSpeed, iu(e, n);
		} catch {}
	}
	sync() {
		ou(this, (e) => this.sampleAt(e, !0));
	}
	get grouped() {
		return this.parent;
	}
	liveValue() {
		return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(M.now()) : void 0;
	}
	get state() {
		return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
	}
	get startTime() {
		return this.parent.startTime;
	}
	get speed() {
		return this.parent.playbackSpeed;
	}
	set speed(e) {
		this.parent.speed = e;
	}
	complete() {
		this.isDone || (this.update(this.options.type === nr ? this.sampleAt(M.now()) : fl(this)), dl(this));
	}
};
function ul(e) {
	au(e.parent, M.now());
	let t = e.group = e.composition.join(e);
	t.isJS || t.schedule(!1);
}
function dl(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && ol(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && du(t);
}
function fl(e) {
	let { options: t } = e;
	return st(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
function pl(e) {
	e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), hu(e), nd(e.parent, e));
}
var ml = {}, hl = class extends ss {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new ll(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		os(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		fu(this), this.options.autoplay === !1 ? pu(this) : mu(this, !1, !0), U(this, (e) => iu(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], il(e))) return e.init();
		e.resolver = void 0;
		let r = tu(e, n), i;
		r && H?.[0] === this && H[1] === t && H[2] === r ? (H[4][e.name] = e.options.keyframes, i = H[3], nu.set(i, (nu.get(i) || 1) + 1), i.effect.setKeyframes(H[4]), W(e.native = i, e)) : (i = ru(e, t, n), r && i.effect.setKeyframes && (H || queueMicrotask(() => H = void 0), H = [
			this,
			t,
			r,
			i,
			eu
		]));
		let { duration: a, iterations: o } = n[0];
		e.calculatedDuration = e.resolvedDuration = a, e.totalDuration = a * o, e.isReady = !0, this.onTrackReady(e), iu(this, i);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		au(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = lu(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = cu(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			t.generator || _o(t);
			let _ = ts(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== nr && (v = fl(t)), t.update(v), b ? dl(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		ed(this, "finished"), du(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || td(this, e);
		this.isStopped = !0, gu(this), this.state !== "idle" && (ed(this), _l(this, "onStop")), _u(this);
	}
};
function gl(e, t) {
	return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function _l(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
var H, eu, tu = ({ name: e, plan: t, options: { delay: n, times: r, keyframes: i } }, [a, o]) => e !== "transform" && e !== "opacity" || a.pseudoElement || o || r ? "" : [
	a.duration,
	a.easing,
	a.iterations,
	a.direction,
	n,
	i.length,
	t.base.allowFlatten
] + "", nu = /* @__PURE__ */ new WeakMap();
function ru(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = eu = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = at(t, c, {
		...n,
		delay: s
	});
	return W(e.native = l, e), l;
}
function iu(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = au(e, M.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function au(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = rs(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function U(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
function ou(e, t) {
	let n = M.now(), { state: r, playbackSpeed: i } = e.parent, a = t(n);
	return e.value.setWithVelocity(r === "running" && i ? t(n - 10) : a, a, 10), a;
}
var su = (e, t) => e.sampleTime(e.at(t), !1, !0);
function cu(e, { calculatedDuration: t, options: n }, r, i = lu(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function lu(e) {
	return e.unfollow && /* @__PURE__ */ w(e.iterationDuration);
}
function uu(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	t.native = void 0, W(n, t, !1), H?.[3] === n && (H = void 0);
	let i = (nu.get(n) || 1) - 1, a = i > 0;
	if (a && nu.set(n, i), a && n.effect.setKeyframes(n.effect.getKeyframes().map(({ [t.name]: e, ...n }) => n)), !t.isDone && e.startTime !== null) {
		let e = ou(t, (e) => su(t, e));
		r || id(t, e);
	}
	r || a || n.cancel();
}
function du(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, ed(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function fu(e) {
	let { driver: t = cr, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), _l(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function pu(e) {
	e.state = "paused", e.updateTime(M.now()), e.holdTime = e.currentTime;
}
function mu(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.composition || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? ul(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function hu(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function gu(e) {
	e.tracks.forEach(hu);
}
function _u(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function ed(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function td(e, t) {
	if (t.pooled && ol(t), t.native) uu(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = M.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(su(t, n)));
	}
}
function nd(e, t) {
	td(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && ed(e);
}
function rd() {
	let e = this.tracks;
	if (W(this), !e[0].options.pseudoElement) {
		for (let t of e) {
			let e = fl(t);
			t.update(e), id(t, e);
		}
		this.cancel();
	}
	e.forEach((e) => e.isStopped || dl(e));
}
var id = (e, t) => {
	let n = e.value.owner.current;
	n && it(n, e.name, t);
};
function W(e, t, n = !0) {
	let r = e.tracks || [];
	for (let e of t ? [t] : r) e.pooled && ds(e, !!t && n);
	r = t ? r.filter((e) => e !== t).concat(n ? t : []) : [], e.tracks = r.length ? r : void 0, e.onfinish = r.length ? rd : null;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var ad = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function od(e, t) {
	let n = /* @__PURE__ */ function(e) {
		let t;
		return () => (t === void 0 && (t = e()), t);
	}(e);
	return () => ad[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var sd = /* @__PURE__ */ od(() => window.ScrollTimeline !== void 0, "scrollTimeline"), G = (e) => e * 180 / Math.PI, cd = (e) => ud(G(Math.atan2(e[1], e[0]))), ld = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: cd,
	rotateZ: cd,
	skewX: (e) => G(Math.atan(e[1])),
	skewY: (e) => G(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, ud = (e) => ((e %= 360) < 0 && (e += 360), e), dd = cd, fd = (e) => Math.hypot(e[0], e[1]), pd = (e) => Math.hypot(e[4], e[5]), md = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: fd,
	scaleY: pd,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (fd(e) + pd(e)) / 2,
	rotateX: (e) => ud(G(Math.atan2(e[6], e[5]))),
	rotateY: (e) => ud(G(Math.atan2(-e[2], e[0]))),
	rotateZ: dd,
	rotate: dd,
	skewX: (e) => G(Math.atan(e[4])),
	skewY: (e) => G(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function hd(e) {
	return +!!e.includes("scale");
}
function gd(e, t) {
	if (!e || e === "none") return hd(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return hd(t);
	let r = (n[1] ? md : ld)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var _d = !1, ef, tf;
function nf(e) {
	_d = !0;
	try {
		e();
	} finally {
		_d = !1, ef = tf = void 0;
	}
}
var rf = (e, t) => (_d && e === ef || (ef = e, tf = getComputedStyle(e).transform || "none"), gd(tf, t)), af = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function of(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(ei) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!af.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var sf = /\b([a-z-]*)\(.*?\)/gu, cf = /* @__PURE__ */ Object.assign({}, L, { getAnimatableNone: (e) => {
	let t = e.match(sf);
	return t ? t.map(of).join(" ") : e;
} }), lf = /* @__PURE__ */ Object.assign({}, L, { getAnimatableNone: (e) => {
	let t = L.parse(e);
	return L.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), uf, df, ff;
function pf(e, t) {
	return e === uf && t === df || (ff = (e === "filter" || e === "WebkitFilter" ? cf : e === "mask" || e === "WebkitMask" ? lf : L).getAnimatableNone(t), uf = e, df = t), ff;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function mf(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
var K = [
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
], q = /* @__PURE__ */ new Set([...K, "pathRotation"]), hf = (e) => e === hr || e === F, gf = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), _f = /* @__PURE__ */ K.filter((e) => !gf.has(e));
function ep(e) {
	let t = [];
	return _f.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = hd(n);
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var tp = /* @__PURE__ */ new Set(["bottom", "right"]);
function np(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var rp = ({ transform: e }) => gd(e, "x"), ip = ({ transform: e }) => gd(e, "y"), ap = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => np(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => np(e, i, "y", t, n, r),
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
	x: rp,
	y: ip,
	translateX: rp,
	translateY: ip
}, J = /* @__PURE__ */ new Set(), op = !1, sp = !1, cp = !1;
function lp() {
	if (sp) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		J.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), tp.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = ep(e);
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
	op = sp = !1, J.forEach((e) => e.complete(cp)), J.clear();
}
function up() {
	nf(() => J.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (sp = !0);
	}));
}
function dp() {
	cp = !0, up(), lp(), cp = !1;
}
function fp(e, t, n) {
	if (typeof e == "string") {
		if (_(e) || y(e)) return parseFloat(e);
		if (!L.test(e) && L.test(n)) return pf(t, n);
	}
	return e ?? void 0;
}
function pp(e, t, n, r) {
	e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
}
var mp = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (J.add(this), op || (op = !0, N.read(up), N.resolveKeyframes(lp))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = fp(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? pp(r, i, n, t) : r.set(i);
			}
		}
		mf(e);
	}
	measureInitialState() {}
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
};
// node_modules/motion-dom/dist/es/animation/animate/attach-timeline.mjs
function hp(e, t) {
	e.numPending && dp();
	let n = t.timeline && sd(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && _o(i))), a && n && (W(a), i.isScrolling = !0, a.timeline = t.timeline, t.onAttach?.(a)), i.composition && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var gp = () => {
	ml.attach = hp;
}, _p = (e, t) => t && typeof e == "number" ? t.transform(e) : e, em = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, tm = {
	rotate: P,
	pathRotation: P,
	rotateX: P,
	rotateY: P,
	rotateZ: P,
	scale: _r,
	scaleX: _r,
	scaleY: _r,
	scaleZ: _r,
	skew: P,
	skewX: P,
	skewY: P,
	distance: F,
	translateX: F,
	translateY: F,
	translateZ: F,
	x: F,
	y: F,
	z: F,
	perspective: F,
	transformPerspective: F,
	opacity: gr,
	originX: pi,
	originY: pi,
	originZ: F
}, nm = /* @__PURE__ */ Object.assign({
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
	backgroundPositionY: F
}, tm, {
	zIndex: em,
	fillOpacity: gr,
	strokeOpacity: gr,
	numOctaves: em
}), rm = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, im = {}, am = (e, t, n = _p(t, tm[e])) => (im[e] || (im[e] = (rm[e] || e) + "(")) + n + ")", om = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function sm(e, t, n, r = K) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = _p(s, nm[o]));
		om(o, s) || (i += (i && " ") + am(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + am("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var cm = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, lm = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ cm([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ cm([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ cm([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ cm([
		.33,
		1.53,
		.69,
		.99
	])
}, um = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), dm = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, fm = (e) => e.some((e) => typeof e == "string" && dm.test(e)), pm = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), mm = /* @__PURE__ */ new Set([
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
]), hm = () => !g.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function gm(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !pm(e);
}
function _m(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && um.has(n));
	if (!s && !(n && mm.has(n))) return !1;
	let c = t?.owner?.current;
	return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : hm() && (s || fm(o)) && !r && i !== "mirror" && a !== 0 && gm(e, n === "transform");
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var eh = /*@__PURE__*/ od(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), th = {}, nh = 50, rh = /* @__PURE__ */ new Map(), ih = (e, t, n) => {
	e = Math.ceil(e);
	let r = rh.get(e);
	if (!r) {
		let n = r = /* @__PURE__ */ new Set();
		rh.set(e, r), setTimeout(() => {
			rh.delete(e), n.forEach((e) => e());
		}, e - t);
	}
	return r.add(n), () => r.delete(n);
}, ah = 16, oh = 100, sh = /* @__PURE__ */ new WeakMap(), ch = (e, t) => {
	let n = sh.get(e);
	return n?.[0] !== t && sh.set(e, n = [t, ct(e, t + 1, 1)]), n[1];
}, lh = (e, t) => {
	if (/* @__PURE__ */ he(e)) return cm(e);
	let n = typeof e == "string" && lm[e];
	return n && n[0] !== "c" ? n : ch(et(e), t);
}, uh = (e, t) => e - t, dh = (e) => e.motionValue.owner, fh = (e) => cs.get(e), ph = ({ state: e }) => e === "idle" || e === "finished", Y = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), mh = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, X = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, hh = (e) => {
	let t = "";
	for (let n in e) t += am(n, e[n]) + " ";
	return t || "none";
}, gh = {
	canAccelerate: function(e) {
		let t = dh(e);
		return (X(t, "transform") || "none") === "none" && !X(t, "pathRotation") && !t.projection?.isProjecting() && gm(e, !0);
	},
	join: function(e) {
		let t = dh(e.options), n = fh(t.current) || og(t);
		return n.tracks.add(e), n;
	}
}, _h = (e, t, n) => (e !== "pathRotation" && q.has(e) || n && e !== "transform" && um.has(e)) && t.owner?.current instanceof HTMLElement && hm() && eh() ? gh : void 0;
function eg(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d, type: p, delay: m } = o, h = f(2, nh, Math.ceil(r / 10)), { ease: g, times: _ } = o, v = _ || po(c), y;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || v.length !== c.length || v[0] || v[v.length - 1] !== 1 || v.some((e, t) => t && e <= v[t - 1])) return;
	if (p === R) g ??= "easeInOut", y = v.slice(1).map((e, t) => lh(/* @__PURE__ */ pe(g) ? g[t] || "linear" : g, h));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		v = [0, 1], y = [ct((i) => (parseFloat(e.sampleTime(m + i * r, !0)) - t) / n, h + 1, 1)];
	}
	let b = c, x = n + m / s, S = l ? i : a, C = l + 1, w = u === "reverse", T = () => {
		v.unshift(0), b = [b[0], ...b], y.unshift("linear");
	};
	if (t) {
		if (m) {
			let e = a / (m + a);
			v = v.map((t) => 1 - e + t * e), T();
		}
		x = S = 0, C = s = 1;
	} else if (l && d) {
		let e = r / i, t = w ? (1 - e) / 2 : 0;
		v = [...v.map((n) => t + n * e), 1], b = [...b, b[b.length - 1]], y.push("linear"), w && (T(), x -= t * i / s), C -= 1 - e - t;
	}
	return [
		x,
		S,
		C,
		l && w ? "alternate" : "normal",
		s,
		v,
		b,
		y
	];
}
var tg, ng = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), rg, ig = 100, ag = (e) => {
	rg || queueMicrotask(() => {
		let e = rg;
		rg = void 0, e.forEach((e) => e());
	}), (rg ||= []).push(e);
};
function og(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = {}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c, l = () => ue(!0), u = (e) => {
		clearTimeout(c), e === void 0 || (c = setTimeout(l, e));
	}, d, f, p, m = 0, h = 0, g = !1, _ = !1, v, y = !1, b = !1, x = !1, S = !1, C = !1, w = -1e400, T = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, E = () => {
		let n = {}, r;
		for (let t of K) {
			let i = X(e, t);
			i !== void 0 && (r = n[t] = i);
		}
		o.forEach((n) => {
			let r = X(e, n);
			r !== void 0 && it(t, n, r);
		}), r !== void 0 && it(t, "transform", sm(n, {}));
	}, D = (e = !0) => {
		e && E(), clearTimeout(c), v?.(), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, A.isScrolling = !1, ds(A, !1));
	}, O = (t) => {
		let s = {};
		r = {}, a = [];
		for (let e of n) {
			let { name: n } = e;
			s[n] = e, q.has(n) || (a.push(n), o.add(n), Y(e) && (r[n] = e.sampleAt(t)));
		}
		return i = K.filter((n) => {
			let i = s[n];
			if (i && !Y(i)) return !0;
			let a = r[n] = i ? i.sampleAt(t) : X(e, n);
			return a !== void 0 && !om(n, a);
		}), s;
	}, ee = () => {
		let e = i.length ? { transform: [] } : {};
		for (let t of a) e[t] = [];
		return e;
	}, te = (e, n) => {
		let r = ot(t, e, n);
		return r.oncancel = () => f === r && k(), f || ds(A, !0), f = r;
	}, ne = (e, t) => {
		let n = {}, o, s = !1, c = [], l = i.concat(a), u = {};
		for (let r of l) {
			let i = e[r];
			if (!i || Y(i)) continue;
			let a = eg(i, t);
			if (!a) return;
			n[r] = a;
			let { curve: o } = i.options;
			o && !(u[o]?.[1] >= a[1]) && (u[o] = a);
		}
		for (let t in n) {
			let r = n[t], i = u[e[t].options.curve];
			if (i && (r[1] = i[1], r[7] = i[7]), o) {
				if (r[2] !== o[2] || r[3] !== o[3] || r[4] !== o[4]) return;
				s ||= Math.abs(r[0] - o[0]) > 1 || Math.abs(r[1] - o[1]) > 1;
			}
			o ||= r;
		}
		if (!o) return null;
		let { 0: d, 1: f, 2: p, 3: m, 4: h } = o, g = Object.values(n);
		if (s) {
			if (p !== 1 || !(h > 0)) return;
			d = Math.min(...g.map((e) => e[0])), f = Math.max(...g.map(([e, t]) => (e - d) * h + t));
			let e = d;
			for (let [t, n] of [...g].sort((e, t) => e[0] - t[0])) {
				if (t > e + 1) return;
				e = Math.max(e, t + n / h);
			}
			for (let e of g) {
				let t = (e[0] - d) * h;
				e[5] = e[5].map((n) => (t + n * e[1]) / f);
			}
		}
		for (let e of g) for (let t of e[5]) c.includes(t) || c.push(t);
		if (c.sort(uh), g.every((e) => e[5].length === c.length)) {
			let e = [], t = ee(), i = !0;
			for (let a = 0; a < c.length; a++) {
				let o = {}, s;
				for (let e of l) {
					let c = n[e], l = c ? c[6][a] : r[e];
					c && l !== c[6][a + 1] && (s && s !== c[7][a] && (i = !1), s = c[7][a]), t[e] ? t[e].push(l) : o[e] = l;
				}
				t.transform?.push(hh(o)), a < c.length - 1 && e.push(s || "linear");
			}
			if (i) return [
				d,
				f,
				p,
				m,
				h,
				c,
				t,
				e
			];
		}
		let _ = p === 1 && !t, v = (e) => d + e * f / h, b = (e, t) => {
			let n = e.length - 1, r = e.indexOf(t);
			return r >= 0 || t > e[n] ? r >= 0 ? r : n : e.findIndex((e) => e > t) - 1;
		}, x = (e, t) => t >= 0 && t < e.length - 1 && e[t] !== e[t + 1], S = c.slice(1).map((e, r) => {
			let i = "linear", a, o = !0;
			for (let s in n) {
				let { 5: l, 6: u, 7: d } = n[s], f = b(l, c[r]);
				if (!x(u, f)) continue;
				let p = d[f];
				((l[f] !== c[r] || l[f + 1] !== e) && (t || p !== "linear") || a && a !== p) && (o = !1), i = a = p;
			}
			if (o) return i;
		}), C = 0;
		if (S.forEach((e, t) => e === void 0 && (C += c[t + 1] - c[t])), C && !_) return;
		let w = Math.max(32 * h / f, 2 * C / nh), T = [], E = [], D = ee(), O = (t, i, a) => {
			let o = {};
			for (let s of l) {
				let l = r[s];
				if (n[s]) {
					let { 5: r, 6: o } = n[s], u = b(r, c[i]);
					if (l = o[Math.max(u, 0)], x(o, u) && (a || r[u] !== t)) {
						let n = l;
						if (typeof (l = e[s].sampleAt(v(t))) != typeof n) return !0;
					}
				}
				D[s] ? D[s].push(l) : o[s] = l;
			}
			D.transform?.push(hh(o)), T.push(t);
		};
		for (let e = 0; e < c.length; e++) {
			if (O(c[e], e)) return;
			if (e < S.length) {
				let t = S[e];
				if (t === void 0) {
					for (let t = c[e] + w; t < c[e + 1] - w / 2; t += w) if (E.push("linear"), O(t, e, !0)) return;
				}
				E.push(t || "linear");
			}
		}
		return y = s, [
			d,
			f,
			p,
			m,
			h,
			T,
			D,
			E
		];
	}, re = (e, t) => {
		let n = [
			t,
			i + "",
			a + ""
		], o;
		for (let t of i.concat(a)) {
			let i = e[t];
			if (i && !Y(i)) {
				let { delay: e, velocity: t, times: r, keyframes: a } = i.options;
				n.push(i.plan, i.startTime, i.speed, e, t, r + "", a.length, ...a);
			} else n.push(r[t]);
		}
		if (tg && ng(tg[0], n)) [, o, y] = tg;
		else {
			if (!(o = ne(e))) return o;
			tg || N.postRender(() => tg = void 0), tg = [
				n,
				o,
				y
			];
		}
		let s = [...o];
		return s[6] = { ...o[6] }, s;
	}, ie = (e, t) => {
		let o = 1e400, s = [], c = [];
		for (let e of n) {
			if (e.speed < 0) return;
			Y(e) || (c.push(e), o = Math.min(o, mh(e)));
		}
		if (!(o < 1e400)) return;
		let l = o - t, u = Math.max(ah, l / nh);
		for (let e = t; e < o; e += u) s.push(e);
		s.push(o);
		for (let e of c) {
			let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
			if (!l || u !== "loop") continue;
			let d = n + c / r, f = i / r;
			for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
		}
		s.sort(uh);
		let d = (t, n) => {
			let i = e[t];
			return i && !Y(i) ? i.sampleAt(n) : r[t];
		}, f = ee();
		for (let e of s) {
			let t = {};
			for (let n of i) t[n] = d(n, e);
			f.transform?.push(hh(t));
			for (let t of a) f[t].push(d(t, e));
		}
		return [
			t,
			l,
			1,
			"normal",
			1,
			s.map((e) => (e - t) / l),
			f
		];
	}, ae = (e) => {
		x = !1, s.clear();
		for (let t of n) s.set(t, [
			t.at(e),
			t.speed,
			Y(t)
		]);
		let t = O(e);
		y = !1;
		let r = re(t, e);
		if (r === void 0 && (r = ie(t, e)), D(!1), r === null) return E(), !0;
		if (!r) return;
		let [i, a, o, c, f, p, g, _] = r, v = 0;
		if (o === 1 && f > 0) {
			let t = Object.values(g), r = (e) => t.map((t) => t[e]) + "", o = 0, s = p.length - 1;
			for (; o < s && r(o + 1) === r(o);) o++;
			for (; s > o && r(s - 1) === r(s);) s--;
			if (o < s) {
				let t = p[o], r = p[s] - t;
				i += t * a / f, v = (1 - p[s]) * a, a *= r, p = p.slice(o, s + 1).map((e) => (e - t) / r);
				for (let e in g) g[e] = g[e].slice(o, s + 1);
				_ &&= _.slice(o, s);
				let c = Math.floor((i - ig) / ig) * ig - e;
				if (c > 0) return n.forEach((e) => e.sync()), u(d = c), !0;
			}
		}
		let b = null, S = !1;
		for (let e in g) {
			let t = g[e];
			t.some((e) => e !== t[0]) ? (b ||= {})[e] = t : S = !0;
		}
		S && E(), b && p.length > 2 && (b.offset = p, _?.some((e) => e !== "linear") && (b.easing = _)), m = i - e, h = a * o + v;
		let C = te(b, {
			duration: a,
			iterations: o,
			direction: c,
			endDelay: v,
			easing: p.length > 2 ? "linear" : _?.[0] || "linear",
			fill: "both"
		});
		return f !== 1 && (C.playbackRate = f), C.startTime = M.now() + m, o < 1e400 && (C.onfinish = l), !0;
	}, oe = (e) => {
		s.clear();
		let t = ne(O(M.now()), !0);
		if (D(!1), !t) return t === null ? E() : k(!0);
		let n = t[6];
		n.offset = t[5], n.easing = t[7];
		let r = te(n, {
			duration: 1e3,
			fill: "both"
		});
		r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, A.isScrolling = !0, ol(A);
	}, se = () => !n.size && (S = !0, ol(A), fh(t) === A && cs.delete(t), A.isJS || D(), !0), ce = () => {
		let t = M.now();
		if (A.isJS || (A.isFinishing = !0, n.forEach((n) => {
			if (n.state !== "running" || n.scrollTimeline) return;
			let { speed: i } = n;
			(i > 0 ? mh(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = X(e, n.name), s.has(n) || (g = !0));
		}), A.isFinishing = !1), _ = !1, S || (n.forEach((e) => ph(e) && n.delete(e)), se())) return;
		let i = !1;
		for (let e of n) {
			let { scrollTimeline: t } = e;
			if (!e.canAccelerate || i !== !1 && t !== i) return k(!0);
			i = t;
		}
		if (!i && il(A)) return k(!0);
		A.isJS && (A.isJS = !1, g = !0);
		let a = g, o = C, c = b && f;
		if (g = C = b = !1, i) return oe(i);
		if (x ||= !!c, !c && (a || x || !th.retime?.(n, s, f, d, m, h, u, t, o))) {
			if (o) {
				if (t - w < oh) return k();
				w = t;
			}
			if (!ae(t)) return k(!0);
		} else if (d !== void 0 && !o) return;
		le(t), n.forEach((e) => Y(e) && e.sync());
	}, le = (e) => {
		if (v?.(), !f || !y) return;
		let t = 1e400, r = 0;
		for (let i of n) {
			if (Y(i) || i.speed <= 0) continue;
			let n = mh(i);
			n > e + 1 && (t = Math.min(t, n)), r = Math.max(r, n);
		}
		t < r - 1 && (v = ih(t, e, () => {
			let e = _;
			ue(!1), b = !e;
		}));
	}, ue = (e, t) => {
		S || (b = !1, g ||= e, C ||= !!t, _ || (_ = !0, j.isProcessing ? N.render(ce, !1, !0) : ag(ce)));
	}, k = (e) => {
		if (!(A.isJS || S)) return n.forEach((t) => {
			t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
		}), A.isJS = !0, s.clear(), D(), n.forEach((e) => ph(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
	}, A = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule: ue,
		demote: k,
		scrollTime(e) {
			let t = !A.isJS && p?.effect?.getComputedTiming().progress;
			return typeof t == "number" ? t * e.iterationDuration * 1e3 : void 0;
		},
		release(e) {
			ph(e) && n.delete(e), se() || ue(!0);
		},
		check() {
			if (!A.isJS) {
				for (let t in r) if (X(e, t) !== r[t] && !T(t)) return ue(!0, !0);
			}
		}
	};
	return cs.set(t, A), A;
}
// node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs
var sg = (e, t, n, r, i, a, o, s, c) => {
	let l, u = 0, d;
	for (let r of e) {
		d = r;
		let e = t.get(r);
		if (!e) return !1;
		let [i, a, o] = e, c = r.at(s), f = Y(r);
		if (o) {
			if (f && (c === i || !n)) continue;
			return !1;
		}
		let p = (c - i) / a, m = f ? 0 : r.speed / a;
		if (l === void 0) l = p, u = m;
		else if (Math.abs(p - l) > 1 || m !== u) return !1;
	}
	if (r !== void 0) {
		if (l === void 0 || c && u) return !1;
		if (o(), u < 0) o(d.at(s) / -d.speed + 16);
		else if (u) {
			let e = (r - l) / u;
			if (e < 1) return !1;
			o(e);
		}
		return !0;
	}
	if (l === void 0 || !n) return !0;
	let f = l - i;
	return f < 0 && (c || i <= 0) || f >= a ? !1 : (u ? n.updatePlaybackRate && n.playState === "running" && Math.abs(Number(n.currentTime) - f) < 20 ? n.playbackRate !== u && n.updatePlaybackRate(u) : (n.playbackRate !== u && (n.playbackRate = u), n.startTime = s - f / u) : (n.startTime = null, n.currentTime = f), !0);
};
// node_modules/motion-dom/dist/es/animation/playback.mjs
function cg(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function lg(e, t, n) {
	cg(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), U(e, (n, r) => {
		W(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && mu(e, !0);
}
var ug = {
	get duration() {
		return this.numPending && dp(), /* @__PURE__ */ T(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && dp();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ T(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && cg(this), this.isCancelled = !1, fu(this), U(this, (e, t) => {
			W(e, t), e.play();
		}), mu(this, !1, !0));
	},
	pause() {
		pu(this), U(this, (e) => iu(this, e)), mu(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), U(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), ed(this), _l(this, "onCancel"), gu(this), this.isCancelling = !1, U(this, (e) => {
			W(e), e.cancel();
		}, !0), _u(this);
	},
	get time() {
		return this.isOffloaded && this.tick(M.now()), /* @__PURE__ */ T(this.currentTime);
	},
	set time(e) {
		lg(this, /* @__PURE__ */ w(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(M.now()), this.playbackSpeed = e, t && lg(this, this.currentTime), U(this, (t) => t.playbackRate = e), mu(this);
	},
	attachTimeline(e) {
		return ml.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, dg = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || dp(), /* @__PURE__ */ T(this.calculatedDuration);
	},
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ T(this.options.delay || 0);
	},
	get time() {
		return this.parent.time;
	},
	set time(e) {
		this.parent.time = e;
	},
	play() {
		this.parent.play();
	},
	pause() {
		this.parent.pause();
	},
	cancel() {
		this.parent.cancel();
	},
	attachTimeline(e) {
		return this.parent.attachTimeline(e);
	}
}, fg = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, pg, mg = () => {
	pg || (pg = !0, fg(hl.prototype, ug), fg(ll.prototype, dg), th.retime = sg);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function hg(e, t) {
	if (e) return typeof e == "function" ? eh() ? ct(e, t) : "ease-out" : /* @__PURE__ */ he(e) ? cm(e) : Array.isArray(e) ? e.map((e) => hg(e, t) || lm.easeOut) : lm[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function gg(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/index.mjs
var _g = 30, e_ = (e) => !isNaN(parseFloat(e)), t_ = { current: void 0 }, n_ = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = M.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = e_(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && O(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new C())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new C());
			this.changeSubscriber &&= (n.add(this.changeSubscriber), void 0), n.add(e);
		}
	}
	removeChangeSubscriber(e) {
		this.changeSubscriber === e ? this.changeSubscriber = void 0 : this.events?.change?.remove(e), this.stopIfUnobserved();
	}
	stopIfUnobserved() {
		N.read(() => {
			!this.changeSubscriber && !this.events?.change?.getSize() && this.stop();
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
		this.passiveEffect ? this.passiveEffect(e, this.boundUpdateAndNotify ||= (e) => this.updateAndNotify(e)) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		t && (this.updatedAt = M.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
	}
	dirty() {
		let { current: e, changeSubscriber: t } = this;
		t ? t(e) : this.events?.change?.notify(e);
	}
	addDependent(e) {
		(this.dependents ||= /* @__PURE__ */ new Set()).add(e);
	}
	removeDependent(e) {
		this.dependents?.delete(e);
	}
	updateAndNotify(e) {
		let t = M.now(), n = this.prev = this.current;
		if (this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = e_(e)), e !== n && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
	}
	get() {
		t_.current?.push(this);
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
		let e = M.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > _g) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, _g), { current: n, prevFrameValue: r } = this;
		return /* @__PURE__ */ E(typeof n == "number" && typeof r == "number" ? n - r : parseFloat(n) - parseFloat(r), t);
	}
	start(e) {
		return new Promise((t) => this.run(e, t));
	}
	run(e, t) {
		this.stop(), this.hasAnimated = !0;
		let n = !1, r;
		r = e(() => {
			n = !0, this.events?.animationComplete?.notify(), this.animation === r && (this.animation = void 0), t?.();
		}), n || (this.animation = r), this.events?.animationStart?.notify();
	}
	stop() {
		this.animation && (this.animation.stop(), this.events?.animationCancel?.notify()), this.animation = void 0;
	}
	isAnimating() {
		return !!this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events?.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
	}
};
function r_(e, t) {
	return new n_(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var i_ = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (L.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function a_(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function o_(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = i_(i, t), s = i_(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && m(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : a_(e) || (n === "spring" || gg(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var s_ = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, c_ = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), l_ = {
	type: "keyframes",
	duration: .8
}, u_ = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, d_ = (e, { keyframes: t }) => t.length > 2 ? l_ : q.has(e) ? e.startsWith("scale") ? c_(t[1]) : s_ : u_;
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function f_(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
var p_ = /* @__PURE__ */ new Set([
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
function m_(e) {
	for (let t in e) if (!p_.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function h_(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
function g_(e, t) {
	if (e === t) return !0;
	let n = 0;
	for (let r in e) {
		if (r !== "delay" && r !== "times" && !__(e[r], t[r])) return !1;
		n++;
	}
	for (let e in t) n--;
	return n === 0;
}
var __ = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function e1(e, t, n, r) {
	let i = {
		ease: "easeOut",
		...t,
		name: e,
		element: r,
		hasOnUpdate: !!t.onUpdate
	};
	i.onUpdate = i.onComplete = i.velocity = void 0, m_(t) || Object.assign(i, d_(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ w(i.duration), i.repeatDelay &&= /* @__PURE__ */ w(i.repeatDelay);
	let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(g.instantAnimations || g.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
	return (a || o) && h_(i), i.allowFlatten = !t.type && !t.ease, function(e) {
		e.autoplay ??= !0, e.delay ??= 0, e.type ??= "keyframes", e.repeat ??= 0, e.repeatDelay ??= 0, e.repeatType ??= "loop";
	}(i), {
		transition: t,
		base: i,
		isInstant: a,
		isSkipped: o,
		isLong: n.length > 2,
		target: n[1]
	};
}
function t1(e) {
	if (!("ease" in e)) {
		let { ease: t } = e.base;
		e.ease = /* @__PURE__ */ pe(t) ? t : et(t);
	}
	return e.ease;
}
function n1(e, t, n, r, i) {
	let a = e.plans ||= {}, o = a[t];
	return o && g_(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = e1(t, n, r, i)), o;
}
function r1(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (gg(n)) eh() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== R) return !1;
	let s = hg(t === "anticipate" || t === "backInOut" || t === "circInOut" ? et(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function i1(e, t) {
	let n = [...e];
	if (n[0] === null) {
		let e = t.get();
		n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
	}
	return mf(n), n;
}
function a1(e, t) {
	let { keyframes: n } = e, r = Math.abs(parseFloat(n[1]) - parseFloat(n[0])) || 100, i = [
		e.stiffness,
		e.damping,
		e.mass,
		e.duration,
		e.bounce,
		e.visualDuration,
		e.restDelta,
		e.restSpeed
	] + "", a = i + r;
	if (!t[a]) {
		let n = dt(e, r, tr);
		t[a] = {
			ease: n.ease,
			duration: /* @__PURE__ */ w(n.duration),
			type: R,
			curve: i
		};
	}
	Object.assign(e, t[a]);
}
function o1(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = o_(r, s, c, l);
		if (d || ((g.instantAnimations || !u) && e.update(st(r, a, o)), r[0] = r[r.length - 1], h_(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && a1(a, i), d && !e.composition && _m(a)) {
			go(a, R);
			let { plan: r } = e, i = a.type === R ? r.waapi ??= r1(a, r.base.ease) : r1(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || mp);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(i1(a.keyframes, n));
}
var s1 = (e, t, n, r, i = {}, a, o, s, c) => (l) => {
	let u = e || {}, d = function(e, t) {
		let n = e?.[t] ?? e?.default ?? e;
		return n === e ? n : f_(n, e);
	}(i, t) || {}, f = Array.isArray(r) ? r : [null, r], p = n1(u, t, d, f, o), { base: m } = p, h = p.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ w(d.delay || i.delay || 0));
	if (m.from !== void 0 && (f[0] = m.from), (p.isSkipped || p.isInstant && !h) && !c && n.get() !== void 0) {
		let e = st(f, d);
		if (e !== void 0) {
			N.update(() => {
				n.set(e), d.onUpdate?.(e), l(), d.onComplete?.();
			});
			return;
		}
	}
	let g = "velocity" in d ? d.velocity : n.getVelocity(), _ = a?.(t, n, s);
	process.env.NODE_ENV !== "production" && as() && mg();
	let v = u.animation ||= new hl(m.driver), y = v.options;
	m.autoplay === !1 && (y.autoplay = !1), y.startTime ??= m.startTime;
	let b = c || m.isSync ? void 0 : o, x = {
		...m,
		element: b,
		ease: _ ? m.ease : t1(p),
		keyframes: f,
		times: d.times,
		delay: h,
		velocity: g,
		motionValue: n
	}, { type: S } = x, C = _ && (S === "spring" || S === tr) && !g && (u.springs ||= {}), T = v.add(x, n, p, l);
	return T.composition = _, o1(T, v, n, b, C), e || v.start(), T;
}, c1 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function l1(e) {
	let t = c1.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var u1 = 4;
function d1(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && h(n <= u1, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = l1(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return _(e) ? parseFloat(e) : e;
	}
	return dr(i) ? d1(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var f1 = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...K
]), p1 = (e) => !!(e && e.getVelocity), m1 = {
	test: (e) => e === "auto",
	parse: (e) => e
}, h1 = (e) => (t) => t.test(e), g1 = [
	hr,
	F,
	ui,
	P,
	fi,
	di,
	m1
], _1 = (e) => g1.find(h1(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function e0(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || y(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var t0 = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function n0(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !t0.has(t) && aa(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = pf(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var r0 = class extends mp {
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
		for (let t = 0; t < e.length; t++) if (pr(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), dr(r))) {
				let i = d1(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !f1.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = _1(r), o = _1(i);
		if (pr(r) !== pr(i) && ap[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (hf(a) && hf(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else ap[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || e0(e[t])) && n.push(t);
		n.length && n0(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return ap[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
};
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function i0(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ S(0, t, r);
		e.push(fa(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var a0 = [];
function o0(e) {
	d(a0, e);
}
function s0(e) {
	return a0.find((t) => t.test(e));
}
function c0(e, t, n = {}, r, i) {
	mg();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= q.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? N.update(() => f.set(s)) : (f.run(s1(c, i, f, s, l && f1.has(i) ? { type: !1 } : n, _h, r, u)), f.animation && a.push(f.animation), d && !(q.has(i) || um.has(i) || i.startsWith("origin") || i.startsWith("transition")) && cl(r.current, f));
	}
	i || c.animation?.start();
	let { transitionEnd: f } = t;
	if (f) {
		let t = () => N.update(() => {
			for (let t in f) e(t).set(f[t]);
		});
		a.length ? Promise.all(a).then(t) : t();
	}
	return a;
}
function l0(e, t, n, r, i) {
	return c0((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = function(e) {
				let t = Array.isArray(e) ? e[0] : void 0;
				return t === null ? void 0 : t;
			}(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && h(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}
var u0 = (e, t, n, r, i, a) => l0(e.node(t), n, r, i, a), d0 = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function f0(e) {
	return v(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var Z = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function p0(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : Z.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var m0 = () => ({
	min: 0,
	max: 0
}), h0 = () => ({
	x: m0(),
	y: m0()
}), g0 = {}, _0 = /* @__PURE__ */ new Map();
function ev(e) {
	let t = _0.get(e);
	if (!t) {
		let n = {
			nodes: [],
			flush: () => {
				let { nodes: t } = n;
				n.nodes = [];
				for (let e = 0; e < t.length; e++) t[e].flush();
				n.nodes.length && e(n.flush);
			}
		};
		_0.set(e, t = n);
	}
	return t;
}
var tv = class {
	constructor(e = N.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = ev(e);
	}
	set(e, t, n) {
		this.unbind(e);
		let { latestValues: r, isSync: i, onChange: a } = this, o = {
			render: n,
			value: t,
			onChange: void 0
		};
		if (this.bindings[e] = o, t) {
			this.values.set(e, t);
			let s = t.get();
			s !== void 0 && (r[e] = s, n && !this.isSilent && this.schedule(n)), t.addChangeSubscriber(o.onChange = (t) => {
				i && j.isProcessing ? n?.(t) : (r[e] = t, a?.call(this, e), n && this.schedule(n));
			});
		} else n && this.schedule(n);
		return () => {
			this.bindings[e] === o && (this.unbind(e), this.values.delete(e));
		};
	}
	unbind(e) {
		let t = this.bindings[e];
		if (!t) return;
		let { render: n } = t;
		if (this.stop(t), n) {
			if (n.shared) this.schedule(n);
			else {
				let { pending: e } = this;
				for (let t = 0; t < this.numPending; t++) e[t] === n && (e[t] = e[--this.numPending]);
			}
		}
		this.bindings[e] = void 0;
	}
	stop({ value: e, onChange: t, stop: n }) {
		t && e.removeChangeSubscriber(t), n?.();
	}
	bindValue(e, t) {
		this.bind ? this.bind(this.current, this, e, t) : this.set(e, t);
	}
	addValue(e, t) {
		if (t === this.values.get(e)) return;
		if (this.current) return this.bindValue(e, t);
		this.unbind(e), this.values.set(e, t);
		let n = t.get();
		n !== void 0 && (this.latestValues[e] = n);
	}
	removeValue(e) {
		this.unbind(e), this.values.delete(e), delete this.latestValues[e];
	}
	getValue(e, t) {
		let n = this.values.get(e);
		return !n && t !== void 0 && (n = r_(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
	}
	readValue(e, t) {
		return this.latestValues[e] ?? (this.current && this.read?.(this.current, e, t));
	}
	queue(e) {
		let { pending: t, numPending: n } = this;
		for (let r = 0; r < n; r++) if (t[r] === e) return;
		t[this.numPending++] = e;
	}
	requestFlush() {
		if (this.isScheduled) return;
		this.isScheduled = !0;
		let { batch: e } = this;
		e.nodes.length || this.step(e.flush, !1, !0), e.nodes.push(this);
	}
	schedule(e) {
		this.requestFlush(), this.queue(e);
	}
	flush() {
		this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
		let { pending: e, numPending: t } = this;
		this.numPending = 0;
		for (let n = 0; n < t; n++) e[n]();
	}
	queueAll(e) {
		let { bindings: t, latestValues: n } = this;
		for (let r in t) {
			let i = t[r]?.render;
			i && n[r] !== void 0 && (!e || e(r)) && this.queue(i);
		}
	}
	render() {
		this.current && (this.isAllPending = !0, this.flush());
	}
	measureViewportBox() {
		return h0();
	}
	getProps() {
		return g0;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function nv(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new tv(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
	};
	return Object.assign((t, n) => {
		let r = s(t), i = [];
		for (let a in n) i.push(e(t, r, a, n[a]));
		return () => {
			for (let e of i) e();
		};
	}, i, {
		get: (e, t) => o(e)?.getValue(t),
		flush: (e) => o(e)?.flush(),
		state: o,
		node: s
	});
}
// node_modules/motion-dom/dist/es/effects/style/index.mjs
var rv = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
}, iv = /^(c[xy]|r[xy]?)$/, av = (e, t) => _p(e.latestValues[t], nm[t] || (iv.test(t) ? F : void 0)), ov = {}, sv = (e, t, n) => {
	let r = rv(t, "transform", () => {
		let n = [], r = (e) => t.values?.get(e)?.isAnimating(), i = t.scheduleRender ? void 0 : n, { style: a } = e, o = e.ownerSVGElement !== void 0 && e.tagName !== "svg", s = () => {
			cs.get(e)?.check();
			let { latestValues: c } = t;
			if (c.transform) return;
			let { transformTemplate: l } = t.getProps(), u = sm(c, l ? {} : ov, l, i), d = u === "none" && a.transform && a.transform !== "none" && n.some(r);
			a.transform = d ? "translateX(0px)" : u, d && t.schedule?.(s), o && (a.transformOrigin ||= "50% 50%", a.transformBox ||= c.transformBox || t.getProps().style?.transformBox || "fill-box");
		};
		return Object.assign(s, { keys: n });
	}), { keys: i } = r, a = n ? K.indexOf(n) : -1;
	if (a >= 0 && !i.includes(n)) {
		let e = i.length;
		for (; e && K.indexOf(i[e - 1]) > a;) e--;
		i.splice(e, 0, n);
	}
	return r;
}, cv = (e, t, n) => q.has(n) ? sv(e, t, n) : n.startsWith("origin") ? rv(t, "origin", () => () => {
	e.style.transformOrigin = `${av(t, "originX") ?? "50%"} ${av(t, "originY") ?? "50%"} ${av(t, "originZ") ?? 0}`;
}) : lv(e, t, n), lv = (e, t, n) => {
	let r = um.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && ls.mark?.(e, r);
		}
		it(e, n, av(t, n));
	};
}, uv = (e, t, n, r) => t.set(n, r, cv(e, t, n)), dv = (e) => v(e) && "offsetHeight" in e && !("ownerSVGElement" in e) || f0(e), fv = (e, t) => {
	if (q.has(t)) return rf(e, t);
	let n = getComputedStyle(e), r = rt(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, pv = /*@__PURE__*/ nv(uv, { nodes: d0 });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function mv(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var hv = [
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
function gv(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var _v = (e, { latestValues: t }, n, r = n) => {
	let i = gv(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = mv(r));
	let a = nm[n] || nm[r];
	return i ? () => {
		e[r] = _p(t[n], nm[n]);
	} : () => {
		let i = _p(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, ey = (e) => q.has(e) || e.startsWith("origin") || rt(e), ty = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !q.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : rv(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? _v(e, t, n, ay(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (ey(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? cv : _v)(e, t, n);
}, ny = (e, t, n, r) => t.set(n, r, ty(e, t, n)), ry = (e, t) => q.has(t) ? nm[t]?.default || 0 : rt(t) || hv.includes(t) ? fv(e, t) || e.getAttribute(mv(t)) || 0 : (t = ay(t), e.getAttribute(mv(t)) ?? e.getAttribute(t) ?? void 0), iy = /*@__PURE__*/ nv(ny, { nodes: d0 });
function ay(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function oy({ top: e, left: t, right: n, bottom: r }) {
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
function sy(e, t) {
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
var cy = (Object.assign(pv, {
	test: dv,
	read: fv
}), Object.assign(iy, {
	test: f0,
	read: ry
}), [pv, iy]);
function ly() {
	return function(e, t) {
		return oy(sy(e.getBoundingClientRect(), t));
	}(this.current);
}
function uy(e) {
	let t = cy[+!!f0(e)], n = d0.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = r0, n.measureViewportBox = ly, n.read ||= t.read), n;
}
function dy(e, t, n, r = uy(e), i) {
	return Z.current?.track(e), c0((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var fy = /*@__PURE__*/ nv((e, t, n, r) => t.set(n, r, (t = r.get()) => {
	e[n] = t;
}), {
	test: (e) => v(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	},
	sync: !0
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function py(e, t, n) {
	mg();
	let r = p1(e) ? e : r_(e);
	return r.run(s1(void 0, "", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function my(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function hy(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && my(t) ? p0(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function gy(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function _y(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function e2(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : _y(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function t2(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (d(e, i), r--);
	}
}
function n2(e, t, n, r, i, a) {
	let o = r2.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && t2(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = fa(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ me(n, s)
		});
	}
	r2.set(e, o);
}
var r2 = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function i2(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function a2(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var o2 = "easeInOut", s2 = 20;
function c2(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, h = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : e2(f, e, d, u);
		for (let n = 0; n < e.length; n++) {
			let g = e[n];
			if (typeof g == "string") {
				u.set(g, f);
				continue;
			}
			if (!Array.isArray(g)) {
				let e = g.at === void 0 ? f : s(g.at);
				"sequence" in g ? (d = f = e, f = h(g.sequence, e), d = e, a = Math.max(a, f)) : u.set(g.name, e);
				continue;
			}
			let [_, v, y = {}] = g;
			y.at !== void 0 && (f = s(y.at));
			let b = 0, x = (e, n, r, a = 0, s = 0) => {
				let c = d2(e), { delay: l = 0, times: u = po(c), type: d = t.type || "keyframes", repeat: h, repeatType: g, repeatDelay: _ = 0, ...v } = n, { ease: y = t.ease || "easeOut", duration: x } = n;
				r.mixer ||= n.mixer;
				let S = typeof l == "function" ? l(a, s) : l, C = c.length, T = gg(d) ? d : i?.[d || "keyframes"];
				if (C <= 2 && T) {
					let e = 100;
					if (C === 2 && m2(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						...v
					};
					x !== void 0 && (n.duration = /* @__PURE__ */ w(x));
					let r = dt(n, e, T);
					y = r.ease, x = r.duration;
				}
				x ??= o;
				let E = f + S;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let D = u.length - c.length;
				if (D > 0 && i0(u, D), c.length === 1 && c.unshift(null), h && typeof process < "u" && process.env.NODE_ENV !== "production" && m(h < s2, `Sequence segments can't repeat ${h} times — ignoring repeat option. Use a value below ${s2} or apply repeat at the sequence level instead.`), h && h < s2) {
					let e = x > 0 ? _ / x : 0;
					x = gy(x, h, _);
					let t = [...c], n = [...u];
					y = Array.isArray(y) ? [...y] : [y];
					let r = [...y], i = g === "reverse" || g === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), g === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ ie(e) : e)));
					for (let s = 0; s < h; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), y.push(e === 0 ? "linear" : /* @__PURE__ */ me(f, e - 1));
					}
					i2(u, h, e);
				}
				let O = E + x;
				n2(r, c, y, u, E, O), b = Math.max(S + x, b), p = Math.max(O, p);
			};
			if (p1(_)) {
				let e = l2(_, c);
				x(v, y, u2("default", e));
			} else {
				let e = hy(_, v, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					v = v, y = y;
					let r = l2(e[n], c);
					for (let e in v) x(v[e], f2(y, e), u2(e, r), n, t);
				}
			}
			d = f, f += b, a = Math.max(a, f);
		}
		return a;
	};
	h(e, 0), a && (a.duration = p, a.labels = u);
	let { type: g, ..._ } = t;
	return c.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(a2);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ S(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(o2)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
				keyframes: {},
				transition: {}
			});
			let u = s.get(r);
			u.keyframes[i] = o, u.transition[i] = {
				..._,
				duration: p,
				ease: l,
				times: c,
				mixer: a.mixer || t.mixer,
				...n
			};
		}
	}), s;
}
function l2(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function u2(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function d2(e) {
	return Array.isArray(e) ? e : [e];
}
function f2(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var p2 = (e) => typeof e == "number", m2 = (e) => e.every(p2);
function h2(e, t, n, r, i) {
	let a = [];
	if (function(e, t) {
		return p1(e) || typeof e == "number" || typeof e == "string" && !my(t);
	}(e, t)) a.push(py(e, my(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = hy(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && h(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(...dy(r, t, i, void 0, c)) : a.push(...u0(s0(r) ?? fy, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function g2(e, t, n, r) {
	let i = [], a = c2(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = r_(0);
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
	}), t, n, { spring: tr }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...h2(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var _2 = 0;
function e4({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function t4(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var n4 = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function r4(e) {
	e.pause(), e.time = 0, e.stop();
}
var i4 = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Z.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, mg(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new l(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + _2++,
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
				name: "_m" + _2++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = e4(this.options, n, r), a = e4(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return gp(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (r4(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, r4(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: u, ...d } = this.options, f = {};
		u?.reduceMotion !== void 0 && (f.reduceMotion = u.reduceMotion), u?.skipAnimations !== void 0 && (f.skipAnimations = u.skipAnimations), Object.assign(f, d);
		let p = /* @__PURE__ */ new Map(), m = {}, h = Z.current, g;
		Z.current = this.motionScope;
		try {
			g = g2(this.toSequence(p), {
				defaultTransition: r,
				...f
			}, u, m);
		} finally {
			Z.current = h;
		}
		let _ = m.labels, v = f.duration ?? m.duration, y = m.duration ? v / m.duration : 1;
		if (_.forEach((e, t) => _.set(t, e * y)), this.markers = [], p.forEach((e, t) => {
			e.time = _.get(t), _.delete(t), v = Math.max(v, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = _, this.totalDuration = v, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = r_(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), g.unshift(this.clockAnimation = py(e, [0, v], {
				...f,
				duration: v,
				ease: "linear"
			}));
		}
		let b = this.group = new l(g), { delay: x = 0, repeat: S = 0, repeatDelay: C = 0 } = this.options, [w, T] = e4(this.options, e, n);
		n > x && (n = e4(this.options, v, Math.min(T, v), w)[1]), this.isDone && n < x + (S + 1) * (v + C) - C && this.newFinished(), this.scrollTimeline ? this.detachScroll = b.attachTimeline(this.scrollTimeline) : (b.speed = this.playbackSpeed, this.isPaused && b.pause(), n && (b.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), n4(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? n4(n, r) : r === void 0 ? n : Array.isArray(n) ? t4(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : _y(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return e4(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		let n = t > e, r = (r) => n ? r > e && r <= t : r < e && r >= t;
		this.stopAt !== void 0 && r(this.stopAt) && (t = this.stopAt);
		let i = n ? this.markers : [...this.markers].reverse();
		for (let e of i) if (r(e.time) && (e.callback?.(n ? 1 : -1), e.pause)) return this.pauseAt(e.time);
		if (this.stopAt !== void 0 && r(this.stopAt)) return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
	}
	pauseAt(e) {
		return this.pause(), this.time = e4(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && d(e.animations, this);
		});
	}
}, a4 = /* @__PURE__ */ Object.assign(/* @__PURE__ */ function(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	return function(e, i, a) {
		let o = Z.current?.transition, s = {}, c;
		if (n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r), Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new i4(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new i4([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, h2(e, i, l, t));
		}
		return c;
	};
}(), {
	addEffect: function(e) {
		process.env.NODE_ENV !== "production" && h(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), o0(e), a0.unshift(e);
	},
	removeEffect: o0
}), o4 = class {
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
	#u = [];
	#d = !1;
	#f;
	#p = !1;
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
	follow(e) {
		return this.#l ? this.#l.follow(e) : this.#u.push(e), this;
	}
	get isKilled() {
		return this.#d;
	}
	get isFinished() {
		return this.#p;
	}
	*#m() {
		yield this, this.#l && (yield* this.#l.#m());
		for (let e of this.#u) yield* e.#m();
	}
	start() {
		if (this.#f || this.#p) return this;
		let e = {};
		for (let t of Object.keys(this.#t)) e[t] = this.#e[t];
		return this.#f = a4(e, this.#t, {
			duration: this.#n,
			delay: this.#r,
			ease: this.#i,
			repeat: this.#a,
			...this.#o ? { repeatType: "reverse" } : {},
			reduceMotion: !1,
			onUpdate: () => {
				this.#p || (Object.assign(this.#e, e), this.#s?.(this.#e));
			},
			onComplete: () => this.#h()
		}), this;
	}
	#h() {
		if (!this.#p) {
			Object.assign(this.#e, this.#t), this.#s?.(this.#e), this.#p = !0, this.#c?.(), this.#l?.start();
			for (let e of this.#u) e.start();
		}
	}
	stop() {
		return this.#f?.stop(), this;
	}
	end() {
		let e = [...this.#m()].filter((e) => !e.#p);
		for (let t of e) t.#f?.stop(), t.#p = !0, Object.assign(t.#e, t.#t);
		for (let t of e) t.#s?.(t.#e);
		for (let t of e) t.#c?.();
		return this;
	}
	kill() {
		for (let e of this.#m()) e.#f?.stop(), e.#p = !0, e.#d = !0;
	}
	pause() {
		return this.#f?.pause(), this;
	}
	resume() {
		return this.#f?.play(), this;
	}
	isPaused() {
		return this.#f?.state === "paused";
	}
}, s4 = "trans\n", c4 = "tsy nm:", l4 = class e {
	static #e = {};
	static #t;
	static init(t) {
		e.destroy(), e.#t = t;
	}
	static destroy() {
		for (let t of Object.values(e.#e)) t.tw?.kill();
		e.#e = {};
	}
	static stopAllTw() {
		let t = Object.values(e.#e);
		e.#e = {};
		for (let e of t) e.tw?.kill(), e.onKill?.();
	}
	static #n(t) {
		let n = e.#e[t];
		if (n) {
			n.tw?.kill();
			for (let [t, n] of Object.entries(e.#e)) n.tw?.isKilled && (delete e.#e[t], n.onKill?.());
		}
	}
	static get liveCount() {
		return Object.keys(e.#e).length;
	}
	static setTwProp(e, n) {
		let i = t(n, "repeat", 1);
		return e.delay(t(n, "delay", 0)).easing(this.ease(n.ease)).repeat(i > 0 ? i - 1 : 1e400).yoyo(r(n, "yoyo", !1));
	}
	static #r(e) {
		return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
	}
	static #i = {
		"Back.In": (e) => e === 1 ? 1 : e * e * (2.70158 * e - 1.70158),
		"Back.InOut": (e) => {
			let t = 2.5949095;
			return (e *= 2) < 1 ? .5 * (e * e * (3.5949095 * e - t)) : .5 * ((e -= 2) * e * (3.5949095 * e + t) + 2);
		},
		"Back.Out": (e) => e === 0 ? 0 : --e * e * (2.70158 * e + 1.70158) + 1,
		"Bounce.In": (t) => 1 - e.#r(1 - t),
		"Bounce.InOut": (t) => t < .5 ? (1 - e.#r(1 - t * 2)) * .5 : e.#r(t * 2 - 1) * .5 + .5,
		"Bounce.Out": (t) => e.#r(t),
		"Circular.In": (e) => 1 - Math.sqrt(1 - e * e),
		"Circular.InOut": (e) => (e *= 2) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1),
		"Circular.Out": (e) => Math.sqrt(1 - --e * e),
		"Cubic.In": (e) => e * e * e,
		"Cubic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2),
		"Cubic.Out": (e) => --e * e * e + 1,
		"Elastic.In": (e) => e === 0 ? 0 : e === 1 ? 1 : -(2 ** (10 * (e - 1))) * Math.sin((e - 1.1) * 5 * Math.PI),
		"Elastic.InOut": (e) => e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? -.5 * 2 ** (10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) : .5 * 2 ** (-10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) + 1,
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
		let t = this.#i[e];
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
		let r = {}, i = "rotate" in n ? [...e.aLayerPrpNm, "rotate"] : e.aLayerPrpNm;
		for (let e of i) {
			let i = t[e];
			if (!i && i !== 0) continue;
			let a = String(i), o = a.startsWith("="), s = o ? a.slice(1) : a;
			if (!s) continue;
			let [c = "0", l] = s.split(","), u = r[e] = parseFloat(c);
			if (l) {
				let t = parseFloat(l), n = Math.min(u, t), i = Math.max(u, t);
				r[e] = s.includes(".") || /^(alpha|scale_[xy])$/.test(e) ? n + Math.random() * (i - n) : n + Math.floor(Math.random() * (i - n + 1)), Number.isNaN(t) && (r[e] = NaN);
			}
			o && (r[e] += parseFloat(n[e]));
		}
		return r;
	}
	static tween(e, n, r, a, o, s, c, l = !0, u = "", d) {
		let { chain: f } = n;
		if (f === e) throw `chain=${f} に自分自身は指定できません`;
		let p = this.#t.isSkipping ? 0 : t(n, "time", NaN);
		this.#n(e);
		let m = f ? this.#e[f] : void 0;
		if (f && !m?.tw) throw `${f}は存在しない・または終了したトゥイーンです`;
		let h = new o4(r).to(a, p).onUpdate((e) => o(e));
		this.setTwProp(h, n), this.#e[e] = {
			tw: h,
			onEnd: c,
			layer: u,
			...d ? { onKill: d } : {}
		};
		let { path: g } = n, _ = h;
		if (g) {
			i.debugLog && console.group(`🍝 [${n[":タグ名"] ?? ""}] path=${g}= start(${String(r.x)},${String(r.y)},${String(r.alpha)})`);
			for (let { groups: e } of g.matchAll(this.#a)) {
				let { x: t, x2: a, y: s, y2: c, o: l, o2: u, json: d } = e, f = {};
				if (d) try {
					f = JSON.parse(d);
				} catch (e) {
					console.error(`🍝 json=${d} ` + String(e));
					continue;
				}
				else {
					let e = t ?? a;
					e && (f.x = e);
					let n = s ?? c;
					n && (f.y = n);
					let r = l ?? u;
					r && (f.alpha = r);
				}
				let m = this.cnvTweenArg(f, r);
				for (let [e, t] of Object.entries(m)) (!(e in r) || Number.isNaN(t)) && (console.error(`🍝 path= の属性 ${e} は使えないか、値が数値ではありません`), delete m[e]);
				i.debugLog && console.info(`🍝 ${d ?? `{x:${String(t)} y:${String(s)} o:${String(l)}}`} => hTo:${JSON.stringify(m)}`);
				let h = new o4(r).to(m, p).onUpdate((e) => o(e));
				this.setTwProp(h, n), _.chain(h), _ = h;
			}
			i.debugLog && console.groupEnd();
		}
		return _.onComplete(() => {
			let t = this.#e[e];
			t?.tw && (delete this.#e[e], t.tw = void 0, h.stop(), t.onEnd?.(), s(), $.notifyEndProc(c4 + e));
		}), m?.tw ? (delete m.onEnd, m.tw.follow(h)) : l && h.start(), h;
	}
	static #a = /\(\s*(?:(?<x>[-=\d.]+)|(['"])(?<x2>.*?)\2)?(?:\s*,\s*(?:(?<y>[-=\d.]+)|(['"])(?<y2>.*?)\5)?(?:\s*,\s*(?:(?<o>[-=\d.]+)|(['"])(?<o2>.*?)\8))?)?|(?<json>\{[^{}]*})/g;
	static wt(e) {
		if (!this.#e["trans\n"]?.tw) return !1;
		let t = () => this.stopEndTrans();
		return $.beginProc(s4, t, !0, r(e, "canskip", !0) ? t : void 0), !0;
	}
	static stopEndTrans() {
		this.#e[s4]?.tw?.stop().end();
	}
	static stopTsyByLayer(e) {
		for (let [t, n] of Object.entries(this.#e)) n.layer && e.includes(n.layer) && this.#n(t);
	}
	static wait_tsy(e) {
		let t = this.#o(e), n = this.#e[t]?.tw;
		if (!n) return !1;
		let i = () => n.end();
		return $.beginProc(c4 + t, i, !0, r(e, "canskip", !0) ? i : void 0, !0), !0;
	}
	static #o(e) {
		let { layer: t = "", id: n, name: r } = e, i = n ? `frm
${n}` : r ?? t;
		if (!i) throw "トゥイーンが指定されていません";
		return i;
	}
	static stop_tsy(e) {
		let t = this.#o(e);
		return this.#e[t]?.tw?.stop().end(), !1;
	}
	static pause_tsy(e) {
		let t = this.#o(e);
		return this.#e[t]?.tw?.pause(), !1;
	}
	static resume_tsy(e) {
		let t = this.#o(e);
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
	static hasScenarioEvt(e) {
		let t = this.getEvt2Fnc(e);
		return t !== void 0 && !this.#i.has(t);
	}
	static #i = /* @__PURE__ */ new WeakSet();
	static #a = /* @__PURE__ */ new WeakSet();
	static addUrlEvt(e) {
		this.#a.add(e);
	}
	static #o = !1;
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
		let t = e.indexOf(":"), n;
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
	static waitRsvEvent(e, t, n = !1) {
		if ($.val.saveKidoku(), t) {
			let n = () => t();
			this.#i.add(n), this.#n.click = this.#n.enter = this.#n.arrowdown = n;
			let r = this.#n.downwheel;
			(!r || this.#i.has(r)) && (e && this.#r.downwheel ? delete this.#n.downwheel : this.#n.downwheel = n);
		} else for (let e of [
			"click",
			"enter",
			"arrowdown",
			"downwheel"
		]) {
			let t = this.#n[e];
			(!n && e !== "downwheel" || !t || this.#i.has(t)) && delete this.#n[e];
		}
		this.getEvt2Fnc = e ? (e) => this.#n[e] ?? this.#r[e] : (e) => this.#n[e], $.scrItr.noticeWait(), i.debugLog && console.log("🎍 wait event... %o", {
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
		if ($.isLoading && !t.startsWith("sn:")) return;
		let i = t.toLowerCase();
		switch (e.#s.exec(i)?.[0] ?? "") {
			case "click":
			case "rightclick":
			case "middleclick":
			case "enter":
			case "arrowdown":
			case "btn":
				if ($.evtMng.isSkipping) break;
				if (!e.isFirstFire()) return;
		}
		if (i === "enter") {
			let t = $.fcs.getFocus();
			if (t instanceof a) {
				e.#o = r.repeat;
				try {
					t.emit(n, new PointerEvent(n));
				} finally {
					e.#o = !1;
				}
				return;
			}
		}
		let o = e.getEvt2Fnc(i);
		if (!o) return;
		let s = r.target?.ownerDocument;
		(!e.#i.has(o) || this.isWait && (r.type !== "wheel" && r.type !== "click" || !s || s === document)) && (r.stopImmediatePropagation?.(), (r.repeat || e.#o) && e.#a.has(o) || (i.startsWith("dom=") || !$.layMng.clickTxtLay()) && o(r));
	}
	static #s = /btn|\w+$/;
	get skip_enabled() {
		return $.skip_enabled;
	}
	isWait = !1;
	static #c = !1;
	static isFirstFire() {
		return !e.#c && (e.#c = !0, !0);
	}
	static resetFired() {
		e.#c = !1;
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
		new d4();
	}
	endProc() {
		new u4();
	}
	l(t) {
		if (!$.tagL_enabled) return !1;
		if (e.recodePage(!0), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecLineWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if ("ps".includes(String($.val.getVal("sys:sn.skip.mode")))) return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakLine(t), $.goTxt()), new f4(t), !0;
	}
	p(t) {
		if (e.recodePage(), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecPageWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if (String($.val.getVal("sys:sn.skip.mode")) === "s") return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakPage(t), $.goTxt()), new f4(t), !0;
	}
	s(t) {
		return e.recodePage(), $.cancelAutoSkip(), new f4(t), !0;
	}
	wait(n) {
		let i = t(n, "time", NaN);
		if ($.skip_enabled) return !$.skip_all && !$.scrItr.isNextKidoku && $.cancelAutoSkip(), !1;
		let a = new o4({ v: 0 }), o = "wait", s = () => {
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
	static killWaitTw() {
		for (let e of this.#e) e.kill();
		this.#e.clear();
	}
	static destroy() {
		this.killWaitTw(), this.#n = {}, this.#r = {}, this.aPage = [], this.lenPage = 0, this.posPage = 0;
	}
}, u4 = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_go", "color:#3B0;"), $.main.resume();
	}
	fire(e, t) {}
}, d4 = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_proc", "color:#3B0;");
	}
}, f4 = class extends Q {
	constructor(e) {
		super(), i.debugLog && console.log("📖 => %cReadingState_wait", "color:#3B0;");
		let t, n = r(e, "global", !0);
		switch (e[":タグ名"]) {
			case "wait": return;
			case "s":
				Q.waitRsvEvent(n, void 0, !0);
				return;
			case "p":
				t = () => {
					r(e, "er", !1) && $.hTag.er(e), new u4();
				};
				break;
			default: t = () => new u4();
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
		return p4.go(e);
	}
}, p4 = class e extends Q {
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
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new u4().l(e)) : (r(e, "visible", !0) && $.layMng.breakLine(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.aPage[Q.posPage]?.week ? (Q.waitRsvEvent4Paging(), !0) : !1) : super.l(e);
	}
	p(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new u4().p(e)) : (r(e, "visible", !0) && $.layMng.breakPage(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.waitRsvEvent4Paging(), !0) : super.p(e);
	}
	s(e) {
		return new f4(e), !0;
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
			console.log(`   -- fn:${o} i:${String(s)} pos:${String(Q.posPage)} (base=%c${(e.hPages.base?.fore).sBkFn}%c 0=%c${(e.hPages[0]?.fore).sBkFn}%c mes=%c${String(/color: \w+;/.exec((e.hPages.mes?.fore).txs.cssText))}%c) week:${String(t)} A:${String(Q.posPage === Q.lenPage - 1)}
   styPaging=%c${Q.styPaging}%c
   mark:%o`, "background-color:#3B0; color:#000;", "", "background-color:#B4F; color:#000;", "", "color:#B68;", "", Q.styPaging, "", c);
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
	static beginProc(t, r, a = !0, o, s = !1) {
		if (i.debugLog && console.log(`📖.beginProc id:%c${t}%c onNotify:${String(r)} endProc:${String(a)} onClickSkip:${String(o)}`, "color:#3B0;", ""), this.#e(), this.#a = t, this.#o = !r, this.#r = !!r && !o && !s, r) {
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
		this.#a = "", this.#o = !1, this.#r = !1, this.#i = void 0, this.#n = () => {}, this.#t.clear();
	}
	static #t = new o();
	static #n = () => {};
	static notifyEndProc(e) {
		i.debugLog && console.log(`📖.notifyEndProc id:%c${e}%c=${String(this.#a === e)}`, "color:#3B0;", ""), this.#a === e && this.#n(e);
	}
	static endProc(e) {
		if (i.debugLog && console.log(`📖.endProc id:%c${e}%c=${String(this.#a === e)}`, "color:#3B0;", ""), this.#a !== e) return;
		let t = this.#i;
		t ? (this.#e(), t()) : (Q.rs.endProc(), this.#e());
	}
	static #r = !1;
	static #i;
	static get isHolding() {
		return this.#r;
	}
	static holdUntilWaitEnd(e) {
		return this.#r ? (this.#i ??= e, !0) : !1;
	}
	static #a = "";
	static get procID() {
		return `RP_${this.scrItr.scriptFn}:${String(this.scrItr.idxToken)}_`;
	}
	static cancelWaitProc() {
		this.isLoading || (this.#e(), Q.killWaitTw());
	}
	static fire(e, t, n = !1) {
		n && this.cancelAutoSkip(), Q.rs.fire(e, t);
	}
	static get isSkipping() {
		return Q.rs.skip_enabled;
	}
	static get isFastReading() {
		return this.evtMng.isSkipping;
	}
	static get isWait() {
		return Q.rs.isWait;
	}
	static #o = !1;
	static isRestoring = !1;
	static get isLoading() {
		return this.#o || this.isRestoring;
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
		}), t.l = (e) => Q.rs.l(e), t.p = (e) => Q.rs.p(e), t.s = (e) => Q.rs.s(e), t.wait = (e) => Q.rs.wait(e), t.waitclick = (e) => Q.rs.s(e), t.page = (e) => Q.rs.page(e), new d4(), t.jump({ fn: "main" });
	}
	static setFcs(e) {
		this.fcs = e;
	}
	static destroy() {
		this.#e(), this.isRestoring = !1, Q.destroy();
	}
	static cancelAutoSkip() {
		this.tagL_enabled || (this.tagL_enabled = !0, this.val.setVal_Nochk("tmp", "sn.tagL.enabled", !0)), this.skip_enabled && (this.skip_enabled = !1, this.val.setVal_Nochk("tmp", "sn.skip.enabled", !1)), this.auto_enabled && (this.auto_enabled = !1, this.val.setVal_Nochk("tmp", "sn.auto.enabled", !1));
	}
};
export { o4 as a, s4 as i, Q as n, l4 as r, $ as t };

//# sourceMappingURL=Reading.js.map