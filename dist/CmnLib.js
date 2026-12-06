// src/sn/Mp3Gapless.ts
var e = {
	3: [
		44100,
		48e3,
		32e3
	],
	2: [
		22050,
		24e3,
		16e3
	],
	0: [
		11025,
		12e3,
		8e3
	]
};
function t(t) {
	let n = new Uint8Array(t), r = (e) => n[e] ?? 0, i = (e, t) => String.fromCharCode(...n.subarray(e, e + t)), a = 0;
	i(0, 3) === "ID3" && (a = 10 + (r(6) << 21 | r(7) << 14 | r(8) << 7 | r(9)));
	let o = Math.min(a + 4096, n.length - 4);
	for (; a < o && (r(a) !== 255 || (r(a + 1) & 230) != 226);) ++a;
	if (a >= o) return null;
	let s = r(a + 1) >> 3 & 3, c = e[s]?.[r(a + 2) >> 2 & 3];
	if (!c) return null;
	let l = r(a + 3) >> 6 == 3, u = a + 4 + (s === 3 ? l ? 17 : 32 : l ? 9 : 17);
	if (i(u, 4) !== "Xing" && i(u, 4) !== "Info") return null;
	let d = r(u + 7);
	if (!(d & 1)) return null;
	let f = u + 8;
	if (f + 4 > n.length) return null;
	let p = new DataView(t).getUint32(f);
	if (f += 4, d & 2 && (f += 4), d & 4 && (f += 100), d & 8 && (f += 4), f + 24 > n.length || !/^(LAME|Lavc|Lavf)/.test(i(f, 4))) return null;
	let m = r(f + 21) << 4 | r(f + 22) >> 4, h = (r(f + 22) & 15) << 8 | r(f + 23);
	return m + h === 0 ? null : {
		rate: c,
		raw: p * (s === 3 ? 1152 : 576),
		delay: m,
		pad: h
	};
}
function n(e, t, n) {
	let r = t.sampleRate / n.rate;
	if (Math.abs(t.length - n.raw * r) > 2) return t;
	let i = Math.round(n.delay * r), a = Math.min(Math.round((n.raw - n.delay - n.pad) * r), t.length - i);
	if (a <= 0) return t;
	let o = e.createBuffer(t.numberOfChannels, a, t.sampleRate);
	for (let e = 0; e < t.numberOfChannels; ++e) o.copyToChannel(t.getChannelData(e).subarray(i, i + a), e);
	return o;
}
// src/sn/SndCtx.ts
var r = {
	mp3: "audio/mpeg",
	mpeg: "audio/mpeg",
	opus: "audio/ogg; codecs=\"opus\"",
	ogg: "audio/ogg; codecs=\"vorbis\"",
	oga: "audio/ogg; codecs=\"vorbis\"",
	wav: "audio/wav; codecs=\"1\"",
	aac: "audio/aac",
	caf: "audio/x-caf",
	m4a: "audio/mp4; codecs=\"mp4a.40.2\"",
	m4b: "audio/mp4; codecs=\"mp4a.40.2\"",
	mp4: "audio/mp4; codecs=\"mp4a.40.2\"",
	weba: "audio/webm; codecs=\"vorbis\"",
	webm: "audio/webm; codecs=\"vorbis\"",
	dolby: "audio/mp4; codecs=\"ec-3\"",
	flac: "audio/flac"
}, i = class e {
	static #e;
	static #t;
	static #n() {
		if (e.#e && e.#t) return {
			ctx: e.#e,
			gn: e.#t
		};
		let t = e.#e = new AudioContext(), n = e.#t = t.createGain();
		return n.connect(t.destination), {
			ctx: t,
			gn: n
		};
	}
	static get ctx() {
		return e.#n().ctx;
	}
	static get master() {
		return e.#n().gn;
	}
	static unlock() {
		if (!("AudioContext" in globalThis)) return;
		let { ctx: t } = e.#n();
		t.state === "suspended" && t.resume();
	}
	static needClick2Play() {
		return "AudioContext" in globalThis && e.#n().ctx.state === "suspended";
	}
	static setGlobalVol(t) {
		e.#n().gn.gain.value = t < 0 ? 0 : t > 1 ? 1 : t;
	}
	static get globalVol() {
		return e.#t?.gain.value ?? 1;
	}
	static codecs() {
		let e = document.createElement("audio"), t = {};
		for (let [n, i] of Object.entries(r)) t[n] = e.canPlayType(i) !== "";
		return JSON.stringify(t);
	}
	static #r = /* @__PURE__ */ new Map();
	static decode(r, i) {
		let a = e.#r.get(r);
		if (!a) {
			let { ctx: o } = e.#n();
			a = i().then(async (e) => {
				let r = t(e), i = await o.decodeAudioData(e);
				return r ? n(o, i, r) : i;
			}), a.catch(() => e.#r.delete(r)), e.#r.set(r, a);
		}
		return a;
	}
};
// src/sn/CmnLib.ts
function a(e) {
	return parseInt(String(e), 10);
}
function o(e) {
	let t = parseInt(String(e), 10);
	return t < 0 ? -t : t;
}
function s(e = "/", t = " ", n = ":", r = "") {
	let i = /* @__PURE__ */ new Date();
	return String(i.getFullYear()) + e + String(100 + i.getMonth() + 1).slice(1, 3) + e + String(100 + i.getDate()).slice(1, 3) + t + String(100 + i.getHours()).slice(1, 3) + n + String(100 + i.getMinutes()).slice(1, 3) + (r === "" ? "" : r + String(i.getMilliseconds()));
}
var c = "/* SKYNovel */";
function l() {
	let e = document.getElementsByTagName("head")[0], t = e.children.length;
	for (let n = t - 1; n >= 0; --n) {
		let t = e.children[n];
		t instanceof HTMLStyleElement && t.innerText.startsWith(c) && e.removeChild(t);
	}
}
function u(e) {
	let t = document.createElement("style");
	t.innerHTML = c + e, document.getElementsByTagName("head")[0].appendChild(t);
}
function d(e, t) {
	if (/^([a-z][\w+.-]*:|[/#])/i.test(e)) return e;
	let n = t, r = e.replace(/^\.\//, "");
	for (; r.startsWith("../") && n && !/(^|\/)\.\.?\/$/.test(n);) n = n.replace(/[^/]*\/$/, ""), r = r.slice(3);
	return n + r;
}
var f = "pointerdown", p = "pointerdown", m = "keydown", h = "compChIn";
function g(e, t, n) {
	let r = e[t];
	if (!(t in e)) {
		if (isNaN(n)) throw `[${e[":タグ名"] ?? ""}]属性 ${t} は必須です`;
		return e[t] = n, n;
	}
	let i = String(r).startsWith("0x") ? parseInt(r) : parseFloat(r);
	if (isNaN(i)) throw `[${e[":タグ名"] ?? ""}]属性 ${t} の値【${String(r)}】が数値ではありません`;
	return e[t] = i, i;
}
function _(e, t, n) {
	if (!(t in e)) return e[t] = n, n;
	let r = e[t];
	if (r === null) return !1;
	let i = String(r);
	return e[t] = i !== "false" && !!i;
}
function v(e) {
	if (e.startsWith("#")) return parseInt(e.slice(1), 16);
	let t = Number(e);
	if (!isNaN(t)) return t;
	if (e === "black") return 0;
	let n = w.cc4ColorName, r = (t) => (n.fillStyle = t, n.fillStyle = e, n.fillStyle), i = r("#000000");
	if (i === "#000000" && r("#ffffff") === "#ffffff") throw `色名前 ${e} が異常です`;
	return parseInt(i.slice(1), 16);
}
function y(e, t, n) {
	let r = e[t];
	return r ? e[t] = v(String(r)) : (e[t] = n, n);
}
var b = /JSON at position (\d+)$/;
function x(e, t = "", n = "") {
	let r = (b.exec(n) ?? ["", ""])[1];
	return `[${e[":タグ名"] ?? ""}] ${t} 属性の解析エラー : ${n}
${String(e[t])}${r ? `
${"^".padStart(Number(r))}` : ""}`;
}
var S = /^[^/.]+$|[^/]+(?=\.)/;
function C(e) {
	return (S.exec(e) ?? [""])[0];
}
var w = class {
	static init() {
		let e = globalThis.navigator.userAgent;
		this.platform = e, this.plat_desc = e, this.isSafari = /safari/i.test(e) && !/chrome|chromium|crios|edg|android|fxios/i.test(e), this.isFirefox = /firefox|fxios/i.test(e), this.isMac = /macintosh|mac os x/i.test(e) && !/iphone|ipad|ipod/i.test(e), this.isMobile = !/windows|macintosh|mac os x/i.test(e) || /iphone|ipad|ipod|android/i.test(e);
	}
	static stageW = 0;
	static stageH = 0;
	static debugLog = !1;
	static platform;
	static plat_desc;
	static isSafari;
	static isFirefox;
	static isMac;
	static isMobile;
	static hDip = {};
	static isDbg = !1;
	static isPackaged = !1;
	static needClick2Play() {
		return i.needClick2Play();
	}
	static isDarkMode = !1;
	static cc4ColorName;
};
export { o as _, h as a, y as c, C as d, l as f, d as g, v as h, m as i, g as l, x as m, f as n, u as o, a as p, p as r, _ as s, w as t, s as u, i as v };

//# sourceMappingURL=CmnLib.js.map