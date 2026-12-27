import { c as k, i as te, r as re, t as A, u as i } from "./CmnLib.js";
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
function u(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var d = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function f(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var p = () => {}, m = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (p = (e, t, n) => {
	!e && typeof console < "u" && console.warn(f(t, n));
}, m = (e, t, n) => {
	if (!e) throw Error(f(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var h = {}, 
// node_modules/motion-utils/dist/es/is-numerical-string.mjs
g = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), 
// node_modules/motion-utils/dist/es/is-object.mjs
_ = (e) => typeof e == "object" && !!e, 
// node_modules/motion-utils/dist/es/is-zero-value-string.mjs
v = (e) => /^0[^.\s]+$/u.test(e), 
// node_modules/motion-utils/dist/es/noop.mjs
y = /*#__NO_SIDE_EFFECTS__*/ (e) => e, 
// node_modules/motion-utils/dist/es/pipe.mjs
b = (...e) => e.reduce((e, t) => (n) => t(e(n))), 
// node_modules/motion-utils/dist/es/progress.mjs
x = /*#__NO_SIDE_EFFECTS__*/ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, 
// node_modules/motion-utils/dist/es/subscription-manager.mjs
S = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return (
		// node_modules/motion-utils/dist/es/array.mjs
		function(e, t) {
			e.indexOf(t) === -1 && e.push(t);
		})(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		u(this.subscriptions, e);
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
}, 
// node_modules/motion-utils/dist/es/time-conversion.mjs
C = /*#__NO_SIDE_EFFECTS__*/ (e) => e * 1e3, w = /*#__NO_SIDE_EFFECTS__*/ (e) => e / 1e3, 
// node_modules/motion-utils/dist/es/warn-once.mjs
T = /* @__PURE__ */ new Set(), 
// node_modules/motion-utils/dist/es/wrap.mjs
E = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, 
// node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs
D = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function O(e, t, n, r) {
	return e === t && n === r ? y : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = D(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (D(s + 1e-7, e, n) - i - r);
		}
		return D(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var e = /*#__NO_SIDE_EFFECTS__*/ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, 
// node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs
ee = /*#__NO_SIDE_EFFECTS__*/ (e) => (t) => 1 - e(1 - t), 
// node_modules/motion-utils/dist/es/easing/back.mjs
t = /*@__PURE__*/ O(.33, 1.53, .69, .99), ne = /*@__PURE__*/ ee(t), n = /*@__PURE__*/ e(ne), 
// node_modules/motion-utils/dist/es/easing/anticipate.mjs
r = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * ne(e) : .5 * (2 - 2 ** (-10 * (e - 1))), 
// node_modules/motion-utils/dist/es/easing/circ.mjs
ie = (e) => 1 - Math.sin(Math.acos(e)), ae = /* @__PURE__ */ ee(ie), oe = /* @__PURE__ */ e(ie), 
// node_modules/motion-utils/dist/es/easing/ease.mjs
se = /*@__PURE__*/ O(.42, 0, 1, 1), ce = /*@__PURE__*/ O(0, 0, .58, 1), j = /*@__PURE__*/ O(.42, 0, .58, 1), 
// node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs
M = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function le(e, t) {
	return /* @__PURE__ */ M(e) ? e[E(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var ue = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] == "number", 
// node_modules/motion-utils/dist/es/easing/utils/map.mjs
de = {
	linear: y,
	easeIn: se,
	easeInOut: j,
	easeOut: ce,
	circIn: ie,
	circInOut: oe,
	circOut: ae,
	backIn: ne,
	backInOut: n,
	backOut: t,
	anticipate: r
}, fe = (e) => {
	if (/* @__PURE__ */ ue(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && m(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ O(t, n, r, i);
	}
	return ((e) => typeof e == "string")(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && m(de[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), de[e]) : e;
}, 
// node_modules/motion-dom/dist/es/frameloop/frame-data.mjs
N = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, 
// node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
pe;
function me() {
	pe = void 0;
}
var P = {
	now: () => (pe === void 0 && P.set(N.isProcessing || h.useManualTiming ? N.timestamp : performance.now()), pe),
	set: (e) => {
		pe = e, queueMicrotask(me);
	}
}, 
// node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
he = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function ge(e, t, n) {
	he(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var _e = (e, t, n) => e.animate(t, n);
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function et(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var tt = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, 
// node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs
nt = 2e4;
function rt(e, t = 50, n = nt, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function it(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(rt(o), nt);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ w(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var at = 100, ot = 10, st = 1, ct = 800, lt = .3, ut = .3, dt = .01, ft = 2, pt = .005, mt = .5, ht = .01, gt = 10, _t = .05, en = (e) => e < 0 ? 1 / Math.max(1 + e, _t) : Math.max(1 - e, _t);
function tn(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return an((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function nn(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var rn = 12;
function an(e, t, n) {
	let r = n;
	for (let n = 1; n < rn; n++) r -= e(r) / t(r);
	return r;
}
var on = .001;
function sn({ duration: e = ct, bounce: t = lt }) {
	let n, r;
	process.env.NODE_ENV !== "production" && p(e <= /* @__PURE__ */ C(gt), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = en(t);
	e = d(ht, gt, /* @__PURE__ */ w(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = nn(t, i), o = Math.exp(-r);
		return on - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = nn(t * t, i);
		return (-n(t) + on > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = an(n, r, a), s = o * tn(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ C(e)
	};
}
var cn = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function ln(e, t) {
	if (cn(e, t)) return e;
	process.env.NODE_ENV !== "production" && p(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function un(e = ut, t = lt) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = function(e) {
		let t = ln(e.stiffness), n = ln(e.damping, !0), r = ln(e.mass), i = {
			...e,
			stiffness: t ?? at,
			damping: n ?? ot,
			mass: r ?? st,
			isResolvedFromDuration: !1,
			isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
		};
		if (i.isTimeDefined) {
			if (e.visualDuration) {
				let t = en(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * tn(t, 2 * Math.PI / 1.2);
				i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
			} else Object.assign(i, sn(i)), i.isResolvedFromDuration = !0;
			cn(i.stiffness) && cn(i.damping, !0) || (i.stiffness = at, i.damping = ot);
		}
		return i;
	}(n), f = (e) => u ? 0 : -/* @__PURE__ */ w(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ w(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? dt : ft), g.restDelta = n.restDelta || (e ? pt : mt);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = nn(m, p), t = {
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
		velocity: (e) => /* @__PURE__ */ C(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ C(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(rt(S), nt), t = tt((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var dn = /* @__PURE__ */ Object.assign(un, { applyToOptions: (e) => {
	let t = it(e, 100, un);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ C(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function fn({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = n * t, m = d + p, h = o ? o(m) : m;
	h !== m && (p = h - d);
	let g = (e) => -p * Math.exp(-e / r), _ = (e) => {
		let t = g(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? h : e ? h + t : d;
	}, v, y, b = (e) => {
		((e) => e < s || e > c)(f.value) && (v = e, y = dn({
			keyframes: [f.value, ((e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c)(f.value)],
			velocity: -g(e) / r * 1e3,
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return b(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !y && v === void 0 && (t = !0, _(e), b(e)), v !== void 0 && e >= v ? y.next(e - v) : (!t && _(e), f);
		}
	};
}
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var pn = [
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
function mn(e) {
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
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var hn = /* @__PURE__ */ function(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of pn) {
		let t = o[e] = mn(a);
		s[e] = (e, n = !1, i = !1) => (r || v(), t.schedule(e, n, i));
	}
	let { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: g } = o, _ = () => {
		let a = h.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, 40), 1)), n.timestamp = o, n.isProcessing = !0, c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), g.process(n), n.isProcessing = !1, r && t && (i = !1, e(_));
	}, v = () => {
		r = !0, i = !0, n.isProcessing || e(_);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t = 0; t < pn.length; t++) o[pn[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}(typeof requestAnimationFrame < "u" ? requestAnimationFrame : y, !0, N), F = hn.schedule, gn = hn.cancel, 
// node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
_n = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => F.update(t, e),
		stop: () => gn(t),
		now: () => N.isProcessing ? N.timestamp : P.now()
	};
}, 
// node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs
er = (e) => Math.round(e * 1e5) / 1e5, tr = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), nr = (e) => tr(e) ? rr.test(e.split("/*")[0].trim()) : !1, rr = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ir(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var ar = (e) => typeof e == "number", or = {
	test: ar,
	parse: parseFloat,
	transform: (e) => e
}, sr = {
	test: ar,
	parse: parseFloat,
	transform: (e) => d(0, 1, e)
}, cr = {
	test: ar,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, 
// node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs
lr = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, 
// node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
ur = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, 
// node_modules/motion-dom/dist/es/value/types/color/utils.mjs
dr = (e, t) => (n) => !!(typeof n == "string" && ur.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), fr = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(lr);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, 
// node_modules/motion-dom/dist/es/value/types/color/rgba.mjs
pr = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(d(0, 255, e))
}, mr = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + pr.transform(e) + ", " + pr.transform(t) + ", " + pr.transform(n) + ", " + er(sr.transform(r)) + ")", hr = {
	test: /*@__PURE__*/ dr("rgb", "red"),
	parse: /*@__PURE__*/ fr("red", "green", "blue"),
	transform: mr
}, 
// node_modules/motion-dom/dist/es/value/types/color/hex.mjs
gr = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
}, _r = {
	test: /*@__PURE__*/ dr("#"),
	parse: function(e) {
		let t = e.length > 5 ? 2 : 1, n = gr(e, 3, t);
		return {
			red: parseInt(gr(e, 0, t), 16),
			green: parseInt(gr(e, 1, t), 16),
			blue: parseInt(gr(e, 2, t), 16),
			alpha: n ? parseInt(n, 16) / 255 : 1
		};
	},
	transform: mr
}, 
// node_modules/motion-dom/dist/es/value/types/numbers/units.mjs
ei = /*#__NO_SIDE_EFFECTS__*/ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), I = /*@__PURE__*/ ei("deg"), ti = /*@__PURE__*/ ei("%"), L = /*@__PURE__*/ ei("px"), ni = /*@__PURE__*/ ei("vh"), ri = /*@__PURE__*/ ei("vw"), ii = {
	...ti,
	parse: (e) => ti.parse(e) / 100,
	transform: (e) => ti.transform(e * 100)
}, 
// node_modules/motion-dom/dist/es/value/types/color/hsla.mjs
ai = {
	test: /*@__PURE__*/ dr("hsl", "hue"),
	parse: /*@__PURE__*/ fr("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + ti.transform(er(t)) + ", " + ti.transform(er(n)) + ", " + er(sr.transform(r)) + ")"
}, 
// node_modules/motion-dom/dist/es/value/types/color/index.mjs
R = {
	test: (e) => hr.test(e) || _r.test(e) || ai.test(e),
	parse: (e) => hr.test(e) ? hr.parse(e) : ai.test(e) ? ai.parse(e) : _r.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? hr.transform(e) : ai.transform(e),
	getAnimatableNone: (e) => {
		let t = R.parse(e);
		return t.alpha = 0, R.transform(t);
	}
}, 
// node_modules/motion-dom/dist/es/value/types/complex/index.mjs
oi = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, si = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i, ci = "number", li = "color", ui = "var", di = "var(", fi = "${}", pi = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function mi(e) {
	let t = e.toString();
	return oi.test(t) || si.test(t);
}
function hi(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(pi, (e) => (R.test(e) ? (r.color.push(a), i.push(li), n.push(R.parse(e))) : e.startsWith(di) ? (r.var.push(a), i.push(ui), n.push(e)) : (r.number.push(a), i.push(ci), n.push(parseFloat(e))), ++a, fi)).split(fi),
		indexes: r,
		types: i
	};
}
function gi({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === ci ? er(r[a]) : e === li ? R.transform(r[a]) : r[a];
		}
		return i;
	};
}
var _i = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : R.test(e) ? R.getAnimatableNone(e) : e, z = {
	test: function(e) {
		return isNaN(e) && typeof e == "string" && mi(e);
	},
	parse: function(e) {
		return hi(e).values;
	},
	createTransformer: function(e) {
		return gi(hi(e));
	},
	getAnimatableNone: function(e) {
		let t = hi(e);
		return gi(t)(t.values.map((e, n) => _i(e, t.split[n])));
	}
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function ea(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function ta({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = ea(s, r, e + 1 / 3), a = ea(s, r, e), o = ea(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function na(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var ra = (e, t, n) => e + (t - e) * n, ia = (e, t) => (n) => ra(e, t, n), 
// node_modules/motion-dom/dist/es/utils/mix/color.mjs
aa = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, oa = [
	_r,
	hr,
	ai
], sa = (e) => oa.find((t) => t.test(e));
function ca(e) {
	let t = sa(e);
	if (!t) return process.env.NODE_ENV !== "production" && p(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === ai && (n = ta(n)), n;
}
var la = (e, t) => {
	let n = ca(e), r = ca(t);
	if (!n || !r) return na(e, t);
	let i = { ...n };
	return (e) => (i.red = aa(n.red, r.red, e), i.green = aa(n.green, r.green, e), i.blue = aa(n.blue, r.blue, e), i.alpha = ra(n.alpha, r.alpha, e), hr.transform(i));
}, 
// node_modules/motion-dom/dist/es/utils/mix/visibility.mjs
ua = /* @__PURE__ */ new Set(["none", "hidden"]);
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function da(e) {
	return typeof e == "number" ? ia : typeof e == "string" ? nr(e) ? na : R.test(e) ? la : ma : Array.isArray(e) ? fa : typeof e == "object" ? R.test(e) ? la : pa : na;
}
function fa(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => da(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function pa(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = da(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
var ma = (e, t) => {
	let n = hi(e), r = hi(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? ua.has(e) && !r.values.length || ua.has(t) && !n.values.length ? function(e, t) {
		return ua.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
	}(e, t) : b(fa(function(e, t) {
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
	}(n, r), r.values), gi(r)) : (process.env.NODE_ENV !== "production" && p(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), na(e, t));
}, 
// node_modules/motion-dom/dist/es/utils/mix/index.mjs
ha = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function ga(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return ra(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = function(e, t) {
			let n = ha.exec(e);
			if (!n) return;
			let r = ha.exec(t);
			if (!r || n[2] !== r[2]) return;
			let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
			return (e) => er(ra(a, o, e)) + i;
		}(e, t);
		if (n) return n;
	}
	return da(e)(e, t);
}
function _a(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && m(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = (
	// node_modules/motion-dom/dist/es/utils/interpolate.mjs
	function(e, t, n) {
		let r = [], i = h.mix || ga, a = e.length - 1;
		for (let o = 0; o < a; o++) {
			let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
			t && (a = b(Array.isArray(t) ? t[o] || y : t, a)), r.push(a);
		}
		return r;
	})(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ x(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(d(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function eo(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
function B(e) {
	return to(e, ga, _a);
}
function to({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }, a, o) {
	let s = typeof t[0] == "number" ? void 0 : i, c = /* @__PURE__ */ M(r) ? r.map(fe) : fe(r) || j, l = {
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
	let d = n && n.length === t.length ? n : eo(t);
	if (u >= 0 || !o) {
		let n = d[u] * e, r = d[u + 1] * e, i = t[u], o = t[u + 1], s = Array.isArray(c) ? c[u] : c, f = (h.mix || a)(i, o), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (l.value = u && t < n ? f(0) : u < p && (t >= r || !e) ? typeof o == "number" ? o : f(1) : f(s(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), l.done = t >= e, l)
		};
	}
	let f = o((
	// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
	function(e, t) {
		return e.map((e) => e * t);
	})(d, e), t, {
		ease: Array.isArray(c) ? c : (
		// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
		function(e, t) {
			return e.map(() => t || j).splice(0, e.length - 1);
		})(t, c),
		mixer: s
	});
	return {
		calculatedDuration: e,
		next: (t) => (l.value = f(t), l.done = t >= e, l)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var no = {
	decay: fn,
	inertia: fn,
	spring: dn
};
function ro(e, t) {
	let { type: n } = e;
	typeof n == "string" && (e.type = n === "tween" || n === "keyframes" ? t : no[n]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function io(e, t) {
	let { options: n } = e;
	ro(n, B);
	let { type: r, repeat: i = 0, repeatDelay: a = 0, repeatType: o, velocity: s = 0 } = n, { keyframes: c } = n, l = r || B;
	if (t && l === B && o !== "mirror") {
		ao(e, n.duration ?? 300, i, a), e.generator = void 0, e.mixKeyframes = void 0;
		return;
	}
	if (process.env.NODE_ENV !== "production" && l !== B && m(c.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${c}`, "spring-two-frames"), e.mixKeyframes = void 0, l !== B && typeof c[0] != "number") {
		let t = n.mixer?.(c[0], c[1]) || ga(c[0], c[1]);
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
	})), u.calculatedDuration === null && (u.calculatedDuration = rt(u)), ao(e, u.calculatedDuration, i, a), e.generator = u;
}
function ao(e, t, n, r) {
	e.calculatedDuration = t, e.resolvedDuration = t + r, e.totalDuration = e.resolvedDuration * (n + 1) - r;
}
function oo(e, t, n) {
	let { generator: r, totalDuration: i, mixKeyframes: a, mirroredGenerator: o, resolvedDuration: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: f } = e.options;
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
		!r && e >= 1 && (r = 1), r === 1 && n--, (n = Math.min(n, l + 1)) % 2 && (u === "reverse" ? (r = 1 - r, f && (r -= f / s)) : u === "mirror" && (m = o)), p = d(0, 1, r) * s;
	}
	let h = m.next(p);
	return a && (h.value = a(h.value)), h;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var so = 40, co = (e, t) => t - e > so && !h.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function lo(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: P.now(),
		frameTimestamp: N.timestamp,
		frameIsProcessing: N.isProcessing
	};
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var uo = class {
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
}, 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/registry.mjs
fo = /* @__PURE__ */ new WeakMap(), po = {}, 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs
mo = /* @__PURE__ */ new Set(), ho = (e, t) => {
	t ? mo.add(e) : mo.delete(e), mo.size;
}, go = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map(), _o = (e) => e.size >= 6, es = () => _o(V) || _o(go), ts = /* @__PURE__ */ new Set(), H = 1e3 / 60, ns = H, rs = 0, is = 0, U = 0, as = 0, os = 0, ss = 0, cs = 0, ls, us = () => as = performance.now(), ds = 4, fs = () => {
	let e = performance.now();
	if (!U || e - as > 500) return cs = 0;
	ss += Math.max(e - cs - ds - 1, 0), cs = e, setTimeout(fs, ds);
}, ps = {
	computer: 2e3,
	touch: 100,
	max: 500
}, ms, hs = () => typeof matchMedia < "u" && (ms ||= matchMedia("(pointer:coarse)")).matches, gs = (e) => Math.max(V.size, go.size) > e, _s = () => gs(hs() ? ps.touch : ps.computer), ec = (e) => ns > H * e && rs > (gs(ps.max) && hs() ? gs(ps.max * 2) ? 1e400 : H : Math.max(H, is) / 4), tc = !1, nc = 0, rc = 0, ic = 30, ac = (e) => e.schedule(!0), oc = (e) => {
	tc = e, nc = 12, rc = 0, e ? (ts.forEach(ac), ts.clear()) : mo.forEach(lc);
}, sc = () => {
	let { timestamp: e } = N;
	if (U && e - U < 500 && (ns += (Math.min(e - U, 100) - ns) * .1, rs += (Math.max(ss - os, 0) - rs) * .1, is += (os - is) * .1, H = Math.max(4, Math.min(H, ns))), U = e, ss = 0, os = (as = performance.now()) - e, !ls && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		ls = e.port2, e.port1.onmessage = () => {
			os += performance.now() - as, requestAnimationFrame(us);
		};
	}
	cs || (cs = as, setTimeout(fs, ds)), ls?.postMessage(0), nc && --nc || (tc ? ec(1.1) ? rc = 0 : ++rc >= ic && (ic *= 2, oc(!1)) : ec(1.25) ? oc(!0) : mo.forEach(lc));
}, cc = (e) => !!(po.mark = fc) && es() && !tc && _s() && !!ts.add(e), lc = (e) => e.isScrolling || cc(e) && e.demote(!0), uc = (e) => ts.delete(e), dc = () => {
	go = V, V = /* @__PURE__ */ new Map(), go.forEach((e, t) => e?.animation?.state === "running" && V.set(t, e)), es() && _s() ? sc() : (oc(!0), tc = !1, nc = U = rs = is = 0, ns = H = 1e3 / 60, ic = 30), go.size ? F.postRender(dc) : U = 0;
}, fc = (e, t) => {
	V.has(e) ? t && V.set(e, t) : (V.size || F.postRender(dc), V.set(e, t));
}, 
// node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs
pc = class extends uo {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => function(e) {
			e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), _l(e), function(e, t) {
				ru(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && nu(e);
			}(e.parent, e));
		}(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), io(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && mc(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? ul(this.parent, this, function(e, t) {
			return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
		}(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || io(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== fn ? et(r.keyframes, r, t ? void 0 : r.finalKeyframe) : oo(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (fl(e, this), this.generator || io(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = al(this, ...t);
			n.playbackRate = e.playbackSpeed, ol(e, n);
		} catch {}
	}
	sync() {
		cl(this, (e) => this.sampleAt(e, !0));
	}
	get grouped() {
		return this.parent;
	}
	liveValue() {
		return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(P.now()) : void 0;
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
		this.isDone || (this.update(this.options.type === fn ? this.sampleAt(P.now()) : gc(this)), hc(this));
	}
};
function mc(e) {
	sl(e.parent, P.now());
	let t = e.group = e.composition.join(e);
	t.isJS || t.schedule(!1);
}
function hc(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && uc(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && pl(t);
}
function gc(e) {
	let { options: t } = e;
	return et(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
var _c = {}, el = class extends uo {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new pc(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		(function(e, t, n) {
			let r = globalThis.__MOTION_INSPECT__;
			if (r) try {
				r({
					...lo("animation-start", e),
					options: t
				});
			} catch {}
		})(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		ml(this), this.options.autoplay === !1 ? hl(this) : gl(this, !1, !0), G(this, (e) => ol(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], cc(e))) return e.init();
		e.resolver = void 0;
		let r = rl(e, n), i;
		r && W?.[0] === this && W[1] === t && W[2] === r ? (W[4][e.name] = e.options.keyframes, i = W[3], il.set(i, (il.get(i) || 1) + 1), i.effect.setKeyframes(W[4]), K(e.native = i, e)) : (i = al(e, t, n), r && i.effect.setKeyframes && (W || queueMicrotask(() => W = void 0), W = [
			this,
			t,
			r,
			i,
			nl
		]));
		let { duration: a, iterations: o } = n[0];
		e.calculatedDuration = e.resolvedDuration = a, e.totalDuration = a * o, e.isReady = !0, this.onTrackReady(e), ol(this, i);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		sl(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = dl(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = ul(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			t.generator || io(t);
			let _ = oo(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== fn && (v = gc(t)), t.update(v), b ? hc(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		nu(this, "finished"), pl(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || ru(this, e);
		this.isStopped = !0, eu(this), this.state !== "idle" && (nu(this), tl(this, "onStop")), tu(this);
	}
};
function tl(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
var W, nl, rl = ({ name: e, plan: t, options: { delay: n, times: r, keyframes: i } }, [a, o]) => e !== "transform" && e !== "opacity" || a.pseudoElement || o || r ? "" : [
	a.duration,
	a.easing,
	a.iterations,
	a.direction,
	n,
	i.length,
	t.base.allowFlatten
] + "", il = /* @__PURE__ */ new WeakMap();
function al(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = nl = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = _e(t, c, {
		...n,
		delay: s
	});
	return K(e.native = l, e), l;
}
function ol(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = sl(e, P.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function sl(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = co(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function G(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
function cl(e, t) {
	let n = P.now(), { state: r, playbackSpeed: i } = e.parent, a = t(n);
	return e.value.setWithVelocity(r === "running" && i ? t(n - 10) : a, a, 10), a;
}
var ll = (e, t) => e.sampleTime(e.at(t), !1, !0);
function ul(e, { calculatedDuration: t, options: n }, r, i = dl(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function dl(e) {
	return e.unfollow && /* @__PURE__ */ C(e.iterationDuration);
}
function fl(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	t.native = void 0, K(n, t, !1), W?.[3] === n && (W = void 0);
	let i = (il.get(n) || 1) - 1, a = i > 0;
	if (a && il.set(n, i), a && n.effect.setKeyframes(n.effect.getKeyframes().map(({ [t.name]: e, ...n }) => n)), !t.isDone && e.startTime !== null) {
		let e = cl(t, (e) => ll(t, e));
		r || au(t, e);
	}
	r || a || n.cancel();
}
function pl(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, nu(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function ml(e) {
	let { driver: t = _n, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), tl(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function hl(e) {
	e.state = "paused", e.updateTime(P.now()), e.holdTime = e.currentTime;
}
function gl(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.composition || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? mc(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function _l(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function eu(e) {
	e.tracks.forEach(_l);
}
function tu(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function nu(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function ru(e, t) {
	if (t.pooled && uc(t), t.native) fl(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = P.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(ll(t, n)));
	}
}
function iu() {
	let e = this.tracks;
	if (K(this), !e[0].options.pseudoElement) {
		for (let t of e) {
			let e = gc(t);
			t.update(e), au(t, e);
		}
		this.cancel();
	}
	e.forEach((e) => e.isStopped || hc(e));
}
var au = (e, t) => {
	let n = e.value.owner.current;
	n && ge(n, e.name, t);
};
function K(e, t, n = !0) {
	let r = e.tracks || [];
	for (let e of t ? [t] : r) e.pooled && ho(e, !!t && n);
	r = t ? r.filter((e) => e !== t).concat(n ? t : []) : [], e.tracks = r.length ? r : void 0, e.onfinish = r.length ? iu : null;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var ou = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function su(e, t) {
	let n = /* @__PURE__ */ (
	// node_modules/motion-utils/dist/es/memo.mjs
	function(e) {
		let t;
		return () => (t === void 0 && (t = e()), t);
	})(e);
	return () => ou[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var cu = /* @__PURE__ */ su(() => window.ScrollTimeline !== void 0, "scrollTimeline"), 
// node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
q = (e) => e * 180 / Math.PI, lu = (e) => du(q(Math.atan2(e[1], e[0]))), uu = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: lu,
	rotateZ: lu,
	skewX: (e) => q(Math.atan(e[1])),
	skewY: (e) => q(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, du = (e) => ((e %= 360) < 0 && (e += 360), e), fu = (e) => Math.hypot(e[0], e[1]), pu = (e) => Math.hypot(e[4], e[5]), mu = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: fu,
	scaleY: pu,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (fu(e) + pu(e)) / 2,
	rotateX: (e) => du(q(Math.atan2(e[6], e[5]))),
	rotateY: (e) => du(q(Math.atan2(-e[2], e[0]))),
	rotateZ: lu,
	rotate: lu,
	skewX: (e) => q(Math.atan(e[4])),
	skewY: (e) => q(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function hu(e) {
	return +!!e.includes("scale");
}
function gu(e, t) {
	if (!e || e === "none") return hu(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return hu(t);
	let r = (n[1] ? mu : uu)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var _u = !1, ed, td, 
// node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
nd = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function rd(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(lr) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!nd.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var id = /\b([a-z-]*)\(.*?\)/gu, ad = /* @__PURE__ */ Object.assign({}, z, { getAnimatableNone: (e) => {
	let t = e.match(id);
	return t ? t.map(rd).join(" ") : e;
} }), 
// node_modules/motion-dom/dist/es/value/types/complex/mask.mjs
od = /* @__PURE__ */ Object.assign({}, z, { getAnimatableNone: (e) => {
	let t = z.parse(e);
	return z.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), 
// node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs
sd, cd, ld;
function ud(e, t) {
	return e === sd && t === cd || (ld = (e === "filter" || e === "WebkitFilter" ? ad : e === "mask" || e === "WebkitMask" ? od : z).getAnimatableNone(t), sd = e, cd = t), ld;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function dd(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
var J = [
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
], Y = /* @__PURE__ */ new Set([...J, "pathRotation"]), 
// node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
fd = (e) => e === or || e === L, pd = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), md = /* @__PURE__ */ J.filter((e) => !pd.has(e)), hd = /* @__PURE__ */ new Set(["bottom", "right"]);
function gd(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var _d = ({ transform: e }) => gu(e, "x"), ef = ({ transform: e }) => gu(e, "y"), tf = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => gd(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => gd(e, i, "y", t, n, r),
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
	x: _d,
	y: ef,
	translateX: _d,
	translateY: ef
}, 
// node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
X = /* @__PURE__ */ new Set(), nf = !1, rf = !1, af = !1;
function of() {
	if (rf) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		X.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), hd.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = function(e) {
				let t = [];
				return md.forEach((n) => {
					let r = e.getValue(n);
					if (r !== void 0) {
						let e = r.get(), i = hu(n);
						if (e === i) return;
						t.push([n, e]), r.set(i);
					}
				}), t;
			}(e);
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
	nf = rf = !1, X.forEach((e) => e.complete(af)), X.clear();
}
function sf() {
	(function(e) {
		_u = !0;
		try {
			e();
		} finally {
			_u = !1, ed = td = void 0;
		}
	})(() => X.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (rf = !0);
	}));
}
function cf() {
	af = !0, sf(), of(), af = !1;
}
var lf = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (X.add(this), nf || (nf = !0, F.read(sf), F.resolveKeyframes(of))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = function(e, t, n) {
					if (typeof e == "string") {
						if (g(e) || v(e)) return parseFloat(e);
						if (!z.test(e) && z.test(n)) return ud(t, n);
					}
					return e ?? void 0;
				}(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? function(e, t, n, r) {
					e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
				}(r, i, n, t) : r.set(i);
			}
		}
		dd(e);
	}
	measureInitialState() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), X.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (X.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
};
// node_modules/motion-dom/dist/es/animation/animate/attach-timeline.mjs
function uf(e, t) {
	e.numPending && cf();
	let n = t.timeline && cu(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && io(i))), a && n && (K(a), i.isScrolling = !0, a.timeline = t.timeline, t.onAttach?.(a)), i.composition && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var df = () => {
	_c.attach = uf;
}, 
// node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
ff = (e, t) => t && typeof e == "number" ? t.transform(e) : e, 
// node_modules/motion-dom/dist/es/value/types/int.mjs
pf = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, 
// node_modules/motion-dom/dist/es/value/types/maps/transform.mjs
mf = {
	rotate: I,
	pathRotation: I,
	rotateX: I,
	rotateY: I,
	rotateZ: I,
	scale: cr,
	scaleX: cr,
	scaleY: cr,
	scaleZ: cr,
	skew: I,
	skewX: I,
	skewY: I,
	distance: L,
	translateX: L,
	translateY: L,
	translateZ: L,
	x: L,
	y: L,
	z: L,
	perspective: L,
	transformPerspective: L,
	opacity: sr,
	originX: ii,
	originY: ii,
	originZ: L
}, 
// node_modules/motion-dom/dist/es/value/types/maps/number.mjs
hf = /* @__PURE__ */ Object.assign({
	borderWidth: L,
	borderTopWidth: L,
	borderRightWidth: L,
	borderBottomWidth: L,
	borderLeftWidth: L,
	borderRadius: L,
	borderTopLeftRadius: L,
	borderTopRightRadius: L,
	borderBottomRightRadius: L,
	borderBottomLeftRadius: L,
	width: L,
	maxWidth: L,
	height: L,
	maxHeight: L,
	top: L,
	right: L,
	bottom: L,
	left: L,
	inset: L,
	insetBlock: L,
	insetBlockStart: L,
	insetBlockEnd: L,
	insetInline: L,
	insetInlineStart: L,
	insetInlineEnd: L,
	padding: L,
	paddingTop: L,
	paddingRight: L,
	paddingBottom: L,
	paddingLeft: L,
	paddingBlock: L,
	paddingBlockStart: L,
	paddingBlockEnd: L,
	paddingInline: L,
	paddingInlineStart: L,
	paddingInlineEnd: L,
	margin: L,
	marginTop: L,
	marginRight: L,
	marginBottom: L,
	marginLeft: L,
	marginBlock: L,
	marginBlockStart: L,
	marginBlockEnd: L,
	marginInline: L,
	marginInlineStart: L,
	marginInlineEnd: L,
	fontSize: L,
	backgroundPositionX: L,
	backgroundPositionY: L
}, mf, {
	zIndex: pf,
	fillOpacity: sr,
	strokeOpacity: sr,
	numOctaves: pf
}), 
// node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
gf = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, _f = {}, ep = (e, t, n = ff(t, mf[e])) => (_f[e] || (_f[e] = (gf[e] || e) + "(")) + n + ")", tp = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function np(e, t, n, r = J) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = ff(s, hf[o]));
		tp(o, s) || (i += (i && " ") + ep(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + ep("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var rp = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, 
// node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
ip = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ rp([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ rp([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ rp([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ rp([
		.33,
		1.53,
		.69,
		.99
	])
}, 
// node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
ap = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), 
// node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs
op = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, sp = (e) => e.some((e) => typeof e == "string" && op.test(e)), 
// node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
cp = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), 
// node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
lp = /* @__PURE__ */ new Set([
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
]), up = () => !h.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function dp(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !cp(e);
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var fp = /*@__PURE__*/ su(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs
pp = {}, mp = /* @__PURE__ */ new Map(), hp = (e, t, n) => {
	e = Math.ceil(e);
	let r = mp.get(e);
	if (!r) {
		let n = r = /* @__PURE__ */ new Set();
		mp.set(e, r), setTimeout(() => {
			mp.delete(e), n.forEach((e) => e());
		}, e - t);
	}
	return r.add(n), () => r.delete(n);
}, gp = /* @__PURE__ */ new WeakMap(), _p = (e, t) => {
	let n = gp.get(e);
	return n?.[0] !== t && gp.set(e, n = [t, tt(e, t + 1, 1)]), n[1];
}, em = (e, t) => {
	if (/* @__PURE__ */ ue(e)) return rp(e);
	let n = typeof e == "string" && ip[e];
	return n && n[0] !== "c" ? n : _p(fe(e), t);
}, tm = (e, t) => e - t, nm = (e) => e.motionValue.owner, rm = (e) => fo.get(e), im = ({ state: e }) => e === "idle" || e === "finished", Z = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), am = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, om = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, sm = (e) => {
	let t = "";
	for (let n in e) t += ep(n, e[n]) + " ";
	return t || "none";
}, cm = {
	canAccelerate: function(e) {
		let t = nm(e);
		return (om(t, "transform") || "none") === "none" && !om(t, "pathRotation") && !t.projection?.isProjecting() && dp(e, !0);
	},
	join: function(e) {
		let t = nm(e.options), n = rm(t.current) || function(e) {
			let t = e.current, n = /* @__PURE__ */ new Set(), r = {}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c, l = () => ce(!0), u = (e) => {
				clearTimeout(c), e === void 0 || (c = setTimeout(l, e));
			}, d, f, p, m = 0, h = 0, g = !1, _ = !1, v, y = !1, b = !1, x = !1, S = !1, C = !1, w = -1e400, T = (e) => {
				for (let t of n) if (t.name === e) return !0;
			}, E = () => {
				let n = {}, r;
				for (let t of J) {
					let i = om(e, t);
					i !== void 0 && (r = n[t] = i);
				}
				o.forEach((n) => {
					let r = om(e, n);
					r !== void 0 && ge(t, n, r);
				}), r !== void 0 && ge(t, "transform", np(n, {}));
			}, D = (e = !0) => {
				e && E(), clearTimeout(c), v?.(), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, M.isScrolling = !1, ho(M, !1));
			}, O = (t) => {
				let s = {};
				r = {}, a = [];
				for (let e of n) {
					let { name: n } = e;
					s[n] = e, Y.has(n) || (a.push(n), o.add(n), Z(e) && (r[n] = e.sampleAt(t)));
				}
				return i = J.filter((n) => {
					let i = s[n];
					if (i && !Z(i)) return !0;
					let a = r[n] = i ? i.sampleAt(t) : om(e, n);
					return a !== void 0 && !tp(n, a);
				}), s;
			}, k = () => {
				let e = i.length ? { transform: [] } : {};
				for (let t of a) e[t] = [];
				return e;
			}, ee = (e, n) => {
				let r = ((e, t, n) => new Animation(new KeyframeEffect(e, t, n)))(t, e, n);
				return r.oncancel = () => f === r && j(), f || ho(M, !0), f = r;
			}, te = (e, t) => {
				let n = {}, o, s = !1, c = [], l = i.concat(a), u = {};
				for (let r of l) {
					let i = e[r];
					if (!i || Z(i)) continue;
					let a = um(i, t);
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
				if (c.sort(tm), g.every((e) => e[5].length === c.length)) {
					let e = [], t = k(), i = !0;
					for (let a = 0; a < c.length; a++) {
						let o = {}, s;
						for (let e of l) {
							let c = n[e], l = c ? c[6][a] : r[e];
							c && l !== c[6][a + 1] && (s && s !== c[7][a] && (i = !1), s = c[7][a]), t[e] ? t[e].push(l) : o[e] = l;
						}
						t.transform?.push(sm(o)), a < c.length - 1 && e.push(s || "linear");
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
				let w = Math.max(32 * h / f, 2 * C / 50), T = [], E = [], D = k(), O = (t, i, a) => {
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
					D.transform?.push(sm(o)), T.push(t);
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
			}, ne = (e, t) => {
				let n = [
					t,
					i + "",
					a + ""
				], o;
				for (let t of i.concat(a)) {
					let i = e[t];
					if (i && !Z(i)) {
						let { delay: e, velocity: t, times: r, keyframes: a } = i.options;
						n.push(i.plan, i.startTime, i.speed, e, t, r + "", a.length, ...a);
					} else n.push(r[t]);
				}
				if (dm && fm(dm[0], n)) [, o, y] = dm;
				else {
					if (!(o = te(e))) return o;
					dm || F.postRender(() => dm = void 0), dm = [
						n,
						o,
						y
					];
				}
				let s = [...o];
				return s[6] = { ...o[6] }, s;
			}, re = (e, t) => {
				let o = 1e400, s = [], c = [];
				for (let e of n) {
					if (e.speed < 0) return;
					Z(e) || (c.push(e), o = Math.min(o, am(e)));
				}
				if (!(o < 1e400)) return;
				let l = o - t, u = Math.max(16, l / 50);
				for (let e = t; e < o; e += u) s.push(e);
				s.push(o);
				for (let e of c) {
					let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
					if (!l || u !== "loop") continue;
					let d = n + c / r, f = i / r;
					for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
				}
				s.sort(tm);
				let d = (t, n) => {
					let i = e[t];
					return i && !Z(i) ? i.sampleAt(n) : r[t];
				}, f = k();
				for (let e of s) {
					let t = {};
					for (let n of i) t[n] = d(n, e);
					f.transform?.push(sm(t));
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
			}, A = (e) => {
				x = !1, s.clear();
				for (let t of n) s.set(t, [
					t.at(e),
					t.speed,
					Z(t)
				]);
				let t = O(e);
				y = !1;
				let r = ne(t, e);
				if (r === void 0 && (r = re(t, e)), D(!1), r === null) return E(), !0;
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
						let c = Math.floor((i - mm) / mm) * mm - e;
						if (c > 0) return n.forEach((e) => e.sync()), u(d = c), !0;
					}
				}
				let b = null, S = !1;
				for (let e in g) {
					let t = g[e];
					t.some((e) => e !== t[0]) ? (b ||= {})[e] = t : S = !0;
				}
				S && E(), b && p.length > 2 && (b.offset = p, _?.some((e) => e !== "linear") && (b.easing = _)), m = i - e, h = a * o + v;
				let C = ee(b, {
					duration: a,
					iterations: o,
					direction: c,
					endDelay: v,
					easing: p.length > 2 ? "linear" : _?.[0] || "linear",
					fill: "both"
				});
				return f !== 1 && (C.playbackRate = f), C.startTime = P.now() + m, o < 1e400 && (C.onfinish = l), !0;
			}, ie = (e) => {
				s.clear();
				let t = te(O(P.now()), !0);
				if (D(!1), !t) return t === null ? E() : j(!0);
				let n = t[6];
				n.offset = t[5], n.easing = t[7];
				let r = ee(n, {
					duration: 1e3,
					fill: "both"
				});
				r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, M.isScrolling = !0, uc(M);
			}, ae = () => !n.size && (S = !0, uc(M), rm(t) === M && fo.delete(t), M.isJS || D(), !0), oe = () => {
				let t = P.now();
				if (M.isJS || (M.isFinishing = !0, n.forEach((n) => {
					if (n.state !== "running" || n.scrollTimeline) return;
					let { speed: i } = n;
					(i > 0 ? am(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = om(e, n.name), s.has(n) || (g = !0));
				}), M.isFinishing = !1), _ = !1, S || (n.forEach((e) => im(e) && n.delete(e)), ae())) return;
				let i = !1;
				for (let e of n) {
					let { scrollTimeline: t } = e;
					if (!e.canAccelerate || i !== !1 && t !== i) return j(!0);
					i = t;
				}
				if (!i && cc(M)) return j(!0);
				M.isJS && (M.isJS = !1, g = !0);
				let a = g, o = C, c = b && f;
				if (g = C = b = !1, i) return ie(i);
				if (x ||= !!c, !c && (a || x || !pp.retime?.(n, s, f, d, m, h, u, t, o))) {
					if (o) {
						if (t - w < 100) return j();
						w = t;
					}
					if (!A(t)) return j(!0);
				} else if (d !== void 0 && !o) return;
				se(t), n.forEach((e) => Z(e) && e.sync());
			}, se = (e) => {
				if (v?.(), !f || !y) return;
				let t = 1e400, r = 0;
				for (let i of n) {
					if (Z(i) || i.speed <= 0) continue;
					let n = am(i);
					n > e + 1 && (t = Math.min(t, n)), r = Math.max(r, n);
				}
				t < r - 1 && (v = hp(t, e, () => {
					let e = _;
					ce(!1), b = !e;
				}));
			}, ce = (e, t) => {
				S || (b = !1, g ||= e, C ||= !!t, _ || (_ = !0, N.isProcessing ? F.render(oe, !1, !0) : hm(oe)));
			}, j = (e) => {
				if (!(M.isJS || S)) return n.forEach((t) => {
					t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
				}), M.isJS = !0, s.clear(), D(), n.forEach((e) => im(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
			}, M = {
				tracks: n,
				isJS: !1,
				isFinishing: !1,
				schedule: ce,
				demote: j,
				scrollTime(e) {
					let t = !M.isJS && p?.effect?.getComputedTiming().progress;
					return typeof t == "number" ? t * e.iterationDuration * 1e3 : void 0;
				},
				release(e) {
					im(e) && n.delete(e), ae() || ce(!0);
				},
				check() {
					if (!M.isJS) {
						for (let t in r) if (om(e, t) !== r[t] && !T(t)) return ce(!0, !0);
					}
				}
			};
			return fo.set(t, M), M;
		}(t);
		return n.tracks.add(e), n;
	}
}, lm = (e, t, n) => (e !== "pathRotation" && Y.has(e) || n && e !== "transform" && ap.has(e)) && t.owner?.current instanceof HTMLElement && up() && fp() ? cm : void 0;
function um(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: f, type: p, delay: m } = o, h = d(2, 50, Math.ceil(r / 10)), { ease: g, times: _ } = o, v = _ || eo(c), y;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || v.length !== c.length || v[0] || v[v.length - 1] !== 1 || v.some((e, t) => t && e <= v[t - 1])) return;
	if (p === B) g ??= "easeInOut", y = v.slice(1).map((e, t) => em(/* @__PURE__ */ M(g) ? g[t] || "linear" : g, h));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		v = [0, 1], y = [tt((i) => (parseFloat(e.sampleTime(m + i * r, !0)) - t) / n, h + 1, 1)];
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
	} else if (l && f) {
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
var dm, fm = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), pm, mm = 100, hm = (e) => {
	pm || queueMicrotask(() => {
		let e = pm;
		pm = void 0, e.forEach((e) => e());
	}), (pm ||= []).push(e);
}, 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs
gm = (e, t, n, r, i, a, o, s, c) => {
	let l, u = 0, d;
	for (let r of e) {
		d = r;
		let e = t.get(r);
		if (!e) return !1;
		let [i, a, o] = e, c = r.at(s), f = Z(r);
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
function _m(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function eh(e, t, n) {
	_m(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), G(e, (n, r) => {
		K(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && gl(e, !0);
}
var th = {
	get duration() {
		return this.numPending && cf(), /* @__PURE__ */ w(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && cf();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ w(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && _m(this), this.isCancelled = !1, ml(this), G(this, (e, t) => {
			K(e, t), e.play();
		}), gl(this, !1, !0));
	},
	pause() {
		hl(this), G(this, (e) => ol(this, e)), gl(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), G(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), nu(this), tl(this, "onCancel"), eu(this), this.isCancelling = !1, G(this, (e) => {
			K(e), e.cancel();
		}, !0), tu(this);
	},
	get time() {
		return this.isOffloaded && this.tick(P.now()), /* @__PURE__ */ w(this.currentTime);
	},
	set time(e) {
		eh(this, /* @__PURE__ */ C(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(P.now()), this.playbackSpeed = e, t && eh(this, this.currentTime), G(this, (t) => t.playbackRate = e), gl(this);
	},
	attachTimeline(e) {
		return _c.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, nh = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || cf(), /* @__PURE__ */ w(this.calculatedDuration);
	},
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ w(this.options.delay || 0);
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
}, rh = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, ih, ah = () => {
	ih || (ih = !0, rh(el.prototype, th), rh(pc.prototype, nh), pp.retime = gm);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function oh(e, t) {
	if (e) return typeof e == "function" ? fp() ? tt(e, t) : "ease-out" : /* @__PURE__ */ ue(e) ? rp(e) : Array.isArray(e) ? e.map((e) => oh(e, t) || ip.easeOut) : ip[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function sh(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/index.mjs
var ch = 30, lh = (e) => !isNaN(parseFloat(e)), uh = { current: void 0 }, dh = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = P.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = lh(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && function(e, t, n) {
			T.has(t) || (console.warn(f(t, n)), T.add(t));
		}(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new S())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new S());
			this.changeSubscriber &&= (n.add(this.changeSubscriber), void 0), n.add(e);
		}
	}
	removeChangeSubscriber(e) {
		this.changeSubscriber === e ? this.changeSubscriber = void 0 : this.events?.change?.remove(e), this.stopIfUnobserved();
	}
	stopIfUnobserved() {
		F.read(() => {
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
		t && (this.updatedAt = P.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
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
		let t = P.now(), n = this.prev = this.current;
		if (this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = lh(e)), e !== n && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
	}
	get() {
		uh.current?.push(this);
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
		let e = P.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > ch) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, ch), { current: n, prevFrameValue: r } = this;
		return /* @__PURE__ */ ((e, t) => t ? 1e3 / t * e : 0)(typeof n == "number" && typeof r == "number" ? n - r : parseFloat(n) - parseFloat(r), t);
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
function fh(e, t) {
	return new dh(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var ph = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (z.test(e) || e === "0") && !e.startsWith("url(")), 
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
mh = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, hh = {
	type: "keyframes",
	duration: .8
}, gh = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, _h = (e, { keyframes: t }) => t.length > 2 ? hh : Y.has(e) ? e.startsWith("scale") ? ((e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}))(t[1]) : mh : gh, 
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
eg = /* @__PURE__ */ new Set([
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
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function tg(e) {
	e.duration = 0, e.type = "keyframes";
}
var ng = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function rg(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (sh(n)) fp() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== B) return !1;
	let s = oh(t === "anticipate" || t === "backInOut" || t === "circInOut" ? fe(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function ig(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = function(e, t, n, r) {
			let i = e[0];
			if (i === null) return !1;
			if (t === "display" || t === "visibility") return !0;
			let a = e[e.length - 1], o = ph(i, t), s = ph(a, t);
			return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && p(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : (
			// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
			function(e) {
				let t = e[0];
				if (e.length === 1) return !0;
				for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
			})(e) || (n === "spring" || sh(n)) && r;
		}(r, s, c, l);
		if (d || ((h.instantAnimations || !u) && e.update(et(r, a, o)), r[0] = r[r.length - 1], tg(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && function(e, t) {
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
				let n = it(e, r, dn);
				t[a] = {
					ease: n.ease,
					duration: /* @__PURE__ */ C(n.duration),
					type: B,
					curve: i
				};
			}
			Object.assign(e, t[a]);
		}(a, i), d && !e.composition && function(e) {
			let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && ap.has(n));
			if (!s && !(n && lp.has(n))) return !1;
			let c = t?.owner?.current;
			return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : up() && (s || sp(o)) && !r && i !== "mirror" && a !== 0 && dp(e, n === "transform");
		}(a)) {
			ro(a, B);
			let { plan: r } = e, i = a.type === B ? r.waapi ??= rg(a, r.base.ease) : rg(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || lf);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(function(e, t) {
		let n = [...e];
		if (n[0] === null) {
			let e = t.get();
			n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
		}
		return dd(n), n;
	}(a.keyframes, n));
}
var ag = (e, t, n, r, i = {}, a, o, s, c) => (l) => {
	let u = e || {}, d = (
	// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
	function(e, t) {
		let n = e?.[t] ?? e?.default ?? e;
		return n === e ? n : (
		// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
		function(e, t) {
			if (e?.inherit && t) {
				let { inherit: n, ...r } = e;
				return {
					...t,
					...r
				};
			}
			return e;
		})(n, e);
	})(i, t) || {}, f = Array.isArray(r) ? r : [null, r], p = function(e, t, n, r, i) {
		let a = e.plans ||= {}, o = a[t];
		return o && (
		// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
		function(e, t) {
			if (e === t) return !0;
			let n = 0;
			for (let r in e) {
				if (r !== "delay" && r !== "times" && !ng(e[r], t[r])) return !1;
				n++;
			}
			for (let e in t) n--;
			return n === 0;
		})(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = function(e, t, n, r) {
			let i = {
				ease: "easeOut",
				...t,
				name: e,
				element: r,
				hasOnUpdate: !!t.onUpdate
			};
			i.onUpdate = i.onComplete = i.velocity = void 0, function(e) {
				for (let t in e) if (!eg.has(t)) return !0;
				return !1;
			}(t) || Object.assign(i, _h(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ C(i.duration), i.repeatDelay &&= /* @__PURE__ */ C(i.repeatDelay);
			let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(h.instantAnimations || h.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
			return (a || o) && tg(i), i.allowFlatten = !t.type && !t.ease, (
			// node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs
			function(e) {
				e.autoplay ??= !0, e.delay ??= 0, e.type ??= "keyframes", e.repeat ??= 0, e.repeatDelay ??= 0, e.repeatType ??= "loop";
			})(i), {
				transition: t,
				base: i,
				isInstant: a,
				isSkipped: o,
				isLong: n.length > 2,
				target: n[1]
			};
		}(t, n, r, i)), o;
	}(u, t, d, f, o), { base: m } = p, g = p.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ C(d.delay || i.delay || 0));
	if (m.from !== void 0 && (f[0] = m.from), (p.isSkipped || p.isInstant && !g) && !c && n.get() !== void 0) {
		let e = et(f, d);
		if (e !== void 0) {
			F.update(() => {
				n.set(e), d.onUpdate?.(e), l(), d.onComplete?.();
			});
			return;
		}
	}
	let _ = "velocity" in d ? d.velocity : n.getVelocity(), v = a?.(t, n, s);
	process.env.NODE_ENV !== "production" && globalThis.__MOTION_INSPECT__ && ah();
	let y = u.animation ||= new el(m.driver), b = y.options;
	m.autoplay === !1 && (b.autoplay = !1), b.startTime ??= m.startTime;
	let x = c || m.isSync ? void 0 : o, S = {
		...m,
		element: x,
		ease: v ? m.ease : function(e) {
			if (!("ease" in e)) {
				let { ease: t } = e.base;
				e.ease = /* @__PURE__ */ M(t) ? t : fe(t);
			}
			return e.ease;
		}(p),
		keyframes: f,
		times: d.times,
		delay: g,
		velocity: _,
		motionValue: n
	}, { type: w } = S, T = v && (w === "spring" || w === dn) && !_ && (u.springs ||= {}), E = y.add(S, n, p, l);
	return E.composition = v, ig(E, y, n, x, T), e || y.start(), E;
}, 
// node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs
og = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u, sg = 4;
function cg(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && m(n <= sg, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = function(e) {
		let t = og.exec(e);
		if (!t) return [,];
		let [, n, r, i] = t;
		return [`--${n ?? r}`, i];
	}(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return g(e) ? parseFloat(e) : e;
	}
	return nr(i) ? cg(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var lg = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...J
]), 
// node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
ug = (e) => !!(e && e.getVelocity), 
// node_modules/motion-dom/dist/es/value/types/dimensions.mjs
dg = [
	or,
	L,
	ti,
	I,
	ri,
	ni,
	{
		test: (e) => e === "auto",
		parse: (e) => e
	}
], fg = (e) => dg.find(((e) => (t) => t.test(e))(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function pg(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || v(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var mg = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]), 
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
hg = class extends lf {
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
		for (let t = 0; t < e.length; t++) if (ir(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), nr(r))) {
				let i = cg(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !lg.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = fg(r), o = fg(i);
		if (ir(r) !== ir(i) && tf[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (fd(a) && fd(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else tf[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || pg(e[t])) && n.push(t);
		n.length && function(e, t, n) {
			let r = 0, i;
			for (; r < e.length && !i;) {
				let t = e[r];
				typeof t == "string" && !mg.has(t) && mi(t) && (i = e[r]), r++;
			}
			if (i && n) for (let r of t) e[r] !== i && (e[r] = ud(n, i));
		}(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return tf[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
function gg(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ x(0, t, r);
		e.push(ra(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var _g = [];
function e_(e) {
	u(_g, e);
}
function t_(e) {
	return _g.find((t) => t.test(e));
}
function n_(e, t, n = {}, r, i) {
	ah();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= Y.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? F.update(() => f.set(s)) : (f.run(ag(c, i, f, s, l && lg.has(i) ? { type: !1 } : n, lm, r, u)), f.animation && a.push(f.animation), d && !(Y.has(i) || ap.has(i) || i.startsWith("origin") || i.startsWith("transition")) && fc(r.current, f));
	}
	i || c.animation?.start();
	let { transitionEnd: f } = t;
	if (f) {
		let t = () => F.update(() => {
			for (let t in f) e(t).set(f[t]);
		});
		a.length ? Promise.all(a).then(t) : t();
	}
	return a;
}
var r_ = (e, t, n, r, i, a) => function(e, t, n, r, i) {
	return n_((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = function(e) {
				let t = Array.isArray(e) ? e[0] : void 0;
				return t === null ? void 0 : t;
			}(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && m(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}(e.node(t), n, r, i, a), 
// node_modules/motion-dom/dist/es/render/store.mjs
i_ = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function a_(e) {
	return _(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var o_ = {}, 
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
s_ = () => ({
	min: 0,
	max: 0
}), 
// node_modules/motion-dom/dist/es/node/MotionNode.mjs
c_ = {}, l_ = /* @__PURE__ */ new Map(), u_ = class {
	constructor(e = F.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = function(e) {
			let t = l_.get(e);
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
				l_.set(e, t = n);
			}
			return t;
		}(e);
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
				i && N.isProcessing ? n?.(t) : (r[e] = t, a?.call(this, e), n && this.schedule(n));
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
		return !n && t !== void 0 && (n = fh(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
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
		return {
			x: s_(),
			y: s_()
		};
	}
	getProps() {
		return c_;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function d_(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new u_(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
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
var f_ = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
}, p_ = /^(c[xy]|r[xy]?)$/, m_ = (e, t) => ff(e.latestValues[t], hf[t] || (p_.test(t) ? L : void 0)), h_ = {}, g_ = (e, t, n) => {
	let r = f_(t, "transform", () => {
		let n = [], r = (e) => t.values?.get(e)?.isAnimating(), i = t.scheduleRender ? void 0 : n, { style: a } = e, o = e.ownerSVGElement !== void 0 && e.tagName !== "svg", s = () => {
			fo.get(e)?.check();
			let { latestValues: c } = t;
			if (c.transform) return;
			let { transformTemplate: l } = t.getProps(), u = np(c, l ? {} : h_, l, i), d = u === "none" && a.transform && a.transform !== "none" && n.some(r);
			a.transform = d ? "translateX(0px)" : u, d && t.schedule?.(s), o && (a.transformOrigin ||= "50% 50%", a.transformBox ||= c.transformBox || t.getProps().style?.transformBox || "fill-box");
		};
		return Object.assign(s, { keys: n });
	}), { keys: i } = r, a = n ? J.indexOf(n) : -1;
	if (a >= 0 && !i.includes(n)) {
		let e = i.length;
		for (; e && J.indexOf(i[e - 1]) > a;) e--;
		i.splice(e, 0, n);
	}
	return r;
}, __ = (e, t, n) => Y.has(n) ? g_(e, t, n) : n.startsWith("origin") ? f_(t, "origin", () => () => {
	e.style.transformOrigin = `${m_(t, "originX") ?? "50%"} ${m_(t, "originY") ?? "50%"} ${m_(t, "originZ") ?? 0}`;
}) : e1(e, t, n), e1 = (e, t, n) => {
	let r = ap.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && po.mark?.(e, r);
		}
		ge(e, n, m_(t, n));
	};
}, t1 = (e, t, n, r) => t.set(n, r, __(e, t, n)), n1 = (e) => _(e) && "offsetHeight" in e && !("ownerSVGElement" in e) || a_(e), r1 = (e, t) => {
	if (Y.has(t)) return _u && e === ed || (ed = e, td = getComputedStyle(e).transform || "none"), gu(td, t);
	let n = getComputedStyle(e), r = he(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, i1 = /*@__PURE__*/ d_(t1, { nodes: i_ });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function a1(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var o1 = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
], s1 = (e, { latestValues: t }, n, r = n) => {
	let i = (
	// node_modules/motion-dom/dist/es/effects/attr/index.mjs
	function(e, t) {
		if (!(t in e)) return !1;
		let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
		return n && typeof n.set == "function";
	})(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = a1(r));
	let a = hf[n] || hf[r];
	return i ? () => {
		e[r] = ff(t[n], hf[n]);
	} : () => {
		let i = ff(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, c1 = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !Y.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : f_(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? s1(e, t, n, f1(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (Y.has(n) || n.startsWith("origin") || he(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? __ : s1)(e, t, n);
}, l1 = (e, t, n, r) => t.set(n, r, c1(e, t, n)), u1 = (e, t) => Y.has(t) ? hf[t]?.default || 0 : he(t) || o1.includes(t) ? r1(e, t) || e.getAttribute(a1(t)) || 0 : (t = f1(t), e.getAttribute(a1(t)) ?? e.getAttribute(t) ?? void 0), d1 = /*@__PURE__*/ d_(l1, { nodes: i_ });
function f1(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function p1({ top: e, left: t, right: n, bottom: r }) {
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
var m1 = (Object.assign(i1, {
	test: n1,
	read: r1
}), Object.assign(d1, {
	test: a_,
	read: u1
}), [i1, d1]);
function h1() {
	return (
	// node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs
	function(e, t) {
		return p1(function(e, t) {
			return e;
		}(e.getBoundingClientRect(), t));
	})(this.current);
}
function g1(e) {
	let t = m1[+!!a_(e)], n = i_.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = hg, n.measureViewportBox = h1, n.read ||= t.read), n;
}
function _1(e, t, n, r = g1(e), i) {
	return o_.current?.track(e), n_((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var e0 = /*@__PURE__*/ d_((e, t, n, r) => t.set(n, r, (t = r.get()) => {
	e[n] = t;
}), {
	test: (e) => _(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	},
	sync: !0
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function t0(e, t, n) {
	ah();
	let r = ug(e) ? e : fh(e);
	return r.run(ag(void 0, "", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function n0(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function r0(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && n0(t) ? (
	// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
	function(e, t, n) {
		if (e == null) return [];
		if (e instanceof EventTarget) return [e];
		if (typeof e == "string") {
			let r = t ? t.current : o_.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
			return i ? Array.from(i) : [];
		}
		return Array.from(e).filter((e) => e != null);
	})(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function i0(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function a0(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function o0(e, t, n, r, i, a) {
	let o = s0.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && (
	// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
	function(e, t, n) {
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			i.at > t && i.at < n && (u(e, i), r--);
		}
	})(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = ra(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ le(n, s)
		});
	}
	s0.set(e, o);
}
var s0 = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function c0(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function l0(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var u0 = "easeInOut", d0 = 20;
function f0(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, m = 0, h = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : function(e, t, n, r) {
			return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : a0(t, r) ?? e;
		}(f, e, d, u);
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
				let c = h0(e), { delay: l = 0, times: u = eo(c), type: d = t.type || "keyframes", repeat: h, repeatType: g, repeatDelay: _ = 0, ...v } = n, { ease: y = t.ease || "easeOut", duration: x } = n;
				r.mixer ||= n.mixer;
				let S = typeof l == "function" ? l(a, s) : l, w = c.length, T = sh(d) ? d : i?.[d || "keyframes"];
				if (w <= 2 && T) {
					let e = 100;
					if (w === 2 && ev(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						...v
					};
					x !== void 0 && (n.duration = /* @__PURE__ */ C(x));
					let r = it(n, e, T);
					y = r.ease, x = r.duration;
				}
				x ??= o;
				let E = f + S;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let D = u.length - c.length;
				if (D > 0 && gg(u, D), c.length === 1 && c.unshift(null), h && typeof process < "u" && process.env.NODE_ENV !== "production" && p(h < d0, `Sequence segments can't repeat ${h} times — ignoring repeat option. Use a value below ${d0} or apply repeat at the sequence level instead.`), h && h < d0) {
					let e = x > 0 ? _ / x : 0;
					x = i0(x, h, _);
					let t = [...c], n = [...u];
					y = Array.isArray(y) ? [...y] : [y];
					let r = [...y], i = g === "reverse" || g === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), g === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ ee(e) : e)));
					for (let s = 0; s < h; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), y.push(e === 0 ? "linear" : /* @__PURE__ */ le(f, e - 1));
					}
					c0(u, h, e);
				}
				let O = E + x;
				o0(r, c, y, u, E, O), b = Math.max(S + x, b), m = Math.max(O, m);
			};
			if (ug(_)) {
				let e = p0(_, c);
				x(v, y, m0("default", e));
			} else {
				let e = r0(_, v, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					v = v, y = y;
					let r = p0(e[n], c);
					for (let e in v) x(v[e], g0(y, e), m0(e, r), n, t);
				}
			}
			d = f, f += b, a = Math.max(a, f);
		}
		return a;
	};
	h(e, 0), a && (a.duration = m, a.labels = u);
	let { type: g, ..._ } = t;
	return c.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(l0);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ x(0, m, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(u0)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function p0(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function m0(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function h0(e) {
	return Array.isArray(e) ? e : [e];
}
function g0(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var _0 = (e) => typeof e == "number", ev = (e) => e.every(_0);
function tv(e, t, n, r, i) {
	let a = [];
	if (ug(e) || typeof e == "number" || typeof e == "string" && !n0(t)) a.push(t0(e, n0(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = r0(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && m(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(..._1(r, t, i, void 0, c)) : a.push(...r_(t_(r) ?? e0, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function nv(e, t, n, r) {
	let i = [], a = f0(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = fh(0);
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
	}), t, n, { spring: dn }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...tv(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var rv = 0;
function iv({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
var av = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function ov(e) {
	e.pause(), e.time = 0, e.stop();
}
var sv = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = o_.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, ah(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new l(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + rv++,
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
				name: "_m" + rv++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = iv(this.options, n, r), a = iv(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return df(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (ov(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, ov(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: u, ...d } = this.options, f = {};
		u?.reduceMotion !== void 0 && (f.reduceMotion = u.reduceMotion), u?.skipAnimations !== void 0 && (f.skipAnimations = u.skipAnimations), Object.assign(f, d);
		let p = /* @__PURE__ */ new Map(), m = {}, h = o_.current, g;
		o_.current = this.motionScope;
		try {
			g = nv(this.toSequence(p), {
				defaultTransition: r,
				...f
			}, u, m);
		} finally {
			o_.current = h;
		}
		let _ = m.labels, v = f.duration ?? m.duration, y = m.duration ? v / m.duration : 1;
		if (_.forEach((e, t) => _.set(t, e * y)), this.markers = [], p.forEach((e, t) => {
			e.time = _.get(t), _.delete(t), v = Math.max(v, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = _, this.totalDuration = v, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = fh(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), g.unshift(this.clockAnimation = t0(e, [0, v], {
				...f,
				duration: v,
				ease: "linear"
			}));
		}
		let b = this.group = new l(g), { delay: x = 0, repeat: S = 0, repeatDelay: C = 0 } = this.options, [w, T] = iv(this.options, e, n);
		n > x && (n = iv(this.options, v, Math.min(T, v), w)[1]), this.isDone && n < x + (S + 1) * (v + C) - C && this.newFinished(), this.scrollTimeline ? this.detachScroll = b.attachTimeline(this.scrollTimeline) : (b.speed = this.playbackSpeed, this.isPaused && b.pause(), n && (b.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), av(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? av(n, r) : r === void 0 ? n : Array.isArray(n) ? function(e, t) {
			let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
			return n[r] = {
				...n[r],
				at: t
			}, n;
		}(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : a0(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return iv(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		return this.pause(), this.time = iv(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && u(e.animations, this);
		});
	}
}, cv = /* @__PURE__ */ Object.assign(/* @__PURE__ */ function(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	return function(e, i, a) {
		let o = o_.current?.transition, s = {}, c;
		if (n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r), Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new sv(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new sv([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, tv(e, i, l, t));
		}
		return c;
	};
}(), {
	addEffect: function(e) {
		process.env.NODE_ENV !== "production" && m(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), e_(e), _g.unshift(e);
	},
	removeEffect: e_
}), 
// src/sn/CmnTween.ts
lv = class {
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
		return this.#f = cv(e, this.#t, {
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
}, uv = "trans\n", dv = "tsy nm:", fv = class e {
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
	static setTwProp(e, t) {
		let n = i(t, "repeat", 1);
		return e.delay(i(t, "delay", 0)).easing(this.ease(t.ease)).repeat(n > 0 ? n - 1 : 1e400).yoyo(k(t, "yoyo", !1));
	}
	static #r(e) {
		return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
	}
	static #i = {
		"Back.In": (e) => e === 1 ? 1 : e * e * (2.70158 * e - 1.70158),
		"Back.InOut": (e) => (e *= 2) < 1 ? .5 * (e * e * (3.5949095 * e - 2.5949095)) : .5 * ((e -= 2) * e * (3.5949095 * e + 2.5949095) + 2),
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
	static tween(e, t, n, r, a, o, s, c = !0, l = "", u) {
		let { chain: d } = t;
		if (d === e) throw `chain=${d} に自分自身は指定できません`;
		let f = this.#t.isSkipping ? 0 : i(t, "time", NaN);
		this.#n(e);
		let p = d ? this.#e[d] : void 0;
		if (d && !p?.tw) throw `${d}は存在しない・または終了したトゥイーンです`;
		let m = new lv(n).to(r, f).onUpdate((e) => a(e));
		this.setTwProp(m, t), this.#e[e] = {
			tw: m,
			onEnd: s,
			layer: l,
			...u ? { onKill: u } : {}
		};
		let { path: h } = t, g = m;
		if (h) {
			A.debugLog && console.group(`🍝 [${t[":タグ名"] ?? ""}] path=${h}= start(${String(n.x)},${String(n.y)},${String(n.alpha)})`);
			for (let { groups: e } of h.matchAll(this.#a)) {
				let { x: r, x2: i, y: o, y2: s, o: c, o2: l, json: u } = e, d = {};
				if (u) try {
					d = JSON.parse(u);
				} catch (e) {
					console.error(`🍝 json=${u} ` + String(e));
					continue;
				}
				else {
					let e = r ?? i;
					e && (d.x = e);
					let t = o ?? s;
					t && (d.y = t);
					let n = c ?? l;
					n && (d.alpha = n);
				}
				let p = this.cnvTweenArg(d, n);
				for (let [e, t] of Object.entries(p)) (!(e in n) || Number.isNaN(t)) && (console.error(`🍝 path= の属性 ${e} は使えないか、値が数値ではありません`), delete p[e]);
				A.debugLog && console.info(`🍝 ${u ?? `{x:${String(r)} y:${String(o)} o:${String(c)}}`} => hTo:${JSON.stringify(p)}`);
				let m = new lv(n).to(p, f).onUpdate((e) => a(e));
				this.setTwProp(m, t), g.chain(m), g = m;
			}
			A.debugLog && console.groupEnd();
		}
		return g.onComplete(() => {
			let t = this.#e[e];
			t?.tw && (delete this.#e[e], t.tw = void 0, m.stop(), t.onEnd?.(), o(), $.notifyEndProc(dv + e));
		}), p?.tw ? (delete p.onEnd, p.tw.follow(m)) : c && m.start(), m;
	}
	static #a = /\(\s*(?:(?<x>[-=\d.]+)|(['"])(?<x2>.*?)\2)?(?:\s*,\s*(?:(?<y>[-=\d.]+)|(['"])(?<y2>.*?)\5)?(?:\s*,\s*(?:(?<o>[-=\d.]+)|(['"])(?<o2>.*?)\8))?)?|(?<json>\{[^{}]*})/g;
	static wt(e) {
		if (!this.#e["trans\n"]?.tw) return !1;
		let t = () => this.stopEndTrans();
		return $.beginProc(uv, t, !0, k(e, "canskip", !0) ? t : void 0), !0;
	}
	static stopEndTrans() {
		this.#e[uv]?.tw?.stop().end();
	}
	static stopTsyByLayer(e) {
		for (let [t, n] of Object.entries(this.#e)) n.layer && e.includes(n.layer) && this.#n(t);
	}
	static wait_tsy(e) {
		let t = this.#o(e), n = this.#e[t]?.tw;
		if (!n) return !1;
		let r = () => n.end();
		return $.beginProc(dv + t, r, !0, k(e, "canskip", !0) ? r : void 0, !0), !0;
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
}, 
// src/sn/Reading.ts
Q = class e {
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
	static get localEvts() {
		return this.#n;
	}
	static clear_event(e) {
		let t = k(e, "global", !1), n = t ? this.#r : this.#n;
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
		this.getEvt2Fnc = e ? (e) => this.#n[e] ?? this.#r[e] : (e) => this.#n[e], $.scrItr.noticeWait(), A.debugLog && console.log("🎍 wait event... %o", {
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
	fire(t, n) {
		if (t.startsWith("sn:") && ($.isLoading || $.isHeldFull)) {
			$.fireLater(t, n);
			return;
		}
		if ($.isLoading) return;
		let r = t.toLowerCase();
		switch (e.#s.exec(r)?.[0] ?? "") {
			case "click":
			case "rightclick":
			case "middleclick":
			case "enter":
			case "arrowdown":
			case "btn":
				if ($.evtMng.isSkipping) break;
				if (!e.isFirstFire()) return;
		}
		if (r === "enter") {
			let t = $.fcs.getFocus();
			if (t instanceof a) {
				e.#o = n.repeat;
				try {
					t.emit(re, new PointerEvent(re));
				} finally {
					e.#o = !1;
				}
				return;
			}
		}
		let i = e.getEvt2Fnc(r);
		if (!i) return;
		let o = n.target?.ownerDocument;
		(!e.#i.has(i) || this.isWait && (n.type !== "wheel" && n.type !== "click" || !o || o === document)) && (n.stopImmediatePropagation?.(), (n.repeat || e.#o) && e.#a.has(i) || (r.startsWith("dom=") || r.startsWith("sn:") || !$.layMng.clickTxtLay()) && i(n));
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
	static recodePage(t = !1) {
		if (!$.val.getVal("save:sn.doRecLog") || $.scrItr.isHalted) return;
		let { fn: n, idx: r } = $.scrItr.nowScrIdx(), i = `${String(r - 1)}:` + n;
		if (this.aPage.findIndex((e) => e.key === i) > -1) return;
		A.debugLog && console.log(`📜 %crecodePage === week:${String(t)} lenPage:${String(this.lenPage)} len:${String(this.aPage.length)} POP:${String(this.aPage.at(-1)?.week)}`, "color:#3B0;"), this.aPage.at(-1)?.week && this.aPage.pop();
		let { max_len: a } = $.cfg.oCfg.log, o = $.scrItr.nowMark(), s = e.aLogOf(o.hSave["const.sn.sLog"]), c = s.pop();
		o.hSave = {
			...o.hSave,
			"const.sn.sLog": "[]"
		}, this.aPage.push({
			key: i,
			week: t,
			fn: $.val.getVal("save:const.sn.scriptFn", n),
			index: $.val.getVal("save:const.sn.scriptIdx", 0),
			mark: o,
			nLog: (o.hSave["const.sn.sLogDrop"] ?? 0) + s.length,
			lastLog: c
		}) > a && (this.aPage = this.aPage.slice(-a)), this.lenPage = this.aPage.length, A.debugLog && (console.log(`   %clenPage:${String(this.lenPage)} (base=${o.hPages.base.fore.sBkFn} 0=${o.hPages[0].fore.sBkFn} mes=${String(/color: \w+;/.exec((o.hPages.mes?.fore).txs.cssText))})%c mark:%o`, "color:#3B0;", "", o), console.table(this.aPage)), $.val.setVal_Nochk("sys", "const.sn.aPageLog", JSON.stringify(this.aPage));
	}
	static aLogOf(e) {
		return JSON.parse(e ?? "[]");
	}
	static playbackPage(e, t) {
		this.aPage = JSON.parse(e), this.lenPage = this.aPage.length, this.posPage >= this.lenPage && (this.posPage = this.lenPage - 1), this.styPaging = t;
	}
	beginProc() {
		new mv();
	}
	endProc() {
		new pv();
	}
	l(t) {
		if (!$.tagL_enabled) return !1;
		if (e.recodePage(!0), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecLineWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if ("ps".includes(String($.val.getVal("sys:sn.skip.mode")))) return t.time = 50, this.wait(t);
		}
		return k(t, "visible", !0) && ($.layMng.breakLine(t), $.goTxt()), new hv(t), !0;
	}
	p(t) {
		if (e.recodePage(), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecPageWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if (String($.val.getVal("sys:sn.skip.mode")) === "s") return t.time = 50, this.wait(t);
		}
		return k(t, "visible", !0) && ($.layMng.breakPage(t), $.goTxt()), new hv(t), !0;
	}
	s(t) {
		return e.recodePage(), $.cancelAutoSkip(), new hv(t), !0;
	}
	wait(t) {
		let n = i(t, "time", NaN);
		if ($.skip_enabled) return !$.skip_all && !$.scrItr.isNextKidoku && $.cancelAutoSkip(), !1;
		let r = new lv({ v: 0 }), a = "wait", o = () => {
			r.stop(), $.notifyEndProc(a);
		};
		r.to({ v: 1 }, n).onComplete(o).start(), e.#e.add(r);
		let s = k(t, "canskip", !0);
		return $.beginProc(a, o, !0, s ? o : void 0), !0;
	}
	page(t) {
		if (!("clear" in t || "to" in t || "style" in t)) throw "clear,style,to いずれかは必須です";
		let { key: n, style: r } = t;
		return n && (e.aKeysAtPaging = n.split(",")), r ? (e.styPaging = r, $.val.setVal_Nochk("save", "const.sn.styPaging", r)) : k(t, "clear", !1) && (e.aPage = [], e.lenPage = 0, e.posPage = 0, $.val.setVal_Nochk("sys", "const.sn.aPageLog", "[]"), $.val.setVal_Nochk("save", "const.sn.styPaging", e.INI_STYPAGE)), !1;
	}
	static killWaitTw() {
		for (let e of this.#e) e.kill();
		this.#e.clear();
	}
	static destroy() {
		this.killWaitTw(), this.#n = {}, this.#r = {}, this.aPage = [], this.lenPage = 0, this.posPage = 0;
	}
}, pv = class extends Q {
	constructor() {
		super(), A.debugLog && console.log("📖 => %cReadingState_go", "color:#3B0;"), $.main.resume();
	}
	fire(e, t) {
		$.isLoading && e.startsWith("sn:") && $.fireLater(e, t);
	}
}, mv = class extends Q {
	constructor() {
		super(), A.debugLog && console.log("📖 => %cReadingState_proc", "color:#3B0;");
	}
}, hv = class extends Q {
	constructor(e) {
		super(), A.debugLog && console.log("📖 => %cReadingState_wait", "color:#3B0;");
		let t, n = k(e, "global", !0);
		switch (e[":タグ名"]) {
			case "wait": return;
			case "s":
				Q.waitRsvEvent(n, void 0, !0);
				return;
			case "p":
				t = () => {
					k(e, "er", !1) && $.hTag.er(e), new pv();
				};
				break;
			default: t = () => new pv();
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
		return gv.go(e);
	}
}, gv = class e extends Q {
	constructor() {
		super(), A.debugLog && console.log("📖 => %cReadingState_page", "color:#3B0;");
		let t = Q.aLogOf($.val.getVal("save:const.sn.sLog")), n = Number($.val.getVal("save:const.sn.sLogDrop") ?? 0), r = n - e.#n, i = (e) => e.map((e) => e.text ?? "").join("").replace(/<rt>.*?<\/rt>|<[^>]+>|\n/g, "");
		(!$.val.getVal("tmp:const.sn.isPaging") || r < 0 || r > 0 && !i(t) || !i(e.#t.slice(r)).startsWith(i(t))) && (e.#t = t, e.#n = n), $.val.setVal_Nochk("tmp", "const.sn.isPaging", !0);
	}
	static go(t) {
		return new e().page(t);
	}
	#e = !0;
	get skip_enabled() {
		return this.#e;
	}
	static #t = [];
	static #n = 0;
	#r({ nLog: t = 0, lastLog: n }) {
		let r = e.#t.slice(0, Math.max(0, t - e.#n));
		return n?.text && t >= e.#n && r.push(n), JSON.stringify(r);
	}
	isWait = !1;
	beginProc() {
		$.main.stop();
	}
	endProc() {
		$.main.resume();
	}
	l(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#i(), new pv().l(e)) : (k(e, "visible", !0) && $.layMng.breakLine(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.aPage[Q.posPage]?.week ? (Q.waitRsvEvent4Paging(), !0) : !1) : super.l(e);
	}
	p(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#i(), new pv().p(e)) : (k(e, "visible", !0) && $.layMng.breakPage(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.waitRsvEvent4Paging(), !0) : super.p(e);
	}
	s(e) {
		return new hv(e), !0;
	}
	wait() {
		return !1;
	}
	page(t) {
		let { to: n, style: r, clear: i } = t;
		if (r || i) return !1;
		switch (A.debugLog && console.log(`📜 %cpage() pos:${String(Q.posPage)}%c len:${String(Q.lenPage)} to:${String(n)}`, "color:#3B0;", ""), n) {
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
				Q.lenPage = Q.posPage + 1, Q.aPage = Q.aPage.slice(0, Q.lenPage), this.#i();
				break;
			default: throw `属性to「${String(n)}」は異常です`;
		}
		Q.posPage === Q.lenPage - 1 && this.#i();
		let a = Q.aPage[Q.posPage];
		if (!a) throw `posPage異常:${String(Q.posPage)}`;
		let { fn: o, index: s, mark: c } = a;
		if (A.debugLog) {
			let e = $.scrItr.nowMark(), { week: t } = Q.aPage[Q.posPage] ?? { week: !1 };
			console.log(`   -- fn:${o} i:${String(s)} pos:${String(Q.posPage)} (base=%c${(e.hPages.base?.fore).sBkFn}%c 0=%c${(e.hPages[0]?.fore).sBkFn}%c mes=%c${String(/color: \w+;/.exec((e.hPages.mes?.fore).txs.cssText))}%c) week:${String(t)} A:${String(Q.posPage === Q.lenPage - 1)}
   styPaging=%c${Q.styPaging}%c
   mark:%o`, "background-color:#3B0; color:#000;", "", "background-color:#B4F; color:#000;", "", "color:#B68;", "", Q.styPaging, "", c);
		}
		return $.scrItr.loadFromMark({
			fn: o,
			index: s
		}, {
			...c,
			hSave: {
				...c.hSave,
				"const.sn.sLog": this.#r(a),
				"const.sn.sLogDrop": e.#n
			}
		});
	}
	#i() {
		$.val.setVal_Nochk("tmp", "const.sn.isPaging", !1), this.#e = !1;
	}
}, $ = class {
	static beginProc(e, t, n = !0, r, i = !1) {
		if (A.debugLog && console.log(`📖.beginProc id:%c${e}%c onNotify:${String(t)} endProc:${String(n)} onClickSkip:${String(r)}`, "color:#3B0;", ""), this.#e(), this.#a = e, this.#o = !t, this.#r = !!t && !r && !i, t) {
			let { promise: e, resolve: r } = Promise.withResolvers();
			e.then((e) => {
				A.debugLog && console.log(`📖.callBack id:%c${e}%c`, "color:#3B0;", ""), t(), n ? this.endProc(e) : this.#e();
			}), this.#n = r;
		}
		if (r) {
			let t = () => {
				this.cancelAutoSkip(), Q.isFirstFire(), r(), n && this.endProc(e);
			};
			this.#t.add(this.main.cvs, re, (e) => {
				e.stopPropagation(), t();
			}), this.#t.add(document, te, (e) => {
				e.isComposing || (e.stopPropagation(), t());
			}), this.procWheel4wle(this.#t, t);
		}
		Q.rs.beginProc();
	}
	static #e() {
		this.#a = "", this.#o = !1, this.#r = !1, this.#i = void 0, this.#n = () => {}, this.#t.clear();
	}
	static #t = new o();
	static #n = () => {};
	static notifyEndProc(e) {
		A.debugLog && console.log(`📖.notifyEndProc id:%c${e}%c=${String(this.#a === e)}`, "color:#3B0;", ""), this.#a === e && this.#n(e);
	}
	static endProc(e) {
		if (A.debugLog && console.log(`📖.endProc id:%c${e}%c=${String(this.#a === e)}`, "color:#3B0;", ""), this.#a !== e) return;
		let t = this.#i;
		t ? (this.#e(), t()) : (Q.rs.endProc(), this.#e());
	}
	static #r = !1;
	static #i;
	static get isHolding() {
		return this.#r;
	}
	static get isHeldFull() {
		return this.#i !== void 0;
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
		n && this.cancelAutoSkip();
		try {
			Q.rs.fire(e, t);
		} catch (e) {
			throw Q.resetFired(), e;
		}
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
		}), t.l = (e) => Q.rs.l(e), t.p = (e) => Q.rs.p(e), t.s = (e) => Q.rs.s(e), t.wait = (e) => Q.rs.wait(e), t.waitclick = (e) => Q.rs.s(e), t.page = (e) => Q.rs.page(e), new mv(), t.jump({ fn: "main" });
	}
	static setFcs(e) {
		this.fcs = e;
	}
	static #s = /* @__PURE__ */ new Map();
	static fireLater(e, t) {
		this.#s.has(e) || this.#s.set(e, setTimeout(() => {
			this.#s.delete(e), this.fire(e, t);
		}, 50));
	}
	static destroy() {
		for (let e of this.#s.values()) clearTimeout(e);
		this.#s.clear(), this.#e(), this.isRestoring = !1, Q.destroy();
	}
	static cancelAutoSkip() {
		this.tagL_enabled || (this.tagL_enabled = !0, this.val.setVal_Nochk("tmp", "sn.tagL.enabled", !0)), this.skip_enabled && (this.skip_enabled = !1, this.val.setVal_Nochk("tmp", "sn.skip.enabled", !1)), this.auto_enabled && (this.auto_enabled = !1, this.val.setVal_Nochk("tmp", "sn.auto.enabled", !1));
	}
};
export { lv as a, uv as i, Q as n, fv as r, $ as t };

//# sourceMappingURL=Reading.js.map