import { c as e, m as t, u as n, v as r } from "./CmnLib.js";
import { n as i } from "./CallStack.js";
import { n as a, r as o, t as s } from "./CmnInterface.js";
import { PropParser as c } from "./PropParser.js";
import { n as l, t as u } from "./Reading.js";
// src/sn/Areas.ts
var d = class e {
	#e = {};
	clear() {
		this.#e = {};
	}
	static from(t) {
		let n = new e();
		return n.#e = { ...t }, n;
	}
	val() {
		return { ...this.#e };
	}
	search(e) {
		return Object.entries(this.#e).some(([t, n]) => e >= parseInt(t) && e <= n);
	}
	record(e) {
		if (!this.search(e)) {
			for (let [t, n] of Object.entries(this.#e)) if (n + 1 === e) {
				String(e + 1) in this.#e ? (this.#e[t] = this.#e[e + 1], delete this.#e[e + 1]) : this.#e[t] = e;
				return;
			}
			String(e + 1) in this.#e ? (this.#e[e] = this.#e[e + 1], delete this.#e[e + 1]) : this.#e[e] = e;
		}
	}
	erase(e) {
		if (this.search(e)) {
			if (String(e) in this.#e) this.#e[e] > e && (this.#e[e + 1] = this.#e[e]), delete this.#e[e];
			else for (let [t, n] of Object.entries(this.#e)) if (!(e < parseInt(t) || n < e)) {
				if (this.#e[t] === e) {
					this.#e[t] = e - 1;
					return;
				}
				this.#e[e + 1] = n, this.#e[t] = e - 1;
				return;
			}
		}
	}
	get count() {
		return Object.keys(this.#e).length;
	}
	toString() {
		let e = "";
		for (let t of Object.keys(this.#e).map((e) => parseInt(e)).sort((e, t) => e - t)) e += t === this.#e[t] ? "," + String(t) : "," + String(t) + "~" + String(this.#e[String(t)]);
		return e;
	}
}, 
// src/sn/Variable.ts
f = class f {
	sys;
	cfg;
	#e = s();
	#t = o();
	#n = {
		sys: {},
		save: this.#e,
		tmp: this.#t,
		mp: {},
		mark: {}
	};
	constructor(e, t, n) {
		this.sys = e, this.cfg = t, n.let = (e) => this.#h(e), n.let_abs = (e) => this.#g(e), n.let_char_at = (e) => this.#_(e), n.let_index_of = (e) => this.#v(e), n.let_length = (e) => this.#y(e), n.let_replace = (e) => this.#b(e), n.let_round = (e) => this.#x(e), n.let_search = (e) => this.#S(e), n.let_substr = (e) => this.#C(e), n.clearsysvar = () => this.#w(), n.clearvar = () => this.#T(), n.dump_val = () => this.#A(), n.copybookmark = (e) => this.#p(e), n.erasebookmark = (e) => this.#m(e), this.defTmp("const.sn.bookmark.json", () => {
			let e = [];
			for (let [t, n] of Object.entries(this.#r.mark)) {
				let i = { ...n.json };
				i.place = r(t), e.push(i);
			}
			return JSON.stringify(e);
		}), this.#t["const.sn.config.window.width"] = t.oCfg.window.width, this.#t["const.sn.config.window.height"] = t.oCfg.window.height, this.#t["const.sn.config.book.title"] = t.oCfg.book.title, this.#t["const.sn.config.book.version"] = t.oCfg.book.version;
	}
	#r = {
		sys: {},
		mark: {},
		kidoku: {}
	};
	#i;
	#a = {};
	#o;
	async init() {
		return this.sys.initVal(this.#t, (e) => {
			this.updateData(e), this.cfg.oCfg.debug.variable ? this.#s(this.sys) : this.flush = (e) => this.sys.flush(e), this.flush(), this.#o = (e, t) => this.sys.callHook(e, t), this.sys.addHook((e, t) => this.#l[e]?.(e, t)), t(this.getVal("sys:sn.tagCh.msecWait", -1)) === -1 && this.#w(!0), this.#M = !!this.getVal("sys:sn.tagCh.doWait"), this.#N = !!this.getVal("sys:sn.tagCh.doWait_Kidoku"), this.#P = t(this.getVal("sys:sn.tagCh.msecWait")), this.#F = t(this.getVal("sys:sn.tagCh.msecWait_Kidoku")), this.#c();
		});
	}
	#s(e) {
		sessionStorage.clear();
		let n = this.cfg.headNs;
		this.flush = (r) => {
			let c = a();
			for (let [e, t] of Object.entries(this.#i)) t instanceof Function || (c[e] = t);
			sessionStorage[n + "sys"] = JSON.stringify(c);
			let l = s();
			for (let [e, t] of Object.entries(this.#e)) l[e] = t;
			sessionStorage[n + "save"] = JSON.stringify(l);
			let u = o();
			for (let [e, t] of Object.entries(this.#t)) u[e] = t instanceof Function ? t() : t;
			sessionStorage[n + "tmp"] = JSON.stringify(u);
			let d = i();
			for (let [e, t] of Object.entries(this.#n.mp)) d[e] = t;
			sessionStorage[n + "mp"] = JSON.stringify(d);
			let f = {};
			for (let [e, n] of Object.entries(this.#r.mark)) f[t(e)] = n instanceof Function ? n() : n;
			sessionStorage[n + "mark"] = JSON.stringify(f), sessionStorage[n + "kidoku"] = JSON.stringify(this.#r.kidoku), e.flush(r);
		};
	}
	#c() {
		l.playbackPage(String(this.getVal("sys:const.sn.aPageLog", "[]")), String(this.getVal("save:const.sn.styPaging", l.INI_STYPAGE)));
	}
	#l = {
		auth: (e, t) => this.#u(t.hBreakpoint.aData),
		var: (e, t) => this.sys.send2Dbg(t.ri, { v: this.#n[t.scope] ?? {} }),
		set_var: (e, t) => {
			try {
				this.#E(t.nm, t.val), this.sys.send2Dbg(t.ri, {});
			} catch {}
		},
		set_data_break: (e, t) => {
			this.#u(t.a), this.sys.send2Dbg(t.ri, {});
		},
		disconnect: (e) => {
			f.#D = {};
		}
	};
	#u(e) {
		f.#D = {};
		for (let t of e) f.#D[t.dataId] = 1;
	}
	updateData(e) {
		this.#r = e, this.#i = this.#n.sys = e.sys, this.#d(), this.#a = {};
		for (let [t, n] of Object.entries(e.kidoku)) this.#a[t] = d.from(n);
	}
	flush = (e) => {};
	#d() {
		this.#i["const.sn.cfg.ns"] = this.cfg.oCfg.save_ns;
	}
	setDoRecProc(e) {
		this.#f = e;
	}
	#f = (e) => {};
	defTmp(e, t) {
		this.#t[e] = t;
	}
	cloneMp() {
		return { ...this.#n.mp };
	}
	setMp(e) {
		this.#n.mp = e;
	}
	setMark(e, t) {
		this.#r.mark[e] = t, this.flush(!u.isFastReading);
	}
	getMark(e) {
		let t = this.#r.mark[e];
		if (!t) throw `place【${String(e)}】は存在しません`;
		return t;
	}
	cloneSave() {
		return { ...this.#n.save };
	}
	mark2save(e) {
		this.#e = this.#n.save = { ...e.hSave }, this.#j = this.#e["sn.doRecLog"];
	}
	touchAreaKidoku(e) {
		return this.#a[e] || (this.#r.kidoku[e] = {}, this.#a[e] = new d());
	}
	getAreaKidoku(e) {
		let t = this.#a[e];
		if (!t) throw `hAreaKidoku${e}】は存在しません`;
		return t;
	}
	saveKidoku() {
		for (let [e, t] of Object.entries(this.#a)) this.#r.kidoku[e] = t.val();
		this.flush();
	}
	#p(e) {
		let t = n(e, "from", NaN), r = n(e, "to", NaN);
		if (t === r) return !1;
		let i = this.#r.mark[t];
		if (!i) throw `from:${String(t)} のセーブデータは存在しません`;
		return this.setMark(r, { ...i }), this.sys.copyBMFolder(t, r), !1;
	}
	#m(e) {
		let t = n(e, "place", NaN);
		return delete this.#r.mark[t], this.flush(!0), this.sys.eraseBMFolder(t), !1;
	}
	#h(i) {
		if (!i.name) throw "nameは必須です";
		let a = !0;
		if (i.cast) switch (i.cast) {
			case "num":
				n(i, "text", NaN);
				break;
			case "int":
				i.text = String(t(n(i, "text", NaN)));
				break;
			case "uint":
				i.text = String(r(n(i, "text", NaN)));
				break;
			case "bool":
				e(i, "text", !1);
				break;
			case "str":
				a = !1;
				break;
			default: throw "cast【" + i.cast + "】は未定義です";
		}
		return this.#E(i.name, i.text, a), !1;
	}
	#g(e) {
		let t = n(e, "text", 0);
		return e.text = String(t < 0 ? -t : t), this.#h(e), !1;
	}
	#_(e) {
		return e.text = (e.text ?? "").charAt(n(e, "pos", 0)), this.#h(e), !1;
	}
	#v(e) {
		let { val: t } = e;
		if (!t) throw "valは必須です";
		let r = n(e, "start", 0);
		return e.text = String((e.text ?? "").indexOf(t, r)), this.#h(e), !1;
	}
	#y(e) {
		return e.text = String((e.text ?? "").length), this.#h(e), !1;
	}
	#b(e) {
		if (!e.reg) throw "regは必須です";
		let t = new RegExp(e.reg, e.flags ?? void 0);
		return e.text = (e.text ?? "").replace(t, String(e.val)), this.#h(e), !1;
	}
	#x(e) {
		let t = n(e, "text", 0);
		return e.text = String(Math.round(t)), this.#h(e), !1;
	}
	#S(e) {
		if (!e.reg) throw "regは必須です";
		let t = new RegExp(e.reg, e.flags ?? void 0);
		return e.text = String((e.text ?? "").search(t)), this.#h(e), !1;
	}
	#C(e) {
		let r = n(e, "pos", 0);
		return e.text = e.len === "all" ? (e.text ?? "").slice(r) : (e.text ?? "").slice(r, r + t(n(e, "len", 1))), this.#h(e), !1;
	}
	#w(e = !1) {
		let t = this.#i = this.#n.sys = this.#r.sys = a();
		this.#d(), typeof process < "u" || (this.setVal_Nochk("sys", "const.sn.window.x", 0), this.setVal_Nochk("sys", "const.sn.window.y", 0)), this.setVal_Nochk("sys", "sn.tagCh.msecWait", this.cfg.oCfg.init.tagch_msecwait), this.setVal_Nochk("sys", "sn.tagCh.msecWait_Kidoku", this.cfg.oCfg.init.tagch_msecwait), this.setVal_Nochk("sys", "sn.auto.msecPageWait", n(t, "sn.auto.msecPageWait", this.cfg.oCfg.init.auto_msecpagewait)), this.setVal_Nochk("sys", "sn.auto.msecPageWait_Kidoku", n(t, "sn.auto.msecPageWait", this.cfg.oCfg.init.auto_msecpagewait));
		for (let e of Object.values(this.#a)) e.clear();
		this.#n.mark = this.#r.mark = {};
		for (let [e, t] of [
			["sn.tagCh.doWait", !0],
			["sn.tagCh.doWait_Kidoku", !0],
			["sn.sound.global_volume", 1],
			["sn.sound.movie_volume", 1],
			["TextLayer.Back.Alpha", .5]
		]) this.setVal_Nochk("sys", e, t);
		return e || this.#c(), this.flush(), !1;
	}
	#T() {
		let e = this.#e["const.sn.mesLayer"], t = this.#e["sn.doRecLog"], n = this.#e["const.sn.sLog"], r = this.#e["const.sn.sLogDrop"], i = this.#e["const.sn.styPaging"];
		return this.#e = this.#n.save = s(), this.setVal_Nochk("save", "const.sn.mesLayer", e), this.setVal_Nochk("save", "sn.doRecLog", t), this.setVal_Nochk("save", "const.sn.sLog", n), this.setVal_Nochk("save", "const.sn.sLogDrop", r), this.setVal_Nochk("save", "const.sn.styPaging", i), !1;
	}
	#E(e, t, n = !0) {
		if (!e) throw "[変数に値セット] nameは必須です";
		if (t === void 0) throw "[変数に値セット] textは必須です（空文字はOK）";
		let r = c.getValName(e);
		if (!r) throw `[変数参照] name(${e})が変数名として異常です`;
		let { scope: i = "tmp", name: a } = r, o = this.#n[i];
		if (a.startsWith("const.") && a in o) throw `[変数に値セット] 変数【${a}】は書き換え不可です`;
		this.setVal_Nochk(i, a, t, n);
	}
	setVal_Nochk(e, t, n, r = !1) {
		let i = this.#n[e], a = r ? this.#O(n) : n, o = e + ":" + t;
		if (o in f.#D) {
			let e = i[t];
			e != a && this.#o("data_break", {
				dataId: o,
				old_v: e,
				new_v: a
			});
		}
		i[t] = a, this.#I[o]?.(t, a ?? "");
	}
	static #D = {};
	getVal(e, t, n = !1) {
		if (!e) throw "[変数参照] nameは必須です";
		let r = c.getValName(e);
		if (!r) throw "[変数参照] name(" + e + ")が変数名として異常です";
		let { scope: i = "tmp", name: a, at: o } = r, s = this.#n[i], l = s[a];
		if (!(a in s)) {
			if (l = t, n) return s[a] = t, o === "@str" ? l : this.#O(l);
			let e = "", r = a.split("."), i = r.length;
			for (let n = 0; n < i; ++n, e += ".") {
				if (!((e += r[n]) in s)) continue;
				let a;
				try {
					a = JSON.parse(s[e]);
				} catch {
					continue;
				}
				if (Object.prototype.toString.call(a) !== "[object Object]") {
					if (n + 1 === i) {
						l = a;
						break;
					}
					continue;
				}
				let o = n;
				for (; ++o < i;) {
					let e = r[o];
					if (!(e in a)) {
						l = t;
						break;
					}
					if (a = a[e], Object.prototype.toString.call(a) !== "[object Object]" || o + 1 === i) {
						l = a;
						break;
					}
				}
				l instanceof Object && (l = JSON.stringify(l));
				break;
			}
		}
		return l instanceof Function && (l = l()), o === "@str" ? l : this.#O(l);
	}
	#O(e) {
		if (e === "true") return !0;
		if (e === "false") return !1;
		if (e === "null") return null;
		if (e !== "undefined") return this.#k.test(e) ? parseFloat(e) : e;
	}
	#k = /^-?[\d.]+$/;
	#A() {
		let e = {
			tmp: {},
			sys: {},
			save: {},
			mp: {}
		};
		for (let t in e) {
			let n = this.#n[t], r = e[t];
			for (let [e, t] of Object.entries(n)) t instanceof Function || (r[e] = t);
		}
		return console.info("🥟 [dump_val]", e), !1;
	}
	#j = !1;
	doRecLog() {
		return this.#j;
	}
	#M = !1;
	get tagCh_doWait() {
		return this.#M;
	}
	#N = !1;
	get tagCh_doWait_Kidoku() {
		return this.#N;
	}
	#P = 0;
	get tagCh_msecWait() {
		return this.#P;
	}
	#F = 0;
	get tagCh_msecWait_Kidoku() {
		return this.#F;
	}
	#I = {
		"sys:sn.tagCh.doWait": (e) => {
			this.#M = this.#L(e);
		},
		"sys:sn.tagCh.doWait_Kidoku": (e) => {
			this.#N = this.#L(e);
		},
		"sys:sn.tagCh.msecWait": (e) => {
			this.#P = this.#R(e);
		},
		"sys:sn.tagCh.msecWait_Kidoku": (e) => {
			this.#F = this.#z(e);
		},
		"sys:sn.tagCh.canskip": (e) => this.#L(e),
		"sys:sn.auto.msecPageWait": (e) => this.#B(e),
		"sys:sn.auto.msecPageWait_Kidoku": (e) => this.#B(e),
		"sys:sn.auto.msecLineWait": (e) => this.#V(e),
		"sys:sn.auto.msecLineWait_Kidoku": (e) => this.#V(e),
		"save:sn.doRecLog": (e) => {
			this.#f(this.#j = this.#H(e));
		},
		"save:sn.userFnTail": (e, t) => {
			let n = String(t);
			if (n.includes("@")) throw "この変数では文字「@」は禁止です";
			this.cfg.userFnTail = n;
		},
		"tmp:flash.desktop.NativeApplication.nativeApplication.systemIdleMode": () => {}
	};
	defValTrg(e, t) {
		this.#I[e] = t;
	}
	#L = (t) => e(this.#i, t, !0);
	#R = (e) => n(this.#i, e, 10);
	#z = (e) => n(this.#i, e, this.cfg.oCfg.init.tagch_msecwait ?? 10);
	#B = (e) => n(this.#i, e, this.cfg.oCfg.init.auto_msecpagewait ?? 3500);
	#V = (e) => n(this.#i, e, 500);
	#H(t) {
		return e(this.#e, t, !0);
	}
};
export { f as Variable };

//# sourceMappingURL=Variable.js.map