import { a as e, c as t, f as n, o as r, t as i, u as a } from "./CmnLib.js";
import { t as o } from "./CmnInterface.js";
import { n as s, r as c, t as x } from "./CallStack.js";
import { a as u, i as d, n as f, o as p, r as m } from "./Main.js";
import { t as h } from "./RubySpliter.js";
import { t as g } from "./DebugMng.js";
import { n as _ } from "./ConfigBase.js";
import { n as v, r as y, t as b } from "./Reading.js";
import "./SndBuf.js";
import { l } from "./EventListenerCtn.js";
// src/sn/ScriptIterator.ts
var S = class S {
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
		this.#i || --this.#n;
	}
	#r = 0;
	get lineNum() {
		return this.#r;
	}
	addLineNum = (e) => {
		this.#r += e;
	};
	jumpJustBefore() {
		this.#i || this.#n < 0 || (this.#i = !0, this.#fe(this.#t, "", --this.#n));
	}
	#i = !1;
	#a = [];
	#o;
	#s = new p();
	constructor(e, t, n, r, a, o, s) {
		this.cfg = e, this.hTag = t, this.main = n, this.val = r, this.prpPrs = a, this.sndMng = o, this.sys = s, t.let_ml = (e) => this.#R(e), t.endlet_ml = () => !1, t.dump_stack = () => this.#z(), t.dump_script = (e) => this.#V(e), t.else = t.elsif = t.endif = () => this.#J(), t.if = (e) => this.#Y(e), t.call = (e) => this.#X(e), t.jump = (e) => this.#$(e), t.pop_stack = (e) => this.#oe(e), t.return = (e) => this.#se(e), t.bracket2macro = (e) => this.#Le(e), t.char2macro = (e) => this.#Re(e), t.endmacro = (e) => this.#se(e), t.macro = (e) => this.#Be(e), t.load = (e) => this.#Ge(e), t.reload_script = (e) => this.#qe(e), t.record_place = () => this.#Xe(), t.save = (e) => this.#Ze(e), e.oCfg.debug.token && (this.#ge = (e) => {
			e.trim() !== "" && console.log(`🌱 トークン ${this.#t}:${String(this.#r)} (i:${String(this.#n)} cs:${String(this.#a.length)}) %c【${e}】`, "background-color:#350;");
		}), e.oCfg.debug.tag && (this.#k = (e) => console.log(`🌲 タグ解析 ${this.#t}:${String(this.#r)} (i:${String(this.#n)} cs:${String(this.#a.length)}) %c[${e} %o]`, "background-color:#30B;", this.#s.hPrm)), r.defTmp("const.sn.aIfStk.length", () => this.#q.length), r.defTmp("const.sn.vctCallStk.length", () => this.#a.length), this.#o = new f(e);
		let c = e.oCfg.init.escape;
		if (this.#o.setEscape(c), h.setEscape(c), i.isDbg) {
			this.#h, s.addHook((e, t) => this.#h[e]?.(t)), this.isBreak = (e) => this.#E(e);
			let e = this.analyzeInit.bind(this);
			this.analyzeInit = () => {
				this.sys.isDbgOpen ? (this.analyzeInit = () => {}, this.sys.send2Dbg("hi", {}), this.main.setLoop(!1), this.#u = (t) => {
					clearTimeout(this.#l), this.#l = void 0, this.#u = void 0, this.#d = !0, console.warn(t), this.analyzeInit = e, this.analyzeInit(), this.main.setLoop(!0);
				}, this.#l = setTimeout(() => this.#u?.("デバッガから auth が届かないので、冒頭停止せずに開始します"), S.MS_AUTH_TIMEOUT)) : (console.warn("デバッガに接続できていないので、デバッグせずに始めます"), this.analyzeInit = e, this.analyzeInit());
			}, this.#h.dbgClose = () => {
				this.#u ? this.#u("auth を待つ間にデバッガが切断されたので、冒頭停止せずに開始します") : this.#h.disconnect({});
			}, this.#h.auth = (t) => {
				clearTimeout(this.#l), this.#l = void 0, this.#u = void 0;
				let n = t.hBreakpoint.hFn2hLineBP;
				for (let [e, t] of Object.entries(n)) this.#c(e, t);
				S.#w = {};
				for (let e of t.hBreakpoint.aFunc) S.#w[e.name] = 1;
				if (!this.#d) {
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
	#c(e, t) {
		S.#C[this.#_(e)] = t;
	}
	static MS_AUTH_TIMEOUT = 5e3;
	#l;
	#u;
	#d = !1;
	#f = !1;
	#p(e) {
		this.#f = !0, this.main.setLoop(!1, e);
	}
	#m() {
		this.#f = !1, this.main.setLoop(!0);
	}
	destroy() {
		clearTimeout(this.#l), this.#u = void 0, this.isBreak = this.#Xe = () => !1;
	}
	#h = {
		auth: () => {},
		disconnect: () => {
			S.#C = {}, S.#w = {}, this.isBreak = () => !1, this.#f && this.#h.continue({}), this.#T = 0;
		},
		restart: () => {
			this.isBreak = () => !1;
		},
		add_break: (e) => this.#c(e.fn, e.o),
		data_break: (e) => {
			this.#T === 0 && (this.#T = 1, this.#p(`変数 ${String(e.dataId)}【${String(e.old_v)}】→【${String(e.new_v)}】データブレーク`), this.sys.callHook("stopOnDataBreakpoint", {}), this.sys.send2Dbg("stopOnDataBreakpoint", {}));
		},
		set_func_break: (e) => {
			S.#w = {};
			for (let t of e.a) S.#w[t.name] = 1;
			this.sys.send2Dbg(e.ri, {});
		},
		stack: (e) => this.sys.send2Dbg(e.ri, { a: this.#O() }),
		eval: (e) => {
			this.sys.send2Dbg(e.ri, { v: this.prpPrs.parse(e.txt) });
		},
		continue: () => {
			this.#S() || (this.#n -= this.#x, this.#T = 3, this.#m());
		},
		stepover: (e) => this.#v(e),
		stepin: () => {
			if (this.#S()) return;
			let e = this.#e.aToken[this.#n - this.#x];
			this.sys.callHook(`stopOnStep${this.#We.test(e ?? "") ? "In" : ""}`, {}), this.#n -= this.#x, this.#T = this.#T === 1 ? 4 : 5, this.#m();
		},
		stepout: (e) => {
			this.#S() || (this.#a.length > 0 ? this.#y(!0) : this.#v(e));
		},
		pause: () => {
			this.#T = 4, this.#p("一時停止"), this.sys.send2Dbg("stopOnStep", {});
		},
		stopOnEntry: () => {
			this.#T = 4, this.#p("一時停止"), this.sys.send2Dbg("stopOnEntry", {});
		}
	};
	#g = (e) => this.cfg.searchPath(e, _.SCRIPT);
	#_ = (e) => this.sys.pathBaseCnvSnPath4Dbg + this.#g(e);
	#v(e) {
		if (this.#S()) return;
		let t = this.#e.aToken[this.#n - this.#x];
		this.#We.test(t ?? "") ? this.#y(!1) : (this.sys.callHook("stopOnStep", {}), this.#h.stepin(e));
	}
	#y(e) {
		this.sys.callHook(`stopOnStep${e ? "Out" : ""}`, {}), this.#b = this.#a.length - +!!e, this.#n -= this.#x, this.#T = e ? 7 : 6, this.#m();
	}
	#b = 0;
	get #x() {
		return +(this.#T === 2 || this.#T === 4);
	}
	#S() {
		return this.#n < this.#e.len ? !1 : (this.sys.callHook("stopOnEntry", {}), this.main.setLoop(!1, "スクリプト終端です isIdxOverLast"), !0);
	}
	static #C = {};
	static #w = {};
	#T = 0;
	isBreak = (e) => !1;
	#E(e) {
		switch (this.#T) {
			case 6:
				this.#D(), this.#T = 7;
				break;
			case 7:
				if (this.#a.length !== this.#b) break;
				return this.#T = 4, this.#p("ステップ実行"), this.sys.send2Dbg("stopOnStep", {}), !0;
			case 5:
				this.#D(), this.#T = 4;
				break;
			case 4: return this.#D(), this.#p("ステップ実行"), this.sys.send2Dbg("stopOnStep", {}), !0;
			case 3:
				this.#D(), this.#T = 0;
				break;
			default:
				if (d(e) in S.#w) return this.#T = 2, this.#p(`関数 ${e} ブレーク`), this.sys.callHook("stopOnBreakpoint", {}), this.sys.send2Dbg("stopOnBreakpoint", {}), !0;
				{
					let e = S.#C[this.#_(this.#t)];
					if (!e) break;
					let t = e[this.#r];
					if (!t) break;
					if (t.condition) {
						if (!this.prpPrs.parse(t.condition)) break;
					} else if ("hitCondition" in t && --t.hitCondition > 0) break;
					let n = this.#T === 0;
					this.#T = 2, this.#p(n ? (t.condition ? "条件" : "ヒットカウント") + "ブレーク" : "ステップ実行");
					let r = n ? "stopOnBreakpoint" : "stopOnStep";
					this.sys.callHook(r, {}), this.sys.send2Dbg(r, {});
				}
				return !0;
		}
		return !1;
	}
	#D() {
		let e = S.#C[this.#_(this.#t)]?.[this.#r];
		e?.hitCondition && --e.hitCondition;
	}
	#O() {
		let e = +(this.#T === 3), t = this.#e.aToken[this.#n - 1 + e] ?? "", n = this.#_(this.#t), r = t.startsWith("[") ? d(t) : "", i = this.#n < 0 ? "（停止中）" : r ? `[${r}]` : t, a = String(this.val.getVal("mp:const.sn.macro") ?? "{}"), o = this.#B(this.#e, this.#n), s = [{
			fn: n,
			ln: o.ln,
			col: o.col_s + 1,
			nm: i,
			ma: a
		}], c = this.#a.length;
		if (c === 0) return s;
		for (let e = c - 1; e >= 0; --e) {
			let t = this.#a[e];
			if (t.idx < 0) {
				s.push({
					fn: this.#_(t.fn),
					ln: 1,
					col: 1,
					nm: "（停止中）",
					ma: t.csArg[":hMp"]["const.sn.macro"]
				});
				continue;
			}
			let n = this.#Se[t.fn];
			if (!n) continue;
			let r = n.aToken[t.idx - 1];
			if (!r) continue;
			let i = this.#B(n, t.idx), a = r.startsWith("[") ? d(r) : "";
			s.push({
				fn: this.#_(t.fn),
				ln: i.ln,
				col: i.col_s + 1,
				nm: a ? `[${a}]` : r,
				ma: t.csArg[":hMp"]["const.sn.macro"]
			});
		}
		return s;
	}
	#k = (e) => {};
	async タグ解析(e, t) {
		let n = this.hTag[e];
		if (!n) throw `未定義のタグ【${e}】です`;
		try {
			return await this.#j(e, t, n);
		} catch (t) {
			if (this.#n < 0 || !this.#A.has(e)) throw t;
			this.#Oe(t instanceof r || String(t).startsWith("{ET}") ? t : `[${e}]例外 ${t instanceof Error ? `mes=${t.message}(${t.name})` : String(t)}`);
		}
	}
	#A = /* @__PURE__ */ new Set([
		"if",
		"elsif",
		"else",
		"s",
		"l",
		"p",
		"waitclick",
		"wait",
		"wt",
		"wv",
		"wait_tsy",
		"wb",
		"wf",
		"wl",
		"ws",
		"wq",
		"jump",
		"call",
		"return",
		"endmacro",
		"load",
		"reload_script",
		"macro"
	]);
	async #j(n, r, i) {
		this.#s.parse(r), this.#k(n);
		let a = this.#s.hPrm;
		if (a.cond) {
			let e = a.cond.val;
			if (!e || e.startsWith("&")) throw "属性condは「&」が不要です";
			let t = this.prpPrs.parse(e), n = String(t);
			if (n === "null" || n === "undefined" || !t) return !1;
		}
		let o = {}, c = this.#a.at(-1)?.csArg ?? s(), x = this.#a.length;
		if (this.#s.isKomeParam) {
			if (x === 0) throw "属性「*」はマクロのみ有効です";
			o = Object.fromEntries(Object.entries(c).filter(([e]) => !e.startsWith(":")));
		}
		o[":タグ名"] = n;
		for (let [e, { val: t, def: n }] of Object.entries(a)) {
			let r = t;
			if (t.startsWith("%")) {
				if (x === 0) throw "属性「%」はマクロ定義内でのみ使用できます（そのマクロの引数を示す簡略文法であるため）";
				let t = c[r.slice(1)];
				if (t) {
					o[e] = t;
					continue;
				}
				if (n === void 0 || n === "null") continue;
				r = n;
			}
			(r = this.prpPrs.getValAmpersand(r ?? "")) === "undefined" ? n !== void 0 && (r = this.prpPrs.getValAmpersand(n)) !== "undefined" && (o[e] = r) : o[e] = r;
		}
		if (b.needGoTxt && this.#M.has(n)) {
			let { promise: t, resolve: n } = Promise.withResolvers();
			b.beginProc(e, () => n(0), !1, () => n(0)), b.goTxt(), this.val.saveKidoku(), await t;
		}
		this.#N.has(n) && (this.#I.hideHint(), y.stopEndTrans());
		let u = this.#P[n];
		return u && t(o, "canskip", this.#F[n] ?? !0) && this.#I.isSkipping ? u(o) : i(o);
	}
	#M = /* @__PURE__ */ new Set([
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
	#N = /* @__PURE__ */ new Set([
		"finish_trans",
		"trans",
		"quake",
		"stop_quake",
		"add_filter"
	]);
	#P = {
		wt: () => (y.stopEndTrans(), !1),
		wait_tsy: (e) => this.hTag.stop_tsy(e),
		wait: (e) => (a(e, "time", NaN), !1),
		wb: () => this.hTag.stopfadese({ buf: "BGM" }),
		wf: (e) => this.hTag.stopfadese(e),
		wq: () => this.hTag.stop_quake({}),
		quake: () => !1
	};
	#F = {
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
	#I;
	#L;
	setOtherObj(e, t) {
		this.#I = e, this.#L = t;
	}
	#R(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		let n = "", r = this.#e.len;
		for (; this.#n < r && (n = this.#e.aToken[this.#n]) === ""; ++this.#n);
		return e.text = n, e.cast = "str", this.hTag.let(e), this.#n += 2, this.#r += m(n), !1;
	}
	#z() {
		let e = this.#B(this.#e, this.#n), t = `スクリプト現在地 fn:${this.#t} ${this.#n < 0 ? "（停止中）" : `line:${String(e.ln)} col:${String(e.col_s + 1)}`}`;
		console.group(`🥟 [dump_stack] ${t}`);
		let n = this.#a.length;
		if (n > 0) {
			console.info(t);
			for (let e = n - 1; e >= 0; --e) {
				let t = this.#a[e], r = t.csArg[":hMp"], i = r ? r[":タグ名"] : void 0, a = t.csArg[":タグ名"] ?? "", o = this.#B(this.#Se[t.fn], t.idx);
				console.info(`${String(n - e)}つ前のコール元 fn:${t.fn} ${t.idx < 0 ? "（停止中）" : `line:${String(o.ln)} col:${String(o.col_s + 1)}`}${i ? "（[" + i + "]マクロ内）" : " "}で [${a} ...]をコール`);
			}
		}
		return console.groupEnd(), !1;
	}
	#B(e, t) {
		let n = {
			ln: 1,
			col_s: 0,
			col_e: 0
		};
		if (!e || t <= 0 || t > e.aToken.length) return n;
		let r = t - 1;
		if (!e.aLNum[r]) for (let t = 0, n = 1; t <= r; ++t) {
			n = e.aLNum[t] ||= n;
			let r = e.aToken[t];
			n += m(r);
		}
		let i = n.ln = e.aLNum[r];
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
	#V(e) {
		let { set_fnc: n, break_fnc: r } = e;
		if (!n) throw "set_fncは必須です";
		if (this.#H = globalThis[n], !this.#H) {
			if (t(e, "need_err", !0)) throw `HTML内に関数${n}が見つかりません`;
			return this.#H = () => {}, !1;
		}
		if (this.noticeBreak = (e) => {
			if (this.#W !== this.#t) {
				let e = this.#t in this.#Se;
				this.#W = e ? this.#t : "";
				let t = () => this.#e.aToken.join("");
				this.#H(e ? this.#G[this.#t] ??= t() : t());
			}
			this.#U(this.#r, e);
		}, this.noticeBreak(!0), !r) return !1;
		if (this.#U = globalThis[r], !this.#U) {
			if (t(e, "need_err", !0)) throw `HTML内に関数${r}が見つかりません`;
			this.#U = () => {};
		}
		return !1;
	}
	#H = () => {};
	#U = () => {};
	#W = "";
	#G = {};
	noticeBreak = (e) => {};
	#K = 5;
	dumpErrForeLine() {
		if (this.#n <= 0) {
			console.group(`🥟 Error line (from 0 rows before) fn:${this.#t}`), console.groupEnd();
			return;
		}
		let e = "";
		for (let t = Math.min(this.#n, this.#e.aToken.length) - 1; t >= 0 && (e = String(this.#e.aToken[t]) + e, !(m(e) >= this.#K)); --t);
		let t = e.split("\n").slice(-this.#K), n = t.length;
		console.group(`🥟 Error line (from ${String(n)} rows before) fn:${this.#t}`);
		let r = String(this.#r).length, i = this.#B(this.#e, this.#n);
		for (let e = 0; e < n; ++e) {
			let a = this.#r - n + e + 1, o = `${String(a).padStart(r, " ")}: %c`, s = t[e], c = s.length > 75 ? s.slice(0, 75) + "…" : s;
			e === n - 1 ? console.info(o + c.slice(0, i.col_s) + "%c" + c.slice(i.col_s), "color: black; background-color: skyblue;", "color: black; background-color: pink;") : console.info(o + c, "color: black; background-color: skyblue;");
		}
		console.groupEnd();
	}
	#q = [-1];
	#J() {
		let e = this.#q[0];
		if (!e) throw "this.#aIfStk が異常です";
		if (e === -1) throw "ifブロック内ではありません";
		return this.#n = e, this.#q.shift(), !1;
	}
	#Y(e) {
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
			if (this.#r += m(t), i !== 91) continue;
			let [o, s] = u(t);
			if (!(o in this.hTag)) throw `未定義のタグ[${o}]です`;
			switch (this.#s.parse(s), o) {
				case "if":
					++n;
					break;
				case "elsif":
					{
						if (n > 0 || r > -1) break;
						let e = this.#s.hPrm.exp?.val;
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
					return r === -1 ? (++this.#n, this.#e.aLNum[this.#n] += a) : (this.#q.unshift(this.#n + 1), this.#n = r, this.#r = this.#e.aLNum[this.#n]), !1;
			}
		}
		throw "[endif]がないままスクリプト終端です";
	}
	#X(e) {
		t(e, "count", !1) || this.#Ie();
		let { fn: n } = e;
		return this.#Z(n, e.label), this.#Q({ ...e }, v.popLocalEvts()), this.#we = this.#a.at(-1), t(e, "clear_local_event", !1) && this.hTag.clear_event({}), this.#fe(n, e.label);
	}
	#Z(e, t) {
		if (e) try {
			this.#g(e);
		} catch (e) {
			this.#Oe(e);
		}
		this.#pe(e, t);
	}
	#Q(e, t) {
		let n = {
			...e,
			...t ? { ":hEvt1Time": t } : {},
			":hMp": this.val.cloneMp(),
			":lenIfStk": this.#q.length
		};
		this.#Se[this.#t] === this.#e && (this.#e.aLNum[this.#n] = this.#r), this.#le || (n[":resvToken"] = "", this.#ue()), this.#a.push(new x(this.#t, this.#n, n)), this.#q.unshift(-1);
	}
	#$(e) {
		return this.#Z(e.fn, e.label), t(e, "count", !0) || this.#Ie(), this.#ne(e.fn), this.#q[0] = -1, this.#fe(e.fn, e.label);
	}
	jumpByRsv(e) {
		return this.#ee = v.localEvts, this.hTag.clear_event({}), this.hTag.jump(e);
	}
	#ee;
	#te() {
		this.#we = void 0, this.#re = [], this.#ee = void 0;
	}
	#ne(e) {
		let t = this.#a.findLastIndex((e) => e.idx < 0), n = this.#a[t];
		if (e && n && !n.isLeft && e !== (n.leftFrom ?? this.#t)) {
			n.leftFrom ??= this.#t, this.#re = this.#a.slice(t);
			for (let e of this.#re) e.isLeft = !0;
		}
	}
	#re = [];
	#ie() {
		return this.#a.findLastIndex((e) => e.isLeft) + 1;
	}
	#ae() {
		return this.#a.findLastIndex((e) => e.idx < 0 || e.isLeft) + 1;
	}
	#oe(e) {
		if (t(e, "clear", !1)) this.#a = [];
		else if (!this.#a.pop()) throw "スタックが空です";
		this.#ue(), this.#q = [-1];
		for (let e of this.#a) e.csArg[":lenIfStk"] = 1;
		return this.val.setMp(c()), !1;
	}
	#se(e) {
		(e.fn || e.label) && this.#Z(e.fn, e.label);
		let t = this.#a.pop();
		if (!t) throw "スタックが空です";
		let n = t.csArg;
		this.#q = this.#q.slice(-n[":lenIfStk"]);
		let r = n[":hMp"];
		r && this.val.setMp(r);
		let i = n[":resvToken"];
		i ? this.nextToken = () => (this.#ue(), i) : this.#ue(), n[":hEvt1Time"] && v.pushLocalEvts(n[":hEvt1Time"]);
		let { fn: a, label: o } = e;
		if (a || o) return this.#fe(a, o);
		let s = t === this.#ce;
		return t.fn in this.#Se ? (this.#Ae(t), s && this.hTag.record_place({}), !1) : this.#fe(t.fn, "", t.idx, !s);
	}
	#ce;
	#le = "";
	#ue() {
		this.#le = "", this.nextToken = () => this.#he();
	}
	#de = "";
	#fe(e = "", t = "", n = 0, a = !1) {
		i.debugLog && console.log(`📜 %c1:jumpWork%c fn:${e} lbl:${t} idx:${String(n)}`, "color:#3B0;", ""), this.#pe(e, t);
		let o = this.#Ve, s;
		if (this.#Ve = void 0, t ? (this.#de = t, this.#de.startsWith("**") || (this.#n = n)) : (this.#de = "", this.#n = n), !e) return this.#me(), !1;
		try {
			if (e.includes("@")) throw "[jump系] fn には文字「@」は禁止です";
			s = this.#g(e);
		} catch (e) {
			this.#Oe(e);
		}
		this.#t = e;
		let c = this.#Se[e];
		if (c) return this.#e = c, this.#Ve = o, this.#me(), !1;
		if (n < 0 && !t) return this.#Ee(), !1;
		let x = this.#n, u = this.#de, d = `jumpWork fn:${e}`;
		b.beginProc(d);
		let f = "", p = new l();
		try {
			f = this.#g(e + "@"), p.add({
				name: e + ":base",
				url: s
			}), p.add({
				name: e,
				url: f
			});
		} catch {
			p.add({
				name: e,
				url: s
			});
		}
		let m = !1;
		return p.use((e, t) => {
			this.sys.dec(e.extension, e.data).then((n) => {
				e.data = n, t();
			}).catch((n) => {
				m = !0, this.main.errScript(`[jump系]snロード失敗です fn:${e.name} ${String(n)}`, !1), t();
			});
		}).load((t, n) => {
			b.endProc(d);
			try {
				if (m) throw new r(`snロード失敗です fn:${e}`);
				if (f) {
					let t = n[e + ":base"].data, r = n[e].data, i = t.split("\n"), a = r.split("\n"), o = i.length, s = a.length;
					for (let e = 0; e < s && e < o; ++e) a[e] ||= i[e] ?? "";
					n[e].data = a.join("\n"), delete n[e + ":base"];
				}
				if (this.#t = e, this.#n = x, this.#de = u, this.nextToken = this.#he, this.#r = 1, !this.#Ce(n[e].data)) return;
				if (this.#Ve = o, this.analyzeInit(), this.#te(), !a) {
					let e = this.#n;
					this.#n = x, this.hTag.record_place({}), this.#n = e, this.#Ye ??= this.#Je;
				}
			} catch (t) {
				this.#Se[e] || this.#Ee();
				try {
					String(t).startsWith("{ET}") ? console.error(String(t)) : t instanceof r || this.main.errScript(`[jump系]例外 fn:${e} ${t instanceof Error ? `mes=${t.message}(${t.name})` : String(t)}`, !1);
				} finally {
					this.#ke();
				}
			}
		}), !0;
	}
	#pe(e = "", t = "") {
		let n = !e && !t ? "[jump系] fnまたはlabelは必須です" : t && !t.startsWith("*") ? "[jump系] labelは*で始まります" : "";
		n && this.#Oe(n);
	}
	#me() {
		try {
			this.analyzeInit();
		} catch (e) {
			this.#Oe(e);
		}
		this.#te();
	}
	analyzeInit() {
		i.debugLog && console.log(`📜 %c9:analyzeInit%c fn:${this.#t} lbl:${this.#de} idx:${String(this.#n)}`, "color:#3B0;", "");
		let e = this.#Ve;
		e && (this.#Ve = void 0, this.#n = e(this.#e));
		let t = this.#xe(this.#e, !!this.val.getVal("mp:const.sn.macro.name"), this.#r, this.#de, this.#n);
		this.#n = t.idx, this.#r = t.ln;
	}
	nextToken = () => "";
	#he() {
		if (this.#n < 0) return "[s]";
		if (this.#_e()) return "";
		this.#Pe(), this.#i = !1, this.#e.aLNum[this.#n] ||= this.#r;
		let e = this.#e.aToken[this.#n];
		return this.#ge(e), ++this.#n, e;
	}
	#ge = (e) => {};
	#_e() {
		if (this.#n < this.#e.len) return !1;
		let e = "スクリプト終端です errOverScr";
		throw this.main.errScript(e, !1), new r(e);
	}
	#ve = /(\*{2,})([^|]*)/;
	#ye = /^\[macro\s/;
	#be = /^\[endmacro[\s\]]/;
	#xe(e, t, n, r, i) {
		let a = e.aToken.length, o = n, s = r;
		if (!s) {
			if (i < 0 || this.#_e()) return {
				idx: i,
				ln: o
			};
			if (e.aLNum[i]) o = e.aLNum[i];
			else {
				o = 1;
				for (let t = 0; t < i; ++t) {
					e.aLNum[t] ||= o;
					let n = e.aToken[t];
					o += m(n);
				}
				e.aLNum[i] = o;
			}
			return {
				idx: i,
				ln: o
			};
		}
		e.aLNum[0] = 1;
		let c = s.match(this.#ve);
		if (c) {
			s = c[1], i < 0 && g.myTrace("[jump系] 停止中は無名ラベルへ飛べません", "ET");
			let n = i;
			switch (c[2]) {
				case "before":
					for (; e.aToken[--n] !== s;) n <= 0 && g.myTrace(`[jump系 無名ラベルbefore] 
						${String(o)} 行目以前で ${t ? "マクロ内に" : ""} ラベル【 ${s} 】がありません`, "ET"), t && e.aToken[n].search(this.#ye) > -1 && g.myTrace("[jump系 無名ラベルbefore] マクロ内にラベル【" + s + "】がありません", "ET");
					return {
						idx: n + 1,
						ln: e.aLNum[n]
					};
				case "after":
					for (; e.aToken[++n] !== s;) n === a && g.myTrace(`[jump系 無名ラベルafter] ${String(o)} 行目以後でマクロ内にラベル【${s}】がありません`, "ET"), e.aToken[n].search(this.#be) > -1 && g.myTrace(`[jump系 無名ラベルafter] ${String(o)} 行目以後でマクロ内にラベル【 ${s} 】がありません`, "ET");
					return {
						idx: n + 1,
						ln: e.aLNum[n]
					};
				default: g.myTrace("[jump系] 無名ラベル指定【label=" + s + "】が間違っています", "ET");
			}
		}
		o = 1;
		let x = RegExp("^" + s.replaceAll("*", "\\*") + "(?=\\s|;|\\[|\\||$)"), u = !1;
		for (let t = 0; t < a; ++t) {
			e.aLNum[t] ||= o;
			let n = e.aToken[t];
			if (u) {
				this.#o.testTagEndLetml(n) ? u = !1 : o += m(n);
				continue;
			}
			let r = n.charCodeAt(0);
			if (r === 10) o += n.length;
			else if (r === 42) {
				if (n.search(x) > -1) return {
					idx: t + 1,
					ln: o
				};
			} else r === 91 && (o += m(n), this.#o.testTagLetml(n) && (u = !0));
		}
		throw u ? "[let_ml]の終端・[endlet_ml]がありません" : (g.myTrace(`[jump系] ラベル【${s}】がありません`, "ET"), "Dummy");
	}
	#Se = Object.create(null);
	#Ce(e) {
		let t = "";
		try {
			t = "ScriptIterator.resolveScript";
			let n = this.#o.resolveScript(e);
			t = "ScriptIterator.replaceScript_Wildcard", this.#Ne(n), this.#Se[this.#t] = this.#e = n, delete this.#G[this.#t], this.#W = "";
		} catch (e) {
			return e instanceof Error ? t += `例外 mes=${e.message}(${e.name})` : t = String(e), this.#Ee(), this.main.errScript(t, !1), this.#ke(), !1;
		}
		return this.val.touchAreaKidoku(this.#t), !0;
	}
	#we;
	#Te() {
		let e = this.#we;
		if (this.#we = void 0, !e || this.#a.at(-1) !== e) return;
		this.#a.pop(), this.#q.shift(), this.val.setMp(e.csArg[":hMp"]);
		let t = e.csArg[":hEvt1Time"];
		t && v.pushLocalEvts(t);
	}
	#Ee() {
		this.#e = {
			aToken: ["[s]"],
			len: 1,
			aLNum: [1]
		}, this.val.touchAreaKidoku(this.#t);
	}
	#De() {
		this.#ke(), this.main.resume();
	}
	#Oe(e) {
		let t = String(e).startsWith("{ET}");
		try {
			!t && !(e instanceof r) && this.main.errScript(String(e), !1);
		} finally {
			this.#De();
		}
		throw t ? e : new r(String(e));
	}
	#ke() {
		this.#Te(), this.#ee &&= (v.pushLocalEvts(this.#ee), void 0);
		for (let e of this.#re) e.isLeft = !1;
		this.#re = [], this.#n = -1, this.#de = "", this.#Ve = void 0, this.#ue();
	}
	#Ae(e) {
		this.#t = e.fn, this.#n = e.idx;
		let t = this.#Se[this.#t];
		t && (this.#e = t);
		let { aLNum: n, len: r } = this.#e;
		n[e.idx] ? this.#r = n[e.idx] : e.idx < r && (this.#r = this.#xe(this.#e, !1, 1, "", e.idx).ln);
	}
	#je = /^\[(call|loadplugin)\s/;
	#Me = /\bfn\s*=\s*[^\s\]]+/;
	#Ne(e) {
		for (let t = e.len - 1; t >= 0; --t) {
			let r = e.aToken[t];
			if (!this.#je.test(r)) continue;
			let [i, a] = u(r);
			this.#s.parse(a);
			let o = this.#s.hPrm.fn;
			if (!o) continue;
			let { val: s } = o;
			if (!s.endsWith("*")) continue;
			e.aToken.splice(t, 1, "	", "; " + r), e.aLNum.splice(t, 1, NaN, NaN);
			let c = i === "loadplugin" ? _.CSS : _.SN, x = this.cfg.matchPath("^" + s.slice(0, -1) + ".*", c);
			for (let i of x) {
				let a = r.replace(this.#Me, "fn=" + decodeURIComponent(n(i[c])));
				e.aToken.splice(t, 0, a), e.aLNum.splice(t, 0, NaN);
			}
		}
		e.len = e.aToken.length;
	}
	#Pe() {
		let e = this.val.touchAreaKidoku(this.#t);
		this.#a.length > this.#ae() ? e.record(this.#n) : (this.#Fe = e.search(this.#n), this.val.setVal_Nochk("tmp", "const.sn.isKidoku", this.#Fe), this.#Fe || e.record(this.#n));
	}
	#Fe = !1;
	get isKidoku() {
		return this.#Fe;
	}
	#Ie() {
		this.val.getAreaKidoku(this.#t)?.erase(this.#n), this.#Fe = !1;
	}
	get isNextKidoku() {
		let e = this.#t, t = this.#n, n = this.#e.len, r = this.#a[this.#ae()];
		if (r) {
			e = r.fn, t = r.idx;
			let i = this.#Se[e];
			i && (n = i.len);
		}
		return t === n ? !1 : this.val.getAreaKidoku(e)?.search(t) ?? !1;
	}
	get normalWait() {
		return this.#Fe ? this.val.tagCh_doWait_Kidoku ? this.val.tagCh_msecWait_Kidoku : 0 : this.val.tagCh_doWait ? this.val.tagCh_msecWait : 0;
	}
	#Le(e) {
		return this.#o.bracket2macro(e, this.hTag, this.#e, this.#n), !1;
	}
	#Re(e) {
		return this.#o.char2macro(e, this.hTag, this.#e, this.#n), !1;
	}
	#ze = /["'#;\\\]　]+/;
	#Be(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		if (t in this.hTag) throw `[${t}]はタグかすでに定義済みのマクロです`;
		if (this.#ze.test(t)) throw `[${t}]はマクロ名として異常です`;
		let n = this.#r, r = this.#e, i = new x(this.#t, this.#n), a = r.aToken[this.#n - 1], o = r.aToken.slice(0, this.#n - 1).filter((e) => e === a).length, s = (e) => {
			let n = e.aToken.flatMap((e, t) => e === a ? [t] : [])[o] ?? e.aToken.findIndex((e) => this.#He(e, t));
			if (n < 0) throw `マクロ[${t}]の定義が見つかりません`;
			return r = e, i = new x(i.fn, n + 1), i.idx;
		};
		for (this.#Ue += "|" + t.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&"), this.#A.add(t), this.#We = RegExp(`\\[(${this.#Ue})(?=[\\s;\\]]|$)`), this.hTag[t] = ((t) => (this.#Q(t), this.val.setMp({
			...t,
			"const.sn.macro": JSON.stringify({ name: e.name }),
			"const.sn.me_call_scriptFn": this.#t
		}), this.val.setVal_Nochk("mp", "const.sn.me_call_scriptFn", this.#t), this.#r = n, this.#Se[i.fn] === r ? (this.#Ae(i), !1) : (this.#Ve = s, this.#we = this.#a.at(-1), this.#fe(i.fn, "", i.idx, !0)))); this.#n < this.#e.len; ++this.#n) {
			this.#e.aLNum[this.#n] ||= this.#r;
			let e = this.#e.aToken[this.#n];
			if (e.search(this.#be) > -1) return ++this.#n, !1;
			this.#r += m(e);
		}
		throw `マクロ[${t}]定義の終端・[endmacro]がありません`;
	}
	#Ve;
	#He(e, t) {
		return this.#ye.test(e) ? (this.#s.parse(u(e)[1]), this.#s.hPrm.name?.val === t) : !1;
	}
	#Ue = "call";
	#We = /\[(call)(?=[\s;\]]|$)/;
	#Ge(e) {
		if ("fn" in e != "label" in e) throw "fnとlabelはセットで指定して下さい";
		let t = a(e, "place", 0), n = this.val.getMark(t);
		if (!n) throw `place=${String(t)} は存在しません`;
		return this.loadFromMark(e, n, 2);
	}
	loadFromMark(e, n, r = 0) {
		this.hTag.clear_event({}), this.val.mark2save(n), this.val.setMp(c()), this.#L.recPagebreak();
		let a = [];
		r !== 1 && (a = this.sndMng.playLoopFromSaveObj(r === 2)), t(e, "do_rec", !0) && (this.#Je = {
			hSave: this.val.cloneSave(),
			hPages: { ...n.hPages },
			aIfStk: [...n.aIfStk]
		});
		let o = {
			enabled: !!this.val.getVal("save:const.sn.autowc.enabled"),
			text: String(this.val.getVal("save:const.sn.autowc.text@str") ?? ""),
			time: String(this.val.getVal("save:const.sn.autowc.time@str") ?? "")
		}, s;
		this.hTag.autowc(o), this.#q = [...this.#Je.aIfStk], this.#a = [], this.val.getVal("save:const.sn.haltFloor") && this.#a.push(new x(String(this.val.getVal("save:const.sn.scriptFn")), -1, {
			":hMp": c(),
			":lenIfStk": 1
		})), y.stopEndTrans(), y.stopAllTw();
		try {
			s = this.#L.playback(this.#Je.hPages);
		} catch (e) {
			this.#Oe(e);
		}
		b.isRestoring = !0;
		let u = Promise.allSettled([...a, ...s]).then(() => {
			b.isRestoring = !1, this.#L.cover(!1);
		}), { index: d, fn: f } = e;
		if (d) return i.debugLog && console.log(`📜 %cloadFromMark index:${String(d)} move!%c fn:${f ?? ""}`, "color:#3B0;", ""), u.then(() => {
			this.#fe(f, "", d) || this.main.resume();
		}).catch((e) => this.#Ke(e)), !0;
		this.#L.cover(!0);
		let p = String(this.val.getVal("save:const.sn.scriptFn")), m = Number(this.val.getVal("save:const.sn.scriptIdx"));
		delete this.#Se[p];
		let { label: h } = e;
		return u.then(h ? () => {
			this.#Z(f, h), this.#t = p, this.#n = m;
			let e = this.hTag.call({
				...f ? { fn: f } : {},
				label: h
			});
			this.#ce = this.#a[0], e || this.main.resume();
		} : () => {
			this.#fe(p, "", m) || this.main.resume();
		}).catch((e) => this.#Ke(e)), !0;
	}
	#Ke(e) {
		let t = this.#n < 0;
		try {
			String(e).startsWith("{ET}") ? console.error(String(e)) : e instanceof r || this.main.errScript(`[load]例外 ${e instanceof Error ? `mes=${e.message}(${e.name})` : String(e)}`, !1);
		} finally {
			t || (this.#Se[this.#t] || this.#Ee(), this.#De());
		}
	}
	#qe(e) {
		let t = this.nowMark();
		return !t.hSave["const.sn.scriptFn"] || this.#Ye?.hSave === t.hSave ? !1 : (this.#Se = Object.create(null), e.do_rec = !1, this.loadFromMark(e, t, 1));
	}
	#Je = {
		hSave: o(),
		hPages: {},
		aIfStk: [-1]
	};
	#Ye;
	#Xe = () => {
		if (this.#n < 0) return !1;
		let { fn: e, idx: t } = this.nowScrIdx();
		this.val.setVal_Nochk("save", "const.sn.scriptFn", e), this.val.setVal_Nochk("save", "const.sn.scriptIdx", t);
		let n = this.#ae();
		this.val.setVal_Nochk("save", "const.sn.haltFloor", n > 0);
		let r = this.#a[n], i = this.#q.slice(r ? -r.csArg[":lenIfStk"] : 0);
		return this.#Je = {
			hSave: this.val.cloneSave(),
			hPages: this.#L.record(),
			aIfStk: n ? i.slice(0, i.indexOf(-1) + 1) : i
		}, !1;
	};
	get isHalted() {
		return this.#n < 0 || this.#a.slice(this.#ie()).some((e) => e.idx < 0);
	}
	nowScrIdx() {
		let e = this.#a[this.#ae()];
		return e ? {
			fn: e.fn,
			idx: e.idx
		} : {
			fn: this.#t,
			idx: this.#n
		};
	}
	nowMark() {
		return { ...this.#Je };
	}
	nowScrFnLn() {
		let { fn: e, idx: t } = this.nowScrIdx(), n = this.#Se[e];
		return {
			fn: e,
			...this.#B(n, t)
		};
	}
	#Ze(e) {
		if (!("place" in e)) throw "placeは必須です";
		if (!/^\d+$/.test(String(e.place))) throw `placeは0以上の整数で指定して下さい place=${String(e.place)}`;
		let t = a(e, "place", 0);
		delete e[":タグ名"], delete e.place, e.text = e.text ?? "", this.val.setMark(t, {
			...this.#Je,
			json: e
		});
		let n = Number(this.val.getVal("sys:const.sn.save.place"));
		return t === n && this.val.setVal_Nochk("sys", "const.sn.save.place", n + 1), !1;
	}
	recodeDesign(e) {
		let t, n, r = this.#a[this.#ae()];
		e.design_unit && r ? (t = r.fn, n = r.idx) : (t = this.#t, n = this.#n), e[":path"] = this.#_(t);
		let i = this.#Se[t] ?? (t === this.#t ? this.#e : void 0);
		if (!i) return;
		let a = this.#B(i, n);
		e[":ln"] = a.ln, e[":col_s"] = a.col_s, e[":col_e"] = a.col_e;
		let o = n - 1;
		e[":idx_tkn"] = o, e[":token"] = i.aToken[o] ?? "", this.sys.send2Dbg("_recodeDesign", e);
	}
	replace(e, t) {
		this.#e.aToken[e] = t;
	}
};
export { S as ScriptIterator };

//# sourceMappingURL=ScriptIterator.js.map