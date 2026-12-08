import { i as e, l as t, r as n, s as r, t as i, u as a } from "./CmnLib.js";
import { h as o, t as s } from "./EventListenerCtn.js";
// src/sn/DebugMng.ts
var c = class e {
	sys;
	static #e;
	static #t;
	static #n;
	static #r;
	constructor(t, n, r) {
		this.sys = t, e.#e = r, e.#t = n, e.#n = n.title, e.myTrace = e.#s, n.log = (e) => this.#a(e), n.trace = (e) => this.#o(e), e.#r = document.createElement("span"), e.#r.hidden = !0, e.#r.textContent = "", e.#r.style.cssText = `	z-index: ${String(2 ** 53 - 1)};
			position: absolute; left: 0; top: 0;
			color: black;
			background-color: rgba(255, 255, 255, 0.7);`, document.body.appendChild(e.#r);
	}
	destroy() {
		e.#n = () => !1, document.body.removeChild(e.#r), e.myTrace = e.trace_beforeNew;
	}
	#i = !0;
	#a(t) {
		let n = "";
		return this.#i && (this.#i = !1, n = `== ${i.plat_desc} ==\n`), this.sys.appendFile(this.sys.path_downloads + "log.txt", `${n}--- ${a("-", "_", "")} [fn:${e.#e.scriptFn} line:${String(e.#e.lineNum)}] prj:${this.sys.arg.cur}\n${t.text || `(text is ${String(t.text)})`}\n`), !1;
	}
	#o(t) {
		return e.myTrace(t.text || `(text is ${String(t.text)})`, "I"), !1;
	}
	static trace_beforeNew = (e, t = "E") => {
		let n = `{${t}} ` + e, r;
		switch (t) {
			case "D":
				r = `color:#${i.isDarkMode ? "49F" : "05A"};`;
				break;
			case "W":
				r = "color:#FF8800;";
				break;
			case "F":
				r = "color:#BB0000;";
				break;
			case "ET": throw n;
			case "E":
				console.error("%c" + n, "color:#FF3300;");
				return;
			default: r = "color:black;", n = " " + n;
		}
		console.info("%c" + n, r);
	};
	static myTrace = e.trace_beforeNew;
	static strPos = () => e.#e.lineNum > 0 ? `(fn:${e.#e.scriptFn} line:${String(e.#e.lineNum)}) ` : "";
	static #s = (t, n = "E") => {
		let r = `{${n}} ` + e.strPos() + t;
		e.#c(r, n);
		let a;
		switch (n) {
			case "D":
				a = `color:#${i.isDarkMode ? "49F" : "05A"};`;
				break;
			case "W":
				a = "color:#F80;";
				break;
			case "F":
				a = "color:#B00;";
				break;
			case "ET":
			case "E":
				if (e.#n({ text: t }), this.#t.dump_lay({}), this.#t.dump_val({}), e.#e.dumpErrForeLine(), this.#t.dump_stack({}), n === "ET") throw r;
				console.error("%c" + r, "color:#F30;");
				return;
			default: a = "", r = " " + r;
		}
		console.info("%c" + r, a);
	};
	static #c = (t, n) => {
		let r;
		switch (n) {
			case "D":
				r = "color:#05A;";
				break;
			case "W":
				r = "color:#F80;";
				break;
			case "F":
				r = "color:#B00;";
				break;
			case "ET":
			case "E":
				r = "color:#F30;";
				break;
			default: r = "";
		}
		let i = t.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
		e.#r.innerHTML += `<span style='${r}'>${i}</span><br/>`, e.#r.hidden = !1;
	};
}, l = class {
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
		return u(this.animations, "duration");
	}
	get iterationDuration() {
		return u(this.animations, "iterationDuration");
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
function u(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var d = class extends l {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// node_modules/motion-utils/dist/es/array.mjs
function f(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function p(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var m = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function h(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var g = () => {}, _ = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (g = (e, t, n) => {
	!e && typeof console < "u" && console.warn(h(t, n));
}, _ = (e, t, n) => {
	if (!e) throw Error(h(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var v = {}, y = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), b = (e) => typeof e == "object" && !!e, x = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function S(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/motion-utils/dist/es/noop.mjs
var C = /* @__NO_SIDE_EFFECTS__ */ (e) => e, w = (...e) => e.reduce((e, t) => (n) => t(e(n))), T = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, ee = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return f(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		p(this.subscriptions, e);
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
}, E = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, D = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, te = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, ne = /* @__PURE__ */ new Set();
function re(e, t, n) {
	e || ne.has(t) || (console.warn(h(t, n)), ne.add(t));
}
// node_modules/motion-utils/dist/es/wrap.mjs
var ie = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, O = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function k(e, t, n, r) {
	return e === t && n === r ? C : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = O(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (O(s + 1e-7, e, n) - i - r);
		}
		return O(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var A = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ae = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), oe = /*@__PURE__*/ k(.33, 1.53, .69, .99), se = /*@__PURE__*/ ae(oe), ce = /*@__PURE__*/ A(se), le = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * se(e) : .5 * (2 - 2 ** (-10 * (e - 1))), ue = (e) => 1 - Math.sin(Math.acos(e)), de = /* @__PURE__ */ ae(ue), fe = /* @__PURE__ */ A(ue), pe = /*@__PURE__*/ k(.42, 0, 1, 1), me = /*@__PURE__*/ k(0, 0, .58, 1), he = /*@__PURE__*/ k(.42, 0, .58, 1), ge = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function _e(e, t) {
	return /* @__PURE__ */ ge(e) ? e[ie(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var ve = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", ye = {
	linear: C,
	easeIn: pe,
	easeInOut: he,
	easeOut: me,
	circIn: ue,
	circInOut: fe,
	circOut: de,
	backIn: se,
	backInOut: ce,
	backOut: oe,
	anticipate: le
}, be = (e) => typeof e == "string", xe = (e) => {
	if (/* @__PURE__ */ ve(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && _(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ k(t, n, r, i);
	}
	return be(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && _(ye[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), ye[e]) : e;
}, j = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, Se;
function Ce() {
	Se = void 0;
}
var M = {
	now: () => (Se === void 0 && M.set(j.isProcessing || v.useManualTiming ? j.timestamp : performance.now()), Se),
	set: (e) => {
		Se = e, queueMicrotask(Ce);
	}
}, we = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function Te(e, t, n) {
	we(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var Ee = (e, t, n) => e.animate(t, n), De = (e, t, n) => new Animation(new KeyframeEffect(e, t, n));
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function Oe(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var ke = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, Ae = 2e4;
function je(e, t = 50, n = Ae, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function Me(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(je(o), Ae);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ D(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var Ne = 100, Pe = 10, Fe = 1, Ie = 800, Le = .3, Re = .3, ze = .01, Be = 2, Ve = .005, He = .5, Ue = .01, We = 10, Ge = .05, Ke = (e) => e < 0 ? 1 / Math.max(1 + e, Ge) : Math.max(1 - e, Ge);
function qe(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return Xe((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function Je(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var Ye = 12;
function Xe(e, t, n) {
	let r = n;
	for (let n = 1; n < Ye; n++) r -= e(r) / t(r);
	return r;
}
var Ze = .001;
function Qe({ duration: e = Ie, bounce: t = Le }) {
	let n, r;
	process.env.NODE_ENV !== "production" && g(e <= /* @__PURE__ */ E(We), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = Ke(t);
	e = m(Ue, We, /* @__PURE__ */ D(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = Je(t, i), o = Math.exp(-r);
		return Ze - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = Je(t * t, i);
		return (-n(t) + Ze > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = Xe(n, r, a), s = o * qe(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ E(e)
	};
}
var $e = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function et(e, t) {
	if ($e(e, t)) return e;
	process.env.NODE_ENV !== "production" && g(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function tt(e) {
	let t = et(e.stiffness), n = et(e.damping, !0), r = et(e.mass), i = {
		...e,
		stiffness: t ?? Ne,
		damping: n ?? Pe,
		mass: r ?? Fe,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = Ke(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * qe(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, Qe(i)), i.isResolvedFromDuration = !0;
		$e(i.stiffness) && $e(i.damping, !0) || (i.stiffness = Ne, i.damping = Pe);
	}
	return i;
}
function nt(e = Re, t = Le) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = tt(n), f = (e) => u ? 0 : -/* @__PURE__ */ D(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ D(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? ze : Be), g.restDelta = n.restDelta || (e ? Ve : He);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = Je(m, p), t = {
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
		velocity: (e) => /* @__PURE__ */ E(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ E(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(je(S), Ae), t = ke((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var rt = /* @__PURE__ */ Object.assign(nt, { applyToOptions: (e) => {
	let t = Me(e, 100, nt);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ E(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function it({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = rt({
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
var at = [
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
function ot(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s;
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
var st = 40;
function ct(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of at) {
		let t = o[e] = ot(a);
		s[e] = (e, n = !1, i = !1) => (r || _(), t.schedule(e, n, i));
	}
	let { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: h } = o, g = () => {
		let a = v.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, st), 1)), n.timestamp = o, n.isProcessing = !0, c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), h.process(n), n.isProcessing = !1, r && t && (i = !1, e(g));
	}, _ = () => {
		r = !0, i = !0, n.isProcessing || e(g);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t = 0; t < at.length; t++) o[at[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var lt = /* @__PURE__ */ ct(typeof requestAnimationFrame < "u" ? requestAnimationFrame : C, !0, j), N = lt.schedule, ut = lt.cancel, dt = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => N.update(t, e),
		stop: () => ut(t),
		now: () => j.isProcessing ? j.timestamp : M.now()
	};
}, ft = (e) => Math.round(e * 1e5) / 1e5, pt = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), mt = (e) => pt(e) ? ht.test(e.split("/*")[0].trim()) : !1, ht = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function gt(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var _t = (e) => typeof e == "number", vt = {
	test: _t,
	parse: parseFloat,
	transform: (e) => e
}, yt = {
	test: _t,
	parse: parseFloat,
	transform: (e) => m(0, 1, e)
}, bt = {
	test: _t,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, xt = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, St = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, Ct = (e, t) => (n) => !!(typeof n == "string" && St.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), wt = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(xt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, Tt = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(m(0, 255, e))
}, Et = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + Tt.transform(e) + ", " + Tt.transform(t) + ", " + Tt.transform(n) + ", " + ft(yt.transform(r)) + ")", P = {
	test: /*@__PURE__*/ Ct("rgb", "red"),
	parse: /*@__PURE__*/ wt("red", "green", "blue"),
	transform: Et
}, Dt = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function Ot(e) {
	let t = e.length > 5 ? 2 : 1, n = Dt(e, 3, t);
	return {
		red: parseInt(Dt(e, 0, t), 16),
		green: parseInt(Dt(e, 1, t), 16),
		blue: parseInt(Dt(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var kt = {
	test: /*@__PURE__*/ Ct("#"),
	parse: Ot,
	transform: Et
}, At = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), F = /*@__PURE__*/ At("deg"), jt = /*@__PURE__*/ At("%"), I = /*@__PURE__*/ At("px"), Mt = /*@__PURE__*/ At("vh"), Nt = /*@__PURE__*/ At("vw"), Pt = {
	...jt,
	parse: (e) => jt.parse(e) / 100,
	transform: (e) => jt.transform(e * 100)
}, Ft = {
	test: /*@__PURE__*/ Ct("hsl", "hue"),
	parse: /*@__PURE__*/ wt("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + jt.transform(ft(t)) + ", " + jt.transform(ft(n)) + ", " + ft(yt.transform(r)) + ")"
}, L = {
	test: (e) => P.test(e) || kt.test(e) || Ft.test(e),
	parse: (e) => P.test(e) ? P.parse(e) : Ft.test(e) ? Ft.parse(e) : kt.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? P.transform(e) : Ft.transform(e),
	getAnimatableNone: (e) => {
		let t = L.parse(e);
		return t.alpha = 0, L.transform(t);
	}
}, It = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, Lt = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function Rt(e) {
	return isNaN(e) && typeof e == "string" && Gt(e);
}
var zt = "number", Bt = "color", Vt = "var", Ht = "var(", Ut = "${}", Wt = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function Gt(e) {
	let t = e.toString();
	return It.test(t) || Lt.test(t);
}
function Kt(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(Wt, (e) => (L.test(e) ? (r.color.push(a), i.push(Bt), n.push(L.parse(e))) : e.startsWith(Ht) ? (r.var.push(a), i.push(Vt), n.push(e)) : (r.number.push(a), i.push(zt), n.push(parseFloat(e))), ++a, Ut)).split(Ut),
		indexes: r,
		types: i
	};
}
function qt(e) {
	return Kt(e).values;
}
function Jt({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === zt ? ft(r[a]) : e === Bt ? L.transform(r[a]) : r[a];
		}
		return i;
	};
}
function Yt(e) {
	return Jt(Kt(e));
}
var Xt = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : L.test(e) ? L.getAnimatableNone(e) : e;
function Zt(e) {
	let t = Kt(e);
	return Jt(t)(t.values.map((e, n) => Xt(e, t.split[n])));
}
var R = {
	test: Rt,
	parse: qt,
	createTransformer: Yt,
	getAnimatableNone: Zt
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function Qt(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function $t({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = Qt(s, r, e + 1 / 3), a = Qt(s, r, e), o = Qt(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function en(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var tn = (e, t, n) => e + (t - e) * n, nn = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, rn = [
	kt,
	P,
	Ft
], an = (e) => rn.find((t) => t.test(e));
function on(e) {
	let t = an(e);
	if (!t) return process.env.NODE_ENV !== "production" && g(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === Ft && (n = $t(n)), n;
}
var sn = (e, t) => {
	let n = on(e), r = on(t);
	if (!n || !r) return en(e, t);
	let i = { ...n };
	return (e) => (i.red = nn(n.red, r.red, e), i.green = nn(n.green, r.green, e), i.blue = nn(n.blue, r.blue, e), i.alpha = tn(n.alpha, r.alpha, e), P.transform(i));
}, cn = /* @__PURE__ */ new Set(["none", "hidden"]);
function ln(e, t) {
	return cn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function un(e, t) {
	return (n) => tn(e, t, n);
}
function dn(e) {
	return typeof e == "number" ? un : typeof e == "string" ? mt(e) ? en : L.test(e) ? sn : hn : Array.isArray(e) ? fn : typeof e == "object" ? L.test(e) ? sn : pn : en;
}
function fn(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => dn(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function pn(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = dn(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function mn(e, t) {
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
var hn = (e, t) => {
	let n = Kt(e), r = Kt(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? cn.has(e) && !r.values.length || cn.has(t) && !n.values.length ? ln(e, t) : w(fn(mn(n, r), r.values), Jt(r)) : (process.env.NODE_ENV !== "production" && g(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), en(e, t));
}, gn = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function _n(e, t) {
	let n = gn.exec(e);
	if (!n) return;
	let r = gn.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => ft(tn(a, o, e)) + i;
}
function vn(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return tn(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = _n(e, t);
		if (n) return n;
	}
	return dn(e)(e, t);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function yn(e, t, n) {
	let r = [], i = v.mix || vn, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = w(Array.isArray(t) ? t[o] || C : t, a)), r.push(a);
	}
	return r;
}
function bn(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && _(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = yn(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ T(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(m(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function xn(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function Sn(e, t) {
	return e.map((e) => e * t);
}
// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function Cn(e, t) {
	return e.map(() => t || he).splice(0, e.length - 1);
}
function z({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
	let a = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ ge(r) ? r.map(xe) : xe(r) || he, s = {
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
	let l = n && n.length === t.length ? n : xn(t);
	if (c >= 0) {
		let n = l[c] * e, r = l[c + 1] * e, i = t[c], a = t[c + 1], u = Array.isArray(o) ? o[c] : o, d = (v.mix || vn)(i, a), f = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < n ? d(0) : c < f && (t >= r || !e) ? typeof a == "number" ? a : d(1) : d(u(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), s.done = t >= e, s)
		};
	}
	let u = bn(Sn(l, e), t, {
		ease: Array.isArray(o) ? o : Cn(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = u(t), s.done = t >= e, s)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var wn = {
	decay: it,
	inertia: it,
	tween: z,
	keyframes: z,
	spring: rt
};
function Tn(e) {
	typeof e.type == "string" && (e.type = wn[e.type]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function En(e) {
	let { options: t } = e;
	Tn(t);
	let { type: n, repeat: r = 0, repeatDelay: i = 0, repeatType: a, velocity: o = 0 } = t, { keyframes: s } = t, c = n || z;
	if (process.env.NODE_ENV !== "production" && c !== z && _(s.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${s}`, "spring-two-frames"), e.mixKeyframes = void 0, c !== z && typeof s[0] != "number") {
		let n = t.mixer?.(s[0], s[1]) || vn(s[0], s[1]);
		e.mixKeyframes = (e) => n(e / 100), s = [0, 100];
	}
	let l = c(s === t.keyframes ? t : {
		...t,
		keyframes: s
	});
	a === "mirror" && (e.mirroredGenerator = c({
		...t,
		keyframes: [...s].reverse(),
		velocity: -o
	})), l.calculatedDuration === null && (l.calculatedDuration = je(l));
	let { calculatedDuration: u } = l;
	e.calculatedDuration = u, e.resolvedDuration = u + i, e.totalDuration = e.resolvedDuration * (r + 1) - i, e.generator = l;
}
function Dn(e, t, n) {
	let { generator: r, totalDuration: i, mixKeyframes: a, mirroredGenerator: o, resolvedDuration: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d } = e.options;
	if (n) {
		let t = e.delayState ||= {
			done: !1,
			value: void 0
		};
		return t.value = c[0], t;
	}
	let f = t, p = r;
	if (l) {
		let e = Math.min(t, i) / s, n = Math.floor(e), r = e % 1;
		!r && e >= 1 && (r = 1), r === 1 && n--, n = Math.min(n, l + 1), n % 2 && (u === "reverse" ? (r = 1 - r, d && (r -= d / s)) : u === "mirror" && (p = o)), f = m(0, 1, r) * s;
	}
	let h = p.next(f);
	return a && (h.value = a(h.value)), h;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var On = 40, kn = (e, t) => t - e > On && !v.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function An(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: M.now(),
		frameTimestamp: j.timestamp,
		frameIsProcessing: j.isProcessing
	};
}
var jn = () => !!globalThis.__MOTION_INSPECT__;
function Mn(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...An("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var Nn = class {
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
}, Pn = (e, t) => t && typeof e == "number" ? t.transform(e) : e, Fn = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, In = {
	rotate: F,
	pathRotation: F,
	rotateX: F,
	rotateY: F,
	rotateZ: F,
	scale: bt,
	scaleX: bt,
	scaleY: bt,
	scaleZ: bt,
	skew: F,
	skewX: F,
	skewY: F,
	distance: I,
	translateX: I,
	translateY: I,
	translateZ: I,
	x: I,
	y: I,
	z: I,
	perspective: I,
	transformPerspective: I,
	opacity: yt,
	originX: Pt,
	originY: Pt,
	originZ: I
}, Ln = /* @__PURE__ */ Object.assign({
	borderWidth: I,
	borderTopWidth: I,
	borderRightWidth: I,
	borderBottomWidth: I,
	borderLeftWidth: I,
	borderRadius: I,
	borderTopLeftRadius: I,
	borderTopRightRadius: I,
	borderBottomRightRadius: I,
	borderBottomLeftRadius: I,
	width: I,
	maxWidth: I,
	height: I,
	maxHeight: I,
	top: I,
	right: I,
	bottom: I,
	left: I,
	inset: I,
	insetBlock: I,
	insetBlockStart: I,
	insetBlockEnd: I,
	insetInline: I,
	insetInlineStart: I,
	insetInlineEnd: I,
	padding: I,
	paddingTop: I,
	paddingRight: I,
	paddingBottom: I,
	paddingLeft: I,
	paddingBlock: I,
	paddingBlockStart: I,
	paddingBlockEnd: I,
	paddingInline: I,
	paddingInlineStart: I,
	paddingInlineEnd: I,
	margin: I,
	marginTop: I,
	marginRight: I,
	marginBottom: I,
	marginLeft: I,
	marginBlock: I,
	marginBlockStart: I,
	marginBlockEnd: I,
	marginInline: I,
	marginInlineStart: I,
	marginInlineEnd: I,
	fontSize: I,
	backgroundPositionX: I,
	backgroundPositionY: I
}, In, {
	zIndex: Fn,
	fillOpacity: yt,
	strokeOpacity: yt,
	numOctaves: Fn
}), B = [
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
], V = /* @__PURE__ */ new Set([...B, "pathRotation"]), Rn = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, zn = {}, Bn = (e, t, n = Pn(t, In[e])) => (zn[e] || (zn[e] = (Rn[e] || e) + "(")) + n + ")", Vn = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function Hn(e, t, n, r = B) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = Pn(s, Ln[o]));
		Vn(o, s) || (i += (i && " ") + Bn(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + Bn("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var Un = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, Wn = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ Un([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ Un([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ Un([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ Un([
		.33,
		1.53,
		.69,
		.99
	])
}, Gn = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), Kn = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, qn = (e) => e.some((e) => typeof e == "string" && Kn.test(e)), Jn = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), Yn = /* @__PURE__ */ new Set([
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
]), Xn = () => !v.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Zn(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !Jn(e);
}
function Qn(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && Gn.has(n));
	if (!s && !(n && Yn.has(n))) return !1;
	let c = t?.owner?.current;
	return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : Xn() && (s || qn(o)) && !r && i !== "mirror" && a !== 0 && Zn(e, n === "transform");
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var $n = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function er(e, t) {
	let n = /* @__PURE__ */ S(e);
	return () => $n[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var tr = /*@__PURE__*/ er(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), nr = /* @__PURE__ */ new WeakMap(), rr = {}, ir = /* @__PURE__ */ new Set(), ar = (e, t) => {
	t ? ir.add(e) : ir.delete(e), ir.size;
}, or = /* @__PURE__ */ new Map(), H = /* @__PURE__ */ new Map(), sr = (e) => e.size >= 6, cr = () => sr(H) || sr(or), lr = /* @__PURE__ */ new Set(), U = 1e3 / 60, ur = U, dr = 0, fr = 0, W = 0, pr = 0, mr = 0, hr = 0, gr = 0, _r, vr = () => pr = performance.now(), yr = 4, br = () => {
	let e = performance.now();
	if (!W || e - pr > 500) return gr = 0;
	hr += Math.max(e - gr - yr - 1, 0), gr = e, setTimeout(br, yr);
}, xr = {
	computer: 2e3,
	touch: 100,
	max: 500
}, Sr, Cr = () => typeof matchMedia < "u" && (Sr ||= matchMedia("(pointer:coarse)")).matches, wr = (e) => Math.max(H.size, or.size) > e, Tr = () => wr(Cr() ? xr.touch : xr.computer), Er = (e) => ur > U * e && dr > (wr(xr.max) && Cr() ? wr(xr.max * 2) ? 1e400 : U : Math.max(U, fr) / 4), Dr = !1, Or = 0, kr = 0, Ar = 30, jr = (e) => e.schedule(!0), Mr = (e) => {
	Dr = e, Or = 12, kr = 0, e ? (lr.forEach(jr), lr.clear()) : ir.forEach(Fr);
}, Nr = () => {
	let { timestamp: e } = j;
	if (W && e - W < 500 && (ur += (Math.min(e - W, 100) - ur) * .1, dr += (Math.max(hr - mr, 0) - dr) * .1, fr += (mr - fr) * .1, U = Math.max(4, Math.min(U, ur))), W = e, hr = 0, mr = (pr = performance.now()) - e, !_r && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		_r = e.port2, e.port1.onmessage = () => {
			mr += performance.now() - pr, requestAnimationFrame(vr);
		};
	}
	gr || (gr = pr, setTimeout(br, yr)), _r?.postMessage(0), Or && --Or || (Dr ? Er(1.1) ? kr = 0 : ++kr >= Ar && (Ar *= 2, Mr(!1)) : Er(1.25) ? Mr(!0) : ir.forEach(Fr));
}, Pr = (e) => !!(rr.mark = Rr) && cr() && !Dr && Tr() && !!lr.add(e), Fr = (e) => e.isScrolling || Pr(e) && e.demote(!0), Ir = (e) => lr.delete(e), Lr = () => {
	or = H, H = /* @__PURE__ */ new Map(), or.forEach((e, t) => e?.animation?.state === "running" && H.set(t, e)), cr() && Tr() ? Nr() : (Mr(!0), Dr = !1, Or = W = dr = fr = 0, ur = U = 1e3 / 60, Ar = 30), or.size ? N.postRender(Lr) : W = 0;
}, Rr = (e, t) => {
	H.has(e) ? t && H.set(e, t) : (H.size || N.postRender(Lr), H.set(e, t));
}, zr = {}, Br = 50, Vr = 16, Hr = 100, Ur = /* @__PURE__ */ new WeakMap(), Wr = (e, t) => {
	let n = Ur.get(e);
	return n?.[0] !== t && Ur.set(e, n = [t, ke(e, t + 1, 1)]), n[1];
}, Gr = (e, t) => {
	if (/* @__PURE__ */ ve(e)) return Un(e);
	let n = typeof e == "string" && Wn[e];
	return n && n[0] !== "c" ? n : Wr(xe(e), t);
}, Kr = (e, t) => e - t, qr = (e) => e.motionValue.owner, Jr = (e) => nr.get(e), Yr = ({ state: e }) => e === "idle" || e === "finished", G = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), Xr = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, K = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, Zr = (e) => {
	let t = "";
	for (let n in e) t += Bn(n, e[n]) + " ";
	return t || "none";
}, Qr = (e, t, n) => !!((e !== "pathRotation" && V.has(e) || n && e !== "transform" && Gn.has(e)) && t?.owner?.current instanceof HTMLElement && Xn() && tr());
function $r(e) {
	let t = qr(e);
	return (K(t, "transform") || "none") === "none" && !K(t, "pathRotation") && !t.projection?.isProjecting() && Zn(e, !0);
}
function ei(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d, type: f, delay: p } = o, h = m(2, Br, Math.ceil(r / 10)), { ease: g, times: _ } = o, v = _ || xn(c), y;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || v.length !== c.length || v[0] || v[v.length - 1] !== 1 || v.some((e, t) => t && e <= v[t - 1])) return;
	if (f === z) g ??= "easeInOut", y = v.slice(1).map((e, t) => Gr(/* @__PURE__ */ ge(g) ? g[t] || "linear" : g, h));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		v = [0, 1], y = [ke((i) => (parseFloat(e.sampleTime(p + i * r, !0)) - t) / n, h + 1, 1)];
	}
	let b = c, x = n + p / s, S = l ? i : a, C = l + 1, w = u === "reverse", T = () => {
		v.unshift(0), b = [b[0], ...b], y.unshift("linear");
	};
	if (t) {
		if (p) {
			let e = a / (p + a);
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
var ti, ni = 100, ri = (e) => {
	ti || queueMicrotask(() => {
		let e = ti;
		ti = void 0, e.forEach((e) => e());
	}), (ti ||= []).push(e);
};
function ii(e) {
	let t = qr(e.options), n = Jr(t.current) || ai(t);
	return n.tracks.add(e), n;
}
function ai(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = {}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c, l = () => O(!0), u = (e) => {
		clearTimeout(c), e === void 0 || (c = setTimeout(l, e));
	}, d, f, p, m = 0, h = 0, g = !1, _ = !1, v = !1, y = !1, b = -1e400, x = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, S = () => {
		let n = {}, r;
		for (let t of B) {
			let i = K(e, t);
			i !== void 0 && (r = n[t] = i);
		}
		o.forEach((n) => {
			let r = K(e, n);
			r !== void 0 && Te(t, n, r);
		}), r !== void 0 && Te(t, "transform", Hn(n, {}));
	}, C = (e = !0) => {
		e && S(), clearTimeout(c), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, A.isScrolling = !1, ar(A, !1));
	}, w = (t) => {
		let s = {};
		r = {}, a = [];
		for (let e of n) {
			let { name: n } = e;
			s[n] = e, V.has(n) || (a.push(n), o.add(n), G(e) && (r[n] = e.sampleAt(t)));
		}
		return i = B.filter((n) => {
			let i = s[n];
			if (i && !G(i)) return !0;
			let a = r[n] = i ? i.sampleAt(t) : K(e, n);
			return a !== void 0 && !Vn(n, a);
		}), s;
	}, T = () => {
		let e = i.length ? { transform: [] } : {};
		for (let t of a) e[t] = [];
		return e;
	}, ee = (e, n) => {
		let r = De(t, e, n);
		return r.oncancel = () => f === r && k(), f || ar(A, !0), f = r;
	}, E = (e, t) => {
		let n = {}, o, s = [], c = i.concat(a), l = {};
		for (let r of c) {
			let i = e[r];
			if (!i || G(i)) continue;
			let a = ei(i, t);
			if (!a) return;
			n[r] = a;
			let { curve: o } = i.options;
			o && !(l[o]?.[1] >= a[1]) && (l[o] = a);
		}
		for (let t in n) {
			let r = n[t], i = l[e[t].options.curve];
			if (i && (r[1] = i[1], r[7] = i[7]), o && (Math.abs(r[0] - o[0]) > 1 || Math.abs(r[1] - o[1]) > 1 || r[2] !== o[2] || r[3] !== o[3] || r[4] !== o[4])) return;
			o ||= r;
			for (let e of r[5]) s.includes(e) || s.push(e);
		}
		if (!o) return null;
		s.sort(Kr);
		let u = [], d = T();
		for (let e = 0; e < s.length; e++) {
			let t = {}, i;
			for (let a of c) {
				let o = n[a], c = r[a];
				if (o) {
					let t = o[5], n = o[6], r = t.indexOf(s[e]), a = r >= 0;
					a || (r = t.findIndex((t) => t > s[e]) - 1), c = n[r];
					let l = c !== n[r + 1];
					if (!a && l) return;
					if (a && l && e < s.length - 1 && t[r + 1] === s[e + 1]) {
						let e = o[7][r];
						if (i && i !== e) return;
						i = e;
					}
				}
				d[a] ? d[a].push(c) : t[a] = c;
			}
			d.transform?.push(Zr(t)), e < s.length - 1 && u.push(i || "linear");
		}
		return [
			o[0],
			o[1],
			o[2],
			o[3],
			o[4],
			s,
			d,
			u
		];
	}, D = (e, t) => {
		let o = 1e400, s = [], c = [];
		for (let e of n) {
			if (e.speed < 0) return;
			G(e) || (c.push(e), o = Math.min(o, Xr(e)));
		}
		if (!(o < 1e400)) return;
		let l = o - t, u = Math.max(Vr, l / Br);
		for (let e = t; e < o; e += u) s.push(e);
		s.push(o);
		for (let e of c) {
			let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
			if (!l || u !== "loop") continue;
			let d = n + c / r, f = i / r;
			for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
		}
		s.sort(Kr);
		let d = (t, n) => {
			let i = e[t];
			return i && !G(i) ? i.sampleAt(n) : r[t];
		}, f = T();
		for (let e of s) {
			let t = {};
			for (let n of i) t[n] = d(n, e);
			f.transform?.push(Zr(t));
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
	}, te = (e) => {
		s.clear();
		for (let t of n) s.set(t, [
			t.at(e),
			t.speed,
			G(t)
		]);
		let t = w(e), r = E(t);
		if (r === void 0 && (r = D(t, e)), C(!1), r === null) return S(), !0;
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
				let c = Math.floor((i - ni) / ni) * ni - e;
				if (c > 0) return n.forEach((e) => e.sync()), u(d = c), !0;
			}
		}
		let y = null, b = !1;
		for (let e in g) {
			let t = g[e];
			t.some((e) => e !== t[0]) ? (y ||= {})[e] = t : b = !0;
		}
		b && S(), y && p.length > 2 && (y.offset = p, _?.some((e) => e !== "linear") && (y.easing = _)), m = i - e, h = a * o + v;
		let x = ee(y, {
			duration: a,
			iterations: o,
			direction: c,
			endDelay: v,
			easing: p.length > 2 ? "linear" : _?.[0] || "linear",
			fill: "both"
		});
		return f !== 1 && (x.playbackRate = f), x.startTime = M.now() + m, o < 1e400 && (x.onfinish = l), !0;
	}, ne = (e) => {
		s.clear();
		let t = E(w(M.now()), !0);
		if (C(!1), !t) return t === null ? S() : k(!0);
		let n = t[6];
		n.offset = t[5], n.easing = t[7];
		let r = ee(n, {
			duration: 1e3,
			fill: "both"
		});
		r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, A.isScrolling = !0, Ir(A);
	}, re = () => !n.size && (v = !0, Ir(A), Jr(t) === A && nr.delete(t), A.isJS || C(), !0), ie = () => {
		let t = M.now();
		if (A.isJS || (A.isFinishing = !0, n.forEach((n) => {
			if (n.state !== "running" || n.scrollTimeline) return;
			let { speed: i } = n;
			(i > 0 ? Xr(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = K(e, n.name), s.has(n) || (g = !0));
		}), A.isFinishing = !1), _ = !1, v || (n.forEach((e) => Yr(e) && n.delete(e)), re())) return;
		let i = !1;
		for (let e of n) {
			let { scrollTimeline: t } = e;
			if (!e.canAccelerate || i !== !1 && t !== i) return k(!0);
			i = t;
		}
		if (!i && Pr(A)) return k(!0);
		A.isJS && (A.isJS = !1, g = !0);
		let a = g, o = y;
		if (g = y = !1, i) return ne(i);
		if (a || !zr.retime?.(n, s, f, d, m, h, u, t, o)) {
			if (o) {
				if (t - b < Hr) return k();
				b = t;
			}
			if (!te(t)) return k(!0);
		} else if (d !== void 0 && !o) return;
		n.forEach((e) => G(e) && e.sync());
	}, O = (e, t) => {
		v || (g ||= e, y ||= !!t, _ || (_ = !0, j.isProcessing ? N.render(ie, !1, !0) : ri(ie)));
	}, k = (e) => {
		if (!(A.isJS || v)) return n.forEach((t) => {
			t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
		}), A.isJS = !0, s.clear(), C(), n.forEach((e) => Yr(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
	}, A = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule: O,
		demote: k,
		scrollTime(e) {
			let t = !A.isJS && p?.effect?.getComputedTiming().progress;
			return typeof t == "number" ? t * e.iterationDuration * 1e3 : void 0;
		},
		release(e) {
			Yr(e) && n.delete(e), re() || O(!0);
		},
		check() {
			if (!A.isJS) {
				for (let t in r) if (K(e, t) !== r[t] && !x(t)) return O(!0, !0);
			}
		}
	};
	return nr.set(t, A), A;
}
// node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs
var oi = class extends Nn {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => ui(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.isTransform && (this.canAccelerate = $r(this.options)), En(this), this.parent.onTrackReady(this), this.isTransform && this.parent.state === "running" && si(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? yi(this.parent, this, pi(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || En(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== it ? Oe(r.keyframes, r, t ? void 0 : r.finalKeyframe) : Dn(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (xi(e, this), this.generator || En(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = hi(this, ...t);
			n.playbackRate = e.playbackSpeed, gi(e, n);
		} catch {}
	}
	sync() {
		let e = M.now(), t = this.sampleAt(e, !0);
		this.value.setWithVelocity(this.parent.holdTime === null ? this.sampleAt(e - 10, !0) : t, t, 10);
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
		this.isDone || (this.update(this.options.type === it ? this.sampleAt(M.now()) : li(this)), ci(this));
	}
};
function si(e) {
	_i(e.parent, M.now());
	let t = e.group = ii(e);
	t.isJS || t.schedule(!1);
}
function ci(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && Ir(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && Si(t);
}
function li(e) {
	let { options: t } = e;
	return Oe(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
function ui(e) {
	e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), Ei(e), ji(e.parent, e));
}
var di = {}, fi = class extends Nn {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new oi(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		Mn(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		Ci(this), this.options.autoplay === !1 ? wi(this) : Ti(this, !1, !0), q(this, (e) => gi(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], Pr(e))) return e.init();
		let r = hi(e, t, n), { duration: i, iterations: a } = n[0];
		e.calculatedDuration = e.resolvedDuration = i, e.totalDuration = i * a, e.isReady = !0, e.resolver = void 0, this.onTrackReady(e), gi(this, r);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		_i(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = bi(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = yi(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			let _ = Dn(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== it && (v = li(t)), t.update(v), b ? ci(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		ki(this, "finished"), Si(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || Ai(this, e);
		this.isStopped = !0, Di(this), this.state !== "idle" && (ki(this), mi(this, "onStop")), Oi(this);
	}
};
function pi(e, t) {
	return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function mi(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
function hi(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = Ee(t, c, {
		...n,
		delay: s
	});
	return J(e.native = l, e), l;
}
function gi(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = _i(e, M.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function _i(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = kn(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function q(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
var vi = (e, t) => e.sampleTime(e.at(t), !1, !0);
function yi(e, { calculatedDuration: t, options: n }, r, i = bi(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function bi(e) {
	return e.unfollow && /* @__PURE__ */ E(e.iterationDuration);
}
function xi(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	if (t.native = void 0, J(n), !t.isDone && e.startTime !== null) {
		let n = M.now(), i = e.playbackSpeed, a = e.state === "running" && i ? 10 : 0, o = vi(t, n);
		r || Ni(t, o), t.value.setWithVelocity(vi(t, n - a * Math.sign(i)), o, a / Math.abs(i || 1));
	}
	r || n.cancel();
}
function Si(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, ki(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function Ci(e) {
	let { driver: t = dt, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), mi(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function wi(e) {
	e.state = "paused", e.updateTime(M.now()), e.holdTime = e.currentTime;
}
function Ti(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.isTransform || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? si(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function Ei(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function Di(e) {
	e.tracks.forEach(Ei);
}
function Oi(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function ki(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function Ai(e, t) {
	if (t.pooled && Ir(t), t.native) xi(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = M.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(vi(t, n)));
	}
}
function ji(e, t) {
	Ai(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && ki(e);
}
function Mi() {
	let e = this.track, t = li(e);
	J(this), e.options.pseudoElement || (e.update(t), Ni(e, t), this.cancel()), ci(e);
}
var Ni = (e, t) => {
	let n = e.value.owner.current;
	n && Te(n, e.name, t);
};
function J(e, t) {
	let n = e.track;
	n?.pooled && ar(n, !1), t?.pooled && ar(t, !0), e.track = t, e.onfinish = t ? Mi : null;
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var Pi = /* @__PURE__ */ er(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Y = (e) => e * 180 / Math.PI, Fi = (e) => Li(Y(Math.atan2(e[1], e[0]))), Ii = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: Fi,
	rotateZ: Fi,
	skewX: (e) => Y(Math.atan(e[1])),
	skewY: (e) => Y(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Li = (e) => (e %= 360, e < 0 && (e += 360), e), Ri = Fi, zi = (e) => Math.hypot(e[0], e[1]), Bi = (e) => Math.hypot(e[4], e[5]), Vi = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: zi,
	scaleY: Bi,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (zi(e) + Bi(e)) / 2,
	rotateX: (e) => Li(Y(Math.atan2(e[6], e[5]))),
	rotateY: (e) => Li(Y(Math.atan2(-e[2], e[0]))),
	rotateZ: Ri,
	rotate: Ri,
	skewX: (e) => Y(Math.atan(e[4])),
	skewY: (e) => Y(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Hi(e) {
	return +!!e.includes("scale");
}
function Ui(e, t) {
	if (!e || e === "none") return Hi(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return Hi(t);
	let r = (n[1] ? Vi : Ii)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var Wi = !1, Gi, Ki;
function qi(e) {
	Wi = !0;
	try {
		e();
	} finally {
		Wi = !1, Gi = Ki = void 0;
	}
}
var Ji = (e, t) => (Wi && e === Gi || (Gi = e, Ki = getComputedStyle(e).transform || "none"), Ui(Ki, t)), Yi = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function Xi(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(xt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!Yi.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var Zi = /\b([a-z-]*)\(.*?\)/gu, Qi = /* @__PURE__ */ Object.assign({}, R, { getAnimatableNone: (e) => {
	let t = e.match(Zi);
	return t ? t.map(Xi).join(" ") : e;
} }), $i = /* @__PURE__ */ Object.assign({}, R, { getAnimatableNone: (e) => {
	let t = R.parse(e);
	return R.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), ea, ta, na;
function ra(e, t) {
	return e === ea && t === ta || (na = (e === "filter" || e === "WebkitFilter" ? Qi : e === "mask" || e === "WebkitMask" ? $i : R).getAnimatableNone(t), ea = e, ta = t), na;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function ia(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
var aa = (e) => e === vt || e === I, oa = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), sa = /* @__PURE__ */ B.filter((e) => !oa.has(e));
function ca(e) {
	let t = [];
	return sa.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = Hi(n);
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var la = /* @__PURE__ */ new Set(["bottom", "right"]);
function ua(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var da = ({ transform: e }) => Ui(e, "x"), fa = ({ transform: e }) => Ui(e, "y"), pa = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => ua(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => ua(e, i, "y", t, n, r),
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
	x: da,
	y: fa,
	translateX: da,
	translateY: fa
}, X = /* @__PURE__ */ new Set(), ma = !1, ha = !1, ga = !1;
function _a() {
	if (ha) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		X.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), la.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = ca(e);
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
	ha = !1, ma = !1, X.forEach((e) => e.complete(ga)), X.clear();
}
function va() {
	qi(() => X.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (ha = !0);
	}));
}
function ya() {
	ga = !0, va(), _a(), ga = !1;
}
function ba(e, t, n) {
	if (typeof e == "string") {
		if (y(e) || x(e)) return parseFloat(e);
		if (!R.test(e) && R.test(n)) return ra(t, n);
	}
	return e ?? void 0;
}
function xa(e, t, n, r) {
	e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
}
var Sa = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (X.add(this), ma || (ma = !0, N.read(va), N.resolveKeyframes(_a))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = ba(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? xa(r, i, n, t) : r.set(i);
			}
		}
		ia(e);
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
function Ca(e, t) {
	e.numPending && ya();
	let n = t.timeline && Pi(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && En(i))), a && n && (J(a), a.timeline = t.timeline, i.isScrolling = !0, t.onAttach?.(a)), i.isTransform && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var wa = () => {
	di.attach = Ca;
}, Ta = (e, t, n, r, i, a, o, s, c) => {
	let l, u = 0, d;
	for (let r of e) {
		d = r;
		let e = t.get(r);
		if (!e) return !1;
		let [i, a, o] = e, c = r.at(s), f = G(r);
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
function Ea(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function Da(e, t, n) {
	Ea(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), q(e, (n, r) => {
		J(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && Ti(e, !0);
}
var Oa = {
	get duration() {
		return this.numPending && ya(), /* @__PURE__ */ D(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && ya();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ D(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && Ea(this), this.isCancelled = !1, Ci(this), q(this, (e, t) => {
			J(e, t), e.play();
		}), Ti(this, !1, !0));
	},
	pause() {
		wi(this), q(this, (e) => gi(this, e)), Ti(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), q(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), ki(this), mi(this, "onCancel"), Di(this), this.isCancelling = !1, q(this, (e) => {
			J(e), e.cancel();
		}, !0), Oi(this);
	},
	get time() {
		return this.isOffloaded && this.tick(M.now()), /* @__PURE__ */ D(this.currentTime);
	},
	set time(e) {
		Da(this, /* @__PURE__ */ E(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(M.now()), this.playbackSpeed = e, t && Da(this, this.currentTime), q(this, (t) => t.playbackRate = e), Ti(this);
	},
	attachTimeline(e) {
		return di.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, ka = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || ya(), /* @__PURE__ */ D(this.calculatedDuration);
	},
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ D(this.options.delay || 0);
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
}, Aa = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, ja, Ma = () => {
	ja || (ja = !0, Aa(fi.prototype, Oa), Aa(oi.prototype, ka), zr.retime = Ta);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function Na(e, t) {
	if (e) return typeof e == "function" ? tr() ? ke(e, t) : "ease-out" : /* @__PURE__ */ ve(e) ? Un(e) : Array.isArray(e) ? e.map((e) => Na(e, t) || Wn.easeOut) : Wn[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function Pa(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/index.mjs
var Fa = 30, Ia = (e) => !isNaN(parseFloat(e)), La = { current: void 0 }, Ra = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = M.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Ia(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && re(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new ee())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new ee());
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
		if (this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Ia(e)), e !== n && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
	}
	get() {
		La.current?.push(this);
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
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Fa) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, Fa), { current: n, prevFrameValue: r } = this;
		return /* @__PURE__ */ te(typeof n == "number" && typeof r == "number" ? n - r : parseFloat(n) - parseFloat(r), t);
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
function za(e, t) {
	return new Ra(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var Ba = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (R.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function Va(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Ha(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = Ba(i, t), s = Ba(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && g(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : Va(e) || (n === "spring" || Pa(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var Ua = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, Wa = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), Ga = {
	type: "keyframes",
	duration: .8
}, Ka = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, qa = (e, { keyframes: t }) => t.length > 2 ? Ga : V.has(e) ? e.startsWith("scale") ? Wa(t[1]) : Ua : Ka;
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function Ja(e, t) {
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
function Ya(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : Ja(n, e);
}
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
var Xa = /* @__PURE__ */ new Set([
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
function Za(e) {
	for (let t in e) if (!Xa.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function Qa(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs
function $a(e) {
	e.autoplay ??= !0, e.delay ??= 0, e.type ??= "keyframes", e.repeat ??= 0, e.repeatDelay ??= 0, e.repeatType ??= "loop";
}
// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
function eo(e, t) {
	if (e === t) return !0;
	let n = 0;
	for (let r in e) {
		if (r !== "delay" && r !== "times" && !to(e[r], t[r])) return !1;
		n++;
	}
	for (let e in t) n--;
	return n === 0;
}
var to = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function no(e, t, n, r) {
	let i = {
		ease: "easeOut",
		...t,
		name: e,
		element: r,
		hasOnUpdate: !!t.onUpdate
	};
	i.onUpdate = i.onComplete = i.velocity = void 0, Za(t) || Object.assign(i, qa(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ E(i.duration), i.repeatDelay &&= /* @__PURE__ */ E(i.repeatDelay);
	let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(v.instantAnimations || v.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
	return (a || o) && Qa(i), i.allowFlatten = !t.type && !t.ease, $a(i), {
		transition: t,
		base: i,
		isInstant: a,
		isSkipped: o,
		isLong: n.length > 2,
		target: n[1]
	};
}
function ro(e) {
	if (!("ease" in e)) {
		let { ease: t } = e.base;
		e.ease = /* @__PURE__ */ ge(t) ? t : xe(t);
	}
	return e.ease;
}
function io(e, t, n, r, i) {
	let a = e.plans ||= {}, o = a[t];
	return o && eo(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = no(t, n, r, i)), o;
}
function ao(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (Pa(n)) tr() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== z) return !1;
	let s = Na(t === "anticipate" || t === "backInOut" || t === "circInOut" ? xe(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function oo(e, t) {
	let n = [...e];
	if (n[0] === null) {
		let e = t.get();
		n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
	}
	return ia(n), n;
}
function so(e, t) {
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
		let n = Me(e, r, rt);
		t[a] = {
			ease: n.ease,
			duration: /* @__PURE__ */ E(n.duration),
			type: z,
			curve: i
		};
	}
	Object.assign(e, t[a]);
}
function co(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = Ha(r, s, c, l);
		if (d || ((v.instantAnimations || !u) && e.update(Oe(r, a, o)), r[0] = r[r.length - 1], Qa(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && so(a, i), d && !e.isTransform && Qn(a)) {
			Tn(a);
			let { plan: r } = e, i = a.type === z ? r.waapi ??= ao(a, r.base.ease) : ao(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || Sa);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(oo(a.keyframes, n));
}
var lo = (e, t, n, r, i, a, o, s) => (c) => {
	let l = Ya(i, t) || {}, u = Array.isArray(r) ? r : [null, r], d = io(e, t, l, u, a), { base: f } = d, p = d.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ E(l.delay || i.delay || 0));
	if (f.from !== void 0 && (u[0] = f.from), (d.isSkipped || d.isInstant && !p) && !s && n.get() !== void 0) {
		let e = Oe(u, l);
		if (e !== void 0) {
			N.update(() => {
				n.set(e), l.onUpdate?.(e), c(), l.onComplete?.();
			});
			return;
		}
	}
	let m = "velocity" in l ? l.velocity : n.getVelocity(), h = Qr(t, n, o);
	process.env.NODE_ENV !== "production" && jn() && Ma();
	let g = e.animation ||= new fi(f.driver), _ = g.options;
	f.autoplay === !1 && (_.autoplay = !1), _.startTime ??= f.startTime, (s || f.isSync) && (a = void 0);
	let v = {
		...f,
		element: a,
		ease: h ? f.ease : ro(d),
		keyframes: u,
		times: l.times,
		delay: p,
		velocity: m,
		motionValue: n
	}, { type: y } = v, b = h && (y === "spring" || y === rt) && !m && (e.springs ||= {}), x = g.add(v, n, d, c);
	return x.isTransform = h, co(x, g, n, a, b), x;
}, uo = (e, t, n, r = {}, i, a) => (o) => {
	let s = {}, c = lo(s, e, t, n, r, i, !1, a)(o);
	return s.animation?.start(), c;
}, fo = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function po(e) {
	let t = fo.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var mo = 4;
function ho(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && _(n <= mo, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = po(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return y(e) ? parseFloat(e) : e;
	}
	return mt(i) ? ho(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var go = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...B
]), _o = (e) => !!(e && e.getVelocity), vo = {
	test: (e) => e === "auto",
	parse: (e) => e
}, yo = (e) => (t) => t.test(e), bo = [
	vt,
	I,
	jt,
	F,
	Nt,
	Mt,
	vo
], xo = (e) => bo.find(yo(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function So(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || x(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Co = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function wo(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !Co.has(t) && Gt(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = ra(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var To = class extends Sa {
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
		for (let t = 0; t < e.length; t++) if (gt(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), mt(r))) {
				let i = ho(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !go.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = xo(r), o = xo(i);
		if (gt(r) !== gt(i) && pa[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (aa(a) && aa(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else pa[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || So(e[t])) && n.push(t);
		n.length && wo(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return pa[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
function Eo(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ T(0, t, r);
		e.push(tn(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var Do = [];
function Oo(e) {
	process.env.NODE_ENV !== "production" && _(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), ko(e), Do.unshift(e);
}
function ko(e) {
	p(Do, e);
}
function Ao(e) {
	return Do.find((t) => t.test(e));
}
function jo(e, t, n = {}, r, i) {
	Ma();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= V.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? N.update(() => f.set(s)) : (f.run(lo(c, i, f, s, l && go.has(i) ? { type: !1 } : n, r, u)), f.animation && a.push(f.animation), d && !(V.has(i) || Gn.has(i) || i.startsWith("origin") || i.startsWith("transition")) && Rr(r.current, f));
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
function Mo(e, t, n, r, i) {
	return jo((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = Po(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && _(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}
var No = (e, t, n, r, i, a) => Mo(e.node(t), n, r, i, a);
function Po(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/motion-dom/dist/es/render/store.mjs
var Fo = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function Io(e) {
	return b(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function Lo(e) {
	return b(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var Z = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function Ro(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : Z.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var zo = () => ({
	min: 0,
	max: 0
}), Bo = () => ({
	x: zo(),
	y: zo()
}), Vo = {}, Ho = /* @__PURE__ */ new Map();
function Uo(e) {
	let t = Ho.get(e);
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
		Ho.set(e, t = n);
	}
	return t;
}
var Wo = class {
	constructor(e = N.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = Uo(e);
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
		return !n && t !== void 0 && (n = za(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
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
		return Bo();
	}
	getProps() {
		return Vo;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function Go(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new Wo(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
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
var Ko = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
}, qo = (e, t) => Pn(e.latestValues[t], Ln[t]), Jo = {}, Yo = (e, t, n) => {
	let r = Ko(t, "transform", () => {
		let n = [], r = (e) => t.values?.get(e)?.isAnimating(), i = t.scheduleRender ? void 0 : n, { style: a } = e, o = e.ownerSVGElement !== void 0 && e.tagName !== "svg", s = () => {
			nr.get(e)?.check();
			let { latestValues: c } = t;
			if (c.transform) return;
			let { transformTemplate: l } = t.getProps(), u = Hn(c, l ? {} : Jo, l, i), d = u === "none" && a.transform && a.transform !== "none" && n.some(r);
			a.transform = d ? "translateX(0px)" : u, d && t.schedule?.(s), o && (a.transformOrigin ||= "50% 50%", a.transformBox ||= c.transformBox || t.getProps().style?.transformBox || "fill-box");
		};
		return Object.assign(s, { keys: n });
	}), { keys: i } = r;
	return n && !i.includes(n) && i.splice(0, i.length, ...B.filter((e) => e === n || i.includes(e))), r;
}, Xo = (e, t, n) => V.has(n) ? Yo(e, t, n) : n.startsWith("origin") ? Ko(t, "origin", () => () => {
	e.style.transformOrigin = `${qo(t, "originX") ?? "50%"} ${qo(t, "originY") ?? "50%"} ${qo(t, "originZ") ?? 0}`;
}) : Zo(e, t, n), Zo = (e, t, n) => {
	let r = Gn.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && rr.mark?.(e, r);
		}
		Te(e, n, qo(t, n));
	};
}, Qo = (e, t, n, r) => t.set(n, r, Xo(e, t, n)), $o = (e) => Io(e) || Lo(e), es = (e, t) => {
	if (V.has(t)) return Ji(e, t);
	let n = getComputedStyle(e), r = we(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, ts = /*@__PURE__*/ Go(Qo, { nodes: Fo });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function ns(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var rs = [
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
function is(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var as = (e, { latestValues: t }, n, r = n) => {
	let i = is(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = ns(r));
	let a = Ln[n] || Ln[r];
	return i ? () => {
		e[r] = Pn(t[n], Ln[n]);
	} : () => {
		let i = Pn(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, os = (e) => V.has(e) || e.startsWith("origin") || we(e), ss = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !V.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : Ko(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? as(e, t, n, ds(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (os(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? Xo : as)(e, t, n);
}, cs = (e, t, n, r) => t.set(n, r, ss(e, t, n)), ls = (e, t) => V.has(t) ? Ln[t]?.default || 0 : we(t) || rs.includes(t) ? es(e, t) || e.getAttribute(ns(t)) || 0 : (t = ds(t), e.getAttribute(ns(t)) ?? e.getAttribute(t) ?? void 0), us = /*@__PURE__*/ Go(cs, { nodes: Fo });
function ds(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function fs({ top: e, left: t, right: n, bottom: r }) {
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
function ps(e, t) {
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
// node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs
function ms(e, t) {
	return fs(ps(e.getBoundingClientRect(), t));
}
var hs = (Object.assign(ts, {
	test: $o,
	read: es
}), Object.assign(us, {
	test: Lo,
	read: ls
}), [ts, us]);
function gs() {
	return ms(this.current);
}
function _s(e) {
	let t = hs[+!!Lo(e)], n = Fo.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = To, n.measureViewportBox = gs, n.read ||= t.read), n;
}
function vs(e, t, n, r = _s(e), i) {
	return Z.current?.track(e), jo((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var ys = /*@__PURE__*/ Go((e, t, n, r) => t.set(n, r, (t = r.get()) => {
	e[n] = t;
}), {
	test: (e) => b(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	},
	sync: !0
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function bs(e, t, n) {
	Ma();
	let r = _o(e) ? e : za(e);
	return r.run(uo("", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function xs(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function Ss(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && xs(t) ? Ro(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function Cs(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function ws(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function Ts(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ws(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function Es(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (p(e, i), r--);
	}
}
function Ds(e, t, n, r, i, a) {
	let o = Os.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && Es(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = tn(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ _e(n, s)
		});
	}
	Os.set(e, o);
}
var Os = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function ks(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function As(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var js = "easeInOut", Ms = 20;
function Ns(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : Ts(f, e, d, u);
		for (let n = 0; n < e.length; n++) {
			let h = e[n];
			if (typeof h == "string") {
				u.set(h, f);
				continue;
			}
			if (!Array.isArray(h)) {
				let e = h.at === void 0 ? f : s(h.at);
				"sequence" in h ? (d = f = e, f = m(h.sequence, e), d = e, a = Math.max(a, f)) : u.set(h.name, e);
				continue;
			}
			let [_, v, y = {}] = h;
			y.at !== void 0 && (f = s(y.at));
			let b = 0, x = (e, n, r, a = 0, s = 0) => {
				let c = Is(e), { delay: l = 0, times: u = xn(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: _ = 0, ...v } = n, { ease: y = t.ease || "easeOut", duration: x } = n;
				r.mixer ||= n.mixer;
				let S = typeof l == "function" ? l(a, s) : l, C = c.length, w = Pa(d) ? d : i?.[d || "keyframes"];
				if (C <= 2 && w) {
					let e = 100;
					if (C === 2 && zs(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						...v
					};
					x !== void 0 && (n.duration = /* @__PURE__ */ E(x));
					let r = Me(n, e, w);
					y = r.ease, x = r.duration;
				}
				x ??= o;
				let T = f + S;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let ee = u.length - c.length;
				if (ee > 0 && Eo(u, ee), c.length === 1 && c.unshift(null), m && typeof process < "u" && process.env.NODE_ENV !== "production" && g(m < Ms, `Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${Ms} or apply repeat at the sequence level instead.`), m && m < Ms) {
					let e = x > 0 ? _ / x : 0;
					x = Cs(x, m, _);
					let t = [...c], n = [...u];
					y = Array.isArray(y) ? [...y] : [y];
					let r = [...y], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ ae(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), y.push(e === 0 ? "linear" : /* @__PURE__ */ _e(f, e - 1));
					}
					ks(u, m, e);
				}
				let D = T + x;
				Ds(r, c, y, u, T, D), b = Math.max(S + x, b), p = Math.max(D, p);
			};
			if (_o(_)) {
				let e = Ps(_, c);
				x(v, y, Fs("default", e));
			} else {
				let e = Ss(_, v, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					v = v, y = y;
					let r = Ps(e[n], c);
					for (let e in v) x(v[e], Ls(y, e), Fs(e, r), n, t);
				}
			}
			d = f, f += b, a = Math.max(a, f);
		}
		return a;
	};
	m(e, 0), a && (a.duration = p, a.labels = u);
	let { type: h, ..._ } = t;
	return c.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(As);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ T(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(js)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function Ps(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function Fs(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function Is(e) {
	return Array.isArray(e) ? e : [e];
}
function Ls(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var Rs = (e) => typeof e == "number", zs = (e) => e.every(Rs);
// node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function Bs(e, t) {
	return _o(e) || typeof e == "number" || typeof e == "string" && !xs(t);
}
function Vs(e, t, n, r, i) {
	let a = [];
	if (Bs(e, t)) a.push(bs(e, xs(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = Ss(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && _(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(...vs(r, t, i, void 0, c)) : a.push(...No(Ao(r) ?? ys, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function Hs(e, t, n, r) {
	let i = [], a = Ns(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = za(0);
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
	}), t, n, { spring: rt }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...Vs(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var Us = 0;
function Ws({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function Gs(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var Ks = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function qs(e) {
	e.pause(), e.time = 0, e.stop();
}
var Js = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Z.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, Ma(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new d(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + Us++,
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
				name: "_m" + Us++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = Ws(this.options, n, r), a = Ws(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return wa(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (qs(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, qs(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, f = {};
		l?.reduceMotion !== void 0 && (f.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (f.skipAnimations = l.skipAnimations), Object.assign(f, u);
		let p = /* @__PURE__ */ new Map(), m = {}, h = Z.current;
		Z.current = this.motionScope;
		let g;
		try {
			g = Hs(this.toSequence(p), {
				defaultTransition: r,
				...f
			}, l, m);
		} finally {
			Z.current = h;
		}
		let _ = m.labels, v = f.duration ?? m.duration, y = m.duration ? v / m.duration : 1;
		if (_.forEach((e, t) => _.set(t, e * y)), this.markers = [], p.forEach((e, t) => {
			e.time = _.get(t), _.delete(t), v = Math.max(v, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = _, this.totalDuration = v, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = za(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), g.unshift(this.clockAnimation = bs(e, [0, v], {
				...f,
				duration: v,
				ease: "linear"
			}));
		}
		let b = this.group = new d(g), { delay: x = 0, repeat: S = 0, repeatDelay: C = 0 } = this.options, [w, T] = Ws(this.options, e, n);
		n > x && (n = Ws(this.options, v, Math.min(T, v), w)[1]), this.isDone && n < x + (S + 1) * (v + C) - C && this.newFinished(), this.scrollTimeline ? this.detachScroll = b.attachTimeline(this.scrollTimeline) : (b.speed = this.playbackSpeed, this.isPaused && b.pause(), n && (b.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), Ks(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? Ks(n, r) : r === void 0 ? n : Array.isArray(n) ? Gs(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : ws(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return Ws(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		return this.pause(), this.time = Ws(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && p(e.animations, this);
		});
	}
};
// node_modules/framer-motion/dist/es/animation/animate/index.mjs
function Ys(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function Xs(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = Z.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (Ys(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new Js(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new Js([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, Vs(e, i, l, t));
		}
		return c;
	}
	return i;
}
var Zs = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Xs(), {
	addEffect: Oo,
	removeEffect: ko
}), Qs = class {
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
		return this.#f = Zs(e, this.#t, {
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
}, $s = "trans\n", ec = "tsy nm:", tc = class e {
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
		let h = new Qs(r).to(a, p).onUpdate((e) => o(e));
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
				let h = new Qs(r).to(m, p).onUpdate((e) => o(e));
				this.setTwProp(h, n), _.chain(h), _ = h;
			}
			i.debugLog && console.groupEnd();
		}
		return _.onComplete(() => {
			let t = this.#e[e];
			t?.tw && (delete this.#e[e], t.tw = void 0, h.stop(), t.onEnd?.(), s(), $.notifyEndProc(ec + e));
		}), m?.tw ? (delete m.onEnd, m.tw.follow(h)) : l && h.start(), h;
	}
	static #a = /\(\s*(?:(?<x>[-=\d.]+)|(['"])(?<x2>.*?)\2)?(?:\s*,\s*(?:(?<y>[-=\d.]+)|(['"])(?<y2>.*?)\5)?(?:\s*,\s*(?:(?<o>[-=\d.]+)|(['"])(?<o2>.*?)\8))?)?|(?<json>\{[^{}]*})/g;
	static wt(e) {
		if (!this.#e["trans\n"]?.tw) return !1;
		let t = () => this.stopEndTrans();
		return $.beginProc($s, t, !0, r(e, "canskip", !0) ? t : void 0), !0;
	}
	static stopEndTrans() {
		this.#e[$s]?.tw?.stop().end();
	}
	static stopTsyByLayer(e) {
		for (let [t, n] of Object.entries(this.#e)) n.layer && e.includes(n.layer) && this.#n(t);
	}
	static wait_tsy(e) {
		let t = this.#o(e), n = this.#e[t]?.tw;
		if (!n) return !1;
		let i = () => n.end();
		return $.beginProc(ec + t, i, !0, r(e, "canskip", !0) ? i : void 0, !0), !0;
	}
	static #o(e) {
		let { layer: t = "", id: n, name: r } = e, i = n ? `frm\n${n}` : r ?? t;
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
		let i = t.toLowerCase(), a = e.#s.exec(i)?.[0] ?? "";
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
			let t = $.fcs.getFocus();
			if (t instanceof o) {
				e.#o = r.repeat;
				try {
					t.emit(n, new PointerEvent(n));
				} finally {
					e.#o = !1;
				}
				return;
			}
		}
		let s = e.getEvt2Fnc(i);
		if (!s) return;
		let c = r.target?.ownerDocument;
		(!e.#i.has(s) || this.isWait && (r.type !== "wheel" && r.type !== "click" || !c || c === document)) && (r.stopImmediatePropagation?.(), (r.repeat || e.#o) && e.#a.has(s) || (i.startsWith("dom=") || !$.layMng.clickTxtLay()) && s(r));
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
		new rc();
	}
	endProc() {
		new nc();
	}
	l(t) {
		if (!$.tagL_enabled) return !1;
		if (e.recodePage(!0), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecLineWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if ("ps".includes(String($.val.getVal("sys:sn.skip.mode")))) return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakLine(t), $.goTxt()), new ic(t), !0;
	}
	p(t) {
		if (e.recodePage(), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecPageWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if (String($.val.getVal("sys:sn.skip.mode")) === "s") return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakPage(t), $.goTxt()), new ic(t), !0;
	}
	s(t) {
		return e.recodePage(), $.cancelAutoSkip(), new ic(t), !0;
	}
	wait(n) {
		let i = t(n, "time", NaN);
		if ($.skip_enabled) return !$.skip_all && !$.scrItr.isNextKidoku && $.cancelAutoSkip(), !1;
		let a = new Qs({ v: 0 }), o = "wait", s = () => {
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
}, nc = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_go", "color:#3B0;"), $.main.resume();
	}
	fire(e, t) {}
}, rc = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_proc", "color:#3B0;");
	}
}, ic = class extends Q {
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
					r(e, "er", !1) && $.hTag.er(e), new nc();
				};
				break;
			default: t = () => new nc();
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
		return ac.go(e);
	}
}, ac = class e extends Q {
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
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new nc().l(e)) : (r(e, "visible", !0) && $.layMng.breakLine(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.aPage[Q.posPage]?.week ? (Q.waitRsvEvent4Paging(), !0) : !1) : super.l(e);
	}
	p(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new nc().p(e)) : (r(e, "visible", !0) && $.layMng.breakPage(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.waitRsvEvent4Paging(), !0) : super.p(e);
	}
	s(e) {
		return new ic(e), !0;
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
	static #t = new s();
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
		}), t.l = (e) => Q.rs.l(e), t.p = (e) => Q.rs.p(e), t.s = (e) => Q.rs.s(e), t.wait = (e) => Q.rs.wait(e), t.waitclick = (e) => Q.rs.s(e), t.page = (e) => Q.rs.page(e), new rc(), t.jump({ fn: "main" });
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
export { Qs as a, $s as i, Q as n, c as o, tc as r, $ as t };

//# sourceMappingURL=Reading.js.map