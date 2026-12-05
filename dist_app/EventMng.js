import { _ as e, i as t, m as n, n as r, o as i, r as a, s as o, t as s } from "./CmnLib.js";
import { TxtLayer as c } from "./TxtLayer.js";
import { t as l } from "./EventListenerCtn.js";
import { Button as u } from "./Button.js";
import { _ as d, m as f } from "./pixi.js";
import { t as p } from "./SysBase.js";
import { n as m } from "./ConfigBase.js";
import { n as h, t as g } from "./Reading.js";
// src/sn/FocusMng.ts
var _ = class {
	onKey;
	#e = [];
	#t = -1;
	#n = new l();
	constructor(e, t, n = () => {}) {
		this.onKey = n, this.#s = t.isApp ? () => e.focus() : () => globalThis.focus();
	}
	destroy() {
		this.#e = [], this.#t = -1, this.#n.clear();
	}
	add(e, n, r) {
		if (this.#e.findIndex((t) => t.btn === e) >= 0) return;
		let i = () => {
			for (let t = this.#e.length - 1; t >= 0; --t) if (this.#e[t].btn === e) {
				this.#t = t;
				return;
			}
			this.#t = -1;
		};
		if (e instanceof f) {
			e.on("pointerdown", i), this.#e.push({
				btn: e,
				on: n,
				off: r,
				offEvt: () => {
					e.off("pointerdown", i);
				}
			});
			return;
		}
		let a = this.#n.add(e, "focus", i), o = (e) => {}, s = e.localName === "button" || e.localName === "a" || e.localName === "input" && /^(button|submit|reset|image)$/.test(e.type) ? (e) => !e.isTrusted && e.key === "Enter" : (e) => e.key === "Enter", c = e;
		switch (c.type ?? "") {
			case "checkbox":
				o = () => {
					c.click();
				};
				break;
			case "":
				e.querySelectorAll("input[type]").length > 0 && (o = (t) => {
					let n = t.target;
					(!t.isTrusted || n === e || n.type === "radio" && t.key === "Enter") && this.#r(e, n, t.key);
				}, s = () => !1);
				break;
			case "range":
				o = (e) => {
					e.isTrusted || (e.key === "ArrowUp" ? c.stepUp() : c.stepDown());
				};
				break;
			case "select-one":
				o = (t) => {
					t.isTrusted || this.#i(e, t.key);
				};
				break;
			case "text":
			case "textarea": o = (e) => {
				if (e.isTrusted) return;
				let t = (c.selectionStart ?? 0) + (e.key === "ArrowUp" ? -1 : 1);
				t < 0 && (t = 0), c.setSelectionRange(t, t);
			};
		}
		let l = this.#n.add(e, t, (t) => {
			(t.key === "ArrowUp" || t.key === "ArrowDown" || t.key === "Enter") && (t.stopImmediatePropagation(), this.onKey(), s(t) ? e.dispatchEvent(new MouseEvent("click")) : o(t));
		}, { passive: !0 });
		e.hasAttribute("tabindex") || (e.tabIndex = 0), this.#e.push({
			btn: e,
			on: n,
			off: r,
			offEvt: () => {
				a(), l();
			}
		});
	}
	remove(e) {
		let t = this.#e.findIndex((t) => t.btn === e);
		t < 0 || (this.#e[t].offEvt(), this.#e.splice(t, 1), this.#e.length === 0 ? this.#t = -1 : t <= this.#t && --this.#t);
	}
	#r(e, t, n) {
		let r = Array.from(e.querySelectorAll("input[type=radio]")), i = r.includes(t) ? t : r.find((e) => e.checked) ?? r[0], a = r.filter((e) => e.name === i?.name && e.form === i.form), o = a.find((e) => e.checked), s = a.length, c = n === "ArrowUp" ? -1 : 1, l = o ? a.indexOf(o) : c > 0 ? -1 : s;
		for (let e = 1; e <= (o ? s - 1 : s); ++e) {
			let t = a[((l + c * e) % s + s) % s];
			if (!t.matches(":disabled")) {
				t.click();
				break;
			}
		}
	}
	#i(e, t) {
		let n = t === "ArrowUp" ? -1 : 1, r = e.selectedIndex < 0 && n < 0 ? e.options.length : e.selectedIndex;
		for (let t = r + n; t >= 0 && t < e.options.length; t += n) {
			let n = e.options[t];
			if (!(n.matches(":disabled") || this.#a(n))) {
				e.selectedIndex = t, e.dispatchEvent(new Event("input", { bubbles: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0 }));
				break;
			}
		}
	}
	#a(e) {
		return [e, e.parentElement?.tagName === "OPTGROUP" ? e.parentElement : null].some((e) => e && (e.hidden || e.ownerDocument.defaultView?.getComputedStyle(e).display === "none"));
	}
	isFocus(e) {
		return this.#t < 0 ? !1 : this.#e[this.#t].btn === e;
	}
	prev() {
		this.#c();
		let e = this.#e.length;
		if (e !== 0) {
			--this.#t < 0 && (this.#t = e - 1);
			for (let t = e; t >= 1; --t) {
				let n = (this.#t + t) % e;
				if (this.#e[n].on()) {
					this.#t = n, this.#o(n);
					return;
				}
			}
			this.#t = -1;
		}
	}
	next() {
		this.#c();
		let e = this.#e.length;
		if (e !== 0) {
			++this.#t >= e && (this.#t = 0);
			for (let t = 0; t < e; ++t) {
				let n = (this.#t + t) % e;
				if (this.#e[n].on()) {
					this.#t = n, this.#o(n);
					return;
				}
			}
			this.#t = -1;
		}
	}
	#o = s.debugLog ? (e) => console.log(`👾 <FocusMng idx:${String(e)} btn:%o`, this.#e[e].btn) : () => {};
	getFocus() {
		if (this.#t < 0) return null;
		if (this.#c(), this.#e.length === 0) return this.#t = -1, null;
		this.#t >= this.#e.length && (this.#t = 0);
		let e = this.#e[this.#t];
		return e.on() ? e.btn : null;
	}
	blur() {
		this.#c(), this.#t = -1, document.activeElement?.blur(), this.#s();
	}
	#s = () => {};
	#c() {
		for (let e = this.#e.length - 1; e >= 0; --e) {
			let t = this.#e[e];
			this.#l(t.btn) ? t.off() : (t.offEvt(), this.#e.splice(e, 1));
		}
	}
	#l(e) {
		return e instanceof f ? !!e.parent : e.isConnected && !!e.ownerDocument.defaultView;
	}
}, v = [
	"",
	"ArrowUp",
	"",
	"ArrowLeft",
	"",
	"ArrowRight",
	"",
	"ArrowDown",
	""
], y = .3, b = .2, x = {
	12: "ArrowUp",
	13: "ArrowDown",
	14: "ArrowLeft",
	15: "ArrowRight"
};
function S(e, t, n) {
	let r = Math.abs(e) < n ? 0 : Math.sign(e);
	return v[((Math.abs(t) < n ? 0 : Math.sign(t)) + 1) * 3 + (r + 1)] ?? "";
}
var C = class {
	fcs;
	constructor(e) {
		this.fcs = e;
	}
	start() {
		this.#e >= 0 || (this.#e = requestAnimationFrame(this.#t));
	}
	stop() {
		this.#e < 0 || (cancelAnimationFrame(this.#e), this.#e = -1, this.#n.clear(), this.#r.clear(), this.#o.clear());
	}
	#e = -1;
	#t = () => {
		if (this.#e = requestAnimationFrame(this.#t), document.hasFocus()) for (let e of navigator.getGamepads()) e && (this.#i(e), this.#u(e));
	};
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i(e) {
		let t = this.#n.get(e.index) ?? "", n = S(e.axes[0] ?? 0, e.axes[1] ?? 0, t ? b : y);
		if (n === t) return;
		this.#n.set(e.index, n);
		let r = `${String(e.index)}:axis`;
		t && this.#c(r, t), n && this.#a(r, n);
	}
	#a(e, t) {
		g.cancelAutoSkip();
		let n = this.#s(e, t);
		(t === "ArrowUp" || t === "ArrowDown") && n?.getAttribute("type") === "range" && n.dispatchEvent(new InputEvent("input", { bubbles: !0 }));
	}
	#o = /* @__PURE__ */ new Map();
	#s(e, n) {
		let r = this.fcs.getFocus(), i = r instanceof f ? null : r;
		return this.#o.set(e, i), this.#l(i, t, n), i;
	}
	#c(e, t) {
		this.#l(this.#o.get(e) ?? null, "keyup", t), this.#o.delete(e);
	}
	#l(e, t, n) {
		(e?.isConnected && e.ownerDocument.defaultView ? e : document.body).dispatchEvent(new KeyboardEvent(t, {
			key: n,
			bubbles: !0
		}));
	}
	#u(e) {
		let t = this.#r.get(e.index) ?? [], n = e.buttons.map((e) => e.pressed);
		this.#r.set(e.index, n);
		for (let r = 0; r < n.length; ++r) {
			let i = `${String(e.index)}:${String(r)}`;
			if (n[r] === (t[r] ?? !1)) continue;
			let a = e.mapping === "standard" ? x[r] : void 0;
			a ? n[r] ? this.#a(i, a) : this.#c(i, a) : n[r] ? this.#d(r, i) : this.#f(r, i);
		}
	}
	#d(e, t) {
		e % 2 == 0 ? (g.cancelAutoSkip(), this.#s(t, "Enter")) : g.fire("middleclick", new Event("gamepad:button"), !0);
	}
	#f(e, t) {
		e % 2 == 0 ? this.#c(t, "Enter") : h.resetFired();
	}
}, w = [
	"top",
	"bottom",
	"left",
	"right"
], T = {
	placement: "bottom",
	skid: 0,
	dist: 0
};
function E(e) {
	if (!e) return T;
	let t = JSON.parse(e), n = t.placement?.split("-")[0] ?? "", r = w.includes(n) ? n : T.placement, [i, a] = (t.modifiers?.find((e) => e.name === "offset"))?.options?.offset ?? [T.skid, T.dist];
	return {
		placement: r,
		skid: i,
		dist: a
	};
}
var D = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
function O(e, t, n, r, i) {
	let a = (n) => {
		switch (n) {
			case "top": return e.y - r - t.height >= 0;
			case "bottom": return e.y + e.height + r + t.height <= i.height;
			case "left": return e.x - r - t.width >= 0;
			case "right": return e.x + e.width + r + t.width <= i.width;
		}
	};
	if (a(n)) return n;
	let o = D[n];
	return a(o) ? o : n;
}
function k(e, t, n, r, i) {
	switch (n) {
		case "bottom": return {
			left: e.x + (e.width - t.width) / 2 + r,
			top: e.y + e.height + i
		};
		case "top": return {
			left: e.x + (e.width - t.width) / 2 + r,
			top: e.y - t.height - i
		};
		case "right": return {
			left: e.x + e.width + i,
			top: e.y + (e.height - t.height) / 2 + r
		};
		case "left": return {
			left: e.x - t.width - i,
			top: e.y + (e.height - t.height) / 2 + r
		};
	}
}
function A(e, t, n) {
	return {
		left: Math.min(Math.max(e.left, 0), Math.max(0, n.width - t.width)),
		top: Math.min(Math.max(e.top, 0), Math.max(0, n.height - t.height))
	};
}
function j(e, t, n, r, i = 8) {
	let a = r === "top" || r === "bottom", o = a ? e.x + e.width / 2 : e.y + e.height / 2, s = a ? n.left : n.top, c = a ? t.width : t.height;
	return Math.min(Math.max(o - s - i / 2, 0), Math.max(0, c - i));
}
// src/sn/Swipe.ts
function M(e, t, n, r) {
	let i = Math.abs(e), a = Math.abs(t), o = Math.max(25, Math.floor(.15 * n)), s = Math.max(25, Math.floor(.15 * r));
	if (i > o && i >= a) return e < 0 ? "swipeleft" : "swiperight";
	if (a > s && a > i) return t < 0 ? "swipeup" : "swipedown";
}
// src/sn/EventMng.ts
var N = 8, P = 500, F = /^(button|checkbox|color|file|image|radio|range|reset|submit)$/;
function I(e) {
	let t = e;
	return t ? t.isContentEditable || t.tagName === "TEXTAREA" || t.closest?.("select") ? !0 : t.tagName === "INPUT" && !F.test(t.type ?? "") : !1;
}
function L(e) {
	return I(e) && !e.readOnly;
}
var R = /^Arrow(Up|Down|Left|Right)$/, z = /^(Arrow(Up|Down|Left|Right)|Home|End|Page(Up|Down))$/, B = {
	checkbox: (e) => e === " ",
	radio: (e) => e === " " || R.test(e),
	range: (e) => z.test(e),
	color: (e) => e === " " || e === "Enter",
	file: (e) => e === " " || e === "Enter"
};
function V(e) {
	let t = e;
	return t?.tagName === "INPUT" && (t.type ?? "") in B;
}
function H(e) {
	return !!e?.closest?.("select");
}
function U(e) {
	return H(e.target) ? !0 : !V(e.target) || e.altKey || e.ctrlKey || e.metaKey ? !1 : B[e.target.type](e.key);
}
function W(e) {
	return L(e.target) && !H(e.target) ? !0 : U(e) && !h.hasScenarioEvt((p.modKey(e) + e.key).toLowerCase());
}
function G(e) {
	return L(e) || V(e);
}
function K(e, t) {
	return t(e) || t(e?.closest?.("label")?.control ?? null);
}
var q = class f {
	cfg;
	hTag;
	appPixi;
	main;
	layMng;
	val;
	scrItr;
	sys;
	#e = new l();
	#t;
	#n = /* @__PURE__ */ new Map([[0, ""], [1, "middle"]]);
	constructor(n, r, a, o, l, u, f, p, m) {
		if (this.cfg = n, this.hTag = r, this.appPixi = a, this.main = o, this.layMng = l, this.val = u, this.scrItr = p, this.sys = m, r.clear_event = (e) => h.clear_event(e), r.event = (e) => this.#y(e), r.set_cancel_skip = () => !1, r.set_focus = (e) => this.#S(e), this.#t = new _(a.view, m, () => {
			g.cancelAutoSkip();
		}), f.setEvtMng(this), p.setOtherObj(this, l), c.setEvtMng(this, m, p), l.setEvtMng(this), g.setFcs(this.#t), m.setFire((e, t) => g.fire(e, t)), s.isDbg) {
			let e = { pause: () => {
				if (!g.isWait) return;
				let e = {};
				p.recodeDesign(e), m.callHook("_enterDesign", e), m.send2Dbg("_enterDesign", e);
			} };
			e.attach = e.stopOnEntry = e.stopOnStep = e.stopOnStepIn = e.stopOnStepOut = e.stopOnBackstep = e.pause, m.addHook((t) => e[t]?.());
		}
		i("\n.sn_hint {\n	position: fixed;\n	background-color: #3c3225;\n	color: white;\n	padding: 4px 8px;\n	border-radius: 4px;\n	font-size: 1.2em;\n	z-index: 10000;\n	pointer-events: none;\n	user-select: none;\n	max-width: 300px;\n	word-break: break-word;\n}\n\n.sn_hint_ar,\n.sn_hint_ar::before {\n	position: absolute;\n	width: 8px;\n	height: 8px;\n	background: inherit;\n}\n.sn_hint_ar {\n	visibility: hidden;\n}\n.sn_hint_ar::before {\n	visibility: visible;\n	content: '';\n	transform: rotate(45deg);\n}\n\n.sn_hint[data-hint-place='top']		> .sn_hint_ar {bottom: -4px;}\n.sn_hint[data-hint-place='bottom']	> .sn_hint_ar {top: -4px;}\n.sn_hint[data-hint-place='left']		> .sn_hint_ar {right: -4px;}\n.sn_hint[data-hint-place='right']	> .sn_hint_ar {left: -4px;}\n"), o.cvs.parentElement?.insertAdjacentHTML("beforeend", "\n<div class=\"sn_hint\" role=\"tooltip\">\n	<span>Dummy</span>\n	<div class=\"sn_hint_ar\"></div>\n</div>"), this.#p = document.querySelector(".sn_hint"), this.#m = this.#p.querySelector("span"), this.#h = this.#p.querySelector(".sn_hint_ar"), this.#p.hidden = !0, a.stage.interactive = !0, this.#e.add(document, "pointerdown", () => e.unlock(), { capture: !0 }), this.#e.add(document.body, t, (e) => this.#i(e)), this.#e.add(o.cvs, "contextmenu", (e) => {
			let t = this.#s(e) + "rightclick";
			g.fire(t, e, !0), e.preventDefault();
		});
		let v = !1, y = null, b;
		this.#e.add(o.cvs, "pointerdown", (e) => {
			y = {
				x: e.clientX,
				y: e.clientY
			}, b = setTimeout(() => {
				v = !0;
				let t = this.#s(e) + `${this.#n.get(e.button) ?? ""}longpress`;
				g.fire(t, e, !0);
			}, P);
		}), this.#e.add(document, "pointermove", (e) => {
			y && (Math.max(Math.abs(e.clientX - y.x), Math.abs(e.clientY - y.y)) <= N || clearTimeout(b));
		}), this.#e.add(window, "pointerout", () => h.resetFired()), this.#e.add(document, "pointerdown", () => h.resetFired(), { capture: !0 }), this.#e.add(document, "pointerup", (e) => {
			if (!y) return;
			clearTimeout(b);
			let t = e.clientX - y.x, n = e.clientY - y.y;
			y = null;
			let { width: r, height: i } = o.cvs.getBoundingClientRect(), a = M(t, n, r, i);
			if (a) g.fire(this.#s(e) + a, e, !0);
			else if (!v && Math.abs(t) <= N && Math.abs(n) <= N && e.button <= 1) {
				let t = this.#s(e) + `${this.#n.get(e.button) ?? ""}click`;
				g.fire(t, e, !0), h.resetFired();
			}
			v && queueMicrotask(() => {
				v = !1;
			});
		});
		let x = () => u.setVal_Nochk("tmp", "const.sn.navigator.language", navigator.language);
		this.#e.add(globalThis, "languagechange", (e) => {
			x(), g.fire("sn:chgNavLang", e), d();
		}), x();
		let S = (e) => {
			s.isDarkMode = e.matches, u.setVal_Nochk("tmp", "const.sn.isDarkMode", s.isDarkMode);
		}, w = globalThis.matchMedia("(prefers-color-scheme: dark)");
		S(w), this.#e.add(w, "change", (e) => {
			S(e), g.fire("sn:chgDarkMode", e);
		});
		let T = (e, t) => {};
		"WheelEvent" in globalThis && (this.#e.add(o.cvs, "wheel", (e) => this.#c(e), { passive: !0 }), this.#r = (e) => this.#e.add(e, "wheel", (e) => this.#c(e), { passive: !0 }), T = (e, t) => e.add(o.cvs, "wheel", (e) => {
			e.deltaY <= 0 || (e.stopPropagation(), t());
		})), g.init(n, r, o, u, p, l, this, f, T), this.#f = new C(this.#t), this.#f.start(), this.#e.add(document, "keyup", (e) => this.#a(e)), this.#e.add(globalThis, "blur", () => this.#o()), u.defTmp("const.sn.key.alternate", () => this.#C.Alt > 0), u.defTmp("const.sn.key.command", () => this.#C.Meta > 0), u.defTmp("const.sn.key.control", () => this.#C.Control > 0), u.defTmp("const.sn.key.end", () => this.#C.End > 0), u.defTmp("const.sn.key.escape", () => this.#C.Escape > 0), u.defTmp("const.sn.key.back", () => this.#C.GoBack > 0);
	}
	resvFlameEvent(e) {
		let n = [];
		n.push(this.#e.add(e, t, (e) => this.#i(e))), n.push(this.#e.add(e, "keyup", (e) => this.#a(e)));
		let r = e.ownerDocument.defaultView;
		return r && n.push(this.#e.add(r, "blur", () => this.#o())), n.push(this.#e.add(e, "contextmenu", (e) => {
			K(e.target, I) ? g.cancelAutoSkip() : (g.fire(this.#s(e) + "rightclick", e, !0), e.preventDefault());
		})), n.push(this.#r(e)), n.push(this.#e.add(e, a, (e) => {
			if (e.button > 1) return;
			if (K(e.target, G)) {
				g.cancelAutoSkip();
				return;
			}
			let t = this.#s(e) + `${this.#n.get(e.button) ?? ""}click`;
			g.fire(t, e, !0);
		})), n.push(this.#e.add(e, "pointerup", () => h.resetFired())), n.push(this.#e.add(e, "pointerout", () => h.resetFired())), n.push(this.#e.add(e, "submit", (e) => {
			let t = e.target;
			(e.submitter?.getAttribute("formmethod") || (t.getAttribute("method") ?? "")).toLowerCase() === "dialog" || t.getAttribute("action") || e.submitter?.getAttribute("formaction") || e.preventDefault();
		})), () => {
			for (let e of n) try {
				e();
			} catch {}
		};
	}
	#r = (e) => () => {};
	#i(t) {
		if (t.isComposing) return;
		let n = t.key !== "Escape" && t.isTrusted && W(t);
		t.key in this.#C && (this.#C[t.key] = t.repeat && !n ? 2 : 1), e.unlock(), n ? g.cancelAutoSkip() : (t.preventDefault(), g.fire(p.modKey(t) + t.key, t, !0));
	}
	#a(e) {
		h.resetFired(), e.isComposing || e.key in this.#C && (this.#C[e.key] = 0);
	}
	#o() {
		setTimeout(() => {
			let e = document.activeElement;
			if (!document.hasFocus() || e?.tagName === "IFRAME" && !e.contentDocument?.body) for (let e of Object.keys(this.#C)) this.#C[e] = 0;
		});
	}
	#s(e) {
		return (e.altKey ? "alt+" : "") + (e.ctrlKey ? "ctrl+" : "") + (e.metaKey ? "meta+" : "") + (e.shiftKey ? "shift+" : "");
	}
	#c(e) {
		if (I(e.target)) {
			g.cancelAutoSkip();
			return;
		}
		if (this.#l) {
			this.#u = !0;
			return;
		}
		this.#l = !0, this.#d();
		let t = this.#s(e) + (e.deltaY > 0 ? "downwheel" : "upwheel");
		g.fire(t, e, !0);
	}
	#l = !1;
	#u = !1;
	#d() {
		setTimeout(() => {
			this.#u ? (this.#u = !1, this.#d()) : this.#l = !1;
		}, 250);
	}
	#f;
	destroy() {
		this.#f.stop();
		for (let e of Array.from(document.getElementsByClassName("sn_hint"))) e.parentElement?.removeChild(e);
		g.destroy(), this.#t.destroy(), this.#_.clear(), this.#e.clear();
	}
	unButton(e) {
		this.#t.remove(e);
	}
	button(e, t, n, i, a) {
		e.fn || e.label || e.url || this.main.errScript("fnまたはlabelまたはurlは必須です"), e.fn ??= this.scrItr.scriptFn, t.interactive = !0, t.cursor = "pointer";
		let c = e.key?.toLowerCase() ?? " ", l = o(e, "global", !1);
		h.setEvt2Fnc(l, c, () => this.main.resumeByJumpOrCall(e)), t.on(r, (e) => {
			e.preventDefault?.(), g.fire(c, e, !0);
		});
		let d = e.hint ? () => this.#g(e, t) : () => {}, f = () => {
			n(), this.#p.hidden = !0;
		}, p = () => (d(), i());
		t.on("pointerover", p), t.on("pointerout", () => {
			this.#t.isFocus(t) ? p() : f();
		}), t.on("pointerdown", () => {
			this.#p.hidden = !0;
			let e = this.#t.getFocus();
			a(), e instanceof u && e.normal();
		}), t.on("pointerup", s.isMobile ? f : () => {
			this.#t.isFocus(t) ? p() : f();
		}), this.#t.add(t, p, f);
		let _ = (e, n, r) => {
			e && (this.cfg.searchPath(e, m.SOUND), t.on(r, () => this.hTag.playse({
				fn: e,
				buf: n ?? "SYS",
				join: !1
			})));
		};
		if (_(e.clickse, e.clicksebuf, "pointerdown"), _(e.enterse, e.entersebuf, "pointerover"), _(e.leavese, e.leavesebuf, "pointerout"), e.onenter) {
			let n = c + e.onenter.toLowerCase(), r = {
				fn: e.fn,
				label: e.onenter,
				call: !0,
				key: n
			};
			h.setEvt2Fnc(l, n, () => this.main.resumeByJumpOrCall(r)), t.on("pointerover", (e) => g.fire(n, e));
		}
		if (e.onleave) {
			let n = c + e.onleave.toLowerCase(), r = {
				fn: e.fn,
				label: e.onleave,
				call: !0,
				key: n
			};
			h.setEvt2Fnc(l, n, () => this.main.resumeByJumpOrCall(r)), t.on("pointerout", (e) => g.fire(n, e));
		}
	}
	#p;
	#m;
	#h;
	#g(e, t) {
		let r = t instanceof u ? t.getBtnBounds() : t.getBounds();
		if (e[":タグ名"] !== "link") {
			let e = t.parent.parent;
			r.x += e.x, r.y += e.y;
		}
		if (!e.hint) {
			this.#p.hidden = !0;
			return;
		}
		this.#p.style.cssText = e.hint_style ?? "", this.#m.style.cssText = "", this.#m.textContent = e.hint ?? "";
		let i;
		try {
			i = E(e.hint_opt);
		} catch (t) {
			console.error(n(e, "hint_opt", `dispHint 引数 hint_opt エラー ${t instanceof SyntaxError ? t.message : ""}`));
			return;
		}
		let a = {
			x: this.sys.ofsLeft4elm + r.x * this.sys.cvsScale,
			y: this.sys.ofsTop4elm + r.y * this.sys.cvsScale,
			width: r.width * this.sys.cvsScale,
			height: r.height * this.sys.cvsScale
		};
		this.#p.hidden = !1;
		let o = this.#p.getBoundingClientRect(), s = {
			width: globalThis.innerWidth,
			height: globalThis.innerHeight
		}, c = O(a, o, i.placement, i.dist, s), l = A(k(a, o, c, i.skid, i.dist), o, s);
		this.#p.style.left = `${String(l.left)}px`, this.#p.style.top = `${String(l.top)}px`, this.#p.dataset.hintPlace = c;
		let d = c === "top" || c === "bottom", f = `${String(j(a, o, l, c))}px`;
		this.#h.style.left = d ? f : "", this.#h.style.top = d ? "" : f;
	}
	hideHint() {
		this.#p.hidden = !0;
	}
	cvsResize() {
		this.hideHint();
	}
	#_ = /* @__PURE__ */ new Map();
	#v(e) {
		let t = this.#_.get(e);
		if (t) {
			for (let e of t) e();
			this.#_.delete(e);
		}
	}
	#y(e) {
		let n = e.key;
		if (!n) throw "keyは必須です";
		let r = n.toLowerCase(), i = o(e, "call", !1), a = o(e, "global", !1), { fn: s, label: c, url: l } = e;
		if (o(e, "del", !1)) {
			if (s || c || i || l) throw "fn/label/callとdelは同時指定できません";
			return this.#v(n), h.clear_eventer(n, a, r), !1;
		}
		if (!s && !c && !l) throw "fn,label,url いずれかは必須です";
		if (e.fn ??= this.scrItr.scriptFn, n.startsWith("dom=")) {
			let r = h.getHtmlElmList(n);
			if (r.el.length === 0) {
				if (o(e, "need_err", !0)) throw `HTML内にセレクタ（${r.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
				return !1;
			}
			let i = ["click", t], a = r.el[0];
			switch (a.type ?? "") {
				case "checkbox":
				case "range":
					i = ["input"];
					break;
				case "select-one":
					i = ["input", "click"];
					break;
				case "text":
				case "textarea": i = ["input", "change"];
			}
			this.#v(n);
			let s = [], c = i.length;
			for (let e = 0; e < c; ++e) {
				let t = i[e];
				r.el.forEach((i) => {
					s.push(this.#e.add(i, t, (e) => {
						if (!g.isWait || this.layMng.getFrmDisabled(r.id) || t === "keydown" && e.key !== "Enter" || t === "click" && e.isTrusted && a.type === "select-one") return;
						let o = i.dataset;
						for (let [e, t] of Object.entries(o)) this.val.setVal_Nochk("tmp", `sn.event.domdata.${e}`, t);
						g.fire(n, e);
					})), e === 0 && this.#t.add(i, () => this.#b(i) ? (i.focus(), !0) : !1, () => {});
				});
			}
			this.#_.set(n, s);
		}
		return h.setEvt2Fnc(a, r, () => this.main.resumeByJumpOrCall(e)), !1;
	}
	#b(e) {
		if (!e || e.offsetParent === null || !e.checkVisibility({ checkVisibilityCSS: !0 })) return !1;
		let t = e;
		do {
			if (getComputedStyle(t).display === "none" || t.dataset.focus === "false" || t?.disabled) return !1;
			t = t.parentElement;
		} while (t);
		try {
			for (let t = e.ownerDocument.defaultView; t && t !== t.parent;) {
				let e = t.frameElement;
				if (!e) break;
				if (e.getClientRects().length === 0 || f.#x(e)) return !1;
				t = e.ownerDocument.defaultView;
			}
		} catch {}
		return !0;
	}
	static #x(e) {
		let t = e.getBoundingClientRect();
		if (t.width === 0 || t.height === 0) return !1;
		let n = e.ownerDocument.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
		return n !== null && n !== e;
	}
	#S(e) {
		let { add: t, del: n, to: r } = e;
		if (t?.startsWith("dom=")) {
			let n = h.getHtmlElmList(t);
			if (n.el.length === 0 && o(e, "need_err", !0)) throw `HTML内にセレクタ（${n.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
			return n.el.forEach((e) => this.#t.add(e, () => this.#b(e) ? (e.focus(), !0) : !1, () => {})), !1;
		}
		if (n?.startsWith("dom=")) {
			let t = h.getHtmlElmList(n);
			if (t.el.length === 0 && o(e, "need_err", !0)) throw `HTML内にセレクタ（${t.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
			return t.el.forEach((e) => this.#t.remove(e)), !1;
		}
		if (!r) throw "[set_focus] add か to は必須です";
		switch (r) {
			case "null":
				this.#t.blur();
				break;
			case "next":
				this.#t.next();
				break;
			case "prev": this.#t.prev();
		}
		return !1;
	}
	get isSkipping() {
		return g.isSkipping ? !0 : Object.keys(this.#C).some((e) => this.#C[e] === 2);
	}
	#C = {
		Alt: 0,
		Meta: 0,
		Control: 0,
		ArrowDown: 0,
		End: 0,
		Enter: 0,
		Escape: 0,
		" ": 0,
		GoBack: 0
	};
};
export { q as EventMng };

//# sourceMappingURL=EventMng.js.map