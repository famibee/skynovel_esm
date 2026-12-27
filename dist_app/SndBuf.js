import { c as e, u as t, y as n } from "./CmnLib.js";
import { n as r } from "./ConfigBase.js";
import { t as i } from "./Reading.js";
var a = "VOICE", o = 999e3, s, c, l, u, d = {}, f = 1;
function p(e, t) {
	d[e] = t, s.setVal_Nochk("save", "const.sn.sound." + e + ".fn", t), s.setVal_Nochk("save", "const.sn.loopPlaying", JSON.stringify(d));
}
function m(e) {
	delete d[e];
	let t = "const.sn.sound." + e + ".";
	s.setVal_Nochk("save", t + "fn", ""), s.setVal_Nochk("save", "const.sn.loopPlaying", JSON.stringify(d)), s.flush();
}
function h(e, n) {
	let r = t(e, "volume", n);
	return r < 0 ? 0 : r > 1 ? 1 : r;
}
function g() {
	let e = Number(s.getVal("sys:sn.sound.BGM.vol_mul_talking") ?? 1);
	return e >= 0 && e <= 1 ? e : e < 0 ? 0 : 1;
}
function _({ buf: e = "SE", buf2: t = "SE" }) {
	if (e === t) throw `[xchgbuf] buf:${e} が同じ値です`;
	let n = "const.sn.sound." + e + ".", r = Number(s.getVal("save:" + n + "volume")), i = String(s.getVal("save:" + n + "fn")), o = "const.sn.sound." + t + ".", c = Number(s.getVal("save:" + o + "volume")), u = String(s.getVal("save:" + o + "fn"));
	s.setVal_Nochk("save", n + "volume", c), s.setVal_Nochk("save", o + "volume", r), s.setVal_Nochk("save", n + "fn", u), s.setVal_Nochk("save", o + "fn", i);
	for (let [e, t] of [
		["save", "start_ms"],
		["save", "end_ms"],
		["save", "ret_ms"],
		["tmp", "playing"]
	]) {
		let r = s.getVal(`${e}:${n}${t}`);
		s.setVal_Nochk(e, n + t, s.getVal(`${e}:${o}${t}`)), s.setVal_Nochk(e, o + t, r);
	}
	let p = e in d, m = t in d;
	(p || m) && (m ? d[e] = u : delete d[e], p ? d[t] = i : delete d[t], s.setVal_Nochk("save", "const.sn.loopPlaying", JSON.stringify(d))), s.flush(), f = l(a)?.stopped === !1 ? g() : 1;
	for (let n of [
		e,
		t,
		"BGM"
	]) l(n)?.applyVol();
}
var v = class _ {
	hArg;
	fn;
	procID;
	join;
	start_ms;
	end_ms;
	ret_ms;
	loop;
	pan;
	speed;
	static #e;
	static #t;
	static init(e, t, n, r, i) {
		d = {}, _.#e = e, s = t, c = (e, t) => n.errScript(e, t), _.#t = r, l = i;
	}
	static setEvtMng(e) {
		u = e;
	}
	static generate = (n, r, a) => new _(n, r, n.fn ?? "", i.procID, a, t(n, "start_ms", 0), t(n, "end_ms", o), t(n, "ret_ms", 0), e(n, "loop", !1), t(n, "pan", 0), t(n, "speed", 1));
	static live = /* @__PURE__ */ new Set();
	stt = new y(this);
	buf;
	constructor(e, t, o, u, d, v, y, b, x, S, C) {
		if (this.hArg = e, this.fn = o, this.procID = u, this.join = d, this.start_ms = v, this.end_ms = y, this.ret_ms = b, this.loop = x, this.pan = S, this.speed = C, this.buf = t, !o) throw `fnは必須です buf:${t}`;
		if (v < 0) throw `[${e[":タグ名"] ?? ""}] start_ms:${String(v)} が負の値です`;
		if (b < 0) throw `[${e[":タグ名"] ?? ""}] ret_ms:${String(b)} が負の値です`;
		if (0 < y) {
			if (y <= v) throw `[${e[":タグ名"] ?? ""}] start_ms:${String(v)} >= end_ms:${String(y)} は異常値です`;
			if (y <= b) throw `[${e[":タグ名"] ?? ""}] ret_ms:${String(b)} >= end_ms:${String(y)} は異常値です`;
		}
		let w = "const.sn.sound." + t + ".";
		s.setVal_Nochk("save", w + "fn", o);
		let E = h(e, 1);
		s.setVal_Nochk("save", w + "volume", E), t === a && (f = g()) !== 1 && l("BGM")?.applyVol(), x ? p(t, o) : m(t), s.setVal_Nochk("save", w + "start_ms", v), s.setVal_Nochk("save", w + "end_ms", y), s.setVal_Nochk("save", w + "ret_ms", b), s.setVal_Nochk("tmp", w + "playing", !0), s.flush();
		let D = this.src = _.#e.searchPath(o, r.SOUND), O = () => {};
		if (d) {
			let e = u + ` loaded buf:${t} fn:${o}`;
			i.beginProc(e), O = () => i.endProc(e);
		}
		this.#n = () => {
			this.#n = () => {}, O(), e.fnc?.();
		};
		let k = n.ctx, A = this.gn = k.createGain();
		A.gain.value = E;
		let j = this.#r = k.createGain();
		if (j.gain.value = this.#f(), A.connect(j), this.#i = S < -1 ? -1 : S > 1 ? 1 : S, this.#i !== 0 && typeof k.createStereoPanner == "function") {
			let e = k.createStereoPanner();
			e.pan.value = this.#i, j.connect(e), e.connect(n.master);
		} else j.connect(n.master);
		_.live.add(this);
		let M = D.endsWith(".bin"), N = () => _.#t.fetch(D).then((e) => {
			if (!e.ok) throw `fetch失敗 ${String(e.status)} ${e.statusText}`;
			return e.arrayBuffer();
		}), P = M ? () => N().then((e) => _.#t.decAB(e)).then((e) => e) : N;
		n.decode(D, P).then((e) => {
			this.#n(), this.#a || this.#d(e);
		}).catch((e) => {
			this.#n(), this.#a || (c(`SndBuf 音声のデコードに失敗しました fn:${o} ${String(e)}`, !1), this.stt = new T(this, !0));
		});
	}
	#n = () => {};
	src;
	gn;
	#r;
	#i = 0;
	#a = !1;
	get stopped() {
		return this.#a;
	}
	#o = void 0;
	#s = void 0;
	#c = 0;
	#l = void 0;
	#u = void 0;
	#d(e) {
		this.#o = e;
		let t = e.duration * 1e3, r = this.end_ms;
		r === o ? r = t : r < 0 && (r = t + r), this.#c = r;
		let { hArg: a, start_ms: s, ret_ms: l, loop: u } = this, d = a[":タグ名"] ?? "";
		t <= s && c(`[${d}] 音声ファイル再生時間:${String(t)} <= start_ms:${String(s)} は異常値です`), r <= s && c(`[${d}] end_ms:${String(this.end_ms)}(${String(r)}) <= start_ms:${String(s)} は異常値です`), u && (t <= l && c(`[${d}] 音声ファイル再生時間:${String(t)} <= ret_ms:${String(l)} は異常値です`), r <= l && c(`[${d}] end_ms:${String(this.end_ms)}(${String(r)}) <= ret_ms:${String(l)} は異常値です`)), this.end_ms !== o && t <= r && c(`[${d}] 音声ファイル再生時間:${String(t)} <= end_ms:${String(this.end_ms)} は異常値です`);
		let f = n.ctx, p = this.#s = f.createBufferSource();
		p.buffer = e, p.playbackRate.value = this.speed, p.loop = u, u ? (p.loopStart = l / 1e3, p.loopEnd = Math.max(r, l + 1) / 1e3) : p.onended = () => {
			this.#s = void 0, this.stt.onend();
		}, p.connect(this.gn);
		let m = s / 1e3;
		u ? p.start(0, m) : (p.start(0, m, Math.max(0, r - s) / 1e3), n.needClick2Play() && (this.#l = setTimeout(() => {
			this.#l = void 0, this.#s = void 0, this.stt.onend();
		}, Math.max(0, (r - s) / this.speed)))), this.stt = new b(this);
		let h = this.pendingFade;
		h && this.stt.fade({
			...h,
			buf: this.buf
		}), this.waitingLoad && (this.waitingLoad = !1, this.stt instanceof C ? this.stt = new w(this, this.stt.stopOnFade) : i.notifyEndProc(this.procID + "wf"));
	}
	pendingFade;
	waitingLoad = !1;
	startFade(e, t, r, i) {
		this.#u &&= (clearTimeout(this.#u), void 0);
		let a = n.ctx.currentTime, o = this.gn.gain.value;
		this.gn.gain.cancelScheduledValues(a), this.gn.gain.setValueAtTime(o, a);
		let s = a + r / 1e3;
		this.gn.gain.setValueAtTime(o, s), this.gn.gain.linearRampToValueAtTime(e, s + t / 1e3), this.#u = setTimeout(() => {
			this.#u = void 0, i();
		}, r + t);
	}
	#f() {
		let e = Number(s.getVal("sys:const.sn.sound." + this.buf + ".volume", 1, !0));
		return this.buf === "BGM" ? e * f : e;
	}
	applyVol() {
		let e = n.ctx.currentTime;
		this.#r.gain.cancelScheduledValues(e), this.#r.gain.setValueAtTime(this.#f(), e);
	}
	restore(e) {
		this.pendingFade = void 0, (this.stt instanceof C || this.stt instanceof w) && (this.stt = new b(this)), s.setVal_Nochk("save", "const.sn.sound." + this.buf + ".volume", e), p(this.buf, this.fn), s.flush(), this.volume = e, this.applyVol();
	}
	unload() {
		if (this.#a = !0, _.live.delete(this), this.#l &&= (clearTimeout(this.#l), void 0), this.#u &&= (clearTimeout(this.#u), void 0), this.#s) {
			try {
				this.#s.stop();
			} catch {}
			this.#s.disconnect(), this.#s = void 0;
		}
		this.gn.disconnect(), this.#r.disconnect();
	}
	stopse() {
		this.stt.stopse();
	}
	ws = (e) => this.stt.ws(e);
	fade = (e) => this.stt.fade(e);
	wf = (e) => this.stt.wf(e);
	get volume() {
		return this.gn.gain.value * this.#r.gain.value;
	}
	set volume(e) {
		this.#u &&= (clearTimeout(this.#u), void 0);
		let t = n.ctx.currentTime;
		this.gn.gain.cancelScheduledValues(t), this.gn.gain.setValueAtTime(e, t);
	}
	get duration() {
		return this.#o?.duration ?? 0;
	}
	get playing() {
		return this.#s !== void 0;
	}
	get effPan() {
		return this.#i;
	}
	get startMs() {
		return this.start_ms;
	}
	get endMs() {
		return this.#c;
	}
	get retMs() {
		return this.ret_ms;
	}
}, y = class {
	sb;
	constructor(e) {
		this.sb = e;
	}
	onend() {
		this.stopse();
	}
	onfade() {}
	stopse() {
		this.sb.stt = new T(this.sb);
	}
	ws = () => !1;
	fade(n) {
		let { sb: r } = this, i = t(n, "time", NaN), a = t(n, "delay", 0);
		if (i === 0 && a === 0 || u.isSkipping) {
			r.pendingFade = void 0, new b(r).fade(n);
			return;
		}
		let { buf: o = "SE" } = n, c = h(n, NaN);
		s.setVal_Nochk("save", "const.sn.sound." + o + ".volume", c), e(n, "stop", c === 0) ? m(o) : r.loop && p(o, r.fn), s.flush(), r.pendingFade = n;
	}
	wf(t) {
		let { sb: n } = this;
		if (!n.pendingFade) return !1;
		let r = e(t, "canskip", !1);
		return r && u.isSkipping ? !1 : (n.waitingLoad = !0, i.beginProc(n.procID + "wf", () => {}, !0, r ? () => {
			n.waitingLoad = !1;
		} : void 0), !0);
	}
}, b = class n {
	sb;
	constructor(e) {
		this.sb = e;
	}
	onend() {
		this.stopse();
	}
	onfade() {}
	stopse() {
		this.sb.stt = new T(this.sb);
	}
	ws(t) {
		let { sb: r } = this;
		if (r.loop) return !1;
		let a = e(t, "canskip", !1), o = e(t, "stop", !0);
		if (a && u.isSkipping) return o && r.stt.stopse(), !1;
		r.stt = new x(r);
		let s = o ? () => r.stt.stopse() : () => {}, c = o ? s : () => {
			r.stt = new n(r);
		};
		return i.beginProc(r.procID + "ws", s, !0, a ? c : void 0), !0;
	}
	fade(n) {
		let { buf: r = "SE" } = n, i = "const.sn.sound." + r + ".volume", a = h(n, NaN);
		s.setVal_Nochk("save", i, a);
		let o = e(n, "stop", a === 0), { sb: c } = this;
		o ? m(r) : c.loop && p(r, c.fn), s.flush(), c.applyVol();
		let l = t(n, "time", NaN), d = t(n, "delay", 0);
		l === 0 && d === 0 || u.isSkipping ? (c.volume = a, o && (c.stt = new T(c))) : (c.stt = new C(c, o), c.startFade(a, l, d, () => c.stt.onfade()));
	}
	wf = () => !1;
}, x = class {
	sb;
	constructor(e) {
		this.sb = e;
	}
	onend() {
		this.stopse();
	}
	onfade() {}
	stopse() {
		this.sb.stt = new T(this.sb), i.notifyEndProc(this.sb.procID + "ws");
	}
	ws(e) {
		return this.sb.stt = new b(this.sb), this.sb.ws(e);
	}
	fade(e) {
		S(this.sb, "ws", e);
	}
	wf = () => !1;
};
function S(e, t, n) {
	e.stt = new b(e), i.notifyEndProc(e.procID + t), e.fade(n);
}
var C = class t {
	sb;
	stopOnFade;
	constructor(e, t) {
		this.sb = e, this.stopOnFade = t;
	}
	onend() {
		this.stopse();
	}
	onfade() {
		this.stopOnFade ? this.stopse() : this.sb.stt = new b(this.sb);
	}
	stopse() {
		this.sb.stt = new T(this.sb);
	}
	ws = () => !1;
	fade(e) {
		this.sb.stt = new b(this.sb), this.sb.fade(e);
	}
	wf(n) {
		let { sb: r } = this, a = e(n, "canskip", !1);
		return a && u.isSkipping ? !1 : (r.stt = new w(r, this.stopOnFade), i.beginProc(r.procID + "wf", () => {}, !0, a ? () => {
			r.stt = new t(r, this.stopOnFade);
		} : void 0), !0);
	}
}, w = class {
	sb;
	stopOnFade;
	constructor(e, t) {
		this.sb = e, this.stopOnFade = t;
	}
	onend() {
		this.onfade();
	}
	onfade() {
		this.stopOnFade ? this.stopse() : (this.sb.stt = new b(this.sb), i.notifyEndProc(this.sb.procID + "wf"));
	}
	stopse() {
		this.sb.stt = new T(this.sb), i.notifyEndProc(this.sb.procID + "wf");
	}
	ws = () => !1;
	fade(e) {
		S(this.sb, "wf", e);
	}
	wf(e) {
		return this.sb.stt = new C(this.sb, this.stopOnFade), this.sb.wf(e);
	}
}, T = class {
	sb;
	keepLoop;
	constructor(e, t = !1) {
		this.sb = e, this.keepLoop = t, e.loop && !t && m(e.buf);
		let n = "const.sn.sound." + e.buf + ".";
		s.setVal_Nochk("tmp", n + "playing", !1), s.flush(), e.unload(), e.waitingLoad && (e.waitingLoad = !1, i.notifyEndProc(e.procID + "wf")), e.buf === a && f !== 1 && (f = 1, l("BGM")?.applyVol());
	}
	onend() {}
	onfade() {}
	stopse() {
		this.keepLoop && (this.keepLoop = !1, this.sb.loop && (m(this.sb.buf), s.flush()));
	}
	ws = () => !1;
	fade(t) {
		this.keepLoop && e(t, "stop", h(t, NaN) === 0) && this.stopse();
	}
	wf = () => !1;
};
export { h as n, _ as r, v as t };

//# sourceMappingURL=SndBuf.js.map