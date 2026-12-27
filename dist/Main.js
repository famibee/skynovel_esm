import { n as e } from "./rolldown-runtime.js";
import { d as t, h as n, s as r, t as i } from "./CmnLib.js";
import { o as a, t as o } from "./Reading.js";
import { n as s, t as c } from "./ConfigBase.js";
import { i as l, x, y } from "./EventListenerCtn.js";
// src/sn/Config.ts
var f = "userdata:/", p = "downloads:/", m = class e extends c {
	sys;
	static async generate(t) {
		let n = new e(t), r = t.arg.cur + "prj.json", i = await t.fetch(r);
		if (!i.ok) throw Error(`プロジェクトが見つかりません: ${r} (${String(i.status)} ${i.statusText})`);
		let a = await t.dec(r, await i.text()), o;
		try {
			o = JSON.parse(a);
		} catch {
			throw Error(`プロジェクトが見つかりません（JSONとして解析できませんでした）: ${r}`);
		}
		return await n.load(o), n;
	}
	constructor(e) {
		super(e), this.sys = e;
	}
	async load(e) {
		return e.window ??= {
			width: 300,
			height: 300
		}, i.stageW = e.window.width, i.stageH = e.window.height, i.debugLog = e.debug.debugLog, i.init(), super.load(e);
	}
	searchPath(e, t = s.DEFAULT) {
		return e.startsWith("downloads:/") ? this.sys.path_downloads + e.slice(11) : e.startsWith("userdata:/") ? this.sys.path_userdata + "storage/" + e.slice(10) : super.searchPath(e, t);
	}
};
// src/sn/AnalyzeTagArg.ts
function h(e, t, n = 0, r = 0, i = 0) {
	let a = e.slice(0, t).split("\n"), o = a.length;
	return {
		ln: r + o - 1,
		ch: o < 2 ? i + 1 + n + t : a.at(-1)?.length ?? 0
	};
}
var g = class {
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
			let { key: c, val: l, val2: x = "", literal: y } = e;
			if (y) {
				if (y.endsWith("=")) {
					let e = y.length - 1, { ch: s } = h(a, o + e, t, n, r);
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
			if (!c) continue;
			let { ln: f, ch: p } = h(a, o, t, n, r), { ln: m, ch: g } = h(a, o + s.lastIndexOf(l ?? x) - +!l, t, n, r);
			i[c] = {
				k_ln: f,
				k_ch: p,
				v_ln: m,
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
_ = /(?<name>[^\s;\]]+)/, v = /\r\n?/g, d = /^([^\]]+?])(.*)$/s, b = /^\[let_ml\s/, u = /^\[endlet_ml\s*]/, S = /\n/g;
function C(e) {
	return (e.match(S) ?? []).length;
}
function w(e) {
	let t = _.exec(e.slice(1, -1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	let n = t.name;
	return [n, e.slice(1 + n.length, -1)];
}
function T(e) {
	let t = _.exec(e.slice(1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	return t.name;
}
function E(e) {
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
var D = class {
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
		let t = e.replaceAll(v, "\n").match(this.#e)?.flatMap((e, t, n) => {
			if (e === "[") {
				let e = 1 + C(n.slice(0, t).join("")), [r] = n.slice(t, t + 20).join("").split("\n");
				throw `タグが閉じていません（${String(e)}行目）【${r.slice(0, 80)}】引用符の対応も確認してください`;
			}
			if (!this.testTagLetml(e)) return e;
			let r = d.exec(e);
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
	#s(e) {
		for (let n = e.len - 1; n >= 0; --n) {
			let r = e.aToken[n];
			if (!this.#a.test(r)) continue;
			let [i, a] = w(r);
			this.#c.parse(a);
			let o = this.#c.hPrm.fn;
			if (!o) continue;
			let { val: c } = o;
			if (!c.endsWith("*")) continue;
			e.aToken.splice(n, 1, "	", "; " + r), e.aLNum.splice(n, 1, NaN, NaN);
			let l = i === "loadplugin" ? s.CSS : s.SN, x = this.cfg.matchPath("^" + c.slice(0, -1) + ".*", l);
			for (let i of x) {
				let a = r.replace(this.#o, "fn=" + decodeURIComponent(t(i[l])));
				e.aToken.splice(n, 0, a), e.aLNum.splice(n, 0, NaN);
			}
		}
		e.len = e.aToken.length;
	}
	#c = new g();
	testTagLetml(e) {
		return b.test(e);
	}
	testTagEndLetml(e) {
		return u.test(e);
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
O = /* @__PURE__ */ e({ Main: () => A }), k = "skynovel", A = class e {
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
		let e = await m.generate(this.sys);
		this.sys.setMain(this, e);
		let t = {
			width: e.oCfg.window.width,
			height: e.oCfg.window.height,
			backgroundColor: n(String(e.oCfg.init.bg_color)),
			resolution: globalThis.devicePixelRatio
		}, r = document.getElementById(k);
		if (r) {
			let e = r.cloneNode(!0);
			e.id = k, t.view = r;
			let n = r.parentNode;
			this.#i.unshift(() => n.appendChild(e));
		} else {
			let e = document.createElement("canvas");
			e.id = k, t.view = e, document.body.appendChild(e), this.#i.unshift(() => e.remove());
		}
		let o = new l(t);
		this.#i.unshift(() => {
			y(), this.sys.destroy(), o.destroy(!1);
		});
		let { plugins: s } = o.renderer, c = s.accessibility;
		c && (c.destroy(), delete s.accessibility), this.cvs = o.view, this.cvs.id = k + "_act", r || document.body.appendChild(this.cvs);
		let x = getComputedStyle(this.cvs);
		x.position === "static" && (this.cvs.style.position = "relative"), x.zIndex === "auto" && (this.cvs.style.zIndex = "0"), x.verticalAlign === "baseline" && (this.cvs.style.verticalAlign = "top");
		let f = document.createElement("canvas").getContext("2d");
		if (!f) throw "#init cc err";
		i.cc4ColorName = f;
		let [{ Variable: p }, { PropParser: h }, { SoundMng: g }, { ScriptIterator: _ }, { LayerMng: v }, { EventMng: d }, { Button: b }] = await Promise.all([
			import("./Variable.js"),
			import("./PropParser.js"),
			import("./SoundMng.js"),
			import("./ScriptIterator.js"),
			import("./LayerMng.js"),
			import("./EventMng.js"),
			import("./Button.js")
		]);
		b.init(e);
		let u = new p(this.sys, e, this.#e), S = new h(u, e.oCfg.init.escape);
		this.#s = (e, t, n, r) => u.setVal_Nochk(e, t, n, r), this.#d = (e) => S.getValAmpersand(e), this.#f = (e) => S.parse(e), await Promise.allSettled(this.sys.init(this.#e, o, u));
		let C = new g(e, this.#e, u, this, this.sys);
		this.#i.unshift(() => C.destroy()), this.#t = new _(e, this.#e, this, u, S, C, this.sys), this.#i.unshift(() => this.#t.destroy());
		let w = new a(this.sys, this.#e, this.#t);
		this.#i.unshift(() => w.destroy()), this.errScript = (e, t = !0) => {
			if (this.stop(), a.myTrace(e), i.debugLog && console.log("🍜 SKYNovel err!"), t) throw e;
		}, this.#n = new v(e, this.#e, o, u, this, this.#t, this.sys, C, S), this.#i.unshift(() => this.#n.destroy()), this.#r = new d(e, this.#e, o, this, this.#n, u, C, this.#t, this.sys), this.#i.unshift(() => this.#r.destroy()), this.#c = !0, this.#i.unshift(() => {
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
		e.url ? (this.#e.navigate_to(e), this.#t.jumpJustBefore()) : o.holdUntilWaitEnd(() => {
			try {
				this.#o(e, !1);
			} catch (e) {
				this.errScript(`予約イベント例外 ${String(e)}`, !1);
			}
		}) || (o.cancelWaitProc(), this.#o(e, !0));
	}
	#o(e, t) {
		if (this.#s("tmp", "sn.eventArg", String(e.arg ?? "")), this.#s("tmp", "sn.eventLabel", e.label ?? ""), r(e, "call", !1)) {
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
						let [n, r] = w(t);
						e = `[${n}]例外`;
						let i = C(t);
						if (i > 0 && this.#t.addLineNum(i), await this.#t.タグ解析(n, r)) {
							this.stop();
							return;
						}
					} else {
						if (n === 38) {
							if (!t.endsWith("&")) {
								if (e = "変数計算", this.#t.isBreak(t)) return;
								let n = E(t.slice(1));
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
export { A as Main, w as a, f as c, T as i, D as n, g as o, C as r, p as s, O as t };

//# sourceMappingURL=Main.js.map