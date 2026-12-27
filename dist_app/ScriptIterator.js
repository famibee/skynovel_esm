import { a as e, d as t, l as n, s as r, t as i } from "./CmnLib.js";
import { t as a } from "./CmnInterface.js";
import { n as o, r as s, t as c } from "./CallStack.js";
import { a as b, i as u, n as d, o as f, r as p } from "./Main.js";
import { t as m } from "./RubySpliter.js";
import { t as h } from "./DebugMng.js";
import { n as g } from "./ConfigBase.js";
import { n as _, r as v, t as y } from "./Reading.js";
import "./SndBuf.js";
import { l } from "./EventListenerCtn.js";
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
	#n = "";
	get scriptFn() {
		return this.#t;
	}
	#r = 0;
	get idxToken() {
		return this.#r;
	}
	subIdxToken() {
		--this.#r;
	}
	#i = 0;
	get lineNum() {
		return this.#i;
	}
	addLineNum = (e) => {
		this.#i += e;
	};
	jumpJustBefore() {
		this.#ne(this.#t, "", --this.#r);
	}
	#a = [];
	#o;
	#s = new f();
	constructor(e, t, n, r, a, o, s) {
		this.cfg = e, this.hTag = t, this.main = n, this.val = r, this.prpPrs = a, this.sndMng = o, this.sys = s, t.let_ml = (e) => this.#I(e), t.endlet_ml = () => !1, t.dump_stack = () => this.#L(), t.dump_script = (e) => this.#z(e), t.else = t.elsif = t.endif = () => this.#K(), t.if = (e) => this.#q(e), t.call = (e) => this.#J(e), t.jump = (e) => this.#X(e), t.pop_stack = (e) => this.#Z(e), t.return = (e) => this.#Q(e), t.bracket2macro = (e) => this.#ye(e), t.char2macro = (e) => this.#be(e), t.endmacro = (e) => this.#Q(e), t.macro = (e) => this.#Se(e), t.load = (e) => this.#Te(e), t.reload_script = (e) => this.#Ee(e), t.record_place = () => this.#Oe(), t.save = (e) => this.#ke(e), e.oCfg.debug.token && (this.#ie = (e) => {
			e.trim() !== "" && console.log(`🌱 トークン ${this.#t}:${String(this.#i)} (i:${String(this.#r)} cs:${String(this.#a.length)}) %c【${e}】`, "background-color:#350;");
		}), e.oCfg.debug.tag && (this.#k = (e) => console.log(`🌲 タグ解析 ${this.#t}:${String(this.#i)} (i:${String(this.#r)} cs:${String(this.#a.length)}) %c[${e} %o]`, "background-color:#30B;", this.#s.hPrm)), r.defTmp("const.sn.aIfStk.length", () => this.#G.length), r.defTmp("const.sn.vctCallStk.length", () => this.#a.length), this.#o = new d(e);
		let c = e.oCfg.init.escape;
		if (this.#o.setEscape(c), m.setEscape(c), i.isDbg) {
			this.#h, s.addHook((e, t) => this.#h[e]?.(t)), this.isBreak = (e) => this.#E(e);
			let e = this.analyzeInit.bind(this);
			this.analyzeInit = () => {
				this.sys.isDbgOpen ? (this.analyzeInit = () => {}, this.sys.send2Dbg("hi", {}), this.main.setLoop(!1), this.#u = (t) => {
					clearTimeout(this.#l), this.#l = void 0, this.#u = void 0, this.#d = !0, console.warn(t), this.analyzeInit = e, this.analyzeInit(), this.main.setLoop(!0);
				}, this.#l = setTimeout(() => this.#u?.("デバッガから auth が届かないので、冒頭停止せずに開始します"), x.MS_AUTH_TIMEOUT)) : (console.warn("デバッガに接続できていないので、デバッグせずに始めます"), this.analyzeInit = e, this.analyzeInit());
			}, this.#h.dbgClose = () => {
				this.#u ? this.#u("auth を待つ間にデバッガが切断されたので、冒頭停止せずに開始します") : this.#h.disconnect({});
			}, this.#h.auth = (t) => {
				clearTimeout(this.#l), this.#l = void 0, this.#u = void 0;
				let n = t.hBreakpoint.hFn2hLineBP;
				for (let [e, t] of Object.entries(n)) this.#c(e, t);
				x.#w = {};
				for (let e of t.hBreakpoint.aFunc) x.#w[e.name] = 1;
				if (!this.#d) {
					if (t.stopOnEntry) {
						let t;
						for (; t = this.nextToken();) {
							let e = t.charCodeAt(0);
							if (e === 91 || e === 38 || e === 42 && t.length === 1) break;
							e === 10 && (this.#i += t.length);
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
		x.#C[this.#_(e)] = t;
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
		clearTimeout(this.#l), this.#u = void 0, this.isBreak = this.#Oe = () => !1;
	}
	#h = {
		auth: () => {},
		disconnect: () => {
			x.#C = {}, x.#w = {}, this.isBreak = () => !1, this.#f && this.#h.continue({}), this.#T = 0;
		},
		restart: () => {
			this.isBreak = () => !1;
		},
		add_break: (e) => this.#c(e.fn, e.o),
		data_break: (e) => {
			this.#T === 0 && (this.#T = 1, this.#p(`変数 ${String(e.dataId)}【${String(e.old_v)}】→【${String(e.new_v)}】データブレーク`), this.sys.callHook("stopOnDataBreakpoint", {}), this.sys.send2Dbg("stopOnDataBreakpoint", {}));
		},
		set_func_break: (e) => {
			x.#w = {};
			for (let t of e.a) x.#w[t.name] = 1;
			this.sys.send2Dbg(e.ri, {});
		},
		stack: (e) => this.sys.send2Dbg(e.ri, { a: this.#O() }),
		eval: (e) => {
			this.sys.send2Dbg(e.ri, { v: this.prpPrs.parse(e.txt) });
		},
		continue: () => {
			this.#S() || (this.#r -= this.#x, this.#T = 3, this.#m());
		},
		stepover: (e) => this.#v(e),
		stepin: () => {
			if (this.#S()) return;
			let e = this.#e.aToken[this.#r - this.#x];
			this.sys.callHook(`stopOnStep${this.#we.test(e ?? "") ? "In" : ""}`, {}), this.#r -= this.#x, this.#T = this.#T === 1 ? 4 : 5, this.#m();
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
	#g = (e) => this.cfg.searchPath(e, g.SCRIPT);
	#_ = (e) => this.sys.pathBaseCnvSnPath4Dbg + this.#g(e);
	#v(e) {
		if (this.#S()) return;
		let t = this.#e.aToken[this.#r - this.#x];
		this.#we.test(t ?? "") ? this.#y(!1) : (this.sys.callHook("stopOnStep", {}), this.#h.stepin(e));
	}
	#y(e) {
		this.sys.callHook(`stopOnStep${e ? "Out" : ""}`, {}), this.#b = this.#a.length - +!!e, this.#r -= this.#x, this.#T = e ? 7 : 6, this.#m();
	}
	#b = 0;
	get #x() {
		return +(this.#T === 2 || this.#T === 4);
	}
	#S() {
		return this.#r < this.#e.len ? !1 : (this.sys.callHook("stopOnEntry", {}), this.main.setLoop(!1, "スクリプト終端です isIdxOverLast"), !0);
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
				if (u(e) in x.#w) return this.#T = 2, this.#p(`関数 ${e} ブレーク`), this.sys.callHook("stopOnBreakpoint", {}), this.sys.send2Dbg("stopOnBreakpoint", {}), !0;
				{
					let e = x.#C[this.#_(this.#t)];
					if (!e) break;
					let t = e[this.#i];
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
		let e = x.#C[this.#_(this.#t)]?.[this.#i];
		e?.hitCondition && --e.hitCondition;
	}
	#O() {
		let e = +(this.#T === 3), t = this.#e.aToken[this.#r - 1 + e], n = this.#_(this.#t), r = u(t), i = r ? `[${r}]` : t, a = String(this.val.getVal("mp:const.sn.macro") ?? "{}");
		if (this.#r === 0) return [{
			fn: n,
			ln: 1,
			col: 1,
			nm: i,
			ma: a
		}];
		let o = this.#R(this.#e, this.#r), s = [{
			fn: n,
			ln: o.ln,
			col: o.col_s + 1,
			nm: i,
			ma: a
		}], c = this.#a.length;
		if (c === 0) return s;
		for (let e = c - 1; e >= 0; --e) {
			let t = this.#a[e], n = this.#ue[t.fn];
			if (!n) continue;
			let r = n.aToken[t.idx - 1];
			if (!r) continue;
			let i = this.#R(n, t.idx), a = u(r);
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
	async タグ解析(t, n) {
		let i = this.hTag[t];
		if (!i) throw `未定義のタグ【${t}】です`;
		this.#s.parse(n), this.#k(t);
		let a = this.#s.hPrm;
		if (a.cond) {
			let e = a.cond.val;
			if (!e || e.startsWith("&")) throw "属性condは「&」が不要です";
			let t = this.prpPrs.parse(e), n = String(t);
			if (n === "null" || n === "undefined" || !t) return !1;
		}
		let s = {}, c = this.#a.at(-1)?.csArg ?? o(), b = this.#a.length;
		if (this.#s.isKomeParam) {
			if (b === 0) throw "属性「*」はマクロのみ有効です";
			s = { ...c };
		}
		s[":タグ名"] = t;
		for (let [e, { val: t, def: n }] of Object.entries(a)) {
			let r = t;
			if (t.startsWith("%")) {
				if (b === 0) throw "属性「%」はマクロ定義内でのみ使用できます（そのマクロの引数を示す簡略文法であるため）";
				let t = c[r.slice(1)];
				if (t) {
					s[e] = t;
					continue;
				}
				if (n === void 0 || n === "null") continue;
				r = n;
			}
			(r = this.prpPrs.getValAmpersand(r ?? "")) === "undefined" ? n !== void 0 && (r = this.prpPrs.getValAmpersand(n)) !== "undefined" && (s[e] = r) : s[e] = r;
		}
		if (y.needGoTxt && this.#A.has(t)) {
			let { promise: t, resolve: n } = Promise.withResolvers();
			y.beginProc(e, () => n(0), !1, () => n(0)), y.goTxt(), this.val.saveKidoku(), await t;
		}
		this.#j.has(t) && (this.#P.hideHint(), v.stopEndTrans());
		let u = this.#M[t];
		return u && r(s, "canskip", this.#N[t] ?? !0) && this.#P.isSkipping ? u(s) : i(s);
	}
	#A = /* @__PURE__ */ new Set([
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
	#j = /* @__PURE__ */ new Set([
		"finish_trans",
		"trans",
		"quake",
		"stop_quake",
		"add_filter"
	]);
	#M = {
		wt: () => (v.stopEndTrans(), !1),
		wait_tsy: (e) => this.hTag.stop_tsy(e),
		wait: () => !1,
		wb: () => this.hTag.stopfadese({ buf: "BGM" }),
		wf: (e) => this.hTag.stopfadese(e),
		wq: () => this.hTag.stop_quake({}),
		quake: () => !1
	};
	#N = {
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
	#P;
	#F;
	setOtherObj(e, t) {
		this.#P = e, this.#F = t;
	}
	#I(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		let n = "", r = this.#e.len;
		for (; this.#r < r && (n = this.#e.aToken[this.#r]) === ""; ++this.#r);
		return e.text = n, e.cast = "str", this.hTag.let(e), this.#r += 2, this.#i += p(n), !1;
	}
	#L() {
		if (this.#r === 0) return console.group(`🥟 [dump_stack] スクリプト現在地 fn:${this.#t} line:1 col:0`), console.groupEnd(), !1;
		let e = this.#R(this.#e, this.#r), t = `スクリプト現在地 fn:${this.#t} line:${String(e.ln)} col:${String(e.col_s + 1)}`;
		console.group(`🥟 [dump_stack] ${t}`);
		let n = this.#a.length;
		if (n > 0) {
			console.info(t);
			for (let e = n - 1; e >= 0; --e) {
				let t = this.#a[e], r = t.csArg[":hMp"], i = r ? r[":タグ名"] : void 0, a = t.csArg[":タグ名"] ?? "", o = this.#R(this.#ue[t.fn], t.idx);
				console.info(`${String(n - e)}つ前のコール元 fn:${t.fn} line:${String(o.ln)} col:${String(o.col_s + 1)}${i ? "（[" + i + "]マクロ内）" : " "}で [${a} ...]をコール`);
			}
		}
		return console.groupEnd(), !1;
	}
	#R(e, t) {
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
	#z(e) {
		let { set_fnc: t, break_fnc: n } = e;
		if (!t) throw "set_fncは必須です";
		if (this.#B = globalThis[t], !this.#B) {
			if (r(e, "need_err", !0)) throw `HTML内に関数${t}が見つかりません`;
			return this.#B = () => {}, !1;
		}
		if (this.noticeBreak = (e) => {
			this.#H !== this.#t && (this.#H = this.#t, this.#B(this.#U[this.#t] ??= this.#e.aToken.join(""))), this.#V(this.#i, e);
		}, this.noticeBreak(!0), !n) return !1;
		if (this.#V = globalThis[n], !this.#V) {
			if (r(e, "need_err", !0)) throw `HTML内に関数${n}が見つかりません`;
			this.#V = () => {};
		}
		return !1;
	}
	#B = () => {};
	#V = () => {};
	#H = "";
	#U = {};
	noticeBreak = (e) => {};
	#W = 5;
	dumpErrForeLine() {
		if (this.#r === 0) {
			console.group(`🥟 Error line (from 0 rows before) fn:${this.#t}`), console.groupEnd();
			return;
		}
		let e = "";
		for (let t = this.#r - 1; t >= 0 && (e = String(this.#e.aToken[t]) + e, !(p(e) >= this.#W)); --t);
		let t = e.split("\n").slice(-this.#W), n = t.length;
		console.group(`🥟 Error line (from ${String(n)} rows before) fn:${this.#t}`);
		let r = String(this.#i).length, i = this.#R(this.#e, this.#r);
		for (let e = 0; e < n; ++e) {
			let a = this.#i - n + e + 1, o = `${String(a).padStart(r, " ")}: %c`, s = t[e], c = s.length > 75 ? s.slice(0, 75) + "…" : s;
			e === n - 1 ? console.info(o + c.slice(0, i.col_s) + "%c" + c.slice(i.col_s), "color: black; background-color: skyblue;", "color: black; background-color: pink;") : console.info(o + c, "color: black; background-color: skyblue;");
		}
		console.groupEnd();
	}
	#G = [-1];
	#K() {
		let e = this.#G[0];
		if (!e) throw "this.#aIfStk が異常です";
		if (e === -1) throw "ifブロック内ではありません";
		return this.#r = e, this.#G.shift(), !1;
	}
	#q(e) {
		let { exp: t } = e;
		if (!t) throw "expは必須です";
		if (t.startsWith("&")) throw "属性expは「&」が不要です";
		let n = 0, r = this.prpPrs.parse(t) ? this.#r : -1, i = this.#e.aLNum[this.#r], a = this.#i - ((i ?? 0) || 0), o = this.#e.len;
		for (; this.#r < o; ++this.#r) {
			let e = this.#e.aLNum[this.#r];
			this.#e.aLNum[this.#r] = ((e ?? 0) || 0) + a;
			let t = this.#e.aToken[this.#r];
			if (!t) continue;
			let i = t.charCodeAt(0);
			if (i === 10) {
				this.#i += t.length;
				continue;
			}
			if (i !== 91) continue;
			let [o, s] = b(t);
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
						this.prpPrs.parse(e) && (r = this.#r + 1);
					}
					break;
				case "else":
					if (n > 0) break;
					r === -1 && (r = this.#r + 1);
					break;
				case "endif":
					if (n > 0) {
						--n;
						break;
					}
					return r === -1 ? (++this.#r, this.#e.aLNum[this.#r] += a) : (this.#G.unshift(this.#r + 1), this.#r = r, this.#i = this.#e.aLNum[this.#r]), !1;
			}
		}
		throw "[endif]がないままスクリプト終端です";
	}
	#J(e) {
		r(e, "count", !1) || this.#ve();
		let { fn: t } = e;
		return t && this.#g(t), this.#Y({ ...e }, _.popLocalEvts()), r(e, "clear_local_event", !1) && this.hTag.clear_event({}), this.#ne(t, e.label);
	}
	#Y(e, t) {
		let n = {
			...e,
			...t ? { ":hEvt1Time": t } : {},
			":hMp": this.val.cloneMp(),
			":lenIfStk": this.#G.length
		};
		this.#e.aLNum[this.#r] = this.#i, this.#$ || (n[":resvToken"] = "", this.#ee()), this.#a.push(new c(this.#t, this.#r, n)), this.#G.unshift(-1);
	}
	#X(e) {
		return r(e, "count", !0) || this.#ve(), this.#G[0] = -1, this.#ne(e.fn, e.label);
	}
	#Z(e) {
		if (r(e, "clear", !1)) this.#a = [];
		else if (!this.#a.pop()) throw "スタックが空です";
		return this.#ee(), this.#G = [-1], this.val.setMp(s()), !1;
	}
	#Q(e) {
		let t = this.#a.pop();
		if (!t) throw "スタックが空です";
		let n = t.csArg;
		this.#G = this.#G.slice(-n[":lenIfStk"]);
		let r = n[":hMp"];
		r && this.val.setMp(r);
		let i = n[":resvToken"];
		i ? this.nextToken = () => (this.#ee(), i) : this.#ee(), n[":hEvt1Time"] && _.pushLocalEvts(n[":hEvt1Time"]);
		let { fn: a, label: o } = e;
		return a || o ? this.#ne(a, o) : t.fn in this.#ue ? (this.#fe(t), !1) : this.#ne(t.fn, "", t.idx);
	}
	#$ = "";
	#ee() {
		this.#$ = "", this.nextToken = () => this.#re();
	}
	#te = "";
	#ne(e = "", t = "", n = 0) {
		if (i.debugLog && console.log(`📜 %c1:jumpWork%c fn:${e} lbl:${t} idx:${String(n)}`, "color:#3B0;", ""), !e && !t && this.main.errScript("[jump系] fnまたはlabelは必須です"), t ? (t.startsWith("*") || this.main.errScript("[jump系] labelは*で始まります"), this.#te = t, this.#te.startsWith("**") || (this.#r = n)) : (this.#te = "", this.#r = n), !e) return this.analyzeInit(), !1;
		if (e.includes("@")) throw "[jump系] fn には文字「@」は禁止です";
		let r = this.#g(e);
		if (e === this.#t && e !== this.#n) return this.analyzeInit(), !1;
		this.#t = e;
		let a = this.#ue[e];
		if (a) return this.#e = a, this.analyzeInit(), !1;
		let o = `jumpWork fn:${e}`;
		y.beginProc(o);
		let s = "", c = new l();
		try {
			s = this.#g(e + "@"), c.add({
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
			this.nextToken = this.#re, this.#i = 1, this.#de(n[e].data), this.hTag.record_place({}), this.analyzeInit();
		}), !0;
	}
	analyzeInit() {
		i.debugLog && console.log(`📜 %c9:analyzeInit%c fn:${this.#t} lbl:${this.#te} idx:${String(this.#r)}`, "color:#3B0;", "");
		let e = this.#le(this.#e, !!this.val.getVal("mp:const.sn.macro.name"), this.#i, this.#te, this.#r);
		this.#r = e.idx, this.#i = e.ln;
	}
	nextToken = () => "";
	#re() {
		if (this.#ae()) return "";
		this.#ge(), this.#e.aLNum[this.#r] ||= this.#i;
		let e = this.#e.aToken[this.#r];
		return this.#ie(e), ++this.#r, e;
	}
	#ie = (e) => {};
	#ae() {
		return this.#r < this.#e.len ? !1 : (this.main.errScript("スクリプト終端です errOverScr"), !0);
	}
	#oe = /(\*{2,})([^|]*)/;
	#se = /^\[macro\s/;
	#ce = /^\[endmacro[\s\]]/;
	#le(e, t, n, r, i) {
		let a = e.aToken.length, o = n, s = r;
		if (!s) {
			if (this.#ae()) return {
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
		let c = s.match(this.#oe);
		if (c) {
			s = c[1];
			let n = i;
			switch (c[2]) {
				case "before":
					for (; e.aToken[--n] !== s;) n === 0 && h.myTrace(`[jump系 無名ラベルbefore] 
						${String(o)} 行目以前で ${t ? "マクロ内に" : ""} ラベル【 ${s} 】がありません`, "ET"), t && e.aToken[n].search(this.#se) > -1 && h.myTrace("[jump系 無名ラベルbefore] マクロ内にラベル【" + s + "】がありません", "ET");
					return {
						idx: n + 1,
						ln: e.aLNum[n]
					};
				case "after":
					for (; e.aToken[++n] !== s;) n === a && h.myTrace(`[jump系 無名ラベルafter] ${String(o)} 行目以後でマクロ内にラベル【${s}】がありません`, "ET"), e.aToken[n].search(this.#ce) > -1 && h.myTrace(`[jump系 無名ラベルafter] ${String(o)} 行目以後でマクロ内にラベル【 ${s} 】がありません`, "ET");
					return {
						idx: n + 1,
						ln: e.aLNum[n]
					};
				default: h.myTrace("[jump系] 無名ラベル指定【label=" + s + "】が間違っています", "ET");
			}
		}
		o = 1;
		let b = RegExp("^" + s.replaceAll("*", "\\*") + "(?=\\s|;|\\[|\\||$)"), u = !1;
		for (let t = 0; t < a; ++t) {
			e.aLNum[t] ||= o;
			let n = e.aToken[t];
			if (u) {
				this.#o.testTagEndLetml(n) ? u = !1 : o += p(n);
				continue;
			}
			let r = n.charCodeAt(0);
			if (r === 10) o += n.length;
			else if (r === 42) {
				if (n.search(b) > -1) return {
					idx: t + 1,
					ln: o
				};
			} else r === 91 && (o += p(n), this.#o.testTagLetml(n) && (u = !0));
		}
		throw u ? "[let_ml]の終端・[endlet_ml]がありません" : (h.myTrace(`[jump系] ラベル【${s}】がありません`, "ET"), "Dummy");
	}
	#ue = Object.create(null);
	#de(e) {
		let t = "";
		try {
			t = "ScriptIterator.resolveScript";
			let n = this.#o.resolveScript(e);
			t = "ScriptIterator.replaceScript_Wildcard", this.#he(n), this.#ue[this.#t] = this.#e = n, this.#n = "";
		} catch (e) {
			e instanceof Error ? t += `例外 mes=${e.message}(${e.name})` : t = String(e), this.main.errScript(t, !1), this.#e = {
				aToken: ["[s]"],
				len: 1,
				aLNum: [1]
			}, this.#r = 0, this.#te = "", this.#n = this.#t;
		}
		this.val.touchAreaKidoku(this.#t);
	}
	#fe(e) {
		this.#t = e.fn, this.#r = e.idx;
		let t = this.#ue[this.#t];
		t && (this.#e = t), this.#i = this.#e.aLNum[e.idx];
	}
	#pe = /^\[(call|loadplugin)\s/;
	#me = /\bfn\s*=\s*[^\s\]]+/;
	#he(e) {
		for (let n = e.len - 1; n >= 0; --n) {
			let r = e.aToken[n];
			if (!this.#pe.test(r)) continue;
			let [i, a] = b(r);
			this.#s.parse(a);
			let o = this.#s.hPrm.fn;
			if (!o) continue;
			let { val: s } = o;
			if (!s.endsWith("*")) continue;
			e.aToken.splice(n, 1, "	", "; " + r), e.aLNum.splice(n, 1, NaN, NaN);
			let c = i === "loadplugin" ? g.CSS : g.SN, u = this.cfg.matchPath("^" + s.slice(0, -1) + ".*", c);
			for (let i of u) {
				let a = r.replace(this.#me, "fn=" + decodeURIComponent(t(i[c])));
				e.aToken.splice(n, 0, a), e.aLNum.splice(n, 0, NaN);
			}
		}
		e.len = e.aToken.length;
	}
	#ge() {
		let e = this.val.touchAreaKidoku(this.#t);
		this.#a.length > 0 ? e.record(this.#r) : (this.#_e = e.search(this.#r), this.val.setVal_Nochk("tmp", "const.sn.isKidoku", this.#_e), this.#_e || e.record(this.#r));
	}
	#_e = !1;
	get isKidoku() {
		return this.#_e;
	}
	#ve() {
		this.val.getAreaKidoku(this.#t)?.erase(this.#r), this.#_e = !1;
	}
	get isNextKidoku() {
		let e = this.#t, t = this.#r, n = this.#e.len;
		if (this.#a.length > 0) {
			let r = this.#a[0];
			e = r.fn, t = r.idx;
			let i = this.#ue[e];
			i && (n = i.len);
		}
		return t === n ? !1 : this.val.getAreaKidoku(e)?.search(t) ?? !1;
	}
	get normalWait() {
		return this.#_e ? this.val.tagCh_doWait_Kidoku ? this.val.tagCh_msecWait_Kidoku : 0 : this.val.tagCh_doWait ? this.val.tagCh_msecWait : 0;
	}
	#ye(e) {
		return this.#o.bracket2macro(e, this.hTag, this.#e, this.#r), !1;
	}
	#be(e) {
		return this.#o.char2macro(e, this.hTag, this.#e, this.#r), !1;
	}
	#xe = /["'#;\\\]　]+/;
	#Se(e) {
		let { name: t } = e;
		if (!t) throw "nameは必須です";
		if (t in this.hTag) throw `[${t}]はタグかすでに定義済みのマクロです`;
		if (this.#xe.test(t)) throw `[${t}]はマクロ名として異常です`;
		let n = this.#i, r = new c(this.#t, this.#r);
		for (this.#Ce += "|" + t, this.#we = RegExp(`\\[(${this.#Ce})\\b`), this.hTag[t] = ((t) => (this.#Y(t), this.val.setMp({
			...t,
			"const.sn.macro": JSON.stringify({ name: e.name }),
			"const.sn.me_call_scriptFn": this.#t
		}), this.val.setVal_Nochk("mp", "const.sn.me_call_scriptFn", this.#t), this.#i = n, this.#fe(r), !1)); this.#r < this.#e.len; ++this.#r) {
			this.#e.aLNum[this.#r] ||= this.#i;
			let e = this.#e.aToken[this.#r];
			if (e.search(this.#ce) > -1) return ++this.#r, !1;
			let t = e.charCodeAt(0);
			t === 10 ? this.#i += e.length : t === 91 && (this.#i += p(e));
		}
		throw `マクロ[${t}]定義の終端・[endmacro]がありません`;
	}
	#Ce = "call";
	#we = /\[(call)\b/;
	#Te(e) {
		if ("fn" in e != "label" in e) throw "fnとlabelはセットで指定して下さい";
		let t = n(e, "place", 0), r = this.val.getMark(t);
		if (!r) throw `place=${String(t)} は存在しません`;
		return this.loadFromMark(e, r, 2);
	}
	loadFromMark(e, t, n = 0) {
		this.hTag.clear_event({}), this.val.mark2save(t), this.val.setMp(s()), this.#F.recPagebreak();
		let a = [];
		n !== 1 && (a = this.sndMng.playLoopFromSaveObj(n === 2)), r(e, "do_rec", !0) && (this.#De = {
			hSave: this.val.cloneSave(),
			hPages: { ...t.hPages },
			aIfStk: [...t.aIfStk]
		});
		let o = {
			enabled: !!this.val.getVal("save:const.sn.autowc.enabled"),
			text: String(this.val.getVal("save:const.sn.autowc.text@str") ?? ""),
			time: String(this.val.getVal("save:const.sn.autowc.time@str") ?? "")
		};
		this.hTag.autowc(o), this.#G = [...this.#De.aIfStk], this.#a = [], v.stopEndTrans(), v.stopAllTw();
		let c = this.#F.playback(this.#De.hPages);
		y.isRestoring = !0;
		let b = Promise.allSettled([...a, ...c]).then(() => {
			y.isRestoring = !1, this.#F.cover(!1);
		}), { index: u, fn: d } = e;
		if (u) return i.debugLog && console.log(`📜 %cloadFromMark index:${String(u)} move!%c fn:${d ?? ""}`, "color:#3B0;", ""), b.then(() => {
			this.#ne(d, "", u) || this.main.resume();
		}).catch((e) => console.error("loadFromMark e:%o", e)), !0;
		this.#F.cover(!0);
		let f = String(this.val.getVal("save:const.sn.scriptFn")), p = Number(this.val.getVal("save:const.sn.scriptIdx"));
		delete this.#ue[f];
		let { label: m } = e;
		return b.then(m ? () => {
			this.#t = f, this.#r = p, this.hTag.call({
				...d ? { fn: d } : {},
				label: m
			}) || this.main.resume();
		} : () => {
			this.#ne(f, "", p) || this.main.resume();
		}).catch((e) => console.error("loadFromMark e:%o", e)), !0;
	}
	#Ee(e) {
		let n = this.val.getMark(0);
		if (!n) return !1;
		delete this.#ue[t(n.hSave["const.sn.scriptFn"])];
		let r = {};
		for (let e in this.#ue) try {
			this.#g(e + "@");
		} catch {
			r[e] = this.#ue[e];
		}
		return this.#ue = r, e.do_rec = !1, this.loadFromMark(e, n, 1);
	}
	#De = {
		hSave: a(),
		hPages: {},
		aIfStk: [-1]
	};
	#Oe = () => {
		let { fn: e, idx: t } = this.nowScrIdx();
		return this.val.setVal_Nochk("save", "const.sn.scriptFn", e), this.val.setVal_Nochk("save", "const.sn.scriptIdx", t), this.#De = {
			hSave: this.val.cloneSave(),
			hPages: this.#F.record(),
			aIfStk: this.#G.slice(this.#a.length)
		}, !1;
	};
	nowScrIdx() {
		if (this.#a.length === 0) return {
			fn: this.#t,
			idx: this.#r
		};
		let e = this.#a[0];
		return {
			fn: e.fn,
			idx: e.idx
		};
	}
	nowMark() {
		return { ...this.#De };
	}
	nowScrFnLn() {
		let { fn: e, idx: t } = this.nowScrIdx(), n = this.#ue[e];
		return {
			fn: e,
			...this.#R(n, t)
		};
	}
	#ke(e) {
		if (!("place" in e)) throw "placeは必須です";
		if (!/^\d+$/.test(String(e.place))) throw `placeは0以上の整数で指定して下さい place=${String(e.place)}`;
		let t = n(e, "place", 0);
		delete e[":タグ名"], delete e.place, e.text = e.text ?? "", this.#De.json = e, this.val.setMark(t, this.#De);
		let r = Number(this.val.getVal("sys:const.sn.save.place"));
		return t === r && this.val.setVal_Nochk("sys", "const.sn.save.place", r + 1), !1;
	}
	recodeDesign(e) {
		let t, n, r = this.#a.length;
		if (e.design_unit && r > 0) {
			let e = this.#a[0];
			t = e.fn, n = e.idx;
		} else t = this.#t, n = this.#r;
		e[":path"] = this.#_(t);
		let i = this.#ue[t], a = this.#R(i, n);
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