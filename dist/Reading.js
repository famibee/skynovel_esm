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
		return this.#i && (this.#i = !1, n = `== ${i.plat_desc} ==
`), this.sys.appendFile(this.sys.path_downloads + "log.txt", `${n}--- ${a("-", "_", "")} [fn:${e.#e.scriptFn} line:${String(e.#e.lineNum)}] prj:${this.sys.arg.cur}
${t.text || `(text is ${String(t.text)})`}
`), !1;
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
		let r = `{${n}} ` + e.strPos() + t, a;
		switch (e.#c(r, n), n) {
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
var v = {}, y = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), b = (e) => typeof e == "object" && !!e, x = (e) => /^0[^.\s]+$/u.test(e), S = /* @__NO_SIDE_EFFECTS__ */ (e) => e, C = (...e) => e.reduce((e, t) => (n) => t(e(n))), w = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, T = class {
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
}, E = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, D = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, O = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, ee = /* @__PURE__ */ new Set();
function te(e, t, n) {
	e || ee.has(t) || (console.warn(h(t, n)), ee.add(t));
}
// node_modules/motion-utils/dist/es/wrap.mjs
var ne = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, re = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function ie(e, t, n, r) {
	return e === t && n === r ? S : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = re(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (re(s + 1e-7, e, n) - i - r);
		}
		return re(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var ae = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, oe = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), se = /*@__PURE__*/ ie(.33, 1.53, .69, .99), ce = /*@__PURE__*/ oe(se), le = /*@__PURE__*/ ae(ce), ue = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * ce(e) : .5 * (2 - 2 ** (-10 * (e - 1))), k = (e) => 1 - Math.sin(Math.acos(e)), A = /* @__PURE__ */ oe(k), de = /* @__PURE__ */ ae(k), fe = /*@__PURE__*/ ie(.42, 0, 1, 1), pe = /*@__PURE__*/ ie(0, 0, .58, 1), me = /*@__PURE__*/ ie(.42, 0, .58, 1), he = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function ge(e, t) {
	return /* @__PURE__ */ he(e) ? e[ne(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var _e = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", et = {
	linear: S,
	easeIn: fe,
	easeInOut: me,
	easeOut: pe,
	circIn: k,
	circInOut: de,
	circOut: A,
	backIn: ce,
	backInOut: le,
	backOut: se,
	anticipate: ue
}, tt = (e) => typeof e == "string", nt = (e) => {
	if (/* @__PURE__ */ _e(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && _(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ ie(t, n, r, i);
	}
	return tt(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && _(et[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), et[e]) : e;
}, j = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, rt;
function it() {
	rt = void 0;
}
var M = {
	now: () => (rt === void 0 && M.set(j.isProcessing || v.useManualTiming ? j.timestamp : performance.now()), rt),
	set: (e) => {
		rt = e, queueMicrotask(it);
	}
}, at = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function ot(e, t, n) {
	at(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var st = (e, t, n) => e.animate(t, n), ct = (e, t, n) => new Animation(new KeyframeEffect(e, t, n));
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function lt(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var ut = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, dt = 2e4;
function ft(e, t = 50, n = dt, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function pt(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(ft(o), dt);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ D(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var mt = 100, ht = 10, gt = 1, _t = 800, en = .3, tn = .3, nn = .01, rn = 2, an = .005, on = .5, sn = .01, cn = 10, ln = .05, un = (e) => e < 0 ? 1 / Math.max(1 + e, ln) : Math.max(1 - e, ln);
function dn(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return mn((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function fn(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var pn = 12;
function mn(e, t, n) {
	let r = n;
	for (let n = 1; n < pn; n++) r -= e(r) / t(r);
	return r;
}
var hn = .001;
function gn({ duration: e = _t, bounce: t = en }) {
	let n, r;
	process.env.NODE_ENV !== "production" && g(e <= /* @__PURE__ */ E(cn), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = un(t);
	e = m(sn, cn, /* @__PURE__ */ D(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = fn(t, i), o = Math.exp(-r);
		return hn - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = fn(t * t, i);
		return (-n(t) + hn > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = mn(n, r, a), s = o * dn(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ E(e)
	};
}
var _n = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function er(e, t) {
	if (_n(e, t)) return e;
	process.env.NODE_ENV !== "production" && g(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function tr(e) {
	let t = er(e.stiffness), n = er(e.damping, !0), r = er(e.mass), i = {
		...e,
		stiffness: t ?? mt,
		damping: n ?? ht,
		mass: r ?? gt,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = un(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * dn(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, gn(i)), i.isResolvedFromDuration = !0;
		_n(i.stiffness) && _n(i.damping, !0) || (i.stiffness = mt, i.damping = ht);
	}
	return i;
}
function nr(e = tn, t = en) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = tr(n), f = (e) => u ? 0 : -/* @__PURE__ */ D(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ D(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? nn : rn), g.restDelta = n.restDelta || (e ? an : on);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = fn(m, p), t = {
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
			let e = Math.min(ft(S), dt), t = ut((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var rr = /* @__PURE__ */ Object.assign(nr, { applyToOptions: (e) => {
	let t = pt(e, 100, nr);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ E(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function ir({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = rr({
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
var ar = [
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
function or(e) {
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
var sr = 40, cr = /* @__PURE__ */ function(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of ar) {
		let t = o[e] = or(a);
		s[e] = (e, n = !1, i = !1) => (r || _(), t.schedule(e, n, i));
	}
	let { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: h } = o, g = () => {
		let a = v.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, sr), 1)), n.timestamp = o, n.isProcessing = !0, c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), h.process(n), n.isProcessing = !1, r && t && (i = !1, e(g));
	}, _ = () => {
		r = !0, i = !0, n.isProcessing || e(g);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t = 0; t < ar.length; t++) o[ar[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}(typeof requestAnimationFrame < "u" ? requestAnimationFrame : S, !0, j), N = cr.schedule, lr = cr.cancel, ur = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => N.update(t, e),
		stop: () => lr(t),
		now: () => j.isProcessing ? j.timestamp : M.now()
	};
}, dr = (e) => Math.round(e * 1e5) / 1e5, fr = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), pr = (e) => fr(e) ? mr.test(e.split("/*")[0].trim()) : !1, mr = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function hr(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var gr = (e) => typeof e == "number", _r = {
	test: gr,
	parse: parseFloat,
	transform: (e) => e
}, ei = {
	test: gr,
	parse: parseFloat,
	transform: (e) => m(0, 1, e)
}, ti = {
	test: gr,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, ni = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, ri = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, ii = (e, t) => (n) => !!(typeof n == "string" && ri.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), ai = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(ni);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, oi = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(m(0, 255, e))
}, si = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + oi.transform(e) + ", " + oi.transform(t) + ", " + oi.transform(n) + ", " + dr(ei.transform(r)) + ")", ci = {
	test: /*@__PURE__*/ ii("rgb", "red"),
	parse: /*@__PURE__*/ ai("red", "green", "blue"),
	transform: si
}, li = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
}, ui = {
	test: /*@__PURE__*/ ii("#"),
	parse: function(e) {
		let t = e.length > 5 ? 2 : 1, n = li(e, 3, t);
		return {
			red: parseInt(li(e, 0, t), 16),
			green: parseInt(li(e, 1, t), 16),
			blue: parseInt(li(e, 2, t), 16),
			alpha: n ? parseInt(n, 16) / 255 : 1
		};
	},
	transform: si
}, di = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), P = /*@__PURE__*/ di("deg"), fi = /*@__PURE__*/ di("%"), F = /*@__PURE__*/ di("px"), pi = /*@__PURE__*/ di("vh"), mi = /*@__PURE__*/ di("vw"), hi = {
	...fi,
	parse: (e) => fi.parse(e) / 100,
	transform: (e) => fi.transform(e * 100)
}, gi = {
	test: /*@__PURE__*/ ii("hsl", "hue"),
	parse: /*@__PURE__*/ ai("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + fi.transform(dr(t)) + ", " + fi.transform(dr(n)) + ", " + dr(ei.transform(r)) + ")"
}, I = {
	test: (e) => ci.test(e) || ui.test(e) || gi.test(e),
	parse: (e) => ci.test(e) ? ci.parse(e) : gi.test(e) ? gi.parse(e) : ui.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? ci.transform(e) : gi.transform(e),
	getAnimatableNone: (e) => {
		let t = I.parse(e);
		return t.alpha = 0, I.transform(t);
	}
}, _i = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, ea = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i, ta = "number", na = "color", ra = "var", ia = "var(", aa = "${}", oa = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function sa(e) {
	let t = e.toString();
	return _i.test(t) || ea.test(t);
}
function ca(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(oa, (e) => (I.test(e) ? (r.color.push(a), i.push(na), n.push(I.parse(e))) : e.startsWith(ia) ? (r.var.push(a), i.push(ra), n.push(e)) : (r.number.push(a), i.push(ta), n.push(parseFloat(e))), ++a, aa)).split(aa),
		indexes: r,
		types: i
	};
}
function la({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === ta ? dr(r[a]) : e === na ? I.transform(r[a]) : r[a];
		}
		return i;
	};
}
var ua = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : I.test(e) ? I.getAnimatableNone(e) : e, L = {
	test: function(e) {
		return isNaN(e) && typeof e == "string" && sa(e);
	},
	parse: function(e) {
		return ca(e).values;
	},
	createTransformer: function(e) {
		return la(ca(e));
	},
	getAnimatableNone: function(e) {
		let t = ca(e);
		return la(t)(t.values.map((e, n) => ua(e, t.split[n])));
	}
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function da(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function fa({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = da(s, r, e + 1 / 3), a = da(s, r, e), o = da(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function pa(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var ma = (e, t, n) => e + (t - e) * n, ha = (e, t) => (n) => ma(e, t, n), ga = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, _a = [
	ui,
	ci,
	gi
], eo = (e) => _a.find((t) => t.test(e));
function to(e) {
	let t = eo(e);
	if (!t) return process.env.NODE_ENV !== "production" && g(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === gi && (n = fa(n)), n;
}
var no = (e, t) => {
	let n = to(e), r = to(t);
	if (!n || !r) return pa(e, t);
	let i = { ...n };
	return (e) => (i.red = ga(n.red, r.red, e), i.green = ga(n.green, r.green, e), i.blue = ga(n.blue, r.blue, e), i.alpha = ma(n.alpha, r.alpha, e), ci.transform(i));
}, ro = /* @__PURE__ */ new Set(["none", "hidden"]);
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function io(e) {
	return typeof e == "number" ? ha : typeof e == "string" ? pr(e) ? pa : I.test(e) ? no : co : Array.isArray(e) ? ao : typeof e == "object" ? I.test(e) ? no : oo : pa;
}
function ao(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => io(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function oo(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = io(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function so(e, t) {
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
var co = (e, t) => {
	let n = ca(e), r = ca(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? ro.has(e) && !r.values.length || ro.has(t) && !n.values.length ? function(e, t) {
		return ro.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
	}(e, t) : C(ao(so(n, r), r.values), la(r)) : (process.env.NODE_ENV !== "production" && g(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), pa(e, t));
}, lo = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function uo(e, t) {
	let n = lo.exec(e);
	if (!n) return;
	let r = lo.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => dr(ma(a, o, e)) + i;
}
function fo(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return ma(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = uo(e, t);
		if (n) return n;
	}
	return io(e)(e, t);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function po(e, t, n) {
	let r = [], i = v.mix || fo, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = C(Array.isArray(t) ? t[o] || S : t, a)), r.push(a);
	}
	return r;
}
function mo(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && _(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = po(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ w(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(m(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function ho(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
function R(e) {
	return go(e, fo, mo);
}
function go({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }, a, o) {
	let s = typeof t[0] == "number" ? void 0 : i, c = /* @__PURE__ */ he(r) ? r.map(nt) : nt(r) || me, l = {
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
	let d = n && n.length === t.length ? n : ho(t);
	if (u >= 0 || !o) {
		let n = d[u] * e, r = d[u + 1] * e, i = t[u], o = t[u + 1], s = Array.isArray(c) ? c[u] : c, f = (v.mix || a)(i, o), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (l.value = u && t < n ? f(0) : u < p && (t >= r || !e) ? typeof o == "number" ? o : f(1) : f(s(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), l.done = t >= e, l)
		};
	}
	let f = o(function(e, t) {
		return e.map((e) => e * t);
	}(d, e), t, {
		ease: Array.isArray(c) ? c : function(e, t) {
			return e.map(() => t || me).splice(0, e.length - 1);
		}(t, c),
		mixer: s
	});
	return {
		calculatedDuration: e,
		next: (t) => (l.value = f(t), l.done = t >= e, l)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var _o = {
	decay: ir,
	inertia: ir,
	spring: rr
};
function es(e, t) {
	let { type: n } = e;
	typeof n == "string" && (e.type = n === "tween" || n === "keyframes" ? t : _o[n]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function ts(e, t) {
	let { options: n } = e;
	es(n, R);
	let { type: r, repeat: i = 0, repeatDelay: a = 0, repeatType: o, velocity: s = 0 } = n, { keyframes: c } = n, l = r || R;
	if (t && l === R && o !== "mirror") {
		ns(e, n.duration ?? 300, i, a), e.generator = void 0, e.mixKeyframes = void 0;
		return;
	}
	if (process.env.NODE_ENV !== "production" && l !== R && _(c.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${c}`, "spring-two-frames"), e.mixKeyframes = void 0, l !== R && typeof c[0] != "number") {
		let t = n.mixer?.(c[0], c[1]) || fo(c[0], c[1]);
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
	})), u.calculatedDuration === null && (u.calculatedDuration = ft(u)), ns(e, u.calculatedDuration, i, a), e.generator = u;
}
function ns(e, t, n, r) {
	e.calculatedDuration = t, e.resolvedDuration = t + r, e.totalDuration = e.resolvedDuration * (n + 1) - r;
}
function rs(e, t, n) {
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
		!r && e >= 1 && (r = 1), r === 1 && n--, (n = Math.min(n, l + 1)) % 2 && (u === "reverse" ? (r = 1 - r, d && (r -= d / s)) : u === "mirror" && (p = o)), f = m(0, 1, r) * s;
	}
	let h = p.next(f);
	return a && (h.value = a(h.value)), h;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var is = 40, as = (e, t) => t - e > is && !v.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function os(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: M.now(),
		frameTimestamp: j.timestamp,
		frameIsProcessing: j.isProcessing
	};
}
var ss = () => !!globalThis.__MOTION_INSPECT__;
function cs(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...os("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var ls = class {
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
}, us = /* @__PURE__ */ new WeakMap(), ds = {}, fs = /* @__PURE__ */ new Set(), ps = (e, t) => {
	t ? fs.add(e) : fs.delete(e), fs.size;
}, ms = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map(), hs = (e) => e.size >= 6, gs = () => hs(z) || hs(ms), _s = /* @__PURE__ */ new Set(), B = 1e3 / 60, ec = B, tc = 0, nc = 0, V = 0, rc = 0, ic = 0, ac = 0, oc = 0, sc, cc = () => rc = performance.now(), lc = 4, uc = () => {
	let e = performance.now();
	if (!V || e - rc > 500) return oc = 0;
	ac += Math.max(e - oc - lc - 1, 0), oc = e, setTimeout(uc, lc);
}, dc = {
	computer: 2e3,
	touch: 100,
	max: 500
}, fc, pc = () => typeof matchMedia < "u" && (fc ||= matchMedia("(pointer:coarse)")).matches, mc = (e) => Math.max(z.size, ms.size) > e, hc = () => mc(pc() ? dc.touch : dc.computer), gc = (e) => ec > B * e && tc > (mc(dc.max) && pc() ? mc(dc.max * 2) ? 1e400 : B : Math.max(B, nc) / 4), _c = !1, el = 0, tl = 0, nl = 30, rl = (e) => e.schedule(!0), il = (e) => {
	_c = e, el = 12, tl = 0, e ? (_s.forEach(rl), _s.clear()) : fs.forEach(sl);
}, al = () => {
	let { timestamp: e } = j;
	if (V && e - V < 500 && (ec += (Math.min(e - V, 100) - ec) * .1, tc += (Math.max(ac - ic, 0) - tc) * .1, nc += (ic - nc) * .1, B = Math.max(4, Math.min(B, ec))), V = e, ac = 0, ic = (rc = performance.now()) - e, !sc && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		sc = e.port2, e.port1.onmessage = () => {
			ic += performance.now() - rc, requestAnimationFrame(cc);
		};
	}
	oc || (oc = rc, setTimeout(uc, lc)), sc?.postMessage(0), el && --el || (_c ? gc(1.1) ? tl = 0 : ++tl >= nl && (nl *= 2, il(!1)) : gc(1.25) ? il(!0) : fs.forEach(sl));
}, ol = (e) => !!(ds.mark = ul) && gs() && !_c && hc() && !!_s.add(e), sl = (e) => e.isScrolling || ol(e) && e.demote(!0), cl = (e) => _s.delete(e), ll = () => {
	ms = z, z = /* @__PURE__ */ new Map(), ms.forEach((e, t) => e?.animation?.state === "running" && z.set(t, e)), gs() && hc() ? al() : (il(!0), _c = !1, el = V = tc = nc = 0, ec = B = 1e3 / 60, nl = 30), ms.size ? N.postRender(ll) : V = 0;
}, ul = (e, t) => {
	z.has(e) ? t && z.set(e, t) : (z.size || N.postRender(ll), z.set(e, t));
}, dl = class extends ls {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => hl(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), ts(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && fl(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? uu(this.parent, this, eu(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || ts(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== ir ? lt(r.keyframes, r, t ? void 0 : r.finalKeyframe) : rs(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (fu(e, this), this.generator || ts(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = au(this, ...t);
			n.playbackRate = e.playbackSpeed, ou(e, n);
		} catch {}
	}
	sync() {
		cu(this, (e) => this.sampleAt(e, !0));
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
		this.isDone || (this.update(this.options.type === ir ? this.sampleAt(M.now()) : ml(this)), pl(this));
	}
};
function fl(e) {
	su(e.parent, M.now());
	let t = e.group = e.composition.join(e);
	t.isJS || t.schedule(!1);
}
function pl(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && cl(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && pu(t);
}
function ml(e) {
	let { options: t } = e;
	return lt(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
function hl(e) {
	e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), _u(e), id(e.parent, e));
}
var gl = {}, _l = class extends ls {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new dl(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		cs(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		mu(this), this.options.autoplay === !1 ? hu(this) : gu(this, !1, !0), U(this, (e) => ou(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], ol(e))) return e.init();
		e.resolver = void 0;
		let r = ru(e, n), i;
		r && H?.[0] === this && H[1] === t && H[2] === r ? (H[4][e.name] = e.options.keyframes, i = H[3], iu.set(i, (iu.get(i) || 1) + 1), i.effect.setKeyframes(H[4]), W(e.native = i, e)) : (i = au(e, t, n), r && i.effect.setKeyframes && (H || queueMicrotask(() => H = void 0), H = [
			this,
			t,
			r,
			i,
			nu
		]));
		let { duration: a, iterations: o } = n[0];
		e.calculatedDuration = e.resolvedDuration = a, e.totalDuration = a * o, e.isReady = !0, this.onTrackReady(e), ou(this, i);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		su(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = du(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = uu(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			t.generator || ts(t);
			let _ = rs(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== ir && (v = ml(t)), t.update(v), b ? pl(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		nd(this, "finished"), pu(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || rd(this, e);
		this.isStopped = !0, ed(this), this.state !== "idle" && (nd(this), tu(this, "onStop")), td(this);
	}
};
function eu(e, t) {
	return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function tu(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
var H, nu, ru = ({ name: e, plan: t, options: { delay: n, times: r, keyframes: i } }, [a, o]) => e !== "transform" && e !== "opacity" || a.pseudoElement || o || r ? "" : [
	a.duration,
	a.easing,
	a.iterations,
	a.direction,
	n,
	i.length,
	t.base.allowFlatten
] + "", iu = /* @__PURE__ */ new WeakMap();
function au(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = nu = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = st(t, c, {
		...n,
		delay: s
	});
	return W(e.native = l, e), l;
}
function ou(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = su(e, M.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function su(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = as(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function U(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
function cu(e, t) {
	let n = M.now(), { state: r, playbackSpeed: i } = e.parent, a = t(n);
	return e.value.setWithVelocity(r === "running" && i ? t(n - 10) : a, a, 10), a;
}
var lu = (e, t) => e.sampleTime(e.at(t), !1, !0);
function uu(e, { calculatedDuration: t, options: n }, r, i = du(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function du(e) {
	return e.unfollow && /* @__PURE__ */ E(e.iterationDuration);
}
function fu(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	t.native = void 0, W(n, t, !1), H?.[3] === n && (H = void 0);
	let i = (iu.get(n) || 1) - 1, a = i > 0;
	if (a && iu.set(n, i), a && n.effect.setKeyframes(n.effect.getKeyframes().map(({ [t.name]: e, ...n }) => n)), !t.isDone && e.startTime !== null) {
		let e = cu(t, (e) => lu(t, e));
		r || od(t, e);
	}
	r || a || n.cancel();
}
function pu(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, nd(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function mu(e) {
	let { driver: t = ur, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), tu(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function hu(e) {
	e.state = "paused", e.updateTime(M.now()), e.holdTime = e.currentTime;
}
function gu(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.composition || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? fl(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function _u(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function ed(e) {
	e.tracks.forEach(_u);
}
function td(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function nd(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function rd(e, t) {
	if (t.pooled && cl(t), t.native) fu(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = M.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(lu(t, n)));
	}
}
function id(e, t) {
	rd(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && nd(e);
}
function ad() {
	let e = this.tracks;
	if (W(this), !e[0].options.pseudoElement) {
		for (let t of e) {
			let e = ml(t);
			t.update(e), od(t, e);
		}
		this.cancel();
	}
	e.forEach((e) => e.isStopped || pl(e));
}
var od = (e, t) => {
	let n = e.value.owner.current;
	n && ot(n, e.name, t);
};
function W(e, t, n = !0) {
	let r = e.tracks || [];
	for (let e of t ? [t] : r) e.pooled && ps(e, !!t && n);
	r = t ? r.filter((e) => e !== t).concat(n ? t : []) : [], e.tracks = r.length ? r : void 0, e.onfinish = r.length ? ad : null;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var sd = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function cd(e, t) {
	let n = /* @__PURE__ */ function(e) {
		let t;
		return () => (t === void 0 && (t = e()), t);
	}(e);
	return () => sd[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var ld = /* @__PURE__ */ cd(() => window.ScrollTimeline !== void 0, "scrollTimeline"), G = (e) => e * 180 / Math.PI, ud = (e) => fd(G(Math.atan2(e[1], e[0]))), dd = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: ud,
	rotateZ: ud,
	skewX: (e) => G(Math.atan(e[1])),
	skewY: (e) => G(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, fd = (e) => ((e %= 360) < 0 && (e += 360), e), pd = ud, md = (e) => Math.hypot(e[0], e[1]), hd = (e) => Math.hypot(e[4], e[5]), gd = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: md,
	scaleY: hd,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (md(e) + hd(e)) / 2,
	rotateX: (e) => fd(G(Math.atan2(e[6], e[5]))),
	rotateY: (e) => fd(G(Math.atan2(-e[2], e[0]))),
	rotateZ: pd,
	rotate: pd,
	skewX: (e) => G(Math.atan(e[4])),
	skewY: (e) => G(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function _d(e) {
	return +!!e.includes("scale");
}
function ef(e, t) {
	if (!e || e === "none") return _d(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return _d(t);
	let r = (n[1] ? gd : dd)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var tf = !1, nf, rf;
function af(e) {
	tf = !0;
	try {
		e();
	} finally {
		tf = !1, nf = rf = void 0;
	}
}
var of = (e, t) => (tf && e === nf || (nf = e, rf = getComputedStyle(e).transform || "none"), ef(rf, t)), sf = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function cf(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(ni) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!sf.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var lf = /\b([a-z-]*)\(.*?\)/gu, uf = /* @__PURE__ */ Object.assign({}, L, { getAnimatableNone: (e) => {
	let t = e.match(lf);
	return t ? t.map(cf).join(" ") : e;
} }), df = /* @__PURE__ */ Object.assign({}, L, { getAnimatableNone: (e) => {
	let t = L.parse(e);
	return L.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), ff, pf, mf;
function hf(e, t) {
	return e === ff && t === pf || (mf = (e === "filter" || e === "WebkitFilter" ? uf : e === "mask" || e === "WebkitMask" ? df : L).getAnimatableNone(t), ff = e, pf = t), mf;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function gf(e) {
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
], q = /* @__PURE__ */ new Set([...K, "pathRotation"]), _f = (e) => e === _r || e === F, ep = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), tp = /* @__PURE__ */ K.filter((e) => !ep.has(e));
function np(e) {
	let t = [];
	return tp.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = _d(n);
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var rp = /* @__PURE__ */ new Set(["bottom", "right"]);
function ip(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var ap = ({ transform: e }) => ef(e, "x"), op = ({ transform: e }) => ef(e, "y"), sp = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => ip(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => ip(e, i, "y", t, n, r),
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
	x: ap,
	y: op,
	translateX: ap,
	translateY: op
}, J = /* @__PURE__ */ new Set(), cp = !1, lp = !1, up = !1;
function dp() {
	if (lp) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		J.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), rp.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = np(e);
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
	cp = lp = !1, J.forEach((e) => e.complete(up)), J.clear();
}
function fp() {
	af(() => J.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (lp = !0);
	}));
}
function pp() {
	up = !0, fp(), dp(), up = !1;
}
function mp(e, t, n) {
	if (typeof e == "string") {
		if (y(e) || x(e)) return parseFloat(e);
		if (!L.test(e) && L.test(n)) return hf(t, n);
	}
	return e ?? void 0;
}
function hp(e, t, n, r) {
	e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
}
var gp = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (J.add(this), cp || (cp = !0, N.read(fp), N.resolveKeyframes(dp))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = mp(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? hp(r, i, n, t) : r.set(i);
			}
		}
		gf(e);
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
function _p(e, t) {
	e.numPending && pp();
	let n = t.timeline && ld(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && ts(i))), a && n && (W(a), i.isScrolling = !0, a.timeline = t.timeline, t.onAttach?.(a)), i.composition && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var em = () => {
	gl.attach = _p;
}, tm = (e, t) => t && typeof e == "number" ? t.transform(e) : e, nm = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, rm = {
	rotate: P,
	pathRotation: P,
	rotateX: P,
	rotateY: P,
	rotateZ: P,
	scale: ti,
	scaleX: ti,
	scaleY: ti,
	scaleZ: ti,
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
	opacity: ei,
	originX: hi,
	originY: hi,
	originZ: F
}, im = /* @__PURE__ */ Object.assign({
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
}, rm, {
	zIndex: nm,
	fillOpacity: ei,
	strokeOpacity: ei,
	numOctaves: nm
}), am = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, om = {}, sm = (e, t, n = tm(t, rm[e])) => (om[e] || (om[e] = (am[e] || e) + "(")) + n + ")", cm = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function lm(e, t, n, r = K) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = tm(s, im[o]));
		cm(o, s) || (i += (i && " ") + sm(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + sm("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var um = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, dm = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ um([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ um([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ um([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ um([
		.33,
		1.53,
		.69,
		.99
	])
}, fm = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), pm = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, mm = (e) => e.some((e) => typeof e == "string" && pm.test(e)), hm = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), gm = /* @__PURE__ */ new Set([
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
]), _m = () => !v.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function eh(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !hm(e);
}
function th(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && fm.has(n));
	if (!s && !(n && gm.has(n))) return !1;
	let c = t?.owner?.current;
	return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : _m() && (s || mm(o)) && !r && i !== "mirror" && a !== 0 && eh(e, n === "transform");
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var nh = /*@__PURE__*/ cd(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), rh = {}, ih = 50, ah = /* @__PURE__ */ new Map(), oh = (e, t, n) => {
	e = Math.ceil(e);
	let r = ah.get(e);
	if (!r) {
		let n = r = /* @__PURE__ */ new Set();
		ah.set(e, r), setTimeout(() => {
			ah.delete(e), n.forEach((e) => e());
		}, e - t);
	}
	return r.add(n), () => r.delete(n);
}, sh = 16, ch = 100, lh = /* @__PURE__ */ new WeakMap(), uh = (e, t) => {
	let n = lh.get(e);
	return n?.[0] !== t && lh.set(e, n = [t, ut(e, t + 1, 1)]), n[1];
}, dh = (e, t) => {
	if (/* @__PURE__ */ _e(e)) return um(e);
	let n = typeof e == "string" && dm[e];
	return n && n[0] !== "c" ? n : uh(nt(e), t);
}, fh = (e, t) => e - t, ph = (e) => e.motionValue.owner, mh = (e) => us.get(e), hh = ({ state: e }) => e === "idle" || e === "finished", Y = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), gh = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, X = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, _h = (e) => {
	let t = "";
	for (let n in e) t += sm(n, e[n]) + " ";
	return t || "none";
}, eg = {
	canAccelerate: function(e) {
		let t = ph(e);
		return (X(t, "transform") || "none") === "none" && !X(t, "pathRotation") && !t.projection?.isProjecting() && eh(e, !0);
	},
	join: function(e) {
		let t = ph(e.options), n = mh(t.current) || cg(t);
		return n.tracks.add(e), n;
	}
}, tg = (e, t, n) => (e !== "pathRotation" && q.has(e) || n && e !== "transform" && fm.has(e)) && t.owner?.current instanceof HTMLElement && _m() && nh() ? eg : void 0;
function ng(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d, type: f, delay: p } = o, h = m(2, ih, Math.ceil(r / 10)), { ease: g, times: _ } = o, v = _ || ho(c), y;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || v.length !== c.length || v[0] || v[v.length - 1] !== 1 || v.some((e, t) => t && e <= v[t - 1])) return;
	if (f === R) g ??= "easeInOut", y = v.slice(1).map((e, t) => dh(/* @__PURE__ */ he(g) ? g[t] || "linear" : g, h));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		v = [0, 1], y = [ut((i) => (parseFloat(e.sampleTime(p + i * r, !0)) - t) / n, h + 1, 1)];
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
var rg, ig = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), ag, og = 100, sg = (e) => {
	ag || queueMicrotask(() => {
		let e = ag;
		ag = void 0, e.forEach((e) => e());
	}), (ag ||= []).push(e);
};
function cg(e) {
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
			r !== void 0 && ot(t, n, r);
		}), r !== void 0 && ot(t, "transform", lm(n, {}));
	}, D = (e = !0) => {
		e && E(), clearTimeout(c), v?.(), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, A.isScrolling = !1, ps(A, !1));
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
			return a !== void 0 && !cm(n, a);
		}), s;
	}, ee = () => {
		let e = i.length ? { transform: [] } : {};
		for (let t of a) e[t] = [];
		return e;
	}, te = (e, n) => {
		let r = ct(t, e, n);
		return r.oncancel = () => f === r && k(), f || ps(A, !0), f = r;
	}, ne = (e, t) => {
		let n = {}, o, s = !1, c = [], l = i.concat(a), u = {};
		for (let r of l) {
			let i = e[r];
			if (!i || Y(i)) continue;
			let a = ng(i, t);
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
		if (c.sort(fh), g.every((e) => e[5].length === c.length)) {
			let e = [], t = ee(), i = !0;
			for (let a = 0; a < c.length; a++) {
				let o = {}, s;
				for (let e of l) {
					let c = n[e], l = c ? c[6][a] : r[e];
					c && l !== c[6][a + 1] && (s && s !== c[7][a] && (i = !1), s = c[7][a]), t[e] ? t[e].push(l) : o[e] = l;
				}
				t.transform?.push(_h(o)), a < c.length - 1 && e.push(s || "linear");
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
		let w = Math.max(32 * h / f, 2 * C / ih), T = [], E = [], D = ee(), O = (t, i, a) => {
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
			D.transform?.push(_h(o)), T.push(t);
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
		if (rg && ig(rg[0], n)) [, o, y] = rg;
		else {
			if (!(o = ne(e))) return o;
			rg || N.postRender(() => rg = void 0), rg = [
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
			Y(e) || (c.push(e), o = Math.min(o, gh(e)));
		}
		if (!(o < 1e400)) return;
		let l = o - t, u = Math.max(sh, l / ih);
		for (let e = t; e < o; e += u) s.push(e);
		s.push(o);
		for (let e of c) {
			let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
			if (!l || u !== "loop") continue;
			let d = n + c / r, f = i / r;
			for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
		}
		s.sort(fh);
		let d = (t, n) => {
			let i = e[t];
			return i && !Y(i) ? i.sampleAt(n) : r[t];
		}, f = ee();
		for (let e of s) {
			let t = {};
			for (let n of i) t[n] = d(n, e);
			f.transform?.push(_h(t));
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
				let c = Math.floor((i - og) / og) * og - e;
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
		r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, A.isScrolling = !0, cl(A);
	}, se = () => !n.size && (S = !0, cl(A), mh(t) === A && us.delete(t), A.isJS || D(), !0), ce = () => {
		let t = M.now();
		if (A.isJS || (A.isFinishing = !0, n.forEach((n) => {
			if (n.state !== "running" || n.scrollTimeline) return;
			let { speed: i } = n;
			(i > 0 ? gh(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = X(e, n.name), s.has(n) || (g = !0));
		}), A.isFinishing = !1), _ = !1, S || (n.forEach((e) => hh(e) && n.delete(e)), se())) return;
		let i = !1;
		for (let e of n) {
			let { scrollTimeline: t } = e;
			if (!e.canAccelerate || i !== !1 && t !== i) return k(!0);
			i = t;
		}
		if (!i && ol(A)) return k(!0);
		A.isJS && (A.isJS = !1, g = !0);
		let a = g, o = C, c = b && f;
		if (g = C = b = !1, i) return oe(i);
		if (x ||= !!c, !c && (a || x || !rh.retime?.(n, s, f, d, m, h, u, t, o))) {
			if (o) {
				if (t - w < ch) return k();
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
			let n = gh(i);
			n > e + 1 && (t = Math.min(t, n)), r = Math.max(r, n);
		}
		t < r - 1 && (v = oh(t, e, () => {
			let e = _;
			ue(!1), b = !e;
		}));
	}, ue = (e, t) => {
		S || (b = !1, g ||= e, C ||= !!t, _ || (_ = !0, j.isProcessing ? N.render(ce, !1, !0) : sg(ce)));
	}, k = (e) => {
		if (!(A.isJS || S)) return n.forEach((t) => {
			t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
		}), A.isJS = !0, s.clear(), D(), n.forEach((e) => hh(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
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
			hh(e) && n.delete(e), se() || ue(!0);
		},
		check() {
			if (!A.isJS) {
				for (let t in r) if (X(e, t) !== r[t] && !T(t)) return ue(!0, !0);
			}
		}
	};
	return us.set(t, A), A;
}
// node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs
var lg = (e, t, n, r, i, a, o, s, c) => {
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
function ug(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function dg(e, t, n) {
	ug(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), U(e, (n, r) => {
		W(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && gu(e, !0);
}
var fg = {
	get duration() {
		return this.numPending && pp(), /* @__PURE__ */ D(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && pp();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ D(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && ug(this), this.isCancelled = !1, mu(this), U(this, (e, t) => {
			W(e, t), e.play();
		}), gu(this, !1, !0));
	},
	pause() {
		hu(this), U(this, (e) => ou(this, e)), gu(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), U(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), nd(this), tu(this, "onCancel"), ed(this), this.isCancelling = !1, U(this, (e) => {
			W(e), e.cancel();
		}, !0), td(this);
	},
	get time() {
		return this.isOffloaded && this.tick(M.now()), /* @__PURE__ */ D(this.currentTime);
	},
	set time(e) {
		dg(this, /* @__PURE__ */ E(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(M.now()), this.playbackSpeed = e, t && dg(this, this.currentTime), U(this, (t) => t.playbackRate = e), gu(this);
	},
	attachTimeline(e) {
		return gl.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, pg = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || pp(), /* @__PURE__ */ D(this.calculatedDuration);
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
}, mg = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, hg, gg = () => {
	hg || (hg = !0, mg(_l.prototype, fg), mg(dl.prototype, pg), rh.retime = lg);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function _g(e, t) {
	if (e) return typeof e == "function" ? nh() ? ut(e, t) : "ease-out" : /* @__PURE__ */ _e(e) ? um(e) : Array.isArray(e) ? e.map((e) => _g(e, t) || dm.easeOut) : dm[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function e_(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/index.mjs
var t_ = 30, n_ = (e) => !isNaN(parseFloat(e)), r_ = { current: void 0 }, i_ = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = M.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = n_(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && te(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new T())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new T());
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
		if (this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = n_(e)), e !== n && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
	}
	get() {
		r_.current?.push(this);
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
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > t_) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, t_), { current: n, prevFrameValue: r } = this;
		return /* @__PURE__ */ O(typeof n == "number" && typeof r == "number" ? n - r : parseFloat(n) - parseFloat(r), t);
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
function a_(e, t) {
	return new i_(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var o_ = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (L.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function s_(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function c_(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = o_(i, t), s = o_(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && g(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : s_(e) || (n === "spring" || e_(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var l_ = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, u_ = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), d_ = {
	type: "keyframes",
	duration: .8
}, f_ = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, p_ = (e, { keyframes: t }) => t.length > 2 ? d_ : q.has(e) ? e.startsWith("scale") ? u_(t[1]) : l_ : f_;
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function m_(e, t) {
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
var h_ = /* @__PURE__ */ new Set([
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
function g_(e) {
	for (let t in e) if (!h_.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function __(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
function e1(e, t) {
	if (e === t) return !0;
	let n = 0;
	for (let r in e) {
		if (r !== "delay" && r !== "times" && !t1(e[r], t[r])) return !1;
		n++;
	}
	for (let e in t) n--;
	return n === 0;
}
var t1 = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function n1(e, t, n, r) {
	let i = {
		ease: "easeOut",
		...t,
		name: e,
		element: r,
		hasOnUpdate: !!t.onUpdate
	};
	i.onUpdate = i.onComplete = i.velocity = void 0, g_(t) || Object.assign(i, p_(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ E(i.duration), i.repeatDelay &&= /* @__PURE__ */ E(i.repeatDelay);
	let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(v.instantAnimations || v.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
	return (a || o) && __(i), i.allowFlatten = !t.type && !t.ease, function(e) {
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
function r1(e) {
	if (!("ease" in e)) {
		let { ease: t } = e.base;
		e.ease = /* @__PURE__ */ he(t) ? t : nt(t);
	}
	return e.ease;
}
function i1(e, t, n, r, i) {
	let a = e.plans ||= {}, o = a[t];
	return o && e1(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = n1(t, n, r, i)), o;
}
function a1(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (e_(n)) nh() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== R) return !1;
	let s = _g(t === "anticipate" || t === "backInOut" || t === "circInOut" ? nt(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function o1(e, t) {
	let n = [...e];
	if (n[0] === null) {
		let e = t.get();
		n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
	}
	return gf(n), n;
}
function s1(e, t) {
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
		let n = pt(e, r, rr);
		t[a] = {
			ease: n.ease,
			duration: /* @__PURE__ */ E(n.duration),
			type: R,
			curve: i
		};
	}
	Object.assign(e, t[a]);
}
function c1(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = c_(r, s, c, l);
		if (d || ((v.instantAnimations || !u) && e.update(lt(r, a, o)), r[0] = r[r.length - 1], __(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && s1(a, i), d && !e.composition && th(a)) {
			es(a, R);
			let { plan: r } = e, i = a.type === R ? r.waapi ??= a1(a, r.base.ease) : a1(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || gp);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(o1(a.keyframes, n));
}
var l1 = (e, t, n, r, i = {}, a, o, s, c) => (l) => {
	let u = e || {}, d = function(e, t) {
		let n = e?.[t] ?? e?.default ?? e;
		return n === e ? n : m_(n, e);
	}(i, t) || {}, f = Array.isArray(r) ? r : [null, r], p = i1(u, t, d, f, o), { base: m } = p, h = p.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ E(d.delay || i.delay || 0));
	if (m.from !== void 0 && (f[0] = m.from), (p.isSkipped || p.isInstant && !h) && !c && n.get() !== void 0) {
		let e = lt(f, d);
		if (e !== void 0) {
			N.update(() => {
				n.set(e), d.onUpdate?.(e), l(), d.onComplete?.();
			});
			return;
		}
	}
	let g = "velocity" in d ? d.velocity : n.getVelocity(), _ = a?.(t, n, s);
	process.env.NODE_ENV !== "production" && ss() && gg();
	let v = u.animation ||= new _l(m.driver), y = v.options;
	m.autoplay === !1 && (y.autoplay = !1), y.startTime ??= m.startTime;
	let b = c || m.isSync ? void 0 : o, x = {
		...m,
		element: b,
		ease: _ ? m.ease : r1(p),
		keyframes: f,
		times: d.times,
		delay: h,
		velocity: g,
		motionValue: n
	}, { type: S } = x, C = _ && (S === "spring" || S === rr) && !g && (u.springs ||= {}), w = v.add(x, n, p, l);
	return w.composition = _, c1(w, v, n, b, C), e || v.start(), w;
}, u1 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function d1(e) {
	let t = u1.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var f1 = 4;
function p1(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && _(n <= f1, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = d1(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return y(e) ? parseFloat(e) : e;
	}
	return pr(i) ? p1(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var m1 = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...K
]), h1 = (e) => !!(e && e.getVelocity), g1 = {
	test: (e) => e === "auto",
	parse: (e) => e
}, _1 = (e) => (t) => t.test(e), e0 = [
	_r,
	F,
	fi,
	P,
	mi,
	pi,
	g1
], t0 = (e) => e0.find(_1(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function n0(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || x(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var r0 = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function i0(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !r0.has(t) && sa(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = hf(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var a0 = class extends gp {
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
		for (let t = 0; t < e.length; t++) if (hr(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), pr(r))) {
				let i = p1(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !m1.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = t0(r), o = t0(i);
		if (hr(r) !== hr(i) && sp[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (_f(a) && _f(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else sp[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || n0(e[t])) && n.push(t);
		n.length && i0(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return sp[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
function o0(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ w(0, t, r);
		e.push(ma(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var s0 = [];
function c0(e) {
	p(s0, e);
}
function l0(e) {
	return s0.find((t) => t.test(e));
}
function u0(e, t, n = {}, r, i) {
	gg();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= q.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? N.update(() => f.set(s)) : (f.run(l1(c, i, f, s, l && m1.has(i) ? { type: !1 } : n, tg, r, u)), f.animation && a.push(f.animation), d && !(q.has(i) || fm.has(i) || i.startsWith("origin") || i.startsWith("transition")) && ul(r.current, f));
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
function d0(e, t, n, r, i) {
	return u0((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = function(e) {
				let t = Array.isArray(e) ? e[0] : void 0;
				return t === null ? void 0 : t;
			}(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && _(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}
var f0 = (e, t, n, r, i, a) => d0(e.node(t), n, r, i, a), p0 = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function m0(e) {
	return b(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var Z = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function h0(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : Z.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var g0 = () => ({
	min: 0,
	max: 0
}), _0 = () => ({
	x: g0(),
	y: g0()
}), ev = {}, tv = /* @__PURE__ */ new Map();
function nv(e) {
	let t = tv.get(e);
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
		tv.set(e, t = n);
	}
	return t;
}
var rv = class {
	constructor(e = N.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = nv(e);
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
		return !n && t !== void 0 && (n = a_(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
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
		return _0();
	}
	getProps() {
		return ev;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function iv(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new rv(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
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
var av = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
}, ov = /^(c[xy]|r[xy]?)$/, sv = (e, t) => tm(e.latestValues[t], im[t] || (ov.test(t) ? F : void 0)), cv = {}, lv = (e, t, n) => {
	let r = av(t, "transform", () => {
		let n = [], r = (e) => t.values?.get(e)?.isAnimating(), i = t.scheduleRender ? void 0 : n, { style: a } = e, o = e.ownerSVGElement !== void 0 && e.tagName !== "svg", s = () => {
			us.get(e)?.check();
			let { latestValues: c } = t;
			if (c.transform) return;
			let { transformTemplate: l } = t.getProps(), u = lm(c, l ? {} : cv, l, i), d = u === "none" && a.transform && a.transform !== "none" && n.some(r);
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
}, uv = (e, t, n) => q.has(n) ? lv(e, t, n) : n.startsWith("origin") ? av(t, "origin", () => () => {
	e.style.transformOrigin = `${sv(t, "originX") ?? "50%"} ${sv(t, "originY") ?? "50%"} ${sv(t, "originZ") ?? 0}`;
}) : dv(e, t, n), dv = (e, t, n) => {
	let r = fm.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && ds.mark?.(e, r);
		}
		ot(e, n, sv(t, n));
	};
}, fv = (e, t, n, r) => t.set(n, r, uv(e, t, n)), pv = (e) => b(e) && "offsetHeight" in e && !("ownerSVGElement" in e) || m0(e), mv = (e, t) => {
	if (q.has(t)) return of(e, t);
	let n = getComputedStyle(e), r = at(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, hv = /*@__PURE__*/ iv(fv, { nodes: p0 });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function gv(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var _v = [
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
function ey(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var ty = (e, { latestValues: t }, n, r = n) => {
	let i = ey(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = gv(r));
	let a = im[n] || im[r];
	return i ? () => {
		e[r] = tm(t[n], im[n]);
	} : () => {
		let i = tm(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, ny = (e) => q.has(e) || e.startsWith("origin") || at(e), ry = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !q.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : av(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? ty(e, t, n, sy(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (ny(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? uv : ty)(e, t, n);
}, iy = (e, t, n, r) => t.set(n, r, ry(e, t, n)), ay = (e, t) => q.has(t) ? im[t]?.default || 0 : at(t) || _v.includes(t) ? mv(e, t) || e.getAttribute(gv(t)) || 0 : (t = sy(t), e.getAttribute(gv(t)) ?? e.getAttribute(t) ?? void 0), oy = /*@__PURE__*/ iv(iy, { nodes: p0 });
function sy(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function cy({ top: e, left: t, right: n, bottom: r }) {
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
function ly(e, t) {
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
var uy = (Object.assign(hv, {
	test: pv,
	read: mv
}), Object.assign(oy, {
	test: m0,
	read: ay
}), [hv, oy]);
function dy() {
	return function(e, t) {
		return cy(ly(e.getBoundingClientRect(), t));
	}(this.current);
}
function fy(e) {
	let t = uy[+!!m0(e)], n = p0.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = a0, n.measureViewportBox = dy, n.read ||= t.read), n;
}
function py(e, t, n, r = fy(e), i) {
	return Z.current?.track(e), u0((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var my = /*@__PURE__*/ iv((e, t, n, r) => t.set(n, r, (t = r.get()) => {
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
function hy(e, t, n) {
	gg();
	let r = h1(e) ? e : a_(e);
	return r.run(l1(void 0, "", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function gy(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function _y(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && gy(t) ? h0(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function e2(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function t2(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function n2(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : t2(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function r2(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (p(e, i), r--);
	}
}
function i2(e, t, n, r, i, a) {
	let o = a2.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && r2(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = ma(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ ge(n, s)
		});
	}
	a2.set(e, o);
}
var a2 = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function o2(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function s2(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var c2 = "easeInOut", l2 = 20;
function u2(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : n2(f, e, d, u);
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
				let c = p2(e), { delay: l = 0, times: u = ho(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: _ = 0, ...v } = n, { ease: y = t.ease || "easeOut", duration: x } = n;
				r.mixer ||= n.mixer;
				let S = typeof l == "function" ? l(a, s) : l, C = c.length, w = e_(d) ? d : i?.[d || "keyframes"];
				if (C <= 2 && w) {
					let e = 100;
					if (C === 2 && g2(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						...v
					};
					x !== void 0 && (n.duration = /* @__PURE__ */ E(x));
					let r = pt(n, e, w);
					y = r.ease, x = r.duration;
				}
				x ??= o;
				let T = f + S;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let D = u.length - c.length;
				if (D > 0 && o0(u, D), c.length === 1 && c.unshift(null), m && typeof process < "u" && process.env.NODE_ENV !== "production" && g(m < l2, `Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${l2} or apply repeat at the sequence level instead.`), m && m < l2) {
					let e = x > 0 ? _ / x : 0;
					x = e2(x, m, _);
					let t = [...c], n = [...u];
					y = Array.isArray(y) ? [...y] : [y];
					let r = [...y], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ oe(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), y.push(e === 0 ? "linear" : /* @__PURE__ */ ge(f, e - 1));
					}
					o2(u, m, e);
				}
				let O = T + x;
				i2(r, c, y, u, T, O), b = Math.max(S + x, b), p = Math.max(O, p);
			};
			if (h1(_)) {
				let e = d2(_, c);
				x(v, y, f2("default", e));
			} else {
				let e = _y(_, v, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					v = v, y = y;
					let r = d2(e[n], c);
					for (let e in v) x(v[e], m2(y, e), f2(e, r), n, t);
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
			a.sort(s2);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ w(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(c2)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function d2(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function f2(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function p2(e) {
	return Array.isArray(e) ? e : [e];
}
function m2(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var h2 = (e) => typeof e == "number", g2 = (e) => e.every(h2);
function _2(e, t, n, r, i) {
	let a = [];
	if (function(e, t) {
		return h1(e) || typeof e == "number" || typeof e == "string" && !gy(t);
	}(e, t)) a.push(hy(e, gy(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = _y(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && _(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(...py(r, t, i, void 0, c)) : a.push(...f0(l0(r) ?? my, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function e4(e, t, n, r) {
	let i = [], a = u2(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = a_(0);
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
	}), t, n, { spring: rr }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(..._2(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var t4 = 0;
function n4({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function r4(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var i4 = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function a4(e) {
	e.pause(), e.time = 0, e.stop();
}
var o4 = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Z.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, gg(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new d(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + t4++,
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
				name: "_m" + t4++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = n4(this.options, n, r), a = n4(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return em(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (a4(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, a4(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, f = {};
		l?.reduceMotion !== void 0 && (f.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (f.skipAnimations = l.skipAnimations), Object.assign(f, u);
		let p = /* @__PURE__ */ new Map(), m = {}, h = Z.current, g;
		Z.current = this.motionScope;
		try {
			g = e4(this.toSequence(p), {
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
			let e = this.clock = a_(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), g.unshift(this.clockAnimation = hy(e, [0, v], {
				...f,
				duration: v,
				ease: "linear"
			}));
		}
		let b = this.group = new d(g), { delay: x = 0, repeat: S = 0, repeatDelay: C = 0 } = this.options, [w, T] = n4(this.options, e, n);
		n > x && (n = n4(this.options, v, Math.min(T, v), w)[1]), this.isDone && n < x + (S + 1) * (v + C) - C && this.newFinished(), this.scrollTimeline ? this.detachScroll = b.attachTimeline(this.scrollTimeline) : (b.speed = this.playbackSpeed, this.isPaused && b.pause(), n && (b.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), i4(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? i4(n, r) : r === void 0 ? n : Array.isArray(n) ? r4(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : t2(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return n4(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		return this.pause(), this.time = n4(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
}, s4 = /* @__PURE__ */ Object.assign(/* @__PURE__ */ function(e = {}) {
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
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new o4(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new o4([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, _2(e, i, l, t));
		}
		return c;
	};
}(), {
	addEffect: function(e) {
		process.env.NODE_ENV !== "production" && _(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), c0(e), s0.unshift(e);
	},
	removeEffect: c0
}), c4 = class {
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
		return this.#f = s4(e, this.#t, {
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
}, l4 = "trans\n", u4 = "tsy nm:", d4 = class e {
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
		let h = new c4(r).to(a, p).onUpdate((e) => o(e));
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
				let h = new c4(r).to(m, p).onUpdate((e) => o(e));
				this.setTwProp(h, n), _.chain(h), _ = h;
			}
			i.debugLog && console.groupEnd();
		}
		return _.onComplete(() => {
			let t = this.#e[e];
			t?.tw && (delete this.#e[e], t.tw = void 0, h.stop(), t.onEnd?.(), s(), $.notifyEndProc(u4 + e));
		}), m?.tw ? (delete m.onEnd, m.tw.follow(h)) : l && h.start(), h;
	}
	static #a = /\(\s*(?:(?<x>[-=\d.]+)|(['"])(?<x2>.*?)\2)?(?:\s*,\s*(?:(?<y>[-=\d.]+)|(['"])(?<y2>.*?)\5)?(?:\s*,\s*(?:(?<o>[-=\d.]+)|(['"])(?<o2>.*?)\8))?)?|(?<json>\{[^{}]*})/g;
	static wt(e) {
		if (!this.#e["trans\n"]?.tw) return !1;
		let t = () => this.stopEndTrans();
		return $.beginProc(l4, t, !0, r(e, "canskip", !0) ? t : void 0), !0;
	}
	static stopEndTrans() {
		this.#e[l4]?.tw?.stop().end();
	}
	static stopTsyByLayer(e) {
		for (let [t, n] of Object.entries(this.#e)) n.layer && e.includes(n.layer) && this.#n(t);
	}
	static wait_tsy(e) {
		let t = this.#o(e), n = this.#e[t]?.tw;
		if (!n) return !1;
		let i = () => n.end();
		return $.beginProc(u4 + t, i, !0, r(e, "canskip", !0) ? i : void 0, !0), !0;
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
		let a = e.getEvt2Fnc(i);
		if (!a) return;
		let s = r.target?.ownerDocument;
		(!e.#i.has(a) || this.isWait && (r.type !== "wheel" && r.type !== "click" || !s || s === document)) && (r.stopImmediatePropagation?.(), (r.repeat || e.#o) && e.#a.has(a) || (i.startsWith("dom=") || !$.layMng.clickTxtLay()) && a(r));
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
		new p4();
	}
	endProc() {
		new f4();
	}
	l(t) {
		if (!$.tagL_enabled) return !1;
		if (e.recodePage(!0), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecLineWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if ("ps".includes(String($.val.getVal("sys:sn.skip.mode")))) return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakLine(t), $.goTxt()), new m4(t), !0;
	}
	p(t) {
		if (e.recodePage(), $.auto_enabled) return t.time = Number($.val.getVal(`sys:sn.auto.msecPageWait${$.scrItr.isKidoku ? "_Kidoku" : ""}`)), this.wait(t);
		if ($.skip_enabled) {
			if (!$.skip_all && !$.scrItr.isNextKidoku) $.cancelAutoSkip();
			else if (String($.val.getVal("sys:sn.skip.mode")) === "s") return t.time = 50, this.wait(t);
		}
		return r(t, "visible", !0) && ($.layMng.breakPage(t), $.goTxt()), new m4(t), !0;
	}
	s(t) {
		return e.recodePage(), $.cancelAutoSkip(), new m4(t), !0;
	}
	wait(n) {
		let i = t(n, "time", NaN);
		if ($.skip_enabled) return !$.skip_all && !$.scrItr.isNextKidoku && $.cancelAutoSkip(), !1;
		let a = new c4({ v: 0 }), o = "wait", s = () => {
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
}, f4 = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_go", "color:#3B0;"), $.main.resume();
	}
	fire(e, t) {}
}, p4 = class extends Q {
	constructor() {
		super(), i.debugLog && console.log("📖 => %cReadingState_proc", "color:#3B0;");
	}
}, m4 = class extends Q {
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
					r(e, "er", !1) && $.hTag.er(e), new f4();
				};
				break;
			default: t = () => new f4();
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
		return h4.go(e);
	}
}, h4 = class e extends Q {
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
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new f4().l(e)) : (r(e, "visible", !0) && $.layMng.breakLine(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.aPage[Q.posPage]?.week ? (Q.waitRsvEvent4Paging(), !0) : !1) : super.l(e);
	}
	p(e) {
		return this.#e ? Q.posPage === Q.lenPage - 1 ? (this.#t(), new f4().p(e)) : (r(e, "visible", !0) && $.layMng.breakPage(e), $.layMng.setAllStyle2TxtLay(Q.styPaging), $.goTxt(), Q.waitRsvEvent4Paging(), !0) : super.p(e);
	}
	s(e) {
		return new m4(e), !0;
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
		}), t.l = (e) => Q.rs.l(e), t.p = (e) => Q.rs.p(e), t.s = (e) => Q.rs.s(e), t.wait = (e) => Q.rs.wait(e), t.waitclick = (e) => Q.rs.s(e), t.page = (e) => Q.rs.page(e), new p4(), t.jump({ fn: "main" });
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
export { c4 as a, l4 as i, Q as n, c as o, d4 as r, $ as t };

//# sourceMappingURL=Reading.js.map