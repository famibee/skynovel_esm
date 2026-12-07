import { n as e } from "./rolldown-runtime.js";
import { t } from "./Layer.js";
import { _ as n, a as r, c as i, f as a, l as o, o as s, s as c, t as l } from "./CmnLib.js";
import { a as u, o as d, r as f, t as p } from "./Reading.js";
import { t as m } from "./SpritesMng.js";
import { _ as h, c as g, h as _, p as v, s as y } from "./EventListenerCtn.js";
import { t as b } from "./RubySpliter.js";
import { Button as x } from "./Button.js";
import { n as S } from "./ConfigBase.js";
// src/sn/Hyphenation.ts
var C = "、。，．）］｝〉」』】〕”〟ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ！？!?‼⁉・ーゝゞヽヾ々", w = "［（｛〈「『【〔“〝", T = "─‥…", E = C, D = (e) => RegExp(`[${e.replaceAll(/[\\\]^-]/g, "\\$&")}]`), O = D(C), k = D(w), A = D(T), j = O, M = class {
	#e = C;
	#t = w;
	#n = T;
	#r = E;
	get 行頭禁則() {
		return this.#e;
	}
	get 行末禁則() {
		return this.#t;
	}
	get 分割禁止() {
		return this.#n;
	}
	get ぶら下げ() {
		return this.#r;
	}
	#i = O;
	#a = k;
	#o = A;
	#s = j;
	break_fixed = !1;
	break_fixed_left = 0;
	break_fixed_top = 0;
	bura = !1;
	lay(e) {
		e.kinsoku_sol && (this.#e = e.kinsoku_sol, this.#i = D(this.#e)), e.kinsoku_eol && (this.#t = e.kinsoku_eol, this.#c(), this.#a = D(this.#t)), e.kinsoku_dns && (this.#n = e.kinsoku_dns, this.#l(), this.#o = D(this.#n)), e.kinsoku_bura && (this.#r = e.kinsoku_bura, this.#c(), this.#l(), this.#s = D(this.#r)), "bura" in e && (this.bura = c(e, "bura", !1)), this.break_fixed = c(e, "break_fixed", this.break_fixed), this.break_fixed_left = o(e, "break_fixed_left", this.break_fixed_left), this.break_fixed_top = o(e, "break_fixed_top", this.break_fixed_top);
	}
	#c() {
		let e = this.#t.length, t = this.#r.length;
		if (e < t) for (let t = 0; t < e; ++t) {
			let e = this.#t[t];
			if (this.#r.includes(e)) throw `禁則の競合があります。文字 ${String(e)} がぶら下げ と 行末禁則 の両方に含まれます`;
		}
		else for (let e = 0; e < t; ++e) {
			let t = this.#r[e];
			if (this.#t.includes(t)) throw `禁則の競合があります。文字 ${String(t)} がぶら下げ と 行末禁則 の両方に含まれます`;
		}
	}
	#l() {
		let e = this.#n.length, t = this.#r.length;
		if (e < t) for (let t = 0; t < e; ++t) {
			let e = this.#n[t];
			if (this.#r.includes(e)) throw `禁則の競合があります。文字 ${String(e)} がぶら下げ と 分割禁止 の両方に含まれます`;
		}
		else for (let e = 0; e < t; ++e) {
			let t = this.#r[e];
			if (this.#n.includes(t)) throw `禁則の競合があります。文字 ${String(t)} がぶら下げ と 分割禁止 の両方に含まれます`;
		}
	}
	reNew(e) {
		e.#u(this.#e, this.#t, this.#n, this.#r), e.break_fixed = this.break_fixed, e.break_fixed_left = this.break_fixed_left, e.break_fixed_top = this.break_fixed_top, e.bura = this.bura;
	}
	#u(e, t, n, r) {
		this.#e !== e && (this.#e = e, this.#i = D(e)), this.#t !== t && (this.#t = t, this.#a = D(t)), this.#n !== n && (this.#n = n, this.#o = D(n)), this.#r !== r && (this.#r = r, this.#s = D(r));
	}
	record() {
		let e = {
			break_fixed: this.break_fixed,
			break_fixed_left: this.break_fixed_left,
			break_fixed_top: this.break_fixed_top,
			bura: this.bura
		};
		return this.#e !== C && (e.行頭禁則 = this.#e), this.#t !== w && (e.行末禁則 = this.#t), this.#n !== T && (e.分割禁止 = this.#n), this.#r !== E && (e.ぶら下げ = this.#r), e;
	}
	playback(e) {
		e && (this.#u(e.行頭禁則 ?? C, e.行末禁則 ?? w, e.分割禁止 ?? T, e.ぶら下げ ?? E), this.break_fixed = e.break_fixed, this.break_fixed_left = e.break_fixed_left, this.break_fixed_top = e.break_fixed_top, this.bura = e.bura);
	}
	hyph(e, t, n, r, i) {
		let a, o = 0, s = 2, c = (t) => (c = () => !1, r === t ? (r > 0 && (e.innerHTML = i.replaceAll("class=\"sn_ch\"", "class=\"sn_ch sn_ch_in_default\"")), !0) : t < 2);
		do {
			if (a = this.#f(e, t), o = a.length, c(o)) break;
			let r = -1e400;
			for (; s < o; ++s) {
				let { elm: e, rect: t, ch: i } = a[s];
				if (e.tagName === "RT") continue;
				let c = n ? t.y : t.x;
				if (r <= c || e.previousElementSibling?.tagName === "SPAN" && e.previousElementSibling?.innerHTML.includes("<br>") || e.parentElement?.previousElementSibling?.tagName === "SPAN" && e.parentElement?.previousElementSibling?.innerHTML.includes("<br>")) {
					r = c, this.break_fixed || (this.break_fixed_left = t.x, this.break_fixed_top = t.y);
					continue;
				}
				let l = this.#d(a, s), { elm: u, rect: d, ch: f } = a[l];
				if (!this.break_fixed) {
					this.break_fixed_left = d.x, this.break_fixed_top = d.y;
					let e = globalThis.getComputedStyle(u), t = parseFloat(e.fontSize);
					n ? this.break_fixed_top += t : this.break_fixed_left += t;
				}
				r = -1e400;
				let p = s, { cont: m, ins: h } = this.bura ? this.hyph_alg_bura(a, l, f, s) : this.hyph_alg(a, l, f, s, i);
				if (s = h, m) continue;
				let g = a[s].elm, _ = g.parentElement, v = document.createElement("br");
				if (_.classList.contains("sn_tx")) _.insertBefore(v, g);
				else {
					let e = _.parentElement;
					e.classList.contains("sn_ch") ? e.parentElement.insertBefore(v, e) : e.insertBefore(v, _);
				}
				s += 2, s < p && (s = p), o = -1;
				break;
			}
		} while (o < 0);
		return [a, o];
	}
	#d(e, t) {
		let n = t - 1, { elm: r } = e[n];
		return r.tagName === "RT" ? n - Array.from(r.textContent).length : n - (r.style.textCombineUpright === "all" ? Array.from(r.textContent).length - 1 : 0);
	}
	#f(e, t) {
		let n = [];
		if (e.nodeType !== e.TEXT_NODE) return Array.from(e.childNodes).map((e) => this.#f(e, t)).flat();
		let r = e.ownerDocument.createRange();
		r.selectNodeContents(e);
		let i = 0, a = r.endOffset;
		for (; i < a;) {
			r.setStart(e, i), r.setEnd(e, ++i);
			let a = r.toString();
			n.push({
				ch: a,
				rect: t(r, a),
				elm: r.startContainer.parentElement
			});
		}
		return r.detach(), n;
	}
	hyph_alg(e, t, n, r, i) {
		let a = r;
		if (!this.#a.test(n)) {
			if (this.#i.test(i)) for (; (a = this.#d(e, a)) >= 0 && this.#i.test(e[a].ch););
			else if (!(n === i && this.#o.test(n))) return {
				cont: !0,
				ins: a + 1
			};
		}
		for (a = t; (a = this.#d(e, a)) >= 0 && this.#a.test(e[a].ch););
		return {
			cont: !1,
			ins: a + 1
		};
	}
	hyph_alg_bura(e, t, n, r) {
		let i = this.#d(e, t), { ch: a } = e[i];
		if (this.#s.test(a) || this.#i.test(a)) {
			let r = t;
			(this.#s.test(n) || this.#i.test(n)) && ++r;
			let i = this.#d(e, r), { ch: a } = e[i], { ch: o } = e[r];
			if (a === o && this.#o.test(o)) return {
				cont: !1,
				ins: i
			};
			if (!this.#a.test(a)) return {
				cont: !1,
				ins: r
			};
			r = i;
			do
				if (!this.#a.test(e[r].ch)) break;
			while ((r = this.#d(e, r)) >= 0);
			return {
				cont: !1,
				ins: r + 1
			};
		}
		let o = this.#d(e, i);
		if (r >= 3) {
			let { ch: t } = e[o];
			if (this.#o.test(a) && t === a) return {
				cont: !1,
				ins: o
			};
			if (this.#a.test(t)) {
				let t = o;
				for (; (t = this.#d(e, t)) >= 0 && this.#a.test(e[t].ch););
				return {
					cont: !1,
					ins: t + 1
				};
			}
		}
		return {
			cont: !1,
			ins: i
		};
	}
};
// src/sn/htm2tx.ts
function N(e, t, n, r, i, a = !0, o, s = !1) {
	let c = {
		mimeType: (e) => {
			let t = m(e).toLowerCase();
			return l()[t] || "";
		},
		dataAsUrl: y,
		isDataUrl: h,
		resolveUrl: g,
		getAndEncode: _,
		escape: (e) => e.replaceAll(/([.*+?^${}()|[\]/\\])/g, "\\$1"),
		asArray: (e) => {
			let t = [], n = e.length;
			for (let r = 0; r < n; ++r) t.push(e[r]);
			return t;
		}
	};
	function l() {
		let e = "application/font-woff", t = "image/jpeg";
		return {
			woff: e,
			woff2: e,
			ttf: "application/font-truetype",
			eot: "application/vnd.ms-fontobject",
			png: "image/png",
			jpg: t,
			jpeg: t,
			gif: "image/gif",
			tiff: "image/tiff",
			svg: "image/svg+xml"
		};
	}
	let u = b(), f = x();
	function p(e) {
		return f.resolveAll(new XMLSerializer().serializeToString(e)).then((t) => {
			let n = document.createElement("style");
			return e.appendChild(n), n.appendChild(document.createTextNode(t)), e;
		});
	}
	function m(e) {
		return /\.([^./]*?)$/g.exec(e)?.[1] ?? "";
	}
	function h(e) {
		return e.search(/^(data:)/) !== -1;
	}
	function g(e, t) {
		let n = document.implementation.createHTMLDocument(), r = n.createElement("base");
		n.head.appendChild(r);
		let i = n.createElement("a");
		return n.body.appendChild(i), r.href = t, i.href = e, i.href;
	}
	function _(e) {
		return new Promise(function(t) {
			let n = new XMLHttpRequest();
			n.onreadystatechange = r, n.ontimeout = i, n.responseType = "blob", n.timeout = 3e4, n.open("GET", e, !0), n.send();
			function r() {
				if (n.readyState !== 4) return;
				if (n.status !== 200) {
					a("cannot fetch resource: " + e + ", status: " + n.status);
					return;
				}
				let r = new FileReader();
				r.onloadend = function() {
					r.result === null ? a("cannot encode resource: " + e) : t(r.result.toString().split(/,/)[1]);
				}, r.readAsDataURL(n.response);
			}
			function i() {
				a("timeout of 30000ms occured while fetching resource: " + e);
			}
			function a(e) {
				console.error(e), t("");
			}
		});
	}
	function y(e, t) {
		return "data:" + t + ";base64," + e;
	}
	function b() {
		let e = /url\(['"]?([^'"]+?)['"]?\)/g;
		return {
			inlineAll: i,
			shouldProcess: t
		};
		function t(t) {
			return t.search(e) !== -1;
		}
		function n(t) {
			let n = [], r;
			for (; r = e.exec(t);) n.push(r[1]);
			return n.filter(function(e) {
				return !c.isDataUrl(e);
			});
		}
		function r(e, t, n, r) {
			return Promise.resolve(t).then((e) => n ? c.resolveUrl(e, n) : e).then(r || c.getAndEncode).then((e) => c.dataAsUrl(e, c.mimeType(t))).then((n) => e.replace(i(t), "$1" + n + "$3"));
			function i(e) {
				return RegExp("(url\\(['\"]?)(" + c.escape(e) + ")(['\"]?\\))", "g");
			}
		}
		function i(e, i, a) {
			return o() ? Promise.resolve(e) : Promise.resolve(e).then(n).then((t) => {
				let n = Promise.resolve(e);
				for (let e of t) n = n.then((t) => r(t, e, i, a));
				return n;
			});
			function o() {
				return !t(e);
			}
		}
	}
	function x() {
		return {
			resolveAll: e,
			impl: { readAll: t }
		};
		function e(e) {
			return t().then((t) => Promise.allSettled(t.filter((t) => e.includes(t.family())).map((e) => e.resolve()))).then((e) => e.map((e) => e.status === "fulfilled" ? String(e.value) : "").join("\n"));
		}
		function t() {
			return Promise.resolve(c.asArray(document.styleSheets)).then(t).then(e).then((e) => e.map(n));
			function e(e) {
				return e.filter((e) => e.type === CSSRule.FONT_FACE_RULE).filter((e) => u.shouldProcess(e.style.getPropertyValue("src")));
			}
			function t(e) {
				let t = [];
				for (let n of e) try {
					if (n.href) continue;
					c.asArray(n.cssRules || []).forEach(t.push.bind(t));
				} catch (e) {
					console.error("Error while reading CSS rules from " + n.href, String(e));
				}
				return t;
			}
			function n(e) {
				return {
					resolve: function() {
						let t = (e.parentStyleSheet || {}).href;
						return u.inlineAll(e.cssText, t);
					},
					family() {
						return String(e.style.getPropertyValue("font-family")).replaceAll(/^["']|["']$/g, "");
					}
				};
			}
		}
	}
	let S = t.cloneNode(!0);
	S.style.padding = "0px", S.style.paddingRight = r + "px", S.style.paddingTop = i + "px", S.style.left = "0px", S.style.top = "0px", S.style.transform = "", S.style.width = n.$width - n.pad_left - n.pad_right + "px", S.style.height = n.$height - n.pad_top - n.pad_bottom + "px", t.hidden = a;
	let C = (e) => Promise.resolve(S.cloneNode(!0)).then((t) => e ? p(t) : t).then((e) => {
		e.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
		let t = new Image();
		return t.src = `data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="${String(n.$width)}px" height="${String(n.$height)}px"><foreignObject x="0" y="0" width="100%" height="100%">${new XMLSerializer().serializeToString(e).replaceAll("%", "%25").replaceAll("#", "%23").replaceAll("\n", "%0A")}</foreignObject></svg>`, new Promise((e, n) => {
			t.onload = () => e(t), t.onerror = () => n(/* @__PURE__ */ Error("文字の画像化に失敗しました"));
		});
	}).then((e) => new Promise((t) => setTimeout(() => t(e), 100))).then((e) => {
		let t = document.createElement("canvas");
		return t.width = n.$width, t.height = n.$height, t.getContext("2d").drawImage(e, 0, 0), t;
	}), w = (e) => !!S.textContent?.trim() && e.width > 0 && e.height > 0 && e.getContext("2d").getImageData(0, 0, e.width, e.height).data.every((e, t) => t % 4 != 3 || e === 0);
	(s ? C(!0).then((e) => w(e) ? C(!1) : e).catch(() => C(!1)) : C(!1)).then((t) => e(v.from(t))).catch((e) => {
		d.myTrace(`goTxt() = ${String(e)}`), o?.();
	});
}
// src/sn/TxtStage.ts
var P = class e extends _ {
	ctn;
	canFocus;
	sys;
	static #e;
	static #t;
	static init(t, n) {
		e.#e = t, e.#t = n;
	}
	static #n = /* @__PURE__ */ new Set();
	static #r;
	static #i;
	static setEvtMng(t, n) {
		e.#r = t, e.#i = n;
	}
	static #a = /* @__PURE__ */ new Set();
	static destroy() {
		for (let t of e.#a) t();
		for (let t of e.#n) t.kill();
		e.#n.clear(), e.#O = Object.create(null), e.#A = Object.create(null), e.delBreak();
	}
	#o = document.createElement("span");
	#s = new _();
	#c = new g();
	static #l = {
		"background-color": 0,
		"border-bottom-width": 0,
		"border-left-width": 0,
		"border-right-width": 0,
		"border-top-width": 0,
		"margin-bottom": 0,
		"margin-left": 0,
		"margin-right": 0,
		"margin-top": 0
	};
	#u = new M();
	noticeCompTxt = () => {};
	#d;
	constructor(t, n, i) {
		super(), this.ctn = t, this.canFocus = n, this.sys = i, this.#o.classList.add("sn_tx"), this.#o.style.position = "absolute", e.#t.view.parentElement.appendChild(this.#o), this.addChild(this.#s), this.addChild(this.#c), this.#c.name = "grpDbgMasume";
		let a = l.debugLog ? ({ ch: e, rect: { x: t, y: n, width: r, height: i } }) => console.log(`🍌 masume ch:${e} x:${String(t)} y:${String(n)} w:${String(r)} h:${String(i)}`) : () => {};
		this.#d = e.#e.oCfg.debug.masume ? (e) => {
			a(e);
			let { x: t, y: n, width: r, height: i } = e.rect;
			this.#c.beginFill(6737151, .5).lineStyle(2, 0xff3300, 1).drawRect(t, n, r, i).endFill();
		} : () => {}, this.noticeCompTxt = i.isApp && e.#e.oCfg.debug.dumpHtm ? () => {
			p.notifyEndProc(r);
			let n = this.#o.innerHTML;
			if (n === "") return;
			let { fn: a, ln: o } = e.#i.nowScrFnLn(), s = `dumpHtm ${t.name.slice(0, -7).replaceAll(":", "=")}(fn=${a} line=${String(o)})`;
			i.outputFile(i.path_downloads + s + ".htm", `<!doctype html><html><head><meta charset=utf-8><title>${s}</title>
<h1>${s}</h1>${n.replaceAll(/ class="sn_ch"|animation-delay: \d+ms; ?| data-add="{&quot;ch_in_style&quot;:&quot;default&quot;, &quot;ch_out_style&quot;:&quot;default&quot;}"/g, "").replaceAll(" style=\"\"", "").replaceAll(/(<\/?ruby>)/g, "\n$1\n").replaceAll(/<(br|\/span)>/g, "<$1>\n")}`);
		} : () => p.notifyEndProc(r);
	}
	#f = {
		fontsize: 24,
		$width: 0,
		$height: 0,
		pad_left: 0,
		pad_right: 0,
		pad_top: 0,
		pad_bottom: 0
	};
	lay(t) {
		let n = this.#o.style;
		if ("style" in t) {
			if (t.style) {
				let r = document.createElement("span");
				r.style.cssText = t.style;
				let i = r.style.length;
				for (let t = 0; t < i; ++t) {
					let i = r.style[t];
					i in e.#l ? d.myTrace(`${String(i)}は指定できません`, "W") : n[i] = r.style[i];
				}
				!r.style.opacity && "alpha" in t && (n.opacity = String(this.ctn.alpha));
			} else this.#o.style.cssText = "";
		} else "alpha" in t && (n.opacity = String(this.ctn.alpha));
		if ("width" in t && (n.width = String(t.width ?? "0") + "px"), "height" in t && (n.height = String(t.height ?? "0") + "px"), "pl" in t && (n.paddingLeft = String(t.pl ?? "0") + "px"), "pr" in t && (n.paddingRight = String(t.pr ?? "0") + "px"), "pt" in t && (n.paddingTop = String(t.pt ?? "0") + "px"), "pb" in t && (n.paddingBottom = String(t.pb ?? "0") + "px"), this.#u.lay(t), this.#m(), this.#g = this.ctn.position.x, n.transformOrigin = `${String(this.ctn.pivot.x)}px ${String(this.ctn.pivot.y)}px`, this.cvsResize(), n.display = this.ctn.visible ? "inline" : "none", ":redraw" in t && this.#S > 0) {
			let e = [this.#o.innerHTML.replaceAll(/(animation-delay: )\d+ms/g, "$10ms"), "<span class='sn_ch' data-add='{\"ch_in_style\":\"default\"}'>&emsp;</span>"];
			this.#L(), this.goTxt(e, !0);
		}
	}
	#p = 0;
	#m() {
		let e = this.#o.style, t = parseFloat(e.fontSize || "0");
		this.#f.fontsize = t, this.#f.pad_left = parseFloat(e.paddingLeft || "0"), this.#f.pad_right = parseFloat(e.paddingRight || "0"), this.#f.pad_top = parseFloat(e.paddingTop || "0"), this.#f.pad_bottom = parseFloat(e.paddingBottom || "0"), this.#f.$width = parseFloat(e.width || "0"), this.#f.$height = parseFloat(e.height || "0"), this.position.set(this.#f.pad_left, this.#f.pad_top), this.#_ = e.writingMode === "vertical-rl", this.#v = 0, this.#y = 0;
		let n = e.lineHeight ?? "0";
		this.#p = this.#_ ? 0 : (n.endsWith("px") ? parseFloat(n) : t * parseFloat(n) - t) / 2;
	}
	cvsResize() {
		let e = this.#o.style, t = this.sys.cvsScale;
		e.left = `${String(this.sys.ofsLeft4elm + this.#g * t)}px`, e.top = `${String(this.sys.ofsTop4elm + this.ctn.position.y * t)}px`, e.transform = `rotate(${String(this.ctn.angle)}deg) scale(${String(this.ctn.scale.x * t)}, ${String(this.ctn.scale.y * t)})`, this.#h && (e.zIndex = this.#h);
	}
	#h = "";
	setDomZ(e) {
		this.#h = String(e), this.#o.style.zIndex = this.#h;
	}
	#g = 0;
	#_ = !1;
	get tategaki() {
		return this.#_;
	}
	#v = 0;
	#y = 0;
	get infTL() {
		return this.#f;
	}
	get getWidth() {
		return this.#f.$width;
	}
	get getHeight() {
		return this.#f.$height;
	}
	setMySize(e, t) {
		this.#f.$width = e, this.#f.$height = t, this.#o.style.width = String(this.#f.$width) + "px", this.#o.style.height = String(this.#f.$height) + "px";
	}
	#b = [];
	goTxt(e, t) {
		let n = () => this.#w(e, t);
		this.#b.push(n) === 1 && n();
	}
	#x = [];
	#S = 0;
	static #C = "<span class='sn_ch sn_ch_last'>&emsp;</span>";
	#w(t, n) {
		e.#M.visible = !1;
		let r = this.#x.length, i = "";
		if (r === 0) {
			if (e.#e.oCfg.debug.masume && (l.debugLog && console.log(`🍌 masume ${this.name} v:${String(this.visible)} l:${String(this.x)} t:${String(this.y)} a:${String(this.alpha)} pl:${String(this.#f.pad_left)} pr:${String(this.#f.pad_right)} pt:${String(this.#f.pad_top)} pb:${String(this.#f.pad_bottom)} w:${String(this.#f.$width)} h:${String(this.#f.$height)}`), this.#c.clear().beginFill(3407616, .2).lineStyle(1, 3407616, 1).drawRect(-this.#f.pad_left, -this.#f.pad_top, this.#f.$width, this.#f.$height).endFill().beginFill(13311, .2).lineStyle(2, 13311, 1).drawRect(0, 0, this.#f.$width - this.#f.pad_left - this.#f.pad_right, this.#f.$height - this.#f.pad_top - this.#f.pad_bottom).endFill()), this.#o.innerHTML = [...t].join("").replaceAll(/[\n\t]/g, "") + e.#C, !this.#u.break_fixed) {
				let e = globalThis.getComputedStyle(this.#o), t = parseFloat(e.fontSize);
				this.#_ ? (this.#u.break_fixed_left = (this.#f.$width - this.#f.pad_left - this.#f.pad_right - t * 1.5) * this.sys.cvsScale, this.#u.break_fixed_top = 0) : (this.#u.break_fixed_left = 0, this.#u.break_fixed_top = t / 2 * this.sys.cvsScale);
			}
		} else i = this.#o.innerHTML, --r, this.#o.getElementsByClassName("sn_ch_last").item(0)?.remove(), this.#o.querySelectorAll(":scope > br").forEach((e) => e.remove()), this.#o.insertAdjacentHTML("beforeend", t.slice(this.#S).join("").replaceAll(/[\n\t]/g, "") + e.#C);
		this.#o.querySelectorAll(".sn_ch:has(> ruby)").forEach((e) => {
			e.style.background = "";
		}), this.#S = t.length;
		let a = this.sys.cvsScale, o = this.#o.getBoundingClientRect(), s = o.left + this.#f.pad_left, u = o.top + this.#f.pad_top, d;
		if (a === 1) d = (e, t) => {
			let n = e.getBoundingClientRect();
			return new h(n.left - s, n.top - u, n.width, n.height + ("gjqy".includes(t) ? this.#p : 0));
		};
		else {
			let e = this.sys.ofsPadLeft_Dom2PIXI + o.left * (1 - a), t = this.sys.ofsPadTop_Dom2PIXI + o.top * (1 - a);
			d = (n, r) => {
				let i = n.getBoundingClientRect();
				return new h((i.left - e) / a - s, (i.top - t) / a - u, i.width / a, (i.height + ("gjqy".includes(r) ? this.#p : 0)) / a);
			};
		}
		let [p, g] = this.#u.hyph(this.#o, d, this.#_, r, i);
		this.#x = p;
		let v = f.ease(this.#P);
		for (let t = r; t < g; ++t) {
			let n = this.#x[t], { elm: { dataset: r, parentElement: i }, rect: a } = n, o = JSON.parse(r.arg ?? "{\"delay\": 0}"), s = JSON.parse(r.add ?? "{}"), l = e.#O[s.ch_in_style];
			if (this.#d(n), r.cmd === "grp") {
				let e = new _();
				this.#s.addChild(e), new m(o.pic, e, (t) => {
					this.#E(e, o, s, a, v, l ?? {}), e.parent || e.removeChild(t);
				});
			}
			if (r.lnk) {
				let n = i.closest("[data-arg]"), r = JSON.parse(n.dataset.arg ?? "{}");
				r.key = `lnk=[${String(t)}] ` + this.name;
				let o = new y();
				this.#E(o, r, s, a, v, l ?? {});
				let u = r.style ?? "", d = u + (r.style_hover ?? ""), f = u + (r.style_clicked ?? ""), p = r.r_style ?? "", m = p + (r.r_style_hover ?? ""), h = p + (r.r_style_clicked ?? ""), g = Array.from(n.getElementsByTagName("rt"));
				for (let e of g) e.dataset.st_r_bk = e.style.cssText;
				let _ = n.style.cssText, b = (e, t) => {
					n.style.cssText = _ + e;
					for (let e of g) e.style.cssText = e.dataset.st_r_bk + t;
				};
				c(r, "enabled", !0) ? e.#r.button(r, o, () => b(u, p), () => this.canFocus() ? (b(d, m), !0) : !1, () => b(f, h)) : b(u + (r.style_disable ?? "color: gray;"), p + (r.r_style_disable ?? "color: gray;")), this.#s.addChild(o);
			}
		}
		let b = Array.from(this.#o.getElementsByClassName("sn_ch_yet"));
		this.#T = () => {
			this.#T = () => !1;
			for (let e of b) e.className = "sn_ch";
			e.#M.position.set(this.#u.break_fixed_left, this.#u.break_fixed_top), e.#M.visible = !0, this.noticeCompTxt();
			let t = this.#b.shift();
			return this.#b.length > 0 && t(), !0;
		};
		for (let e of b) e.className = e.className.replace("sn_ch_yet sn", "go");
		r > 0 && ++r;
		let x;
		for (let e = g - 2; e >= 0; --e) {
			let { elm: t } = this.#x[e];
			if (t.tagName === "SPAN") {
				x = t.parentElement?.tagName === "RUBY" ? t.parentElement.parentElement ?? t : t;
				break;
			}
		}
		if (!x || n || r === g) {
			this.#T();
			return;
		}
		let S = () => {
			x.removeEventListener("animationend", S), this.#T();
		};
		x.addEventListener("animationend", S, {
			once: !0,
			signal: this.#I.signal
		});
	}
	#T = () => !1;
	#E(t, n, r, i, a, o) {
		t.alpha = 0, n.x && (i.x = n.x.startsWith("=") ? i.x + parseInt(n.x.slice(1)) : parseInt(n.x)), n.y && (i.y = n.y.startsWith("=") ? i.y + parseInt(n.y.slice(1)) : parseInt(n.y)), n.width && (i.width = parseInt(n.width)), n.height && (i.height = parseInt(n.height)), t.width = i.width, t.height = i.height, o.x ? t.position.set(o.x.startsWith("=") ? i.x + t.width * o.nx : o.nx, o.y.startsWith("=") ? i.y + t.height * o.ny : o.ny) : t.position.set(i.x, i.y);
		let s = new u(t).to({
			alpha: 1,
			x: i.x,
			y: i.y,
			width: i.width,
			height: i.height,
			angle: 0
		}, (n.wait || o.wait) ?? 0).easing(a).delay((r.wait ?? 0) + (n.delay ?? 0)).onComplete(() => {
			c.tw = void 0;
		}).start();
		e.#n.add(s);
		let c = {
			sp: t,
			tw: s
		};
		this.#D.push(c);
	}
	#D = [];
	skipChIn() {
		let e = this.#T();
		for (let t of this.#D) t.tw && (t.tw.stop().end(), e = !0);
		return this.#D = [], e;
	}
	static #O = Object.create(null);
	static #k = /[{\s.,*{]/;
	static initChStyle() {
		e.#O = Object.create(null), e.#A = Object.create(null);
	}
	static getChInStyle(t) {
		return e.#O[t];
	}
	static ch_in_style(t) {
		return e.#j(t, e.#O, !0);
	}
	static #A = Object.create(null);
	static getChOutStyle(t) {
		return e.#A[t];
	}
	static ch_out_style(t) {
		return e.#j(t, e.#A, !1);
	}
	static #j(t, n, r) {
		let { name: i } = t;
		if (!i) throw "nameは必須です";
		if (e.#k.test(i)) throw `name【${i}】に使えない文字が含まれます`;
		if (i in n) throw `name【${i}】はすでにあります`;
		let a = String(t.x ?? "=0"), s = String(t.y ?? "=0");
		return n[i] = {
			wait: o(t, "wait", 500),
			alpha: o(t, "alpha", 0),
			x: a,
			y: s,
			nx: parseFloat(a.at(0) === "=" ? a.slice(1) : a),
			ny: parseFloat(s.at(0) === "=" ? s.slice(1) : s),
			scale_x: o(t, "scale_x", 1),
			scale_y: o(t, "scale_y", 1),
			rotate: o(t, "rotate", 0),
			join: c(t, "join", r),
			ease: t.ease ?? "ease-out"
		};
	}
	static #M = new _();
	static #N = new m();
	dispBreak(t) {
		e.delBreak();
		let n = e.#M;
		n.visible = !1, this.addChild(n), e.#N.destroy(), e.#N = new m(t.pic, n, (e) => {
			n.parent ? (e.x = o(t, "x", 0), e.y = o(t, "y", 0), e.width = o(t, "width", this.#f.fontsize), e.height = o(t, "height", this.#f.fontsize)) : n.removeChild(e);
		});
	}
	static delBreak() {
		let t = e.#M;
		t.parent?.removeChild(t), e.#N.destroy();
	}
	#P = "Quadratic.Out";
	#F = "Quadratic.Out";
	#I = new AbortController();
	#L() {
		this.#c.clear(), this.#x = [], this.#S = 0, this.#b = [], this.#I.abort(), this.#I = new AbortController(), this.skipChIn();
		let t = document.createElement("span");
		t.style.cssText = this.#o.style.cssText, t.classList.value = this.#o.classList.value;
		let n = this.#o, r = Array.from(n.getElementsByClassName("sn_ch"));
		n.parentElement.insertBefore(t, n);
		let i = 0, a = 0;
		r.forEach((t) => {
			let n = JSON.parse(t.dataset.add ?? t.children[0]?.getAttribute("data-add") ?? t.children[0]?.children[0]?.getAttribute("data-add") ?? "{}");
			if (!n.ch_out_style) return;
			let r = e.#A[n.ch_out_style];
			r && (r.wait === 0 ? t.style.display = "none" : (i += r.wait, r.join || (t.style.animationDelay = "0ms"), a = Math.max(a, parseFloat(t.style.animationDelay || "0") + r.wait), t.classList.add(`go_ch_out_${String(n.ch_out_style)}`)));
		});
		let o = () => {
			n.parentElement.removeChild(n);
			for (let t of this.#s.removeChildren()) t instanceof _ && e.#r.unButton(t), t.destroy();
		};
		if (i === 0) this.#o.textContent = "", this.#o = document.createElement("span"), o();
		else {
			let t = n.lastElementChild;
			if (t) {
				let n = () => {
					t.removeEventListener("animationend", n), clearTimeout(r), e.#a.delete(n) && o();
				};
				t.addEventListener("animationend", n);
				let r = setTimeout(n, a + 1e3);
				e.#a.add(n);
			} else o();
		}
		this.#o = t;
	}
	reNew() {
		this.#L();
		let t = new e(this.ctn, this.canFocus, this.sys);
		return t.#f = this.#f, t.#o.style.cssText = this.#o.style.cssText, t.#g = this.#g, t.#h = this.#h, t.name = this.name, t.#m(), t.#R = this.#R, t.#P = this.#P, t.#F = this.#F, this.#u.reNew(t.#u), this.destroy(), t;
	}
	#R = void 0;
	record() {
		return {
			infTL: this.#f,
			cssText: this.#o.style.cssText,
			left: this.#g,
			ch_filter: this.#R,
			fi_easing: this.#P,
			fo_easing: this.#F,
			hyph: this.#u.record()
		};
	}
	playback(e) {
		this.#f = e.infTL, this.position.set(this.#f.pad_left, this.#f.pad_top), this.#o.style.cssText = e.cssText, this.#g = e.left, this.#m(), this.#R = e.ch_filter, this.#P = e.fi_easing, this.#F = e.fo_easing, this.#u.playback(e.hyph);
	}
	get cssText() {
		return this.#o.style.cssText;
	}
	set cssText(e) {
		this.#o.style.cssText = e;
	}
	#z = void 0;
	snapshot(e, t) {
		N((n) => {
			this.#z = y.from(n), this.#z.y -= this.#y, this.#s.addChild(this.#z), e.render(this.#z, { clear: !1 }), t();
		}, this.#o, this.#f, this.#v, this.#y, !1, t, e.width >= l.stageW && e.height >= l.stageH);
	}
	snapshot_end() {
		this.#z &&= (this.#z.destroyed || this.#z.destroy({
			texture: !0,
			baseTexture: !0
		}), void 0);
	}
	makeDesignCast(e) {}
	showDesignCast() {}
	dump() {
		let e = [], t = this.#o.style, n = t.length;
		for (let r = 0; r < n; ++r) {
			let n = t[r];
			e.push(`"${String(n)}":"${t[n].replaceAll(/(["\\])/g, "\\$1")}"`);
		}
		return `"txt":"${this.#o.textContent.replaceAll(/(["\\])/g, "\\$1")}", "style":{${e.join(",")}}`;
	}
	destroy() {
		e.delBreak(), this.#o.parentElement.removeChild(this.#o), this.#o = document.createElement("span"), this.removeChild(this.#s), this.removeChild(this.#c), this.#c.clear(), this.#d = () => {}, this.#b = [], this.#x = [], this.#S = 0, this.#D = [], this.#I.abort(), this.#R = void 0, super.destroy();
	}
}, F = /* @__PURE__ */ e({ TxtLayer: () => I }), I = class e extends t {
	static #e;
	static #t;
	static #n;
	static #r;
	static init(e, t, n, r, i, o) {
		this.#e = e, P.init(e, o), this.#t = n, this.#r = r, this.#n = i, n.setDoRecProc((e) => this.chgDoRec(e)), t.autowc = (e) => this.#p(e), t.autowc({
			enabled: !1,
			text: "",
			time: 0
		}), t.ch_in_style = (e) => this.#o(e), t.ch_out_style = (e) => this.#s(e), P.initChStyle(), a(), s(e.matchPath(".+", S.FONT).flatMap((e) => Object.values(e).map((e) => `
@font-face {
	font-family: '${String(e)}';
	src: url('${this.#e.searchPath(String(e), S.FONT)}');
}
`)).join("") + "\n.sn_tx {\n	pointer-events: none;\n	user-select: none;\n	-webkit-touch-callout: none;\n	box-sizing: border-box;\n}\n.sn_ch {\n	position: relative;\n	display: inline-block;\n}\n"), this.#o({
			name: "default",
			wait: 500,
			alpha: 0,
			x: "=0.3",
			y: "=0",
			scale_x: 1,
			scale_y: 1,
			rotate: 0,
			join: !0,
			ease: "ease-out"
		}), this.#s({
			name: "default",
			wait: 0,
			alpha: 0,
			x: "=0",
			y: "=0",
			scale_x: 1,
			scale_y: 1,
			rotate: 0,
			join: !1,
			ease: "ease-out"
		});
	}
	static #i(e) {
		return e.replaceAll("'", "&#39;");
	}
	static #a(e, t) {
		return e.startsWith("=") ? `${String(t * 100)}%` : `${String(t)}px`;
	}
	static #o(t) {
		let { x: n, y: r, nx: i, ny: a, alpha: o, wait: c, ease: l, rotate: u, scale_x: d, scale_y: f } = P.ch_in_style(t), p = e.#a(n, i), m = e.#a(r, a), { name: h = "" } = t;
		return s(`
.sn_ch_in_${h} {
	position: relative;
	display: inline-block;
}
.go_ch_in_${h} {
	opacity: ${String(o)};
	position: relative;
	display: inline-block;
	animation: sn_ch_in_${h} ${String(c)}ms ${l} 0s both;
}
@keyframes sn_ch_in_${h} {
	from {transform: rotate(${String(u)}deg) scale(${String(d)}, ${String(f)}) translate(${p}, ${m})}
	to {opacity: 1; transform: none;}
}
`), !1;
	}
	static #s(t) {
		let { x: n, y: r, nx: i, ny: a, alpha: o, wait: c, ease: l, rotate: u, scale_x: d, scale_y: f } = P.ch_out_style(t), p = e.#a(n, i), m = e.#a(r, a), { name: h = "" } = t;
		return s(`
.go_ch_out_${h} {
	position: relative;
	display: inline-block;
	animation: go_ch_out_${h} ${String(c)}ms ${l} 0s both;
}
@keyframes go_ch_out_${h} {
	to {
		opacity: ${String(o)};
		transform: rotate(${String(u)}deg) scale(${String(d)}, ${String(f)}) translate(${p}, ${m});
	}
`), !1;
	}
	static #c = 10;
	static set msecChWait(t) {
		e.#c = t;
	}
	static get msecChWait() {
		return e.#c;
	}
	static #l;
	static #u;
	static setEvtMng(e, t, n) {
		this.#l = e, this.#u = t, P.setEvtMng(e, n);
	}
	static #d = !1;
	static #f = {};
	static #p(e) {
		this.#d = c(e, "enabled", this.#d), this.#t.setVal_Nochk("save", "const.sn.autowc.enabled", this.#d);
		let { text: t } = e;
		if ("text" in e != "time" in e) throw "[autowc] textとtimeは同時指定必須です";
		if (!("text" in e)) return !1;
		if (this.#t.setVal_Nochk("save", "const.sn.autowc.text", t), !t) return this.#t.setVal_Nochk("save", "const.sn.autowc.time", ""), !1;
		let r = t.length;
		if (this.#d && r === 0) throw "[autowc] enabled === false かつ text === \"\" は許されません";
		let i = String(e.time).split(",");
		if (i.length !== r) throw "[autowc] text文字数とtimeに記述された待ち時間（コンマ区切り）は同数にして下さい";
		this.#f = {};
		for (let e = 0; e < r; ++e) this.#f[t[e]] = n(i[e]);
		return this.#t.setVal_Nochk("save", "const.sn.autowc.time", e.time), !1;
	}
	#m = 0;
	#h = 0;
	#g = !1;
	#_ = void 0;
	#v = "";
	#y = new P(this.ctn, () => this.canFocus(), e.#u);
	#b = new b();
	#x = document.createElement("span");
	static #S = {
		"text-align": 0,
		"text-align-last": 0,
		height: 0,
		width: 0,
		"padding-left": 0,
		"padding-right": 0,
		"padding-top": 0,
		"padding-bottom": 0
	};
	#C = new _();
	constructor() {
		super(), this.ctn.addChild(this.#y), this.#b.init(this.#W), this.ctn.addChild(this.#C), this.#C.name = "cntBtn", this.lay({
			style: `width: ${String(l.stageW)}px; height: ${String(l.stageH)}px; font-family: 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif; color: white; font-size: 24px; line-height: 1.5; padding: 16px;`,
			in_style: "default",
			out_style: "default",
			back_clear: "true"
		});
	}
	destroy() {
		this.#_ &&= (this.ctn.removeChild(this.#_).destroy(), void 0), e.#r.pagebreak(), this.#y.destroy();
	}
	static destroy() {
		this.#d = !1, this.#f = {}, this.#R = (e) => e;
	}
	set name(e) {
		this.name_ = e, this.#y.name = e;
	}
	get name() {
		return this.name_;
	}
	cvsResize() {
		this.#y.cvsResize();
	}
	setDomZ(e) {
		this.#y.setDomZ(e);
	}
	cvsResizeChildren() {
		for (let e of this.#C.children) e.cvsResize();
	}
	procSetX(e) {
		this.#y.lay({ x: e });
	}
	procSetY(e) {
		this.#y.lay({ y: e });
	}
	lay(n) {
		if (super.lay(n), t.setXY(this.ctn, n, this.ctn), n[":id_tag"] = this.name_.slice(0, -7), b.setting(n), this.#N(n), this.#y.lay(n), "r_align" in n && (this.#V = n.r_align ?? ""), this.#z = l.isSafari ? this.#y.tategaki ? (e, t) => `text-align: start; height: ${String(t)}em; padding-top: ${e}; padding-bottom: ${e};` : (e, t) => `text-align: start; width: ${String(t)}em; padding-left: ${e}; padding-right: ${e};` : this.#y.tategaki ? (e) => `text-align: justify; text-align-last: justify; padding-top: ${e}; padding-bottom: ${e};` : (e) => `text-align: justify; text-align-last: justify; padding-left: ${e}; padding-right: ${e};`, l.isFirefox && (this.#B = this.#H), "r_style" in n) {
			if (n.r_style) {
				let t = document.createElement("span");
				t.style.cssText = n.r_style;
				let r = t.style.length, i = this.#x.style;
				for (let n = 0; n < r; ++n) {
					let r = t.style[n];
					if (r in e.#S) {
						d.myTrace(`${String(r)}は指定できません`, "W");
						continue;
					}
					let a = t.style[r];
					a && (i[r] = a);
				}
			} else this.#x.style.cssText = "";
		}
		if ("alpha" in n) for (let e of this.#C.children) e.alpha = this.ctn.alpha;
		this.#w(n), this.#D(n);
		let r = p.procID + `TxtLayer lay name:${this.name_}`, i = this.#A(n, (e) => {
			e && p.endProc(r);
		});
		return i && p.beginProc(r), i;
	}
	#w(e) {
		let { in_style: t } = e;
		if (!t) return;
		let n = P.getChInStyle(t);
		if (!n) throw `存在しないin_style【${t}】です`;
		this.#T = t, this.#E = n.join;
	}
	#T = "";
	#E = !0;
	get width() {
		return this.#y.getWidth;
	}
	get height() {
		return this.#y.getHeight;
	}
	#D(e) {
		let { out_style: t } = e;
		if (t) {
			if (!P.getChOutStyle(t)) throw `存在しないout_style【${t}】です`;
			this.#O = t;
		}
	}
	#O = "";
	#k = new m();
	#A(t, n) {
		if ("back_clear" in t) return c(t, "back_clear", !1) && (this.#m = 0, this.#h = 0, this.#g = !1, this.#v = "", this.#j()), n(!1), !1;
		this.#h = o(t, "b_alpha", this.#h), this.#g = c(t, "b_alpha_isfixed", this.#g);
		let r = (this.#g ? 1 : Number(e.#t.getVal("sys:TextLayer.Back.Alpha"))) * this.#h;
		if (t.b_pic) {
			if (this.#v !== t.b_pic) return this.#v = t.b_pic, this.#_ && (this.ctn.removeChild(this.#_), this.#_.destroy()), this.#k = new m(this.#v, this.ctn, (e) => {
				this.#_ = e, e.name = "back(pic)", e.visible = r > 0, e.alpha = r, this.#y.setMySize(e.width, e.height), this.ctn.setChildIndex(e, 0), n(!0);
			}), this.#k.ret;
		} else "b_color" in t && (this.#m = i(t, "b_color", 0), this.#v = "", this.#M(r));
		return this.#_ && (this.#_.visible = r > 0, this.#_.alpha = r), n(!1), !1;
	}
	#j() {
		this.#_ &&= (this.ctn.removeChild(this.#_), this.#_.destroy(), void 0);
	}
	#M(e) {
		this.#_ && (this.ctn.removeChild(this.#_), this.#_.destroy()), this.ctn.addChildAt((this.#_ = new g()).beginFill(this.#m, e).lineStyle(void 0).drawRect(0, 0, this.#y.getWidth, this.#y.getHeight).endFill(), 0), this.#_.name = "back(color)";
	}
	chgBackAlpha(e) {
		let t = this.#g ? this.#h : e * this.#h;
		this.#_ instanceof g && this.#M(t), this.#_ && (this.#_.visible = t > 0, this.#_.alpha = t);
	}
	#N(e) {
		"noffs" in e && (this.#I = e.noffs ?? "", this.#L = RegExp(`[　${this.#I}]`)), "ffs" in e && (this.#P = e.ffs ?? "", this.#F = this.#P === "" ? () => "" : (e) => this.#L.test(e) ? "" : ` font-feature-settings: ${this.#P};`);
	}
	#P = "";
	#F = (e) => "";
	#I = "";
	#L = /[　]/;
	static chgDoRec(e) {
		this.#R = e ? (e) => e : (e) => `<span class='offrec'>${e}</span>`;
	}
	static #R = (e) => e;
	isCur = !1;
	#z = () => "";
	#B = (e, t, n, r = "") => {
		if (!n) return ` style='${r}'`;
		let i = e.length * 2;
		if (i - t.length < 0) return ` style='text-align: ${n}; ${r}'`;
		let a = "";
		switch (n) {
			case "justify":
				a = this.#z("0", i);
				break;
			case "121":
				a = this.#z(`calc(${String((i - t.length) / (t.length * 2))}em)`, i);
				break;
			case "even":
				a = this.#z(`calc(${String((i - t.length) / (t.length + 1))}em)`, i);
				break;
			case "1ruby":
				a = this.#z("1em", i);
				break;
			default: a = `text-align: ${n};`;
		}
		return ` style='${a} ${r}'`;
	};
	#V = "";
	#H(e, t, n, r = "") {
		if (!n) return ` style='${r}'`;
		let i = e.length * 2;
		if (i - t.length < 0) return ` style='text-align: ${n}; ${r}'`;
		let a = "";
		switch (n) {
			case "left":
				a = "ruby-align: start;";
				break;
			case "center":
				a = "ruby-align: center;";
				break;
			case "right":
				a = "ruby-align: start;";
				break;
			case "justify":
				a = "ruby-align: space-between;";
				break;
			case "121":
				a = "ruby-align: space-around;";
				break;
			case "even":
				{
					let e = ` ${String((i - t.length) / (t.length + 1))}em;`;
					a = "ruby-align: space-between; " + (this.#y.tategaki ? `padding-top:${e} padding-bottom:${e}` : `padding-left:${e} padding-right:${e}`);
				}
				break;
			case "1ruby":
				a = "ruby-align: space-between; " + (this.#y.tategaki ? "padding-top: 1em; padding-bottom: 1em;" : "padding-left: 1em; padding-right: 1em;");
				break;
			default: a = `text-align: ${n};`;
		}
		return ` style='${a} ${r}'`;
	}
	tagCh(e) {
		this.#b.putTxt(e);
	}
	#U = !1;
	get needGoTxt() {
		return this.#U;
	}
	#W = (t, r) => {
		let i = r;
		e.#e.oCfg.debug.putCh && console.log(`🖊 文字表示 text:\`${t}\`(${t.charCodeAt(0).toString(16)}) ruby:\`${i}\` name:\`${this.name_}\``);
		let a = i.split("｜"), o = "", [s, ...c] = a, u = c.join("｜");
		switch (a.length) {
			case 1:
				if (this.#U = !0, t === "\n") {
					this.#J ? (this.#J = !1, o = "<ruby>&emsp;<rt>&emsp;</rt></ruby><br/>") : o = "<br/>";
					break;
				}
				this.#J && (this.#J = !1, i === "" && (i = "&emsp;")), o = this.#G(t, i, this.#V);
				break;
			default: switch (s) {
				case "start":
				case "left":
				case "center":
				case "right":
				case "justify":
				case "121":
				case "even":
				case "1ruby":
					this.#J = !1, this.#U = !0, o = this.#G(t, u, s);
					break;
				case "gotxt":
					this.#Q(), this.#U ? (this.isCur && e.#r.recText(this.#Y.join("").replace(/^<ruby>&emsp;<rt>&emsp;<\/rt><\/ruby>(<br\/>)+/, "").replaceAll(/style='(anim\S+ [^;]+;\s*)+/g, "style='").replaceAll(/( style=''| data-(add|arg|cmd)='[^']+'|\n+|\t+)/g, "").replaceAll(/class='sn_ch[^']+/g, "class='sn_ch").replaceAll("display: none;", "").replaceAll("class='offrec'", "style='display: none;'")), this.#y.goTxt(this.#Y, this.#q === 0), this.#U = !1, this.#q = 0) : this.isCur && this.#y.noticeCompTxt();
					return;
				case "add":
					{
						let t = JSON.parse(u), { style: r = "", wait: i = null } = t, { cl: a, sty: o } = this.#K(!0, i ? n(i) : null);
						this.#Y.push(`<span${a} style='${o} display: inline; ${e.#i(r)}'>`), delete t.style, this.#Z(t);
					}
					return;
				case "add_close":
					this.#Y.push("</span>"), this.#Q();
					return;
				case "grp":
					this.#U = !0;
					{
						let t = JSON.parse(u);
						if (t.id ??= String(this.#Y.length), t.id === "break") {
							this.#y.dispBreak(t);
							return;
						}
						this.#J = !1, t.delay = this.#q, t.r ??= "", t.style ??= "", t.r_style ??= "";
						let { r, wait: i = null, r_style: a } = t, { cl: s, sty: c, lnk: l } = this.#K(!0, i ? n(i) : null);
						o = `<span${s} style='${c} ${e.#i(t.style)}'><ruby><span data-cmd='grp' data-arg='${e.#i(JSON.stringify(t))}'${l} style='${c} display: inline;'>&emsp;</span><rt${l}${this.#B("　", r, this.#V, this.#x.style.cssText + e.#i((this.#X.at(-1)?.o.r_style ?? "") + a))}>${t.r}</rt></ruby></span>`;
					}
					break;
				case "tcy":
					this.#J = !1, this.#U = !0;
					{
						let { t: r = "", r: a = "", wait: s = null, style: c = "", r_style: d = "" } = JSON.parse(u);
						e.#t.doRecLog() && (this.#ee += t + (i ? `《${i}》` : ""), this.#te += r);
						let f = l.isSafari ? a.replaceAll(/[A-Za-z0-9]/g, (e) => String.fromCharCode(e.charCodeAt(0) + 65248)) : a, { cl: p, sty: m, lnk: h } = this.#K(!0, s ? n(s) : null);
						o = `<span${p} style='${m}${this.#F(r)} ${e.#i(c)}'><ruby><span${h} style='${m} display: inline; text-combine-upright: all;'>${r}</span><rt${h}${this.#B(r, f, this.#V, this.#x.style.cssText + e.#i((this.#X.at(-1)?.o.r_style ?? "") + d))}>${f}</rt></ruby></span>`;
					}
					break;
				case "del":
					P.delBreak();
					return;
				case "span":
					this.#U = !0, this.#$(JSON.parse(u));
					return;
				case "link":
					this.#U = !0;
					{
						let t = JSON.parse(u);
						t[":link"] = " data-lnk='@'";
						let { cl: r, sty: i, curpos: a } = this.#K(!1, t.wait ? n(t.wait) : null);
						this.#Y.push(`<span${r} style='${i} display: inline; ${e.#i(t.style ?? "")}' ${a} data-arg='${e.#i(u)}'>`), delete t.style, this.#$(t);
					}
					return;
				case "endlink":
					this.#U = !0, this.#Y.push("</span>"), this.#Q();
					return;
				default: this.#U = !0, o = this.#G(t, i, this.#V);
			}
		}
		this.#Y.push(e.#R(o));
	};
	#G(t, n, r) {
		let i = t === " " ? "&nbsp;" : t === "　" ? "&emsp;" : t;
		e.#t.doRecLog() && (this.#ee += i + (n ? `《${n}》` : ""), t !== " " && (this.#te += t));
		let { cl: a, sty: o, lnk: s } = this.#K(!0, null, t);
		return n ? `<span${a} style='${o} ${this.#F(t)}'><ruby>${Array.from(t).map((e, n) => `<span${a}${s} style='${n > 0 ? this.#K(!0, null, t).sty : o} display: inline;'>${e === " " ? "&nbsp;" : e === "　" ? "&emsp;" : e}</span>`).join("")}<rt${s}${this.#B(t, n, r, this.#x.style.cssText + e.#i(this.#X.at(-1)?.o.r_style ?? ""))}>${n}</rt></ruby></span>` : `<span${a} style='${o} ${this.#F(t)}'${s}>${i}</span>`;
	}
	#K(t, r, i = "\n") {
		let a = this.#E ? r ?? this.#X.at(0)?.o.wait ?? (e.#d ? e.#f[i.at(0) ?? ""] ?? 0 : e.msecChWait) : 0;
		e.#l.isSkipping ? this.#q = 0 : t && this.#E && (this.#q += n(a));
		let o = `data-add='{"ch_in_style":"${this.#T}", "ch_out_style":"${this.#O}"}'`;
		return {
			cl: ` class='sn_ch sn_ch_yet sn_ch_in_${this.#T}'`,
			sty: `animation-delay: ${String(this.#q)}ms;${e.#i(this.#X.at(-1)?.o.style ?? "")}`,
			lnk: (this.#X.at(0)?.o[":link"] ?? "") + " " + o,
			curpos: o
		};
	}
	#q = 0;
	#J = !0;
	#Y = [];
	#X = [];
	#Z(e) {
		this.#X.push({
			o: e,
			r_align: this.#V,
			ch_in_style: this.#T,
			ch_out_style: this.#O
		}), e.r_align && (this.#V = e.r_align), this.#w(e), this.#D(e);
	}
	#Q() {
		let e = this.#X.pop();
		e && (this.#V = e.r_align, this.#w({ in_style: e.ch_in_style }), this.#D({ out_style: e.ch_out_style }));
	}
	#$(e) {
		let t = this.#X.at(-1);
		t ? (t.o = {
			...t.o,
			...e
		}, !e.style && !e.r_style && (t.o.style = "", t.o.r_style = ""), e.r_align && (this.#V = e.r_align), this.#w(e), this.#D(e)) : this.#Z(e);
	}
	click = () => !this.ctn.interactiveChildren || !this.ctn.visible ? !1 : this.#y.skipChIn();
	clearText() {
		this.ctn.removeChild(this.#y), this.ctn.addChild(this.#y = this.#y.reNew()), this.#q = 0, this.#J = !0, this.#Y = [], this.#ee = "", this.#te = "", e.#r.pagebreak();
	}
	#ee = "";
	#te = "";
	get pageText() {
		return this.#ee.replace("《&emsp;》", "");
	}
	get pagePlainText() {
		return this.#te;
	}
	get enabled() {
		return this.ctn.interactiveChildren;
	}
	set enabled(e) {
		this.ctn.interactiveChildren = e;
	}
	addButton = (t) => new Promise((n) => {
		t.key = `btn=[${String(this.#C.children.length)}] ` + this.name_, t[":id_tag"] = t.key.slice(0, -7), c(t, "hint_tate", this.#y.tategaki);
		let r = new x(t, e.#l, () => n(), () => this.canFocus());
		r.name = JSON.stringify(t).replaceAll("'", "\\u0027").replaceAll("\"", "'"), this.#C.addChild(r);
	});
	canFocus() {
		return (this.ctn.interactiveChildren ?? !1) && this.ctn.visible && e.#n(this);
	}
	clearLay(e) {
		super.clearLay(e), this.clearText();
		for (let e of this.#C.removeChildren()) e.destroy();
	}
	record = () => ({
		...super.record(),
		enabled: this.enabled,
		r_cssText: this.#x.style.cssText,
		r_align: this.#V,
		b_do: this.#_ === void 0 ? void 0 : this.#_ instanceof y ? "Sprite" : "Graphics",
		b_pic: this.#v,
		b_color: this.#m,
		b_alpha: this.#h,
		b_alpha_isfixed: this.#g,
		ffs: this.#P,
		txs: this.#y.record(),
		strNoFFS: this.#I,
		btns: this.#C.children.map((e) => e.name)
	});
	playback(e, t) {
		super.playback(e, t), this.enabled = e.enabled, this.#x.style.cssText = e.r_cssText, this.#V = e.r_align, this.cvsResize(), this.#N({
			noffs: e.strNoFFS ?? "",
			ffs: e.ffs ?? ""
		}), this.#y.playback(e.txs), this.#h = e.b_alpha, this.#g = e.b_alpha_isfixed, e.b_do || (this.#v = "", this.#j()), t.push(new Promise((t) => {
			let n = e.b_do ? e.b_do === "Sprite" ? { b_pic: e.b_pic } : { b_color: e.b_color } : { b_pic: "" };
			n.b_alpha = e.b_alpha, n.b_alpha_isfixed = e.b_alpha_isfixed, this.#A(n, (e) => {
				e && t();
			}) || t();
		}), ...e.btns.map((e) => this.addButton(JSON.parse(e.replaceAll("'", "\"")))).flat());
	}
	get cssText() {
		return this.#y.cssText;
	}
	set cssText(e) {
		this.#y.cssText = e;
	}
	snapshot(e, t) {
		e.render(this.ctn, { clear: !1 }), this.#y.snapshot(e, t);
	}
	snapshot_end() {
		this.#y.snapshot_end();
	}
	makeDesignCast(e) {
		this.ctn.visible && this.#y.makeDesignCast(e);
	}
	makeDesignCastChildren(e) {
		if (this.ctn.visible) for (let t of this.#C.children) t.makeDesignCast(e);
	}
	showDesignCast() {
		this.#y.showDesignCast();
	}
	showDesignCastChildren() {
		for (let e of this.#C.children) e.showDesignCast();
	}
	dump() {
		return this.#W("", "gotxt｜"), super.dump() + `, "enabled":"${String(this.enabled)}", ${this.#y.dump()}, "b_pic":"${this.#v}", "b_color":"${String(this.#m)}", "b_alpha":${String(this.#h)}, "b_alpha_isfixed":"${String(this.#g)}", "width":${String(this.#y.getWidth)}, "height":${String(this.#y.getHeight)}, "pixi_obj":[${this.ctn.children.map((e) => `{"class":"${e instanceof y ? "Sprite" : e instanceof g ? "Graphics" : e instanceof _ ? "Container" : "?"}", "name":"${e.name}", "alpha":${String(e.alpha)}, "x":${String(e.x)}, "y":${String(e.y)}, "visible":"${String(e.visible)}"}`).join(",")}], "button":[${this.#C.children.map((e) => e.children[0]?.name ?? "{}").join(",")}]`;
	}
};
export { I as TxtLayer, P as n, F as t };

//# sourceMappingURL=TxtLayer.js.map