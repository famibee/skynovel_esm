import { i as e, m as t, n, o as r, r as i, s as a, t as o, v as s } from "./CmnLib.js";
import { TxtLayer as c } from "./TxtLayer.js";
import { h as l, t as u, y } from "./EventListenerCtn.js";
import { Button as f } from "./Button.js";
import { t as p } from "./SysBase.js";
import { n as m } from "./ConfigBase.js";
import { n as h, t as g } from "./Reading.js";
// src/sn/FocusMng.ts
var _ = class {
	onKey;
	#e = [];
	#t = -1;
	#n = new u();
	constructor(e, t, n = () => {}) {
		this.onKey = n, this.#s = t.isApp ? () => e.focus() : () => globalThis.focus();
	}
	destroy() {
		this.#e = [], this.#t = -1, this.#n.clear();
	}
	add(t, n, r) {
		if (this.#e.findIndex((e) => e.btn === t) >= 0) return;
		let i = () => {
			for (let e = this.#e.length - 1; e >= 0; --e) if (this.#e[e].btn === t) {
				this.#t = e;
				return;
			}
			this.#t = -1;
		};
		if (t instanceof l) {
			t.on("pointerdown", i), this.#e.push({
				btn: t,
				on: n,
				off: r,
				offEvt: () => {
					t.off("pointerdown", i);
				}
			});
			return;
		}
		let a = this.#n.add(t, "focus", i), o = (e) => {}, s = t.localName === "button" || t.localName === "a" || t.localName === "input" && /^(button|submit|reset|image)$/.test(t.type) ? (e) => !e.isTrusted && e.key === "Enter" : (e) => e.key === "Enter", c = t;
		switch (c.type ?? "") {
			case "checkbox":
				o = () => {
					c.click();
				};
				break;
			case "":
				t.querySelectorAll("input[type]").length > 0 && (o = (e) => {
					let n = e.target;
					(!e.isTrusted || n === t || n.type === "radio" && e.key === "Enter") && this.#r(t, n, e.key);
				}, s = () => !1);
				break;
			case "range":
				o = (e) => {
					e.isTrusted || (e.key === "ArrowUp" ? c.stepUp() : c.stepDown());
				};
				break;
			case "select-one":
				o = (e) => {
					e.isTrusted || this.#i(t, e.key);
				};
				break;
			case "text":
			case "textarea": o = (e) => {
				if (e.isTrusted) return;
				let t = (c.selectionStart ?? 0) + (e.key === "ArrowUp" ? -1 : 1);
				t < 0 && (t = 0), c.setSelectionRange(t, t);
			};
		}
		let u = this.#n.add(t, e, (e) => {
			(e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Enter") && (e.stopImmediatePropagation(), this.onKey(), s(e) ? t.dispatchEvent(new MouseEvent("click", { cancelable: !0 })) : o(e));
		}, { passive: !0 });
		t.hasAttribute("tabindex") || (t.tabIndex = 0), this.#e.push({
			btn: t,
			on: n,
			off: r,
			offEvt: () => {
				a(), u();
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
	#o = o.debugLog ? (e) => console.log(`👾 <FocusMng idx:${String(e)} btn:%o`, this.#e[e].btn) : () => {};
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
		return e instanceof l ? !!e.parent : e.isConnected && !!e.ownerDocument.defaultView;
	}
}, 
// src/sn/GamepadMng.ts
v = [
	"",
	"ArrowUp",
	"",
	"ArrowLeft",
	"",
	"ArrowRight",
	"",
	"ArrowDown",
	""
], d = .3, b = .2, x = {
	12: "ArrowUp",
	13: "ArrowDown",
	14: "ArrowLeft",
	15: "ArrowRight"
}, S = class {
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
		let t = this.#n.get(e.index) ?? "", n = function(e, t, n) {
			let r = Math.abs(e) < n ? 0 : Math.sign(e);
			return v[((Math.abs(t) < n ? 0 : Math.sign(t)) + 1) * 3 + (r + 1)] ?? "";
		}(e.axes[0] ?? 0, e.axes[1] ?? 0, t ? b : d);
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
	#s(t, n) {
		let r = this.fcs.getFocus(), i = r instanceof l ? null : r;
		return this.#o.set(t, i), this.#l(i, e, n), i;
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
}, 
// src/sn/HintPos.ts
C = [
	"top",
	"bottom",
	"left",
	"right"
], w = {
	placement: "bottom",
	skid: 0,
	dist: 0
};
function T(e) {
	if (!e) return w;
	let t = JSON.parse(e), n = t.placement?.split("-")[0] ?? "", r = C.includes(n) ? n : w.placement, [i, a] = (t.modifiers?.find((e) => e.name === "offset"))?.options?.offset ?? [w.skid, w.dist];
	return {
		placement: r,
		skid: i,
		dist: a
	};
}
var E = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
function D(e, t, n, r, i = 8) {
	let a = r === "top" || r === "bottom", o = a ? e.x + e.width / 2 : e.y + e.height / 2, s = a ? n.left : n.top, c = a ? t.width : t.height;
	return Math.min(Math.max(o - s - i / 2, 0), Math.max(0, c - i));
}
// src/sn/EventMng.ts
var O = 8, k = 500, A = /^(button|checkbox|color|file|image|radio|range|reset|submit)$/, j = /^(button|image|reset|submit)$/;
function M(e) {
	return e ? e.isContentEditable || e.tagName === "TEXTAREA" || e.closest?.("select") ? !0 : e.tagName === "INPUT" && !A.test(e.type ?? "") : !1;
}
function N(e) {
	return M(e) && !e.readOnly;
}
var P = /^Arrow(Up|Down|Left|Right)$/, F = /^(Arrow(Up|Down|Left|Right)|Home|End|Page(Up|Down))$/, I = {
	checkbox: (e) => e === " ",
	radio: (e) => e === " " || P.test(e),
	range: (e) => F.test(e),
	color: (e) => e === " " || e === "Enter",
	file: (e) => e === " " || e === "Enter"
};
function L(e) {
	return e?.tagName === "INPUT" && (e.type ?? "") in I;
}
function R(e) {
	return !!e?.closest?.("select");
}
function z(e) {
	return N(e) || L(e);
}
function B(e) {
	return e.shiftKey && e.deltaY === 0 ? e.deltaX : Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0;
}
function V(e, t) {
	return t(e) || t(e?.closest?.("label")?.control ?? null);
}
var H = class l {
	cfg;
	hTag;
	appPixi;
	main;
	layMng;
	val;
	scrItr;
	sys;
	#e = new u();
	#t;
	#n = /* @__PURE__ */ new Map([[0, ""], [1, "middle"]]);
	constructor(t, n, i, a, l, u, f, p, m) {
		if (this.cfg = t, this.hTag = n, this.appPixi = i, this.main = a, this.layMng = l, this.val = u, this.scrItr = p, this.sys = m, n.clear_event = (e) => h.clear_event(e), n.event = (e) => this.#D(e), n.set_cancel_skip = () => !1, n.set_focus = (e) => this.#A(e), this.#t = new _(i.view, m, () => {
			g.cancelAutoSkip();
		}), f.setEvtMng(this), p.setOtherObj(this, l), c.setEvtMng(this, m, p), l.setEvtMng(this), g.setFcs(this.#t), m.setFire((e, t) => g.fire(e, t)), o.isDbg) {
			let e = { pause: () => {
				if (!g.isWait) return;
				let e = {};
				p.recodeDesign(e), m.callHook("_enterDesign", e), m.send2Dbg("_enterDesign", e);
			} };
			e.attach = e.stopOnEntry = e.stopOnStep = e.stopOnStepIn = e.stopOnStepOut = e.stopOnBackstep = e.pause, m.addHook((t) => e[t]?.());
		}
		r("\n.sn_hint {\n	position: fixed;\n	background-color: #3c3225;\n	color: white;\n	padding: 4px 8px;\n	border-radius: 4px;\n	font-size: 1.2em;\n	z-index: 10000;\n	pointer-events: none;\n	user-select: none;\n	max-width: 300px;\n	word-break: break-word;\n}\n\n.sn_hint_ar,\n.sn_hint_ar::before {\n	position: absolute;\n	width: 8px;\n	height: 8px;\n	background: inherit;\n}\n.sn_hint_ar {\n	visibility: hidden;\n}\n.sn_hint_ar::before {\n	visibility: visible;\n	content: '';\n	transform: rotate(45deg);\n}\n\n.sn_hint[data-hint-place='top']		> .sn_hint_ar {bottom: -4px;}\n.sn_hint[data-hint-place='bottom']	> .sn_hint_ar {top: -4px;}\n.sn_hint[data-hint-place='left']		> .sn_hint_ar {right: -4px;}\n.sn_hint[data-hint-place='right']	> .sn_hint_ar {left: -4px;}\n"), a.cvs.parentElement?.insertAdjacentHTML("beforeend", "\n<div class=\"sn_hint\" role=\"tooltip\">\n	<span>Dummy</span>\n	<div class=\"sn_hint_ar\"></div>\n</div>"), this.#h = document.querySelector(".sn_hint"), this.#g = this.#h.querySelector("span"), this.#_ = this.#h.querySelector(".sn_hint_ar"), this.#h.hidden = !0, i.stage.interactive = !0, this.#e.add(document, "pointerdown", () => s.unlock(), { capture: !0 }), this.#e.add(document.body, e, (e) => this.#a(e)), this.#e.add(a.cvs, "contextmenu", (e) => {
			let t = this.#c(e) + "rightclick";
			g.fire(t, e, !0), e.preventDefault();
		});
		let v = !1, d = null, b;
		this.#r = () => {
			clearTimeout(b), d = null, v = !1;
		}, this.#e.add(a.cvs, "pointerdown", (e) => {
			this.#r(), e.button !== 2 && (d = {
				x: e.clientX,
				y: e.clientY
			}, b = setTimeout(() => {
				v = !0;
				let t = this.#c(e) + `${this.#n.get(e.button) ?? ""}longpress`;
				g.fire(t, e, !0);
			}, k));
		}), this.#e.add(document, "pointermove", (e) => {
			d && (Math.max(Math.abs(e.clientX - d.x), Math.abs(e.clientY - d.y)) <= O || clearTimeout(b));
		}), this.#e.add(document, "pointercancel", () => this.#r()), this.#e.add(window, "pointerout", () => h.resetFired()), this.#e.add(document, "pointerdown", () => h.resetFired(), { capture: !0 }), this.#e.add(document, "pointerup", (e) => {
			if (!d) return;
			clearTimeout(b);
			let t = e.clientX - d.x, n = e.clientY - d.y;
			d = null;
			let { width: r, height: i } = a.cvs.getBoundingClientRect(), o = (
			// src/sn/Swipe.ts
			function(e, t, n, r) {
				let i = Math.abs(e), a = Math.abs(t), o = Math.max(25, Math.floor(.15 * n)), s = Math.max(25, Math.floor(.15 * r));
				if (i > o && i >= a) return e < 0 ? "swipeleft" : "swiperight";
				if (a > s && a > i) return t < 0 ? "swipeup" : "swipedown";
			})(t, n, r, i);
			if (o) g.fire(this.#c(e) + o, e, !0);
			else if (!v && Math.abs(t) <= O && Math.abs(n) <= O && e.button <= 1) {
				let t = this.#c(e) + `${this.#n.get(e.button) ?? ""}click`;
				g.fire(t, e, !0), h.resetFired();
			}
			v && queueMicrotask(() => {
				v = !1;
			});
		});
		let x = () => u.setVal_Nochk("tmp", "const.sn.navigator.language", navigator.language);
		this.#e.add(globalThis, "languagechange", (e) => {
			x(), g.fire("sn:chgNavLang", e), y();
		}), x();
		let C = (e) => {
			o.isDarkMode = e.matches, u.setVal_Nochk("tmp", "const.sn.isDarkMode", o.isDarkMode);
		}, w = globalThis.matchMedia("(prefers-color-scheme: dark)");
		C(w), this.#e.add(w, "change", (e) => {
			C(e), g.fire("sn:chgDarkMode", e);
		});
		let T = (e, t) => {};
		"WheelEvent" in globalThis && (this.#e.add(a.cvs, "wheel", (e) => this.#l(e), { passive: !0 }), this.#i = (e) => this.#e.add(e, "wheel", (e) => this.#l(e), { passive: !0 }), T = (e, t) => e.add(a.cvs, "wheel", (e) => {
			B(e) <= 0 || (e.stopPropagation(), t(), h.resetFired());
		})), g.init(t, n, a, u, p, l, this, f, T), this.#p = new S(this.#t), this.#p.start(), this.#e.add(document, "keyup", (e) => this.#o(e)), this.#e.add(globalThis, "blur", () => this.#s()), u.defTmp("const.sn.key.alternate", () => this.#j.Alt > 0), u.defTmp("const.sn.key.command", () => this.#j.Meta > 0), u.defTmp("const.sn.key.control", () => this.#j.Control > 0), u.defTmp("const.sn.key.end", () => this.#j.End > 0), u.defTmp("const.sn.key.escape", () => this.#j.Escape > 0), u.defTmp("const.sn.key.back", () => this.#j.GoBack > 0);
	}
	#r = () => {};
	resvFlameEvent(t) {
		let n = [];
		n.push(this.#e.add(t, e, (e) => this.#a(e))), n.push(this.#e.add(t, "keyup", (e) => this.#o(e)));
		let r = t.ownerDocument.defaultView;
		r && n.push(this.#e.add(r, "blur", () => this.#s())), n.push(this.#e.add(t, "contextmenu", (e) => {
			V(e.target, M) ? g.cancelAutoSkip() : (g.fire(this.#c(e) + "rightclick", e, !0), e.preventDefault());
		})), n.push(this.#i(t));
		let a = (e) => {
			let t = this.#c(e) + `${this.#n.get(e.button) ?? ""}click`;
			g.fire(t, e, !0);
		};
		n.push(this.#e.add(t, i, (e) => {
			e.button > 1 || (g.cancelAutoSkip(), e.button === 1 && !V(e.target, z) && a(e));
		}));
		let o = !1;
		return n.push(this.#e.add(t, "click", (e) => {
			o = this.#T(e.target);
		}, { capture: !0 })), n.push(this.#e.add(t, "click", (e) => {
			s.unlock(), e.detail === 0 || e.defaultPrevented || o || V(e.target, z) || (a(e), h.resetFired());
		})), n.push(this.#e.add(t, "pointerup", () => {
			this.#r(), h.resetFired();
		})), n.push(this.#e.add(t, "pointerout", () => h.resetFired())), n.push(this.#e.add(t, "submit", (e) => {
			let t = e.target;
			(e.submitter?.getAttribute("formmethod") || (t.getAttribute("method") ?? "")).toLowerCase() === "dialog" || t.getAttribute("action") || e.submitter?.getAttribute("formaction") || e.preventDefault();
		})), () => {
			for (let e of n) try {
				e();
			} catch {}
		};
	}
	#i = (e) => () => {};
	#a(e) {
		if (e.isComposing) return;
		let t = e.key !== "Escape" && e.isTrusted && (N(e.target) && !R(e.target) ? !0 : ((R(e.target) ? !0 : !L(e.target) || e.altKey || e.ctrlKey || e.metaKey ? !1 : I[e.target.type](e.key)) || function(e) {
			var t;
			if (e.altKey || e.ctrlKey || e.metaKey) return !1;
			let n = (t = e.target)?.tagName === "BUTTON" || t?.tagName === "INPUT" && j.test(t.type ?? "") ? "button" : t?.closest?.("a[href]") ? "link" : "";
			return n !== "" && (e.key === "Enter" || n === "button" && e.key === " ");
		}(e)) && !h.hasScenarioEvt((p.modKey(e) + e.key).toLowerCase()));
		e.key in this.#j && (this.#j[e.key] = e.repeat && !t ? 2 : 1), s.unlock(), t ? g.cancelAutoSkip() : (e.preventDefault(), g.fire(p.modKey(e) + e.key, e, !0));
	}
	#o(e) {
		h.resetFired(), e.isComposing || e.key in this.#j && (this.#j[e.key] = 0);
	}
	#s() {
		setTimeout(() => {
			let e = document.activeElement;
			if (!document.hasFocus() || e?.tagName === "IFRAME" && !e.contentDocument?.body) for (let e of Object.keys(this.#j)) this.#j[e] = 0;
		});
	}
	#c(e) {
		return (e.altKey ? "alt+" : "") + (e.ctrlKey ? "ctrl+" : "") + (e.metaKey ? "meta+" : "") + (e.shiftKey ? "shift+" : "");
	}
	#l(e) {
		if (M(e.target)) {
			g.cancelAutoSkip();
			return;
		}
		let t = B(e);
		if (t === 0) return;
		if (this.#u) {
			this.#d = !0;
			return;
		}
		this.#u = !0, this.#f();
		let n = this.#c(e) + (t > 0 ? "downwheel" : "upwheel");
		g.fire(n, e, !0);
	}
	#u = !1;
	#d = !1;
	#f() {
		setTimeout(() => {
			this.#d ? (this.#d = !1, this.#f()) : this.#u = !1;
		}, 250);
	}
	#p;
	destroy() {
		this.#p.stop();
		for (let e of Array.from(document.getElementsByClassName("sn_hint"))) e.parentElement?.removeChild(e);
		g.destroy(), this.#t.destroy(), this.#y.clear(), this.#w.clear();
		for (let e of this.#b.keys()) this.#x(e);
		this.#e.clear();
	}
	#m(e, t, n) {
		let r = () => this.main.resumeByJumpOrCall(n);
		n.url && h.addUrlEvt(r), h.setEvt2Fnc(e, t, r);
	}
	unButton(e) {
		this.#t.remove(e);
	}
	button(e, t, r, i, s) {
		e.fn || e.label || e.url || this.main.errScript("fnまたはlabelまたはurlは必須です"), e.fn ??= this.scrItr.scriptFn, t.interactive = !0, t.cursor = "pointer";
		let c = e.key?.toLowerCase() ?? " ", l = a(e, "global", !1);
		this.#m(l, c, e), t.on(n, (e) => {
			e.preventDefault?.(), g.fire(c, e, !0);
		});
		let u = e.hint ? () => this.#v(e, t) : () => {}, y = () => {
			r(), this.#h.hidden = !0;
		}, p = () => (u(), i());
		t.on("pointerover", p), t.on("pointerout", () => {
			this.#t.isFocus(t) ? p() : y();
		}), t.on("pointerdown", () => {
			this.#h.hidden = !0;
			let e = this.#t.getFocus();
			s(), e instanceof f && e.normal();
		}), t.on("pointerup", o.isMobile ? y : () => {
			this.#t.isFocus(t) ? p() : y();
		}), this.#t.add(t, p, y);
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
			h.setEvt2Fnc(l, n, () => this.main.resumeByJumpOrCall(r)), t.on("pointerover", (e) => {
				g.isHolding || g.fire(n, e);
			});
		}
		if (e.onleave) {
			let n = c + e.onleave.toLowerCase(), r = {
				fn: e.fn,
				label: e.onleave,
				call: !0,
				key: n
			};
			h.setEvt2Fnc(l, n, () => this.main.resumeByJumpOrCall(r)), t.on("pointerout", (e) => {
				g.isHolding || g.fire(n, e);
			});
		}
	}
	#h;
	#g;
	#_;
	#v(e, n) {
		let r = n instanceof f ? n.getBtnBounds() : n.getBounds(), i;
		if (e[":タグ名"] !== "link") {
			let e = n.parent.parent;
			r.x += e.x, r.y += e.y;
		}
		if (!e.hint) {
			this.#h.hidden = !0;
			return;
		}
		this.#h.style.cssText = e.hint_style ?? "", this.#g.style.cssText = "", this.#g.textContent = e.hint ?? "";
		try {
			i = T(e.hint_opt);
		} catch (n) {
			console.error(t(e, "hint_opt", `dispHint 引数 hint_opt エラー ${n instanceof SyntaxError ? n.message : ""}`));
			return;
		}
		let a = {
			x: this.sys.ofsLeft4elm + r.x * this.sys.cvsScale,
			y: this.sys.ofsTop4elm + r.y * this.sys.cvsScale,
			width: r.width * this.sys.cvsScale,
			height: r.height * this.sys.cvsScale
		};
		this.#h.hidden = !1;
		let o = this.#h.getBoundingClientRect(), s = {
			width: globalThis.innerWidth,
			height: globalThis.innerHeight
		}, c = function(e, t, n, r, i) {
			let a = (n) => {
				switch (n) {
					case "top": return e.y - r - t.height >= 0;
					case "bottom": return e.y + e.height + r + t.height <= i.height;
					case "left": return e.x - r - t.width >= 0;
					case "right": return e.x + e.width + r + t.width <= i.width;
				}
			};
			if (a(n)) return n;
			let o = E[n];
			return a(o) ? o : n;
		}(a, o, i.placement, i.dist, s), l = function(e, t, n) {
			return {
				left: Math.min(Math.max(e.left, 0), Math.max(0, n.width - t.width)),
				top: Math.min(Math.max(e.top, 0), Math.max(0, n.height - t.height))
			};
		}(function(e, t, n, r, i) {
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
		}(a, o, c, i.skid, i.dist), o, s);
		this.#h.style.left = `${String(l.left)}px`, this.#h.style.top = `${String(l.top)}px`, this.#h.dataset.hintPlace = c;
		let u = c === "top" || c === "bottom", y = `${String(D(a, o, l, c))}px`;
		this.#_.style.left = u ? y : "", this.#_.style.top = u ? "" : y;
	}
	hideHint() {
		this.#h.hidden = !0;
	}
	cvsResize() {
		this.hideHint();
	}
	#y = /* @__PURE__ */ new Map();
	#b = /* @__PURE__ */ new Map();
	#x(e) {
		for (let t of this.#b.get(e)?.values() ?? []) clearTimeout(t);
		this.#b.delete(e);
	}
	#S(e, t, n) {
		let r = this.#b.get(e);
		r || this.#b.set(e, r = /* @__PURE__ */ new Map()), clearTimeout(r.get(t)), g.isWait && !g.isLoading ? (r.delete(t), n()) : r.set(t, setTimeout(() => {
			t.isConnected && t.ownerDocument.defaultView && this.#S(e, t, n);
		}, 100));
	}
	#C(e, t) {
		let n = t.closest("label"), r = n?.control;
		if (!r || r === t || !e.contains(r) || r.matches(":disabled")) return !1;
		let i = t.closest("a[href], button, input, select, textarea");
		return !i || !n.contains(i);
	}
	#w = /* @__PURE__ */ new Map();
	#T(e) {
		for (let [t, n] of this.#w) if (h.getEvt2Fnc(t.toLowerCase()) && n.some((t) => t.contains(e))) return !0;
		return !1;
	}
	#E(e) {
		this.#w.delete(e);
		let t = this.#y.get(e);
		if (t) {
			for (let e of t) e();
			this.#y.delete(e);
		}
	}
	#D(t) {
		let n = t.key;
		if (!n) throw "keyは必須です";
		let r = n.toLowerCase(), i = a(t, "call", !1), o = a(t, "global", !1), { fn: s, label: c, url: l } = t;
		if (a(t, "del", !1)) {
			if (s || c || i || l) throw "fn/label/callとdelは同時指定できません";
			return this.#E(n), this.#x(n), h.clear_eventer(n, o, r), !1;
		}
		if (!s && !c && !l) throw "fn,label,url いずれかは必須です";
		if (t.fn ??= this.scrItr.scriptFn, n.startsWith("dom=")) {
			let r = h.getHtmlElmList(n);
			if (r.el.length === 0) {
				if (a(t, "need_err", !0)) throw `HTML内にセレクタ（${r.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
				return !1;
			}
			let i = ["click", e], o = r.el[0];
			switch (o.type ?? "") {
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
			this.#E(n);
			let s = [];
			this.#w.set(n, Array.from(r.el));
			let c = i.length;
			for (let t = 0; t < c; ++t) {
				let a = i[t];
				r.el.forEach((i) => {
					s.push(this.#e.add(i, a, (e) => {
						if (this.layMng.getFrmDisabled(r.id) || a === "keydown" && e.key !== "Enter" || a === "click" && e.isTrusted && o.type === "select-one") return;
						let t = e.target;
						if (a === "click" && this.#C(i, t)) return;
						let s = a === "click" && (t.type === "radio" || t.type === "checkbox") ? t : i, { type: c } = s, l = () => {
							if (this.layMng.getFrmDisabled(r.id) || c === "radio" && !s.checked) return;
							let t = i.dataset;
							for (let [e, n] of Object.entries(t)) this.val.setVal_Nochk("tmp", `sn.event.domdata.${e}`, n);
							g.fire(n, e);
						};
						a === "input" || a === "change" || a === "click" && (c === "radio" || s !== i) ? this.#S(n, s, l) : g.isWait && l();
					})), l && t === 0 && s.push(this.#e.add(i, e, (e) => {
						!e.repeat || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), e.stopImmediatePropagation());
					}, { capture: !0 })), t === 0 && this.#t.add(i, () => this.#O(i) ? (i.focus(), !0) : !1, () => {});
				});
			}
			this.#y.set(n, s);
		}
		return this.#m(o, r, t), !1;
	}
	#O(e) {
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
				if (e.getClientRects().length === 0 || l.#k(e)) return !1;
				t = e.ownerDocument.defaultView;
			}
		} catch {}
		return !0;
	}
	static #k(e) {
		let t = e.getBoundingClientRect();
		if (t.width === 0 || t.height === 0) return !1;
		let n = e.ownerDocument.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
		return n !== null && n !== e;
	}
	#A(e) {
		let { add: t, del: n, to: r } = e;
		if (t?.startsWith("dom=")) {
			let n = h.getHtmlElmList(t);
			if (n.el.length === 0 && a(e, "need_err", !0)) throw `HTML内にセレクタ（${n.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
			return n.el.forEach((e) => this.#t.add(e, () => this.#O(e) ? (e.focus(), !0) : !1, () => {})), !1;
		}
		if (n?.startsWith("dom=")) {
			let t = h.getHtmlElmList(n);
			if (t.el.length === 0 && a(e, "need_err", !0)) throw `HTML内にセレクタ（${t.sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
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
		return g.isSkipping ? !0 : Object.keys(this.#j).some((e) => this.#j[e] === 2);
	}
	#j = {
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
export { H as EventMng };

//# sourceMappingURL=EventMng.js.map