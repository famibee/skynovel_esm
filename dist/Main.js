import { d as e, h as t, s as n, t as r } from "./CmnLib.js";
import { t as i } from "./DebugMng.js";
import { n as a, t as o } from "./ConfigBase.js";
import { C as s, r as c, v as l, x as u } from "./pixi.js";
// src/sn/Config.ts
var d = "userdata:/", f = "downloads:/", p = class e extends o {
	sys;
	static async generate(t) {
		let n = new e(t), r = t.arg.cur + "prj.json", i = await t.fetch(r);
		if (!i.ok) throw Error(`プロジェクトが見つかりません: ${r} (${i.status} ${i.statusText})`);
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
		}, r.stageW = e.window.width, r.stageH = e.window.height, r.debugLog = e.debug.debugLog, r.init(), super.load(e);
	}
	searchPath(e, t = a.DEFAULT) {
		return e.startsWith("downloads:/") ? this.sys.path_downloads + e.slice(11) : e.startsWith("userdata:/") ? this.sys.path_userdata + "storage/" + e.slice(10) : super.searchPath(e, t);
	}
};
// src/sn/AnalyzeTagArg.ts
function m(e, t, n = 0, r = 0, i = 0) {
	let a = e.slice(0, t).split("\n"), o = a.length;
	return {
		ln: r + o - 1,
		ch: o < 2 ? i + 1 + n + t : a.at(-1)?.length ?? 0
	};
}
var h = class {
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
			let { key: c, val: l, val2: u = "", literal: d } = e;
			if (d) {
				if (d.endsWith("=")) {
					let e = d.length - 1, { ch: s } = m(a, o + e, t, n, r);
					i[d.slice(0, -1)] = {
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
			let { ln: f, ch: p } = m(a, o, t, n, r), { ln: h, ch: g } = m(a, o + s.lastIndexOf(l ?? u) - +!l, t, n, r);
			i[c] = {
				k_ln: f,
				k_ch: p,
				v_ln: h,
				v_ch: g,
				v_len: l ? l.length : u.length + 2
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
}, g = /(?<name>[^\s;\]]+)/, _ = /\r\n?/g, v = /^([^\]]+?])(.*)$/s, y = /^\[let_ml\s/, b = /^\[endlet_ml\s*]/, x = /\n/g;
function S(e) {
	return (e.match(x) ?? []).length;
}
function C(e) {
	let t = g.exec(e.slice(1, -1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	let n = t.name;
	return [n, e.slice(1 + n.length, -1)];
}
function w(e) {
	let t = g.exec(e.slice(1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	return t.name;
}
function T(e) {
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
var E = class {
	cfg;
	constructor(e) {
		this.cfg = e, this.setEscape("");
	}
	#e;
	setEscape(e) {
		if (this.#l && e in this.#l) throw "[エスケープ文字] char【" + e + "】が登録済みの括弧マクロまたは一文字マクロです";
		this.#e = RegExp((e ? `\\${e}\\S|` : "") + `\\n+|\\t+|\\[let_ml\\s+[^\\]]+\\].+?(?=\\[endlet_ml[\\]\\s])|\\[(?:[^"'#;\\]]+|(["'#]).*?\\1|;[^\\n]*)*?]|;[^\\n]*|&[^&\\n]+&|&&?(?:[^"'#;\\n&]+|(["'#]).*?\\2)+|^\\*[^\\s\\[&;\\\\]+|[^\\n\\t\\[;${e ? `\\${e}` : ""}]+`, "gs"), this.#t = RegExp(`[\\w\\s;[\\]*=&｜《》${e ? `\\${e}` : ""}]`), this.#u = RegExp(`[\\n\\t;\\[*&${e ? `\\${e}` : ""}]`);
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
		let t = e.replaceAll(_, "\n").match(this.#e)?.flatMap((e) => {
			if (!this.testTagLetml(e)) return e;
			let t = v.exec(e);
			if (!t) return e;
			let [, n, r] = t;
			return [n, r];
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
			let [i, o] = C(r);
			this.#c.parse(o);
			let s = this.#c.hPrm.fn;
			if (!s) continue;
			let { val: c } = s;
			if (!c.endsWith("*")) continue;
			t.aToken.splice(n, 1, "	", "; " + r), t.aLNum.splice(n, 1, NaN, NaN);
			let l = i === "loadplugin" ? a.CSS : a.SN, u = this.cfg.matchPath("^" + c.slice(0, -1) + ".*", l);
			for (let i of u) {
				let a = r.replace(this.#o, "fn=" + decodeURIComponent(e(i[l])));
				t.aToken.splice(n, 0, a), t.aLNum.splice(n, 0, NaN);
			}
		}
		t.len = t.aToken.length;
	}
	#c = new h();
	testTagLetml(e) {
		return y.test(e);
	}
	testTagEndLetml(e) {
		return b.test(e);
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
}, D = /* @__PURE__ */ s({ Main: () => k }), O = "skynovel", k = class e {
	sys;
	static async generate(t) {
		u();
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
		let e = await p.generate(this.sys);
		this.sys.setMain(this, e);
		let n = {
			width: e.oCfg.window.width,
			height: e.oCfg.window.height,
			backgroundColor: t(String(e.oCfg.init.bg_color)),
			resolution: globalThis.devicePixelRatio
		}, a = document.getElementById(O);
		if (a) {
			let e = a.cloneNode(!0);
			e.id = O, n.view = a;
			let t = a.parentNode;
			this.#i.unshift(() => t.appendChild(e));
		} else {
			let e = document.createElement("canvas");
			e.id = O, n.view = e, document.body.appendChild(e), this.#i.unshift(() => e.remove());
		}
		let o = new c(n);
		this.#i.unshift(() => {
			l(), this.sys.destroy(), o.destroy(!1);
		}), this.cvs = o.view, this.cvs.id = O + "_act", a || document.body.appendChild(this.cvs);
		let s = getComputedStyle(this.cvs);
		s.position === "static" && (this.cvs.style.position = "relative"), s.zIndex === "auto" && (this.cvs.style.zIndex = "0");
		let u = document.createElement("canvas").getContext("2d");
		if (!u) throw "#init cc err";
		r.cc4ColorName = u;
		let [{ Variable: d }, { PropParser: f }, { SoundMng: m }, { ScriptIterator: h }, { LayerMng: g }, { EventMng: _ }, { Button: v }] = await Promise.all([
			import("./Variable.js"),
			import("./PropParser.js"),
			import("./SoundMng.js"),
			import("./ScriptIterator.js"),
			import("./LayerMng.js"),
			import("./EventMng.js"),
			import("./Button.js")
		]);
		v.init(e);
		let y = new d(this.sys, e, this.#e), b = new f(y, e.oCfg.init.escape);
		this.#o = (e, t, n, r) => y.setVal_Nochk(e, t, n, r), this.#u = (e) => b.getValAmpersand(e), this.#d = (e) => b.parse(e), await Promise.allSettled(this.sys.init(this.#e, o, y));
		let x = new m(e, this.#e, y, this, this.sys);
		this.#i.unshift(() => x.destroy()), this.#t = new h(e, this.#e, this, y, b, x, this.sys), this.#i.unshift(() => this.#t.destroy());
		let S = new i(this.sys, this.#e, this.#t);
		this.#i.unshift(() => S.destroy()), this.errScript = (e, t) => {
			if (this.stop(), i.myTrace(e), r.debugLog && console.log("🍜 SKYNovel err!"), t) throw e;
		}, this.#n = new g(e, this.#e, o, y, this, this.#t, this.sys, x, b), this.#i.unshift(() => this.#n.destroy()), this.#r = new _(e, this.#e, o, this, this.#n, y, x, this.#t, this.sys), this.#i.unshift(() => this.#r.destroy()), this.#s = !0, this.#i.unshift(() => {
			this.stop(), this.#c = !1;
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
	errScript = (e, t = !0) => {};
	resumeByJumpOrCall(e) {
		if (e.url) this.#e.navigate_to(e), this.#t.jumpJustBefore();
		else {
			if (this.#o("tmp", "sn.eventArg", String(e.arg ?? "")), this.#o("tmp", "sn.eventLabel", e.label ?? ""), n(e, "call", !1)) {
				if (this.#t.subIdxToken(), this.#e.call(e)) return;
			} else if (this.#e.clear_event({}), this.#e.jump(e)) return;
			this.resume();
		}
	}
	#o = (e, t, n, r = !1) => {};
	#s = !1;
	resume() {
		this.#s && (this.#n.clearBreak(), this.#t.noticeBreak(!1), this.#r.hideHint(), queueMicrotask(() => {
			this.#l();
		}));
	}
	stop = () => {
		this.#t.noticeBreak(!0);
	};
	setLoop(e, t = "") {
		(this.#c = e) ? this.resume() : this.stop(), this.sys.setTitleInfo(t ? ` -- ${t}中` : "");
	}
	#c = !0;
	async #l() {
		let e = "";
		try {
			for (; this.#c;) {
				let t = this.#t.nextToken();
				if (!t) return;
				let n = t.charCodeAt(0);
				if (n !== 9) {
					if (n === 10) this.#t.addLineNum(t.length);
					else if (n === 91) {
						if (e = "タグ開始", this.#t.isBreak(t)) return;
						let [n, r] = C(t);
						e = `[${n}]例外`;
						let i = S(t);
						if (i > 0 && this.#t.addLineNum(i), await this.#t.タグ解析(n, r)) {
							this.stop();
							return;
						}
					} else {
						if (n === 38) {
							if (!t.endsWith("&")) {
								if (e = "変数計算", this.#t.isBreak(t)) return;
								let n = T(t.slice(1));
								n.name = this.#u(n.name), n.text = String(this.#d(n.text)), this.#e.let(n);
								continue;
							}
							if (e = "変数操作", t.charAt(1) === "&") throw Error("「&表示&」書式では「&」指定が不要です");
							t = String(this.#d(t.slice(1, -1)));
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
	#u = (e) => "";
	#d;
};
export { k as Main, C as a, d as c, w as i, E as n, h as o, S as r, f as s, D as t };

//# sourceMappingURL=Main.js.map