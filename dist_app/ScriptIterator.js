import { a as e, d as t, l as n, s as r, t as i } from "./CmnLib.js";
import { t as a } from "./CmnInterface.js";
import { n as o, r as s, t as c } from "./CallStack.js";
import { a as l, i as u, n as d, o as f, r as p } from "./Main.js";
import { t as m } from "./RubySpliter.js";
import { t as h } from "./DebugMng.js";
import { n as g } from "./ConfigBase.js";
import { n as _, r as v, t as y } from "./Reading.js";
import "./SndBuf.js";
import { l as b } from "./EventListenerCtn.js";
// src/sn/ScriptIterator.ts
var x = class x {
	cfg;
	hTag;
	main;
	val;
	prpPrs;
	sndMng;
	sys;
	#e = {
		aToken: [""],
		len: 1,
		aLNum: [1]
	};
	#t = "";
	get scriptFn() {
		return this.#t;
	}
	#n = 0;
	get idxToken() {
		return this.#n;
	}
	subIdxToken() {
		--this.#n;
	}
	#r = 0;
	get lineNum() {
		return this.#r;
	}
	addLineNum = (e) => {
		this.#r += e;
	};
	jumpJustBefore() {
		this.#Q(this.#t, "", --this.#n);
	}
	#i = [];
	#a;
	#o = new f();
	constructor(e, t, n, r, a, o, s) {
		this.cfg = e, this.hTag = t, this.main = n, this.val = r, this.prpPrs = a, this.sndMng = o, this.sys = s, t.let_ml = (e) => this.#M(e), t.endlet_ml = () => !1, t.dump_stack = () => this.#N(), t.dump_script = (e) => this.#F(e), t.else = t.elsif = t.endif = () => this.#H(), t.if = (e) => this.#U(e), t.call = (e) => this.#W(e), t.jump = (e) => this.#K(e), t.pop_stack = (e) => this.#q(e), t.return = (e) => this.#J(e), t.bracket2macro = (e) => this.#he(e), t.char2macro = (e) => this.#ge(e), t.endmacro = (e) => this.#J(e), t.macro = (e) => this.#ve(e), t.load = (e) => this.#xe(e), t.reload_script = (e) => this.#Se(e), t.record_place = () => this.#we(), t.save = (e) => this.#Te(e), e.oCfg.debug.token && (this.#ee = (e) => {
			e.trim() !== "" && console.log(`🌱 トークン ${this.#t}:${String(this.#r)} (i:${String(this.#n)} cs:${String(this.#i.length)}) %c【${e}】`, "background-color:#350;");
		}), e.oCfg.debug.tag && (this.#T = (e) => console.log(`🌲 タグ解析 ${this.#t}:${String(this.#r)} (i:${String(this.#n)} cs:${String(this.#i.length)}) %c[${e} %o]`, "background-color:#30B;", this.#o.hPrm)), r.defTmp("const.sn.aIfStk.length", () => this.#V.length), r.defTmp("const.sn.vctCallStk.length", () => this.#i.length), this.#a = new d(e);
		let c = e.oCfg.init.escape;
		if (this.#a.setEscape(c), m.setEscape(c), i.isDbg) {
			this.#d, s.addHook((e, t) => this.#d[e]?.(t)), this.isBreak = (e) => this.#S(e);
			let e = this.analyzeInit.bind(this);
			this.analyzeInit = () => {
				this.sys.isDbgOpen ? (this.analyzeInit = () => {}, this.sys.send2Dbg("hi", {}), this.main.setLoop(!1), this.#l = (t) => {
					clearTimeout(this.#c), this.#c = void 0, this.#l = void 0, this.#u = !0, console.warn(t), this.analyzeInit = e, this.analyzeInit(), this.main.setLoop(!0);
				}, this.#c = setTimeout(() => this.#l?.("デバッガから auth が届かないので、冒頭停止せずに開始します"), x.MS_AUTH_TIMEOUT)) : (console.warn("デバッガに接続できていないので、デバッグせずに始めます"), this.analyzeInit = e, this.analyzeInit());
			}, this.#d.dbgClose = () => {
				this.#l ? this.#l("auth を待つ間にデバッガが切断されたので、冒頭停止せずに開始します") : this.#d.disconnect({});
			}, this.#d.auth = (t) => {
				clearTimeout(this.#c), this.#c = void 0, this.#l = void 0;
				let n = t.hBreakpoint.hFn2hLineBP;
				for (let [e, t] of Object.entries(n)) this.#s(e, t);
				x.#b = {};
				for (let e of t.hBreakpoint.aFunc) x.#b[e.name] = 1;
				if (!this.#u) {
					if (t.stopOnEntry) {
						let t;
						for (; t = this.nextToken();) {
							let e = t.charCodeAt(0);
							if (e === 91 || e === 38 || e === 42 && t.length === 1) break;
							e === 10 && (this.#r += t.length);
						}
						this.sys.callHook("stopOnEntry", {}), this.analyzeInit = e, this.analyzeInit();
					} else this.noticeWait = () => {
						this.noticeWait = () => {}, this.sys.callHook("stopOnEntry", {});
					}, this.analyzeInit = e, this.analyzeInit(), this.main.setLoop(!0);
				}
			};
		} else this.recodeDesign = () => {};
	}
	noticeWait = () => {};
	#s(e, t) {
		x.#y[this.#p(e)] = t;
	}
	static MS_AUTH_TIMEOUT = 5e3;
	#c;
	#l;
	#u = !1;
	destroy() {
		clearTimeout(this.#c), this.#l = void 0, this.isBreak = this.#we = () => !1;
	}
	#d = {
		auth: () => {},
		disconnect: () => {
			x.#y = {}, x.#b = {}, this.isBreak = () => !1, (this.#x === 1 || this.#x === 2 || this.#x === 4) && this.#d.continue({}), this.#x = 0;
		},
		restart: () => {
			this.isBreak = () => !1;
		},
		add_break: (e) => this.#s(e.fn, e.o),
		data_break: (e) => {
			this.#x === 0 && (this.#x = 1, this.main.setLoop(!1, `変数 ${String(e.dataId)}【${String(e.old_v)}】→【${String(e.new_v)}】データブレーク`), this.sys.callHook("stopOnDataBreakpoint", {}), this.sys.send2Dbg("stopOnDataBreakpoint", {}));
		},
		set_func_break: (e) => {
			x.#b = {};
			for (let t of e.a) x.#b[t.name] = 1;
			this.sys.send2Dbg(e.ri, {});
		},
		stack: (e) => this.sys.send2Dbg(e.ri, { a: this.#w() }),
		eval: (e) => {
			this.sys.send2Dbg(e.ri, { v: this.prpPrs.parse(e.txt) });
		},
		continue: () => {
			this.#v() || (this.#n -= this.#_, this.#x = 3, this.main.setLoop(!0));
		},
		stepover: (e) => this.#m(e),
		stepin: () => {
			if (this.#v()) return;
			let e = this.#e.aToken[this.#n - this.#_];
			this.sys.callHook(`stopOnStep${this.#be.test(e ?? "") ? "In" : ""}`, {}), this.#n -= this.#_, this.#x = this.#x === 1 ? 4 : 5, this.main.setLoop(!0);
		},
		stepout: (e) => {
			this.#v() || (this.#i.length > 0 ? this.#h(!0) : this.#m(e));
		},
		pause: () => {
			this.#x = 4, this.main.setLoop(!1, "一時停止"), this.sys.send2Dbg("stopOnStep", {});
		},
		stopOnEntry: () => {
			this.#x = 4, this.main.setLoop(!1, "一時停止"), this.sys.send2Dbg("stopOnEntry", {});
		}
	};
	#f = (e) => this.cfg.searchPath(e, g.SCRIPT);
	#p = (e) => this.sys.pathBaseCnvSnPath4Dbg + this.#f(e);
	#m(e) {
		if (this.#v()) return;
		let t = this.#e.aToken[this.#n - this.#_];
		this.#be.test(t ?? "") ? this.#h(!1) : (this.sys.callHook("stopOnStep", {}), this.#d.stepin(e));
	}
	#h(e) {
		this.sys.callHook(`stopOnStep${e ? "Out" : ""}`, {}), this.#g = this.#i.length - +!!e, this.#n -= this.#_, this.#x = e ? 7 : 6, this.main.setLoop(!0);
	}
	#g = 0;
	get #_() {
		return +(this.#x === 2 || this.#x === 4);
	}
	#v() {
		return this.#n < this.#e.len ? !1 : (this.sys.callHook("stopOnEntry", {}), this.main.setLoop(!1, "スクリプト終端です isIdxOverLast"), !0);
	}
	static #y = {};
	static #b = {};
	#x = 0;
	isBreak = (e) => !1;
	#S(e) {
		switch (this.#x) {
			case 6:
				this.#C(), this.#x = 7;
				break;
			case 7:
				if (this.#i.length !== this.#g) break;
				return this.#x = 4, this.main.setLoop(!1, "ステップ実行"), this.sys.send2Dbg("stopOnStep", {}), !0;
			case 5:
				this.#C(), this.#x = 4;
				break;
			case 4: return this.#C(), this.main.setLoop(!1, "ステップ実行"), this.sys.send2Dbg("stopOnStep", {}), !0;
			case 3:
				this.#C(), this.#x = 0;
				break;
			default:
				if (u(e) in x.#b) return this.#x = 2, this.main.setLoop(!1, `関数 ${e} ブレーク`), this.sys.callHook("stopOnBreakpoint", {}), this.sys.send2Dbg("stopOnBreakpoint", {}), !0;
				{
					let e = x.#y[this.#p(this.#t)];
					if (!e) break;
					let t = e[this.#r];
					if (!t) break;
					if (t.condition) {
						if (!this.prpPrs.parse(t.condition)) break;
					} else if ("hitCondition" in t && --t.hitCondition > 0) break;
					let n = this.#x === 0;
					this.#x = 2, this.main.setLoop(!1, n ? (t.condition ? "条件" : "ヒットカウント") + "ブレーク" : "ステップ実行");
					let r = n ? "stopOnBreakpoint" : "stopOnStep";
					this.sys.callHook(r, {}), this.sys.send2Dbg(r, {});
				}
				return !0;
		}
		return !1;
	}
	#C() {
		let e = x.#y[this.#p(this.#t)]?.[this.#r];
		e?.hitCondition && --e.hitCondition;
	}
	#w() {
		let e = +(this.#x === 3), t = this.#e.aToken[this.#n - 1 + e], n = this.#p(this.#t), r = u(t), i = r ? `[${r}]` : t, a = String(this.val.getVal("mp:const.sn.macro") ?? "{}");
		if (this.#n === 0) return [{
			fn: n,
			ln: 1,
			col: 1,
			nm: i,
			ma: a
		}];
		let o = this.#P(this.#e, this.#n), s = [{
			fn: n,
			ln: o.ln,
			col: o.col_s + 1,
			nm: i,
			ma: a
		}], c = this.#i.length;
		if (c === 0) return s;
		for (let e = c - 1; e >= 0; --e) {
			let t = this.#i[e], n = this.#oe[t.fn];
			if (!n) continue;
			let r = n.aToken[t.idx - 1];
			if (!r) continue;
			let i = this.#P(n, t.idx), a = u(r);
			s.push({
				fn: this.#p(t.fn),
				ln: i.ln,
				col: i.col_s + 1,
				nm: a ? `[${a}]` : r,
				ma: t.csArg[":hMp"]["const.sn.macro"]
			});
		}
		return s;
	}
	#T = (e) => {};
	async タグ解析(t, n) {
		let i = this.hTag[t];
		if (!i) throw `未定義のタグ【${t}】です`;
		this.#o.parse(n), this.#T(t);
		let a = this.#o.hPrm;
		if (a.cond) {
			let e = a.cond.val;
			if (!e || e.startsWith("&")) throw "属性condは「&」が不要です";
			let t = this.prpPrs.parse(e), n = String(t);
			if (n === "null" || n === "undefined" || !t) return !1;
		}
		let s = {}, c = this.#i.at(-1)?.csArg ?? o(), l = this.#i.length;
		if (this.#o.isKomeParam) {
			if (l === 0) throw "属性「*」はマクロのみ有効です";
			s = { ...c };
		}
		s[":タグ名"] = t;
		for (let [e, { val: t, def: n }] of Object.entries(a)) {
			let r = t;
			if (t.startsWith("%")) {
				if (l === 0) throw "属性「%」はマクロ定義内でのみ使用できます（そのマクロの引数を示す簡略文法であるため）";
				let t = c[r.slice(1)];
				if (t) {
					s[e] = t;
					continue;
				}
				if (n === void 0 || n === "null") continue;
				r = n;
			}
			r = this.prpPrs.getValAmpersand(r ?? ""), r === "undefined" ? n !== void 0 && (r = this.prpPrs.getValAmpersand(n), r !== "undefined" && (s[e] = r)) : s[e] = r;
		}
		if (y.needGoTxt && this.#E.has(t)) {
			let { promise: t, resolve: n } = Promise.withResolvers();
			y.beginProc(e, () => n(0), !1, () => n(0)), y.goTxt(), this.val.saveKidoku(), await t;
		}
		this.#D.has(t) && (this.#A.hideHint(), v.stopEndTrans());
		let u = this.#O[t];
		return u && r(s, "canskip", this.#k[t] ?? !0) && this.#A.isSkipping ? u(s) : i(s);
	}
	#E = /* @__PURE__ */ new Set([
		"trans",
		"wt",
		"wait_tsy",
		"wv",
		"l",
		"p",
		"s",
		"wait",
		"waitclick",
		"wb",
		"wf",
		"wl",
		"ws",
		"quake",
		"wq"
	]);
	#D = /* @__PURE__ */ new Set([
		"finish_trans",
		"trans",
		"quake",
		"stop_quake",
		"add_filter"
	]);
	#O = {
		wt: () => (v.stopEndTrans(), !1),
		wait_tsy: (e) => this.hTag.stop_tsy(e),
		wait: () => !1,
		wb: () => this.hTag.stopfadese({ buf: "BGM" }),
		wf: (e) => this.hTag.stopfadese(e),
		wq: () => this.hTag.stop_quake({}),
		quake: () => !1
	};
	#k = {
		wt: !0,
		wait_tsy: !0,
		wv: !0,
		wait: !0,
		playbgm: !1,
		playse: !0,
		wb: !1,
		wf: !1,
		ws: !1,
		wq: !0
	};
	#A;
	#j;
	setOtherObj(e, t) {
		this.#A = e, this.#j = t;
	}
	#M(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		let n = "", r = this.#e.len;
		for (; this.#n < r && (n = this.#e.aToken[this.#n], n === ""); ++this.#n);
		return e.text = n, e.cast = "str", this.hTag.let(e), this.#n += 2, this.#r += p(n), !1;
	}
	#N() {
		if (this.#n === 0) return console.group(`🥟 [dump_stack] スクリプト現在地 fn:${this.#t} line:1 col:0`), console.groupEnd(), !1;
		let e = this.#P(this.#e, this.#n), t = `スクリプト現在地 fn:${this.#t} line:${String(e.ln)} col:${String(e.col_s + 1)}`;
		console.group(`🥟 [dump_stack] ${t}`);
		let n = this.#i.length;
		if (n > 0) {
			console.info(t);
			for (let e = n - 1; e >= 0; --e) {
				let t = this.#i[e], r = t.csArg[":hMp"], i = r ? r[":タグ名"] : void 0, a = t.csArg[":タグ名"] ?? "", o = this.#P(this.#oe[t.fn], t.idx);
				console.info(`${String(n - e)}つ前のコール元 fn:${t.fn} line:${String(o.ln)} col:${String(o.col_s + 1)}${i ? "（[" + i + "]マクロ内）" : " "}で [${a} ...]をコール`);
			}
		}
		return console.groupEnd(), !1;
	}
	#P(e, t) {
		let n = {
			ln: 1,
			col_s: 0,
			col_e: 0
		};
		if (!e) return n;
		let r = t - 1, i = n.ln = e.aLNum[r];
		for (; e.aLNum[r] === i;) {
			let t = e.aToken[r];
			if (!t.startsWith("\n")) {
				let e = t.length;
				n.col_e > 0 && (n.col_s += e), n.col_e += e;
			}
			if (--r < 0) break;
		}
		return n;
	}
	#F(e) {
		let { set_fnc: t, break_fnc: n } = e;
		if (!t) throw "set_fncは必須です";
		if (this.#I = globalThis[t], !this.#I) {
			if (r(e, "need_err", !0)) throw `HTML内に関数${t}が見つかりません`;
			return this.#I = () => {}, !1;
		}
		if (this.noticeBreak = (e) => {
			this.#R !== this.#t && (this.#R = this.#t, this.#I(this.#z[this.#t] ??= this.#e.aToken.join(""))), this.#L(this.#r, e);
		}, this.noticeBreak(!0), !n) return !1;
		if (this.#L = globalThis[n], !this.#L) {
			if (r(e, "need_err", !0)) throw `HTML内に関数${n}が見つかりません`;
			this.#L = () => {};
		}
		return !1;
	}
	#I = () => {};
	#L = () => {};
	#R = "";
	#z = {};
	noticeBreak = (e) => {};
	#B = 5;
	dumpErrForeLine() {
		if (this.#n === 0) {
			console.group(`🥟 Error line (from 0 rows before) fn:${this.#t}`), console.groupEnd();
			return;
		}
		let e = "";
		for (let t = this.#n - 1; t >= 0 && (e = String(this.#e.aToken[t]) + e, !(p(e) >= this.#B)); --t);
		let t = e.split("\n").slice(-this.#B), n = t.length;
		console.group(`🥟 Error line (from ${String(n)} rows before) fn:${this.#t}`);
		let r = String(this.#r).length, i = this.#P(this.#e, this.#n);
		for (let e = 0; e < n; ++e) {
			let a = this.#r - n + e + 1, o = `${String(a).padStart(r, " ")}: %c`, s = t[e], c = s.length > 75 ? s.slice(0, 75) + "…" : s;
			e === n - 1 ? console.info(o + c.slice(0, i.col_s) + "%c" + c.slice(i.col_s), "color: black; background-color: skyblue;", "color: black; background-color: pink;") : console.info(o + c, "color: black; background-color: skyblue;");
		}
		console.groupEnd();
	}
	#V = [-1];
	#H() {
		let e = this.#V[0];
		if (!e) throw "this.#aIfStk が異常です";
		if (e === -1) throw "ifブロック内ではありません";
		return this.#n = e, this.#V.shift(), !1;
	}
	#U(e) {
		let { exp: t } = e;
		if (!t) throw "expは必須です";
		if (t.startsWith("&")) throw "属性expは「&」が不要です";
		let n = 0, r = this.prpPrs.parse(t) ? this.#n : -1, i = this.#e.aLNum[this.#n], a = this.#r - ((i ?? 0) || 0), o = this.#e.len;
		for (; this.#n < o; ++this.#n) {
			let e = this.#e.aLNum[this.#n];
			this.#e.aLNum[this.#n] = ((e ?? 0) || 0) + a;
			let t = this.#e.aToken[this.#n];
			if (!t) continue;
			let i = t.charCodeAt(0);
			if (i === 10) {
				this.#r += t.length;
				continue;
			}
			if (i !== 91) continue;
			let [o, s] = l(t);
			if (!(o in this.hTag)) throw `未定義のタグ[${o}]です`;
			switch (this.#o.parse(s), o) {
				case "if":
					++n;
					break;
				case "elsif":
					{
						if (n > 0 || r > -1) break;
						let e = this.#o.hPrm.exp?.val;
						if (!e) throw "expは必須です";
						if (e.startsWith("&")) throw "属性expは「&」が不要です";
						this.prpPrs.parse(e) && (r = this.#n + 1);
					}
					break;
				case "else":
					if (n > 0) break;
					r === -1 && (r = this.#n + 1);
					break;
				case "endif":
					if (n > 0) {
						--n;
						break;
					}
					return r === -1 ? (++this.#n, this.#e.aLNum[this.#n] += a) : (this.#V.unshift(this.#n + 1), this.#n = r, this.#r = this.#e.aLNum[this.#n]), !1;
			}
		}
		throw "[endif]がないままスクリプト終端です";
	}
	#W(e) {
		r(e, "count", !1) || this.#me();
		let { fn: t } = e;
		return t && this.#f(t), this.#G({ ...e }, _.popLocalEvts()), r(e, "clear_local_event", !1) && this.hTag.clear_event({}), this.#Q(t, e.label);
	}
	#G(e, t) {
		let n = {
			...e,
			...t ? { ":hEvt1Time": t } : {},
			":hMp": this.val.cloneMp(),
			":lenIfStk": this.#V.length
		};
		this.#e.aLNum[this.#n] = this.#r, this.#Y || (n[":resvToken"] = "", this.#X()), this.#i.push(new c(this.#t, this.#n, n)), this.#V.unshift(-1);
	}
	#K(e) {
		return r(e, "count", !0) || this.#me(), this.#V[0] = -1, this.#Q(e.fn, e.label);
	}
	#q(e) {
		if (r(e, "clear", !1)) this.#i = [];
		else if (!this.#i.pop()) throw "スタックが空です";
		return this.#X(), this.#V = [-1], this.val.setMp(s()), !1;
	}
	#J(e) {
		let t = this.#i.pop();
		if (!t) throw "スタックが空です";
		let n = t.csArg;
		this.#V = this.#V.slice(-n[":lenIfStk"]);
		let r = n[":hMp"];
		r && this.val.setMp(r);
		let i = n[":resvToken"];
		i ? this.nextToken = () => (this.#X(), i) : this.#X(), n[":hEvt1Time"] && _.pushLocalEvts(n[":hEvt1Time"]);
		let { fn: a, label: o } = e;
		return a || o ? this.#Q(a, o) : t.fn in this.#oe ? (this.#ce(t), !1) : this.#Q(t.fn, "", t.idx);
	}
	#Y = "";
	#X() {
		this.#Y = "", this.nextToken = () => this.#$();
	}
	#Z = "";
	#Q(e = "", t = "", n = 0) {
		if (i.debugLog && console.log(`📜 %c1:jumpWork%c fn:${e} lbl:${t} idx:${String(n)}`, "color:#3B0;", ""), !e && !t && this.main.errScript("[jump系] fnまたはlabelは必須です"), t ? (t.startsWith("*") || this.main.errScript("[jump系] labelは*で始まります"), this.#Z = t, this.#Z.startsWith("**") || (this.#n = n)) : (this.#Z = "", this.#n = n), !e) return this.analyzeInit(), !1;
		if (e.includes("@")) throw "[jump系] fn には文字「@」は禁止です";
		let r = this.#f(e);
		if (e === this.#t) return this.analyzeInit(), !1;
		this.#t = e;
		let a = this.#oe[e];
		if (a) return this.#e = a, this.analyzeInit(), !1;
		let o = `jumpWork fn:${e}`;
		y.beginProc(o);
		let s = "", c = new b();
		try {
			s = this.#f(e + "@"), c.add({
				name: e + ":base",
				url: r
			}), c.add({
				name: e,
				url: s
			});
		} catch {
			c.add({
				name: e,
				url: r
			});
		}
		return c.use((e, t) => {
			this.sys.dec(e.extension, e.data).then((n) => {
				e.data = n, t();
			}).catch((n) => {
				this.main.errScript(`[jump系]snロード失敗です fn:${e.name} ${String(n)}`, !1), t();
			});
		}).load((t, n) => {
			if (y.endProc(o), s) {
				let t = n[e + ":base"].data, r = n[e].data, i = t.split("\n"), a = r.split("\n"), o = i.length, s = a.length;
				for (let e = 0; e < s && e < o; ++e) a[e] ||= i[e] ?? "";
				n[e].data = a.join("\n"), delete n[e + ":base"];
			}
			this.nextToken = this.#$, this.#r = 1, this.#se(n[e].data), this.hTag.record_place({}), this.analyzeInit();
		}), !0;
	}
	analyzeInit() {
		i.debugLog && console.log(`📜 %c9:analyzeInit%c fn:${this.#t} lbl:${this.#Z} idx:${String(this.#n)}`, "color:#3B0;", "");
		let e = this.#ae(this.#e, !!this.val.getVal("mp:const.sn.macro.name"), this.#r, this.#Z, this.#n);
		this.#n = e.idx, this.#r = e.ln;
	}
	nextToken = () => "";
	#$() {
		if (this.#te()) return "";
		this.#fe(), this.#e.aLNum[this.#n] ||= this.#r;
		let e = this.#e.aToken[this.#n];
		return this.#ee(e), ++this.#n, e;
	}
	#ee = (e) => {};
	#te() {
		return this.#n < this.#e.len ? !1 : (this.main.errScript("スクリプト終端です errOverScr"), !0);
	}
	#ne = /(\*{2,})([^|]*)/;
	#re = /^\[macro\s/;
	#ie = /^\[endmacro[\s\]]/;
	#ae(e, t, n, r, i) {
		let a = e.aToken.length, o = n, s = r;
		if (!s) {
			if (this.#te()) return {
				idx: i,
				ln: o
			};
			if (e.aLNum[i]) o = e.aLNum[i];
			else {
				o = 1;
				for (let t = 0; t < i; ++t) {
					e.aLNum[t] ||= o;
					let n = e.aToken[t];
					n.startsWith("\n") ? o += n.length : o += p(n);
				}
				e.aLNum[i] = o;
			}
			return {
				idx: i,
				ln: o
			};
		}
		e.aLNum[0] = 1;
		let c = s.match(this.#ne);
		if (c) {
			s = c[1];
			let n = i;
			switch (c[2]) {
				case "before":
					for (; e.aToken[--n] !== s;) n === 0 && h.myTrace(`[jump系 無名ラベルbefore] 
						${String(o)} 行目以前で ${t ? "マクロ内に" : ""} ラベル【 ${s} 】がありません`, "ET"), t && e.aToken[n].search(this.#re) > -1 && h.myTrace("[jump系 無名ラベルbefore] マクロ内にラベル【" + s + "】がありません", "ET");
					return {
						idx: n + 1,
						ln: e.aLNum[n]
					};
				case "after":
					for (; e.aToken[++n] !== s;) n === a && h.myTrace(`[jump系 無名ラベルafter] ${String(o)} 行目以後でマクロ内にラベル【${s}】がありません`, "ET"), e.aToken[n].search(this.#ie) > -1 && h.myTrace(`[jump系 無名ラベルafter] ${String(o)} 行目以後でマクロ内にラベル【 ${s} 】がありません`, "ET");
					return {
						idx: n + 1,
						ln: e.aLNum[n]
					};
				default: h.myTrace("[jump系] 無名ラベル指定【label=" + s + "】が間違っています", "ET");
			}
		}
		o = 1;
		let l = RegExp("^" + s.replaceAll("*", "\\*") + "(?=\\s|;|\\[|\\||$)"), u = !1;
		for (let t = 0; t < a; ++t) {
			e.aLNum[t] ||= o;
			let n = e.aToken[t];
			if (u) {
				this.#a.testTagEndLetml(n) ? u = !1 : o += p(n);
				continue;
			}
			let r = n.charCodeAt(0);
			if (r === 10) o += n.length;
			else if (r === 42) {
				if (n.search(l) > -1) return {
					idx: t + 1,
					ln: o
				};
			} else r === 91 && (o += p(n), this.#a.testTagLetml(n) && (u = !0));
		}
		throw u ? "[let_ml]の終端・[endlet_ml]がありません" : (h.myTrace(`[jump系] ラベル【${s}】がありません`, "ET"), "Dummy");
	}
	#oe = Object.create(null);
	#se(e) {
		let t = "";
		try {
			t = "ScriptIterator.resolveScript";
			let n = this.#a.resolveScript(e);
			t = "ScriptIterator.replaceScript_Wildcard", this.#de(n), this.#oe[this.#t] = this.#e = n;
		} catch (e) {
			e instanceof Error ? t += `例外 mes=${e.message}(${e.name})` : t = String(e), this.main.errScript(t, !1);
		}
		this.val.touchAreaKidoku(this.#t);
	}
	#ce(e) {
		this.#t = e.fn, this.#n = e.idx;
		let t = this.#oe[this.#t];
		t && (this.#e = t), this.#r = this.#e.aLNum[e.idx];
	}
	#le = /^\[(call|loadplugin)\s/;
	#ue = /\bfn\s*=\s*[^\s\]]+/;
	#de(e) {
		for (let n = e.len - 1; n >= 0; --n) {
			let r = e.aToken[n];
			if (!this.#le.test(r)) continue;
			let [i, a] = l(r);
			this.#o.parse(a);
			let o = this.#o.hPrm.fn;
			if (!o) continue;
			let { val: s } = o;
			if (!s.endsWith("*")) continue;
			e.aToken.splice(n, 1, "	", "; " + r), e.aLNum.splice(n, 1, NaN, NaN);
			let c = i === "loadplugin" ? g.CSS : g.SN, u = this.cfg.matchPath("^" + s.slice(0, -1) + ".*", c);
			for (let i of u) {
				let a = r.replace(this.#ue, "fn=" + decodeURIComponent(t(i[c])));
				e.aToken.splice(n, 0, a), e.aLNum.splice(n, 0, NaN);
			}
		}
		e.len = e.aToken.length;
	}
	#fe() {
		let e = this.val.touchAreaKidoku(this.#t);
		this.#i.length > 0 ? e.record(this.#n) : (this.#pe = e.search(this.#n), this.val.setVal_Nochk("tmp", "const.sn.isKidoku", this.#pe), this.#pe || e.record(this.#n));
	}
	#pe = !1;
	get isKidoku() {
		return this.#pe;
	}
	#me() {
		this.val.getAreaKidoku(this.#t)?.erase(this.#n), this.#pe = !1;
	}
	get isNextKidoku() {
		let e = this.#t, t = this.#n, n = this.#e.len;
		if (this.#i.length > 0) {
			let r = this.#i[0];
			e = r.fn, t = r.idx;
			let i = this.#oe[e];
			i && (n = i.len);
		}
		return t === n ? !1 : this.val.getAreaKidoku(e)?.search(t) ?? !1;
	}
	get normalWait() {
		return this.#pe ? this.val.tagCh_doWait_Kidoku ? this.val.tagCh_msecWait_Kidoku : 0 : this.val.tagCh_doWait ? this.val.tagCh_msecWait : 0;
	}
	#he(e) {
		return this.#a.bracket2macro(e, this.hTag, this.#e, this.#n), !1;
	}
	#ge(e) {
		return this.#a.char2macro(e, this.hTag, this.#e, this.#n), !1;
	}
	#_e = /["'#;\\\]　]+/;
	#ve(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		if (t in this.hTag) throw `[${t}]はタグかすでに定義済みのマクロです`;
		if (this.#_e.test(t)) throw `[${t}]はマクロ名として異常です`;
		let n = this.#r, r = new c(this.#t, this.#n);
		for (this.#ye += "|" + t, this.#be = RegExp(`\\[(${this.#ye})\\b`), this.hTag[t] = (t) => (this.#G(t), this.val.setMp({
			...t,
			"const.sn.macro": JSON.stringify({ name: e.name }),
			"const.sn.me_call_scriptFn": this.#t
		}), this.val.setVal_Nochk("mp", "const.sn.me_call_scriptFn", this.#t), this.#r = n, this.#ce(r), !1); this.#n < this.#e.len; ++this.#n) {
			this.#e.aLNum[this.#n] ||= this.#r;
			let e = this.#e.aToken[this.#n];
			if (e.search(this.#ie) > -1) return ++this.#n, !1;
			let t = e.charCodeAt(0);
			t === 10 ? this.#r += e.length : t === 91 && (this.#r += p(e));
		}
		throw `マクロ[${t}]定義の終端・[endmacro]がありません`;
	}
	#ye = "call";
	#be = /\[(call)\b/;
	#xe(e) {
		if ("fn" in e != "label" in e) throw "fnとlabelはセットで指定して下さい";
		let t = n(e, "place", 0), r = this.val.getMark(t);
		if (!r) throw `place=${String(t)} は存在しません`;
		return this.loadFromMark(e, r, 2);
	}
	loadFromMark(e, t, n = 0) {
		this.hTag.clear_event({}), this.val.mark2save(t), this.val.setMp(s()), this.#j.recPagebreak();
		let a = [];
		n !== 1 && (a = this.sndMng.playLoopFromSaveObj(n === 2)), r(e, "do_rec", !0) && (this.#Ce = {
			hSave: this.val.cloneSave(),
			hPages: { ...t.hPages },
			aIfStk: [...t.aIfStk]
		});
		let o = {
			enabled: !!this.val.getVal("save:const.sn.autowc.enabled"),
			text: String(this.val.getVal("save:const.sn.autowc.text@str") ?? ""),
			time: String(this.val.getVal("save:const.sn.autowc.time@str") ?? "")
		};
		this.hTag.autowc(o), this.#V = [...this.#Ce.aIfStk], this.#i = [], v.stopEndTrans(), v.stopAllTw();
		let c = this.#j.playback(this.#Ce.hPages);
		y.isRestoring = !0;
		let l = Promise.allSettled([...a, ...c]).then(() => {
			y.isRestoring = !1, this.#j.cover(!1);
		}), { index: u, fn: d } = e;
		if (u) return i.debugLog && console.log(`📜 %cloadFromMark index:${String(u)} move!%c fn:${d ?? ""}`, "color:#3B0;", ""), l.then(() => {
			this.#Q(d, "", u) || this.main.resume();
		}).catch((e) => console.error("loadFromMark e:%o", e)), !0;
		this.#j.cover(!0);
		let f = String(this.val.getVal("save:const.sn.scriptFn")), p = Number(this.val.getVal("save:const.sn.scriptIdx"));
		delete this.#oe[f];
		let { label: m } = e;
		return l.then(m ? () => {
			this.#t = f, this.#n = p, this.hTag.call({
				...d ? { fn: d } : {},
				label: m
			}) || this.main.resume();
		} : () => {
			this.#Q(f, "", p) || this.main.resume();
		}).catch((e) => console.error("loadFromMark e:%o", e)), !0;
	}
	#Se(e) {
		let n = this.val.getMark(0);
		if (!n) return !1;
		delete this.#oe[t(n.hSave["const.sn.scriptFn"])];
		let r = {};
		for (let e in this.#oe) try {
			this.#f(e + "@");
		} catch {
			r[e] = this.#oe[e];
		}
		return this.#oe = r, e.do_rec = !1, this.loadFromMark(e, n, 1);
	}
	#Ce = {
		hSave: a(),
		hPages: {},
		aIfStk: [-1]
	};
	#we = () => {
		let { fn: e, idx: t } = this.nowScrIdx();
		return this.val.setVal_Nochk("save", "const.sn.scriptFn", e), this.val.setVal_Nochk("save", "const.sn.scriptIdx", t), this.#Ce = {
			hSave: this.val.cloneSave(),
			hPages: this.#j.record(),
			aIfStk: this.#V.slice(this.#i.length)
		}, !1;
	};
	nowScrIdx() {
		if (this.#i.length === 0) return {
			fn: this.#t,
			idx: this.#n
		};
		let e = this.#i[0];
		return {
			fn: e.fn,
			idx: e.idx
		};
	}
	nowMark() {
		return { ...this.#Ce };
	}
	nowScrFnLn() {
		let { fn: e, idx: t } = this.nowScrIdx(), n = this.#oe[e];
		return {
			fn: e,
			...this.#P(n, t)
		};
	}
	#Te(e) {
		if (!("place" in e)) throw "placeは必須です";
		let t = e.place;
		delete e[":タグ名"], delete e.place, e.text = e.text ?? "", this.#Ce.json = e, this.val.setMark(t, this.#Ce);
		let n = Number(this.val.getVal("sys:const.sn.save.place"));
		return t === n && this.val.setVal_Nochk("sys", "const.sn.save.place", n + 1), !1;
	}
	recodeDesign(e) {
		let t = "", n = 0, r = this.#i.length;
		if (e.design_unit && r > 0) {
			let e = this.#i[0];
			t = e.fn, n = e.idx;
		} else t = this.#t, n = this.#n;
		e[":path"] = this.#p(t);
		let i = this.#oe[t], a = this.#P(i, n);
		e[":ln"] = a.ln, e[":col_s"] = a.col_s, e[":col_e"] = a.col_e;
		let o = n - 1;
		e[":idx_tkn"] = o, e[":token"] = i.aToken[o] ?? "", this.sys.send2Dbg("_recodeDesign", e);
	}
	replace(e, t) {
		this.#e.aToken[e] = t;
	}
};
export { x as ScriptIterator };

//# sourceMappingURL=ScriptIterator.js.map