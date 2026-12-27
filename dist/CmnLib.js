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
}, 
// src/sn/SndCtx.ts
t = {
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
}, n = class n {
	static #e;
	static #t;
	static #n() {
		if (n.#e && n.#t) return {
			ctx: n.#e,
			gn: n.#t
		};
		let e = n.#e = new AudioContext(), t = n.#t = e.createGain();
		return t.connect(e.destination), {
			ctx: e,
			gn: t
		};
	}
	static get ctx() {
		return n.#n().ctx;
	}
	static get master() {
		return n.#n().gn;
	}
	static unlock() {
		if (!("AudioContext" in globalThis)) return;
		let { ctx: e } = n.#n();
		e.state === "suspended" && e.resume();
	}
	static needClick2Play() {
		return "AudioContext" in globalThis && n.#n().ctx.state === "suspended";
	}
	static setGlobalVol(e) {
		n.#n().gn.gain.value = e < 0 ? 0 : e > 1 ? 1 : e;
	}
	static get globalVol() {
		return n.#t?.gain.value ?? 1;
	}
	static codecs() {
		let e = document.createElement("audio"), n = {};
		for (let [r, i] of Object.entries(t)) n[r] = e.canPlayType(i) !== "";
		return JSON.stringify(n);
	}
	static #r = /* @__PURE__ */ new Map();
	static decode(t, r) {
		let i = n.#r.get(t);
		if (!i) {
			let { ctx: a } = n.#n();
			(i = r().then(async (t) => {
				let n = function(t) {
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
				}(t), r = await a.decodeAudioData(t);
				return n ? function(e, t, n) {
					let r = t.sampleRate / n.rate;
					if (Math.abs(t.length - n.raw * r) > 2) return t;
					let i = Math.round(n.delay * r), a = Math.min(Math.round((n.raw - n.delay - n.pad) * r), t.length - i);
					if (a <= 0) return t;
					let o = e.createBuffer(t.numberOfChannels, a, t.sampleRate);
					for (let e = 0; e < t.numberOfChannels; ++e) o.copyToChannel(t.getChannelData(e).subarray(i, i + a), e);
					return o;
				}(a, r, n) : r;
			})).catch(() => n.#r.delete(t)), n.#r.set(t, i);
		}
		return i;
	}
};
// src/sn/CmnLib.ts
function r(e) {
	return parseInt(String(e), 10);
}
function i(e) {
	let t = parseInt(String(e), 10);
	return t < 0 ? -t : t;
}
function a(e = "/", t = " ", n = ":", r = "") {
	let i = /* @__PURE__ */ new Date();
	return String(i.getFullYear()) + e + String(100 + i.getMonth() + 1).slice(1, 3) + e + String(100 + i.getDate()).slice(1, 3) + t + String(100 + i.getHours()).slice(1, 3) + n + String(100 + i.getMinutes()).slice(1, 3) + (r === "" ? "" : r + String(i.getMilliseconds()));
}
var o = "/* SKYNovel */";
function s() {
	let e = document.getElementsByTagName("head")[0], t = e.children.length;
	for (let n = t - 1; n >= 0; --n) {
		let t = e.children[n];
		t instanceof HTMLStyleElement && t.innerText.startsWith(o) && e.removeChild(t);
	}
}
function c(e) {
	let t = document.createElement("style");
	t.innerHTML = o + e, document.getElementsByTagName("head")[0].appendChild(t);
}
function l(e, t) {
	if (/^([a-z][\w+.-]*:|[/#])/i.test(e)) return e;
	let n = t, r = e.replace(/^\.\//, "");
	for (; r.startsWith("../") && n && !/(^|\/)\.\.?\/$/.test(n);) n = n.replace(/[^/]*\/$/, ""), r = r.slice(3);
	return n + r;
}
var u = "pointerdown", d = "pointerdown", f = "keydown", p = "compChIn";
function m(e, t, n) {
	let r = e[t];
	if (!(t in e)) {
		if (isNaN(n)) throw `[${e[":タグ名"] ?? ""}]属性 ${t} は必須です`;
		return e[t] = n, n;
	}
	let i = String(r).startsWith("0x") ? parseInt(r) : parseFloat(r);
	if (isNaN(i)) throw `[${e[":タグ名"] ?? ""}]属性 ${t} の値【${String(r)}】が数値ではありません`;
	return e[t] = i, i;
}
function h(e, t, n) {
	if (!(t in e)) return e[t] = n, n;
	let r = e[t];
	if (r === null) return !1;
	let i = String(r);
	return e[t] = i !== "false" && !!i;
}
function g(e) {
	if (e.startsWith("#")) return parseInt(e.slice(1), 16);
	let t = Number(e);
	if (!isNaN(t)) return t;
	if (e === "black") return 0;
	let n = S.cc4ColorName, r = (t) => (n.fillStyle = t, n.fillStyle = e, n.fillStyle), i = r("#000000");
	if (i === "#000000" && r("#ffffff") === "#ffffff") throw `色名前 ${e} が異常です`;
	return parseInt(i.slice(1), 16);
}
function _(e, t, n) {
	let r = e[t];
	return r ? e[t] = g(String(r)) : (e[t] = n, n);
}
var v = /JSON at position (\d+)$/;
function y(e, t = "", n = "") {
	let r = (v.exec(n) ?? ["", ""])[1];
	return `[${e[":タグ名"] ?? ""}] ${t} 属性の解析エラー : ${n}
${String(e[t])}${r ? `
${"^".padStart(Number(r))}` : ""}`;
}
var b = /^[^/.]+$|[^/]+(?=\.)/;
function x(e) {
	return (b.exec(e) ?? [""])[0];
}
var S = class {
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
		return n.needClick2Play();
	}
	static isDarkMode = !1;
	static cc4ColorName;
}, C = class extends Error {
	toString() {
		return this.message;
	}
};
export { l as _, p as a, h as c, a as d, x as f, g, y as h, f as i, _ as l, r as m, u as n, C as o, s as p, d as r, c as s, S as t, m as u, i as v, n as y };

//# sourceMappingURL=CmnLib.js.map