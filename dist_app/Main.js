import { d as e, h as t, s as n, t as r } from "./CmnLib.js";
import { t as i } from "./DebugMng.js";
import { t as a } from "./Reading.js";
import { t as o } from "./Config.js";
import { n as s } from "./ConfigBase.js";
import { C, i as l, x, y } from "./EventListenerCtn.js";
// src/sn/AnalyzeTagArg.ts
function f(e, t, n = 0, r = 0, i = 0) {
	let a = e.slice(0, t).split("\n"), o = a.length;
	return {
		ln: r + o - 1,
		ch: o < 2 ? i + 1 + n + t : a.at(-1)?.length ?? 0
	};
}
var p = class {
	#e = /;[^\n]*|(?<key>[^\s="'#|;]+)(?:\s|;[^\n]*\n)*=(?:\s|;[^\n]*\n)*(?:(?<val>[^\s"'#|;]+)|(["'#])(?<val2>.*?)\3)(?:\|(?:(?<def>[^\s"'#;]+)|(["'#])(?<def2>.*?)\6))?|(?<literal>[^\s;]+)/g;
	parse(e) {
		this.#t = {}, this.#n = !1;
		for (let { groups: t } of e.matchAll(this.#e)) {
			let { key: e, val: n, val2: r, def: i, def2: a, literal: o } = t;
			e ? this.#t[e] = {
				val: n ?? r ?? "",
				def: i ?? a
			} : o && (o === "*" ? this.#n = !0 : this.#t[o] = {
				val: "1",
				def: void 0
			});
		}
	}
	parseinDetail(e, t, n, r) {
		let i = {}, a = e.slice(1 + t, -1);
		for (let { groups: e, index: o, 0: s } of a.matchAll(this.#e)) {
			if (!o) continue;
			let { key: C, val: l, val2: x = "", literal: y } = e;
			if (y) {
				if (y.endsWith("=")) {
					let e = y.length - 1, { ch: s } = f(a, o + e, t, n, r);
					i[y.slice(0, -1)] = {
						k_ln: n,
						k_ch: s - e,
						v_ln: n,
						v_ch: s + 1,
						v_len: 0
					};
				}
				continue;
			}
			if (!C) continue;
			let { ln: p, ch: m } = f(a, o, t, n, r), { ln: h, ch: g } = f(a, o + s.lastIndexOf(l ?? x) - +!l, t, n, r);
			i[C] = {
				k_ln: p,
				k_ch: m,
				v_ln: h,
				v_ch: g,
				v_len: l ? l.length : x.length + 2
			};
		}
		return i;
	}
	#t = {};
	get hPrm() {
		return this.#t;
	}
	#n = !1;
	get isKomeParam() {
		return this.#n;
	}
}, 
// src/sn/Grammar.ts
m = /(?<name>[^\s;\]]+)/, h = /\r\n?/g, g = /^([^\]]+?])(.*)$/s, _ = /^\[let_ml\s/, v = /^\[endlet_ml\s*]/, d = /\n/g;
function b(e) {
	return (e.match(d) ?? []).length;
}
function u(e) {
	let t = m.exec(e.slice(1, -1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	let n = t.name;
	return [n, e.slice(1 + n.length, -1)];
}
function S(e) {
	let t = m.exec(e.slice(1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	return t.name;
}
function c(e) {
	let t = e.replaceAll("===", "≡").replaceAll("==", "＝").replaceAll("!=", "≠").split("="), n = t.length;
	if (n < 2 || n > 3) throw "「&計算」書式では「=」指定が一つか二つ必要です";
	let [r, i, a] = t;
	if (i.startsWith("&")) throw "「&計算」書式では「&」指定が不要です";
	return {
		name: r.replaceAll("≡", "===").replaceAll("＝", "==").replaceAll("≠", "!="),
		text: i.replaceAll("≡", "===").replaceAll("＝", "==").replaceAll("≠", "!="),
		...n === 3 ? { cast: a.replaceAll("≡", "===").replaceAll("＝", "==").replaceAll("≠", "!=").trim() } : {}
	};
}
var w = class {
	cfg;
	constructor(e) {
		this.cfg = e, this.setEscape("");
	}
	#e;
	setEscape(e) {
		if (this.#l && e in this.#l) throw "[エスケープ文字] char【" + e + "】が登録済みの括弧マクロまたは一文字マクロです";
		let t = (e, t = "") => `(?:[^"'#;\\]]+(?![^"'#;\\]])|(["'#])(?:${t ? `\\${t}.|(?!\\${String(e)})[^\\${t}\\n]` : `(?!\\${String(e)}).`})*\\${String(e)}` + (t ? `(?=[\\s\\];\\${t}]|$)` : "") + "|;[^\\n]*\\n)*", n = [...e ? [e] : [], ""], r = [...n.map((e, n) => "\\[" + t(n + 1, e) + "]"), ...n.map((e, r) => "\\[" + t(n.length + r + 1, e) + ";[^\\n]*]")].join("|"), i = [...["\\]\\n", "\\[\\]"].map((e) => `\\[(?:'[^'\\n]*'|"[^"\\n]*"|[^${e}"'])*(?:'(?![^'\\n]*')[^${e}]*|"(?![^"\\n]*")[^${e}]*)?]`), "\\[(?:[^\\]\\n]*|[^\\[\\]]*)]"].join("|");
		this.#e = RegExp((e ? `\\${e}\\S|` : "") + "\\n+|\\t+|\\[let_ml\\s+[^\\]]+\\].+?(?=\\[endlet_ml[\\]\\s])|" + r + "|" + i + "|\\[|;[^\\n]*|&[^&\\n]+&|&&?(?:[^\"'#;\\n&]+|([\"'#]).*?\\" + String(n.length * 2 + 1) + `)+|^\\*[^\\s\\[&;\\\\]+|[^\\n\\t\\[;${e ? `\\${e}` : ""}]+`, "gs"), this.#t = RegExp(`[\\w\\s;[\\]*=&｜《》${e ? `\\${e}` : ""}]`), this.#u = RegExp(`[\\n\\t;\\[*&${e ? `\\${e}` : ""}]`);
	}
	bracket2macro(e, t, n, r) {
		let { name: i, text: a } = e;
		if (!i) throw "[bracket2macro] nameは必須です";
		if (!a) throw "[bracket2macro] textは必須です";
		let o = a.at(0);
		if (!o) throw "[bracket2macro] textは必須です";
		if (a.length !== 2) throw "[bracket2macro] textは括弧の前後を示す二文字を指定してください";
		if (!(i in t)) throw `[bracket2macro] 未定義のタグ又はマクロ[${i}]です`;
		this.#l ??= {};
		let s = a.charAt(1);
		if (o in this.#l) throw "[bracket2macro] text【" + o + "】が登録済みの括弧マクロまたは一文字マクロです";
		if (s in this.#l) throw "[bracket2macro] text【" + s + "】が登録済みの括弧マクロまたは一文字マクロです";
		if (this.#t.test(o)) throw "[bracket2macro] text【" + o + "】は括弧マクロに使用できない文字です";
		if (this.#t.test(s)) throw "[bracket2macro] text【" + s + "】は括弧マクロに使用できない文字です";
		this.#l[s] = "0", this.#l[o] = `[${i} text=`, this.addC2M(`\\${o}[^\\${s}]*\\${s}`, `\\${o}\\${s}`), this.#d(n, r);
	}
	char2macro(e, t, n, r) {
		let { char: i, name: a } = e;
		if (!i) throw "[char2macro] charは必須です";
		if (this.#l ??= {}, i in this.#l) throw "[char2macro] char【" + i + "】が登録済みの括弧マクロまたは一文字マクロです";
		if (this.#t.test(i)) throw "[char2macro] char【" + i + "】は一文字マクロに使用できない文字です";
		if (!a) throw "[char2macro] nameは必須です";
		if (!(a in t)) throw `[char2macro] 未定義のタグ又はマクロ[${a}]です`;
		this.#l[i] = `[${a}]`, this.addC2M(`\\${i}`, `\\${i}`), this.#d(n, r);
	}
	#t;
	#n = /* @__PURE__ */ RegExp("");
	#r = "";
	#i = "";
	addC2M(e, t) {
		this.#r += `${e}|`, this.#i += t, this.#n = RegExp(`(${this.#r}[^${this.#i}]+)`, "g");
	}
	resolveScript(e) {
		let t = e.replaceAll(h, "\n").match(this.#e)?.flatMap((e, t, n) => {
			if (e === "[") {
				let e = 1 + b(n.slice(0, t).join("")), [r] = n.slice(t, t + 20).join("").split("\n");
				throw `タグが閉じていません（${String(e)}行目）【${r.slice(0, 80)}】引用符の対応も確認してください`;
			}
			if (!this.testTagLetml(e)) return e;
			let r = g.exec(e);
			if (!r) return e;
			let [, i, a] = r;
			return [i, a];
		}) ?? [], n = {
			aToken: t,
			len: t.length,
			aLNum: []
		};
		return this.#d(n), this.#s(n), n;
	}
	#a = /^\[(call|loadplugin)\s/;
	#o = /\bfn\s*=\s*[^\s\]]+/;
	#s(t) {
		for (let n = t.len - 1; n >= 0; --n) {
			let r = t.aToken[n];
			if (!this.#a.test(r)) continue;
			let [i, a] = u(r);
			this.#c.parse(a);
			let o = this.#c.hPrm.fn;
			if (!o) continue;
			let { val: C } = o;
			if (!C.endsWith("*")) continue;
			t.aToken.splice(n, 1, "	", "; " + r), t.aLNum.splice(n, 1, NaN, NaN);
			let l = i === "loadplugin" ? s.CSS : s.SN, x = this.cfg.matchPath("^" + C.slice(0, -1) + ".*", l);
			for (let i of x) {
				let a = r.replace(this.#o, "fn=" + decodeURIComponent(e(i[l])));
				t.aToken.splice(n, 0, a), t.aLNum.splice(n, 0, NaN);
			}
		}
		t.len = t.aToken.length;
	}
	#c = new p();
	testTagLetml(e) {
		return _.test(e);
	}
	testTagEndLetml(e) {
		return v.test(e);
	}
	#l = void 0;
	#u;
	#d(e, t = 0) {
		if (this.#l) {
			for (let n = e.len - 1; n >= t; --n) {
				let t = e.aToken[n];
				if (this.testNoTxt(t.at(0) ?? "\n")) continue;
				let r = e.aLNum[n], i = t.match(this.#n);
				if (!i) continue;
				let a = 1;
				for (let t = i.length - 1; t >= 0; --t) {
					let o = i[t], s = this.#l[o.at(0) ?? " "];
					s && (o = s + (s.endsWith("]") ? "" : `'${o.slice(1, -1)}']`)), e.aToken.splice(n, a, o), e.aLNum.splice(n, a, r), a = 0;
				}
			}
			e.len = e.aToken.length;
		}
	}
	testNoTxt(e) {
		return this.#u.test(e);
	}
}, 
// src/sn/Main.ts
T = /* @__PURE__ */ C({ Main: () => D }), E = "skynovel", D = class e {
	sys;
	static async generate(t) {
		x();
		let n = new e(t);
		return await n.#a().catch((e) => {
			console.error("Main.generate err e:%o", e), t.setTitleInfo(e instanceof Error ? e.message : String(e));
		}), n;
	}
	cvs;
	#e = Object.create(null);
	#t;
	#n;
	#r;
	#i = [];
	constructor(e) {
		this.sys = e;
	}
	async #a() {
		let e = await o.generate(this.sys);
		this.sys.setMain(this, e);
		let n = {
			width: e.oCfg.window.width,
			height: e.oCfg.window.height,
			backgroundColor: t(String(e.oCfg.init.bg_color)),
			resolution: globalThis.devicePixelRatio
		}, a = document.getElementById(E);
		if (a) {
			let e = a.cloneNode(!0);
			e.id = E, n.view = a;
			let t = a.parentNode;
			this.#i.unshift(() => t.appendChild(e));
		} else {
			let e = document.createElement("canvas");
			e.id = E, n.view = e, document.body.appendChild(e), this.#i.unshift(() => e.remove());
		}
		let s = new l(n);
		this.#i.unshift(() => {
			y(), this.sys.destroy(), s.destroy(!1);
		});
		let { plugins: C } = s.renderer, x = C.accessibility;
		x && (x.destroy(), delete C.accessibility), this.cvs = s.view, this.cvs.id = E + "_act", a || document.body.appendChild(this.cvs);
		let f = getComputedStyle(this.cvs);
		f.position === "static" && (this.cvs.style.position = "relative"), f.zIndex === "auto" && (this.cvs.style.zIndex = "0"), f.verticalAlign === "baseline" && (this.cvs.style.verticalAlign = "top");
		let p = document.createElement("canvas").getContext("2d");
		if (!p) throw "#init cc err";
		r.cc4ColorName = p;
		let [{ Variable: m }, { PropParser: h }, { SoundMng: g }, { ScriptIterator: _ }, { LayerMng: v }, { EventMng: d }, { Button: b }] = await Promise.all([
			import("./Variable.js"),
			import("./PropParser.js"),
			import("./SoundMng.js"),
			import("./ScriptIterator.js"),
			import("./LayerMng.js"),
			import("./EventMng.js"),
			import("./Button.js")
		]);
		b.init(e);
		let u = new m(this.sys, e, this.#e), S = new h(u, e.oCfg.init.escape);
		this.#s = (e, t, n, r) => u.setVal_Nochk(e, t, n, r), this.#d = (e) => S.getValAmpersand(e), this.#f = (e) => S.parse(e), await Promise.allSettled(this.sys.init(this.#e, s, u));
		let c = new g(e, this.#e, u, this, this.sys);
		this.#i.unshift(() => c.destroy()), this.#t = new _(e, this.#e, this, u, S, c, this.sys), this.#i.unshift(() => this.#t.destroy());
		let w = new i(this.sys, this.#e, this.#t);
		this.#i.unshift(() => w.destroy()), this.errScript = (e, t = !0) => {
			if (this.stop(), i.myTrace(e), r.debugLog && console.log("🍜 SKYNovel err!"), t) throw e;
		}, this.#n = new v(e, this.#e, s, u, this, this.#t, this.sys, c, S), this.#i.unshift(() => this.#n.destroy()), this.#r = new d(e, this.#e, s, this, this.#n, u, c, this.#t, this.sys), this.#i.unshift(() => this.#r.destroy()), this.#c = !0, this.#i.unshift(() => {
			this.stop(), this.#l = !1;
			let e = () => !0;
			for (let t in this.#e) this.#e[t] = e;
		});
	}
	destroy() {
		this.resume = this.destroy = () => {}, this.cvs.parentElement?.removeChild(this.cvs);
		let e = [];
		for (let t of this.#i) try {
			t();
		} catch (t) {
			e.push(t);
		}
		this.#i = [];
		for (let t of e.slice(1)) console.error(t);
		if (e.length > 0) throw e[0];
	}
	errScript = () => {};
	resumeByJumpOrCall(e) {
		e.url ? (this.#e.navigate_to(e), this.#t.jumpJustBefore()) : a.holdUntilWaitEnd(() => {
			try {
				this.#o(e, !1);
			} catch (e) {
				this.errScript(`予約イベント例外 ${String(e)}`, !1);
			}
		}) || (a.cancelWaitProc(), this.#o(e, !0));
	}
	#o(e, t) {
		if (this.#s("tmp", "sn.eventArg", String(e.arg ?? "")), this.#s("tmp", "sn.eventLabel", e.label ?? ""), n(e, "call", !1)) {
			if (t && this.#t.subIdxToken(), this.#e.call(e)) return;
		} else if (this.#e.clear_event({}), this.#e.jump(e)) return;
		this.resume();
	}
	#s = (e, t, n, r = !1) => {};
	#c = !1;
	resume() {
		this.#c && (this.#n.clearBreak(), this.#t.noticeBreak(!1), this.#r.hideHint(), queueMicrotask(() => {
			this.#u();
		}));
	}
	stop = () => {
		this.#t.noticeBreak(!0);
	};
	setLoop(e, t = "") {
		(this.#l = e) ? this.resume() : this.stop(), this.sys.setTitleInfo(t ? ` -- ${t}中` : "");
	}
	#l = !0;
	async #u() {
		let e = "";
		try {
			for (; this.#l;) {
				let t = this.#t.nextToken();
				if (!t) return;
				let n = t.charCodeAt(0);
				if (n !== 9) {
					if (n === 10) this.#t.addLineNum(t.length);
					else if (n === 91) {
						if (e = "タグ開始", this.#t.isBreak(t)) return;
						let [n, r] = u(t);
						e = `[${n}]例外`;
						let i = b(t);
						if (i > 0 && this.#t.addLineNum(i), await this.#t.タグ解析(n, r)) {
							this.stop();
							return;
						}
					} else {
						if (n === 38) {
							if (!t.endsWith("&")) {
								if (e = "変数計算", this.#t.isBreak(t)) return;
								let n = c(t.slice(1));
								n.name = this.#d(n.name), n.text = String(this.#f(n.text)), this.#e.let(n);
								continue;
							}
							if (e = "変数操作", t.charAt(1) === "&") throw Error("「&表示&」書式では「&」指定が不要です");
							t = String(this.#f(t.slice(1, -1)));
						} else if (n === 59) continue;
						else if (n === 42 && t.length > 1) continue;
						e = "文字表示", this.#n.setNormalChWait(), this.#n.currentTxtlayForeNeedErr.tagCh(t);
					}
				}
			}
		} catch (t) {
			this.errScript(`${e} ${t instanceof Error ? `mes=${t.message}(${t.name})` : String(t)}`, !1);
		}
	}
	#d = (e) => "";
	#f;
};
export { D as Main, u as a, S as i, w as n, p as o, b as r, T as t };

//# sourceMappingURL=Main.js.map