import { format as e, parse as t, resolve as n } from "url";
// \0rolldown/runtime.js
var l = Object.create, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyNames, s = Object.getPrototypeOf, c = Object.prototype.hasOwnProperty, r = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), u = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) i(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || i(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, d = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let s of o(t)) !c.call(e, s) && s !== n && (r = a(t, s), i(e, s, {
		get: r && r.get && !r.configurable ? r.get : () => t[s],
		enumerable: !r || r.enumerable
	}));
	return e;
}, f = (e, t, n) => (n = e == null ? {} : l(s(e)), d(t || !e || !e.__esModule || !c.call(e, "default") ? i(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
// node_modules/promise-polyfill/src/any.js
function p(e, t) {
	this.name = "AggregateError", this.errors = e, this.message = t || "";
}
p.prototype = Error.prototype;
// node_modules/promise-polyfill/src/index.js
var m = setTimeout;
function h(e) {
	return !!(e && e.length !== void 0);
}
function g() {}
function _(e, t) {
	return function() {
		e.apply(t, arguments);
	};
}
function v(e) {
	if (!(this instanceof v)) throw TypeError("Promises must be constructed via new");
	if (typeof e != "function") throw TypeError("not a function");
	this._state = 0, this._handled = !1, this._value = void 0, this._deferreds = [], w(e, this);
}
function y(e, t) {
	for (; e._state === 3;) e = e._value;
	e._state === 0 ? e._deferreds.push(t) : (e._handled = !0, v._immediateFn(function() {
		var n = e._state === 1 ? t.onFulfilled : t.onRejected;
		if (n === null) (e._state === 1 ? b : x)(t.promise, e._value);
		else {
			var r;
			try {
				r = n(e._value);
			} catch (e) {
				x(t.promise, e);
				return;
			}
			b(t.promise, r);
		}
	}));
}
function b(e, t) {
	try {
		if (t === e) throw TypeError("A promise cannot be resolved with itself.");
		if (t && (typeof t == "object" || typeof t == "function")) {
			var n = t.then;
			if (t instanceof v) {
				e._state = 3, e._value = t, S(e);
				return;
			}
			if (typeof n == "function") {
				w(_(n, t), e);
				return;
			}
		}
		e._state = 1, e._value = t, S(e);
	} catch (t) {
		x(e, t);
	}
}
function x(e, t) {
	e._state = 2, e._value = t, S(e);
}
function S(e) {
	e._state === 2 && e._deferreds.length === 0 && v._immediateFn(function() {
		e._handled || v._unhandledRejectionFn(e._value);
	});
	for (var t = 0, n = e._deferreds.length; t < n; t++) y(e, e._deferreds[t]);
	e._deferreds = null;
}
function C(e, t, n) {
	this.onFulfilled = typeof e == "function" ? e : null, this.onRejected = typeof t == "function" ? t : null, this.promise = n;
}
function w(e, t) {
	var n = !1;
	try {
		e(function(e) {
			n || (n = !0, b(t, e));
		}, function(e) {
			n || (n = !0, x(t, e));
		});
	} catch (e) {
		if (n) return;
		n = !0, x(t, e);
	}
}
v.prototype.catch = function(e) {
	return this.then(null, e);
}, v.prototype.then = function(e, t) {
	var n = new this.constructor(g);
	return y(this, new C(e, t, n)), n;
}, v.prototype.finally = 
// node_modules/promise-polyfill/src/finally.js
function(e) {
	var t = this.constructor;
	return this.then(function(n) {
		return t.resolve(e()).then(function() {
			return n;
		});
	}, function(n) {
		return t.resolve(e()).then(function() {
			return t.reject(n);
		});
	});
}, v.all = function(e) {
	return new v(function(t, n) {
		if (!h(e)) return n(/* @__PURE__ */ TypeError("Promise.all accepts an array"));
		var r = Array.prototype.slice.call(e);
		if (r.length === 0) return t([]);
		var i = r.length;
		function a(e, o) {
			try {
				if (o && (typeof o == "object" || typeof o == "function")) {
					var s = o.then;
					if (typeof s == "function") {
						s.call(o, function(t) {
							a(e, t);
						}, n);
						return;
					}
				}
				r[e] = o, --i === 0 && t(r);
			} catch (e) {
				n(e);
			}
		}
		for (var o = 0; o < r.length; o++) a(o, r[o]);
	});
}, v.any = function(e) {
	var t = this;
	return new t(function(n, r) {
		if (!(e && e.length !== void 0)) return r(/* @__PURE__ */ TypeError("Promise.any accepts an array"));
		var i = Array.prototype.slice.call(e);
		if (i.length === 0) return r();
		for (var a = [], o = 0; o < i.length; o++) try {
			t.resolve(i[o]).then(n).catch(function(e) {
				a.push(e), a.length === i.length && r(new p(a, "All promises were rejected"));
			});
		} catch (e) {
			r(e);
		}
	});
}, v.allSettled = 
// node_modules/promise-polyfill/src/allSettled.js
function(e) {
	return new this(function(t, n) {
		if (!(e && e.length !== void 0)) return n(/* @__PURE__ */ TypeError(typeof e + " " + e + " is not iterable(cannot read property Symbol(Symbol.iterator))"));
		var r = Array.prototype.slice.call(e);
		if (r.length === 0) return t([]);
		var i = r.length;
		function a(e, n) {
			if (n && (typeof n == "object" || typeof n == "function")) {
				var o = n.then;
				if (typeof o == "function") {
					o.call(n, function(t) {
						a(e, t);
					}, function(n) {
						r[e] = {
							status: "rejected",
							reason: n
						}, --i === 0 && t(r);
					});
					return;
				}
			}
			r[e] = {
				status: "fulfilled",
				value: n
			}, --i === 0 && t(r);
		}
		for (var o = 0; o < r.length; o++) a(o, r[o]);
	});
}, v.resolve = function(e) {
	return e && typeof e == "object" && e.constructor === v ? e : new v(function(t) {
		t(e);
	});
}, v.reject = function(e) {
	return new v(function(t, n) {
		n(e);
	});
}, v.race = function(e) {
	return new v(function(t, n) {
		if (!h(e)) return n(/* @__PURE__ */ TypeError("Promise.race accepts an array"));
		for (var r = 0, i = e.length; r < i; r++) v.resolve(e[r]).then(t, n);
	});
}, v._immediateFn = typeof setImmediate == "function" && function(e) {
	setImmediate(e);
} || function(e) {
	m(e, 0);
}, v._unhandledRejectionFn = function(e) {
	typeof console < "u" && console && console.warn("Possible Unhandled Promise Rejection:", e);
};
// node_modules/@pixi/polyfill/dist/esm/polyfill.mjs
var T = /* @__PURE__ */ f((/* @__PURE__ */ r(((e, t) => {
	var n = Object.getOwnPropertySymbols, r = Object.prototype.hasOwnProperty, i = Object.prototype.propertyIsEnumerable;
	function a(e) {
		if (e == null) throw TypeError("Object.assign cannot be called with null or undefined");
		return Object(e);
	}
	t.exports = function() {
		try {
			if (!Object.assign) return !1;
			var e = /* @__PURE__ */ new String("abc");
			if (e[5] = "de", Object.getOwnPropertyNames(e)[0] === "5") return !1;
			for (var t = {}, n = 0; n < 10; n++) t["_" + String.fromCharCode(n)] = n;
			if (Object.getOwnPropertyNames(t).map(function(e) {
				return t[e];
			}).join("") !== "0123456789") return !1;
			var r = {};
			return "abcdefghijklmnopqrst".split("").forEach(function(e) {
				r[e] = e;
			}), Object.keys(Object.assign({}, r)).join("") === "abcdefghijklmnopqrst";
		} catch {
			return !1;
		}
	}() ? Object.assign : function(e, t) {
		for (var o, s = a(e), c, l = 1; l < arguments.length; l++) {
			for (var u in o = Object(arguments[l])) r.call(o, u) && (s[u] = o[u]);
			if (n) {
				c = n(o);
				for (var d = 0; d < c.length; d++) i.call(o, c[d]) && (s[c[d]] = o[c[d]]);
			}
		}
		return s;
	};
})))(), 1);
typeof globalThis > "u" && (typeof self < "u" ? self.globalThis = self : typeof global < "u" && (global.globalThis = global)), globalThis.Promise || (globalThis.Promise = v), Object.assign || (Object.assign = T.default);
var E = 16;
if (Date.now && Date.prototype.getTime || (Date.now = function() {
	return (/* @__PURE__ */ new Date()).getTime();
}), !(globalThis.performance && globalThis.performance.now)) {
	var D = Date.now();
	globalThis.performance || (globalThis.performance = {}), globalThis.performance.now = function() {
		return Date.now() - D;
	};
}
for (var O = Date.now(), k = [
	"ms",
	"moz",
	"webkit",
	"o"
], ee = 0; ee < k.length && !globalThis.requestAnimationFrame; ++ee) {
	var A = k[ee];
	globalThis.requestAnimationFrame = globalThis[A + "RequestAnimationFrame"], globalThis.cancelAnimationFrame = globalThis[A + "CancelAnimationFrame"] || globalThis[A + "CancelRequestAnimationFrame"];
}
globalThis.requestAnimationFrame || (globalThis.requestAnimationFrame = function(e) {
	if (typeof e != "function") throw TypeError(e + "is not a function");
	var t = Date.now(), n = E + O - t;
	return n < 0 && (n = 0), O = t, globalThis.self.setTimeout(function() {
		O = Date.now(), e(performance.now());
	}, n);
}), globalThis.cancelAnimationFrame || (globalThis.cancelAnimationFrame = function(e) {
	return clearTimeout(e);
}), Math.sign || (Math.sign = function(e) {
	return (e = Number(e)) === 0 || isNaN(e) ? e : e > 0 ? 1 : -1;
}), Number.isInteger || (Number.isInteger = function(e) {
	return typeof e == "number" && isFinite(e) && Math.floor(e) === e;
}), globalThis.ArrayBuffer || (globalThis.ArrayBuffer = Array), globalThis.Float32Array || (globalThis.Float32Array = Array), globalThis.Uint32Array || (globalThis.Uint32Array = Array), globalThis.Uint16Array || (globalThis.Uint16Array = Array), globalThis.Uint8Array || (globalThis.Uint8Array = Array), globalThis.Int32Array || (globalThis.Int32Array = Array);
// node_modules/@pixi/constants/dist/esm/constants.mjs
var j;
{
	let e = j ||= {};
	e[e.WEBGL_LEGACY = 0] = "WEBGL_LEGACY", e[e.WEBGL = 1] = "WEBGL", e[e.WEBGL2 = 2] = "WEBGL2";
}
var M;
{
	let e = M ||= {};
	e[e.UNKNOWN = 0] = "UNKNOWN", e[e.WEBGL = 1] = "WEBGL", e[e.CANVAS = 2] = "CANVAS";
}
var te;
{
	let e = te ||= {};
	e[e.COLOR = 16384] = "COLOR", e[e.DEPTH = 256] = "DEPTH", e[e.STENCIL = 1024] = "STENCIL";
}
var N;
{
	let e = N ||= {};
	e[e.NORMAL = 0] = "NORMAL", e[e.ADD = 1] = "ADD", e[e.MULTIPLY = 2] = "MULTIPLY", e[e.SCREEN = 3] = "SCREEN", e[e.OVERLAY = 4] = "OVERLAY", e[e.DARKEN = 5] = "DARKEN", e[e.LIGHTEN = 6] = "LIGHTEN", e[e.COLOR_DODGE = 7] = "COLOR_DODGE", e[e.COLOR_BURN = 8] = "COLOR_BURN", e[e.HARD_LIGHT = 9] = "HARD_LIGHT", e[e.SOFT_LIGHT = 10] = "SOFT_LIGHT", e[e.DIFFERENCE = 11] = "DIFFERENCE", e[e.EXCLUSION = 12] = "EXCLUSION", e[e.HUE = 13] = "HUE", e[e.SATURATION = 14] = "SATURATION", e[e.COLOR = 15] = "COLOR", e[e.LUMINOSITY = 16] = "LUMINOSITY", e[e.NORMAL_NPM = 17] = "NORMAL_NPM", e[e.ADD_NPM = 18] = "ADD_NPM", e[e.SCREEN_NPM = 19] = "SCREEN_NPM", e[e.NONE = 20] = "NONE", e[e.SRC_OVER = 0] = "SRC_OVER", e[e.SRC_IN = 21] = "SRC_IN", e[e.SRC_OUT = 22] = "SRC_OUT", e[e.SRC_ATOP = 23] = "SRC_ATOP", e[e.DST_OVER = 24] = "DST_OVER", e[e.DST_IN = 25] = "DST_IN", e[e.DST_OUT = 26] = "DST_OUT", e[e.DST_ATOP = 27] = "DST_ATOP", e[e.ERASE = 26] = "ERASE", e[e.SUBTRACT = 28] = "SUBTRACT", e[e.XOR = 29] = "XOR";
}
var ne;
{
	let e = ne ||= {};
	e[e.POINTS = 0] = "POINTS", e[e.LINES = 1] = "LINES", e[e.LINE_LOOP = 2] = "LINE_LOOP", e[e.LINE_STRIP = 3] = "LINE_STRIP", e[e.TRIANGLES = 4] = "TRIANGLES", e[e.TRIANGLE_STRIP = 5] = "TRIANGLE_STRIP", e[e.TRIANGLE_FAN = 6] = "TRIANGLE_FAN";
}
var P;
{
	let e = P ||= {};
	e[e.RGBA = 6408] = "RGBA", e[e.RGB = 6407] = "RGB", e[e.RG = 33319] = "RG", e[e.RED = 6403] = "RED", e[e.RGBA_INTEGER = 36249] = "RGBA_INTEGER", e[e.RGB_INTEGER = 36248] = "RGB_INTEGER", e[e.RG_INTEGER = 33320] = "RG_INTEGER", e[e.RED_INTEGER = 36244] = "RED_INTEGER", e[e.ALPHA = 6406] = "ALPHA", e[e.LUMINANCE = 6409] = "LUMINANCE", e[e.LUMINANCE_ALPHA = 6410] = "LUMINANCE_ALPHA", e[e.DEPTH_COMPONENT = 6402] = "DEPTH_COMPONENT", e[e.DEPTH_STENCIL = 34041] = "DEPTH_STENCIL";
}
var re;
{
	let e = re ||= {};
	e[e.TEXTURE_2D = 3553] = "TEXTURE_2D", e[e.TEXTURE_CUBE_MAP = 34067] = "TEXTURE_CUBE_MAP", e[e.TEXTURE_2D_ARRAY = 35866] = "TEXTURE_2D_ARRAY", e[e.TEXTURE_CUBE_MAP_POSITIVE_X = 34069] = "TEXTURE_CUBE_MAP_POSITIVE_X", e[e.TEXTURE_CUBE_MAP_NEGATIVE_X = 34070] = "TEXTURE_CUBE_MAP_NEGATIVE_X", e[e.TEXTURE_CUBE_MAP_POSITIVE_Y = 34071] = "TEXTURE_CUBE_MAP_POSITIVE_Y", e[e.TEXTURE_CUBE_MAP_NEGATIVE_Y = 34072] = "TEXTURE_CUBE_MAP_NEGATIVE_Y", e[e.TEXTURE_CUBE_MAP_POSITIVE_Z = 34073] = "TEXTURE_CUBE_MAP_POSITIVE_Z", e[e.TEXTURE_CUBE_MAP_NEGATIVE_Z = 34074] = "TEXTURE_CUBE_MAP_NEGATIVE_Z";
}
var F;
{
	let e = F ||= {};
	e[e.UNSIGNED_BYTE = 5121] = "UNSIGNED_BYTE", e[e.UNSIGNED_SHORT = 5123] = "UNSIGNED_SHORT", e[e.UNSIGNED_SHORT_5_6_5 = 33635] = "UNSIGNED_SHORT_5_6_5", e[e.UNSIGNED_SHORT_4_4_4_4 = 32819] = "UNSIGNED_SHORT_4_4_4_4", e[e.UNSIGNED_SHORT_5_5_5_1 = 32820] = "UNSIGNED_SHORT_5_5_5_1", e[e.UNSIGNED_INT = 5125] = "UNSIGNED_INT", e[e.UNSIGNED_INT_10F_11F_11F_REV = 35899] = "UNSIGNED_INT_10F_11F_11F_REV", e[e.UNSIGNED_INT_2_10_10_10_REV = 33640] = "UNSIGNED_INT_2_10_10_10_REV", e[e.UNSIGNED_INT_24_8 = 34042] = "UNSIGNED_INT_24_8", e[e.UNSIGNED_INT_5_9_9_9_REV = 35902] = "UNSIGNED_INT_5_9_9_9_REV", e[e.BYTE = 5120] = "BYTE", e[e.SHORT = 5122] = "SHORT", e[e.INT = 5124] = "INT", e[e.FLOAT = 5126] = "FLOAT", e[e.FLOAT_32_UNSIGNED_INT_24_8_REV = 36269] = "FLOAT_32_UNSIGNED_INT_24_8_REV", e[e.HALF_FLOAT = 36193] = "HALF_FLOAT";
}
var ie;
{
	let e = ie ||= {};
	e[e.FLOAT = 0] = "FLOAT", e[e.INT = 1] = "INT", e[e.UINT = 2] = "UINT";
}
var ae;
{
	let e = ae ||= {};
	e[e.NEAREST = 0] = "NEAREST", e[e.LINEAR = 1] = "LINEAR";
}
var oe;
{
	let e = oe ||= {};
	e[e.CLAMP = 33071] = "CLAMP", e[e.REPEAT = 10497] = "REPEAT", e[e.MIRRORED_REPEAT = 33648] = "MIRRORED_REPEAT";
}
var se;
{
	let e = se ||= {};
	e[e.OFF = 0] = "OFF", e[e.POW2 = 1] = "POW2", e[e.ON = 2] = "ON", e[e.ON_MANUAL = 3] = "ON_MANUAL";
}
var ce;
{
	let e = ce ||= {};
	e[e.NPM = 0] = "NPM", e[e.UNPACK = 1] = "UNPACK", e[e.PMA = 2] = "PMA", e[e.NO_PREMULTIPLIED_ALPHA = 0] = "NO_PREMULTIPLIED_ALPHA", e[e.PREMULTIPLY_ON_UPLOAD = 1] = "PREMULTIPLY_ON_UPLOAD", e[e.PREMULTIPLY_ALPHA = 2] = "PREMULTIPLY_ALPHA", e[e.PREMULTIPLIED_ALPHA = 2] = "PREMULTIPLIED_ALPHA";
}
var le;
{
	let e = le ||= {};
	e[e.NO = 0] = "NO", e[e.YES = 1] = "YES", e[e.AUTO = 2] = "AUTO", e[e.BLEND = 0] = "BLEND", e[e.CLEAR = 1] = "CLEAR", e[e.BLIT = 2] = "BLIT";
}
var ue;
{
	let e = ue ||= {};
	e[e.AUTO = 0] = "AUTO", e[e.MANUAL = 1] = "MANUAL";
}
var I;
{
	let e = I ||= {};
	e.LOW = "lowp", e.MEDIUM = "mediump", e.HIGH = "highp";
}
var L;
{
	let e = L ||= {};
	e[e.NONE = 0] = "NONE", e[e.SCISSOR = 1] = "SCISSOR", e[e.STENCIL = 2] = "STENCIL", e[e.SPRITE = 3] = "SPRITE", e[e.COLOR = 4] = "COLOR";
}
var de;
{
	let e = de ||= {};
	e[e.RED = 1] = "RED", e[e.GREEN = 2] = "GREEN", e[e.BLUE = 4] = "BLUE", e[e.ALPHA = 8] = "ALPHA";
}
var R;
{
	let e = R ||= {};
	e[e.NONE = 0] = "NONE", e[e.LOW = 2] = "LOW", e[e.MEDIUM = 4] = "MEDIUM", e[e.HIGH = 8] = "HIGH";
}
var z;
{
	let e = z ||= {};
	e[e.ELEMENT_ARRAY_BUFFER = 34963] = "ELEMENT_ARRAY_BUFFER", e[e.ARRAY_BUFFER = 34962] = "ARRAY_BUFFER", e[e.UNIFORM_BUFFER = 35345] = "UNIFORM_BUFFER";
}
// node_modules/@pixi/settings/dist/esm/settings.mjs
var fe = {
	createCanvas: function(e, t) {
		var n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	},
	getWebGLRenderingContext: function() {
		return WebGLRenderingContext;
	},
	getNavigator: function() {
		return navigator;
	},
	getBaseUrl: function() {
		return document.baseURI ?? window.location.href;
	},
	fetch: function(e, t) {
		return fetch(e, t);
	}
}, pe = /iPhone/i, me = /iPod/i, he = /iPad/i, ge = /\biOS-universal(?:.+)Mac\b/i, _e = /\bAndroid(?:.+)Mobile\b/i, et = /Android/i, tt = /(?:SD4930UR|\bSilk(?:.+)Mobile\b)/i, nt = /Silk/i, rt = /Windows Phone/i, it = /\bWindows(?:.+)ARM\b/i, at = /BlackBerry/i, ot = /BB10/i, st = /Opera Mini/i, ct = /\b(CriOS|Chrome)(?:.+)Mobile/i, lt = /Mobile(?:.+)Firefox\b/i, ut = function(e) {
	return e !== void 0 && e.platform === "MacIntel" && typeof e.maxTouchPoints == "number" && e.maxTouchPoints > 1 && typeof MSStream > "u";
}, dt = function(e) {
	var t = {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	};
	!e && typeof navigator < "u" ? t = {
		userAgent: navigator.userAgent,
		platform: navigator.platform,
		maxTouchPoints: navigator.maxTouchPoints || 0
	} : typeof e == "string" ? t.userAgent = e : e && e.userAgent && (t = {
		userAgent: e.userAgent,
		platform: e.platform,
		maxTouchPoints: e.maxTouchPoints || 0
	});
	var n = t.userAgent, r = n.split("[FBAN");
	r[1] !== void 0 && (n = r[0]), (r = n.split("Twitter"))[1] !== void 0 && (n = r[0]);
	var i = function(e) {
		return function(t) {
			return t.test(e);
		};
	}(n), a = {
		apple: {
			phone: i(pe) && !i(rt),
			ipod: i(me),
			tablet: !i(pe) && (i(he) || ut(t)) && !i(rt),
			universal: i(ge),
			device: (i(pe) || i(me) || i(he) || i(ge) || ut(t)) && !i(rt)
		},
		amazon: {
			phone: i(tt),
			tablet: !i(tt) && i(nt),
			device: i(tt) || i(nt)
		},
		android: {
			phone: !i(rt) && i(tt) || !i(rt) && i(_e),
			tablet: !i(rt) && !i(tt) && !i(_e) && (i(nt) || i(et)),
			device: !i(rt) && (i(tt) || i(nt) || i(_e) || i(et)) || i(/\bokhttp\b/i)
		},
		windows: {
			phone: i(rt),
			tablet: i(it),
			device: i(rt) || i(it)
		},
		other: {
			blackberry: i(at),
			blackberry10: i(ot),
			opera: i(st),
			firefox: i(lt),
			chrome: i(ct),
			device: i(at) || i(ot) || i(st) || i(lt) || i(ct)
		},
		any: !1,
		phone: !1,
		tablet: !1
	};
	return a.any = a.apple.device || a.android.device || a.windows.device || a.other.device, a.phone = a.apple.phone || a.android.phone || a.windows.phone, a.tablet = a.apple.tablet || a.android.tablet || a.windows.tablet, a;
}(globalThis.navigator), B = {
	ADAPTER: fe,
	MIPMAP_TEXTURES: se.POW2,
	ANISOTROPIC_LEVEL: 0,
	RESOLUTION: 1,
	FILTER_RESOLUTION: 1,
	FILTER_MULTISAMPLE: R.NONE,
	SPRITE_MAX_TEXTURES: function(e) {
		var t = !0;
		if (dt.tablet || dt.phone) {
			if (dt.apple.device) {
				var n = navigator.userAgent.match(/OS (\d+)_(\d+)?/);
				if (n) {
					var r = parseInt(n[1], 10);
					r < 11 && (t = !1);
				}
			}
			if (dt.android.device) {
				var n = navigator.userAgent.match(/Android\s([0-9.]*)/);
				if (n) {
					var r = parseInt(n[1], 10);
					r < 7 && (t = !1);
				}
			}
		}
		return t ? e : 4;
	}(32),
	SPRITE_BATCH_SIZE: 4096,
	RENDER_OPTIONS: {
		view: null,
		width: 800,
		height: 600,
		autoDensity: !1,
		backgroundColor: 0,
		backgroundAlpha: 1,
		useContextAlpha: !0,
		clearBeforeRender: !0,
		antialias: !1,
		preserveDrawingBuffer: !1
	},
	GC_MODE: ue.AUTO,
	GC_MAX_IDLE: 3600,
	GC_MAX_CHECK_COUNT: 600,
	WRAP_MODE: oe.CLAMP,
	SCALE_MODE: ae.LINEAR,
	PRECISION_VERTEX: I.HIGH,
	PRECISION_FRAGMENT: dt.apple.device ? I.HIGH : I.MEDIUM,
	CAN_UPLOAD_SAME_BUFFER: !dt.apple.device,
	CREATE_IMAGE_BITMAP: !1,
	ROUND_PIXELS: !1
}, 
// node_modules/eventemitter3/index.js
ft = /* @__PURE__ */ r(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1)), c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn !== t || i && !o.once || n && o.context !== n || s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})), 
// node_modules/earcut/src/earcut.js
pt = /* @__PURE__ */ r(((e, t) => {
	function n(e, t, n) {
		n ||= 2;
		var i = t && t.length, o = i ? t[0] * n : e.length, s = r(e, 0, o, n, !0), c = [];
		if (!s || s.next === s.prev) return c;
		var l, f, p, h, g, _, v;
		if (i && (s = function(e, t, n, i) {
			for (var a = [], o = 0, s = t.length, c, l, f; o < s; o++) c = t[o] * i, l = o < s - 1 ? t[o + 1] * i : e.length, (f = r(e, c, l, i, !1)) === f.next && (f.steiner = !0), a.push(m(f));
			for (a.sort(u), o = 0; o < a.length; o++) n = d(a[o], n);
			return n;
		}(e, t, s, n)), e.length > 80 * n) {
			l = p = e[0], f = h = e[1];
			for (var y = n; y < o; y += n) g = e[y], _ = e[y + 1], g < l && (l = g), _ < f && (f = _), g > p && (p = g), _ > h && (h = _);
			v = Math.max(p - l, h - f), v = v === 0 ? 0 : 32767 / v;
		}
		return a(s, c, n, l, f, v, 0), c;
	}
	function r(e, t, n, r, i) {
		var a, o;
		if (i === D(e, t, n, r) > 0) for (a = t; a < n; a += r) o = w(a, e[a], e[a + 1], o);
		else for (a = n - r; a >= t; a -= r) o = w(a, e[a], e[a + 1], o);
		return o && v(o, o.next) && (T(o), o = o.next), o;
	}
	function i(e, t) {
		if (!e) return e;
		t ||= e;
		var n = e, r;
		do
			if (r = !1, !n.steiner && (v(n, n.next) || _(n.prev, n, n.next) === 0)) {
				if (T(n), (n = t = n.prev) === n.next) break;
				r = !0;
			} else n = n.next;
		while (r || n !== t);
		return t;
	}
	function a(e, t, n, r, u, d, f) {
		if (e) {
			!f && d && function(e, t, n, r) {
				var i = e;
				do
					i.z === 0 && (i.z = p(i.x, i.y, t, n, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
				while (i !== e);
				i.prevZ.nextZ = null, i.prevZ = null, function(e) {
					var t, n, r, i, a, o, s, c, l = 1;
					do {
						for (n = e, a = e = null, o = 0; n;) {
							for (o++, r = n, t = s = 0; t < l && (s++, r = r.nextZ); t++);
							for (c = l; s > 0 || c > 0 && r;) s !== 0 && (c === 0 || !r || n.z <= r.z) ? (i = n, n = n.nextZ, s--) : (i = r, r = r.nextZ, c--), a ? a.nextZ = i : e = i, i.prevZ = a, a = i;
							n = r;
						}
						a.nextZ = null, l *= 2;
					} while (o > 1);
					return e;
				}(i);
			}(e, r, u, d);
			for (var m = e, h, g; e.prev !== e.next;) if (h = e.prev, g = e.next, d ? s(e, r, u, d) : o(e)) t.push(h.i / n | 0), t.push(e.i / n | 0), t.push(g.i / n | 0), T(e), e = g.next, m = g.next;
			else if ((e = g) === m) {
				f ? f === 1 ? (e = c(i(e), t, n), a(e, t, n, r, u, d, 2)) : f === 2 && l(e, t, n, r, u, d) : a(i(e), t, n, r, u, d, 1);
				break;
			}
		}
	}
	function o(e) {
		var t = e.prev, n = e.next;
		if (_(t, e, n) >= 0) return !1;
		for (var r = t.x, i = e.x, a = n.x, o = t.y, s = e.y, c = n.y, l = r < i ? r < a ? r : a : i < a ? i : a, u = o < s ? o < c ? o : c : s < c ? s : c, d = r > i ? r > a ? r : a : i > a ? i : a, f = o > s ? o > c ? o : c : s > c ? s : c, p = n.next; p !== t;) {
			if (p.x >= l && p.x <= d && p.y >= u && p.y <= f && h(r, o, i, s, a, c, p.x, p.y) && _(p.prev, p, p.next) >= 0) return !1;
			p = p.next;
		}
		return !0;
	}
	function s(e, t, n, r) {
		var i = e.prev, a = e.next;
		if (_(i, e, a) >= 0) return !1;
		for (var o = i.x, s = e.x, c = a.x, l = i.y, u = e.y, d = a.y, f = o < s ? o < c ? o : c : s < c ? s : c, m = l < u ? l < d ? l : d : u < d ? u : d, g = o > s ? o > c ? o : c : s > c ? s : c, v = l > u ? l > d ? l : d : u > d ? u : d, y = p(f, m, t, n, r), b = p(g, v, t, n, r), x = e.prevZ, S = e.nextZ; x && x.z >= y && S && S.z <= b;) {
			if (x.x >= f && x.x <= g && x.y >= m && x.y <= v && x !== i && x !== a && h(o, l, s, u, c, d, x.x, x.y) && _(x.prev, x, x.next) >= 0 || (x = x.prevZ, S.x >= f && S.x <= g && S.y >= m && S.y <= v && S !== i && S !== a && h(o, l, s, u, c, d, S.x, S.y) && _(S.prev, S, S.next) >= 0)) return !1;
			S = S.nextZ;
		}
		for (; x && x.z >= y;) {
			if (x.x >= f && x.x <= g && x.y >= m && x.y <= v && x !== i && x !== a && h(o, l, s, u, c, d, x.x, x.y) && _(x.prev, x, x.next) >= 0) return !1;
			x = x.prevZ;
		}
		for (; S && S.z <= b;) {
			if (S.x >= f && S.x <= g && S.y >= m && S.y <= v && S !== i && S !== a && h(o, l, s, u, c, d, S.x, S.y) && _(S.prev, S, S.next) >= 0) return !1;
			S = S.nextZ;
		}
		return !0;
	}
	function c(e, t, n) {
		var r = e;
		do {
			var a = r.prev, o = r.next.next;
			!v(a, o) && y(a, r, r.next, o) && S(a, o) && S(o, a) && (t.push(a.i / n | 0), t.push(r.i / n | 0), t.push(o.i / n | 0), T(r), T(r.next), r = e = o), r = r.next;
		} while (r !== e);
		return i(r);
	}
	function l(e, t, n, r, o, s) {
		var c = e;
		do {
			for (var l = c.next.next; l !== c.prev;) {
				if (c.i !== l.i && g(c, l)) {
					var u = C(c, l);
					c = i(c, c.next), u = i(u, u.next), a(c, t, n, r, o, s, 0), a(u, t, n, r, o, s, 0);
					return;
				}
				l = l.next;
			}
			c = c.next;
		} while (c !== e);
	}
	function u(e, t) {
		return e.x - t.x;
	}
	function d(e, t) {
		var n = function(e, t) {
			var n = t, r = e.x, i = e.y, a = -1e400, o;
			do {
				if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
					var s = n.x + (i - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
					if (s <= r && s > a && (a = s, o = n.x < n.next.x ? n : n.next, s === r)) return o;
				}
				n = n.next;
			} while (n !== t);
			if (!o) return null;
			var c = o, l = o.x, u = o.y, d = 1e400, p;
			n = o;
			do
				r >= n.x && n.x >= l && r !== n.x && h(i < u ? r : a, i, l, u, i < u ? a : r, i, n.x, n.y) && (p = Math.abs(i - n.y) / (r - n.x), S(n, e) && (p < d || p === d && (n.x > o.x || n.x === o.x && f(o, n))) && (o = n, d = p)), n = n.next;
			while (n !== c);
			return o;
		}(e, t);
		if (!n) return t;
		var r = C(n, e);
		return i(r, r.next), i(n, n.next);
	}
	function f(e, t) {
		return _(e.prev, e, t.prev) < 0 && _(t.next, e, e.next) < 0;
	}
	function p(e, t, n, r, i) {
		return e = (e - n) * i | 0, t = (t - r) * i | 0, e = (e | e << 8) & 0xff00ff, e = (e | e << 4) & 0xf0f0f0f, e = (e | e << 2) & 858993459, e = (e | e << 1) & 0x55555555, t = (t | t << 8) & 0xff00ff, t = (t | t << 4) & 0xf0f0f0f, t = (t | t << 2) & 858993459, t = (t | t << 1) & 0x55555555, e | t << 1;
	}
	function m(e) {
		var t = e, n = e;
		do
			(t.x < n.x || t.x === n.x && t.y < n.y) && (n = t), t = t.next;
		while (t !== e);
		return n;
	}
	function h(e, t, n, r, i, a, o, s) {
		return (i - o) * (t - s) >= (e - o) * (a - s) && (e - o) * (r - s) >= (n - o) * (t - s) && (n - o) * (a - s) >= (i - o) * (r - s);
	}
	function g(e, t) {
		return e.next.i !== t.i && e.prev.i !== t.i && !function(e, t) {
			var n = e;
			do {
				if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && y(n, n.next, e, t)) return !0;
				n = n.next;
			} while (n !== e);
			return !1;
		}(e, t) && (S(e, t) && S(t, e) && function(e, t) {
			var n = e, r = !1, i = (e.x + t.x) / 2, a = (e.y + t.y) / 2;
			do
				n.y > a != n.next.y > a && n.next.y !== n.y && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
			while (n !== e);
			return r;
		}(e, t) && (_(e.prev, e, t.prev) || _(e, t.prev, t)) || v(e, t) && _(e.prev, e, e.next) > 0 && _(t.prev, t, t.next) > 0);
	}
	function _(e, t, n) {
		return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
	}
	function v(e, t) {
		return e.x === t.x && e.y === t.y;
	}
	function y(e, t, n, r) {
		var i = x(_(e, t, n)), a = x(_(e, t, r)), o = x(_(n, r, e)), s = x(_(n, r, t));
		return !!(i !== a && o !== s || i === 0 && b(e, n, t) || a === 0 && b(e, r, t) || o === 0 && b(n, e, r) || s === 0 && b(n, t, r));
	}
	function b(e, t, n) {
		return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
	}
	function x(e) {
		return e > 0 ? 1 : e < 0 ? -1 : 0;
	}
	function S(e, t) {
		return _(e.prev, e, e.next) < 0 ? _(e, t, e.next) >= 0 && _(e, e.prev, t) >= 0 : _(e, t, e.prev) < 0 || _(e, e.next, t) < 0;
	}
	function C(e, t) {
		var n = new E(e.i, e.x, e.y), r = new E(t.i, t.x, t.y), i = e.next, a = t.prev;
		return e.next = t, t.prev = e, n.next = i, i.prev = n, r.next = n, n.prev = r, a.next = r, r.prev = a, r;
	}
	function w(e, t, n, r) {
		var i = new E(e, t, n);
		return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
	}
	function T(e) {
		e.next.prev = e.prev, e.prev.next = e.next, e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ);
	}
	function E(e, t, n) {
		this.i = e, this.x = t, this.y = n, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
	}
	function D(e, t, n, r) {
		for (var i = 0, a = t, o = n - r; a < n; a += r) i += (e[o] - e[a]) * (e[a + 1] + e[o + 1]), o = a;
		return i;
	}
	t.exports = n, t.exports.default = n, n.deviation = function(e, t, n, r) {
		var i = t && t.length, a = i ? t[0] * n : e.length, o = Math.abs(D(e, 0, a, n));
		if (i) for (var s = 0, c = t.length; s < c; s++) {
			var l = t[s] * n, u = s < c - 1 ? t[s + 1] * n : e.length;
			o -= Math.abs(D(e, l, u, n));
		}
		var d = 0;
		for (s = 0; s < r.length; s += 3) {
			var f = r[s] * n, p = r[s + 1] * n, m = r[s + 2] * n;
			d += Math.abs((e[f] - e[m]) * (e[p + 1] - e[f + 1]) - (e[f] - e[p]) * (e[m + 1] - e[f + 1]));
		}
		return o === 0 && d === 0 ? 0 : Math.abs((d - o) / o);
	}, n.flatten = function(e) {
		for (var t = e[0][0].length, n = {
			vertices: [],
			holes: [],
			dimensions: t
		}, r = 0, i = 0; i < e.length; i++) {
			for (var a = 0; a < e[i].length; a++) for (var o = 0; o < t; o++) n.vertices.push(e[i][a][o]);
			i > 0 && (r += e[i - 1].length, n.holes.push(r));
		}
		return n;
	};
})), 
// node_modules/@pixi/utils/dist/esm/utils.mjs
mt = /* @__PURE__ */ f(ft(), 1), ht = /* @__PURE__ */ f(pt(), 1), gt = {
	parse: t,
	format: e,
	resolve: n
};
B.RETINA_PREFIX = /@([0-9\.]+)x/, B.FAIL_IF_MAJOR_PERFORMANCE_CAVEAT = !1;
var _t = !1, en = "6.5.10";
function tn() {
	_t = !0;
}
var nn, rn = {
	aliceblue: "#f0f8ff",
	antiquewhite: "#faebd7",
	aqua: "#00ffff",
	aquamarine: "#7fffd4",
	azure: "#f0ffff",
	beige: "#f5f5dc",
	bisque: "#ffe4c4",
	black: "#000000",
	blanchedalmond: "#ffebcd",
	blue: "#0000ff",
	blueviolet: "#8a2be2",
	brown: "#a52a2a",
	burlywood: "#deb887",
	cadetblue: "#5f9ea0",
	chartreuse: "#7fff00",
	chocolate: "#d2691e",
	coral: "#ff7f50",
	cornflowerblue: "#6495ed",
	cornsilk: "#fff8dc",
	crimson: "#dc143c",
	cyan: "#00ffff",
	darkblue: "#00008b",
	darkcyan: "#008b8b",
	darkgoldenrod: "#b8860b",
	darkgray: "#a9a9a9",
	darkgreen: "#006400",
	darkgrey: "#a9a9a9",
	darkkhaki: "#bdb76b",
	darkmagenta: "#8b008b",
	darkolivegreen: "#556b2f",
	darkorange: "#ff8c00",
	darkorchid: "#9932cc",
	darkred: "#8b0000",
	darksalmon: "#e9967a",
	darkseagreen: "#8fbc8f",
	darkslateblue: "#483d8b",
	darkslategray: "#2f4f4f",
	darkslategrey: "#2f4f4f",
	darkturquoise: "#00ced1",
	darkviolet: "#9400d3",
	deeppink: "#ff1493",
	deepskyblue: "#00bfff",
	dimgray: "#696969",
	dimgrey: "#696969",
	dodgerblue: "#1e90ff",
	firebrick: "#b22222",
	floralwhite: "#fffaf0",
	forestgreen: "#228b22",
	fuchsia: "#ff00ff",
	gainsboro: "#dcdcdc",
	ghostwhite: "#f8f8ff",
	goldenrod: "#daa520",
	gold: "#ffd700",
	gray: "#808080",
	green: "#008000",
	greenyellow: "#adff2f",
	grey: "#808080",
	honeydew: "#f0fff0",
	hotpink: "#ff69b4",
	indianred: "#cd5c5c",
	indigo: "#4b0082",
	ivory: "#fffff0",
	khaki: "#f0e68c",
	lavenderblush: "#fff0f5",
	lavender: "#e6e6fa",
	lawngreen: "#7cfc00",
	lemonchiffon: "#fffacd",
	lightblue: "#add8e6",
	lightcoral: "#f08080",
	lightcyan: "#e0ffff",
	lightgoldenrodyellow: "#fafad2",
	lightgray: "#d3d3d3",
	lightgreen: "#90ee90",
	lightgrey: "#d3d3d3",
	lightpink: "#ffb6c1",
	lightsalmon: "#ffa07a",
	lightseagreen: "#20b2aa",
	lightskyblue: "#87cefa",
	lightslategray: "#778899",
	lightslategrey: "#778899",
	lightsteelblue: "#b0c4de",
	lightyellow: "#ffffe0",
	lime: "#00ff00",
	limegreen: "#32cd32",
	linen: "#faf0e6",
	magenta: "#ff00ff",
	maroon: "#800000",
	mediumaquamarine: "#66cdaa",
	mediumblue: "#0000cd",
	mediumorchid: "#ba55d3",
	mediumpurple: "#9370db",
	mediumseagreen: "#3cb371",
	mediumslateblue: "#7b68ee",
	mediumspringgreen: "#00fa9a",
	mediumturquoise: "#48d1cc",
	mediumvioletred: "#c71585",
	midnightblue: "#191970",
	mintcream: "#f5fffa",
	mistyrose: "#ffe4e1",
	moccasin: "#ffe4b5",
	navajowhite: "#ffdead",
	navy: "#000080",
	oldlace: "#fdf5e6",
	olive: "#808000",
	olivedrab: "#6b8e23",
	orange: "#ffa500",
	orangered: "#ff4500",
	orchid: "#da70d6",
	palegoldenrod: "#eee8aa",
	palegreen: "#98fb98",
	paleturquoise: "#afeeee",
	palevioletred: "#db7093",
	papayawhip: "#ffefd5",
	peachpuff: "#ffdab9",
	peru: "#cd853f",
	pink: "#ffc0cb",
	plum: "#dda0dd",
	powderblue: "#b0e0e6",
	purple: "#800080",
	rebeccapurple: "#663399",
	red: "#ff0000",
	rosybrown: "#bc8f8f",
	royalblue: "#4169e1",
	saddlebrown: "#8b4513",
	salmon: "#fa8072",
	sandybrown: "#f4a460",
	seagreen: "#2e8b57",
	seashell: "#fff5ee",
	sienna: "#a0522d",
	silver: "#c0c0c0",
	skyblue: "#87ceeb",
	slateblue: "#6a5acd",
	slategray: "#708090",
	slategrey: "#708090",
	snow: "#fffafa",
	springgreen: "#00ff7f",
	steelblue: "#4682b4",
	tan: "#d2b48c",
	teal: "#008080",
	thistle: "#d8bfd8",
	tomato: "#ff6347",
	turquoise: "#40e0d0",
	violet: "#ee82ee",
	wheat: "#f5deb3",
	white: "#ffffff",
	whitesmoke: "#f5f5f5",
	yellow: "#ffff00",
	yellowgreen: "#9acd32"
};
function an(e, t) {
	return t === void 0 && (t = []), t[0] = (e >> 16 & 255) / 255, t[1] = (e >> 8 & 255) / 255, t[2] = (e & 255) / 255, t;
}
function on(e) {
	var t = e.toString(16);
	return t = "000000".substring(0, 6 - t.length) + t, "#" + t;
}
function sn(e) {
	return typeof e == "string" && (e = rn[e.toLowerCase()] || e)[0] === "#" && (e = e.slice(1)), parseInt(e, 16);
}
var cn = function() {
	for (var e = [], t = [], n = 0; n < 32; n++) e[n] = n, t[n] = n;
	e[N.NORMAL_NPM] = N.NORMAL, e[N.ADD_NPM] = N.ADD, e[N.SCREEN_NPM] = N.SCREEN, t[N.NORMAL] = N.NORMAL_NPM, t[N.ADD] = N.ADD_NPM, t[N.SCREEN] = N.SCREEN_NPM;
	var r = [];
	return r.push(t), r.push(e), r;
}();
function ln(e, t) {
	return cn[+!!t][e];
}
function un(e, t) {
	if (t === 1) return (t * 255 << 24) + e;
	if (t === 0) return 0;
	var n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
	return n = n * t + .5 | 0, r = r * t + .5 | 0, i = i * t + .5 | 0, (t * 255 << 24) + (n << 16) + (r << 8) + i;
}
function dn(e, t, n, r) {
	return n ||= /* @__PURE__ */ new Float32Array(4), n[0] = (e >> 16 & 255) / 255, n[1] = (e >> 8 & 255) / 255, n[2] = (e & 255) / 255, (r || r === void 0) && (n[0] *= t, n[1] *= t, n[2] *= t), n[3] = t, n;
}
function fn(e) {
	if (e.BYTES_PER_ELEMENT === 4) return e instanceof Float32Array ? "Float32Array" : e instanceof Uint32Array ? "Uint32Array" : "Int32Array";
	if (e.BYTES_PER_ELEMENT === 2) {
		if (e instanceof Uint16Array) return "Uint16Array";
	} else if (e.BYTES_PER_ELEMENT === 1 && e instanceof Uint8Array) return "Uint8Array";
	return null;
}
function pn(e) {
	return e += +(e === 0), --e, e |= e >>> 1, e |= e >>> 2, e |= e >>> 4, e |= e >>> 8, (e |= e >>> 16) + 1;
}
function mn(e) {
	return !(e & e - 1) && !!e;
}
function hn(e) {
	var t = (e > 65535) << 4;
	e >>>= t;
	var n = (e > 255) << 3;
	return e >>>= n, t |= n, n = (e > 15) << 2, e >>>= n, t |= n, n = (e > 3) << 1, e >>>= n, (t |= n) | e >> 1;
}
function gn(e, t, n) {
	var r = e.length, i;
	if (!(t >= r || n === 0)) {
		n = t + n > r ? r - t : n;
		var a = r - n;
		for (i = t; i < a; ++i) e[i] = e[i + n];
		e.length = a;
	}
}
function _n(e) {
	return e === 0 ? 0 : e < 0 ? -1 : 1;
}
var er = 0;
function tr() {
	return ++er;
}
var nr = {};
function rr(e, t, n) {
	if (n === void 0 && (n = 3), !nr[t]) {
		var r = (/* @__PURE__ */ Error()).stack;
		r === void 0 ? console.warn("PixiJS Deprecation Warning: ", t + "\nDeprecated since v" + e) : (r = r.split("\n").splice(n).join("\n"), console.groupCollapsed ? (console.groupCollapsed("%cPixiJS Deprecation Warning: %c%s", "color:#614108;background:#fffbe6", "font-weight:normal;color:#614108;background:#fffbe6", t + "\nDeprecated since v" + e), console.warn(r), console.groupEnd()) : (console.warn("PixiJS Deprecation Warning: ", t + "\nDeprecated since v" + e), console.warn(r))), nr[t] = !0;
	}
}
var ir = {}, ar = Object.create(null), or = Object.create(null);
function sr() {
	for (var e in ar) delete ar[e];
	for (e in or) delete or[e];
}
var cr = function() {
	function e(e, t, n) {
		this.canvas = B.ADAPTER.createCanvas(), this.context = this.canvas.getContext("2d"), this.resolution = n || B.RESOLUTION, this.resize(e, t);
	}
	return e.prototype.clear = function() {
		this.context.setTransform(1, 0, 0, 1, 0, 0), this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
	}, e.prototype.resize = function(e, t) {
		this.canvas.width = Math.round(e * this.resolution), this.canvas.height = Math.round(t * this.resolution);
	}, e.prototype.destroy = function() {
		this.context = null, this.canvas = null;
	}, Object.defineProperty(e.prototype, "width", {
		get: function() {
			return this.canvas.width;
		},
		set: function(e) {
			this.canvas.width = Math.round(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "height", {
		get: function() {
			return this.canvas.height;
		},
		set: function(e) {
			this.canvas.height = Math.round(e);
		},
		enumerable: !1,
		configurable: !0
	}), e;
}(), lr;
function ur(e, t) {
	if (t === void 0 && (t = globalThis.location), e.indexOf("data:") === 0) return "";
	t ||= globalThis.location, lr ||= document.createElement("a"), lr.href = e;
	var n = gt.parse(lr.href), r = !n.port && t.port === "" || n.port === t.port;
	return n.hostname !== t.hostname || !r || n.protocol !== t.protocol ? "anonymous" : "";
}
function dr(e, t) {
	var n = B.RETINA_PREFIX.exec(e);
	return n ? parseFloat(n[1]) : t === void 0 ? 1 : t;
}
// node_modules/@pixi/math/dist/esm/math.mjs
var fr = Math.PI * 2, pr = 180 / Math.PI, mr = Math.PI / 180, hr;
{
	let e = hr ||= {};
	e[e.POLY = 0] = "POLY", e[e.RECT = 1] = "RECT", e[e.CIRC = 2] = "CIRC", e[e.ELIP = 3] = "ELIP", e[e.RREC = 4] = "RREC";
}
var V = function() {
	function e(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), this.x = 0, this.y = 0, this.x = e, this.y = t;
	}
	return e.prototype.clone = function() {
		return new e(this.x, this.y);
	}, e.prototype.copyFrom = function(e) {
		return this.set(e.x, e.y), this;
	}, e.prototype.copyTo = function(e) {
		return e.set(this.x, this.y), e;
	}, e.prototype.equals = function(e) {
		return e.x === this.x && e.y === this.y;
	}, e.prototype.set = function(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = e), this.x = e, this.y = t, this;
	}, e.prototype.toString = function() {
		return "[@pixi/math:Point x=" + this.x + " y=" + this.y + "]";
	}, e;
}(), gr = [
	new V(),
	new V(),
	new V(),
	new V()
], H = function() {
	function e(e, t, n, r) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 0), this.x = Number(e), this.y = Number(t), this.width = Number(n), this.height = Number(r), this.type = hr.RECT;
	}
	return Object.defineProperty(e.prototype, "left", {
		get: function() {
			return this.x;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "right", {
		get: function() {
			return this.x + this.width;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "top", {
		get: function() {
			return this.y;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "bottom", {
		get: function() {
			return this.y + this.height;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "EMPTY", {
		get: function() {
			return new e(0, 0, 0, 0);
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.clone = function() {
		return new e(this.x, this.y, this.width, this.height);
	}, e.prototype.copyFrom = function(e) {
		return this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height, this;
	}, e.prototype.copyTo = function(e) {
		return e.x = this.x, e.y = this.y, e.width = this.width, e.height = this.height, e;
	}, e.prototype.contains = function(e, t) {
		return this.width <= 0 || this.height <= 0 ? !1 : e >= this.x && e < this.x + this.width && t >= this.y && t < this.y + this.height;
	}, e.prototype.intersects = function(e, t) {
		if (!t) {
			var n = this.x < e.x ? e.x : this.x;
			if ((this.right > e.right ? e.right : this.right) <= n) return !1;
			var r = this.y < e.y ? e.y : this.y;
			return (this.bottom > e.bottom ? e.bottom : this.bottom) > r;
		}
		var i = this.left, a = this.right, o = this.top, s = this.bottom;
		if (a <= i || s <= o) return !1;
		var c = gr[0].set(e.left, e.top), l = gr[1].set(e.left, e.bottom), u = gr[2].set(e.right, e.top), d = gr[3].set(e.right, e.bottom);
		if (u.x <= c.x || l.y <= c.y) return !1;
		var f = Math.sign(t.a * t.d - t.b * t.c);
		if (f === 0 || (t.apply(c, c), t.apply(l, l), t.apply(u, u), t.apply(d, d), Math.max(c.x, l.x, u.x, d.x) <= i || Math.min(c.x, l.x, u.x, d.x) >= a || Math.max(c.y, l.y, u.y, d.y) <= o || Math.min(c.y, l.y, u.y, d.y) >= s)) return !1;
		var p = f * (l.y - c.y), m = f * (c.x - l.x), h = p * i + m * o, g = p * a + m * o, _ = p * i + m * s, v = p * a + m * s;
		if (Math.max(h, g, _, v) <= p * c.x + m * c.y || Math.min(h, g, _, v) >= p * d.x + m * d.y) return !1;
		var y = f * (c.y - u.y), b = f * (u.x - c.x), x = y * i + b * o, S = y * a + b * o, C = y * i + b * s, w = y * a + b * s;
		return !(Math.max(x, S, C, w) <= y * c.x + b * c.y || Math.min(x, S, C, w) >= y * d.x + b * d.y);
	}, e.prototype.pad = function(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = e), this.x -= e, this.y -= t, this.width += e * 2, this.height += t * 2, this;
	}, e.prototype.fit = function(e) {
		var t = Math.max(this.x, e.x), n = Math.min(this.x + this.width, e.x + e.width), r = Math.max(this.y, e.y), i = Math.min(this.y + this.height, e.y + e.height);
		return this.x = t, this.width = Math.max(n - t, 0), this.y = r, this.height = Math.max(i - r, 0), this;
	}, e.prototype.ceil = function(e, t) {
		e === void 0 && (e = 1), t === void 0 && (t = .001);
		var n = Math.ceil((this.x + this.width - t) * e) / e, r = Math.ceil((this.y + this.height - t) * e) / e;
		return this.x = Math.floor((this.x + t) * e) / e, this.y = Math.floor((this.y + t) * e) / e, this.width = n - this.x, this.height = r - this.y, this;
	}, e.prototype.enlarge = function(e) {
		var t = Math.min(this.x, e.x), n = Math.max(this.x + this.width, e.x + e.width), r = Math.min(this.y, e.y), i = Math.max(this.y + this.height, e.y + e.height);
		return this.x = t, this.width = n - t, this.y = r, this.height = i - r, this;
	}, e.prototype.toString = function() {
		return "[@pixi/math:Rectangle x=" + this.x + " y=" + this.y + " width=" + this.width + " height=" + this.height + "]";
	}, e;
}(), _r = function() {
	function e(e, t, n) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0), this.x = e, this.y = t, this.radius = n, this.type = hr.CIRC;
	}
	return e.prototype.clone = function() {
		return new e(this.x, this.y, this.radius);
	}, e.prototype.contains = function(e, t) {
		if (this.radius <= 0) return !1;
		var n = this.radius * this.radius, r = this.x - e, i = this.y - t;
		return r *= r, i *= i, r + i <= n;
	}, e.prototype.getBounds = function() {
		return new H(this.x - this.radius, this.y - this.radius, this.radius * 2, this.radius * 2);
	}, e.prototype.toString = function() {
		return "[@pixi/math:Circle x=" + this.x + " y=" + this.y + " radius=" + this.radius + "]";
	}, e;
}(), ei = function() {
	function e(e, t, n, r) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 0), this.x = e, this.y = t, this.width = n, this.height = r, this.type = hr.ELIP;
	}
	return e.prototype.clone = function() {
		return new e(this.x, this.y, this.width, this.height);
	}, e.prototype.contains = function(e, t) {
		if (this.width <= 0 || this.height <= 0) return !1;
		var n = (e - this.x) / this.width, r = (t - this.y) / this.height;
		return n *= n, r *= r, n + r <= 1;
	}, e.prototype.getBounds = function() {
		return new H(this.x - this.width, this.y - this.height, this.width, this.height);
	}, e.prototype.toString = function() {
		return "[@pixi/math:Ellipse x=" + this.x + " y=" + this.y + " width=" + this.width + " height=" + this.height + "]";
	}, e;
}(), ti = function() {
	function e() {
		for (var e = arguments, t = [], n = 0; n < arguments.length; n++) t[n] = e[n];
		var r = Array.isArray(t[0]) ? t[0] : t;
		if (typeof r[0] != "number") {
			for (var i = [], a = 0, o = r.length; a < o; a++) i.push(r[a].x, r[a].y);
			r = i;
		}
		this.points = r, this.type = hr.POLY, this.closeStroke = !0;
	}
	return e.prototype.clone = function() {
		var t = new e(this.points.slice());
		return t.closeStroke = this.closeStroke, t;
	}, e.prototype.contains = function(e, t) {
		for (var n = !1, r = this.points.length / 2, i = 0, a = r - 1; i < r; a = i++) {
			var o = this.points[i * 2], s = this.points[i * 2 + 1], c = this.points[a * 2], l = this.points[a * 2 + 1];
			s > t != l > t && e < (c - o) * ((t - s) / (l - s)) + o && (n = !n);
		}
		return n;
	}, e.prototype.toString = function() {
		return "[@pixi/math:PolygoncloseStroke=" + this.closeStroke + "points=" + this.points.reduce(function(e, t) {
			return e + ", " + t;
		}, "") + "]";
	}, e;
}(), ni = function() {
	function e(e, t, n, r, i) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 0), i === void 0 && (i = 20), this.x = e, this.y = t, this.width = n, this.height = r, this.radius = i, this.type = hr.RREC;
	}
	return e.prototype.clone = function() {
		return new e(this.x, this.y, this.width, this.height, this.radius);
	}, e.prototype.contains = function(e, t) {
		if (this.width <= 0 || this.height <= 0) return !1;
		if (e >= this.x && e <= this.x + this.width && t >= this.y && t <= this.y + this.height) {
			var n = Math.max(0, Math.min(this.radius, Math.min(this.width, this.height) / 2));
			if (t >= this.y + n && t <= this.y + this.height - n || e >= this.x + n && e <= this.x + this.width - n) return !0;
			var r = e - (this.x + n), i = t - (this.y + n), a = n * n;
			if (r * r + i * i <= a || (r = e - (this.x + this.width - n)) * r + i * i <= a || (i = t - (this.y + this.height - n), r * r + i * i <= a) || (r = e - (this.x + n)) * r + i * i <= a) return !0;
		}
		return !1;
	}, e.prototype.toString = function() {
		return "[@pixi/math:RoundedRectangle x=" + this.x + " y=" + this.y + "width=" + this.width + " height=" + this.height + " radius=" + this.radius + "]";
	}, e;
}(), ri = function() {
	function e(e, t, n, r) {
		n === void 0 && (n = 0), r === void 0 && (r = 0), this._x = n, this._y = r, this.cb = e, this.scope = t;
	}
	return e.prototype.clone = function(t, n) {
		return t === void 0 && (t = this.cb), n === void 0 && (n = this.scope), new e(t, n, this._x, this._y);
	}, e.prototype.set = function(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = e), (this._x !== e || this._y !== t) && (this._x = e, this._y = t, this.cb.call(this.scope)), this;
	}, e.prototype.copyFrom = function(e) {
		return (this._x !== e.x || this._y !== e.y) && (this._x = e.x, this._y = e.y, this.cb.call(this.scope)), this;
	}, e.prototype.copyTo = function(e) {
		return e.set(this._x, this._y), e;
	}, e.prototype.equals = function(e) {
		return e.x === this._x && e.y === this._y;
	}, e.prototype.toString = function() {
		return "[@pixi/math:ObservablePoint x=0 y=0 scope=" + this.scope + "]";
	}, Object.defineProperty(e.prototype, "x", {
		get: function() {
			return this._x;
		},
		set: function(e) {
			this._x !== e && (this._x = e, this.cb.call(this.scope));
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "y", {
		get: function() {
			return this._y;
		},
		set: function(e) {
			this._y !== e && (this._y = e, this.cb.call(this.scope));
		},
		enumerable: !1,
		configurable: !0
	}), e;
}(), U = function() {
	function e(e, t, n, r, i, a) {
		e === void 0 && (e = 1), t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 1), i === void 0 && (i = 0), a === void 0 && (a = 0), this.array = null, this.a = e, this.b = t, this.c = n, this.d = r, this.tx = i, this.ty = a;
	}
	return e.prototype.fromArray = function(e) {
		this.a = e[0], this.b = e[1], this.c = e[3], this.d = e[4], this.tx = e[2], this.ty = e[5];
	}, e.prototype.set = function(e, t, n, r, i, a) {
		return this.a = e, this.b = t, this.c = n, this.d = r, this.tx = i, this.ty = a, this;
	}, e.prototype.toArray = function(e, t) {
		this.array ||= /* @__PURE__ */ new Float32Array(9);
		var n = t || this.array;
		return e ? (n[0] = this.a, n[1] = this.b, n[2] = 0, n[3] = this.c, n[4] = this.d, n[5] = 0, n[6] = this.tx, n[7] = this.ty) : (n[0] = this.a, n[1] = this.c, n[2] = this.tx, n[3] = this.b, n[4] = this.d, n[5] = this.ty, n[6] = 0, n[7] = 0), n[8] = 1, n;
	}, e.prototype.apply = function(e, t) {
		t ||= new V();
		var n = e.x, r = e.y;
		return t.x = this.a * n + this.c * r + this.tx, t.y = this.b * n + this.d * r + this.ty, t;
	}, e.prototype.applyInverse = function(e, t) {
		t ||= new V();
		var n = 1 / (this.a * this.d + this.c * -this.b), r = e.x, i = e.y;
		return t.x = this.d * n * r + -this.c * n * i + (this.ty * this.c - this.tx * this.d) * n, t.y = this.a * n * i + -this.b * n * r + (-this.ty * this.a + this.tx * this.b) * n, t;
	}, e.prototype.translate = function(e, t) {
		return this.tx += e, this.ty += t, this;
	}, e.prototype.scale = function(e, t) {
		return this.a *= e, this.d *= t, this.c *= e, this.b *= t, this.tx *= e, this.ty *= t, this;
	}, e.prototype.rotate = function(e) {
		var t = Math.cos(e), n = Math.sin(e), r = this.a, i = this.c, a = this.tx;
		return this.a = r * t - this.b * n, this.b = r * n + this.b * t, this.c = i * t - this.d * n, this.d = i * n + this.d * t, this.tx = a * t - this.ty * n, this.ty = a * n + this.ty * t, this;
	}, e.prototype.append = function(e) {
		var t = this.a, n = this.b, r = this.c, i = this.d;
		return this.a = e.a * t + e.b * r, this.b = e.a * n + e.b * i, this.c = e.c * t + e.d * r, this.d = e.c * n + e.d * i, this.tx = e.tx * t + e.ty * r + this.tx, this.ty = e.tx * n + e.ty * i + this.ty, this;
	}, e.prototype.setTransform = function(e, t, n, r, i, a, o, s, c) {
		return this.a = Math.cos(o + c) * i, this.b = Math.sin(o + c) * i, this.c = -Math.sin(o - s) * a, this.d = Math.cos(o - s) * a, this.tx = e - (n * this.a + r * this.c), this.ty = t - (n * this.b + r * this.d), this;
	}, e.prototype.prepend = function(e) {
		var t = this.tx;
		if (e.a !== 1 || e.b !== 0 || e.c !== 0 || e.d !== 1) {
			var n = this.a, r = this.c;
			this.a = n * e.a + this.b * e.c, this.b = n * e.b + this.b * e.d, this.c = r * e.a + this.d * e.c, this.d = r * e.b + this.d * e.d;
		}
		return this.tx = t * e.a + this.ty * e.c + e.tx, this.ty = t * e.b + this.ty * e.d + e.ty, this;
	}, e.prototype.decompose = function(e) {
		var t = this.a, n = this.b, r = this.c, i = this.d, a = e.pivot, o = -Math.atan2(-r, i), s = Math.atan2(n, t), c = Math.abs(o + s);
		return c < 1e-5 || Math.abs(fr - c) < 1e-5 ? (e.rotation = s, e.skew.x = e.skew.y = 0) : (e.rotation = 0, e.skew.x = o, e.skew.y = s), e.scale.x = Math.sqrt(t * t + n * n), e.scale.y = Math.sqrt(r * r + i * i), e.position.x = this.tx + (a.x * t + a.y * r), e.position.y = this.ty + (a.x * n + a.y * i), e;
	}, e.prototype.invert = function() {
		var e = this.a, t = this.b, n = this.c, r = this.d, i = this.tx, a = e * r - t * n;
		return this.a = r / a, this.b = -t / a, this.c = -n / a, this.d = e / a, this.tx = (n * this.ty - r * i) / a, this.ty = -(e * this.ty - t * i) / a, this;
	}, e.prototype.identity = function() {
		return this.a = 1, this.b = 0, this.c = 0, this.d = 1, this.tx = 0, this.ty = 0, this;
	}, e.prototype.clone = function() {
		var t = new e();
		return t.a = this.a, t.b = this.b, t.c = this.c, t.d = this.d, t.tx = this.tx, t.ty = this.ty, t;
	}, e.prototype.copyTo = function(e) {
		return e.a = this.a, e.b = this.b, e.c = this.c, e.d = this.d, e.tx = this.tx, e.ty = this.ty, e;
	}, e.prototype.copyFrom = function(e) {
		return this.a = e.a, this.b = e.b, this.c = e.c, this.d = e.d, this.tx = e.tx, this.ty = e.ty, this;
	}, e.prototype.toString = function() {
		return "[@pixi/math:Matrix a=" + this.a + " b=" + this.b + " c=" + this.c + " d=" + this.d + " tx=" + this.tx + " ty=" + this.ty + "]";
	}, Object.defineProperty(e, "IDENTITY", {
		get: function() {
			return new e();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "TEMP_MATRIX", {
		get: function() {
			return new e();
		},
		enumerable: !1,
		configurable: !0
	}), e;
}(), ii = [
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1
], ai = [
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1
], oi = [
	0,
	-1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1
], si = [
	1,
	1,
	0,
	-1,
	-1,
	-1,
	0,
	1,
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1
], ci = [], li = [], ui = Math.sign;
(function() {
	for (var e = 0; e < 16; e++) {
		var t = [];
		ci.push(t);
		for (var n = 0; n < 16; n++) for (var r = ui(ii[e] * ii[n] + oi[e] * ai[n]), i = ui(ai[e] * ii[n] + si[e] * ai[n]), a = ui(ii[e] * oi[n] + oi[e] * si[n]), o = ui(ai[e] * oi[n] + si[e] * si[n]), s = 0; s < 16; s++) if (ii[s] === r && ai[s] === i && oi[s] === a && si[s] === o) {
			t.push(s);
			break;
		}
	}
	for (var e = 0; e < 16; e++) {
		var c = new U();
		c.set(ii[e], ai[e], oi[e], si[e], 0, 0), li.push(c);
	}
})();
var W = {
	E: 0,
	SE: 1,
	S: 2,
	SW: 3,
	W: 4,
	NW: 5,
	N: 6,
	NE: 7,
	MIRROR_VERTICAL: 8,
	MAIN_DIAGONAL: 10,
	MIRROR_HORIZONTAL: 12,
	REVERSE_DIAGONAL: 14,
	uX: function(e) {
		return ii[e];
	},
	uY: function(e) {
		return ai[e];
	},
	vX: function(e) {
		return oi[e];
	},
	vY: function(e) {
		return si[e];
	},
	inv: function(e) {
		return e & 8 ? e & 15 : -e & 7;
	},
	add: function(e, t) {
		return ci[e][t];
	},
	sub: function(e, t) {
		return ci[e][W.inv(t)];
	},
	rotate180: function(e) {
		return e ^ 4;
	},
	isVertical: function(e) {
		return (e & 3) == 2;
	},
	byDirection: function(e, t) {
		return Math.abs(e) * 2 <= Math.abs(t) ? t >= 0 ? W.S : W.N : Math.abs(t) * 2 <= Math.abs(e) ? e > 0 ? W.E : W.W : t > 0 ? e > 0 ? W.SE : W.SW : e > 0 ? W.NE : W.NW;
	},
	matrixAppendRotationInv: function(e, t, n, r) {
		n === void 0 && (n = 0), r === void 0 && (r = 0);
		var i = li[W.inv(t)];
		i.tx = n, i.ty = r, e.append(i);
	}
}, di = function() {
	function e() {
		this.worldTransform = new U(), this.localTransform = new U(), this.position = new ri(this.onChange, this, 0, 0), this.scale = new ri(this.onChange, this, 1, 1), this.pivot = new ri(this.onChange, this, 0, 0), this.skew = new ri(this.updateSkew, this, 0, 0), this._rotation = 0, this._cx = 1, this._sx = 0, this._cy = 0, this._sy = 1, this._localID = 0, this._currentLocalID = 0, this._worldID = 0, this._parentID = 0;
	}
	return e.prototype.onChange = function() {
		this._localID++;
	}, e.prototype.updateSkew = function() {
		this._cx = Math.cos(this._rotation + this.skew.y), this._sx = Math.sin(this._rotation + this.skew.y), this._cy = -Math.sin(this._rotation - this.skew.x), this._sy = Math.cos(this._rotation - this.skew.x), this._localID++;
	}, e.prototype.toString = function() {
		return "[@pixi/math:Transform position=(" + this.position.x + ", " + this.position.y + ") rotation=" + this.rotation + " scale=(" + this.scale.x + ", " + this.scale.y + ") skew=(" + this.skew.x + ", " + this.skew.y + ") ]";
	}, e.prototype.updateLocalTransform = function() {
		var e = this.localTransform;
		this._localID !== this._currentLocalID && (e.a = this._cx * this.scale.x, e.b = this._sx * this.scale.x, e.c = this._cy * this.scale.y, e.d = this._sy * this.scale.y, e.tx = this.position.x - (this.pivot.x * e.a + this.pivot.y * e.c), e.ty = this.position.y - (this.pivot.x * e.b + this.pivot.y * e.d), this._currentLocalID = this._localID, this._parentID = -1);
	}, e.prototype.updateTransform = function(e) {
		var t = this.localTransform;
		if (this._localID !== this._currentLocalID && (t.a = this._cx * this.scale.x, t.b = this._sx * this.scale.x, t.c = this._cy * this.scale.y, t.d = this._sy * this.scale.y, t.tx = this.position.x - (this.pivot.x * t.a + this.pivot.y * t.c), t.ty = this.position.y - (this.pivot.x * t.b + this.pivot.y * t.d), this._currentLocalID = this._localID, this._parentID = -1), this._parentID !== e._worldID) {
			var n = e.worldTransform, r = this.worldTransform;
			r.a = t.a * n.a + t.b * n.c, r.b = t.a * n.b + t.b * n.d, r.c = t.c * n.a + t.d * n.c, r.d = t.c * n.b + t.d * n.d, r.tx = t.tx * n.a + t.ty * n.c + n.tx, r.ty = t.tx * n.b + t.ty * n.d + n.ty, this._parentID = e._worldID, this._worldID++;
		}
	}, e.prototype.setFromMatrix = function(e) {
		e.decompose(this), this._localID++;
	}, Object.defineProperty(e.prototype, "rotation", {
		get: function() {
			return this._rotation;
		},
		set: function(e) {
			this._rotation !== e && (this._rotation = e, this.updateSkew());
		},
		enumerable: !1,
		configurable: !0
	}), e.IDENTITY = new e(), e;
}();
// node_modules/@pixi/display/dist/esm/display.mjs
B.SORTABLE_CHILDREN = !1;
var fi = function() {
	function e() {
		this.minX = 1e400, this.minY = 1e400, this.maxX = -1e400, this.maxY = -1e400, this.rect = null, this.updateID = -1;
	}
	return e.prototype.isEmpty = function() {
		return this.minX > this.maxX || this.minY > this.maxY;
	}, e.prototype.clear = function() {
		this.minX = 1e400, this.minY = 1e400, this.maxX = -1e400, this.maxY = -1e400;
	}, e.prototype.getRectangle = function(e) {
		return this.minX > this.maxX || this.minY > this.maxY ? H.EMPTY : (e ||= new H(0, 0, 1, 1), e.x = this.minX, e.y = this.minY, e.width = this.maxX - this.minX, e.height = this.maxY - this.minY, e);
	}, e.prototype.addPoint = function(e) {
		this.minX = Math.min(this.minX, e.x), this.maxX = Math.max(this.maxX, e.x), this.minY = Math.min(this.minY, e.y), this.maxY = Math.max(this.maxY, e.y);
	}, e.prototype.addPointMatrix = function(e, t) {
		var n = e.a, r = e.b, i = e.c, a = e.d, o = e.tx, s = e.ty, c = n * t.x + i * t.y + o, l = r * t.x + a * t.y + s;
		this.minX = Math.min(this.minX, c), this.maxX = Math.max(this.maxX, c), this.minY = Math.min(this.minY, l), this.maxY = Math.max(this.maxY, l);
	}, e.prototype.addQuad = function(e) {
		var t = this.minX, n = this.minY, r = this.maxX, i = this.maxY, a = e[0], o = e[1];
		t = a < t ? a : t, n = o < n ? o : n, r = a > r ? a : r, i = o > i ? o : i, a = e[2], o = e[3], t = a < t ? a : t, n = o < n ? o : n, r = a > r ? a : r, i = o > i ? o : i, a = e[4], o = e[5], t = a < t ? a : t, n = o < n ? o : n, r = a > r ? a : r, i = o > i ? o : i, a = e[6], o = e[7], t = a < t ? a : t, n = o < n ? o : n, r = a > r ? a : r, i = o > i ? o : i, this.minX = t, this.minY = n, this.maxX = r, this.maxY = i;
	}, e.prototype.addFrame = function(e, t, n, r, i) {
		this.addFrameMatrix(e.worldTransform, t, n, r, i);
	}, e.prototype.addFrameMatrix = function(e, t, n, r, i) {
		var a = e.a, o = e.b, s = e.c, c = e.d, l = e.tx, u = e.ty, d = this.minX, f = this.minY, p = this.maxX, m = this.maxY, h = a * t + s * n + l, g = o * t + c * n + u;
		d = h < d ? h : d, f = g < f ? g : f, p = h > p ? h : p, m = g > m ? g : m, h = a * r + s * n + l, g = o * r + c * n + u, d = h < d ? h : d, f = g < f ? g : f, p = h > p ? h : p, m = g > m ? g : m, h = a * t + s * i + l, g = o * t + c * i + u, d = h < d ? h : d, f = g < f ? g : f, p = h > p ? h : p, m = g > m ? g : m, h = a * r + s * i + l, g = o * r + c * i + u, d = h < d ? h : d, f = g < f ? g : f, p = h > p ? h : p, m = g > m ? g : m, this.minX = d, this.minY = f, this.maxX = p, this.maxY = m;
	}, e.prototype.addVertexData = function(e, t, n) {
		for (var r = this.minX, i = this.minY, a = this.maxX, o = this.maxY, s = t; s < n; s += 2) {
			var c = e[s], l = e[s + 1];
			r = c < r ? c : r, i = l < i ? l : i, a = c > a ? c : a, o = l > o ? l : o;
		}
		this.minX = r, this.minY = i, this.maxX = a, this.maxY = o;
	}, e.prototype.addVertices = function(e, t, n, r) {
		this.addVerticesMatrix(e.worldTransform, t, n, r);
	}, e.prototype.addVerticesMatrix = function(e, t, n, r, i, a) {
		i === void 0 && (i = 0), a === void 0 && (a = i);
		for (var o = e.a, s = e.b, c = e.c, l = e.d, u = e.tx, d = e.ty, f = this.minX, p = this.minY, m = this.maxX, h = this.maxY, g = n; g < r; g += 2) {
			var _ = t[g], v = t[g + 1], y = o * _ + c * v + u, b = l * v + s * _ + d;
			f = Math.min(f, y - i), m = Math.max(m, y + i), p = Math.min(p, b - a), h = Math.max(h, b + a);
		}
		this.minX = f, this.minY = p, this.maxX = m, this.maxY = h;
	}, e.prototype.addBounds = function(e) {
		var t = this.minX, n = this.minY, r = this.maxX, i = this.maxY;
		this.minX = e.minX < t ? e.minX : t, this.minY = e.minY < n ? e.minY : n, this.maxX = e.maxX > r ? e.maxX : r, this.maxY = e.maxY > i ? e.maxY : i;
	}, e.prototype.addBoundsMask = function(e, t) {
		var n = e.minX > t.minX ? e.minX : t.minX, r = e.minY > t.minY ? e.minY : t.minY, i = e.maxX < t.maxX ? e.maxX : t.maxX, a = e.maxY < t.maxY ? e.maxY : t.maxY;
		if (n <= i && r <= a) {
			var o = this.minX, s = this.minY, c = this.maxX, l = this.maxY;
			this.minX = n < o ? n : o, this.minY = r < s ? r : s, this.maxX = i > c ? i : c, this.maxY = a > l ? a : l;
		}
	}, e.prototype.addBoundsMatrix = function(e, t) {
		this.addFrameMatrix(t, e.minX, e.minY, e.maxX, e.maxY);
	}, e.prototype.addBoundsArea = function(e, t) {
		var n = e.minX > t.x ? e.minX : t.x, r = e.minY > t.y ? e.minY : t.y, i = e.maxX < t.x + t.width ? e.maxX : t.x + t.width, a = e.maxY < t.y + t.height ? e.maxY : t.y + t.height;
		if (n <= i && r <= a) {
			var o = this.minX, s = this.minY, c = this.maxX, l = this.maxY;
			this.minX = n < o ? n : o, this.minY = r < s ? r : s, this.maxX = i > c ? i : c, this.maxY = a > l ? a : l;
		}
	}, e.prototype.pad = function(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = e), this.isEmpty() || (this.minX -= e, this.maxX += e, this.minY -= t, this.maxY += t);
	}, e.prototype.addFramePad = function(e, t, n, r, i, a) {
		e -= i, t -= a, n += i, r += a, this.minX = this.minX < e ? this.minX : e, this.maxX = this.maxX > n ? this.maxX : n, this.minY = this.minY < t ? this.minY : t, this.maxY = this.maxY > r ? this.maxY : r;
	}, e;
}(), pi = function(e, t) {
	return pi = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, pi(e, t);
};
function mi(e, t) {
	function n() {
		this.constructor = e;
	}
	pi(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var G = function(e) {
	function t() {
		var t = e.call(this) || this;
		return t.tempDisplayObjectParent = null, t.transform = new di(), t.alpha = 1, t.visible = !0, t.renderable = !0, t.cullable = !1, t.cullArea = null, t.parent = null, t.worldAlpha = 1, t._lastSortedIndex = 0, t._zIndex = 0, t.filterArea = null, t.filters = null, t._enabledFilters = null, t._bounds = new fi(), t._localBounds = null, t._boundsID = 0, t._boundsRect = null, t._localBoundsRect = null, t._mask = null, t._maskRefCount = 0, t._destroyed = !1, t.isSprite = !1, t.isMask = !1, t;
	}
	return mi(t, e), t.mixin = function(e) {
		for (var n = Object.keys(e), r = 0; r < n.length; ++r) {
			var i = n[r];
			Object.defineProperty(t.prototype, i, Object.getOwnPropertyDescriptor(e, i));
		}
	}, Object.defineProperty(t.prototype, "destroyed", {
		get: function() {
			return this._destroyed;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._recursivePostUpdateTransform = function() {
		this.parent ? (this.parent._recursivePostUpdateTransform(), this.transform.updateTransform(this.parent.transform)) : this.transform.updateTransform(this._tempDisplayObjectParent.transform);
	}, t.prototype.updateTransform = function() {
		this._boundsID++, this.transform.updateTransform(this.parent.transform), this.worldAlpha = this.alpha * this.parent.worldAlpha;
	}, t.prototype.getBounds = function(e, t) {
		return e || (this.parent ? (this._recursivePostUpdateTransform(), this.updateTransform()) : (this.parent = this._tempDisplayObjectParent, this.updateTransform(), this.parent = null)), this._bounds.updateID !== this._boundsID && (this.calculateBounds(), this._bounds.updateID = this._boundsID), t ||= (this._boundsRect ||= new H(), this._boundsRect), this._bounds.getRectangle(t);
	}, t.prototype.getLocalBounds = function(e) {
		e ||= (this._localBoundsRect ||= new H(), this._localBoundsRect), this._localBounds ||= new fi();
		var t = this.transform, n = this.parent;
		this.parent = null, this.transform = this._tempDisplayObjectParent.transform;
		var r = this._bounds, i = this._boundsID;
		this._bounds = this._localBounds;
		var a = this.getBounds(!1, e);
		return this.parent = n, this.transform = t, this._bounds = r, this._bounds.updateID += this._boundsID - i, a;
	}, t.prototype.toGlobal = function(e, t, n) {
		return n === void 0 && (n = !1), n || (this._recursivePostUpdateTransform(), this.parent ? this.displayObjectUpdateTransform() : (this.parent = this._tempDisplayObjectParent, this.displayObjectUpdateTransform(), this.parent = null)), this.worldTransform.apply(e, t);
	}, t.prototype.toLocal = function(e, t, n, r) {
		return t && (e = t.toGlobal(e, n, r)), r || (this._recursivePostUpdateTransform(), this.parent ? this.displayObjectUpdateTransform() : (this.parent = this._tempDisplayObjectParent, this.displayObjectUpdateTransform(), this.parent = null)), this.worldTransform.applyInverse(e, n);
	}, t.prototype.setParent = function(e) {
		if (!e || !e.addChild) throw Error("setParent: Argument must be a Container");
		return e.addChild(this), e;
	}, t.prototype.setTransform = function(e, t, n, r, i, a, o, s, c) {
		return e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 1), r === void 0 && (r = 1), i === void 0 && (i = 0), a === void 0 && (a = 0), o === void 0 && (o = 0), s === void 0 && (s = 0), c === void 0 && (c = 0), this.position.x = e, this.position.y = t, this.scale.x = n || 1, this.scale.y = r || 1, this.rotation = i, this.skew.x = a, this.skew.y = o, this.pivot.x = s, this.pivot.y = c, this;
	}, t.prototype.destroy = function(e) {
		this.parent && this.parent.removeChild(this), this._destroyed = !0, this.transform = null, this.parent = null, this._bounds = null, this.mask = null, this.cullArea = null, this.filters = null, this.filterArea = null, this.hitArea = null, this.interactive = !1, this.interactiveChildren = !1, this.emit("destroyed"), this.removeAllListeners();
	}, Object.defineProperty(t.prototype, "_tempDisplayObjectParent", {
		get: function() {
			return this.tempDisplayObjectParent === null && (this.tempDisplayObjectParent = new hi()), this.tempDisplayObjectParent;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.enableTempParent = function() {
		var e = this.parent;
		return this.parent = this._tempDisplayObjectParent, e;
	}, t.prototype.disableTempParent = function(e) {
		this.parent = e;
	}, Object.defineProperty(t.prototype, "x", {
		get: function() {
			return this.position.x;
		},
		set: function(e) {
			this.transform.position.x = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "y", {
		get: function() {
			return this.position.y;
		},
		set: function(e) {
			this.transform.position.y = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "worldTransform", {
		get: function() {
			return this.transform.worldTransform;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "localTransform", {
		get: function() {
			return this.transform.localTransform;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "position", {
		get: function() {
			return this.transform.position;
		},
		set: function(e) {
			this.transform.position.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "scale", {
		get: function() {
			return this.transform.scale;
		},
		set: function(e) {
			this.transform.scale.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "pivot", {
		get: function() {
			return this.transform.pivot;
		},
		set: function(e) {
			this.transform.pivot.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "skew", {
		get: function() {
			return this.transform.skew;
		},
		set: function(e) {
			this.transform.skew.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "rotation", {
		get: function() {
			return this.transform.rotation;
		},
		set: function(e) {
			this.transform.rotation = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "angle", {
		get: function() {
			return this.transform.rotation * pr;
		},
		set: function(e) {
			this.transform.rotation = e * mr;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "zIndex", {
		get: function() {
			return this._zIndex;
		},
		set: function(e) {
			this._zIndex = e, this.parent && (this.parent.sortDirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "worldVisible", {
		get: function() {
			var e = this;
			do {
				if (!e.visible) return !1;
				e = e.parent;
			} while (e);
			return !0;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "mask", {
		get: function() {
			return this._mask;
		},
		set: function(e) {
			if (this._mask !== e) {
				if (this._mask) {
					var t = this._mask.isMaskData ? this._mask.maskObject : this._mask;
					t && (t._maskRefCount--, t._maskRefCount === 0 && (t.renderable = !0, t.isMask = !1));
				}
				if (this._mask = e, this._mask) {
					var t = this._mask.isMaskData ? this._mask.maskObject : this._mask;
					t && (t._maskRefCount === 0 && (t.renderable = !1, t.isMask = !0), t._maskRefCount++);
				}
			}
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(mt.default), hi = function(e) {
	mi(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.sortDirty = null, t;
	}
	return t;
}(G);
G.prototype.displayObjectUpdateTransform = G.prototype.updateTransform;
function gi(e, t) {
	return e.zIndex === t.zIndex ? e._lastSortedIndex - t._lastSortedIndex : e.zIndex - t.zIndex;
}
var _i = function(e) {
	function t() {
		var t = e.call(this) || this;
		return t.children = [], t.sortableChildren = B.SORTABLE_CHILDREN, t.sortDirty = !1, t;
	}
	return mi(t, e), t.prototype.onChildrenChange = function(e) {}, t.prototype.addChild = function() {
		for (var e = arguments, t = [], n = 0; n < arguments.length; n++) t[n] = e[n];
		if (t.length > 1) for (var r = 0; r < t.length; r++) this.addChild(t[r]);
		else {
			var i = t[0];
			i.parent && i.parent.removeChild(i), i.parent = this, this.sortDirty = !0, i.transform._parentID = -1, this.children.push(i), this._boundsID++, this.onChildrenChange(this.children.length - 1), this.emit("childAdded", i, this, this.children.length - 1), i.emit("added", this);
		}
		return t[0];
	}, t.prototype.addChildAt = function(e, t) {
		if (t < 0 || t > this.children.length) throw Error(e + "addChildAt: The index " + t + " supplied is out of bounds " + this.children.length);
		return e.parent && e.parent.removeChild(e), e.parent = this, this.sortDirty = !0, e.transform._parentID = -1, this.children.splice(t, 0, e), this._boundsID++, this.onChildrenChange(t), e.emit("added", this), this.emit("childAdded", e, this, t), e;
	}, t.prototype.swapChildren = function(e, t) {
		if (e !== t) {
			var n = this.getChildIndex(e), r = this.getChildIndex(t);
			this.children[n] = t, this.children[r] = e, this.onChildrenChange(n < r ? n : r);
		}
	}, t.prototype.getChildIndex = function(e) {
		var t = this.children.indexOf(e);
		if (t === -1) throw Error("The supplied DisplayObject must be a child of the caller");
		return t;
	}, t.prototype.setChildIndex = function(e, t) {
		if (t < 0 || t >= this.children.length) throw Error("The index " + t + " supplied is out of bounds " + this.children.length);
		var n = this.getChildIndex(e);
		gn(this.children, n, 1), this.children.splice(t, 0, e), this.onChildrenChange(t);
	}, t.prototype.getChildAt = function(e) {
		if (e < 0 || e >= this.children.length) throw Error("getChildAt: Index (" + e + ") does not exist.");
		return this.children[e];
	}, t.prototype.removeChild = function() {
		for (var e = arguments, t = [], n = 0; n < arguments.length; n++) t[n] = e[n];
		if (t.length > 1) for (var r = 0; r < t.length; r++) this.removeChild(t[r]);
		else {
			var i = t[0], a = this.children.indexOf(i);
			if (a === -1) return null;
			i.parent = null, i.transform._parentID = -1, gn(this.children, a, 1), this._boundsID++, this.onChildrenChange(a), i.emit("removed", this), this.emit("childRemoved", i, this, a);
		}
		return t[0];
	}, t.prototype.removeChildAt = function(e) {
		var t = this.getChildAt(e);
		return t.parent = null, t.transform._parentID = -1, gn(this.children, e, 1), this._boundsID++, this.onChildrenChange(e), t.emit("removed", this), this.emit("childRemoved", t, this, e), t;
	}, t.prototype.removeChildren = function(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.children.length);
		var n = e, r = t, i = r - n, a;
		if (i > 0 && i <= r) {
			a = this.children.splice(n, i);
			for (var o = 0; o < a.length; ++o) a[o].parent = null, a[o].transform && (a[o].transform._parentID = -1);
			this._boundsID++, this.onChildrenChange(e);
			for (var o = 0; o < a.length; ++o) a[o].emit("removed", this), this.emit("childRemoved", a[o], this, o);
			return a;
		}
		if (i === 0 && this.children.length === 0) return [];
		throw RangeError("removeChildren: numeric values are outside the acceptable range.");
	}, t.prototype.sortChildren = function() {
		for (var e = !1, t = 0, n = this.children.length; t < n; ++t) {
			var r = this.children[t];
			r._lastSortedIndex = t, !e && r.zIndex !== 0 && (e = !0);
		}
		e && this.children.length > 1 && this.children.sort(gi), this.sortDirty = !1;
	}, t.prototype.updateTransform = function() {
		this.sortableChildren && this.sortDirty && this.sortChildren(), this._boundsID++, this.transform.updateTransform(this.parent.transform), this.worldAlpha = this.alpha * this.parent.worldAlpha;
		for (var e = 0, t = this.children.length; e < t; ++e) {
			var n = this.children[e];
			n.visible && n.updateTransform();
		}
	}, t.prototype.calculateBounds = function() {
		this._bounds.clear(), this._calculateBounds();
		for (var e = 0; e < this.children.length; e++) {
			var t = this.children[e];
			if (t.visible && t.renderable) {
				if (t.calculateBounds(), t._mask) {
					var n = t._mask.isMaskData ? t._mask.maskObject : t._mask;
					n ? (n.calculateBounds(), this._bounds.addBoundsMask(t._bounds, n._bounds)) : this._bounds.addBounds(t._bounds);
				} else t.filterArea ? this._bounds.addBoundsArea(t._bounds, t.filterArea) : this._bounds.addBounds(t._bounds);
			}
		}
		this._bounds.updateID = this._boundsID;
	}, t.prototype.getLocalBounds = function(t, n) {
		n === void 0 && (n = !1);
		var r = e.prototype.getLocalBounds.call(this, t);
		if (!n) for (var i = 0, a = this.children.length; i < a; ++i) {
			var o = this.children[i];
			o.visible && o.updateTransform();
		}
		return r;
	}, t.prototype._calculateBounds = function() {}, t.prototype._renderWithCulling = function(e) {
		var n = e.renderTexture.sourceFrame;
		if (n.width > 0 && n.height > 0) {
			var r, i;
			if (this.cullArea ? (r = this.cullArea, i = this.worldTransform) : this._render !== t.prototype._render && (r = this.getBounds(!0)), r && n.intersects(r, i)) this._render(e);
			else if (this.cullArea) return;
			for (var a = 0, o = this.children.length; a < o; ++a) {
				var s = this.children[a], c = s.cullable;
				s.cullable = c || !this.cullArea, s.render(e), s.cullable = c;
			}
		}
	}, t.prototype.render = function(e) {
		if (!(!this.visible || this.worldAlpha <= 0 || !this.renderable)) {
			if (this._mask || this.filters && this.filters.length) this.renderAdvanced(e);
			else if (this.cullable) this._renderWithCulling(e);
			else {
				this._render(e);
				for (var t = 0, n = this.children.length; t < n; ++t) this.children[t].render(e);
			}
		}
	}, t.prototype.renderAdvanced = function(e) {
		var t = this.filters, n = this._mask;
		if (t) {
			this._enabledFilters ||= [], this._enabledFilters.length = 0;
			for (var r = 0; r < t.length; r++) t[r].enabled && this._enabledFilters.push(t[r]);
		}
		var i = t && this._enabledFilters && this._enabledFilters.length || n && (!n.isMaskData || n.enabled && (n.autoDetect || n.type !== L.NONE));
		if (i && e.batch.flush(), t && this._enabledFilters && this._enabledFilters.length && e.filter.push(this, this._enabledFilters), n && e.mask.push(this, this._mask), this.cullable) this._renderWithCulling(e);
		else {
			this._render(e);
			for (var r = 0, a = this.children.length; r < a; ++r) this.children[r].render(e);
		}
		i && e.batch.flush(), n && e.mask.pop(this), t && this._enabledFilters && this._enabledFilters.length && e.filter.pop();
	}, t.prototype._render = function(e) {}, t.prototype.destroy = function(t) {
		e.prototype.destroy.call(this), this.sortDirty = !1;
		var n = typeof t == "boolean" ? t : t && t.children, r = this.removeChildren(0, this.children.length);
		if (n) for (var i = 0; i < r.length; ++i) r[i].destroy(t);
	}, Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this.scale.x * this.getLocalBounds().width;
		},
		set: function(e) {
			var t = this.getLocalBounds().width;
			t === 0 ? this.scale.x = 1 : this.scale.x = e / t, this._width = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return this.scale.y * this.getLocalBounds().height;
		},
		set: function(e) {
			var t = this.getLocalBounds().height;
			t === 0 ? this.scale.y = 1 : this.scale.y = e / t, this._height = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(G);
_i.prototype.containerUpdateTransform = _i.prototype.updateTransform;
// node_modules/@pixi/extensions/dist/esm/extensions.mjs
var ea = function() {
	return (ea = Object.assign || function(e) {
		for (var t = arguments, n, r = 1, i = arguments.length; r < i; r++) for (var a in n = t[r]) Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a]);
		return e;
	}).apply(this, arguments);
}, K;
{
	let e = K ||= {};
	e.Application = "application", e.RendererPlugin = "renderer-webgl-plugin", e.CanvasRendererPlugin = "renderer-canvas-plugin", e.Loader = "loader", e.LoadParser = "load-parser", e.ResolveParser = "resolve-parser", e.CacheParser = "cache-parser", e.DetectionParser = "detection-parser";
}
var ta = function(e) {
	if (typeof e == "function" || typeof e == "object" && e.extension) {
		if (!e.extension) throw Error("Extension class must have an extension object");
		var t = typeof e.extension == "object" ? e.extension : { type: e.extension };
		e = ea(ea({}, t), { ref: e });
	}
	if (typeof e == "object") e = ea({}, e);
	else throw Error("Invalid extension type");
	return typeof e.type == "string" && (e.type = [e.type]), e;
}, na = {
	_addHandlers: null,
	_removeHandlers: null,
	_queue: {},
	remove: function() {
		for (var e = arguments, t = this, n = [], r = 0; r < arguments.length; r++) n[r] = e[r];
		return n.map(ta).forEach(function(e) {
			e.type.forEach(function(n) {
				var r;
				return (r = t._removeHandlers)[n]?.call(r, e);
			});
		}), this;
	},
	add: function() {
		for (var e = arguments, t = this, n = [], r = 0; r < arguments.length; r++) n[r] = e[r];
		return n.map(ta).forEach(function(e) {
			e.type.forEach(function(n) {
				var r = t._addHandlers, i = t._queue;
				r[n] ? r[n](e) : (i[n] = i[n] || [], i[n].push(e));
			});
		}), this;
	},
	handle: function(e, t, n) {
		var r = this._addHandlers = this._addHandlers || {}, i = this._removeHandlers = this._removeHandlers || {};
		if (r[e] || i[e]) throw Error("Extension type " + e + " already has a handler");
		r[e] = t, i[e] = n;
		var a = this._queue;
		return a[e] && (a[e].forEach(function(e) {
			return t(e);
		}), delete a[e]), this;
	},
	handleByMap: function(e, t) {
		return this.handle(e, function(e) {
			t[e.name] = e.ref;
		}, function(e) {
			delete t[e.name];
		});
	},
	handleByList: function(e, t) {
		return this.handle(e, function(n) {
			var r, i;
			t.includes(n.ref) || (t.push(n.ref), e === K.Loader && ((i = (r = n.ref).add) == null || i.call(r)));
		}, function(e) {
			var n = t.indexOf(e.ref);
			n !== -1 && t.splice(n, 1);
		});
	}
}, 
// node_modules/@pixi/runner/dist/esm/runner.mjs
ra = function() {
	function e(e) {
		this.items = [], this._name = e, this._aliasCount = 0;
	}
	return e.prototype.emit = function(e, t, n, r, i, a, o, s) {
		if (arguments.length > 8) throw Error("max arguments reached");
		var c = this, l = c.name, u = c.items;
		this._aliasCount++;
		for (var d = 0, f = u.length; d < f; d++) u[d][l](e, t, n, r, i, a, o, s);
		return u === this.items && this._aliasCount--, this;
	}, e.prototype.ensureNonAliasedItems = function() {
		this._aliasCount > 0 && this.items.length > 1 && (this._aliasCount = 0, this.items = this.items.slice(0));
	}, e.prototype.add = function(e) {
		return e[this._name] && (this.ensureNonAliasedItems(), this.remove(e), this.items.push(e)), this;
	}, e.prototype.remove = function(e) {
		var t = this.items.indexOf(e);
		return t !== -1 && (this.ensureNonAliasedItems(), this.items.splice(t, 1)), this;
	}, e.prototype.contains = function(e) {
		return this.items.indexOf(e) !== -1;
	}, e.prototype.removeAll = function() {
		return this.ensureNonAliasedItems(), this.items.length = 0, this;
	}, e.prototype.destroy = function() {
		this.removeAll(), this.items = null, this._name = null;
	}, Object.defineProperty(e.prototype, "empty", {
		get: function() {
			return this.items.length === 0;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "name", {
		get: function() {
			return this._name;
		},
		enumerable: !1,
		configurable: !0
	}), e;
}();
// node_modules/@pixi/ticker/dist/esm/ticker.mjs
Object.defineProperties(ra.prototype, {
	dispatch: { value: ra.prototype.emit },
	run: { value: ra.prototype.emit }
}), B.TARGET_FPMS = .06;
var ia;
{
	let e = ia ||= {};
	e[e.INTERACTION = 50] = "INTERACTION", e[e.HIGH = 25] = "HIGH", e[e.NORMAL = 0] = "NORMAL", e[e.LOW = -25] = "LOW", e[e.UTILITY = -50] = "UTILITY";
}
var aa = function() {
	function e(e, t, n, r) {
		t === void 0 && (t = null), n === void 0 && (n = 0), r === void 0 && (r = !1), this.next = null, this.previous = null, this._destroyed = !1, this.fn = e, this.context = t, this.priority = n, this.once = r;
	}
	return e.prototype.match = function(e, t) {
		return t === void 0 && (t = null), this.fn === e && this.context === t;
	}, e.prototype.emit = function(e) {
		this.fn && (this.context ? this.fn.call(this.context, e) : this.fn(e));
		var t = this.next;
		return this.once && this.destroy(!0), this._destroyed && (this.next = null), t;
	}, e.prototype.connect = function(e) {
		this.previous = e, e.next && (e.next.previous = this), this.next = e.next, e.next = this;
	}, e.prototype.destroy = function(e) {
		e === void 0 && (e = !1), this._destroyed = !0, this.fn = null, this.context = null, this.previous && (this.previous.next = this.next), this.next && (this.next.previous = this.previous);
		var t = this.next;
		return this.next = e ? null : t, this.previous = null, t;
	}, e;
}(), oa = function() {
	function e() {
		var e = this;
		this.autoStart = !1, this.deltaTime = 1, this.lastTime = -1, this.speed = 1, this.started = !1, this._requestId = null, this._maxElapsedMS = 100, this._minElapsedMS = 0, this._protected = !1, this._lastFrame = -1, this._head = new aa(null, null, 1e400), this.deltaMS = 1 / B.TARGET_FPMS, this.elapsedMS = 1 / B.TARGET_FPMS, this._tick = function(t) {
			e._requestId = null, e.started && (e.update(t), e.started && e._requestId === null && e._head.next && (e._requestId = requestAnimationFrame(e._tick)));
		};
	}
	return e.prototype._requestIfNeeded = function() {
		this._requestId === null && this._head.next && (this.lastTime = performance.now(), this._lastFrame = this.lastTime, this._requestId = requestAnimationFrame(this._tick));
	}, e.prototype._cancelIfNeeded = function() {
		this._requestId !== null && (cancelAnimationFrame(this._requestId), this._requestId = null);
	}, e.prototype._startIfPossible = function() {
		this.started ? this._requestIfNeeded() : this.autoStart && this.start();
	}, e.prototype.add = function(e, t, n) {
		return n === void 0 && (n = ia.NORMAL), this._addListener(new aa(e, t, n));
	}, e.prototype.addOnce = function(e, t, n) {
		return n === void 0 && (n = ia.NORMAL), this._addListener(new aa(e, t, n, !0));
	}, e.prototype._addListener = function(e) {
		var t = this._head.next, n = this._head;
		if (!t) e.connect(n);
		else {
			for (; t;) {
				if (e.priority > t.priority) {
					e.connect(n);
					break;
				}
				n = t, t = t.next;
			}
			e.previous || e.connect(n);
		}
		return this._startIfPossible(), this;
	}, e.prototype.remove = function(e, t) {
		for (var n = this._head.next; n;) n = n.match(e, t) ? n.destroy() : n.next;
		return this._head.next || this._cancelIfNeeded(), this;
	}, Object.defineProperty(e.prototype, "count", {
		get: function() {
			if (!this._head) return 0;
			for (var e = 0, t = this._head; t = t.next;) e++;
			return e;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.start = function() {
		this.started || (this.started = !0, this._requestIfNeeded());
	}, e.prototype.stop = function() {
		this.started && (this.started = !1, this._cancelIfNeeded());
	}, e.prototype.destroy = function() {
		if (!this._protected) {
			this.stop();
			for (var e = this._head.next; e;) e = e.destroy(!0);
			this._head.destroy(), this._head = null;
		}
	}, e.prototype.update = function(e) {
		e === void 0 && (e = performance.now());
		var t;
		if (e > this.lastTime) {
			if ((t = this.elapsedMS = e - this.lastTime) > this._maxElapsedMS && (t = this._maxElapsedMS), t *= this.speed, this._minElapsedMS) {
				var n = e - this._lastFrame | 0;
				if (n < this._minElapsedMS) return;
				this._lastFrame = e - n % this._minElapsedMS;
			}
			this.deltaMS = t, this.deltaTime = this.deltaMS * B.TARGET_FPMS;
			for (var r = this._head, i = r.next; i;) i = i.emit(this.deltaTime);
			r.next || this._cancelIfNeeded();
		} else this.deltaTime = this.deltaMS = this.elapsedMS = 0;
		this.lastTime = e;
	}, Object.defineProperty(e.prototype, "FPS", {
		get: function() {
			return 1e3 / this.elapsedMS;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "minFPS", {
		get: function() {
			return 1e3 / this._maxElapsedMS;
		},
		set: function(e) {
			var t = Math.min(this.maxFPS, e), n = Math.min(Math.max(0, t) / 1e3, B.TARGET_FPMS);
			this._maxElapsedMS = 1 / n;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "maxFPS", {
		get: function() {
			return this._minElapsedMS ? Math.round(1e3 / this._minElapsedMS) : 0;
		},
		set: function(e) {
			if (e === 0) this._minElapsedMS = 0;
			else {
				var t = Math.max(this.minFPS, e);
				this._minElapsedMS = 1 / (t / 1e3);
			}
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "shared", {
		get: function() {
			if (!e._shared) {
				var t = e._shared = new e();
				t.autoStart = !0, t._protected = !0;
			}
			return e._shared;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "system", {
		get: function() {
			if (!e._system) {
				var t = e._system = new e();
				t.autoStart = !0, t._protected = !0;
			}
			return e._system;
		},
		enumerable: !1,
		configurable: !0
	}), e;
}(), sa = function() {
	function e() {}
	return e.init = function(e) {
		var t = this;
		e = Object.assign({
			autoStart: !0,
			sharedTicker: !1
		}, e), Object.defineProperty(this, "ticker", {
			set: function(e) {
				this._ticker && this._ticker.remove(this.render, this), this._ticker = e, e && e.add(this.render, this, ia.LOW);
			},
			get: function() {
				return this._ticker;
			}
		}), this.stop = function() {
			t._ticker.stop();
		}, this.start = function() {
			t._ticker.start();
		}, this._ticker = null, this.ticker = e.sharedTicker ? oa.shared : new oa(), e.autoStart && this.start();
	}, e.destroy = function() {
		if (this._ticker) {
			var e = this._ticker;
			this.ticker = null, e.destroy();
		}
	}, e.extension = K.Application, e;
}();
B.PREFER_ENV = dt.any ? j.WEBGL : j.WEBGL2, B.STRICT_TEXTURE_CACHE = !1;
var ca = [];
function la(e, t) {
	if (!e) return null;
	var n = "";
	if (typeof e == "string") {
		var r = /\.(\w{3,4})(?:$|\?|#)/i.exec(e);
		r && (n = r[1].toLowerCase());
	}
	for (var i = ca.length - 1; i >= 0; --i) {
		var a = ca[i];
		if (a.test && a.test(e, n)) return new a(e, t);
	}
	throw Error("Unrecognized source type to auto-detect Resource");
}
var ua = function(e, t) {
	return ua = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, ua(e, t);
};
function q(e, t) {
	function n() {
		this.constructor = e;
	}
	ua(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var da = function() {
	return (da = Object.assign || function(e) {
		for (var t = arguments, n, r = 1, i = arguments.length; r < i; r++) for (var a in n = t[r]) Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a]);
		return e;
	}).apply(this, arguments);
}, fa = function() {
	function e(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), this._width = e, this._height = t, this.destroyed = !1, this.internal = !1, this.onResize = new ra("setRealSize"), this.onUpdate = new ra("update"), this.onError = new ra("onError");
	}
	return e.prototype.bind = function(e) {
		this.onResize.add(e), this.onUpdate.add(e), this.onError.add(e), (this._width || this._height) && this.onResize.emit(this._width, this._height);
	}, e.prototype.unbind = function(e) {
		this.onResize.remove(e), this.onUpdate.remove(e), this.onError.remove(e);
	}, e.prototype.resize = function(e, t) {
		(e !== this._width || t !== this._height) && (this._width = e, this._height = t, this.onResize.emit(e, t));
	}, Object.defineProperty(e.prototype, "valid", {
		get: function() {
			return !!this._width && !!this._height;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.update = function() {
		this.destroyed || this.onUpdate.emit();
	}, e.prototype.load = function() {
		return Promise.resolve(this);
	}, Object.defineProperty(e.prototype, "width", {
		get: function() {
			return this._width;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "height", {
		get: function() {
			return this._height;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.style = function(e, t, n) {
		return !1;
	}, e.prototype.dispose = function() {}, e.prototype.destroy = function() {
		this.destroyed || (this.destroyed = !0, this.dispose(), this.onError.removeAll(), this.onError = null, this.onResize.removeAll(), this.onResize = null, this.onUpdate.removeAll(), this.onUpdate = null);
	}, e.test = function(e, t) {
		return !1;
	}, e;
}(), pa = function(e) {
	function t(t, n) {
		var r = this, i = n || {}, a = i.width, o = i.height;
		if (!a || !o) throw Error("BufferResource width or height invalid");
		return r = e.call(this, a, o) || this, r.data = t, r;
	}
	return q(t, e), t.prototype.upload = function(e, t, n) {
		var r = e.gl;
		r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.alphaMode === ce.UNPACK);
		var i = t.realWidth, a = t.realHeight;
		return n.width === i && n.height === a ? r.texSubImage2D(t.target, 0, 0, 0, i, a, t.format, n.type, this.data) : (n.width = i, n.height = a, r.texImage2D(t.target, 0, n.internalFormat, i, a, 0, t.format, n.type, this.data)), !0;
	}, t.prototype.dispose = function() {
		this.data = null;
	}, t.test = function(e) {
		return e instanceof Float32Array || e instanceof Uint8Array || e instanceof Uint32Array;
	}, t;
}(fa), ma = {
	scaleMode: ae.NEAREST,
	format: P.RGBA,
	alphaMode: ce.NPM
}, J = function(e) {
	function t(t, n) {
		t === void 0 && (t = null), n === void 0 && (n = null);
		var r = e.call(this) || this;
		n ||= {};
		var i = n.alphaMode, a = n.mipmap, o = n.anisotropicLevel, s = n.scaleMode, c = n.width, l = n.height, u = n.wrapMode, d = n.format, f = n.type, p = n.target, m = n.resolution, h = n.resourceOptions;
		return t && !(t instanceof fa) && (t = la(t, h), t.internal = !0), r.resolution = m || B.RESOLUTION, r.width = Math.round((c || 0) * r.resolution) / r.resolution, r.height = Math.round((l || 0) * r.resolution) / r.resolution, r._mipmap = a === void 0 ? B.MIPMAP_TEXTURES : a, r.anisotropicLevel = o === void 0 ? B.ANISOTROPIC_LEVEL : o, r._wrapMode = u || B.WRAP_MODE, r._scaleMode = s === void 0 ? B.SCALE_MODE : s, r.format = d || P.RGBA, r.type = f || F.UNSIGNED_BYTE, r.target = p || re.TEXTURE_2D, r.alphaMode = i === void 0 ? ce.UNPACK : i, r.uid = tr(), r.touched = 0, r.isPowerOfTwo = !1, r._refreshPOT(), r._glTextures = {}, r.dirtyId = 0, r.dirtyStyleId = 0, r.cacheId = null, r.valid = c > 0 && l > 0, r.textureCacheIds = [], r.destroyed = !1, r.resource = null, r._batchEnabled = 0, r._batchLocation = 0, r.parentTextureArray = null, r.setResource(t), r;
	}
	return q(t, e), Object.defineProperty(t.prototype, "realWidth", {
		get: function() {
			return Math.round(this.width * this.resolution);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "realHeight", {
		get: function() {
			return Math.round(this.height * this.resolution);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "mipmap", {
		get: function() {
			return this._mipmap;
		},
		set: function(e) {
			this._mipmap !== e && (this._mipmap = e, this.dirtyStyleId++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "scaleMode", {
		get: function() {
			return this._scaleMode;
		},
		set: function(e) {
			this._scaleMode !== e && (this._scaleMode = e, this.dirtyStyleId++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "wrapMode", {
		get: function() {
			return this._wrapMode;
		},
		set: function(e) {
			this._wrapMode !== e && (this._wrapMode = e, this.dirtyStyleId++);
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.setStyle = function(e, t) {
		var n;
		return e !== void 0 && e !== this.scaleMode && (this.scaleMode = e, n = !0), t !== void 0 && t !== this.mipmap && (this.mipmap = t, n = !0), n && this.dirtyStyleId++, this;
	}, t.prototype.setSize = function(e, t, n) {
		return n ||= this.resolution, this.setRealSize(e * n, t * n, n);
	}, t.prototype.setRealSize = function(e, t, n) {
		return this.resolution = n || this.resolution, this.width = Math.round(e) / this.resolution, this.height = Math.round(t) / this.resolution, this._refreshPOT(), this.update(), this;
	}, t.prototype._refreshPOT = function() {
		this.isPowerOfTwo = mn(this.realWidth) && mn(this.realHeight);
	}, t.prototype.setResolution = function(e) {
		var t = this.resolution;
		return t === e || (this.resolution = e, this.valid && (this.width = Math.round(this.width * t) / e, this.height = Math.round(this.height * t) / e, this.emit("update", this)), this._refreshPOT()), this;
	}, t.prototype.setResource = function(e) {
		if (this.resource === e) return this;
		if (this.resource) throw Error("Resource can be set only once");
		return e.bind(this), this.resource = e, this;
	}, t.prototype.update = function() {
		this.valid ? (this.dirtyId++, this.dirtyStyleId++, this.emit("update", this)) : this.width > 0 && this.height > 0 && (this.valid = !0, this.emit("loaded", this), this.emit("update", this));
	}, t.prototype.onError = function(e) {
		this.emit("error", this, e);
	}, t.prototype.destroy = function() {
		this.resource &&= (this.resource.unbind(this), this.resource.internal && this.resource.destroy(), null), this.cacheId &&= (delete or[this.cacheId], delete ar[this.cacheId], null), this.dispose(), t.removeFromCache(this), this.textureCacheIds = null, this.destroyed = !0;
	}, t.prototype.dispose = function() {
		this.emit("dispose", this);
	}, t.prototype.castToBaseTexture = function() {
		return this;
	}, t.from = function(e, n, r) {
		r === void 0 && (r = B.STRICT_TEXTURE_CACHE);
		var i = typeof e == "string", a = null;
		i ? a = e : (e._pixiId ||= (n && n.pixiIdPrefix || "pixiid") + "_" + tr(), a = e._pixiId);
		var o = or[a];
		if (i && r && !o) throw Error("The cacheId \"" + a + "\" does not exist in BaseTextureCache.");
		return o || (o = new t(e, n), o.cacheId = a, t.addToCache(o, a)), o;
	}, t.fromBuffer = function(e, n, r, i) {
		e ||= new Float32Array(n * r * 4);
		var a = new pa(e, {
			width: n,
			height: r
		}), o = e instanceof Float32Array ? F.FLOAT : F.UNSIGNED_BYTE;
		return new t(a, Object.assign({}, ma, i || {
			width: n,
			height: r,
			type: o
		}));
	}, t.addToCache = function(e, t) {
		t && (e.textureCacheIds.indexOf(t) === -1 && e.textureCacheIds.push(t), or[t] && console.warn("BaseTexture added to the cache with an id [" + t + "] that already had an entry"), or[t] = e);
	}, t.removeFromCache = function(e) {
		if (typeof e == "string") {
			var t = or[e];
			if (t) {
				var n = t.textureCacheIds.indexOf(e);
				return n > -1 && t.textureCacheIds.splice(n, 1), delete or[e], t;
			}
		} else if (e && e.textureCacheIds) {
			for (var r = 0; r < e.textureCacheIds.length; ++r) delete or[e.textureCacheIds[r]];
			return e.textureCacheIds.length = 0, e;
		}
		return null;
	}, t._globalBatch = 0, t;
}(mt.default), ha = function(e) {
	function t(t, n) {
		var r = this, i = n || {}, a = i.width, o = i.height;
		r = e.call(this, a, o) || this, r.items = [], r.itemDirtyIds = [];
		for (var s = 0; s < t; s++) {
			var c = new J();
			r.items.push(c), r.itemDirtyIds.push(-2);
		}
		return r.length = t, r._load = null, r.baseTexture = null, r;
	}
	return q(t, e), t.prototype.initFromArray = function(e, t) {
		for (var n = 0; n < this.length; n++) e[n] && (e[n].castToBaseTexture ? this.addBaseTextureAt(e[n].castToBaseTexture(), n) : e[n] instanceof fa ? this.addResourceAt(e[n], n) : this.addResourceAt(la(e[n], t), n));
	}, t.prototype.dispose = function() {
		for (var e = 0, t = this.length; e < t; e++) this.items[e].destroy();
		this.items = null, this.itemDirtyIds = null, this._load = null;
	}, t.prototype.addResourceAt = function(e, t) {
		if (!this.items[t]) throw Error("Index " + t + " is out of bounds");
		return e.valid && !this.valid && this.resize(e.width, e.height), this.items[t].setResource(e), this;
	}, t.prototype.bind = function(t) {
		if (this.baseTexture !== null) throw Error("Only one base texture per TextureArray is allowed");
		e.prototype.bind.call(this, t);
		for (var n = 0; n < this.length; n++) this.items[n].parentTextureArray = t, this.items[n].on("update", t.update, t);
	}, t.prototype.unbind = function(t) {
		e.prototype.unbind.call(this, t);
		for (var n = 0; n < this.length; n++) this.items[n].parentTextureArray = null, this.items[n].off("update", t.update, t);
	}, t.prototype.load = function() {
		var e = this;
		if (this._load) return this._load;
		var t = this.items.map(function(e) {
			return e.resource;
		}).filter(function(e) {
			return e;
		}).map(function(e) {
			return e.load();
		});
		return this._load = Promise.all(t).then(function() {
			var t = e.items[0], n = t.realWidth, r = t.realHeight;
			return e.resize(n, r), Promise.resolve(e);
		}), this._load;
	}, t;
}(fa), ga = function(e) {
	function t(t, n) {
		var r = this, i = n || {}, a = i.width, o = i.height, s, c;
		return Array.isArray(t) ? (s = t, c = t.length) : c = t, r = e.call(this, c, {
			width: a,
			height: o
		}) || this, s && r.initFromArray(s, n), r;
	}
	return q(t, e), t.prototype.addBaseTextureAt = function(e, t) {
		if (e.resource) this.addResourceAt(e.resource, t);
		else throw Error("ArrayResource does not support RenderTexture");
		return this;
	}, t.prototype.bind = function(t) {
		e.prototype.bind.call(this, t), t.target = re.TEXTURE_2D_ARRAY;
	}, t.prototype.upload = function(e, t, n) {
		var r = this, i = r.length, a = r.itemDirtyIds, o = r.items, s = e.gl;
		n.dirtyId < 0 && s.texImage3D(s.TEXTURE_2D_ARRAY, 0, n.internalFormat, this._width, this._height, i, 0, t.format, n.type, null);
		for (var c = 0; c < i; c++) {
			var l = o[c];
			a[c] < l.dirtyId && (a[c] = l.dirtyId, l.valid && s.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, c, l.resource.width, l.resource.height, 1, t.format, n.type, l.resource.source));
		}
		return !0;
	}, t;
}(ha), _a = function(e) {
	function t(t) {
		var n = this, r = t.naturalWidth || t.videoWidth || t.width, i = t.naturalHeight || t.videoHeight || t.height;
		return n = e.call(this, r, i) || this, n.source = t, n.noSubImage = !1, n;
	}
	return q(t, e), t.crossOrigin = function(e, t, n) {
		n === void 0 && t.indexOf("data:") !== 0 ? e.crossOrigin = ur(t) : n !== !1 && (e.crossOrigin = typeof n == "string" ? n : "anonymous");
	}, t.prototype.upload = function(e, t, n, r) {
		var i = e.gl, a = t.realWidth, o = t.realHeight;
		if ((r ||= this.source) instanceof HTMLImageElement) {
			if (!r.complete || r.naturalWidth === 0) return !1;
		} else if (r instanceof HTMLVideoElement && r.readyState <= 1) return !1;
		return i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.alphaMode === ce.UNPACK), !this.noSubImage && t.target === i.TEXTURE_2D && n.width === a && n.height === o ? i.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, t.format, n.type, r) : (n.width = a, n.height = o, i.texImage2D(t.target, 0, n.internalFormat, t.format, n.type, r)), !0;
	}, t.prototype.update = function() {
		if (!this.destroyed) {
			var t = this.source, n = t.naturalWidth || t.videoWidth || t.width, r = t.naturalHeight || t.videoHeight || t.height;
			this.resize(n, r), e.prototype.update.call(this);
		}
	}, t.prototype.dispose = function() {
		this.source = null;
	}, t;
}(fa), eo = function(e) {
	function t(t) {
		return e.call(this, t) || this;
	}
	return q(t, e), t.test = function(e) {
		var t = globalThis.OffscreenCanvas;
		return t && e instanceof t ? !0 : globalThis.HTMLCanvasElement && e instanceof HTMLCanvasElement;
	}, t;
}(_a), to = function(e) {
	function t(n, r) {
		var i = this, a = r || {}, o = a.width, s = a.height, c = a.autoLoad, l = a.linkBaseTexture;
		if (n && n.length !== t.SIDES) throw Error("Invalid length. Got " + n.length + ", expected 6");
		i = e.call(this, 6, {
			width: o,
			height: s
		}) || this;
		for (var u = 0; u < t.SIDES; u++) i.items[u].target = re.TEXTURE_CUBE_MAP_POSITIVE_X + u;
		return i.linkBaseTexture = l !== !1, n && i.initFromArray(n, r), c !== !1 && i.load(), i;
	}
	return q(t, e), t.prototype.bind = function(t) {
		e.prototype.bind.call(this, t), t.target = re.TEXTURE_CUBE_MAP;
	}, t.prototype.addBaseTextureAt = function(e, t, n) {
		if (!this.items[t]) throw Error("Index " + t + " is out of bounds");
		if (!this.linkBaseTexture || e.parentTextureArray || Object.keys(e._glTextures).length > 0) {
			if (e.resource) this.addResourceAt(e.resource, t);
			else throw Error("CubeResource does not support copying of renderTexture.");
		} else e.target = re.TEXTURE_CUBE_MAP_POSITIVE_X + t, e.parentTextureArray = this.baseTexture, this.items[t] = e;
		return e.valid && !this.valid && this.resize(e.realWidth, e.realHeight), this.items[t] = e, this;
	}, t.prototype.upload = function(e, n, r) {
		for (var i = this.itemDirtyIds, a = 0; a < t.SIDES; a++) {
			var o = this.items[a];
			(i[a] < o.dirtyId || r.dirtyId < n.dirtyId) && (o.valid && o.resource ? (o.resource.upload(e, o, r), i[a] = o.dirtyId) : i[a] < -1 && (e.gl.texImage2D(o.target, 0, r.internalFormat, n.realWidth, n.realHeight, 0, n.format, r.type, null), i[a] = -1));
		}
		return !0;
	}, t.test = function(e) {
		return Array.isArray(e) && e.length === t.SIDES;
	}, t.SIDES = 6, t;
}(ha), no = function(e) {
	function t(t, n) {
		var r = this;
		if (n ||= {}, !(t instanceof HTMLImageElement)) {
			var i = new Image();
			_a.crossOrigin(i, t, n.crossorigin), i.src = t, t = i;
		}
		return r = e.call(this, t) || this, !t.complete && r._width && r._height && (r._width = 0, r._height = 0), r.url = t.src, r._process = null, r.preserveBitmap = !1, r.createBitmap = (n.createBitmap === void 0 ? B.CREATE_IMAGE_BITMAP : n.createBitmap) && !!globalThis.createImageBitmap, r.alphaMode = typeof n.alphaMode == "number" ? n.alphaMode : null, r.bitmap = null, r._load = null, n.autoLoad !== !1 && r.load(), r;
	}
	return q(t, e), t.prototype.load = function(e) {
		var t = this;
		return this._load ||= (e !== void 0 && (this.createBitmap = e), new Promise(function(e, n) {
			var r = t.source;
			t.url = r.src;
			var i = function() {
				t.destroyed || (r.onload = null, r.onerror = null, t.resize(r.width, r.height), t._load = null, t.createBitmap ? e(t.process()) : e(t));
			};
			r.complete && r.src ? i() : (r.onload = i, r.onerror = function(e) {
				n(e), t.onError.emit(e);
			});
		})), this._load;
	}, t.prototype.process = function() {
		var e = this, t = this.source;
		if (this._process !== null) return this._process;
		if (this.bitmap !== null || !globalThis.createImageBitmap) return Promise.resolve(this);
		var n = globalThis.createImageBitmap, r = !t.crossOrigin || t.crossOrigin === "anonymous";
		return this._process = fetch(t.src, { mode: r ? "cors" : "no-cors" }).then(function(e) {
			return e.blob();
		}).then(function(r) {
			return n(r, 0, 0, t.width, t.height, { premultiplyAlpha: e.alphaMode === null || e.alphaMode === ce.UNPACK ? "premultiply" : "none" });
		}).then(function(t) {
			return e.destroyed ? Promise.reject() : (e.bitmap = t, e.update(), e._process = null, Promise.resolve(e));
		}), this._process;
	}, t.prototype.upload = function(t, n, r) {
		if (typeof this.alphaMode == "number" && (n.alphaMode = this.alphaMode), !this.createBitmap) return e.prototype.upload.call(this, t, n, r);
		if (!this.bitmap && (this.process(), !this.bitmap)) return !1;
		if (e.prototype.upload.call(this, t, n, r, this.bitmap), !this.preserveBitmap) {
			var i = !0, a = n._glTextures;
			for (var o in a) {
				var s = a[o];
				if (s !== r && s.dirtyId !== n.dirtyId) {
					i = !1;
					break;
				}
			}
			i && (this.bitmap.close && this.bitmap.close(), this.bitmap = null);
		}
		return !0;
	}, t.prototype.dispose = function() {
		this.source.onload = null, this.source.onerror = null, e.prototype.dispose.call(this), this.bitmap &&= (this.bitmap.close(), null), this._process = null, this._load = null;
	}, t.test = function(e) {
		return typeof e == "string" || e instanceof HTMLImageElement;
	}, t;
}(_a), ro = function(e) {
	function t(t, n) {
		var r = this;
		return n ||= {}, r = e.call(this, B.ADAPTER.createCanvas()) || this, r._width = 0, r._height = 0, r.svg = t, r.scale = n.scale || 1, r._overrideWidth = n.width, r._overrideHeight = n.height, r._resolve = null, r._crossorigin = n.crossorigin, r._load = null, n.autoLoad !== !1 && r.load(), r;
	}
	return q(t, e), t.prototype.load = function() {
		var e = this;
		return this._load ||= new Promise(function(n) {
			if (e._resolve = function() {
				e.resize(e.source.width, e.source.height), n(e);
			}, t.SVG_XML.test(e.svg.trim())) {
				if (!btoa) throw Error("Your browser doesn't support base64 conversions.");
				e.svg = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(e.svg)));
			}
			e._loadSvg();
		}), this._load;
	}, t.prototype._loadSvg = function() {
		var e = this, t = new Image();
		_a.crossOrigin(t, this.svg, this._crossorigin), t.src = this.svg, t.onerror = function(n) {
			e._resolve && (t.onerror = null, e.onError.emit(n));
		}, t.onload = function() {
			if (e._resolve) {
				var n = t.width, r = t.height;
				if (!n || !r) throw Error("The SVG image must have width and height defined (in pixels), canvas API needs them.");
				var i = n * e.scale, a = r * e.scale;
				(e._overrideWidth || e._overrideHeight) && (i = e._overrideWidth || e._overrideHeight / r * n, a = e._overrideHeight || e._overrideWidth / n * r), i = Math.round(i), a = Math.round(a);
				var o = e.source;
				o.width = i, o.height = a, o._pixiId = "canvas_" + tr(), o.getContext("2d").drawImage(t, 0, 0, n, r, 0, 0, i, a), e._resolve(), e._resolve = null;
			}
		};
	}, t.getSize = function(e) {
		var n = t.SVG_SIZE.exec(e), r = {};
		return n && (r[n[1]] = Math.round(parseFloat(n[3])), r[n[5]] = Math.round(parseFloat(n[7]))), r;
	}, t.prototype.dispose = function() {
		e.prototype.dispose.call(this), this._resolve = null, this._crossorigin = null;
	}, t.test = function(e, n) {
		return n === "svg" || typeof e == "string" && e.startsWith("data:image/svg+xml") || typeof e == "string" && t.SVG_XML.test(e);
	}, t.SVG_XML = /^(<\?xml[^?]+\?>)?\s*(<!--[^(-->)]*-->)?\s*\<svg/m, t.SVG_SIZE = /<svg[^>]*(?:\s(width|height)=('|")(\d*(?:\.\d+)?)(?:px)?('|"))[^>]*(?:\s(width|height)=('|")(\d*(?:\.\d+)?)(?:px)?('|"))[^>]*>/i, t;
}(_a), io = function(e) {
	function t(n, r) {
		var i = this;
		if (r ||= {}, !(n instanceof HTMLVideoElement)) {
			var a = document.createElement("video");
			a.setAttribute("preload", "auto"), a.setAttribute("webkit-playsinline", ""), a.setAttribute("playsinline", ""), typeof n == "string" && (n = [n]);
			var o = n[0].src || n[0];
			_a.crossOrigin(a, o, r.crossorigin);
			for (var s = 0; s < n.length; ++s) {
				var c = document.createElement("source"), l = n[s], u = l.src, d = l.mime;
				u ||= n[s];
				var f = u.split("?").shift().toLowerCase(), p = f.slice(f.lastIndexOf(".") + 1);
				d = d || t.MIME_TYPES[p] || "video/" + p, c.src = u, c.type = d, a.appendChild(c);
			}
			n = a;
		}
		return i = e.call(this, n) || this, i.noSubImage = !0, i._autoUpdate = !0, i._isConnectedToTicker = !1, i._updateFPS = r.updateFPS || 0, i._msToNextUpdate = 0, i.autoPlay = r.autoPlay !== !1, i._load = null, i._resolve = null, i._onCanPlay = i._onCanPlay.bind(i), i._onError = i._onError.bind(i), r.autoLoad !== !1 && i.load(), i;
	}
	return q(t, e), t.prototype.update = function(t) {
		if (!this.destroyed) {
			var n = oa.shared.elapsedMS * this.source.playbackRate;
			this._msToNextUpdate = Math.floor(this._msToNextUpdate - n), (!this._updateFPS || this._msToNextUpdate <= 0) && (e.prototype.update.call(this), this._msToNextUpdate = this._updateFPS ? Math.floor(1e3 / this._updateFPS) : 0);
		}
	}, t.prototype.load = function() {
		var e = this;
		if (this._load) return this._load;
		var t = this.source;
		return (t.readyState === t.HAVE_ENOUGH_DATA || t.readyState === t.HAVE_FUTURE_DATA) && t.width && t.height && (t.complete = !0), t.addEventListener("play", this._onPlayStart.bind(this)), t.addEventListener("pause", this._onPlayStop.bind(this)), this._isSourceReady() ? this._onCanPlay() : (t.addEventListener("canplay", this._onCanPlay), t.addEventListener("canplaythrough", this._onCanPlay), t.addEventListener("error", this._onError, !0)), this._load = new Promise(function(n) {
			e.valid ? n(e) : (e._resolve = n, t.load());
		}), this._load;
	}, t.prototype._onError = function(e) {
		this.source.removeEventListener("error", this._onError, !0), this.onError.emit(e);
	}, t.prototype._isSourcePlaying = function() {
		var e = this.source;
		return !e.paused && !e.ended && this._isSourceReady();
	}, t.prototype._isSourceReady = function() {
		return this.source.readyState > 2;
	}, t.prototype._onPlayStart = function() {
		this.valid || this._onCanPlay(), this.autoUpdate && !this._isConnectedToTicker && (oa.shared.add(this.update, this), this._isConnectedToTicker = !0);
	}, t.prototype._onPlayStop = function() {
		this._isConnectedToTicker &&= (oa.shared.remove(this.update, this), !1);
	}, t.prototype._onCanPlay = function() {
		var e = this.source;
		e.removeEventListener("canplay", this._onCanPlay), e.removeEventListener("canplaythrough", this._onCanPlay);
		var t = this.valid;
		this.resize(e.videoWidth, e.videoHeight), !t && this._resolve && (this._resolve(this), this._resolve = null), this._isSourcePlaying() ? this._onPlayStart() : this.autoPlay && e.play();
	}, t.prototype.dispose = function() {
		this._isConnectedToTicker &&= (oa.shared.remove(this.update, this), !1);
		var t = this.source;
		t && (t.removeEventListener("error", this._onError, !0), t.pause(), t.src = "", t.load()), e.prototype.dispose.call(this);
	}, Object.defineProperty(t.prototype, "autoUpdate", {
		get: function() {
			return this._autoUpdate;
		},
		set: function(e) {
			e !== this._autoUpdate && (this._autoUpdate = e, !this._autoUpdate && this._isConnectedToTicker ? (oa.shared.remove(this.update, this), this._isConnectedToTicker = !1) : this._autoUpdate && !this._isConnectedToTicker && this._isSourcePlaying() && (oa.shared.add(this.update, this), this._isConnectedToTicker = !0));
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "updateFPS", {
		get: function() {
			return this._updateFPS;
		},
		set: function(e) {
			e !== this._updateFPS && (this._updateFPS = e);
		},
		enumerable: !1,
		configurable: !0
	}), t.test = function(e, n) {
		return globalThis.HTMLVideoElement && e instanceof HTMLVideoElement || t.TYPES.indexOf(n) > -1;
	}, t.TYPES = [
		"mp4",
		"m4v",
		"webm",
		"ogg",
		"ogv",
		"h264",
		"avi",
		"mov"
	], t.MIME_TYPES = {
		ogv: "video/ogg",
		mov: "video/quicktime",
		m4v: "video/mp4"
	}, t;
}(_a), ao = function(e) {
	function t(t) {
		return e.call(this, t) || this;
	}
	return q(t, e), t.test = function(e) {
		return !!globalThis.createImageBitmap && typeof ImageBitmap < "u" && e instanceof ImageBitmap;
	}, t;
}(_a);
ca.push(no, ao, eo, io, ro, pa, to, ga);
var oo = {
	__proto__: null,
	Resource: fa,
	BaseImageResource: _a,
	INSTALLED: ca,
	autoDetectResource: la,
	AbstractMultiResource: ha,
	ArrayResource: ga,
	BufferResource: pa,
	CanvasResource: eo,
	CubeResource: to,
	ImageResource: no,
	SVGResource: ro,
	VideoResource: io,
	ImageBitmapResource: ao
}, so = function(e) {
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return q(t, e), t.prototype.upload = function(e, t, n) {
		var r = e.gl;
		r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.alphaMode === ce.UNPACK);
		var i = t.realWidth, a = t.realHeight;
		return n.width === i && n.height === a ? r.texSubImage2D(t.target, 0, 0, 0, i, a, t.format, n.type, this.data) : (n.width = i, n.height = a, r.texImage2D(t.target, 0, n.internalFormat, i, a, 0, t.format, n.type, this.data)), !0;
	}, t;
}(pa), co = function() {
	function e(e, t) {
		this.width = Math.round(e || 100), this.height = Math.round(t || 100), this.stencil = !1, this.depth = !1, this.dirtyId = 0, this.dirtyFormat = 0, this.dirtySize = 0, this.depthTexture = null, this.colorTextures = [], this.glFramebuffers = {}, this.disposeRunner = new ra("disposeFramebuffer"), this.multisample = R.NONE;
	}
	return Object.defineProperty(e.prototype, "colorTexture", {
		get: function() {
			return this.colorTextures[0];
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.addColorTexture = function(e, t) {
		return e === void 0 && (e = 0), this.colorTextures[e] = t || new J(null, {
			scaleMode: ae.NEAREST,
			resolution: 1,
			mipmap: se.OFF,
			width: this.width,
			height: this.height
		}), this.dirtyId++, this.dirtyFormat++, this;
	}, e.prototype.addDepthTexture = function(e) {
		return this.depthTexture = e || new J(new so(null, {
			width: this.width,
			height: this.height
		}), {
			scaleMode: ae.NEAREST,
			resolution: 1,
			width: this.width,
			height: this.height,
			mipmap: se.OFF,
			format: P.DEPTH_COMPONENT,
			type: F.UNSIGNED_SHORT
		}), this.dirtyId++, this.dirtyFormat++, this;
	}, e.prototype.enableDepth = function() {
		return this.depth = !0, this.dirtyId++, this.dirtyFormat++, this;
	}, e.prototype.enableStencil = function() {
		return this.stencil = !0, this.dirtyId++, this.dirtyFormat++, this;
	}, e.prototype.resize = function(e, t) {
		if (e = Math.round(e), t = Math.round(t), e !== this.width || t !== this.height) {
			this.width = e, this.height = t, this.dirtyId++, this.dirtySize++;
			for (var n = 0; n < this.colorTextures.length; n++) {
				var r = this.colorTextures[n], i = r.resolution;
				r.setSize(e / i, t / i);
			}
			if (this.depthTexture) {
				var i = this.depthTexture.resolution;
				this.depthTexture.setSize(e / i, t / i);
			}
		}
	}, e.prototype.dispose = function() {
		this.disposeRunner.emit(this, !1);
	}, e.prototype.destroyDepthTexture = function() {
		this.depthTexture && (this.depthTexture.destroy(), this.depthTexture = null, ++this.dirtyId, ++this.dirtyFormat);
	}, e;
}(), lo = function(e) {
	function t(t) {
		t === void 0 && (t = {});
		var n = this;
		return typeof t == "number" && (t = {
			width: arguments[0],
			height: arguments[1],
			scaleMode: arguments[2],
			resolution: arguments[3]
		}), t.width = t.width || 100, t.height = t.height || 100, t.multisample = t.multisample === void 0 ? R.NONE : t.multisample, n = e.call(this, null, t) || this, n.mipmap = se.OFF, n.valid = !0, n.clearColor = [
			0,
			0,
			0,
			0
		], n.framebuffer = new co(n.realWidth, n.realHeight).addColorTexture(0, n), n.framebuffer.multisample = t.multisample, n.maskStack = [], n.filterStack = [{}], n;
	}
	return q(t, e), t.prototype.resize = function(e, t) {
		this.framebuffer.resize(e * this.resolution, t * this.resolution), this.setRealSize(this.framebuffer.width, this.framebuffer.height);
	}, t.prototype.dispose = function() {
		this.framebuffer.dispose(), e.prototype.dispose.call(this);
	}, t.prototype.destroy = function() {
		e.prototype.destroy.call(this), this.framebuffer.destroyDepthTexture(), this.framebuffer = null;
	}, t;
}(J), uo = function() {
	function e() {
		this.x0 = 0, this.y0 = 0, this.x1 = 1, this.y1 = 0, this.x2 = 1, this.y2 = 1, this.x3 = 0, this.y3 = 1, this.uvsFloat32 = /* @__PURE__ */ new Float32Array(8);
	}
	return e.prototype.set = function(e, t, n) {
		var r = t.width, i = t.height;
		if (n) {
			var a = e.width / 2 / r, o = e.height / 2 / i, s = e.x / r + a, c = e.y / i + o;
			n = W.add(n, W.NW), this.x0 = s + a * W.uX(n), this.y0 = c + o * W.uY(n), n = W.add(n, 2), this.x1 = s + a * W.uX(n), this.y1 = c + o * W.uY(n), n = W.add(n, 2), this.x2 = s + a * W.uX(n), this.y2 = c + o * W.uY(n), n = W.add(n, 2), this.x3 = s + a * W.uX(n), this.y3 = c + o * W.uY(n);
		} else this.x0 = e.x / r, this.y0 = e.y / i, this.x1 = (e.x + e.width) / r, this.y1 = e.y / i, this.x2 = (e.x + e.width) / r, this.y2 = (e.y + e.height) / i, this.x3 = e.x / r, this.y3 = (e.y + e.height) / i;
		this.uvsFloat32[0] = this.x0, this.uvsFloat32[1] = this.y0, this.uvsFloat32[2] = this.x1, this.uvsFloat32[3] = this.y1, this.uvsFloat32[4] = this.x2, this.uvsFloat32[5] = this.y2, this.uvsFloat32[6] = this.x3, this.uvsFloat32[7] = this.y3;
	}, e.prototype.toString = function() {
		return "[@pixi/core:TextureUvs x0=" + this.x0 + " y0=" + this.y0 + " x1=" + this.x1 + " y1=" + this.y1 + " x2=" + this.x2 + " y2=" + this.y2 + " x3=" + this.x3 + " y3=" + this.y3 + "]";
	}, e;
}(), fo = new uo();
function po(e) {
	e.destroy = function() {}, e.on = function() {}, e.once = function() {}, e.emit = function() {};
}
var Y = function(e) {
	function t(n, r, i, a, o, s) {
		var c = e.call(this) || this;
		if (c.noFrame = !1, r ||= (c.noFrame = !0, new H(0, 0, 1, 1)), n instanceof t && (n = n.baseTexture), c.baseTexture = n, c._frame = r, c.trim = a, c.valid = !1, c._uvs = fo, c.uvMatrix = null, c.orig = i || r, c._rotate = Number(o || 0), o === !0) c._rotate = 2;
		else if (c._rotate % 2 != 0) throw Error("attempt to use diamond-shaped UVs. If you are sure, set rotation manually");
		return c.defaultAnchor = s ? new V(s.x, s.y) : new V(0, 0), c._updateID = 0, c.textureCacheIds = [], n.valid ? c.noFrame ? n.valid && c.onBaseTextureUpdated(n) : c.frame = r : n.once("loaded", c.onBaseTextureUpdated, c), c.noFrame && n.on("update", c.onBaseTextureUpdated, c), c;
	}
	return q(t, e), t.prototype.update = function() {
		this.baseTexture.resource && this.baseTexture.resource.update();
	}, t.prototype.onBaseTextureUpdated = function(e) {
		if (this.noFrame) {
			if (!this.baseTexture.valid) return;
			this._frame.width = e.width, this._frame.height = e.height, this.valid = !0, this.updateUvs();
		} else this.frame = this._frame;
		this.emit("update", this);
	}, t.prototype.destroy = function(e) {
		if (this.baseTexture) {
			if (e) {
				var n = this.baseTexture.resource;
				n && n.url && ar[n.url] && t.removeFromCache(n.url), this.baseTexture.destroy();
			}
			this.baseTexture.off("loaded", this.onBaseTextureUpdated, this), this.baseTexture.off("update", this.onBaseTextureUpdated, this), this.baseTexture = null;
		}
		this._frame = null, this._uvs = null, this.trim = null, this.orig = null, this.valid = !1, t.removeFromCache(this), this.textureCacheIds = null;
	}, t.prototype.clone = function() {
		var e = this._frame.clone(), n = this._frame === this.orig ? e : this.orig.clone(), r = new t(this.baseTexture, !this.noFrame && e, n, this.trim && this.trim.clone(), this.rotate, this.defaultAnchor);
		return this.noFrame && (r._frame = e), r;
	}, t.prototype.updateUvs = function() {
		this._uvs === fo && (this._uvs = new uo()), this._uvs.set(this._frame, this.baseTexture, this.rotate), this._updateID++;
	}, t.from = function(e, n, r) {
		n === void 0 && (n = {}), r === void 0 && (r = B.STRICT_TEXTURE_CACHE);
		var i = typeof e == "string", a = null;
		if (i) a = e;
		else if (e instanceof J) {
			if (!e.cacheId) {
				var o = n && n.pixiIdPrefix || "pixiid";
				e.cacheId = o + "-" + tr(), J.addToCache(e, e.cacheId);
			}
			a = e.cacheId;
		} else {
			if (!e._pixiId) {
				var o = n && n.pixiIdPrefix || "pixiid";
				e._pixiId = o + "_" + tr();
			}
			a = e._pixiId;
		}
		var s = ar[a];
		if (i && r && !s) throw Error("The cacheId \"" + a + "\" does not exist in TextureCache.");
		return !s && !(e instanceof J) ? (n.resolution || (n.resolution = dr(e)), s = new t(new J(e, n)), s.baseTexture.cacheId = a, J.addToCache(s.baseTexture, a), t.addToCache(s, a)) : !s && e instanceof J && (s = new t(e), t.addToCache(s, a)), s;
	}, t.fromURL = function(e, n) {
		var r = Object.assign({ autoLoad: !1 }, n?.resourceOptions), i = t.from(e, Object.assign({ resourceOptions: r }, n), !1), a = i.baseTexture.resource;
		return i.baseTexture.valid ? Promise.resolve(i) : a.load().then(function() {
			return Promise.resolve(i);
		});
	}, t.fromBuffer = function(e, n, r, i) {
		return new t(J.fromBuffer(e, n, r, i));
	}, t.fromLoader = function(e, n, r, i) {
		var a = new J(e, Object.assign({
			scaleMode: B.SCALE_MODE,
			resolution: dr(n)
		}, i)), o = a.resource;
		o instanceof no && (o.url = n);
		var s = new t(a);
		return r ||= n, J.addToCache(s.baseTexture, r), t.addToCache(s, r), r !== n && (J.addToCache(s.baseTexture, n), t.addToCache(s, n)), s.baseTexture.valid ? Promise.resolve(s) : new Promise(function(e) {
			s.baseTexture.once("loaded", function() {
				return e(s);
			});
		});
	}, t.addToCache = function(e, t) {
		t && (e.textureCacheIds.indexOf(t) === -1 && e.textureCacheIds.push(t), ar[t] && console.warn("Texture added to the cache with an id [" + t + "] that already had an entry"), ar[t] = e);
	}, t.removeFromCache = function(e) {
		if (typeof e == "string") {
			var t = ar[e];
			if (t) {
				var n = t.textureCacheIds.indexOf(e);
				return n > -1 && t.textureCacheIds.splice(n, 1), delete ar[e], t;
			}
		} else if (e && e.textureCacheIds) {
			for (var r = 0; r < e.textureCacheIds.length; ++r) ar[e.textureCacheIds[r]] === e && delete ar[e.textureCacheIds[r]];
			return e.textureCacheIds.length = 0, e;
		}
		return null;
	}, Object.defineProperty(t.prototype, "resolution", {
		get: function() {
			return this.baseTexture.resolution;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "frame", {
		get: function() {
			return this._frame;
		},
		set: function(e) {
			this._frame = e, this.noFrame = !1;
			var t = e.x, n = e.y, r = e.width, i = e.height, a = t + r > this.baseTexture.width, o = n + i > this.baseTexture.height;
			if (a || o) {
				var s = a && o ? "and" : "or", c = "X: " + t + " + " + r + " = " + (t + r) + " > " + this.baseTexture.width, l = "Y: " + n + " + " + i + " = " + (n + i) + " > " + this.baseTexture.height;
				throw Error("Texture Error: frame does not fit inside the base Texture dimensions: " + (c + " ") + s + " " + l);
			}
			this.valid = r && i && this.baseTexture.valid, !this.trim && !this.rotate && (this.orig = e), this.valid && this.updateUvs();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "rotate", {
		get: function() {
			return this._rotate;
		},
		set: function(e) {
			this._rotate = e, this.valid && this.updateUvs();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this.orig.width;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return this.orig.height;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.castToBaseTexture = function() {
		return this.baseTexture;
	}, Object.defineProperty(t, "EMPTY", {
		get: function() {
			return t._EMPTY || (t._EMPTY = new t(new J()), po(t._EMPTY), po(t._EMPTY.baseTexture)), t._EMPTY;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t, "WHITE", {
		get: function() {
			if (!t._WHITE) {
				var e = B.ADAPTER.createCanvas(16, 16), n = e.getContext("2d");
				e.width = 16, e.height = 16, n.fillStyle = "white", n.fillRect(0, 0, 16, 16), t._WHITE = new t(J.from(e)), po(t._WHITE), po(t._WHITE.baseTexture);
			}
			return t._WHITE;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(mt.default), mo = function(e) {
	function t(t, n) {
		var r = e.call(this, t, n) || this;
		return r.valid = !0, r.filterFrame = null, r.filterPoolKey = null, r.updateUvs(), r;
	}
	return q(t, e), Object.defineProperty(t.prototype, "framebuffer", {
		get: function() {
			return this.baseTexture.framebuffer;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "multisample", {
		get: function() {
			return this.framebuffer.multisample;
		},
		set: function(e) {
			this.framebuffer.multisample = e;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.resize = function(e, t, n) {
		n === void 0 && (n = !0);
		var r = this.baseTexture.resolution, i = Math.round(e * r) / r, a = Math.round(t * r) / r;
		this.valid = i > 0 && a > 0, this._frame.width = this.orig.width = i, this._frame.height = this.orig.height = a, n && this.baseTexture.resize(i, a), this.updateUvs();
	}, t.prototype.setResolution = function(e) {
		var t = this.baseTexture;
		t.resolution !== e && (t.setResolution(e), this.resize(t.width, t.height, !1));
	}, t.create = function(e) {
		for (var n = arguments, r = [], i = 1; i < arguments.length; i++) r[i - 1] = n[i];
		return typeof e == "number" && (rr("6.0.0", "Arguments (width, height, scaleMode, resolution) have been deprecated."), e = {
			width: e,
			height: r[0],
			scaleMode: r[1],
			resolution: r[2]
		}), new t(new lo(e));
	}, t;
}(Y), ho = function() {
	function e(e) {
		this.texturePool = {}, this.textureOptions = e || {}, this.enableFullScreen = !1, this._pixelsWidth = 0, this._pixelsHeight = 0;
	}
	return e.prototype.createTexture = function(e, t, n) {
		return n === void 0 && (n = R.NONE), new mo(new lo(Object.assign({
			width: e,
			height: t,
			resolution: 1,
			multisample: n
		}, this.textureOptions)));
	}, e.prototype.getOptimalTexture = function(e, t, n, r) {
		n === void 0 && (n = 1), r === void 0 && (r = R.NONE);
		var i;
		e = Math.ceil(e * n - 1e-6), t = Math.ceil(t * n - 1e-6), !this.enableFullScreen || e !== this._pixelsWidth || t !== this._pixelsHeight ? (e = pn(e), t = pn(t), i = ((e & 65535) << 16 | t & 65535) >>> 0, r > 1 && (i += r * 4294967296)) : i = r > 1 ? -r : -1, this.texturePool[i] || (this.texturePool[i] = []);
		var a = this.texturePool[i].pop();
		return a ||= this.createTexture(e, t, r), a.filterPoolKey = i, a.setResolution(n), a;
	}, e.prototype.getFilterTexture = function(e, t, n) {
		var r = this.getOptimalTexture(e.width, e.height, t || e.resolution, n || R.NONE);
		return r.filterFrame = e.filterFrame, r;
	}, e.prototype.returnTexture = function(e) {
		var t = e.filterPoolKey;
		e.filterFrame = null, this.texturePool[t].push(e);
	}, e.prototype.returnFilterTexture = function(e) {
		this.returnTexture(e);
	}, e.prototype.clear = function(e) {
		if (e = e !== !1) for (var t in this.texturePool) {
			var n = this.texturePool[t];
			if (n) for (var r = 0; r < n.length; r++) n[r].destroy(!0);
		}
		this.texturePool = {};
	}, e.prototype.setScreenSize = function(e) {
		if (e.width !== this._pixelsWidth || e.height !== this._pixelsHeight) {
			for (var t in this.enableFullScreen = e.width > 0 && e.height > 0, this.texturePool) if (Number(t) < 0) {
				var n = this.texturePool[t];
				if (n) for (var r = 0; r < n.length; r++) n[r].destroy(!0);
				this.texturePool[t] = [];
			}
			this._pixelsWidth = e.width, this._pixelsHeight = e.height;
		}
	}, e.SCREEN_KEY = -1, e;
}(), go = function() {
	function e(e, t, n, r, i, a, o) {
		t === void 0 && (t = 0), n === void 0 && (n = !1), r === void 0 && (r = F.FLOAT), this.buffer = e, this.size = t, this.normalized = n, this.type = r, this.stride = i, this.start = a, this.instance = o;
	}
	return e.prototype.destroy = function() {
		this.buffer = null;
	}, e.from = function(t, n, r, i, a) {
		return new e(t, n, r, i, a);
	}, e;
}(), _o = 0, X = function() {
	function e(e, t, n) {
		t === void 0 && (t = !0), n === void 0 && (n = !1), this.data = e || /* @__PURE__ */ new Float32Array(1), this._glBuffers = {}, this._updateID = 0, this.index = n, this.static = t, this.id = _o++, this.disposeRunner = new ra("disposeBuffer");
	}
	return e.prototype.update = function(e) {
		e instanceof Array && (e = new Float32Array(e)), this.data = e || this.data, this._updateID++;
	}, e.prototype.dispose = function() {
		this.disposeRunner.emit(this, !1);
	}, e.prototype.destroy = function() {
		this.dispose(), this.data = null;
	}, Object.defineProperty(e.prototype, "index", {
		get: function() {
			return this.type === z.ELEMENT_ARRAY_BUFFER;
		},
		set: function(e) {
			this.type = e ? z.ELEMENT_ARRAY_BUFFER : z.ARRAY_BUFFER;
		},
		enumerable: !1,
		configurable: !0
	}), e.from = function(t) {
		return t instanceof Array && (t = new Float32Array(t)), new e(t);
	}, e;
}(), es = {
	Float32Array,
	Uint32Array,
	Int32Array,
	Uint8Array
};
function ts(e, t) {
	for (var n = 0, r = 0, i = {}, a = 0; a < e.length; a++) r += t[a], n += e[a].length;
	for (var o = new ArrayBuffer(n * 4), s = null, c = 0, a = 0; a < e.length; a++) {
		var l = t[a], u = e[a], d = fn(u);
		i[d] || (i[d] = new es[d](o)), s = i[d];
		for (var f = 0; f < u.length; f++) {
			var p = (f / l | 0) * r + c, m = f % l;
			s[p + m] = u[f];
		}
		c += l;
	}
	return new Float32Array(o);
}
var ns = {
	5126: 4,
	5123: 2,
	5121: 1
}, rs = 0, is = {
	Float32Array,
	Uint32Array,
	Int32Array,
	Uint8Array,
	Uint16Array
}, as = function() {
	function e(e, t) {
		e === void 0 && (e = []), t === void 0 && (t = {}), this.buffers = e, this.indexBuffer = null, this.attributes = t, this.glVertexArrayObjects = {}, this.id = rs++, this.instanced = !1, this.instanceCount = 1, this.disposeRunner = new ra("disposeGeometry"), this.refCount = 0;
	}
	return e.prototype.addAttribute = function(e, t, n, r, i, a, o, s) {
		if (n === void 0 && (n = 0), r === void 0 && (r = !1), s === void 0 && (s = !1), !t) throw Error("You must pass a buffer when creating an attribute");
		t instanceof X || (t instanceof Array && (t = new Float32Array(t)), t = new X(t));
		var c = e.split("|");
		if (c.length > 1) {
			for (var l = 0; l < c.length; l++) this.addAttribute(c[l], t, n, r, i);
			return this;
		}
		var u = this.buffers.indexOf(t);
		return u === -1 && (this.buffers.push(t), u = this.buffers.length - 1), this.attributes[e] = new go(u, n, r, i, a, o, s), this.instanced = this.instanced || s, this;
	}, e.prototype.getAttribute = function(e) {
		return this.attributes[e];
	}, e.prototype.getBuffer = function(e) {
		return this.buffers[this.getAttribute(e).buffer];
	}, e.prototype.addIndex = function(e) {
		return e instanceof X || (e instanceof Array && (e = new Uint16Array(e)), e = new X(e)), e.type = z.ELEMENT_ARRAY_BUFFER, this.indexBuffer = e, this.buffers.indexOf(e) === -1 && this.buffers.push(e), this;
	}, e.prototype.getIndex = function() {
		return this.indexBuffer;
	}, e.prototype.interleave = function() {
		if (this.buffers.length === 1 || this.buffers.length === 2 && this.indexBuffer) return this;
		var e = [], t = [], n = new X(), r;
		for (r in this.attributes) {
			var i = this.attributes[r], a = this.buffers[i.buffer];
			e.push(a.data), t.push(i.size * ns[i.type] / 4), i.buffer = 0;
		}
		for (n.data = ts(e, t), r = 0; r < this.buffers.length; r++) this.buffers[r] !== this.indexBuffer && this.buffers[r].destroy();
		return this.buffers = [n], this.indexBuffer && this.buffers.push(this.indexBuffer), this;
	}, e.prototype.getSize = function() {
		for (var e in this.attributes) {
			var t = this.attributes[e];
			return this.buffers[t.buffer].data.length / (t.stride / 4 || t.size);
		}
		return 0;
	}, e.prototype.dispose = function() {
		this.disposeRunner.emit(this, !1);
	}, e.prototype.destroy = function() {
		this.dispose(), this.buffers = null, this.indexBuffer = null, this.attributes = null;
	}, e.prototype.clone = function() {
		for (var t = new e(), n = 0; n < this.buffers.length; n++) t.buffers[n] = new X(this.buffers[n].data.slice(0));
		for (var n in this.attributes) {
			var r = this.attributes[n];
			t.attributes[n] = new go(r.buffer, r.size, r.normalized, r.type, r.stride, r.start, r.instance);
		}
		return this.indexBuffer && (t.indexBuffer = t.buffers[this.buffers.indexOf(this.indexBuffer)], t.indexBuffer.type = z.ELEMENT_ARRAY_BUFFER), t;
	}, e.merge = function(t) {
		for (var n = new e(), r = [], i = [], a = [], o, s = 0; s < t.length; s++) {
			o = t[s];
			for (var c = 0; c < o.buffers.length; c++) i[c] = i[c] || 0, i[c] += o.buffers[c].data.length, a[c] = 0;
		}
		for (var s = 0; s < o.buffers.length; s++) r[s] = new is[fn(o.buffers[s].data)](i[s]), n.buffers[s] = new X(r[s]);
		for (var s = 0; s < t.length; s++) {
			o = t[s];
			for (var c = 0; c < o.buffers.length; c++) r[c].set(o.buffers[c].data, a[c]), a[c] += o.buffers[c].data.length;
		}
		if (n.attributes = o.attributes, o.indexBuffer) {
			n.indexBuffer = n.buffers[o.buffers.indexOf(o.indexBuffer)], n.indexBuffer.type = z.ELEMENT_ARRAY_BUFFER;
			for (var l = 0, u = 0, d = 0, f = 0, s = 0; s < o.buffers.length; s++) if (o.buffers[s] !== o.indexBuffer) {
				f = s;
				break;
			}
			for (var s in o.attributes) {
				var p = o.attributes[s];
				(p.buffer | 0) === f && (u += p.size * ns[p.type] / 4);
			}
			for (var s = 0; s < t.length; s++) {
				for (var m = t[s].indexBuffer.data, c = 0; c < m.length; c++) n.indexBuffer.data[c + d] += l;
				l += t[s].buffers[f].data.length / u, d += m.length;
			}
		}
		return n;
	}, e;
}(), os = function(e) {
	q(t, e);
	function t() {
		var t = e.call(this) || this;
		return t.addAttribute("aVertexPosition", new Float32Array([
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1
		])).addIndex([
			0,
			1,
			3,
			2
		]), t;
	}
	return t;
}(as), ss = function(e) {
	function t() {
		var t = e.call(this) || this;
		return t.vertices = new Float32Array([
			-1,
			-1,
			1,
			-1,
			1,
			1,
			-1,
			1
		]), t.uvs = new Float32Array([
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1
		]), t.vertexBuffer = new X(t.vertices), t.uvBuffer = new X(t.uvs), t.addAttribute("aVertexPosition", t.vertexBuffer).addAttribute("aTextureCoord", t.uvBuffer).addIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]), t;
	}
	return q(t, e), t.prototype.map = function(e, t) {
		var n = 0, r = 0;
		return this.uvs[0] = n, this.uvs[1] = r, this.uvs[2] = n + t.width / e.width, this.uvs[3] = r, this.uvs[4] = n + t.width / e.width, this.uvs[5] = r + t.height / e.height, this.uvs[6] = n, this.uvs[7] = r + t.height / e.height, n = t.x, r = t.y, this.vertices[0] = n, this.vertices[1] = r, this.vertices[2] = n + t.width, this.vertices[3] = r, this.vertices[4] = n + t.width, this.vertices[5] = r + t.height, this.vertices[6] = n, this.vertices[7] = r + t.height, this.invalidate(), this;
	}, t.prototype.invalidate = function() {
		return this.vertexBuffer._updateID++, this.uvBuffer._updateID++, this;
	}, t;
}(as), cs = 0, ls = function() {
	function e(e, t, n) {
		this.group = !0, this.syncUniforms = {}, this.dirtyId = 0, this.id = cs++, this.static = !!t, this.ubo = !!n, e instanceof X ? (this.buffer = e, this.buffer.type = z.UNIFORM_BUFFER, this.autoManage = !1, this.ubo = !0) : (this.uniforms = e, this.ubo && (this.buffer = new X(/* @__PURE__ */ new Float32Array(1)), this.buffer.type = z.UNIFORM_BUFFER, this.autoManage = !0));
	}
	return e.prototype.update = function() {
		this.dirtyId++, !this.autoManage && this.buffer && this.buffer.update();
	}, e.prototype.add = function(t, n, r) {
		if (!this.ubo) this.uniforms[t] = new e(n, r);
		else throw Error("[UniformGroup] uniform groups in ubo mode cannot be modified, or have uniform groups nested in them");
	}, e.from = function(t, n, r) {
		return new e(t, n, r);
	}, e.uboFrom = function(t, n) {
		return new e(t, n ?? !0, !0);
	}, e;
}(), us = function() {
	function e() {
		this.renderTexture = null, this.target = null, this.legacy = !1, this.resolution = 1, this.multisample = R.NONE, this.sourceFrame = new H(), this.destinationFrame = new H(), this.bindingSourceFrame = new H(), this.bindingDestinationFrame = new H(), this.filters = [], this.transform = null;
	}
	return e.prototype.clear = function() {
		this.target = null, this.filters = null, this.renderTexture = null;
	}, e;
}(), ds = [
	new V(),
	new V(),
	new V(),
	new V()
], fs = new U(), ps = function() {
	function e(e) {
		this.renderer = e, this.defaultFilterStack = [{}], this.texturePool = new ho(), this.texturePool.setScreenSize(e.view), this.statePool = [], this.quad = new os(), this.quadUv = new ss(), this.tempRect = new H(), this.activeState = {}, this.globalUniforms = new ls({
			outputFrame: new H(),
			inputSize: /* @__PURE__ */ new Float32Array(4),
			inputPixel: /* @__PURE__ */ new Float32Array(4),
			inputClamp: /* @__PURE__ */ new Float32Array(4),
			resolution: 1,
			filterArea: /* @__PURE__ */ new Float32Array(4),
			filterClamp: /* @__PURE__ */ new Float32Array(4)
		}, !0), this.forceClear = !1, this.useMaxPadding = !1;
	}
	return e.prototype.push = function(e, t) {
		for (var n = this.renderer, r = this.defaultFilterStack, i = this.statePool.pop() || new us(), a = this.renderer.renderTexture, o = t[0].resolution, s = t[0].multisample, c = t[0].padding, l = t[0].autoFit, u = t[0].legacy ?? !0, d = 1; d < t.length; d++) {
			var f = t[d];
			o = Math.min(o, f.resolution), s = Math.min(s, f.multisample), c = this.useMaxPadding ? Math.max(c, f.padding) : c + f.padding, l &&= f.autoFit, u ||= f.legacy ?? !0;
		}
		r.length === 1 && (this.defaultFilterStack[0].renderTexture = a.current), r.push(i), i.resolution = o, i.multisample = s, i.legacy = u, i.target = e, i.sourceFrame.copyFrom(e.filterArea || e.getBounds(!0)), i.sourceFrame.pad(c);
		var p = this.tempRect.copyFrom(a.sourceFrame);
		n.projection.transform && this.transformAABB(fs.copyFrom(n.projection.transform).invert(), p), l ? (i.sourceFrame.fit(p), (i.sourceFrame.width <= 0 || i.sourceFrame.height <= 0) && (i.sourceFrame.width = 0, i.sourceFrame.height = 0)) : i.sourceFrame.intersects(p) || (i.sourceFrame.width = 0, i.sourceFrame.height = 0), this.roundFrame(i.sourceFrame, a.current ? a.current.resolution : n.resolution, a.sourceFrame, a.destinationFrame, n.projection.transform), i.renderTexture = this.getOptimalFilterTexture(i.sourceFrame.width, i.sourceFrame.height, o, s), i.filters = t, i.destinationFrame.width = i.renderTexture.width, i.destinationFrame.height = i.renderTexture.height;
		var m = this.tempRect;
		m.x = 0, m.y = 0, m.width = i.sourceFrame.width, m.height = i.sourceFrame.height, i.renderTexture.filterFrame = i.sourceFrame, i.bindingSourceFrame.copyFrom(a.sourceFrame), i.bindingDestinationFrame.copyFrom(a.destinationFrame), i.transform = n.projection.transform, n.projection.transform = null, a.bind(i.renderTexture, i.sourceFrame, m), n.framebuffer.clear(0, 0, 0, 0);
	}, e.prototype.pop = function() {
		var e = this.defaultFilterStack, t = e.pop(), n = t.filters;
		this.activeState = t;
		var r = this.globalUniforms.uniforms;
		r.outputFrame = t.sourceFrame, r.resolution = t.resolution;
		var i = r.inputSize, a = r.inputPixel, o = r.inputClamp;
		if (i[0] = t.destinationFrame.width, i[1] = t.destinationFrame.height, i[2] = 1 / i[0], i[3] = 1 / i[1], a[0] = Math.round(i[0] * t.resolution), a[1] = Math.round(i[1] * t.resolution), a[2] = 1 / a[0], a[3] = 1 / a[1], o[0] = .5 * a[2], o[1] = .5 * a[3], o[2] = t.sourceFrame.width * i[2] - .5 * a[2], o[3] = t.sourceFrame.height * i[3] - .5 * a[3], t.legacy) {
			var s = r.filterArea;
			s[0] = t.destinationFrame.width, s[1] = t.destinationFrame.height, s[2] = t.sourceFrame.x, s[3] = t.sourceFrame.y, r.filterClamp = r.inputClamp;
		}
		this.globalUniforms.update();
		var c = e[e.length - 1];
		if (this.renderer.framebuffer.blit(), n.length === 1) n[0].apply(this, t.renderTexture, c.renderTexture, le.BLEND, t), this.returnFilterTexture(t.renderTexture);
		else {
			var l = t.renderTexture, u = this.getOptimalFilterTexture(l.width, l.height, t.resolution);
			u.filterFrame = l.filterFrame;
			var d = 0;
			for (d = 0; d < n.length - 1; ++d) {
				d === 1 && t.multisample > 1 && (u = this.getOptimalFilterTexture(l.width, l.height, t.resolution), u.filterFrame = l.filterFrame), n[d].apply(this, l, u, le.CLEAR, t);
				var f = l;
				l = u, u = f;
			}
			n[d].apply(this, l, c.renderTexture, le.BLEND, t), d > 1 && t.multisample > 1 && this.returnFilterTexture(t.renderTexture), this.returnFilterTexture(l), this.returnFilterTexture(u);
		}
		t.clear(), this.statePool.push(t);
	}, e.prototype.bindAndClear = function(e, t) {
		t === void 0 && (t = le.CLEAR);
		var n = this.renderer, r = n.renderTexture, i = n.state;
		if (e === this.defaultFilterStack[this.defaultFilterStack.length - 1].renderTexture ? this.renderer.projection.transform = this.activeState.transform : this.renderer.projection.transform = null, e && e.filterFrame) {
			var a = this.tempRect;
			a.x = 0, a.y = 0, a.width = e.filterFrame.width, a.height = e.filterFrame.height, r.bind(e, e.filterFrame, a);
		} else e === this.defaultFilterStack[this.defaultFilterStack.length - 1].renderTexture ? this.renderer.renderTexture.bind(e, this.activeState.bindingSourceFrame, this.activeState.bindingDestinationFrame) : r.bind(e);
		var o = i.stateId & 1 || this.forceClear;
		(t === le.CLEAR || t === le.BLIT && o) && this.renderer.framebuffer.clear(0, 0, 0, 0);
	}, e.prototype.applyFilter = function(e, t, n, r) {
		var i = this.renderer;
		i.state.set(e.state), this.bindAndClear(n, r), e.uniforms.uSampler = t, e.uniforms.filterGlobals = this.globalUniforms, i.shader.bind(e), e.legacy = !!e.program.attributeData.aTextureCoord, e.legacy ? (this.quadUv.map(t._frame, t.filterFrame), i.geometry.bind(this.quadUv), i.geometry.draw(ne.TRIANGLES)) : (i.geometry.bind(this.quad), i.geometry.draw(ne.TRIANGLE_STRIP));
	}, e.prototype.calculateSpriteMatrix = function(e, t) {
		var n = this.activeState, r = n.sourceFrame, i = n.destinationFrame, a = t._texture.orig, o = e.set(i.width, 0, 0, i.height, r.x, r.y), s = t.worldTransform.copyTo(U.TEMP_MATRIX);
		return s.invert(), o.prepend(s), o.scale(1 / a.width, 1 / a.height), o.translate(t.anchor.x, t.anchor.y), o;
	}, e.prototype.destroy = function() {
		this.renderer = null, this.texturePool.clear(!1);
	}, e.prototype.getOptimalFilterTexture = function(e, t, n, r) {
		return n === void 0 && (n = 1), r === void 0 && (r = R.NONE), this.texturePool.getOptimalTexture(e, t, n, r);
	}, e.prototype.getFilterTexture = function(e, t, n) {
		if (typeof e == "number") {
			var r = e;
			e = t, t = r;
		}
		e ||= this.activeState.renderTexture;
		var i = this.texturePool.getOptimalTexture(e.width, e.height, t || e.resolution, n || R.NONE);
		return i.filterFrame = e.filterFrame, i;
	}, e.prototype.returnFilterTexture = function(e) {
		this.texturePool.returnTexture(e);
	}, e.prototype.emptyPool = function() {
		this.texturePool.clear(!0);
	}, e.prototype.resize = function() {
		this.texturePool.setScreenSize(this.renderer.view);
	}, e.prototype.transformAABB = function(e, t) {
		var n = ds[0], r = ds[1], i = ds[2], a = ds[3];
		n.set(t.left, t.top), r.set(t.left, t.bottom), i.set(t.right, t.top), a.set(t.right, t.bottom), e.apply(n, n), e.apply(r, r), e.apply(i, i), e.apply(a, a);
		var o = Math.min(n.x, r.x, i.x, a.x), s = Math.min(n.y, r.y, i.y, a.y), c = Math.max(n.x, r.x, i.x, a.x), l = Math.max(n.y, r.y, i.y, a.y);
		t.x = o, t.y = s, t.width = c - o, t.height = l - s;
	}, e.prototype.roundFrame = function(e, t, n, r, i) {
		if (!(e.width <= 0 || e.height <= 0 || n.width <= 0 || n.height <= 0)) {
			if (i) {
				var a = i.a, o = i.b, s = i.c, c = i.d;
				if ((Math.abs(o) > 1e-4 || Math.abs(s) > 1e-4) && (Math.abs(a) > 1e-4 || Math.abs(c) > 1e-4)) return;
			}
			(i = i ? fs.copyFrom(i) : fs.identity()).translate(-n.x, -n.y).scale(r.width / n.width, r.height / n.height).translate(r.x, r.y), this.transformAABB(i, e), e.ceil(t), this.transformAABB(i.invert(), e);
		}
	}, e;
}(), ms = function() {
	function e(e) {
		this.renderer = e;
	}
	return e.prototype.flush = function() {}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e.prototype.start = function() {}, e.prototype.stop = function() {
		this.flush();
	}, e.prototype.render = function(e) {}, e;
}(), hs = function() {
	function e(e) {
		this.renderer = e, this.emptyRenderer = new ms(e), this.currentRenderer = this.emptyRenderer;
	}
	return e.prototype.setObjectRenderer = function(e) {
		this.currentRenderer !== e && (this.currentRenderer.stop(), this.currentRenderer = e, this.currentRenderer.start());
	}, e.prototype.flush = function() {
		this.setObjectRenderer(this.emptyRenderer);
	}, e.prototype.reset = function() {
		this.setObjectRenderer(this.emptyRenderer);
	}, e.prototype.copyBoundTextures = function(e, t) {
		for (var n = this.renderer.texture.boundTextures, r = t - 1; r >= 0; --r) e[r] = n[r] || null, e[r] && (e[r]._batchLocation = r);
	}, e.prototype.boundArray = function(e, t, n, r) {
		for (var i = e.elements, a = e.ids, o = e.count, s = 0, c = 0; c < o; c++) {
			var l = i[c], u = l._batchLocation;
			if (u >= 0 && u < r && t[u] === l) a[c] = u;
			else for (; s < r;) {
				var d = t[s];
				if (d && d._batchEnabled === n && d._batchLocation === s) s++;
				else {
					a[c] = s, l._batchLocation = s, t[s] = l;
					break;
				}
			}
		}
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), gs = 0, _s = function() {
	function e(e) {
		this.renderer = e, this.webGLVersion = 1, this.extensions = {}, this.supports = { uint32Indices: !1 }, this.handleContextLost = this.handleContextLost.bind(this), this.handleContextRestored = this.handleContextRestored.bind(this), e.view.addEventListener("webglcontextlost", this.handleContextLost, !1), e.view.addEventListener("webglcontextrestored", this.handleContextRestored, !1);
	}
	return Object.defineProperty(e.prototype, "isLost", {
		get: function() {
			return !this.gl || this.gl.isContextLost();
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.contextChange = function(e) {
		this.gl = e, this.renderer.gl = e, this.renderer.CONTEXT_UID = gs++;
	}, e.prototype.initFromContext = function(e) {
		this.gl = e, this.validateContext(e), this.renderer.gl = e, this.renderer.CONTEXT_UID = gs++, this.renderer.runners.contextChange.emit(e);
	}, e.prototype.initFromOptions = function(e) {
		var t = this.createContext(this.renderer.view, e);
		this.initFromContext(t);
	}, e.prototype.createContext = function(e, t) {
		var n;
		if (B.PREFER_ENV >= j.WEBGL2 && (n = e.getContext("webgl2", t)), n) this.webGLVersion = 2;
		else if (this.webGLVersion = 1, !(n = e.getContext("webgl", t) || e.getContext("experimental-webgl", t))) throw Error("This browser does not support WebGL. Try using the canvas renderer");
		return this.gl = n, this.getExtensions(), this.gl;
	}, e.prototype.getExtensions = function() {
		var e = this.gl, t = {
			loseContext: e.getExtension("WEBGL_lose_context"),
			anisotropicFiltering: e.getExtension("EXT_texture_filter_anisotropic"),
			floatTextureLinear: e.getExtension("OES_texture_float_linear"),
			s3tc: e.getExtension("WEBGL_compressed_texture_s3tc"),
			s3tc_sRGB: e.getExtension("WEBGL_compressed_texture_s3tc_srgb"),
			etc: e.getExtension("WEBGL_compressed_texture_etc"),
			etc1: e.getExtension("WEBGL_compressed_texture_etc1"),
			pvrtc: e.getExtension("WEBGL_compressed_texture_pvrtc") || e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),
			atc: e.getExtension("WEBGL_compressed_texture_atc"),
			astc: e.getExtension("WEBGL_compressed_texture_astc")
		};
		this.webGLVersion === 1 ? Object.assign(this.extensions, t, {
			drawBuffers: e.getExtension("WEBGL_draw_buffers"),
			depthTexture: e.getExtension("WEBGL_depth_texture"),
			vertexArrayObject: e.getExtension("OES_vertex_array_object") || e.getExtension("MOZ_OES_vertex_array_object") || e.getExtension("WEBKIT_OES_vertex_array_object"),
			uint32ElementIndex: e.getExtension("OES_element_index_uint"),
			floatTexture: e.getExtension("OES_texture_float"),
			floatTextureLinear: e.getExtension("OES_texture_float_linear"),
			textureHalfFloat: e.getExtension("OES_texture_half_float"),
			textureHalfFloatLinear: e.getExtension("OES_texture_half_float_linear")
		}) : this.webGLVersion === 2 && Object.assign(this.extensions, t, { colorBufferFloat: e.getExtension("EXT_color_buffer_float") });
	}, e.prototype.handleContextLost = function(e) {
		var t = this;
		e.preventDefault(), setTimeout(function() {
			t.gl.isContextLost() && t.extensions.loseContext && t.extensions.loseContext.restoreContext();
		}, 0);
	}, e.prototype.handleContextRestored = function() {
		this.renderer.runners.contextChange.emit(this.gl);
	}, e.prototype.destroy = function() {
		var e = this.renderer.view;
		this.renderer = null, e.removeEventListener("webglcontextlost", this.handleContextLost), e.removeEventListener("webglcontextrestored", this.handleContextRestored), this.gl.useProgram(null), this.extensions.loseContext && this.extensions.loseContext.loseContext();
	}, e.prototype.postrender = function() {
		this.renderer.renderingToScreen && this.gl.flush();
	}, e.prototype.validateContext = function(e) {
		var t = e.getContextAttributes(), n = "WebGL2RenderingContext" in globalThis && e instanceof globalThis.WebGL2RenderingContext;
		n && (this.webGLVersion = 2), t && !t.stencil && console.warn("Provided WebGL context does not have a stencil buffer, masks may not render correctly");
		var r = n || !!e.getExtension("OES_element_index_uint");
		this.supports.uint32Indices = r, r || console.warn("Provided WebGL context does not support 32 index buffer, complex graphics may not render correctly");
	}, e;
}(), ec = function(e) {
	this.framebuffer = e, this.stencil = null, this.dirtyId = -1, this.dirtyFormat = -1, this.dirtySize = -1, this.multisample = R.NONE, this.msaaBuffer = null, this.blitFramebuffer = null, this.mipLevel = 0;
}, tc = new H(), nc = function() {
	function e(e) {
		this.renderer = e, this.managedFramebuffers = [], this.unknownFramebuffer = new co(10, 10), this.msaaSamples = null;
	}
	return e.prototype.contextChange = function() {
		this.disposeAll(!0);
		var e = this.gl = this.renderer.gl;
		if (this.CONTEXT_UID = this.renderer.CONTEXT_UID, this.current = this.unknownFramebuffer, this.viewport = new H(), this.hasMRT = !0, this.writeDepthTexture = !0, this.renderer.context.webGLVersion === 1) {
			var t = this.renderer.context.extensions.drawBuffers, n = this.renderer.context.extensions.depthTexture;
			B.PREFER_ENV === j.WEBGL_LEGACY && (n = t = null), t ? e.drawBuffers = function(e) {
				return t.drawBuffersWEBGL(e);
			} : (this.hasMRT = !1, e.drawBuffers = function() {}), n || (this.writeDepthTexture = !1);
		} else this.msaaSamples = e.getInternalformatParameter(e.RENDERBUFFER, e.RGBA8, e.SAMPLES);
	}, e.prototype.bind = function(e, t, n) {
		n === void 0 && (n = 0);
		var r = this.gl;
		if (e) {
			var i = e.glFramebuffers[this.CONTEXT_UID] || this.initFramebuffer(e);
			this.current !== e && (this.current = e, r.bindFramebuffer(r.FRAMEBUFFER, i.framebuffer)), i.mipLevel !== n && (e.dirtyId++, e.dirtyFormat++, i.mipLevel = n), i.dirtyId !== e.dirtyId && (i.dirtyId = e.dirtyId, i.dirtyFormat === e.dirtyFormat ? i.dirtySize !== e.dirtySize && (i.dirtySize = e.dirtySize, this.resizeFramebuffer(e)) : (i.dirtyFormat = e.dirtyFormat, i.dirtySize = e.dirtySize, this.updateFramebuffer(e, n)));
			for (var a = 0; a < e.colorTextures.length; a++) {
				var o = e.colorTextures[a];
				this.renderer.texture.unbind(o.parentTextureArray || o);
			}
			if (e.depthTexture && this.renderer.texture.unbind(e.depthTexture), t) {
				var s = t.width >> n, c = t.height >> n, l = s / t.width;
				this.setViewport(t.x * l, t.y * l, s, c);
			} else {
				var s = e.width >> n, c = e.height >> n;
				this.setViewport(0, 0, s, c);
			}
		} else this.current && (this.current = null, r.bindFramebuffer(r.FRAMEBUFFER, null)), t ? this.setViewport(t.x, t.y, t.width, t.height) : this.setViewport(0, 0, this.renderer.width, this.renderer.height);
	}, e.prototype.setViewport = function(e, t, n, r) {
		var i = this.viewport;
		e = Math.round(e), t = Math.round(t), n = Math.round(n), r = Math.round(r), (i.width !== n || i.height !== r || i.x !== e || i.y !== t) && (i.x = e, i.y = t, i.width = n, i.height = r, this.gl.viewport(e, t, n, r));
	}, Object.defineProperty(e.prototype, "size", {
		get: function() {
			return this.current ? {
				x: 0,
				y: 0,
				width: this.current.width,
				height: this.current.height
			} : {
				x: 0,
				y: 0,
				width: this.renderer.width,
				height: this.renderer.height
			};
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.clear = function(e, t, n, r, i) {
		i === void 0 && (i = te.COLOR | te.DEPTH);
		var a = this.gl;
		a.clearColor(e, t, n, r), a.clear(i);
	}, e.prototype.initFramebuffer = function(e) {
		var t = new ec(this.gl.createFramebuffer());
		return t.multisample = this.detectSamples(e.multisample), e.glFramebuffers[this.CONTEXT_UID] = t, this.managedFramebuffers.push(e), e.disposeRunner.add(this), t;
	}, e.prototype.resizeFramebuffer = function(e) {
		var t = this.gl, n = e.glFramebuffers[this.CONTEXT_UID];
		n.msaaBuffer && (t.bindRenderbuffer(t.RENDERBUFFER, n.msaaBuffer), t.renderbufferStorageMultisample(t.RENDERBUFFER, n.multisample, t.RGBA8, e.width, e.height)), n.stencil && (t.bindRenderbuffer(t.RENDERBUFFER, n.stencil), n.msaaBuffer ? t.renderbufferStorageMultisample(t.RENDERBUFFER, n.multisample, t.DEPTH24_STENCIL8, e.width, e.height) : t.renderbufferStorage(t.RENDERBUFFER, t.DEPTH_STENCIL, e.width, e.height));
		var r = e.colorTextures, i = r.length;
		t.drawBuffers || (i = Math.min(i, 1));
		for (var a = 0; a < i; a++) {
			var o = r[a], s = o.parentTextureArray || o;
			this.renderer.texture.bind(s, 0);
		}
		e.depthTexture && this.writeDepthTexture && this.renderer.texture.bind(e.depthTexture, 0);
	}, e.prototype.updateFramebuffer = function(e, t) {
		var n = this.gl, r = e.glFramebuffers[this.CONTEXT_UID], i = e.colorTextures, a = i.length;
		n.drawBuffers || (a = Math.min(a, 1)), r.multisample > 1 && this.canMultisampleFramebuffer(e) ? (r.msaaBuffer = r.msaaBuffer || n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, r.msaaBuffer), n.renderbufferStorageMultisample(n.RENDERBUFFER, r.multisample, n.RGBA8, e.width, e.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, r.msaaBuffer)) : r.msaaBuffer && (n.deleteRenderbuffer(r.msaaBuffer), r.msaaBuffer = null, r.blitFramebuffer &&= (r.blitFramebuffer.dispose(), null));
		for (var o = [], s = 0; s < a; s++) {
			var c = i[s], l = c.parentTextureArray || c;
			this.renderer.texture.bind(l, 0), s === 0 && r.msaaBuffer || (n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + s, c.target, l._glTextures[this.CONTEXT_UID].texture, t), o.push(n.COLOR_ATTACHMENT0 + s));
		}
		if (o.length > 1 && n.drawBuffers(o), e.depthTexture && this.writeDepthTexture) {
			var u = e.depthTexture;
			this.renderer.texture.bind(u, 0), n.framebufferTexture2D(n.FRAMEBUFFER, n.DEPTH_ATTACHMENT, n.TEXTURE_2D, u._glTextures[this.CONTEXT_UID].texture, t);
		}
		(e.stencil || e.depth) && !(e.depthTexture && this.writeDepthTexture) ? (r.stencil = r.stencil || n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, r.stencil), r.msaaBuffer ? n.renderbufferStorageMultisample(n.RENDERBUFFER, r.multisample, n.DEPTH24_STENCIL8, e.width, e.height) : n.renderbufferStorage(n.RENDERBUFFER, n.DEPTH_STENCIL, e.width, e.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.DEPTH_STENCIL_ATTACHMENT, n.RENDERBUFFER, r.stencil)) : r.stencil &&= (n.deleteRenderbuffer(r.stencil), null);
	}, e.prototype.canMultisampleFramebuffer = function(e) {
		return this.renderer.context.webGLVersion !== 1 && e.colorTextures.length <= 1 && !e.depthTexture;
	}, e.prototype.detectSamples = function(e) {
		var t = this.msaaSamples, n = R.NONE;
		if (e <= 1 || t === null) return n;
		for (var r = 0; r < t.length; r++) if (t[r] <= e) {
			n = t[r];
			break;
		}
		return n === 1 && (n = R.NONE), n;
	}, e.prototype.blit = function(e, t, n) {
		var r = this, i = r.current, a = r.renderer, o = r.gl, s = r.CONTEXT_UID;
		if (a.context.webGLVersion === 2 && i) {
			var c = i.glFramebuffers[s];
			if (c) {
				if (!e) {
					if (!c.msaaBuffer) return;
					var l = i.colorTextures[0];
					if (!l) return;
					c.blitFramebuffer || (c.blitFramebuffer = new co(i.width, i.height), c.blitFramebuffer.addColorTexture(0, l)), (e = c.blitFramebuffer).colorTextures[0] !== l && (e.colorTextures[0] = l, e.dirtyId++, e.dirtyFormat++), (e.width !== i.width || e.height !== i.height) && (e.width = i.width, e.height = i.height, e.dirtyId++, e.dirtySize++);
				}
				t || (t = tc, t.width = i.width, t.height = i.height), n ||= t;
				var u = t.width === n.width && t.height === n.height;
				this.bind(e), o.bindFramebuffer(o.READ_FRAMEBUFFER, c.framebuffer), o.blitFramebuffer(t.left, t.top, t.right, t.bottom, n.left, n.top, n.right, n.bottom, o.COLOR_BUFFER_BIT, u ? o.NEAREST : o.LINEAR);
			}
		}
	}, e.prototype.disposeFramebuffer = function(e, t) {
		var n = e.glFramebuffers[this.CONTEXT_UID], r = this.gl;
		if (n) {
			delete e.glFramebuffers[this.CONTEXT_UID];
			var i = this.managedFramebuffers.indexOf(e);
			i >= 0 && this.managedFramebuffers.splice(i, 1), e.disposeRunner.remove(this), t || (r.deleteFramebuffer(n.framebuffer), n.msaaBuffer && r.deleteRenderbuffer(n.msaaBuffer), n.stencil && r.deleteRenderbuffer(n.stencil)), n.blitFramebuffer && n.blitFramebuffer.dispose();
		}
	}, e.prototype.disposeAll = function(e) {
		var t = this.managedFramebuffers;
		this.managedFramebuffers = [];
		for (var n = 0; n < t.length; n++) this.disposeFramebuffer(t[n], e);
	}, e.prototype.forceStencil = function() {
		var e = this.current;
		if (e) {
			var t = e.glFramebuffers[this.CONTEXT_UID];
			if (t && !t.stencil) {
				e.stencil = !0;
				var n = e.width, r = e.height, i = this.gl, a = i.createRenderbuffer();
				i.bindRenderbuffer(i.RENDERBUFFER, a), t.msaaBuffer ? i.renderbufferStorageMultisample(i.RENDERBUFFER, t.multisample, i.DEPTH24_STENCIL8, n, r) : i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_STENCIL, n, r), t.stencil = a, i.framebufferRenderbuffer(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.RENDERBUFFER, a);
			}
		}
	}, e.prototype.reset = function() {
		this.current = this.unknownFramebuffer, this.viewport = new H();
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), rc = {
	5126: 4,
	5123: 2,
	5121: 1
}, ic = function() {
	function e(e) {
		this.renderer = e, this._activeGeometry = null, this._activeVao = null, this.hasVao = !0, this.hasInstance = !0, this.canUseUInt32ElementIndex = !1, this.managedGeometries = {};
	}
	return e.prototype.contextChange = function() {
		this.disposeAll(!0);
		var e = this.gl = this.renderer.gl, t = this.renderer.context;
		if (this.CONTEXT_UID = this.renderer.CONTEXT_UID, t.webGLVersion !== 2) {
			var n = this.renderer.context.extensions.vertexArrayObject;
			B.PREFER_ENV === j.WEBGL_LEGACY && (n = null), n ? (e.createVertexArray = function() {
				return n.createVertexArrayOES();
			}, e.bindVertexArray = function(e) {
				return n.bindVertexArrayOES(e);
			}, e.deleteVertexArray = function(e) {
				return n.deleteVertexArrayOES(e);
			}) : (this.hasVao = !1, e.createVertexArray = function() {
				return null;
			}, e.bindVertexArray = function() {
				return null;
			}, e.deleteVertexArray = function() {
				return null;
			});
		}
		if (t.webGLVersion !== 2) {
			var r = e.getExtension("ANGLE_instanced_arrays");
			r ? (e.vertexAttribDivisor = function(e, t) {
				return r.vertexAttribDivisorANGLE(e, t);
			}, e.drawElementsInstanced = function(e, t, n, i, a) {
				return r.drawElementsInstancedANGLE(e, t, n, i, a);
			}, e.drawArraysInstanced = function(e, t, n, i) {
				return r.drawArraysInstancedANGLE(e, t, n, i);
			}) : this.hasInstance = !1;
		}
		this.canUseUInt32ElementIndex = t.webGLVersion === 2 || !!t.extensions.uint32ElementIndex;
	}, e.prototype.bind = function(e, t) {
		t ||= this.renderer.shader.shader;
		var n = this.gl, r = e.glVertexArrayObjects[this.CONTEXT_UID], i = !1;
		r || (this.managedGeometries[e.id] = e, e.disposeRunner.add(this), e.glVertexArrayObjects[this.CONTEXT_UID] = r = {}, i = !0);
		var a = r[t.program.id] || this.initGeometryVao(e, t, i);
		this._activeGeometry = e, this._activeVao !== a && (this._activeVao = a, this.hasVao ? n.bindVertexArray(a) : this.activateVao(e, t.program)), this.updateBuffers();
	}, e.prototype.reset = function() {
		this.unbind();
	}, e.prototype.updateBuffers = function() {
		for (var e = this._activeGeometry, t = this.renderer.buffer, n = 0; n < e.buffers.length; n++) {
			var r = e.buffers[n];
			t.update(r);
		}
	}, e.prototype.checkCompatibility = function(e, t) {
		var n = e.attributes;
		for (var r in t.attributeData) if (!n[r]) throw Error("shader and geometry incompatible, geometry missing the \"" + r + "\" attribute");
	}, e.prototype.getSignature = function(e, t) {
		var n = e.attributes, r = t.attributeData, i = ["g", e.id];
		for (var a in n) r[a] && i.push(a, r[a].location);
		return i.join("-");
	}, e.prototype.initGeometryVao = function(e, t, n) {
		n === void 0 && (n = !0);
		var r = this.gl, i = this.CONTEXT_UID, a = this.renderer.buffer, o = t.program;
		o.glPrograms[i] || this.renderer.shader.generateProgram(t), this.checkCompatibility(e, o);
		var s = this.getSignature(e, o), c = e.glVertexArrayObjects[this.CONTEXT_UID], l = c[s];
		if (l) return c[o.id] = l, l;
		var u = e.buffers, d = e.attributes, f = {}, p = {};
		for (var m in u) f[m] = 0, p[m] = 0;
		for (var m in d) !d[m].size && o.attributeData[m] ? d[m].size = o.attributeData[m].size : d[m].size || console.warn("PIXI Geometry attribute '" + m + "' size cannot be determined (likely the bound shader does not have the attribute)"), f[d[m].buffer] += d[m].size * rc[d[m].type];
		for (var m in d) {
			var h = d[m], g = h.size;
			h.stride === void 0 && (h.stride = f[h.buffer] === g * rc[h.type] ? 0 : f[h.buffer]), h.start === void 0 && (h.start = p[h.buffer], p[h.buffer] += g * rc[h.type]);
		}
		l = r.createVertexArray(), r.bindVertexArray(l);
		for (var _ = 0; _ < u.length; _++) {
			var v = u[_];
			a.bind(v), n && v._glBuffers[i].refCount++;
		}
		return this.activateVao(e, o), this._activeVao = l, c[o.id] = l, c[s] = l, l;
	}, e.prototype.disposeGeometry = function(e, t) {
		if (this.managedGeometries[e.id]) {
			delete this.managedGeometries[e.id];
			var n = e.glVertexArrayObjects[this.CONTEXT_UID], r = this.gl, i = e.buffers, a = this.renderer?.buffer;
			if (e.disposeRunner.remove(this), n) {
				if (a) for (var o = 0; o < i.length; o++) {
					var s = i[o]._glBuffers[this.CONTEXT_UID];
					s && (s.refCount--, s.refCount === 0 && !t && a.dispose(i[o], t));
				}
				if (!t) {
					for (var c in n) if (c[0] === "g") {
						var l = n[c];
						this._activeVao === l && this.unbind(), r.deleteVertexArray(l);
					}
				}
				delete e.glVertexArrayObjects[this.CONTEXT_UID];
			}
		}
	}, e.prototype.disposeAll = function(e) {
		for (var t = Object.keys(this.managedGeometries), n = 0; n < t.length; n++) this.disposeGeometry(this.managedGeometries[t[n]], e);
	}, e.prototype.activateVao = function(e, t) {
		var n = this.gl, r = this.CONTEXT_UID, i = this.renderer.buffer, a = e.buffers, o = e.attributes;
		e.indexBuffer && i.bind(e.indexBuffer);
		var s = null;
		for (var c in o) {
			var l = o[c], u = a[l.buffer], d = u._glBuffers[r];
			if (t.attributeData[c]) {
				s !== d && (i.bind(u), s = d);
				var f = t.attributeData[c].location;
				if (n.enableVertexAttribArray(f), n.vertexAttribPointer(f, l.size, l.type || n.FLOAT, l.normalized, l.stride, l.start), l.instance) {
					if (this.hasInstance) n.vertexAttribDivisor(f, 1);
					else throw Error("geometry error, GPU Instancing is not supported on this device");
				}
			}
		}
	}, e.prototype.draw = function(e, t, n, r) {
		var i = this.gl, a = this._activeGeometry;
		if (a.indexBuffer) {
			var o = a.indexBuffer.data.BYTES_PER_ELEMENT, s = o === 2 ? i.UNSIGNED_SHORT : i.UNSIGNED_INT;
			o === 2 || o === 4 && this.canUseUInt32ElementIndex ? a.instanced ? i.drawElementsInstanced(e, t || a.indexBuffer.data.length, s, (n || 0) * o, r || 1) : i.drawElements(e, t || a.indexBuffer.data.length, s, (n || 0) * o) : console.warn("unsupported index buffer type: uint32");
		} else a.instanced ? i.drawArraysInstanced(e, n, t || a.getSize(), r || 1) : i.drawArrays(e, n, t || a.getSize());
		return this;
	}, e.prototype.unbind = function() {
		this.gl.bindVertexArray(null), this._activeVao = null, this._activeGeometry = null;
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), ac = function() {
	function e(e) {
		e === void 0 && (e = null), this.type = L.NONE, this.autoDetect = !0, this.maskObject = e || null, this.pooled = !1, this.isMaskData = !0, this.resolution = null, this.multisample = B.FILTER_MULTISAMPLE, this.enabled = !0, this.colorMask = 15, this._filters = null, this._stencilCounter = 0, this._scissorCounter = 0, this._scissorRect = null, this._scissorRectLocal = null, this._colorMask = 15, this._target = null;
	}
	return Object.defineProperty(e.prototype, "filter", {
		get: function() {
			return this._filters ? this._filters[0] : null;
		},
		set: function(e) {
			e ? this._filters ? this._filters[0] = e : this._filters = [e] : this._filters = null;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.reset = function() {
		this.pooled && (this.maskObject = null, this.type = L.NONE, this.autoDetect = !0), this._target = null, this._scissorRectLocal = null;
	}, e.prototype.copyCountersOrReset = function(e) {
		e ? (this._stencilCounter = e._stencilCounter, this._scissorCounter = e._scissorCounter, this._scissorRect = e._scissorRect) : (this._stencilCounter = 0, this._scissorCounter = 0, this._scissorRect = null);
	}, e;
}();
function oc(e, t, n) {
	var r = e.createShader(t);
	return e.shaderSource(r, n), e.compileShader(r), r;
}
function sc(e, t) {
	var n = e.getShaderSource(t).split("\n").map(function(e, t) {
		return t + ": " + e;
	}), r = e.getShaderInfoLog(t), i = r.split("\n"), a = {}, o = i.map(function(e) {
		return parseFloat(e.replace(/^ERROR\: 0\:([\d]+)\:.*$/, "$1"));
	}).filter(function(e) {
		return e && !a[e] ? (a[e] = !0, !0) : !1;
	}), s = [""];
	o.forEach(function(e) {
		n[e - 1] = "%c" + n[e - 1] + "%c", s.push("background: #FF0000; color:#FFFFFF; font-size: 10px", "font-size: 10px");
	}), s[0] = n.join("\n"), console.error(r), console.groupCollapsed("click to view full shader code"), console.warn.apply(console, s), console.groupEnd();
}
function cc(e) {
	for (var t = Array(e), n = 0; n < t.length; n++) t[n] = !1;
	return t;
}
function lc(e, t) {
	switch (e) {
		case "float": return 0;
		case "vec2": return new Float32Array(2 * t);
		case "vec3": return new Float32Array(3 * t);
		case "vec4": return new Float32Array(4 * t);
		case "int":
		case "uint":
		case "sampler2D":
		case "sampler2DArray": return 0;
		case "ivec2": return new Int32Array(2 * t);
		case "ivec3": return new Int32Array(3 * t);
		case "ivec4": return new Int32Array(4 * t);
		case "uvec2": return new Uint32Array(2 * t);
		case "uvec3": return new Uint32Array(3 * t);
		case "uvec4": return new Uint32Array(4 * t);
		case "bool": return !1;
		case "bvec2": return cc(2 * t);
		case "bvec3": return cc(3 * t);
		case "bvec4": return cc(4 * t);
		case "mat2": return new Float32Array([
			1,
			0,
			0,
			1
		]);
		case "mat3": return new Float32Array([
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		]);
		case "mat4": return new Float32Array([
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		]);
	}
	return null;
}
var uc = {}, dc = uc, fc;
function pc(e, t, n) {
	if (e.substring(0, 9) !== "precision") {
		var r = t;
		return t === I.HIGH && n !== I.HIGH && (r = I.MEDIUM), "precision " + r + " float;\n" + e;
	}
	return n !== I.HIGH && e.substring(0, 15) === "precision highp" ? e.replace("precision highp", "precision mediump") : e;
}
var mc = {
	float: 1,
	vec2: 2,
	vec3: 3,
	vec4: 4,
	int: 1,
	ivec2: 2,
	ivec3: 3,
	ivec4: 4,
	uint: 1,
	uvec2: 2,
	uvec3: 3,
	uvec4: 4,
	bool: 1,
	bvec2: 2,
	bvec3: 3,
	bvec4: 4,
	mat2: 4,
	mat3: 9,
	mat4: 16,
	sampler2D: 1
};
function hc(e) {
	return mc[e];
}
var gc = null, _c = {
	FLOAT: "float",
	FLOAT_VEC2: "vec2",
	FLOAT_VEC3: "vec3",
	FLOAT_VEC4: "vec4",
	INT: "int",
	INT_VEC2: "ivec2",
	INT_VEC3: "ivec3",
	INT_VEC4: "ivec4",
	UNSIGNED_INT: "uint",
	UNSIGNED_INT_VEC2: "uvec2",
	UNSIGNED_INT_VEC3: "uvec3",
	UNSIGNED_INT_VEC4: "uvec4",
	BOOL: "bool",
	BOOL_VEC2: "bvec2",
	BOOL_VEC3: "bvec3",
	BOOL_VEC4: "bvec4",
	FLOAT_MAT2: "mat2",
	FLOAT_MAT3: "mat3",
	FLOAT_MAT4: "mat4",
	SAMPLER_2D: "sampler2D",
	INT_SAMPLER_2D: "sampler2D",
	UNSIGNED_INT_SAMPLER_2D: "sampler2D",
	SAMPLER_CUBE: "samplerCube",
	INT_SAMPLER_CUBE: "samplerCube",
	UNSIGNED_INT_SAMPLER_CUBE: "samplerCube",
	SAMPLER_2D_ARRAY: "sampler2DArray",
	INT_SAMPLER_2D_ARRAY: "sampler2DArray",
	UNSIGNED_INT_SAMPLER_2D_ARRAY: "sampler2DArray"
};
function el(e, t) {
	if (!gc) {
		var n = Object.keys(_c);
		gc = {};
		for (var r = 0; r < n.length; ++r) {
			var i = n[r];
			gc[e[i]] = _c[i];
		}
	}
	return gc[t];
}
var tl = [
	{
		test: function(e) {
			return e.type === "float" && e.size === 1 && !e.isArray;
		},
		code: function(e) {
			return "\n            if(uv[\"" + e + "\"] !== ud[\"" + e + "\"].value)\n            {\n                ud[\"" + e + "\"].value = uv[\"" + e + "\"]\n                gl.uniform1f(ud[\"" + e + "\"].location, uv[\"" + e + "\"])\n            }\n            ";
		}
	},
	{
		test: function(e, t) {
			return (e.type === "sampler2D" || e.type === "samplerCube" || e.type === "sampler2DArray") && e.size === 1 && !e.isArray && (t == null || t.castToBaseTexture !== void 0);
		},
		code: function(e) {
			return "t = syncData.textureCount++;\n\n            renderer.texture.bind(uv[\"" + e + "\"], t);\n\n            if(ud[\"" + e + "\"].value !== t)\n            {\n                ud[\"" + e + "\"].value = t;\n                gl.uniform1i(ud[\"" + e + "\"].location, t);\n; // eslint-disable-line max-len\n            }";
		}
	},
	{
		test: function(e, t) {
			return e.type === "mat3" && e.size === 1 && !e.isArray && t.a !== void 0;
		},
		code: function(e) {
			return "\n            gl.uniformMatrix3fv(ud[\"" + e + "\"].location, false, uv[\"" + e + "\"].toArray(true));\n            ";
		},
		codeUbo: function(e) {
			return "\n                var " + e + "_matrix = uv." + e + ".toArray(true);\n\n                data[offset] = " + e + "_matrix[0];\n                data[offset+1] = " + e + "_matrix[1];\n                data[offset+2] = " + e + "_matrix[2];\n        \n                data[offset + 4] = " + e + "_matrix[3];\n                data[offset + 5] = " + e + "_matrix[4];\n                data[offset + 6] = " + e + "_matrix[5];\n        \n                data[offset + 8] = " + e + "_matrix[6];\n                data[offset + 9] = " + e + "_matrix[7];\n                data[offset + 10] = " + e + "_matrix[8];\n            ";
		}
	},
	{
		test: function(e, t) {
			return e.type === "vec2" && e.size === 1 && !e.isArray && t.x !== void 0;
		},
		code: function(e) {
			return "\n                cv = ud[\"" + e + "\"].value;\n                v = uv[\"" + e + "\"];\n\n                if(cv[0] !== v.x || cv[1] !== v.y)\n                {\n                    cv[0] = v.x;\n                    cv[1] = v.y;\n                    gl.uniform2f(ud[\"" + e + "\"].location, v.x, v.y);\n                }";
		},
		codeUbo: function(e) {
			return "\n                v = uv." + e + ";\n\n                data[offset] = v.x;\n                data[offset+1] = v.y;\n            ";
		}
	},
	{
		test: function(e) {
			return e.type === "vec2" && e.size === 1 && !e.isArray;
		},
		code: function(e) {
			return "\n                cv = ud[\"" + e + "\"].value;\n                v = uv[\"" + e + "\"];\n\n                if(cv[0] !== v[0] || cv[1] !== v[1])\n                {\n                    cv[0] = v[0];\n                    cv[1] = v[1];\n                    gl.uniform2f(ud[\"" + e + "\"].location, v[0], v[1]);\n                }\n            ";
		}
	},
	{
		test: function(e, t) {
			return e.type === "vec4" && e.size === 1 && !e.isArray && t.width !== void 0;
		},
		code: function(e) {
			return "\n                cv = ud[\"" + e + "\"].value;\n                v = uv[\"" + e + "\"];\n\n                if(cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.width || cv[3] !== v.height)\n                {\n                    cv[0] = v.x;\n                    cv[1] = v.y;\n                    cv[2] = v.width;\n                    cv[3] = v.height;\n                    gl.uniform4f(ud[\"" + e + "\"].location, v.x, v.y, v.width, v.height)\n                }";
		},
		codeUbo: function(e) {
			return "\n                    v = uv." + e + ";\n\n                    data[offset] = v.x;\n                    data[offset+1] = v.y;\n                    data[offset+2] = v.width;\n                    data[offset+3] = v.height;\n                ";
		}
	},
	{
		test: function(e) {
			return e.type === "vec4" && e.size === 1 && !e.isArray;
		},
		code: function(e) {
			return "\n                cv = ud[\"" + e + "\"].value;\n                v = uv[\"" + e + "\"];\n\n                if(cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3])\n                {\n                    cv[0] = v[0];\n                    cv[1] = v[1];\n                    cv[2] = v[2];\n                    cv[3] = v[3];\n\n                    gl.uniform4f(ud[\"" + e + "\"].location, v[0], v[1], v[2], v[3])\n                }";
		}
	}
], nl = {
	float: "\n    if (cv !== v)\n    {\n        cu.value = v;\n        gl.uniform1f(location, v);\n    }",
	vec2: "\n    if (cv[0] !== v[0] || cv[1] !== v[1])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n\n        gl.uniform2f(location, v[0], v[1])\n    }",
	vec3: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n\n        gl.uniform3f(location, v[0], v[1], v[2])\n    }",
	vec4: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n        cv[3] = v[3];\n\n        gl.uniform4f(location, v[0], v[1], v[2], v[3]);\n    }",
	int: "\n    if (cv !== v)\n    {\n        cu.value = v;\n\n        gl.uniform1i(location, v);\n    }",
	ivec2: "\n    if (cv[0] !== v[0] || cv[1] !== v[1])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n\n        gl.uniform2i(location, v[0], v[1]);\n    }",
	ivec3: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n\n        gl.uniform3i(location, v[0], v[1], v[2]);\n    }",
	ivec4: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n        cv[3] = v[3];\n\n        gl.uniform4i(location, v[0], v[1], v[2], v[3]);\n    }",
	uint: "\n    if (cv !== v)\n    {\n        cu.value = v;\n\n        gl.uniform1ui(location, v);\n    }",
	uvec2: "\n    if (cv[0] !== v[0] || cv[1] !== v[1])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n\n        gl.uniform2ui(location, v[0], v[1]);\n    }",
	uvec3: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n\n        gl.uniform3ui(location, v[0], v[1], v[2]);\n    }",
	uvec4: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n        cv[3] = v[3];\n\n        gl.uniform4ui(location, v[0], v[1], v[2], v[3]);\n    }",
	bool: "\n    if (cv !== v)\n    {\n        cu.value = v;\n        gl.uniform1i(location, v);\n    }",
	bvec2: "\n    if (cv[0] != v[0] || cv[1] != v[1])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n\n        gl.uniform2i(location, v[0], v[1]);\n    }",
	bvec3: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n\n        gl.uniform3i(location, v[0], v[1], v[2]);\n    }",
	bvec4: "\n    if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3])\n    {\n        cv[0] = v[0];\n        cv[1] = v[1];\n        cv[2] = v[2];\n        cv[3] = v[3];\n\n        gl.uniform4i(location, v[0], v[1], v[2], v[3]);\n    }",
	mat2: "gl.uniformMatrix2fv(location, false, v)",
	mat3: "gl.uniformMatrix3fv(location, false, v)",
	mat4: "gl.uniformMatrix4fv(location, false, v)",
	sampler2D: "\n    if (cv !== v)\n    {\n        cu.value = v;\n\n        gl.uniform1i(location, v);\n    }",
	samplerCube: "\n    if (cv !== v)\n    {\n        cu.value = v;\n\n        gl.uniform1i(location, v);\n    }",
	sampler2DArray: "\n    if (cv !== v)\n    {\n        cu.value = v;\n\n        gl.uniform1i(location, v);\n    }"
}, rl = {
	float: "gl.uniform1fv(location, v)",
	vec2: "gl.uniform2fv(location, v)",
	vec3: "gl.uniform3fv(location, v)",
	vec4: "gl.uniform4fv(location, v)",
	mat4: "gl.uniformMatrix4fv(location, false, v)",
	mat3: "gl.uniformMatrix3fv(location, false, v)",
	mat2: "gl.uniformMatrix2fv(location, false, v)",
	int: "gl.uniform1iv(location, v)",
	ivec2: "gl.uniform2iv(location, v)",
	ivec3: "gl.uniform3iv(location, v)",
	ivec4: "gl.uniform4iv(location, v)",
	uint: "gl.uniform1uiv(location, v)",
	uvec2: "gl.uniform2uiv(location, v)",
	uvec3: "gl.uniform3uiv(location, v)",
	uvec4: "gl.uniform4uiv(location, v)",
	bool: "gl.uniform1iv(location, v)",
	bvec2: "gl.uniform2iv(location, v)",
	bvec3: "gl.uniform3iv(location, v)",
	bvec4: "gl.uniform4iv(location, v)",
	sampler2D: "gl.uniform1iv(location, v)",
	samplerCube: "gl.uniform1iv(location, v)",
	sampler2DArray: "gl.uniform1iv(location, v)"
}, il = "precision mediump float;\nvoid main(void){\nfloat test = 0.1;\n%forloop%\ngl_FragColor = vec4(0.0);\n}";
function al(e) {
	for (var t = "", n = 0; n < e; ++n) n > 0 && (t += "\nelse "), n < e - 1 && (t += "if(test == " + n + ".0){}");
	return t;
}
var ol, sl = "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\n\nvoid main(void){\n   gl_FragColor *= texture2D(uSampler, vTextureCoord);\n}", cl = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void){\n   gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n   vTextureCoord = aTextureCoord;\n}\n", ll = 0, ul = {}, dl = function() {
	function e(t, n, r) {
		r === void 0 && (r = "pixi-shader"), this.id = ll++, this.vertexSrc = t || e.defaultVertexSrc, this.fragmentSrc = n || e.defaultFragmentSrc, this.vertexSrc = this.vertexSrc.trim(), this.fragmentSrc = this.fragmentSrc.trim(), this.vertexSrc.substring(0, 8) !== "#version" && (r = r.replace(/\s+/g, "-"), ul[r] ? (ul[r]++, r += "-" + ul[r]) : ul[r] = 1, this.vertexSrc = "#define SHADER_NAME " + r + "\n" + this.vertexSrc, this.fragmentSrc = "#define SHADER_NAME " + r + "\n" + this.fragmentSrc, this.vertexSrc = pc(this.vertexSrc, B.PRECISION_VERTEX, I.HIGH), this.fragmentSrc = pc(this.fragmentSrc, B.PRECISION_FRAGMENT, function() {
			if (!fc) {
				fc = I.MEDIUM;
				var e = function() {
					if (dc === uc || dc && dc.isContextLost()) {
						var e = B.ADAPTER.createCanvas(), t = void 0;
						B.PREFER_ENV >= j.WEBGL2 && (t = e.getContext("webgl2", {})), t || ((t = e.getContext("webgl", {}) || e.getContext("experimental-webgl", {})) ? t.getExtension("WEBGL_draw_buffers") : t = null), dc = t;
					}
					return dc;
				}();
				e && e.getShaderPrecisionFormat && (fc = e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision ? I.HIGH : I.MEDIUM);
			}
			return fc;
		}())), this.glPrograms = {}, this.syncUniforms = null;
	}
	return Object.defineProperty(e, "defaultVertexSrc", {
		get: function() {
			return cl;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "defaultFragmentSrc", {
		get: function() {
			return sl;
		},
		enumerable: !1,
		configurable: !0
	}), e.from = function(t, n, r) {
		var i = t + n, a = ir[i];
		return a || (ir[i] = a = new e(t, n, r)), a;
	}, e;
}(), fl = function() {
	function e(e, t) {
		this.uniformBindCount = 0, this.program = e, this.uniformGroup = t ? t instanceof ls ? t : new ls(t) : new ls({}), this.disposeRunner = new ra("disposeShader");
	}
	return e.prototype.checkUniformExists = function(e, t) {
		if (t.uniforms[e]) return !0;
		for (var n in t.uniforms) {
			var r = t.uniforms[n];
			if (r.group && this.checkUniformExists(e, r)) return !0;
		}
		return !1;
	}, e.prototype.destroy = function() {
		this.uniformGroup = null, this.disposeRunner.emit(this), this.disposeRunner.destroy();
	}, Object.defineProperty(e.prototype, "uniforms", {
		get: function() {
			return this.uniformGroup.uniforms;
		},
		enumerable: !1,
		configurable: !0
	}), e.from = function(t, n, r) {
		return new e(dl.from(t, n), r);
	}, e;
}(), pl = 0, ml = 1, hl = 2, gl = 3, _l = 4, eu = 5, tu = function() {
	function e() {
		this.data = 0, this.blendMode = N.NORMAL, this.polygonOffset = 0, this.blend = !0, this.depthMask = !0;
	}
	return Object.defineProperty(e.prototype, "blend", {
		get: function() {
			return !!(this.data & 1 << pl);
		},
		set: function(e) {
			!!(this.data & 1 << pl) !== e && (this.data ^= 1 << pl);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "offsets", {
		get: function() {
			return !!(this.data & 1 << ml);
		},
		set: function(e) {
			!!(this.data & 1 << ml) !== e && (this.data ^= 1 << ml);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "culling", {
		get: function() {
			return !!(this.data & 1 << hl);
		},
		set: function(e) {
			!!(this.data & 1 << hl) !== e && (this.data ^= 1 << hl);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "depthTest", {
		get: function() {
			return !!(this.data & 1 << gl);
		},
		set: function(e) {
			!!(this.data & 1 << gl) !== e && (this.data ^= 1 << gl);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "depthMask", {
		get: function() {
			return !!(this.data & 1 << eu);
		},
		set: function(e) {
			!!(this.data & 1 << eu) !== e && (this.data ^= 1 << eu);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "clockwiseFrontFace", {
		get: function() {
			return !!(this.data & 1 << _l);
		},
		set: function(e) {
			!!(this.data & 1 << _l) !== e && (this.data ^= 1 << _l);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "blendMode", {
		get: function() {
			return this._blendMode;
		},
		set: function(e) {
			this.blend = e !== N.NONE, this._blendMode = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "polygonOffset", {
		get: function() {
			return this._polygonOffset;
		},
		set: function(e) {
			this.offsets = !!e, this._polygonOffset = e;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.toString = function() {
		return "[@pixi/core:State blendMode=" + this.blendMode + " clockwiseFrontFace=" + this.clockwiseFrontFace + " culling=" + this.culling + " depthMask=" + this.depthMask + " polygonOffset=" + this.polygonOffset + "]";
	}, e.for2d = function() {
		var t = new e();
		return t.depthTest = !1, t.blend = !0, t;
	}, e;
}(), nu = "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\n\nvoid main(void){\n   gl_FragColor = texture2D(uSampler, vTextureCoord);\n}\n", ru = "attribute vec2 aVertexPosition;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{\n    vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n    return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n}\n\nvec2 filterTextureCoord( void )\n{\n    return aVertexPosition * (outputFrame.zw * inputSize.zw);\n}\n\nvoid main(void)\n{\n    gl_Position = filterVertexPosition();\n    vTextureCoord = filterTextureCoord();\n}\n", iu = function(e) {
	function t(n, r, i) {
		var a = this, o = dl.from(n || t.defaultVertexSrc, r || t.defaultFragmentSrc);
		return a = e.call(this, o, i) || this, a.padding = 0, a.resolution = B.FILTER_RESOLUTION, a.multisample = B.FILTER_MULTISAMPLE, a.enabled = !0, a.autoFit = !0, a.state = new tu(), a;
	}
	return q(t, e), t.prototype.apply = function(e, t, n, r, i) {
		e.applyFilter(this, t, n, r);
	}, Object.defineProperty(t.prototype, "blendMode", {
		get: function() {
			return this.state.blendMode;
		},
		set: function(e) {
			this.state.blendMode = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "resolution", {
		get: function() {
			return this._resolution;
		},
		set: function(e) {
			this._resolution = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t, "defaultVertexSrc", {
		get: function() {
			return ru;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t, "defaultFragmentSrc", {
		get: function() {
			return nu;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(fl), au = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\nuniform mat3 otherMatrix;\n\nvarying vec2 vMaskCoord;\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n\n    vTextureCoord = aTextureCoord;\n    vMaskCoord = ( otherMatrix * vec3( aTextureCoord, 1.0)  ).xy;\n}\n", ou = "varying vec2 vMaskCoord;\nvarying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform sampler2D mask;\nuniform float alpha;\nuniform float npmAlpha;\nuniform vec4 maskClamp;\n\nvoid main(void)\n{\n    float clip = step(3.5,\n        step(maskClamp.x, vMaskCoord.x) +\n        step(maskClamp.y, vMaskCoord.y) +\n        step(vMaskCoord.x, maskClamp.z) +\n        step(vMaskCoord.y, maskClamp.w));\n\n    vec4 original = texture2D(uSampler, vTextureCoord);\n    vec4 masky = texture2D(mask, vMaskCoord);\n    float alphaMul = 1.0 - npmAlpha * (1.0 - masky.a);\n\n    original *= (alphaMul * masky.r * alpha * clip);\n\n    gl_FragColor = original;\n}\n", su = new U(), cu = function() {
	function e(e, t) {
		this._texture = e, this.mapCoord = new U(), this.uClampFrame = /* @__PURE__ */ new Float32Array(4), this.uClampOffset = /* @__PURE__ */ new Float32Array(2), this._textureID = -1, this._updateID = 0, this.clampOffset = 0, this.clampMargin = t === void 0 ? .5 : t, this.isSimple = !1;
	}
	return Object.defineProperty(e.prototype, "texture", {
		get: function() {
			return this._texture;
		},
		set: function(e) {
			this._texture = e, this._textureID = -1;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.multiplyUvs = function(e, t) {
		t === void 0 && (t = e);
		for (var n = this.mapCoord, r = 0; r < e.length; r += 2) {
			var i = e[r], a = e[r + 1];
			t[r] = i * n.a + a * n.c + n.tx, t[r + 1] = i * n.b + a * n.d + n.ty;
		}
		return t;
	}, e.prototype.update = function(e) {
		var t = this._texture;
		if (!t || !t.valid || !e && this._textureID === t._updateID) return !1;
		this._textureID = t._updateID, this._updateID++;
		var n = t._uvs;
		this.mapCoord.set(n.x1 - n.x0, n.y1 - n.y0, n.x3 - n.x0, n.y3 - n.y0, n.x0, n.y0);
		var r = t.orig, i = t.trim;
		i && (su.set(r.width / i.width, 0, 0, r.height / i.height, -i.x / i.width, -i.y / i.height), this.mapCoord.append(su));
		var a = t.baseTexture, o = this.uClampFrame, s = this.clampMargin / a.resolution, c = this.clampOffset;
		return o[0] = (t._frame.x + s + c) / a.width, o[1] = (t._frame.y + s + c) / a.height, o[2] = (t._frame.x + t._frame.width - s + c) / a.width, o[3] = (t._frame.y + t._frame.height - s + c) / a.height, this.uClampOffset[0] = c / a.realWidth, this.uClampOffset[1] = c / a.realHeight, this.isSimple = t._frame.width === a.width && t._frame.height === a.height && t.rotate === 0, !0;
	}, e;
}(), lu = function(e) {
	function t(t, n, r) {
		var i = this, a = null;
		return typeof t != "string" && n === void 0 && r === void 0 && (a = t, r = n = t = void 0), i = e.call(this, t || au, n || ou, r) || this, i.maskSprite = a, i.maskMatrix = new U(), i;
	}
	return q(t, e), Object.defineProperty(t.prototype, "maskSprite", {
		get: function() {
			return this._maskSprite;
		},
		set: function(e) {
			this._maskSprite = e, this._maskSprite && (this._maskSprite.renderable = !1);
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.apply = function(e, t, n, r) {
		var i = this._maskSprite, a = i._texture;
		a.valid && (a.uvMatrix ||= new cu(a, 0), a.uvMatrix.update(), this.uniforms.npmAlpha = +!a.baseTexture.alphaMode, this.uniforms.mask = a, this.uniforms.otherMatrix = e.calculateSpriteMatrix(this.maskMatrix, i).prepend(a.uvMatrix.mapCoord), this.uniforms.alpha = i.worldAlpha, this.uniforms.maskClamp = a.uvMatrix.uClampFrame, e.applyFilter(this, t, n, r));
	}, t;
}(iu), uu = function() {
	function e(e) {
		this.renderer = e, this.enableScissor = !0, this.alphaMaskPool = [], this.maskDataPool = [], this.maskStack = [], this.alphaMaskIndex = 0;
	}
	return e.prototype.setMaskStack = function(e) {
		this.maskStack = e, this.renderer.scissor.setMaskStack(e), this.renderer.stencil.setMaskStack(e);
	}, e.prototype.push = function(e, t) {
		var n = t;
		if (!n.isMaskData) {
			var r = this.maskDataPool.pop() || new ac();
			r.pooled = !0, r.maskObject = t, n = r;
		}
		var i = this.maskStack.length === 0 ? null : this.maskStack[this.maskStack.length - 1];
		if (n.copyCountersOrReset(i), n._colorMask = i ? i._colorMask : 15, n.autoDetect && this.detect(n), n._target = e, n.type !== L.SPRITE && this.maskStack.push(n), n.enabled) switch (n.type) {
			case L.SCISSOR:
				this.renderer.scissor.push(n);
				break;
			case L.STENCIL:
				this.renderer.stencil.push(n);
				break;
			case L.SPRITE:
				n.copyCountersOrReset(null), this.pushSpriteMask(n);
				break;
			case L.COLOR: this.pushColorMask(n);
		}
		n.type === L.SPRITE && this.maskStack.push(n);
	}, e.prototype.pop = function(e) {
		var t = this.maskStack.pop();
		if (t && t._target === e) {
			if (t.enabled) switch (t.type) {
				case L.SCISSOR:
					this.renderer.scissor.pop(t);
					break;
				case L.STENCIL:
					this.renderer.stencil.pop(t.maskObject);
					break;
				case L.SPRITE:
					this.popSpriteMask(t);
					break;
				case L.COLOR: this.popColorMask(t);
			}
			if (t.reset(), t.pooled && this.maskDataPool.push(t), this.maskStack.length !== 0) {
				var n = this.maskStack[this.maskStack.length - 1];
				n.type === L.SPRITE && n._filters && (n._filters[0].maskSprite = n.maskObject);
			}
		}
	}, e.prototype.detect = function(e) {
		var t = e.maskObject;
		e.type = t ? t.isSprite ? L.SPRITE : this.enableScissor && this.renderer.scissor.testScissor(e) ? L.SCISSOR : L.STENCIL : L.COLOR;
	}, e.prototype.pushSpriteMask = function(e) {
		var t = e.maskObject, n = e._target, r = e._filters;
		r || (r = this.alphaMaskPool[this.alphaMaskIndex], r ||= this.alphaMaskPool[this.alphaMaskIndex] = [new lu()]);
		var i = this.renderer, a = i.renderTexture, o, s;
		if (a.current) {
			var c = a.current;
			o = e.resolution || c.resolution, s = e.multisample ?? c.multisample;
		} else o = e.resolution || i.resolution, s = e.multisample ?? i.multisample;
		r[0].resolution = o, r[0].multisample = s, r[0].maskSprite = t;
		var l = n.filterArea;
		n.filterArea = t.getBounds(!0), i.filter.push(n, r), n.filterArea = l, e._filters || this.alphaMaskIndex++;
	}, e.prototype.popSpriteMask = function(e) {
		this.renderer.filter.pop(), e._filters ? e._filters[0].maskSprite = null : (this.alphaMaskIndex--, this.alphaMaskPool[this.alphaMaskIndex][0].maskSprite = null);
	}, e.prototype.pushColorMask = function(e) {
		var t = e._colorMask, n = e._colorMask = t & e.colorMask;
		n !== t && this.renderer.gl.colorMask(!!(n & 1), !!(n & 2), !!(n & 4), !!(n & 8));
	}, e.prototype.popColorMask = function(e) {
		var t = e._colorMask, n = this.maskStack.length > 0 ? this.maskStack[this.maskStack.length - 1]._colorMask : 15;
		n !== t && this.renderer.gl.colorMask(!!(n & 1), !!(n & 2), !!(n & 4), !!(n & 8));
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), du = function() {
	function e(e) {
		this.renderer = e, this.maskStack = [], this.glConst = 0;
	}
	return e.prototype.getStackLength = function() {
		return this.maskStack.length;
	}, e.prototype.setMaskStack = function(e) {
		var t = this.renderer.gl, n = this.getStackLength();
		this.maskStack = e;
		var r = this.getStackLength();
		r !== n && (r === 0 ? t.disable(this.glConst) : (t.enable(this.glConst), this._useCurrent()));
	}, e.prototype._useCurrent = function() {}, e.prototype.destroy = function() {
		this.renderer = null, this.maskStack = null;
	}, e;
}(), fu = new U(), pu = [], mu = function(e) {
	function t(t) {
		var n = e.call(this, t) || this;
		return n.glConst = B.ADAPTER.getWebGLRenderingContext().SCISSOR_TEST, n;
	}
	return q(t, e), t.prototype.getStackLength = function() {
		var e = this.maskStack[this.maskStack.length - 1];
		return e ? e._scissorCounter : 0;
	}, t.prototype.calcScissorRect = function(e) {
		if (!e._scissorRectLocal) {
			var t = e._scissorRect, n = e.maskObject, r = this.renderer, i = r.renderTexture, a = n.getBounds(!0, pu.pop() ?? new H());
			this.roundFrameToPixels(a, i.current ? i.current.resolution : r.resolution, i.sourceFrame, i.destinationFrame, r.projection.transform), t && a.fit(t), e._scissorRectLocal = a;
		}
	}, t.isMatrixRotated = function(e) {
		if (!e) return !1;
		var t = e.a, n = e.b, r = e.c, i = e.d;
		return (Math.abs(n) > 1e-4 || Math.abs(r) > 1e-4) && (Math.abs(t) > 1e-4 || Math.abs(i) > 1e-4);
	}, t.prototype.testScissor = function(e) {
		var n = e.maskObject;
		if (!n.isFastRect || !n.isFastRect() || t.isMatrixRotated(n.worldTransform) || t.isMatrixRotated(this.renderer.projection.transform)) return !1;
		this.calcScissorRect(e);
		var r = e._scissorRectLocal;
		return r.width > 0 && r.height > 0;
	}, t.prototype.roundFrameToPixels = function(e, n, r, i, a) {
		t.isMatrixRotated(a) || ((a = a ? fu.copyFrom(a) : fu.identity()).translate(-r.x, -r.y).scale(i.width / r.width, i.height / r.height).translate(i.x, i.y), this.renderer.filter.transformAABB(a, e), e.fit(i), e.x = Math.round(e.x * n), e.y = Math.round(e.y * n), e.width = Math.round(e.width * n), e.height = Math.round(e.height * n));
	}, t.prototype.push = function(e) {
		e._scissorRectLocal || this.calcScissorRect(e);
		var t = this.renderer.gl;
		e._scissorRect || t.enable(t.SCISSOR_TEST), e._scissorCounter++, e._scissorRect = e._scissorRectLocal, this._useCurrent();
	}, t.prototype.pop = function(e) {
		var t = this.renderer.gl;
		e && pu.push(e._scissorRectLocal), this.getStackLength() > 0 ? this._useCurrent() : t.disable(t.SCISSOR_TEST);
	}, t.prototype._useCurrent = function() {
		var e = this.maskStack[this.maskStack.length - 1]._scissorRect, t = this.renderer.renderTexture.current ? e.y : this.renderer.height - e.height - e.y;
		this.renderer.gl.scissor(e.x, t, e.width, e.height);
	}, t;
}(du), hu = function(e) {
	function t(t) {
		var n = e.call(this, t) || this;
		return n.glConst = B.ADAPTER.getWebGLRenderingContext().STENCIL_TEST, n;
	}
	return q(t, e), t.prototype.getStackLength = function() {
		var e = this.maskStack[this.maskStack.length - 1];
		return e ? e._stencilCounter : 0;
	}, t.prototype.push = function(e) {
		var t = e.maskObject, n = this.renderer.gl, r = e._stencilCounter;
		r === 0 && (this.renderer.framebuffer.forceStencil(), n.clearStencil(0), n.clear(n.STENCIL_BUFFER_BIT), n.enable(n.STENCIL_TEST)), e._stencilCounter++;
		var i = e._colorMask;
		i !== 0 && (e._colorMask = 0, n.colorMask(!1, !1, !1, !1)), n.stencilFunc(n.EQUAL, r, 0xffffffff), n.stencilOp(n.KEEP, n.KEEP, n.INCR), t.renderable = !0, t.render(this.renderer), this.renderer.batch.flush(), t.renderable = !1, i !== 0 && (e._colorMask = i, n.colorMask(!!(i & 1), !!(i & 2), !!(i & 4), !!(i & 8))), this._useCurrent();
	}, t.prototype.pop = function(e) {
		var t = this.renderer.gl;
		if (this.getStackLength() === 0) t.disable(t.STENCIL_TEST);
		else {
			var n = this.maskStack.length === 0 ? null : this.maskStack[this.maskStack.length - 1], r = n ? n._colorMask : 15;
			r !== 0 && (n._colorMask = 0, t.colorMask(!1, !1, !1, !1)), t.stencilOp(t.KEEP, t.KEEP, t.DECR), e.renderable = !0, e.render(this.renderer), this.renderer.batch.flush(), e.renderable = !1, r !== 0 && (n._colorMask = r, t.colorMask(!!(r & 1), !!(r & 2), !!(r & 4), !!(r & 8))), this._useCurrent();
		}
	}, t.prototype._useCurrent = function() {
		var e = this.renderer.gl;
		e.stencilFunc(e.EQUAL, this.getStackLength(), 0xffffffff), e.stencilOp(e.KEEP, e.KEEP, e.KEEP);
	}, t;
}(du), gu = function() {
	function e(e) {
		this.renderer = e, this.destinationFrame = null, this.sourceFrame = null, this.defaultFrame = null, this.projectionMatrix = new U(), this.transform = null;
	}
	return e.prototype.update = function(e, t, n, r) {
		this.destinationFrame = e || this.destinationFrame || this.defaultFrame, this.sourceFrame = t || this.sourceFrame || e, this.calculateProjection(this.destinationFrame, this.sourceFrame, n, r), this.transform && this.projectionMatrix.append(this.transform);
		var i = this.renderer;
		i.globalUniforms.uniforms.projectionMatrix = this.projectionMatrix, i.globalUniforms.update(), i.shader.shader && i.shader.syncUniformGroup(i.shader.shader.uniforms.globals);
	}, e.prototype.calculateProjection = function(e, t, n, r) {
		var i = this.projectionMatrix, a = r ? -1 : 1;
		i.identity(), i.a = 1 / t.width * 2, i.d = a * (1 / t.height * 2), i.tx = -1 - t.x * i.a, i.ty = -a - t.y * i.d;
	}, e.prototype.setTransform = function(e) {}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), _u = new H(), ed = new H(), td = function() {
	function e(e) {
		this.renderer = e, this.clearColor = e._backgroundColorRgba, this.defaultMaskStack = [], this.current = null, this.sourceFrame = new H(), this.destinationFrame = new H(), this.viewportFrame = new H();
	}
	return e.prototype.bind = function(e, t, n) {
		e === void 0 && (e = null);
		var r = this.renderer;
		this.current = e;
		var i, a, o;
		e ? (i = e.baseTexture, o = i.resolution, t ||= (_u.width = e.frame.width, _u.height = e.frame.height, _u), n ||= (ed.x = e.frame.x, ed.y = e.frame.y, ed.width = t.width, ed.height = t.height, ed), a = i.framebuffer) : (o = r.resolution, t ||= (_u.width = r.screen.width, _u.height = r.screen.height, _u), n || (n = _u, n.width = t.width, n.height = t.height));
		var s = this.viewportFrame;
		s.x = n.x * o, s.y = n.y * o, s.width = n.width * o, s.height = n.height * o, e || (s.y = r.view.height - (s.y + s.height)), s.ceil(), this.renderer.framebuffer.bind(a, s), this.renderer.projection.update(n, t, o, !a), e ? this.renderer.mask.setMaskStack(i.maskStack) : this.renderer.mask.setMaskStack(this.defaultMaskStack), this.sourceFrame.copyFrom(t), this.destinationFrame.copyFrom(n);
	}, e.prototype.clear = function(e, t) {
		this.current ? e ||= this.current.baseTexture.clearColor : e ||= this.clearColor;
		var n = this.destinationFrame, r = this.current ? this.current.baseTexture : this.renderer.screen, i = n.width !== r.width || n.height !== r.height;
		if (i) {
			var a = this.viewportFrame, o = a.x, s = a.y, c = a.width, l = a.height;
			o = Math.round(o), s = Math.round(s), c = Math.round(c), l = Math.round(l), this.renderer.gl.enable(this.renderer.gl.SCISSOR_TEST), this.renderer.gl.scissor(o, s, c, l);
		}
		this.renderer.framebuffer.clear(e[0], e[1], e[2], e[3], t), i && this.renderer.scissor.pop();
	}, e.prototype.resize = function() {
		this.bind(null);
	}, e.prototype.reset = function() {
		this.bind(null);
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}();
function nd(e, t, n, r, i) {
	n.buffer.update(i);
}
var rd = {
	float: "\n        data[offset] = v;\n    ",
	vec2: "\n        data[offset] = v[0];\n        data[offset+1] = v[1];\n    ",
	vec3: "\n        data[offset] = v[0];\n        data[offset+1] = v[1];\n        data[offset+2] = v[2];\n\n    ",
	vec4: "\n        data[offset] = v[0];\n        data[offset+1] = v[1];\n        data[offset+2] = v[2];\n        data[offset+3] = v[3];\n    ",
	mat2: "\n        data[offset] = v[0];\n        data[offset+1] = v[1];\n\n        data[offset+4] = v[2];\n        data[offset+5] = v[3];\n    ",
	mat3: "\n        data[offset] = v[0];\n        data[offset+1] = v[1];\n        data[offset+2] = v[2];\n\n        data[offset + 4] = v[3];\n        data[offset + 5] = v[4];\n        data[offset + 6] = v[5];\n\n        data[offset + 8] = v[6];\n        data[offset + 9] = v[7];\n        data[offset + 10] = v[8];\n    ",
	mat4: "\n        for(var i = 0; i < 16; i++)\n        {\n            data[offset + i] = v[i];\n        }\n    "
}, id = {
	float: 4,
	vec2: 8,
	vec3: 12,
	vec4: 16,
	int: 4,
	ivec2: 8,
	ivec3: 12,
	ivec4: 16,
	uint: 4,
	uvec2: 8,
	uvec3: 12,
	uvec4: 16,
	bool: 4,
	bvec2: 8,
	bvec3: 12,
	bvec4: 16,
	mat2: 32,
	mat3: 48,
	mat4: 64
};
function ad(e) {
	for (var t = e.map(function(e) {
		return {
			data: e,
			offset: 0,
			dataLen: 0,
			dirty: 0
		};
	}), n = 0, r = 0, i = 0, a = 0; a < t.length; a++) {
		var o = t[a];
		if (n = id[o.data.type], o.data.size > 1 && (n = Math.max(n, 16) * o.data.size), o.dataLen = n, r % n !== 0 && r < 16) {
			var s = r % n % 16;
			r += s, i += s;
		}
		r + n > 16 ? (i = Math.ceil(i / 16) * 16, o.offset = i, i += n, r = n) : (o.offset = i, r += n, i += n);
	}
	return i = Math.ceil(i / 16) * 16, {
		uboElements: t,
		size: i
	};
}
function od(e, t) {
	var n = [];
	for (var r in e) t[r] && n.push(t[r]);
	return n.sort(function(e, t) {
		return e.index - t.index;
	}), n;
}
var sd = function() {
	function e(e, t) {
		this.program = e, this.uniformData = t, this.uniformGroups = {}, this.uniformDirtyGroups = {}, this.uniformBufferBindings = {};
	}
	return e.prototype.destroy = function() {
		this.uniformData = null, this.uniformGroups = null, this.uniformDirtyGroups = null, this.uniformBufferBindings = null, this.program = null;
	}, e;
}(), cd = 0, ld = {
	textureCount: 0,
	uboCount: 0
}, ud = function() {
	function e(e) {
		this.destroyed = !1, this.renderer = e, this.systemCheck(), this.gl = null, this.shader = null, this.program = null, this.cache = {}, this._uboCache = {}, this.id = cd++;
	}
	return e.prototype.systemCheck = function() {
		if (!function() {
			if (typeof ol == "boolean") return ol;
			try {
				ol = Function("param1", "param2", "param3", "return param1[param2] === param3;")({ a: "b" }, "a", "b") === !0;
			} catch {
				ol = !1;
			}
			return ol;
		}()) throw Error("Current environment does not allow unsafe-eval, please use @pixi/unsafe-eval module to enable support.");
	}, e.prototype.contextChange = function(e) {
		this.gl = e, this.reset();
	}, e.prototype.bind = function(e, t) {
		e.disposeRunner.add(this), e.uniforms.globals = this.renderer.globalUniforms;
		var n = e.program, r = n.glPrograms[this.renderer.CONTEXT_UID] || this.generateProgram(e);
		return this.shader = e, this.program !== n && (this.program = n, this.gl.useProgram(r.program)), t || (ld.textureCount = 0, ld.uboCount = 0, this.syncUniformGroup(e.uniformGroup, ld)), r;
	}, e.prototype.setUniforms = function(e) {
		var t = this.shader.program, n = t.glPrograms[this.renderer.CONTEXT_UID];
		t.syncUniforms(n.uniformData, e, this.renderer);
	}, e.prototype.syncUniformGroup = function(e, t) {
		var n = this.getGlProgram();
		e.static && e.dirtyId === n.uniformDirtyGroups[e.id] || (n.uniformDirtyGroups[e.id] = e.dirtyId, this.syncUniforms(e, n, t));
	}, e.prototype.syncUniforms = function(e, t, n) {
		(e.syncUniforms[this.shader.program.id] || this.createSyncGroups(e))(t.uniformData, e.uniforms, this.renderer, n);
	}, e.prototype.createSyncGroups = function(e) {
		var t = this.getSignature(e, this.shader.program.uniformData, "u");
		return this.cache[t] || (this.cache[t] = function(e, t) {
			var n = ["\n        var v = null;\n        var cv = null;\n        var cu = null;\n        var t = 0;\n        var gl = renderer.gl;\n    "];
			for (var r in e.uniforms) {
				var i = t[r];
				if (!i) e.uniforms[r]?.group && (e.uniforms[r].ubo ? n.push("\n                        renderer.shader.syncUniformBufferGroup(uv." + r + ", '" + r + "');\n                    ") : n.push("\n                        renderer.shader.syncUniformGroup(uv." + r + ", syncData);\n                    "));
				else {
					for (var a = e.uniforms[r], o = !1, s = 0; s < tl.length; s++) if (tl[s].test(i, a)) {
						n.push(tl[s].code(r, a)), o = !0;
						break;
					}
					if (!o) {
						var c = (i.size === 1 && !i.isArray ? nl : rl)[i.type].replace("location", "ud[\"" + r + "\"].location");
						n.push("\n            cu = ud[\"" + r + "\"];\n            cv = cu.value;\n            v = uv[\"" + r + "\"];\n            " + c + ";");
					}
				}
			}
			return Function("ud", "uv", "renderer", "syncData", n.join("\n"));
		}(e, this.shader.program.uniformData)), e.syncUniforms[this.shader.program.id] = this.cache[t], e.syncUniforms[this.shader.program.id];
	}, e.prototype.syncUniformBufferGroup = function(e, t) {
		var n = this.getGlProgram();
		if (!e.static || e.dirtyId !== 0 || !n.uniformGroups[e.id]) {
			e.dirtyId = 0;
			var r = n.uniformGroups[e.id] || this.createSyncBufferGroup(e, n, t);
			e.buffer.update(), r(n.uniformData, e.uniforms, this.renderer, ld, e.buffer);
		}
		this.renderer.buffer.bindBufferBase(e.buffer, n.uniformBufferBindings[t]);
	}, e.prototype.createSyncBufferGroup = function(e, t, n) {
		var r = this.renderer.gl;
		this.renderer.buffer.bind(e.buffer);
		var i = this.gl.getUniformBlockIndex(t.program, n);
		t.uniformBufferBindings[n] = this.shader.uniformBindCount, r.uniformBlockBinding(t.program, i, this.shader.uniformBindCount), this.shader.uniformBindCount++;
		var a = this.getSignature(e, this.shader.program.uniformData, "ubo"), o = this._uboCache[a];
		if (o ||= this._uboCache[a] = function(e, t) {
			if (!e.autoManage) return {
				size: 0,
				syncFunc: nd
			};
			for (var n = ad(od(e.uniforms, t)), r = n.uboElements, i = n.size, a = ["\n    var v = null;\n    var v2 = null;\n    var cv = null;\n    var t = 0;\n    var gl = renderer.gl\n    var index = 0;\n    var data = buffer.data;\n    "], o = 0; o < r.length; o++) {
				for (var s = r[o], c = e.uniforms[s.data.name], l = s.data.name, u = !1, d = 0; d < tl.length; d++) {
					var f = tl[d];
					if (f.codeUbo && f.test(s.data, c)) {
						a.push("offset = " + s.offset / 4 + ";", tl[d].codeUbo(s.data.name, c)), u = !0;
						break;
					}
				}
				if (!u) {
					if (s.data.size > 1) {
						var p = hc(s.data.type), m = Math.max(id[s.data.type] / 16, 1), h = p / m, g = (4 - h % 4) % 4;
						a.push("\n                cv = ud." + l + ".value;\n                v = uv." + l + ";\n                offset = " + s.offset / 4 + ";\n\n                t = 0;\n\n                for(var i=0; i < " + s.data.size * m + "; i++)\n                {\n                    for(var j = 0; j < " + h + "; j++)\n                    {\n                        data[offset++] = v[t++];\n                    }\n                    offset += " + g + ";\n                }\n\n                ");
					} else {
						var _ = rd[s.data.type];
						a.push("\n                cv = ud." + l + ".value;\n                v = uv." + l + ";\n                offset = " + s.offset / 4 + ";\n                " + _ + ";\n                ");
					}
				}
			}
			return a.push("\n       renderer.buffer.update(buffer);\n    "), {
				size: i,
				syncFunc: Function("ud", "uv", "renderer", "syncData", "buffer", a.join("\n"))
			};
		}(e, this.shader.program.uniformData), e.autoManage) {
			var s = new Float32Array(o.size / 4);
			e.buffer.update(s);
		}
		return t.uniformGroups[e.id] = o.syncFunc, t.uniformGroups[e.id];
	}, e.prototype.getSignature = function(e, t, n) {
		var r = e.uniforms, i = [n + "-"];
		for (var a in r) i.push(a), t[a] && i.push(t[a].type);
		return i.join("-");
	}, e.prototype.getGlProgram = function() {
		return this.shader ? this.shader.program.glPrograms[this.renderer.CONTEXT_UID] : null;
	}, e.prototype.generateProgram = function(e) {
		var t = this.gl, n = e.program, r = function(e, t) {
			var n = oc(e, e.VERTEX_SHADER, t.vertexSrc), r = oc(e, e.FRAGMENT_SHADER, t.fragmentSrc), i = e.createProgram();
			if (e.attachShader(i, n), e.attachShader(i, r), e.linkProgram(i), e.getProgramParameter(i, e.LINK_STATUS) || e.getProgramParameter(i, e.LINK_STATUS) || (e.getShaderParameter(n, e.COMPILE_STATUS) || sc(e, n), e.getShaderParameter(r, e.COMPILE_STATUS) || sc(e, r), console.error("PixiJS Error: Could not initialize shader."), e.getProgramInfoLog(i) !== "" && console.warn("PixiJS Warning: gl.getProgramInfoLog()", e.getProgramInfoLog(i))), t.attributeData = function(e, t) {
				for (var n = {}, r = t.getProgramParameter(e, t.ACTIVE_ATTRIBUTES), i = 0; i < r; i++) {
					var a = t.getActiveAttrib(e, i);
					if (a.name.indexOf("gl_") !== 0) {
						var o = el(t, a.type), s = {
							type: o,
							name: a.name,
							size: hc(o),
							location: t.getAttribLocation(e, a.name)
						};
						n[a.name] = s;
					}
				}
				return n;
			}(i, e), t.uniformData = function(e, t) {
				for (var n = {}, r = t.getProgramParameter(e, t.ACTIVE_UNIFORMS), i = 0; i < r; i++) {
					var a = t.getActiveUniform(e, i), o = a.name.replace(/\[.*?\]$/, ""), s = !!a.name.match(/\[.*?\]$/), c = el(t, a.type);
					n[o] = {
						name: o,
						index: i,
						type: c,
						size: a.size,
						isArray: s,
						value: lc(c, a.size)
					};
				}
				return n;
			}(i, e), !/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(t.vertexSrc)) {
				var a = Object.keys(t.attributeData);
				a.sort(function(e, t) {
					return e > t ? 1 : -1;
				});
				for (var o = 0; o < a.length; o++) t.attributeData[a[o]].location = o, e.bindAttribLocation(i, o, a[o]);
				e.linkProgram(i);
			}
			e.deleteShader(n), e.deleteShader(r);
			var s = {};
			for (var o in t.uniformData) {
				var c = t.uniformData[o];
				s[o] = {
					location: e.getUniformLocation(i, o),
					value: lc(c.type, c.size)
				};
			}
			return new sd(i, s);
		}(t, n);
		return n.glPrograms[this.renderer.CONTEXT_UID] = r, r;
	}, e.prototype.reset = function() {
		this.program = null, this.shader = null;
	}, e.prototype.disposeShader = function(e) {
		this.shader === e && (this.shader = null);
	}, e.prototype.destroy = function() {
		this.renderer = null, this.destroyed = !0;
	}, e;
}(), dd = 0, fd = 1, pd = 2, md = 3, hd = 4, gd = 5, _d = function() {
	function e() {
		this.gl = null, this.stateId = 0, this.polygonOffset = 0, this.blendMode = N.NONE, this._blendEq = !1, this.map = [], this.map[dd] = this.setBlend, this.map[fd] = this.setOffset, this.map[pd] = this.setCullFace, this.map[md] = this.setDepthTest, this.map[hd] = this.setFrontFace, this.map[gd] = this.setDepthMask, this.checks = [], this.defaultState = new tu(), this.defaultState.blend = !0;
	}
	return e.prototype.contextChange = function(e) {
		this.gl = e, this.blendModes = function(e, t) {
			return t === void 0 && (t = []), t[N.NORMAL] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.ADD] = [e.ONE, e.ONE], t[N.MULTIPLY] = [
				e.DST_COLOR,
				e.ONE_MINUS_SRC_ALPHA,
				e.ONE,
				e.ONE_MINUS_SRC_ALPHA
			], t[N.SCREEN] = [
				e.ONE,
				e.ONE_MINUS_SRC_COLOR,
				e.ONE,
				e.ONE_MINUS_SRC_ALPHA
			], t[N.OVERLAY] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.DARKEN] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.LIGHTEN] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.COLOR_DODGE] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.COLOR_BURN] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.HARD_LIGHT] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.SOFT_LIGHT] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.DIFFERENCE] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.EXCLUSION] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.HUE] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.SATURATION] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.COLOR] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.LUMINOSITY] = [e.ONE, e.ONE_MINUS_SRC_ALPHA], t[N.NONE] = [0, 0], t[N.NORMAL_NPM] = [
				e.SRC_ALPHA,
				e.ONE_MINUS_SRC_ALPHA,
				e.ONE,
				e.ONE_MINUS_SRC_ALPHA
			], t[N.ADD_NPM] = [
				e.SRC_ALPHA,
				e.ONE,
				e.ONE,
				e.ONE
			], t[N.SCREEN_NPM] = [
				e.SRC_ALPHA,
				e.ONE_MINUS_SRC_COLOR,
				e.ONE,
				e.ONE_MINUS_SRC_ALPHA
			], t[N.SRC_IN] = [e.DST_ALPHA, e.ZERO], t[N.SRC_OUT] = [e.ONE_MINUS_DST_ALPHA, e.ZERO], t[N.SRC_ATOP] = [e.DST_ALPHA, e.ONE_MINUS_SRC_ALPHA], t[N.DST_OVER] = [e.ONE_MINUS_DST_ALPHA, e.ONE], t[N.DST_IN] = [e.ZERO, e.SRC_ALPHA], t[N.DST_OUT] = [e.ZERO, e.ONE_MINUS_SRC_ALPHA], t[N.DST_ATOP] = [e.ONE_MINUS_DST_ALPHA, e.SRC_ALPHA], t[N.XOR] = [e.ONE_MINUS_DST_ALPHA, e.ONE_MINUS_SRC_ALPHA], t[N.SUBTRACT] = [
				e.ONE,
				e.ONE,
				e.ONE,
				e.ONE,
				e.FUNC_REVERSE_SUBTRACT,
				e.FUNC_ADD
			], t;
		}(e), this.set(this.defaultState), this.reset();
	}, e.prototype.set = function(e) {
		if (e ||= this.defaultState, this.stateId !== e.data) {
			for (var t = this.stateId ^ e.data, n = 0; t;) t & 1 && this.map[n].call(this, !!(e.data & 1 << n)), t >>= 1, n++;
			this.stateId = e.data;
		}
		for (var n = 0; n < this.checks.length; n++) this.checks[n](this, e);
	}, e.prototype.forceState = function(e) {
		e ||= this.defaultState;
		for (var t = 0; t < this.map.length; t++) this.map[t].call(this, !!(e.data & 1 << t));
		for (var t = 0; t < this.checks.length; t++) this.checks[t](this, e);
		this.stateId = e.data;
	}, e.prototype.setBlend = function(t) {
		this.updateCheck(e.checkBlendMode, t), this.gl[t ? "enable" : "disable"](this.gl.BLEND);
	}, e.prototype.setOffset = function(t) {
		this.updateCheck(e.checkPolygonOffset, t), this.gl[t ? "enable" : "disable"](this.gl.POLYGON_OFFSET_FILL);
	}, e.prototype.setDepthTest = function(e) {
		this.gl[e ? "enable" : "disable"](this.gl.DEPTH_TEST);
	}, e.prototype.setDepthMask = function(e) {
		this.gl.depthMask(e);
	}, e.prototype.setCullFace = function(e) {
		this.gl[e ? "enable" : "disable"](this.gl.CULL_FACE);
	}, e.prototype.setFrontFace = function(e) {
		this.gl.frontFace(this.gl[e ? "CW" : "CCW"]);
	}, e.prototype.setBlendMode = function(e) {
		if (e !== this.blendMode) {
			this.blendMode = e;
			var t = this.blendModes[e], n = this.gl;
			t.length === 2 ? n.blendFunc(t[0], t[1]) : n.blendFuncSeparate(t[0], t[1], t[2], t[3]), t.length === 6 ? (this._blendEq = !0, n.blendEquationSeparate(t[4], t[5])) : this._blendEq && (this._blendEq = !1, n.blendEquationSeparate(n.FUNC_ADD, n.FUNC_ADD));
		}
	}, e.prototype.setPolygonOffset = function(e, t) {
		this.gl.polygonOffset(e, t);
	}, e.prototype.reset = function() {
		this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, !1), this.forceState(this.defaultState), this._blendEq = !0, this.blendMode = -1, this.setBlendMode(0);
	}, e.prototype.updateCheck = function(e, t) {
		var n = this.checks.indexOf(e);
		t && n === -1 ? this.checks.push(e) : !t && n !== -1 && this.checks.splice(n, 1);
	}, e.checkBlendMode = function(e, t) {
		e.setBlendMode(t.blendMode);
	}, e.checkPolygonOffset = function(e, t) {
		e.setPolygonOffset(1, t.polygonOffset);
	}, e.prototype.destroy = function() {
		this.gl = null;
	}, e;
}(), ef = function() {
	function e(e) {
		this.renderer = e, this.count = 0, this.checkCount = 0, this.maxIdle = B.GC_MAX_IDLE, this.checkCountMax = B.GC_MAX_CHECK_COUNT, this.mode = B.GC_MODE;
	}
	return e.prototype.postrender = function() {
		this.renderer.renderingToScreen && (this.count++, this.mode !== ue.MANUAL && (this.checkCount++, this.checkCount > this.checkCountMax && (this.checkCount = 0, this.run())));
	}, e.prototype.run = function() {
		for (var e = this.renderer.texture, t = e.managedTextures, n = !1, r = 0; r < t.length; r++) {
			var i = t[r];
			!i.framebuffer && this.count - i.touched > this.maxIdle && (e.destroyTexture(i, !0), t[r] = null, n = !0);
		}
		if (n) {
			for (var a = 0, r = 0; r < t.length; r++) t[r] !== null && (t[a++] = t[r]);
			t.length = a;
		}
	}, e.prototype.unload = function(e) {
		var t = this.renderer.texture, n = e._texture;
		n && !n.framebuffer && t.destroyTexture(n);
		for (var r = e.children.length - 1; r >= 0; r--) this.unload(e.children[r]);
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), tf = function(e) {
	this.texture = e, this.width = -1, this.height = -1, this.dirtyId = -1, this.dirtyStyleId = -1, this.mipmap = !1, this.wrapMode = 33071, this.type = F.UNSIGNED_BYTE, this.internalFormat = P.RGBA, this.samplerType = 0;
}, nf = function() {
	function e(e) {
		this.renderer = e, this.boundTextures = [], this.currentLocation = -1, this.managedTextures = [], this._unknownBoundTextures = !1, this.unknownTexture = new J(), this.hasIntegerTextures = !1;
	}
	return e.prototype.contextChange = function() {
		var e = this.gl = this.renderer.gl;
		this.CONTEXT_UID = this.renderer.CONTEXT_UID, this.webGLVersion = this.renderer.context.webGLVersion, this.internalFormats = function(e) {
			var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
			return "WebGL2RenderingContext" in globalThis && e instanceof globalThis.WebGL2RenderingContext ? (t = {}, t[F.UNSIGNED_BYTE] = (n = {}, n[P.RGBA] = e.RGBA8, n[P.RGB] = e.RGB8, n[P.RG] = e.RG8, n[P.RED] = e.R8, n[P.RGBA_INTEGER] = e.RGBA8UI, n[P.RGB_INTEGER] = e.RGB8UI, n[P.RG_INTEGER] = e.RG8UI, n[P.RED_INTEGER] = e.R8UI, n[P.ALPHA] = e.ALPHA, n[P.LUMINANCE] = e.LUMINANCE, n[P.LUMINANCE_ALPHA] = e.LUMINANCE_ALPHA, n), t[F.BYTE] = (r = {}, r[P.RGBA] = e.RGBA8_SNORM, r[P.RGB] = e.RGB8_SNORM, r[P.RG] = e.RG8_SNORM, r[P.RED] = e.R8_SNORM, r[P.RGBA_INTEGER] = e.RGBA8I, r[P.RGB_INTEGER] = e.RGB8I, r[P.RG_INTEGER] = e.RG8I, r[P.RED_INTEGER] = e.R8I, r), t[F.UNSIGNED_SHORT] = (i = {}, i[P.RGBA_INTEGER] = e.RGBA16UI, i[P.RGB_INTEGER] = e.RGB16UI, i[P.RG_INTEGER] = e.RG16UI, i[P.RED_INTEGER] = e.R16UI, i[P.DEPTH_COMPONENT] = e.DEPTH_COMPONENT16, i), t[F.SHORT] = (a = {}, a[P.RGBA_INTEGER] = e.RGBA16I, a[P.RGB_INTEGER] = e.RGB16I, a[P.RG_INTEGER] = e.RG16I, a[P.RED_INTEGER] = e.R16I, a), t[F.UNSIGNED_INT] = (o = {}, o[P.RGBA_INTEGER] = e.RGBA32UI, o[P.RGB_INTEGER] = e.RGB32UI, o[P.RG_INTEGER] = e.RG32UI, o[P.RED_INTEGER] = e.R32UI, o[P.DEPTH_COMPONENT] = e.DEPTH_COMPONENT24, o), t[F.INT] = (s = {}, s[P.RGBA_INTEGER] = e.RGBA32I, s[P.RGB_INTEGER] = e.RGB32I, s[P.RG_INTEGER] = e.RG32I, s[P.RED_INTEGER] = e.R32I, s), t[F.FLOAT] = (c = {}, c[P.RGBA] = e.RGBA32F, c[P.RGB] = e.RGB32F, c[P.RG] = e.RG32F, c[P.RED] = e.R32F, c[P.DEPTH_COMPONENT] = e.DEPTH_COMPONENT32F, c), t[F.HALF_FLOAT] = (l = {}, l[P.RGBA] = e.RGBA16F, l[P.RGB] = e.RGB16F, l[P.RG] = e.RG16F, l[P.RED] = e.R16F, l), t[F.UNSIGNED_SHORT_5_6_5] = (u = {}, u[P.RGB] = e.RGB565, u), t[F.UNSIGNED_SHORT_4_4_4_4] = (d = {}, d[P.RGBA] = e.RGBA4, d), t[F.UNSIGNED_SHORT_5_5_5_1] = (f = {}, f[P.RGBA] = e.RGB5_A1, f), t[F.UNSIGNED_INT_2_10_10_10_REV] = (p = {}, p[P.RGBA] = e.RGB10_A2, p[P.RGBA_INTEGER] = e.RGB10_A2UI, p), t[F.UNSIGNED_INT_10F_11F_11F_REV] = (m = {}, m[P.RGB] = e.R11F_G11F_B10F, m), t[F.UNSIGNED_INT_5_9_9_9_REV] = (h = {}, h[P.RGB] = e.RGB9_E5, h), t[F.UNSIGNED_INT_24_8] = (g = {}, g[P.DEPTH_STENCIL] = e.DEPTH24_STENCIL8, g), t[F.FLOAT_32_UNSIGNED_INT_24_8_REV] = (_ = {}, _[P.DEPTH_STENCIL] = e.DEPTH32F_STENCIL8, _), t) : (v = {}, v[F.UNSIGNED_BYTE] = (y = {}, y[P.RGBA] = e.RGBA, y[P.RGB] = e.RGB, y[P.ALPHA] = e.ALPHA, y[P.LUMINANCE] = e.LUMINANCE, y[P.LUMINANCE_ALPHA] = e.LUMINANCE_ALPHA, y), v[F.UNSIGNED_SHORT_5_6_5] = (b = {}, b[P.RGB] = e.RGB, b), v[F.UNSIGNED_SHORT_4_4_4_4] = (x = {}, x[P.RGBA] = e.RGBA, x), v[F.UNSIGNED_SHORT_5_5_5_1] = (S = {}, S[P.RGBA] = e.RGBA, S), v);
		}(e);
		var t = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS);
		this.boundTextures.length = t;
		for (var n = 0; n < t; n++) this.boundTextures[n] = null;
		this.emptyTextures = {};
		var r = new tf(e.createTexture());
		e.bindTexture(e.TEXTURE_2D, r.texture), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), this.emptyTextures[e.TEXTURE_2D] = r, this.emptyTextures[e.TEXTURE_CUBE_MAP] = new tf(e.createTexture()), e.bindTexture(e.TEXTURE_CUBE_MAP, this.emptyTextures[e.TEXTURE_CUBE_MAP].texture);
		for (var n = 0; n < 6; n++) e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + n, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, null);
		e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MIN_FILTER, e.LINEAR);
		for (var n = 0; n < this.boundTextures.length; n++) this.bind(null, n);
	}, e.prototype.bind = function(e, t) {
		t === void 0 && (t = 0);
		var n = this.gl;
		if ((e = e?.castToBaseTexture()) && e.valid && !e.parentTextureArray) {
			e.touched = this.renderer.textureGC.count;
			var r = e._glTextures[this.CONTEXT_UID] || this.initTexture(e);
			this.boundTextures[t] !== e && (this.currentLocation !== t && (this.currentLocation = t, n.activeTexture(n.TEXTURE0 + t)), n.bindTexture(e.target, r.texture)), r.dirtyId === e.dirtyId ? r.dirtyStyleId !== e.dirtyStyleId && this.updateTextureStyle(e) : (this.currentLocation !== t && (this.currentLocation = t, n.activeTexture(n.TEXTURE0 + t)), this.updateTexture(e)), this.boundTextures[t] = e;
		} else this.currentLocation !== t && (this.currentLocation = t, n.activeTexture(n.TEXTURE0 + t)), n.bindTexture(n.TEXTURE_2D, this.emptyTextures[n.TEXTURE_2D].texture), this.boundTextures[t] = null;
	}, e.prototype.reset = function() {
		this._unknownBoundTextures = !0, this.hasIntegerTextures = !1, this.currentLocation = -1;
		for (var e = 0; e < this.boundTextures.length; e++) this.boundTextures[e] = this.unknownTexture;
	}, e.prototype.unbind = function(e) {
		var t = this, n = t.gl, r = t.boundTextures;
		if (this._unknownBoundTextures) {
			this._unknownBoundTextures = !1;
			for (var i = 0; i < r.length; i++) r[i] === this.unknownTexture && this.bind(null, i);
		}
		for (var i = 0; i < r.length; i++) r[i] === e && (this.currentLocation !== i && (n.activeTexture(n.TEXTURE0 + i), this.currentLocation = i), n.bindTexture(e.target, this.emptyTextures[e.target].texture), r[i] = null);
	}, e.prototype.ensureSamplerType = function(e) {
		var t = this, n = t.boundTextures, r = t.hasIntegerTextures, i = t.CONTEXT_UID;
		if (r) for (var a = e - 1; a >= 0; --a) {
			var o = n[a];
			o && o._glTextures[i].samplerType !== ie.FLOAT && this.renderer.texture.unbind(o);
		}
	}, e.prototype.initTexture = function(e) {
		var t = new tf(this.gl.createTexture());
		return t.dirtyId = -1, e._glTextures[this.CONTEXT_UID] = t, this.managedTextures.push(e), e.on("dispose", this.destroyTexture, this), t;
	}, e.prototype.initTextureType = function(e, t) {
		t.internalFormat = this.internalFormats[e.type]?.[e.format] ?? e.format, t.type = this.webGLVersion === 2 && e.type === F.HALF_FLOAT ? this.gl.HALF_FLOAT : e.type;
	}, e.prototype.updateTexture = function(e) {
		var t = e._glTextures[this.CONTEXT_UID];
		if (t) {
			var n = this.renderer;
			if (this.initTextureType(e, t), e.resource && e.resource.upload(n, e, t)) t.samplerType !== ie.FLOAT && (this.hasIntegerTextures = !0);
			else {
				var r = e.realWidth, i = e.realHeight, a = n.gl;
				(t.width !== r || t.height !== i || t.dirtyId < 0) && (t.width = r, t.height = i, a.texImage2D(e.target, 0, t.internalFormat, r, i, 0, e.format, t.type, null));
			}
			e.dirtyStyleId !== t.dirtyStyleId && this.updateTextureStyle(e), t.dirtyId = e.dirtyId;
		}
	}, e.prototype.destroyTexture = function(e, t) {
		var n = this.gl;
		if ((e = e.castToBaseTexture())._glTextures[this.CONTEXT_UID] && (this.unbind(e), n.deleteTexture(e._glTextures[this.CONTEXT_UID].texture), e.off("dispose", this.destroyTexture, this), delete e._glTextures[this.CONTEXT_UID], !t)) {
			var r = this.managedTextures.indexOf(e);
			r !== -1 && gn(this.managedTextures, r, 1);
		}
	}, e.prototype.updateTextureStyle = function(e) {
		var t = e._glTextures[this.CONTEXT_UID];
		t && (t.mipmap = (e.mipmap === se.POW2 || this.webGLVersion !== 2) && !e.isPowerOfTwo ? !1 : e.mipmap >= 1, t.wrapMode = this.webGLVersion !== 2 && !e.isPowerOfTwo ? oe.CLAMP : e.wrapMode, e.resource && e.resource.style(this.renderer, e, t) || this.setStyle(e, t), t.dirtyStyleId = e.dirtyStyleId);
	}, e.prototype.setStyle = function(e, t) {
		var n = this.gl;
		if (t.mipmap && e.mipmap !== se.ON_MANUAL && n.generateMipmap(e.target), n.texParameteri(e.target, n.TEXTURE_WRAP_S, t.wrapMode), n.texParameteri(e.target, n.TEXTURE_WRAP_T, t.wrapMode), t.mipmap) {
			n.texParameteri(e.target, n.TEXTURE_MIN_FILTER, e.scaleMode === ae.LINEAR ? n.LINEAR_MIPMAP_LINEAR : n.NEAREST_MIPMAP_NEAREST);
			var r = this.renderer.context.extensions.anisotropicFiltering;
			if (r && e.anisotropicLevel > 0 && e.scaleMode === ae.LINEAR) {
				var i = Math.min(e.anisotropicLevel, n.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
				n.texParameterf(e.target, r.TEXTURE_MAX_ANISOTROPY_EXT, i);
			}
		} else n.texParameteri(e.target, n.TEXTURE_MIN_FILTER, e.scaleMode === ae.LINEAR ? n.LINEAR : n.NEAREST);
		n.texParameteri(e.target, n.TEXTURE_MAG_FILTER, e.scaleMode === ae.LINEAR ? n.LINEAR : n.NEAREST);
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}(), rf = {
	__proto__: null,
	FilterSystem: ps,
	BatchSystem: hs,
	ContextSystem: _s,
	FramebufferSystem: nc,
	GeometrySystem: ic,
	MaskSystem: uu,
	ScissorSystem: mu,
	StencilSystem: hu,
	ProjectionSystem: gu,
	RenderTextureSystem: td,
	ShaderSystem: ud,
	StateSystem: _d,
	TextureGCSystem: ef,
	TextureSystem: nf
}, af = new U(), of = function(e) {
	function t(t, n) {
		t === void 0 && (t = M.UNKNOWN);
		var r = e.call(this) || this;
		return n = Object.assign({}, B.RENDER_OPTIONS, n), r.options = n, r.type = t, r.screen = new H(0, 0, n.width, n.height), r.view = n.view || B.ADAPTER.createCanvas(), r.resolution = n.resolution || B.RESOLUTION, r.useContextAlpha = n.useContextAlpha, r.autoDensity = !!n.autoDensity, r.preserveDrawingBuffer = n.preserveDrawingBuffer, r.clearBeforeRender = n.clearBeforeRender, r._backgroundColor = 0, r._backgroundColorRgba = [
			0,
			0,
			0,
			1
		], r._backgroundColorString = "#000000", r.backgroundColor = n.backgroundColor || r._backgroundColor, r.backgroundAlpha = n.backgroundAlpha, n.transparent !== void 0 && (rr("6.0.0", "Option transparent is deprecated, please use backgroundAlpha instead."), r.useContextAlpha = n.transparent, r.backgroundAlpha = +!n.transparent), r._lastObjectRendered = null, r.plugins = {}, r;
	}
	return q(t, e), t.prototype.initPlugins = function(e) {
		for (var t in e) this.plugins[t] = new e[t](this);
	}, Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this.view.width;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return this.view.height;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.resize = function(e, t) {
		this.view.width = Math.round(e * this.resolution), this.view.height = Math.round(t * this.resolution);
		var n = this.view.width / this.resolution, r = this.view.height / this.resolution;
		this.screen.width = n, this.screen.height = r, this.autoDensity && (this.view.style.width = n + "px", this.view.style.height = r + "px"), this.emit("resize", n, r);
	}, t.prototype.generateTexture = function(e, t, n, r) {
		t === void 0 && (t = {}), typeof t == "number" && (rr("6.1.0", "generateTexture options (scaleMode, resolution, region) are now object options."), t = {
			scaleMode: t,
			resolution: n,
			region: r
		});
		var i = t.region, a = function(e, t) {
			var n = {};
			for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
			if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
			return n;
		}(t, ["region"]);
		(r = i || e.getLocalBounds(null, !0)).width === 0 && (r.width = 1), r.height === 0 && (r.height = 1);
		var o = mo.create(da({
			width: r.width,
			height: r.height
		}, a));
		return af.tx = -r.x, af.ty = -r.y, this.render(e, {
			renderTexture: o,
			clear: !1,
			transform: af,
			skipUpdateTransform: !!e.parent
		}), o;
	}, t.prototype.destroy = function(e) {
		for (var t in this.plugins) this.plugins[t].destroy(), this.plugins[t] = null;
		e && this.view.parentNode && this.view.parentNode.removeChild(this.view);
		var n = this;
		n.plugins = null, n.type = M.UNKNOWN, n.view = null, n.screen = null, n._tempDisplayObjectParent = null, n.options = null, this._backgroundColorRgba = null, this._backgroundColorString = null, this._lastObjectRendered = null;
	}, Object.defineProperty(t.prototype, "backgroundColor", {
		get: function() {
			return this._backgroundColor;
		},
		set: function(e) {
			this._backgroundColor = e, this._backgroundColorString = on(e), an(e, this._backgroundColorRgba);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "backgroundAlpha", {
		get: function() {
			return this._backgroundColorRgba[3];
		},
		set: function(e) {
			this._backgroundColorRgba[3] = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(mt.default), sf = function(e) {
	this.buffer = e || null, this.updateID = -1, this.byteLength = -1, this.refCount = 0;
}, cf = function() {
	function e(e) {
		this.renderer = e, this.managedBuffers = {}, this.boundBufferBases = {};
	}
	return e.prototype.destroy = function() {
		this.renderer = null;
	}, e.prototype.contextChange = function() {
		this.disposeAll(!0), this.gl = this.renderer.gl, this.CONTEXT_UID = this.renderer.CONTEXT_UID;
	}, e.prototype.bind = function(e) {
		var t = this, n = t.gl, r = t.CONTEXT_UID, i = e._glBuffers[r] || this.createGLBuffer(e);
		n.bindBuffer(e.type, i.buffer);
	}, e.prototype.bindBufferBase = function(e, t) {
		var n = this, r = n.gl, i = n.CONTEXT_UID;
		if (this.boundBufferBases[t] !== e) {
			var a = e._glBuffers[i] || this.createGLBuffer(e);
			this.boundBufferBases[t] = e, r.bindBufferBase(r.UNIFORM_BUFFER, t, a.buffer);
		}
	}, e.prototype.bindBufferRange = function(e, t, n) {
		var r = this, i = r.gl, a = r.CONTEXT_UID;
		n ||= 0;
		var o = e._glBuffers[a] || this.createGLBuffer(e);
		i.bindBufferRange(i.UNIFORM_BUFFER, t || 0, o.buffer, n * 256, 256);
	}, e.prototype.update = function(e) {
		var t = this, n = t.gl, r = t.CONTEXT_UID, i = e._glBuffers[r];
		if (e._updateID !== i.updateID) {
			if (i.updateID = e._updateID, n.bindBuffer(e.type, i.buffer), i.byteLength >= e.data.byteLength) n.bufferSubData(e.type, 0, e.data);
			else {
				var a = e.static ? n.STATIC_DRAW : n.DYNAMIC_DRAW;
				i.byteLength = e.data.byteLength, n.bufferData(e.type, e.data, a);
			}
		}
	}, e.prototype.dispose = function(e, t) {
		if (this.managedBuffers[e.id]) {
			delete this.managedBuffers[e.id];
			var n = e._glBuffers[this.CONTEXT_UID], r = this.gl;
			e.disposeRunner.remove(this), n && (t || r.deleteBuffer(n.buffer), delete e._glBuffers[this.CONTEXT_UID]);
		}
	}, e.prototype.disposeAll = function(e) {
		for (var t = Object.keys(this.managedBuffers), n = 0; n < t.length; n++) this.dispose(this.managedBuffers[t[n]], e);
	}, e.prototype.createGLBuffer = function(e) {
		var t = this, n = t.CONTEXT_UID, r = t.gl;
		return e._glBuffers[n] = new sf(r.createBuffer()), this.managedBuffers[e.id] = e, e.disposeRunner.add(this), e._glBuffers[n];
	}, e;
}(), lf = function(e) {
	function t(n) {
		var r = e.call(this, M.WEBGL, n) || this;
		return n = r.options, r.gl = null, r.CONTEXT_UID = 0, r.runners = {
			destroy: new ra("destroy"),
			contextChange: new ra("contextChange"),
			reset: new ra("reset"),
			update: new ra("update"),
			postrender: new ra("postrender"),
			prerender: new ra("prerender"),
			resize: new ra("resize")
		}, r.runners.contextChange.add(r), r.globalUniforms = new ls({ projectionMatrix: new U() }, !0), r.addSystem(uu, "mask").addSystem(_s, "context").addSystem(_d, "state").addSystem(ud, "shader").addSystem(nf, "texture").addSystem(cf, "buffer").addSystem(ic, "geometry").addSystem(nc, "framebuffer").addSystem(mu, "scissor").addSystem(hu, "stencil").addSystem(gu, "projection").addSystem(ef, "textureGC").addSystem(ps, "filter").addSystem(td, "renderTexture").addSystem(hs, "batch"), r.initPlugins(t.__plugins), r.multisample = void 0, n.context ? r.context.initFromContext(n.context) : r.context.initFromOptions({
			alpha: !!r.useContextAlpha,
			antialias: n.antialias,
			premultipliedAlpha: r.useContextAlpha && r.useContextAlpha !== "notMultiplied",
			stencil: !0,
			preserveDrawingBuffer: n.preserveDrawingBuffer,
			powerPreference: r.options.powerPreference
		}), r.renderingToScreen = !0, function(e) {
			var t;
			if (!_t) {
				if (B.ADAPTER.getNavigator().userAgent.toLowerCase().indexOf("chrome") > -1) {
					var n = [
						"\n %c %c %c PixiJS " + en + " - ✰ " + e + " ✰  %c  %c  http://www.pixijs.com/  %c %c ♥%c♥%c♥ \n\n",
						"background: #ff66a5; padding:5px 0;",
						"background: #ff66a5; padding:5px 0;",
						"color: #ff66a5; background: #030307; padding:5px 0;",
						"background: #ff66a5; padding:5px 0;",
						"background: #ffc3dc; padding:5px 0;",
						"background: #ff66a5; padding:5px 0;",
						"color: #ff2424; background: #fff; padding:5px 0;",
						"color: #ff2424; background: #fff; padding:5px 0;",
						"color: #ff2424; background: #fff; padding:5px 0;"
					];
					(t = globalThis.console).log.apply(t, n);
				} else globalThis.console && globalThis.console.log("PixiJS " + en + " - " + e + " - http://www.pixijs.com/");
				_t = !0;
			}
		}(r.context.webGLVersion === 2 ? "WebGL 2" : "WebGL 1"), r.resize(r.options.width, r.options.height), r;
	}
	return q(t, e), t.create = function(e) {
		if (nn === void 0 && (nn = (function() {
			var e = {
				stencil: !0,
				failIfMajorPerformanceCaveat: B.FAIL_IF_MAJOR_PERFORMANCE_CAVEAT
			};
			try {
				if (!B.ADAPTER.getWebGLRenderingContext()) return !1;
				var t = B.ADAPTER.createCanvas(), n = t.getContext("webgl", e) || t.getContext("experimental-webgl", e), r = !!(n && n.getContextAttributes().stencil);
				if (n) {
					var i = n.getExtension("WEBGL_lose_context");
					i && i.loseContext();
				}
				return n = null, r;
			} catch {
				return !1;
			}
		})()), nn) return new t(e);
		throw Error("WebGL unsupported in this browser, use \"pixi.js-legacy\" for fallback canvas2d support.");
	}, t.prototype.contextChange = function() {
		var e = this.gl, t;
		if (this.context.webGLVersion === 1) {
			var n = e.getParameter(e.FRAMEBUFFER_BINDING);
			e.bindFramebuffer(e.FRAMEBUFFER, null), t = e.getParameter(e.SAMPLES), e.bindFramebuffer(e.FRAMEBUFFER, n);
		} else {
			var n = e.getParameter(e.DRAW_FRAMEBUFFER_BINDING);
			e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), t = e.getParameter(e.SAMPLES), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, n);
		}
		this.multisample = t >= R.HIGH ? R.HIGH : t >= R.MEDIUM ? R.MEDIUM : t >= R.LOW ? R.LOW : R.NONE;
	}, t.prototype.addSystem = function(e, t) {
		var n = new e(this);
		if (this[t]) throw Error("Whoops! The name \"" + t + "\" is already in use");
		for (var r in this[t] = n, this.runners) this.runners[r].add(n);
		return this;
	}, t.prototype.render = function(e, t) {
		var n, r, i, a;
		if (t && (t instanceof mo ? (rr("6.0.0", "Renderer#render arguments changed, use options instead."), n = t, r = arguments[2], i = arguments[3], a = arguments[4]) : (n = t.renderTexture, r = t.clear, i = t.transform, a = t.skipUpdateTransform)), this.renderingToScreen = !n, this.runners.prerender.emit(), this.emit("prerender"), this.projection.transform = i, !this.context.isLost) {
			if (n || (this._lastObjectRendered = e), !a) {
				var o = e.enableTempParent();
				e.updateTransform(), e.disableTempParent(o);
			}
			this.renderTexture.bind(n), this.batch.currentRenderer.start(), (r === void 0 ? this.clearBeforeRender : r) && this.renderTexture.clear(), e.render(this), this.batch.currentRenderer.flush(), n && n.baseTexture.update(), this.runners.postrender.emit(), this.projection.transform = null, this.emit("postrender");
		}
	}, t.prototype.generateTexture = function(t, n, r, i) {
		n === void 0 && (n = {});
		var a = e.prototype.generateTexture.call(this, t, n, r, i);
		return this.framebuffer.blit(), a;
	}, t.prototype.resize = function(t, n) {
		e.prototype.resize.call(this, t, n), this.runners.resize.emit(this.screen.height, this.screen.width);
	}, t.prototype.reset = function() {
		return this.runners.reset.emit(), this;
	}, t.prototype.clear = function() {
		this.renderTexture.bind(), this.renderTexture.clear();
	}, t.prototype.destroy = function(t) {
		for (var n in this.runners.destroy.emit(), this.runners) this.runners[n].destroy();
		e.prototype.destroy.call(this, t), this.gl = null;
	}, Object.defineProperty(t.prototype, "extract", {
		get: function() {
			return rr("6.0.0", "Renderer#extract has been deprecated, please use Renderer#plugins.extract instead."), this.plugins.extract;
		},
		enumerable: !1,
		configurable: !0
	}), t.registerPlugin = function(e, t) {
		rr("6.5.0", "Renderer.registerPlugin() has been deprecated, please use extensions.add() instead."), na.add({
			name: e,
			type: K.RendererPlugin,
			ref: t
		});
	}, t.__plugins = {}, t;
}(of);
function uf(e) {
	return lf.create(e);
}
na.handleByMap(K.RendererPlugin, lf.__plugins), function() {
	function e(e) {
		rr("6.1.0", "System class is deprecated, implemement ISystem interface instead."), this.renderer = e;
	}
	return e.prototype.destroy = function() {
		this.renderer = null;
	}, e;
}();
var df = function() {
	this.texArray = null, this.blend = 0, this.type = ne.TRIANGLES, this.start = 0, this.size = 0, this.data = null;
}, ff = function() {
	function e() {
		this.elements = [], this.ids = [], this.count = 0;
	}
	return e.prototype.clear = function() {
		for (var e = 0; e < this.count; e++) this.elements[e] = null;
		this.count = 0;
	}, e;
}(), pf = function() {
	function e(e) {
		this.rawBinaryData = typeof e == "number" ? new ArrayBuffer(e) : e instanceof Uint8Array ? e.buffer : e, this.uint32View = new Uint32Array(this.rawBinaryData), this.float32View = new Float32Array(this.rawBinaryData);
	}
	return Object.defineProperty(e.prototype, "int8View", {
		get: function() {
			return this._int8View ||= new Int8Array(this.rawBinaryData), this._int8View;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "uint8View", {
		get: function() {
			return this._uint8View ||= new Uint8Array(this.rawBinaryData), this._uint8View;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "int16View", {
		get: function() {
			return this._int16View ||= new Int16Array(this.rawBinaryData), this._int16View;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "uint16View", {
		get: function() {
			return this._uint16View ||= new Uint16Array(this.rawBinaryData), this._uint16View;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "int32View", {
		get: function() {
			return this._int32View ||= new Int32Array(this.rawBinaryData), this._int32View;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.view = function(e) {
		return this[e + "View"];
	}, e.prototype.destroy = function() {
		this.rawBinaryData = null, this._int8View = null, this._uint8View = null, this._int16View = null, this._uint16View = null, this._int32View = null, this.uint32View = null, this.float32View = null;
	}, e.sizeOf = function(e) {
		switch (e) {
			case "int8":
			case "uint8": return 1;
			case "int16":
			case "uint16": return 2;
			case "int32":
			case "uint32":
			case "float32": return 4;
			default: throw Error(e + " isn't a valid view type");
		}
	}, e;
}(), mf = function(e) {
	function t(t) {
		var n = e.call(this, t) || this;
		return n.shaderGenerator = null, n.geometryClass = null, n.vertexSize = null, n.state = tu.for2d(), n.size = B.SPRITE_BATCH_SIZE * 4, n._vertexCount = 0, n._indexCount = 0, n._bufferedElements = [], n._bufferedTextures = [], n._bufferSize = 0, n._shader = null, n._packedGeometries = [], n._packedGeometryPoolSize = 2, n._flushId = 0, n._aBuffers = {}, n._iBuffers = {}, n.MAX_TEXTURES = 1, n.renderer.on("prerender", n.onPrerender, n), t.runners.contextChange.add(n), n._dcIndex = 0, n._aIndex = 0, n._iIndex = 0, n._attributeBuffer = null, n._indexBuffer = null, n._tempBoundTextures = [], n;
	}
	return q(t, e), t.prototype.contextChange = function() {
		var e = this.renderer.gl;
		B.PREFER_ENV === j.WEBGL_LEGACY ? this.MAX_TEXTURES = 1 : (this.MAX_TEXTURES = Math.min(e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), B.SPRITE_MAX_TEXTURES), this.MAX_TEXTURES = function(e, t) {
			if (e === 0) throw Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");
			for (var n = t.createShader(t.FRAGMENT_SHADER);;) {
				var r = il.replace(/%forloop%/gi, al(e));
				if (t.shaderSource(n, r), t.compileShader(n), !t.getShaderParameter(n, t.COMPILE_STATUS)) e = e / 2 | 0;
				else break;
			}
			return e;
		}(this.MAX_TEXTURES, e)), this._shader = this.shaderGenerator.generateShader(this.MAX_TEXTURES);
		for (var t = 0; t < this._packedGeometryPoolSize; t++) this._packedGeometries[t] = new this.geometryClass();
		this.initFlushBuffers();
	}, t.prototype.initFlushBuffers = function() {
		for (var e = t._drawCallPool, n = t._textureArrayPool, r = this.size / 4, i = Math.floor(r / this.MAX_TEXTURES) + 1; e.length < r;) e.push(new df());
		for (; n.length < i;) n.push(new ff());
		for (var a = 0; a < this.MAX_TEXTURES; a++) this._tempBoundTextures[a] = null;
	}, t.prototype.onPrerender = function() {
		this._flushId = 0;
	}, t.prototype.render = function(e) {
		e._texture.valid && (this._vertexCount + e.vertexData.length / 2 > this.size && this.flush(), this._vertexCount += e.vertexData.length / 2, this._indexCount += e.indices.length, this._bufferedTextures[this._bufferSize] = e._texture.baseTexture, this._bufferedElements[this._bufferSize++] = e);
	}, t.prototype.buildTexturesAndDrawCalls = function() {
		var e = this, n = e._bufferedTextures, r = e.MAX_TEXTURES, i = t._textureArrayPool, a = this.renderer.batch, o = this._tempBoundTextures, s = this.renderer.textureGC.count, c = ++J._globalBatch, l = 0, u = i[0], d = 0;
		a.copyBoundTextures(o, r);
		for (var f = 0; f < this._bufferSize; ++f) {
			var p = n[f];
			n[f] = null, p._batchEnabled !== c && (u.count >= r && (a.boundArray(u, o, c, r), this.buildDrawCalls(u, d, f), d = f, u = i[++l], ++c), p._batchEnabled = c, p.touched = s, u.elements[u.count++] = p);
		}
		u.count > 0 && (a.boundArray(u, o, c, r), this.buildDrawCalls(u, d, this._bufferSize), ++l, ++c);
		for (var f = 0; f < o.length; f++) o[f] = null;
		J._globalBatch = c;
	}, t.prototype.buildDrawCalls = function(e, n, r) {
		var i = this, a = i._bufferedElements, o = i._attributeBuffer, s = i._indexBuffer, c = i.vertexSize, l = t._drawCallPool, u = this._dcIndex, d = this._aIndex, f = this._iIndex, p = l[u];
		p.start = this._iIndex, p.texArray = e;
		for (var m = n; m < r; ++m) {
			var h = a[m], g = cn[+!!h._texture.baseTexture.alphaMode][h.blendMode];
			a[m] = null, n < m && p.blend !== g && (p.size = f - p.start, n = m, p = l[++u], p.texArray = e, p.start = f), this.packInterleavedGeometry(h, o, s, d, f), d += h.vertexData.length / 2 * c, f += h.indices.length, p.blend = g;
		}
		n < r && (p.size = f - p.start, ++u), this._dcIndex = u, this._aIndex = d, this._iIndex = f;
	}, t.prototype.bindAndClearTexArray = function(e) {
		for (var t = this.renderer.texture, n = 0; n < e.count; n++) t.bind(e.elements[n], e.ids[n]), e.elements[n] = null;
		e.count = 0;
	}, t.prototype.updateGeometry = function() {
		var e = this, t = e._packedGeometries, n = e._attributeBuffer, r = e._indexBuffer;
		B.CAN_UPLOAD_SAME_BUFFER ? (t[this._flushId]._buffer.update(n.rawBinaryData), t[this._flushId]._indexBuffer.update(r), this.renderer.geometry.updateBuffers()) : (this._packedGeometryPoolSize <= this._flushId && (this._packedGeometryPoolSize++, t[this._flushId] = new this.geometryClass()), t[this._flushId]._buffer.update(n.rawBinaryData), t[this._flushId]._indexBuffer.update(r), this.renderer.geometry.bind(t[this._flushId]), this.renderer.geometry.updateBuffers(), this._flushId++);
	}, t.prototype.drawBatches = function() {
		for (var e = this._dcIndex, n = this.renderer, r = n.gl, i = n.state, a = t._drawCallPool, o = null, s = 0; s < e; s++) {
			var c = a[s], l = c.texArray, u = c.type, d = c.size, f = c.start, p = c.blend;
			o !== l && (o = l, this.bindAndClearTexArray(l)), this.state.blendMode = p, i.set(this.state), r.drawElements(u, d, r.UNSIGNED_SHORT, f * 2);
		}
	}, t.prototype.flush = function() {
		this._vertexCount !== 0 && (this._attributeBuffer = this.getAttributeBuffer(this._vertexCount), this._indexBuffer = this.getIndexBuffer(this._indexCount), this._aIndex = 0, this._iIndex = 0, this._dcIndex = 0, this.buildTexturesAndDrawCalls(), this.updateGeometry(), this.drawBatches(), this._bufferSize = 0, this._vertexCount = 0, this._indexCount = 0);
	}, t.prototype.start = function() {
		this.renderer.state.set(this.state), this.renderer.texture.ensureSamplerType(this.MAX_TEXTURES), this.renderer.shader.bind(this._shader), B.CAN_UPLOAD_SAME_BUFFER && this.renderer.geometry.bind(this._packedGeometries[this._flushId]);
	}, t.prototype.stop = function() {
		this.flush();
	}, t.prototype.destroy = function() {
		for (var t = 0; t < this._packedGeometryPoolSize; t++) this._packedGeometries[t] && this._packedGeometries[t].destroy();
		this.renderer.off("prerender", this.onPrerender, this), this._aBuffers = null, this._iBuffers = null, this._packedGeometries = null, this._attributeBuffer = null, this._indexBuffer = null, this._shader &&= (this._shader.destroy(), null), e.prototype.destroy.call(this);
	}, t.prototype.getAttributeBuffer = function(e) {
		var t = pn(Math.ceil(e / 8)), n = hn(t), r = t * 8;
		this._aBuffers.length <= n && (this._iBuffers.length = n + 1);
		var i = this._aBuffers[r];
		return i || (this._aBuffers[r] = i = new pf(r * this.vertexSize * 4)), i;
	}, t.prototype.getIndexBuffer = function(e) {
		var t = pn(Math.ceil(e / 12)), n = hn(t), r = t * 12;
		this._iBuffers.length <= n && (this._iBuffers.length = n + 1);
		var i = this._iBuffers[n];
		return i || (this._iBuffers[n] = i = new Uint16Array(r)), i;
	}, t.prototype.packInterleavedGeometry = function(e, t, n, r, i) {
		for (var a = t.uint32View, o = t.float32View, s = r / this.vertexSize, c = e.uvs, l = e.indices, u = e.vertexData, d = e._texture.baseTexture._batchLocation, f = Math.min(e.worldAlpha, 1), p = f < 1 && e._texture.baseTexture.alphaMode ? un(e._tintRGB, f) : e._tintRGB + (f * 255 << 24), m = 0; m < u.length; m += 2) o[r++] = u[m], o[r++] = u[m + 1], o[r++] = c[m], o[r++] = c[m + 1], a[r++] = p, o[r++] = d;
		for (var m = 0; m < l.length; m++) n[i++] = s + l[m];
	}, t._drawCallPool = [], t._textureArrayPool = [], t;
}(ms), hf = function() {
	function e(e, t) {
		if (this.vertexSrc = e, this.fragTemplate = t, this.programCache = {}, this.defaultGroupCache = {}, t.indexOf("%count%") < 0) throw Error("Fragment template must contain \"%count%\".");
		if (t.indexOf("%forloop%") < 0) throw Error("Fragment template must contain \"%forloop%\".");
	}
	return e.prototype.generateShader = function(e) {
		if (!this.programCache[e]) {
			for (var t = new Int32Array(e), n = 0; n < e; n++) t[n] = n;
			this.defaultGroupCache[e] = ls.from({ uSamplers: t }, !0);
			var r = this.fragTemplate;
			r = r.replace(/%count%/gi, "" + e), r = r.replace(/%forloop%/gi, this.generateSampleSrc(e)), this.programCache[e] = new dl(this.vertexSrc, r);
		}
		var i = {
			tint: new Float32Array([
				1,
				1,
				1,
				1
			]),
			translationMatrix: new U(),
			default: this.defaultGroupCache[e]
		};
		return new fl(this.programCache[e], i);
	}, e.prototype.generateSampleSrc = function(e) {
		var t = "";
		t += "\n", t += "\n";
		for (var n = 0; n < e; n++) n > 0 && (t += "\nelse "), n < e - 1 && (t += "if(vTextureId < " + n + ".5)"), t += "\n{", t += "\n	color = texture2D(uSamplers[" + n + "], vTextureCoord);", t += "\n}";
		return t += "\n", t += "\n";
	}, e;
}(), gf = function(e) {
	q(t, e);
	function t(t) {
		t === void 0 && (t = !1);
		var n = e.call(this) || this;
		return n._buffer = new X(null, t, !1), n._indexBuffer = new X(null, t, !0), n.addAttribute("aVertexPosition", n._buffer, 2, !1, F.FLOAT).addAttribute("aTextureCoord", n._buffer, 2, !1, F.FLOAT).addAttribute("aColor", n._buffer, 4, !0, F.UNSIGNED_BYTE).addAttribute("aTextureId", n._buffer, 1, !0, F.FLOAT).addIndex(n._indexBuffer), n;
	}
	return t;
}(as), _f = "precision highp float;\nattribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\nattribute vec4 aColor;\nattribute float aTextureId;\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform vec4 tint;\n\nvarying vec2 vTextureCoord;\nvarying vec4 vColor;\nvarying float vTextureId;\n\nvoid main(void){\n    gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n\n    vTextureCoord = aTextureCoord;\n    vTextureId = aTextureId;\n    vColor = aColor * tint;\n}\n", ep = "varying vec2 vTextureCoord;\nvarying vec4 vColor;\nvarying float vTextureId;\nuniform sampler2D uSamplers[%count%];\n\nvoid main(void){\n    vec4 color;\n    %forloop%\n    gl_FragColor = color * vColor;\n}\n", tp = function() {
	function e() {}
	return e.create = function(e) {
		var t = Object.assign({
			vertex: _f,
			fragment: ep,
			geometryClass: gf,
			vertexSize: 6
		}, e), n = t.vertex, r = t.fragment, i = t.vertexSize, a = t.geometryClass;
		return function(e) {
			q(t, e);
			function t(t) {
				var o = e.call(this, t) || this;
				return o.shaderGenerator = new hf(n, r), o.geometryClass = a, o.vertexSize = i, o;
			}
			return t;
		}(mf);
	}, Object.defineProperty(e, "defaultVertexSrc", {
		get: function() {
			return _f;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "defaultFragmentTemplate", {
		get: function() {
			return ep;
		},
		enumerable: !1,
		configurable: !0
	}), e;
}().create();
Object.assign(tp, { extension: {
	name: "batch",
	type: K.RendererPlugin
} });
var np = {}, rp = function(e) {
	Object.defineProperty(np, e, { get: function() {
		return rr("6.0.0", "PIXI.systems." + e + " has moved to PIXI." + e), oo[e];
	} });
};
for (var ip in oo) rp(ip);
var ap = {}, op = function(e) {
	Object.defineProperty(ap, e, { get: function() {
		return rr("6.0.0", "PIXI.resources." + e + " has moved to PIXI." + e), rf[e];
	} });
};
for (var ip in rf) op(ip);
G.mixin({
	accessible: !1,
	accessibleTitle: null,
	accessibleHint: null,
	tabIndex: 0,
	_accessibleActive: !1,
	_accessibleDiv: null,
	accessibleType: "button",
	accessiblePointerEvents: "auto",
	accessibleChildren: !0,
	renderId: -1
});
var sp = 9, cp = 100, lp = 0, up = 0, dp = 2, fp = 1, pp = -1e3, mp = -1e3, hp = 2, gp = function() {
	function e(e) {
		this.debug = !1, this._isActive = !1, this._isMobileAccessibility = !1, this.pool = [], this.renderId = 0, this.children = [], this.androidUpdateCount = 0, this.androidUpdateFrequency = 500, this._hookDiv = null, (dt.tablet || dt.phone) && this.createTouchHook();
		var t = document.createElement("div");
		t.style.width = cp + "px", t.style.height = cp + "px", t.style.position = "absolute", t.style.top = lp + "px", t.style.left = up + "px", t.style.zIndex = dp.toString(), this.div = t, this.renderer = e, this._onKeyDown = this._onKeyDown.bind(this), this._onMouseMove = this._onMouseMove.bind(this), globalThis.addEventListener("keydown", this._onKeyDown, !1);
	}
	return Object.defineProperty(e.prototype, "isActive", {
		get: function() {
			return this._isActive;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "isMobileAccessibility", {
		get: function() {
			return this._isMobileAccessibility;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.createTouchHook = function() {
		var e = this, t = document.createElement("button");
		t.style.width = fp + "px", t.style.height = fp + "px", t.style.position = "absolute", t.style.top = pp + "px", t.style.left = mp + "px", t.style.zIndex = hp.toString(), t.style.backgroundColor = "#FF0000", t.title = "select to enable accessibility for this content", t.addEventListener("focus", function() {
			e._isMobileAccessibility = !0, e.activate(), e.destroyTouchHook();
		}), document.body.appendChild(t), this._hookDiv = t;
	}, e.prototype.destroyTouchHook = function() {
		this._hookDiv &&= (document.body.removeChild(this._hookDiv), null);
	}, e.prototype.activate = function() {
		var e;
		this._isActive || (this._isActive = !0, globalThis.document.addEventListener("mousemove", this._onMouseMove, !0), globalThis.removeEventListener("keydown", this._onKeyDown, !1), this.renderer.on("postrender", this.update, this), (e = this.renderer.view.parentNode) == null || e.appendChild(this.div));
	}, e.prototype.deactivate = function() {
		var e;
		this._isActive && !this._isMobileAccessibility && (this._isActive = !1, globalThis.document.removeEventListener("mousemove", this._onMouseMove, !0), globalThis.addEventListener("keydown", this._onKeyDown, !1), this.renderer.off("postrender", this.update), (e = this.div.parentNode) == null || e.removeChild(this.div));
	}, e.prototype.updateAccessibleObjects = function(e) {
		if (e.visible && e.accessibleChildren) {
			e.accessible && e.interactive && (e._accessibleActive || this.addChild(e), e.renderId = this.renderId);
			var t = e.children;
			if (t) for (var n = 0; n < t.length; n++) this.updateAccessibleObjects(t[n]);
		}
	}, e.prototype.update = function() {
		var e = performance.now();
		if (!(dt.android.device && e < this.androidUpdateCount) && (this.androidUpdateCount = e + this.androidUpdateFrequency, this.renderer.renderingToScreen)) {
			this.renderer._lastObjectRendered && this.updateAccessibleObjects(this.renderer._lastObjectRendered);
			var t = this.renderer.view.getBoundingClientRect(), n = t.left, r = t.top, i = t.width, a = t.height, o = this.renderer, s = o.width, c = o.height, l = o.resolution, u = i / s * l, d = a / c * l, f = this.div;
			f.style.left = n + "px", f.style.top = r + "px", f.style.width = s + "px", f.style.height = c + "px";
			for (var p = 0; p < this.children.length; p++) {
				var m = this.children[p];
				if (m.renderId !== this.renderId) m._accessibleActive = !1, gn(this.children, p, 1), this.div.removeChild(m._accessibleDiv), this.pool.push(m._accessibleDiv), m._accessibleDiv = null, p--;
				else {
					f = m._accessibleDiv;
					var h = m.hitArea, g = m.worldTransform;
					m.hitArea ? (f.style.left = (g.tx + h.x * g.a) * u + "px", f.style.top = (g.ty + h.y * g.d) * d + "px", f.style.width = h.width * g.a * u + "px", f.style.height = h.height * g.d * d + "px") : (h = m.getBounds(), this.capHitArea(h), f.style.left = h.x * u + "px", f.style.top = h.y * d + "px", f.style.width = h.width * u + "px", f.style.height = h.height * d + "px", f.title !== m.accessibleTitle && m.accessibleTitle !== null && (f.title = m.accessibleTitle), f.getAttribute("aria-label") !== m.accessibleHint && m.accessibleHint !== null && f.setAttribute("aria-label", m.accessibleHint)), (m.accessibleTitle !== f.title || m.tabIndex !== f.tabIndex) && (f.title = m.accessibleTitle, f.tabIndex = m.tabIndex, this.debug && this.updateDebugHTML(f));
				}
			}
			this.renderId++;
		}
	}, e.prototype.updateDebugHTML = function(e) {
		e.innerHTML = "type: " + e.type + "</br> title : " + e.title + "</br> tabIndex: " + e.tabIndex;
	}, e.prototype.capHitArea = function(e) {
		e.x < 0 && (e.width += e.x, e.x = 0), e.y < 0 && (e.height += e.y, e.y = 0);
		var t = this.renderer, n = t.width, r = t.height;
		e.x + e.width > n && (e.width = n - e.x), e.y + e.height > r && (e.height = r - e.y);
	}, e.prototype.addChild = function(e) {
		var t = this.pool.pop();
		t || (t = document.createElement("button"), t.style.width = cp + "px", t.style.height = cp + "px", t.style.backgroundColor = this.debug ? "rgba(255,255,255,0.5)" : "transparent", t.style.position = "absolute", t.style.zIndex = dp.toString(), t.style.borderStyle = "none", navigator.userAgent.toLowerCase().indexOf("chrome") > -1 ? t.setAttribute("aria-live", "off") : t.setAttribute("aria-live", "polite"), navigator.userAgent.match(/rv:.*Gecko\//) ? t.setAttribute("aria-relevant", "additions") : t.setAttribute("aria-relevant", "text"), t.addEventListener("click", this._onClick.bind(this)), t.addEventListener("focus", this._onFocus.bind(this)), t.addEventListener("focusout", this._onFocusOut.bind(this))), t.style.pointerEvents = e.accessiblePointerEvents, t.type = e.accessibleType, e.accessibleTitle && e.accessibleTitle !== null ? t.title = e.accessibleTitle : e.accessibleHint && e.accessibleHint !== null || (t.title = "displayObject " + e.tabIndex), e.accessibleHint && e.accessibleHint !== null && t.setAttribute("aria-label", e.accessibleHint), this.debug && this.updateDebugHTML(t), e._accessibleActive = !0, e._accessibleDiv = t, t.displayObject = e, this.children.push(e), this.div.appendChild(e._accessibleDiv), e._accessibleDiv.tabIndex = e.tabIndex;
	}, e.prototype._onClick = function(e) {
		var t = this.renderer.plugins.interaction, n = e.target.displayObject, r = t.eventData;
		t.dispatchEvent(n, "click", r), t.dispatchEvent(n, "pointertap", r), t.dispatchEvent(n, "tap", r);
	}, e.prototype._onFocus = function(e) {
		e.target.getAttribute("aria-live") || e.target.setAttribute("aria-live", "assertive");
		var t = this.renderer.plugins.interaction, n = e.target.displayObject, r = t.eventData;
		t.dispatchEvent(n, "mouseover", r);
	}, e.prototype._onFocusOut = function(e) {
		e.target.getAttribute("aria-live") || e.target.setAttribute("aria-live", "polite");
		var t = this.renderer.plugins.interaction, n = e.target.displayObject, r = t.eventData;
		t.dispatchEvent(n, "mouseout", r);
	}, e.prototype._onKeyDown = function(e) {
		e.keyCode === sp && this.activate();
	}, e.prototype._onMouseMove = function(e) {
		(e.movementX !== 0 || e.movementY !== 0) && this.deactivate();
	}, e.prototype.destroy = function() {
		this.destroyTouchHook(), this.div = null, globalThis.document.removeEventListener("mousemove", this._onMouseMove, !0), globalThis.removeEventListener("keydown", this._onKeyDown), this.pool = null, this.children = null, this.renderer = null;
	}, e.extension = {
		name: "accessibility",
		type: [K.RendererPlugin, K.CanvasRendererPlugin]
	}, e;
}(), 
// node_modules/@pixi/interaction/dist/esm/interaction.mjs
_p = function() {
	function e() {
		this.pressure = 0, this.rotationAngle = 0, this.twist = 0, this.tangentialPressure = 0, this.global = new V(), this.target = null, this.originalEvent = null, this.identifier = null, this.isPrimary = !1, this.button = 0, this.buttons = 0, this.width = 0, this.height = 0, this.tiltX = 0, this.tiltY = 0, this.pointerType = null, this.pressure = 0, this.rotationAngle = 0, this.twist = 0, this.tangentialPressure = 0;
	}
	return Object.defineProperty(e.prototype, "pointerId", {
		get: function() {
			return this.identifier;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.getLocalPosition = function(e, t, n) {
		return e.worldTransform.applyInverse(n || this.global, t);
	}, e.prototype.copyEvent = function(e) {
		"isPrimary" in e && e.isPrimary && (this.isPrimary = !0), this.button = "button" in e && e.button;
		var t = "buttons" in e && e.buttons;
		this.buttons = Number.isInteger(t) ? t : "which" in e && e.which, this.width = "width" in e && e.width, this.height = "height" in e && e.height, this.tiltX = "tiltX" in e && e.tiltX, this.tiltY = "tiltY" in e && e.tiltY, this.pointerType = "pointerType" in e && e.pointerType, this.pressure = "pressure" in e && e.pressure, this.rotationAngle = "rotationAngle" in e && e.rotationAngle, this.twist = "twist" in e && e.twist || 0, this.tangentialPressure = "tangentialPressure" in e && e.tangentialPressure || 0;
	}, e.prototype.reset = function() {
		this.isPrimary = !1;
	}, e;
}(), em = function(e, t) {
	return em = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, em(e, t);
}, tm = function() {
	function e() {
		this.stopped = !1, this.stopsPropagatingAt = null, this.stopPropagationHint = !1, this.target = null, this.currentTarget = null, this.type = null, this.data = null;
	}
	return e.prototype.stopPropagation = function() {
		this.stopped = !0, this.stopPropagationHint = !0, this.stopsPropagatingAt = this.currentTarget;
	}, e.prototype.reset = function() {
		this.stopped = !1, this.stopsPropagatingAt = null, this.stopPropagationHint = !1, this.currentTarget = null, this.target = null;
	}, e;
}(), nm = function() {
	function e(t) {
		this._pointerId = t, this._flags = e.FLAGS.NONE;
	}
	return e.prototype._doSet = function(e, t) {
		t ? this._flags |= e : this._flags &= ~e;
	}, Object.defineProperty(e.prototype, "pointerId", {
		get: function() {
			return this._pointerId;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "flags", {
		get: function() {
			return this._flags;
		},
		set: function(e) {
			this._flags = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "none", {
		get: function() {
			return this._flags === e.FLAGS.NONE;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "over", {
		get: function() {
			return (this._flags & e.FLAGS.OVER) !== 0;
		},
		set: function(t) {
			this._doSet(e.FLAGS.OVER, t);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "rightDown", {
		get: function() {
			return (this._flags & e.FLAGS.RIGHT_DOWN) !== 0;
		},
		set: function(t) {
			this._doSet(e.FLAGS.RIGHT_DOWN, t);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "leftDown", {
		get: function() {
			return (this._flags & e.FLAGS.LEFT_DOWN) !== 0;
		},
		set: function(t) {
			this._doSet(e.FLAGS.LEFT_DOWN, t);
		},
		enumerable: !1,
		configurable: !0
	}), e.FLAGS = Object.freeze({
		NONE: 0,
		OVER: 1,
		LEFT_DOWN: 2,
		RIGHT_DOWN: 4
	}), e;
}(), rm = function() {
	function e() {
		this._tempPoint = new V();
	}
	return e.prototype.recursiveFindHit = function(e, t, n, r, i) {
		if (!t || !t.visible) return !1;
		var a = e.data.global;
		i = t.interactive || i;
		var o = !1, s = i, c = !0;
		if (t.hitArea) r && (t.worldTransform.applyInverse(a, this._tempPoint), t.hitArea.contains(this._tempPoint.x, this._tempPoint.y) ? o = !0 : c = r = !1), s = !1;
		else if (t._mask && r) {
			var l = t._mask.isMaskData ? t._mask.maskObject : t._mask;
			l && !l.containsPoint?.call(l, a) && (r = !1);
		}
		if (c && t.interactiveChildren && t.children) for (var u = t.children, d = u.length - 1; d >= 0; d--) {
			var f = u[d], p = this.recursiveFindHit(e, f, n, r, s);
			if (p) {
				if (!f.parent) continue;
				s = !1, p && (e.target && (r = !1), o = !0);
			}
		}
		return i && (r && !e.target && !t.hitArea && t.containsPoint && t.containsPoint(a) && (o = !0), t.interactive && (o && !e.target && (e.target = t), n && n(e, t, !!o))), o;
	}, e.prototype.findHit = function(e, t, n, r) {
		this.recursiveFindHit(e, t, n, r, !1);
	}, e;
}();
G.mixin({
	interactive: !1,
	interactiveChildren: !0,
	hitArea: null,
	get buttonMode() {
		return this.cursor === "pointer";
	},
	set buttonMode(e) {
		e ? this.cursor = "pointer" : this.cursor === "pointer" && (this.cursor = null);
	},
	cursor: null,
	get trackedPointers() {
		return this._trackedPointers === void 0 && (this._trackedPointers = {}), this._trackedPointers;
	},
	_trackedPointers: void 0
});
var im = 1, am = {
	target: null,
	data: { global: null }
}, om = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		em(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t, n) {
		var r = e.call(this) || this;
		return n ||= {}, r.renderer = t, r.autoPreventDefault = n.autoPreventDefault === void 0 || n.autoPreventDefault, r.interactionFrequency = n.interactionFrequency || 10, r.mouse = new _p(), r.mouse.identifier = im, r.mouse.global.set(-999999), r.activeInteractionData = {}, r.activeInteractionData[im] = r.mouse, r.interactionDataPool = [], r.eventData = new tm(), r.interactionDOMElement = null, r.moveWhenInside = !1, r.eventsAdded = !1, r.tickerAdded = !1, r.mouseOverRenderer = !("PointerEvent" in globalThis), r.supportsTouchEvents = "ontouchstart" in globalThis, r.supportsPointerEvents = !!globalThis.PointerEvent, r.onPointerUp = r.onPointerUp.bind(r), r.processPointerUp = r.processPointerUp.bind(r), r.onPointerCancel = r.onPointerCancel.bind(r), r.processPointerCancel = r.processPointerCancel.bind(r), r.onPointerDown = r.onPointerDown.bind(r), r.processPointerDown = r.processPointerDown.bind(r), r.onPointerMove = r.onPointerMove.bind(r), r.processPointerMove = r.processPointerMove.bind(r), r.onPointerOut = r.onPointerOut.bind(r), r.processPointerOverOut = r.processPointerOverOut.bind(r), r.onPointerOver = r.onPointerOver.bind(r), r.cursorStyles = {
			default: "inherit",
			pointer: "pointer"
		}, r.currentCursorMode = null, r.cursor = null, r.resolution = 1, r.delayedEvents = [], r.search = new rm(), r._tempDisplayObject = new hi(), r._eventListenerOptions = {
			capture: !0,
			passive: !1
		}, r._useSystemTicker = n.useSystemTicker === void 0 || n.useSystemTicker, r.setTargetElement(r.renderer.view, r.renderer.resolution), r;
	}
	return Object.defineProperty(t.prototype, "useSystemTicker", {
		get: function() {
			return this._useSystemTicker;
		},
		set: function(e) {
			this._useSystemTicker = e, e ? this.addTickerListener() : this.removeTickerListener();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "lastObjectRendered", {
		get: function() {
			return this.renderer._lastObjectRendered || this._tempDisplayObject;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.hitTest = function(e, t) {
		return am.target = null, am.data.global = e, t ||= this.lastObjectRendered, this.processInteractive(am, t, null, !0), am.target;
	}, t.prototype.setTargetElement = function(e, t) {
		t === void 0 && (t = 1), this.removeTickerListener(), this.removeEvents(), this.interactionDOMElement = e, this.resolution = t, this.addEvents(), this.addTickerListener();
	}, t.prototype.addTickerListener = function() {
		!this.tickerAdded && this.interactionDOMElement && this._useSystemTicker && (oa.system.add(this.tickerUpdate, this, ia.INTERACTION), this.tickerAdded = !0);
	}, t.prototype.removeTickerListener = function() {
		this.tickerAdded &&= (oa.system.remove(this.tickerUpdate, this), !1);
	}, t.prototype.addEvents = function() {
		if (!this.eventsAdded && this.interactionDOMElement) {
			var e = this.interactionDOMElement.style;
			globalThis.navigator.msPointerEnabled ? (e.msContentZooming = "none", e.msTouchAction = "none") : this.supportsPointerEvents && (e.touchAction = "none"), this.supportsPointerEvents ? (globalThis.document.addEventListener("pointermove", this.onPointerMove, this._eventListenerOptions), this.interactionDOMElement.addEventListener("pointerdown", this.onPointerDown, this._eventListenerOptions), this.interactionDOMElement.addEventListener("pointerleave", this.onPointerOut, this._eventListenerOptions), this.interactionDOMElement.addEventListener("pointerover", this.onPointerOver, this._eventListenerOptions), globalThis.addEventListener("pointercancel", this.onPointerCancel, this._eventListenerOptions), globalThis.addEventListener("pointerup", this.onPointerUp, this._eventListenerOptions)) : (globalThis.document.addEventListener("mousemove", this.onPointerMove, this._eventListenerOptions), this.interactionDOMElement.addEventListener("mousedown", this.onPointerDown, this._eventListenerOptions), this.interactionDOMElement.addEventListener("mouseout", this.onPointerOut, this._eventListenerOptions), this.interactionDOMElement.addEventListener("mouseover", this.onPointerOver, this._eventListenerOptions), globalThis.addEventListener("mouseup", this.onPointerUp, this._eventListenerOptions)), this.supportsTouchEvents && (this.interactionDOMElement.addEventListener("touchstart", this.onPointerDown, this._eventListenerOptions), this.interactionDOMElement.addEventListener("touchcancel", this.onPointerCancel, this._eventListenerOptions), this.interactionDOMElement.addEventListener("touchend", this.onPointerUp, this._eventListenerOptions), this.interactionDOMElement.addEventListener("touchmove", this.onPointerMove, this._eventListenerOptions)), this.eventsAdded = !0;
		}
	}, t.prototype.removeEvents = function() {
		if (this.eventsAdded && this.interactionDOMElement) {
			var e = this.interactionDOMElement.style;
			globalThis.navigator.msPointerEnabled ? (e.msContentZooming = "", e.msTouchAction = "") : this.supportsPointerEvents && (e.touchAction = ""), this.supportsPointerEvents ? (globalThis.document.removeEventListener("pointermove", this.onPointerMove, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("pointerdown", this.onPointerDown, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("pointerleave", this.onPointerOut, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("pointerover", this.onPointerOver, this._eventListenerOptions), globalThis.removeEventListener("pointercancel", this.onPointerCancel, this._eventListenerOptions), globalThis.removeEventListener("pointerup", this.onPointerUp, this._eventListenerOptions)) : (globalThis.document.removeEventListener("mousemove", this.onPointerMove, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("mousedown", this.onPointerDown, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("mouseout", this.onPointerOut, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("mouseover", this.onPointerOver, this._eventListenerOptions), globalThis.removeEventListener("mouseup", this.onPointerUp, this._eventListenerOptions)), this.supportsTouchEvents && (this.interactionDOMElement.removeEventListener("touchstart", this.onPointerDown, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("touchcancel", this.onPointerCancel, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("touchend", this.onPointerUp, this._eventListenerOptions), this.interactionDOMElement.removeEventListener("touchmove", this.onPointerMove, this._eventListenerOptions)), this.interactionDOMElement = null, this.eventsAdded = !1;
		}
	}, t.prototype.tickerUpdate = function(e) {
		this._deltaTime += e, this._deltaTime < this.interactionFrequency || (this._deltaTime = 0, this.update());
	}, t.prototype.update = function() {
		if (this.interactionDOMElement) {
			if (this._didMove) this._didMove = !1;
			else {
				for (var e in this.cursor = null, this.activeInteractionData) if (this.activeInteractionData.hasOwnProperty(e)) {
					var t = this.activeInteractionData[e];
					if (t.originalEvent && t.pointerType !== "touch") {
						var n = this.configureInteractionEventForDOMEvent(this.eventData, t.originalEvent, t);
						this.processInteractive(n, this.lastObjectRendered, this.processPointerOverOut, !0);
					}
				}
				this.setCursorMode(this.cursor);
			}
		}
	}, t.prototype.setCursorMode = function(e) {
		e ||= "default";
		var t = !0;
		if (globalThis.OffscreenCanvas && this.interactionDOMElement instanceof OffscreenCanvas && (t = !1), this.currentCursorMode !== e) {
			this.currentCursorMode = e;
			var n = this.cursorStyles[e];
			if (n) switch (typeof n) {
				case "string":
					t && (this.interactionDOMElement.style.cursor = n);
					break;
				case "function":
					n(e);
					break;
				case "object": t && Object.assign(this.interactionDOMElement.style, n);
			}
			else t && typeof e == "string" && !Object.prototype.hasOwnProperty.call(this.cursorStyles, e) && (this.interactionDOMElement.style.cursor = e);
		}
	}, t.prototype.dispatchEvent = function(e, t, n) {
		n.stopPropagationHint && e !== n.stopsPropagatingAt || (n.currentTarget = e, n.type = t, e.emit(t, n), e[t] && e[t](n));
	}, t.prototype.delayDispatchEvent = function(e, t, n) {
		this.delayedEvents.push({
			displayObject: e,
			eventString: t,
			eventData: n
		});
	}, t.prototype.mapPositionToPoint = function(e, t, n) {
		var r = this.interactionDOMElement.parentElement ? this.interactionDOMElement.getBoundingClientRect() : {
			x: 0,
			y: 0,
			width: this.interactionDOMElement.width,
			height: this.interactionDOMElement.height,
			left: 0,
			top: 0
		}, i = 1 / this.resolution;
		e.x = (t - r.left) * (this.interactionDOMElement.width / r.width) * i, e.y = (n - r.top) * (this.interactionDOMElement.height / r.height) * i;
	}, t.prototype.processInteractive = function(e, t, n, r) {
		var i = this.search.findHit(e, t, n, r), a = this.delayedEvents;
		if (!a.length) return i;
		e.stopPropagationHint = !1;
		var o = a.length;
		this.delayedEvents = [];
		for (var s = 0; s < o; s++) {
			var c = a[s], l = c.displayObject, u = c.eventString, d = c.eventData;
			d.stopsPropagatingAt === l && (d.stopPropagationHint = !0), this.dispatchEvent(l, u, d);
		}
		return i;
	}, t.prototype.onPointerDown = function(e) {
		if (!(this.supportsTouchEvents && e.pointerType === "touch")) {
			var t = this.normalizeToPointerData(e);
			this.autoPreventDefault && t[0].isNormalized && (e.cancelable || !("cancelable" in e)) && e.preventDefault();
			for (var n = t.length, r = 0; r < n; r++) {
				var i = t[r], a = this.getInteractionDataForPointerId(i), o = this.configureInteractionEventForDOMEvent(this.eventData, i, a);
				if (o.data.originalEvent = e, this.processInteractive(o, this.lastObjectRendered, this.processPointerDown, !0), this.emit("pointerdown", o), i.pointerType === "touch") this.emit("touchstart", o);
				else if (i.pointerType === "mouse" || i.pointerType === "pen") {
					var s = i.button === 2;
					this.emit(s ? "rightdown" : "mousedown", this.eventData);
				}
			}
		}
	}, t.prototype.processPointerDown = function(e, t, n) {
		var r = e.data, i = e.data.identifier;
		if (n) {
			if (t.trackedPointers[i] || (t.trackedPointers[i] = new nm(i)), this.dispatchEvent(t, "pointerdown", e), r.pointerType === "touch") this.dispatchEvent(t, "touchstart", e);
			else if (r.pointerType === "mouse" || r.pointerType === "pen") {
				var a = r.button === 2;
				a ? t.trackedPointers[i].rightDown = !0 : t.trackedPointers[i].leftDown = !0, this.dispatchEvent(t, a ? "rightdown" : "mousedown", e);
			}
		}
	}, t.prototype.onPointerComplete = function(e, t, n) {
		var r = this.normalizeToPointerData(e), i = r.length, a = e.target;
		e.composedPath && e.composedPath().length > 0 && (a = e.composedPath()[0]);
		for (var o = a === this.interactionDOMElement ? "" : "outside", s = 0; s < i; s++) {
			var c = r[s], l = this.getInteractionDataForPointerId(c), u = this.configureInteractionEventForDOMEvent(this.eventData, c, l);
			if (u.data.originalEvent = e, this.processInteractive(u, this.lastObjectRendered, n, t || !o), this.emit(t ? "pointercancel" : "pointerup" + o, u), c.pointerType === "mouse" || c.pointerType === "pen") {
				var d = c.button === 2;
				this.emit(d ? "rightup" + o : "mouseup" + o, u);
			} else c.pointerType === "touch" && (this.emit(t ? "touchcancel" : "touchend" + o, u), this.releaseInteractionDataForPointerId(c.pointerId));
		}
	}, t.prototype.onPointerCancel = function(e) {
		this.supportsTouchEvents && e.pointerType === "touch" || this.onPointerComplete(e, !0, this.processPointerCancel);
	}, t.prototype.processPointerCancel = function(e, t) {
		var n = e.data, r = e.data.identifier;
		t.trackedPointers[r] !== void 0 && (delete t.trackedPointers[r], this.dispatchEvent(t, "pointercancel", e), n.pointerType === "touch" && this.dispatchEvent(t, "touchcancel", e));
	}, t.prototype.onPointerUp = function(e) {
		this.supportsTouchEvents && e.pointerType === "touch" || this.onPointerComplete(e, !1, this.processPointerUp);
	}, t.prototype.processPointerUp = function(e, t, n) {
		var r = e.data, i = e.data.identifier, a = t.trackedPointers[i], o = r.pointerType === "touch", s = r.pointerType === "mouse" || r.pointerType === "pen", c = !1;
		if (s) {
			var l = r.button === 2, u = nm.FLAGS, d = l ? u.RIGHT_DOWN : u.LEFT_DOWN, f = a !== void 0 && a.flags & d;
			n ? (this.dispatchEvent(t, l ? "rightup" : "mouseup", e), f && (this.dispatchEvent(t, l ? "rightclick" : "click", e), c = !0)) : f && this.dispatchEvent(t, l ? "rightupoutside" : "mouseupoutside", e), a && (l ? a.rightDown = !1 : a.leftDown = !1);
		}
		n ? (this.dispatchEvent(t, "pointerup", e), o && this.dispatchEvent(t, "touchend", e), a && ((!s || c) && this.dispatchEvent(t, "pointertap", e), o && (this.dispatchEvent(t, "tap", e), a.over = !1))) : a && (this.dispatchEvent(t, "pointerupoutside", e), o && this.dispatchEvent(t, "touchendoutside", e)), a && a.none && delete t.trackedPointers[i];
	}, t.prototype.onPointerMove = function(e) {
		if (!(this.supportsTouchEvents && e.pointerType === "touch")) {
			var t = this.normalizeToPointerData(e);
			(t[0].pointerType === "mouse" || t[0].pointerType === "pen") && (this._didMove = !0, this.cursor = null);
			for (var n = t.length, r = 0; r < n; r++) {
				var i = t[r], a = this.getInteractionDataForPointerId(i), o = this.configureInteractionEventForDOMEvent(this.eventData, i, a);
				o.data.originalEvent = e, this.processInteractive(o, this.lastObjectRendered, this.processPointerMove, !0), this.emit("pointermove", o), i.pointerType === "touch" && this.emit("touchmove", o), (i.pointerType === "mouse" || i.pointerType === "pen") && this.emit("mousemove", o);
			}
			t[0].pointerType === "mouse" && this.setCursorMode(this.cursor);
		}
	}, t.prototype.processPointerMove = function(e, t, n) {
		var r = e.data, i = r.pointerType === "touch", a = r.pointerType === "mouse" || r.pointerType === "pen";
		a && this.processPointerOverOut(e, t, n), (!this.moveWhenInside || n) && (this.dispatchEvent(t, "pointermove", e), i && this.dispatchEvent(t, "touchmove", e), a && this.dispatchEvent(t, "mousemove", e));
	}, t.prototype.onPointerOut = function(e) {
		if (!(this.supportsTouchEvents && e.pointerType === "touch")) {
			var t = this.normalizeToPointerData(e)[0];
			t.pointerType === "mouse" && (this.mouseOverRenderer = !1, this.setCursorMode(null));
			var n = this.getInteractionDataForPointerId(t), r = this.configureInteractionEventForDOMEvent(this.eventData, t, n);
			r.data.originalEvent = t, this.processInteractive(r, this.lastObjectRendered, this.processPointerOverOut, !1), this.emit("pointerout", r), t.pointerType === "mouse" || t.pointerType === "pen" ? this.emit("mouseout", r) : this.releaseInteractionDataForPointerId(n.identifier);
		}
	}, t.prototype.processPointerOverOut = function(e, t, n) {
		var r = e.data, i = e.data.identifier, a = r.pointerType === "mouse" || r.pointerType === "pen", o = t.trackedPointers[i];
		n && !o && (o = t.trackedPointers[i] = new nm(i)), o !== void 0 && (n && this.mouseOverRenderer ? (o.over || (o.over = !0, this.delayDispatchEvent(t, "pointerover", e), a && this.delayDispatchEvent(t, "mouseover", e)), a && this.cursor === null && (this.cursor = t.cursor)) : o.over && (o.over = !1, this.dispatchEvent(t, "pointerout", this.eventData), a && this.dispatchEvent(t, "mouseout", e), o.none && delete t.trackedPointers[i]));
	}, t.prototype.onPointerOver = function(e) {
		if (!(this.supportsTouchEvents && e.pointerType === "touch")) {
			var t = this.normalizeToPointerData(e)[0], n = this.getInteractionDataForPointerId(t), r = this.configureInteractionEventForDOMEvent(this.eventData, t, n);
			r.data.originalEvent = t, t.pointerType === "mouse" && (this.mouseOverRenderer = !0), this.emit("pointerover", r), (t.pointerType === "mouse" || t.pointerType === "pen") && this.emit("mouseover", r);
		}
	}, t.prototype.getInteractionDataForPointerId = function(e) {
		var t = e.pointerId, n;
		return t === im || e.pointerType === "mouse" ? n = this.mouse : this.activeInteractionData[t] ? n = this.activeInteractionData[t] : (n = this.interactionDataPool.pop() || new _p(), n.identifier = t, this.activeInteractionData[t] = n), n.copyEvent(e), n;
	}, t.prototype.releaseInteractionDataForPointerId = function(e) {
		var t = this.activeInteractionData[e];
		t && (delete this.activeInteractionData[e], t.reset(), this.interactionDataPool.push(t));
	}, t.prototype.configureInteractionEventForDOMEvent = function(e, t, n) {
		return e.data = n, this.mapPositionToPoint(n.global, t.clientX, t.clientY), t.pointerType === "touch" && (t.globalX = n.global.x, t.globalY = n.global.y), n.originalEvent = t, e.reset(), e;
	}, t.prototype.normalizeToPointerData = function(e) {
		var t = [];
		if (this.supportsTouchEvents && e instanceof TouchEvent) for (var n = 0, r = e.changedTouches.length; n < r; n++) {
			var i = e.changedTouches[n];
			i.button === void 0 && (i.button = +!!e.touches.length), i.buttons === void 0 && (i.buttons = +!!e.touches.length), i.isPrimary === void 0 && (i.isPrimary = e.touches.length === 1 && e.type === "touchstart"), i.width === void 0 && (i.width = i.radiusX || 1), i.height === void 0 && (i.height = i.radiusY || 1), i.tiltX === void 0 && (i.tiltX = 0), i.tiltY === void 0 && (i.tiltY = 0), i.pointerType === void 0 && (i.pointerType = "touch"), i.pointerId === void 0 && (i.pointerId = i.identifier || 0), i.pressure === void 0 && (i.pressure = i.force || .5), i.twist === void 0 && (i.twist = 0), i.tangentialPressure === void 0 && (i.tangentialPressure = 0), i.layerX === void 0 && (i.layerX = i.offsetX = i.clientX), i.layerY === void 0 && (i.layerY = i.offsetY = i.clientY), i.isNormalized = !0, t.push(i);
		}
		else if (!globalThis.MouseEvent || e instanceof MouseEvent && (!this.supportsPointerEvents || !(e instanceof globalThis.PointerEvent))) {
			var a = e;
			a.isPrimary === void 0 && (a.isPrimary = !0), a.width === void 0 && (a.width = 1), a.height === void 0 && (a.height = 1), a.tiltX === void 0 && (a.tiltX = 0), a.tiltY === void 0 && (a.tiltY = 0), a.pointerType === void 0 && (a.pointerType = "mouse"), a.pointerId === void 0 && (a.pointerId = im), a.pressure === void 0 && (a.pressure = .5), a.twist === void 0 && (a.twist = 0), a.tangentialPressure === void 0 && (a.tangentialPressure = 0), a.isNormalized = !0, t.push(a);
		} else t.push(e);
		return t;
	}, t.prototype.destroy = function() {
		this.removeEvents(), this.removeTickerListener(), this.removeAllListeners(), this.renderer = null, this.mouse = null, this.eventData = null, this.interactionDOMElement = null, this.onPointerDown = null, this.processPointerDown = null, this.onPointerUp = null, this.processPointerUp = null, this.onPointerCancel = null, this.processPointerCancel = null, this.onPointerMove = null, this.processPointerMove = null, this.onPointerOut = null, this.processPointerOverOut = null, this.onPointerOver = null, this.search = null;
	}, t.extension = {
		name: "interaction",
		type: [K.RendererPlugin, K.CanvasRendererPlugin]
	}, t;
}(mt.default), 
// node_modules/@pixi/extract/dist/esm/extract.mjs
sm = new H(), cm = 4, lm = function() {
	function e(e) {
		this.renderer = e;
	}
	return e.prototype.image = function(e, t, n) {
		var r = new Image();
		return r.src = this.base64(e, t, n), r;
	}, e.prototype.base64 = function(e, t, n) {
		return this.canvas(e).toDataURL(t, n);
	}, e.prototype.canvas = function(t, n) {
		var r = this._rawPixels(t, n), i = r.pixels, a = r.width, o = r.height, s = r.flipY, c = new cr(a, o, 1), l = c.context.getImageData(0, 0, a, o);
		if (e.arrayPostDivide(i, l.data), c.context.putImageData(l, 0, 0), s) {
			var u = new cr(c.width, c.height, 1);
			u.context.scale(1, -1), u.context.drawImage(c.canvas, 0, -o), c.destroy(), c = u;
		}
		return c.canvas;
	}, e.prototype.pixels = function(t, n) {
		var r = this._rawPixels(t, n).pixels;
		return e.arrayPostDivide(r, r), r;
	}, e.prototype._rawPixels = function(e, t) {
		var n = this.renderer, r, i = !1, a, o = !1;
		if (e) {
			if (e instanceof mo) a = e;
			else {
				var s = n.context.webGLVersion >= 2 ? n.multisample : R.NONE;
				if (a = this.renderer.generateTexture(e, { multisample: s }), s !== R.NONE) {
					var c = mo.create({
						width: a.width,
						height: a.height
					});
					n.framebuffer.bind(a.framebuffer), n.framebuffer.blit(c.framebuffer), n.framebuffer.bind(null), a.destroy(!0), a = c;
				}
				o = !0;
			}
		}
		a ? (r = a.baseTexture.resolution, t ??= a.frame, i = !1, n.renderTexture.bind(a)) : (r = n.resolution, t || (t = sm, t.width = n.width, t.height = n.height), i = !0, n.renderTexture.bind(null));
		var l = Math.round(t.width * r), u = Math.round(t.height * r), d = new Uint8Array(cm * l * u), f = n.gl;
		return f.readPixels(Math.round(t.x * r), Math.round(t.y * r), l, u, f.RGBA, f.UNSIGNED_BYTE, d), o && a.destroy(!0), {
			pixels: d,
			width: l,
			height: u,
			flipY: i
		};
	}, e.prototype.destroy = function() {
		this.renderer = null;
	}, e.arrayPostDivide = function(e, t) {
		for (var n = 0; n < e.length; n += 4) {
			var r = t[n + 3] = e[n + 3];
			r === 0 ? (t[n] = e[n], t[n + 1] = e[n + 1], t[n + 2] = e[n + 2]) : (t[n] = Math.round(Math.min(e[n] * 255 / r, 255)), t[n + 1] = Math.round(Math.min(e[n + 1] * 255 / r, 255)), t[n + 2] = Math.round(Math.min(e[n + 2] * 255 / r, 255)));
		}
	}, e.extension = {
		name: "extract",
		type: K.RendererPlugin
	}, e;
}(), 
// node_modules/@pixi/loaders/dist/esm/loaders.mjs
um = function() {
	function e(e, t, n) {
		t === void 0 && (t = !1), this._fn = e, this._once = t, this._thisArg = n, this._next = this._prev = this._owner = null;
	}
	return e.prototype.detach = function() {
		return this._owner !== null && (this._owner.detach(this), !0);
	}, e;
}();
function dm(e, t) {
	return e._head ? (e._tail._next = t, t._prev = e._tail) : e._head = t, e._tail = t, t._owner = e, t;
}
var fm = function() {
	function e() {
		this._head = this._tail = void 0;
	}
	return e.prototype.handlers = function(e) {
		e === void 0 && (e = !1);
		var t = this._head;
		if (e) return !!t;
		for (var n = []; t;) n.push(t), t = t._next;
		return n;
	}, e.prototype.has = function(e) {
		if (!(e instanceof um)) throw Error("MiniSignal#has(): First arg must be a SignalBinding object.");
		return e._owner === this;
	}, e.prototype.dispatch = function() {
		for (var e = arguments, t = [], n = 0; n < arguments.length; n++) t[n] = e[n];
		var r = this._head;
		if (!r) return !1;
		for (; r;) r._once && this.detach(r), r._fn.apply(r._thisArg, t), r = r._next;
		return !0;
	}, e.prototype.add = function(e, t) {
		if (t === void 0 && (t = null), typeof e != "function") throw Error("MiniSignal#add(): First arg must be a Function.");
		return dm(this, new um(e, !1, t));
	}, e.prototype.once = function(e, t) {
		if (t === void 0 && (t = null), typeof e != "function") throw Error("MiniSignal#once(): First arg must be a Function.");
		return dm(this, new um(e, !0, t));
	}, e.prototype.detach = function(e) {
		if (!(e instanceof um)) throw Error("MiniSignal#detach(): First arg must be a SignalBinding object.");
		return e._owner === this && (e._prev && (e._prev._next = e._next), e._next && (e._next._prev = e._prev), e === this._head ? (this._head = e._next, e._next === null && (this._tail = null)) : e === this._tail && (this._tail = e._prev, this._tail._next = null), e._owner = null), this;
	}, e.prototype.detachAll = function() {
		var e = this._head;
		if (!e) return this;
		for (this._head = this._tail = null; e;) e._owner = null, e = e._next;
		return this;
	}, e;
}();
function pm(e, t) {
	t ||= {};
	for (var n = {
		key: [
			"source",
			"protocol",
			"authority",
			"userInfo",
			"user",
			"password",
			"host",
			"port",
			"relative",
			"path",
			"directory",
			"file",
			"query",
			"anchor"
		],
		q: {
			name: "queryKey",
			parser: /(?:^|&)([^&=]*)=?([^&]*)/g
		},
		parser: {
			strict: /^(?:([^:\/?#]+):)?(?:\/\/((?:(([^:@]*)(?::([^:@]*))?)?@)?([^:\/?#]*)(?::(\d*))?))?((((?:[^?#\/]*\/)*)([^?#]*))(?:\?([^#]*))?(?:#(.*))?)/,
			loose: /^(?:(?![^:@]+:[^:@\/]*@)([^:\/?#.]+):)?(?:\/\/)?((?:(([^:@]*)(?::([^:@]*))?)?@)?([^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/
		}
	}, r = n.parser[t.strictMode ? "strict" : "loose"].exec(e), i = {}, a = 14; a--;) i[n.key[a]] = r[a] || "";
	return i[n.q.name] = {}, i[n.key[12]].replace(n.q.parser, function(e, t, r) {
		t && (i[n.q.name][t] = r);
	}), i;
}
var mm, hm = null, gm = 0, _m = 200, eh = 204, th = 1223, nh = 2;
function rh() {}
function ih(e, t, n) {
	t && t.indexOf(".") === 0 && (t = t.substring(1)), t && (e[t] = n);
}
function ah(e) {
	return e.toString().replace("object ", "");
}
var Z = function() {
	function e(t, n, r) {
		if (this._dequeue = rh, this._onLoadBinding = null, this._elementTimer = 0, this._boundComplete = null, this._boundOnError = null, this._boundOnProgress = null, this._boundOnTimeout = null, this._boundXhrOnError = null, this._boundXhrOnTimeout = null, this._boundXhrOnAbort = null, this._boundXhrOnLoad = null, typeof t != "string" || typeof n != "string") throw Error("Both name and url are required for constructing a resource.");
		r ||= {}, this._flags = 0, this._setFlag(e.STATUS_FLAGS.DATA_URL, n.indexOf("data:") === 0), this.name = t, this.url = n, this.extension = this._getExtension(), this.data = null, this.crossOrigin = r.crossOrigin === !0 ? "anonymous" : r.crossOrigin, this.timeout = r.timeout || 0, this.loadType = r.loadType || this._determineLoadType(), this.xhrType = r.xhrType, this.metadata = r.metadata || {}, this.error = null, this.xhr = null, this.children = [], this.type = e.TYPE.UNKNOWN, this.progressChunk = 0, this._dequeue = rh, this._onLoadBinding = null, this._elementTimer = 0, this._boundComplete = this.complete.bind(this), this._boundOnError = this._onError.bind(this), this._boundOnProgress = this._onProgress.bind(this), this._boundOnTimeout = this._onTimeout.bind(this), this._boundXhrOnError = this._xhrOnError.bind(this), this._boundXhrOnTimeout = this._xhrOnTimeout.bind(this), this._boundXhrOnAbort = this._xhrOnAbort.bind(this), this._boundXhrOnLoad = this._xhrOnLoad.bind(this), this.onStart = new fm(), this.onProgress = new fm(), this.onComplete = new fm(), this.onAfterMiddleware = new fm();
	}
	return e.setExtensionLoadType = function(t, n) {
		ih(e._loadTypeMap, t, n);
	}, e.setExtensionXhrType = function(t, n) {
		ih(e._xhrTypeMap, t, n);
	}, Object.defineProperty(e.prototype, "isDataUrl", {
		get: function() {
			return this._hasFlag(e.STATUS_FLAGS.DATA_URL);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "isComplete", {
		get: function() {
			return this._hasFlag(e.STATUS_FLAGS.COMPLETE);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "isLoading", {
		get: function() {
			return this._hasFlag(e.STATUS_FLAGS.LOADING);
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.complete = function() {
		this._clearEvents(), this._finish();
	}, e.prototype.abort = function(t) {
		if (!this.error) {
			if (this.error = Error(t), this._clearEvents(), this.xhr) this.xhr.abort();
			else if (this.xdr) this.xdr.abort();
			else if (this.data) {
				if (this.data.src) this.data.src = e.EMPTY_GIF;
				else for (; this.data.firstChild;) this.data.removeChild(this.data.firstChild);
			}
			this._finish();
		}
	}, e.prototype.load = function(t) {
		var n = this;
		if (!this.isLoading) {
			if (this.isComplete) t && setTimeout(function() {
				return t(n);
			}, 1);
			else switch (t && this.onComplete.once(t), this._setFlag(e.STATUS_FLAGS.LOADING, !0), this.onStart.dispatch(this), (this.crossOrigin === !1 || typeof this.crossOrigin != "string") && (this.crossOrigin = this._determineCrossOrigin(this.url)), this.loadType) {
				case e.LOAD_TYPE.IMAGE:
					this.type = e.TYPE.IMAGE, this._loadElement("image");
					break;
				case e.LOAD_TYPE.AUDIO:
					this.type = e.TYPE.AUDIO, this._loadSourceElement("audio");
					break;
				case e.LOAD_TYPE.VIDEO:
					this.type = e.TYPE.VIDEO, this._loadSourceElement("video");
					break;
				case e.LOAD_TYPE.XHR:
				default: mm === void 0 && (mm = !(!globalThis.XDomainRequest || "withCredentials" in new XMLHttpRequest())), mm && this.crossOrigin ? this._loadXdr() : this._loadXhr();
			}
		}
	}, e.prototype._hasFlag = function(e) {
		return (this._flags & e) !== 0;
	}, e.prototype._setFlag = function(e, t) {
		this._flags = t ? this._flags | e : this._flags & ~e;
	}, e.prototype._clearEvents = function() {
		clearTimeout(this._elementTimer), this.data && this.data.removeEventListener && (this.data.removeEventListener("error", this._boundOnError, !1), this.data.removeEventListener("load", this._boundComplete, !1), this.data.removeEventListener("progress", this._boundOnProgress, !1), this.data.removeEventListener("canplaythrough", this._boundComplete, !1)), this.xhr && (this.xhr.removeEventListener ? (this.xhr.removeEventListener("error", this._boundXhrOnError, !1), this.xhr.removeEventListener("timeout", this._boundXhrOnTimeout, !1), this.xhr.removeEventListener("abort", this._boundXhrOnAbort, !1), this.xhr.removeEventListener("progress", this._boundOnProgress, !1), this.xhr.removeEventListener("load", this._boundXhrOnLoad, !1)) : (this.xhr.onerror = null, this.xhr.ontimeout = null, this.xhr.onprogress = null, this.xhr.onload = null));
	}, e.prototype._finish = function() {
		if (this.isComplete) throw Error("Complete called again for an already completed resource.");
		this._setFlag(e.STATUS_FLAGS.COMPLETE, !0), this._setFlag(e.STATUS_FLAGS.LOADING, !1), this.onComplete.dispatch(this);
	}, e.prototype._loadElement = function(e) {
		this.data = this.metadata.loadElement ? this.metadata.loadElement : e === "image" && globalThis.Image !== void 0 ? new Image() : document.createElement(e), this.crossOrigin && (this.data.crossOrigin = this.crossOrigin), this.metadata.skipSource || (this.data.src = this.url), this.data.addEventListener("error", this._boundOnError, !1), this.data.addEventListener("load", this._boundComplete, !1), this.data.addEventListener("progress", this._boundOnProgress, !1), this.timeout && (this._elementTimer = setTimeout(this._boundOnTimeout, this.timeout));
	}, e.prototype._loadSourceElement = function(e) {
		if (this.data = this.metadata.loadElement ? this.metadata.loadElement : e === "audio" && globalThis.Audio !== void 0 ? new Audio() : document.createElement(e), this.data === null) this.abort("Unsupported element: " + e);
		else {
			if (this.crossOrigin && (this.data.crossOrigin = this.crossOrigin), !this.metadata.skipSource) {
				if (navigator.isCocoonJS) this.data.src = Array.isArray(this.url) ? this.url[0] : this.url;
				else if (Array.isArray(this.url)) for (var t = this.metadata.mimeType, n = 0; n < this.url.length; ++n) this.data.appendChild(this._createSource(e, this.url[n], Array.isArray(t) ? t[n] : t));
				else {
					var t = this.metadata.mimeType;
					this.data.appendChild(this._createSource(e, this.url, Array.isArray(t) ? t[0] : t));
				}
			}
			this.data.addEventListener("error", this._boundOnError, !1), this.data.addEventListener("load", this._boundComplete, !1), this.data.addEventListener("progress", this._boundOnProgress, !1), this.data.addEventListener("canplaythrough", this._boundComplete, !1), this.data.load(), this.timeout && (this._elementTimer = setTimeout(this._boundOnTimeout, this.timeout));
		}
	}, e.prototype._loadXhr = function() {
		typeof this.xhrType != "string" && (this.xhrType = this._determineXhrType());
		var t = this.xhr = new XMLHttpRequest();
		this.crossOrigin === "use-credentials" && (t.withCredentials = !0), t.open("GET", this.url, !0), t.timeout = this.timeout, t.responseType = this.xhrType === e.XHR_RESPONSE_TYPE.JSON || this.xhrType === e.XHR_RESPONSE_TYPE.DOCUMENT ? e.XHR_RESPONSE_TYPE.TEXT : this.xhrType, t.addEventListener("error", this._boundXhrOnError, !1), t.addEventListener("timeout", this._boundXhrOnTimeout, !1), t.addEventListener("abort", this._boundXhrOnAbort, !1), t.addEventListener("progress", this._boundOnProgress, !1), t.addEventListener("load", this._boundXhrOnLoad, !1), t.send();
	}, e.prototype._loadXdr = function() {
		typeof this.xhrType != "string" && (this.xhrType = this._determineXhrType());
		var e = this.xhr = new globalThis.XDomainRequest();
		e.timeout = this.timeout || 5e3, e.onerror = this._boundXhrOnError, e.ontimeout = this._boundXhrOnTimeout, e.onprogress = this._boundOnProgress, e.onload = this._boundXhrOnLoad, e.open("GET", this.url, !0), setTimeout(function() {
			return e.send();
		}, 1);
	}, e.prototype._createSource = function(e, t, n) {
		n ||= e + "/" + this._getExtension(t);
		var r = document.createElement("source");
		return r.src = t, r.type = n, r;
	}, e.prototype._onError = function(e) {
		this.abort("Failed to load element using: " + e.target.nodeName);
	}, e.prototype._onProgress = function(e) {
		e && e.lengthComputable && this.onProgress.dispatch(this, e.loaded / e.total);
	}, e.prototype._onTimeout = function() {
		this.abort("Load timed out.");
	}, e.prototype._xhrOnError = function() {
		var e = this.xhr;
		this.abort(ah(e) + " Request failed. Status: " + e.status + ", text: \"" + e.statusText + "\"");
	}, e.prototype._xhrOnTimeout = function() {
		var e = this.xhr;
		this.abort(ah(e) + " Request timed out.");
	}, e.prototype._xhrOnAbort = function() {
		var e = this.xhr;
		this.abort(ah(e) + " Request was aborted by the user.");
	}, e.prototype._xhrOnLoad = function() {
		var t = this.xhr, n = "", r = t.status === void 0 ? _m : t.status;
		if ((t.responseType === "" || t.responseType === "text" || t.responseType === void 0) && (n = t.responseText), r === gm && (n.length > 0 || t.responseType === e.XHR_RESPONSE_TYPE.BUFFER) ? r = _m : r === th && (r = eh), (r / 100 | 0) === nh) {
			if (this.xhrType === e.XHR_RESPONSE_TYPE.TEXT) this.data = n, this.type = e.TYPE.TEXT;
			else if (this.xhrType === e.XHR_RESPONSE_TYPE.JSON) try {
				this.data = JSON.parse(n), this.type = e.TYPE.JSON;
			} catch (e) {
				this.abort("Error trying to parse loaded json: " + e);
				return;
			}
			else if (this.xhrType === e.XHR_RESPONSE_TYPE.DOCUMENT) try {
				if (globalThis.DOMParser) {
					var i = new DOMParser();
					this.data = i.parseFromString(n, "text/xml");
				} else {
					var a = document.createElement("div");
					a.innerHTML = n, this.data = a;
				}
				this.type = e.TYPE.XML;
			} catch (e) {
				this.abort("Error trying to parse loaded xml: " + e);
				return;
			}
			else this.data = t.response || n;
		} else {
			this.abort("[" + t.status + "] " + t.statusText + ": " + t.responseURL);
			return;
		}
		this.complete();
	}, e.prototype._determineCrossOrigin = function(e, t) {
		if (e.indexOf("data:") === 0) return "";
		if (globalThis.origin !== globalThis.location.origin) return "anonymous";
		t ||= globalThis.location, hm ||= document.createElement("a"), hm.href = e;
		var n = pm(hm.href, { strictMode: !0 }), r = !n.port && t.port === "" || n.port === t.port, i = n.protocol ? n.protocol + ":" : "";
		return n.host !== t.hostname || !r || i !== t.protocol ? "anonymous" : "";
	}, e.prototype._determineXhrType = function() {
		return e._xhrTypeMap[this.extension] || e.XHR_RESPONSE_TYPE.TEXT;
	}, e.prototype._determineLoadType = function() {
		return e._loadTypeMap[this.extension] || e.LOAD_TYPE.XHR;
	}, e.prototype._getExtension = function(e) {
		e === void 0 && (e = this.url);
		var t = "";
		if (this.isDataUrl) {
			var n = e.indexOf("/");
			t = e.substring(n + 1, e.indexOf(";", n));
		} else {
			var r = e.indexOf("?"), i = e.indexOf("#"), a = Math.min(r > -1 ? r : e.length, i > -1 ? i : e.length);
			e = e.substring(0, a), t = e.substring(e.lastIndexOf(".") + 1);
		}
		return t.toLowerCase();
	}, e.prototype._getMimeFromXhrType = function(t) {
		switch (t) {
			case e.XHR_RESPONSE_TYPE.BUFFER: return "application/octet-binary";
			case e.XHR_RESPONSE_TYPE.BLOB: return "application/blob";
			case e.XHR_RESPONSE_TYPE.DOCUMENT: return "application/xml";
			case e.XHR_RESPONSE_TYPE.JSON: return "application/json";
			case e.XHR_RESPONSE_TYPE.DEFAULT:
			case e.XHR_RESPONSE_TYPE.TEXT:
			default: return "text/plain";
		}
	}, e;
}();
{
	let e = Z ||= {};
	{
		let t = e.STATUS_FLAGS ||= {};
		t[t.NONE = 0] = "NONE", t[t.DATA_URL = 1] = "DATA_URL", t[t.COMPLETE = 2] = "COMPLETE", t[t.LOADING = 4] = "LOADING";
	}
	{
		let t = e.TYPE ||= {};
		t[t.UNKNOWN = 0] = "UNKNOWN", t[t.JSON = 1] = "JSON", t[t.XML = 2] = "XML", t[t.IMAGE = 3] = "IMAGE", t[t.AUDIO = 4] = "AUDIO", t[t.VIDEO = 5] = "VIDEO", t[t.TEXT = 6] = "TEXT";
	}
	{
		let t = e.LOAD_TYPE ||= {};
		t[t.XHR = 1] = "XHR", t[t.IMAGE = 2] = "IMAGE", t[t.AUDIO = 3] = "AUDIO", t[t.VIDEO = 4] = "VIDEO";
	}
	{
		let t = e.XHR_RESPONSE_TYPE ||= {};
		t.DEFAULT = "text", t.BUFFER = "arraybuffer", t.BLOB = "blob", t.DOCUMENT = "document", t.JSON = "json", t.TEXT = "text";
	}
	e._loadTypeMap = {
		gif: e.LOAD_TYPE.IMAGE,
		png: e.LOAD_TYPE.IMAGE,
		bmp: e.LOAD_TYPE.IMAGE,
		jpg: e.LOAD_TYPE.IMAGE,
		jpeg: e.LOAD_TYPE.IMAGE,
		tif: e.LOAD_TYPE.IMAGE,
		tiff: e.LOAD_TYPE.IMAGE,
		webp: e.LOAD_TYPE.IMAGE,
		tga: e.LOAD_TYPE.IMAGE,
		avif: e.LOAD_TYPE.IMAGE,
		svg: e.LOAD_TYPE.IMAGE,
		"svg+xml": e.LOAD_TYPE.IMAGE,
		mp3: e.LOAD_TYPE.AUDIO,
		ogg: e.LOAD_TYPE.AUDIO,
		wav: e.LOAD_TYPE.AUDIO,
		mp4: e.LOAD_TYPE.VIDEO,
		webm: e.LOAD_TYPE.VIDEO
	}, e._xhrTypeMap = {
		xhtml: e.XHR_RESPONSE_TYPE.DOCUMENT,
		html: e.XHR_RESPONSE_TYPE.DOCUMENT,
		htm: e.XHR_RESPONSE_TYPE.DOCUMENT,
		xml: e.XHR_RESPONSE_TYPE.DOCUMENT,
		tmx: e.XHR_RESPONSE_TYPE.DOCUMENT,
		svg: e.XHR_RESPONSE_TYPE.DOCUMENT,
		tsx: e.XHR_RESPONSE_TYPE.DOCUMENT,
		gif: e.XHR_RESPONSE_TYPE.BLOB,
		png: e.XHR_RESPONSE_TYPE.BLOB,
		bmp: e.XHR_RESPONSE_TYPE.BLOB,
		jpg: e.XHR_RESPONSE_TYPE.BLOB,
		jpeg: e.XHR_RESPONSE_TYPE.BLOB,
		tif: e.XHR_RESPONSE_TYPE.BLOB,
		tiff: e.XHR_RESPONSE_TYPE.BLOB,
		webp: e.XHR_RESPONSE_TYPE.BLOB,
		tga: e.XHR_RESPONSE_TYPE.BLOB,
		avif: e.XHR_RESPONSE_TYPE.BLOB,
		json: e.XHR_RESPONSE_TYPE.JSON,
		text: e.XHR_RESPONSE_TYPE.TEXT,
		txt: e.XHR_RESPONSE_TYPE.TEXT,
		ttf: e.XHR_RESPONSE_TYPE.BUFFER,
		otf: e.XHR_RESPONSE_TYPE.BUFFER
	}, e.EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
}
function oh() {}
function sh(e) {
	return function() {
		for (var t = arguments, n = [], r = 0; r < arguments.length; r++) n[r] = t[r];
		if (e === null) throw Error("Callback was already called.");
		var i = e;
		e = null, i.apply(this, n);
	};
}
var ch = function(e, t) {
	this.data = e, this.callback = t;
}, lh = function() {
	function e(e, t) {
		var n = this;
		if (t === void 0 && (t = 1), this.workers = 0, this.saturated = oh, this.unsaturated = oh, this.empty = oh, this.drain = oh, this.error = oh, this.started = !1, this.paused = !1, this._tasks = [], this._insert = function(e, t, r) {
			if (r && typeof r != "function") throw Error("task callback must be a function");
			if (n.started = !0, e == null && n.idle()) setTimeout(function() {
				return n.drain();
			}, 1);
			else {
				var i = new ch(e, typeof r == "function" ? r : oh);
				t ? n._tasks.unshift(i) : n._tasks.push(i), setTimeout(n.process, 1);
			}
		}, this.process = function() {
			for (; !n.paused && n.workers < n.concurrency && n._tasks.length;) {
				var e = n._tasks.shift();
				n._tasks.length === 0 && n.empty(), n.workers += 1, n.workers === n.concurrency && n.saturated(), n._worker(e.data, sh(n._next(e)));
			}
		}, this._worker = e, t === 0) throw Error("Concurrency must not be zero");
		this.concurrency = t, this.buffer = t / 4;
	}
	return e.prototype._next = function(e) {
		var t = this;
		return function() {
			for (var n = arguments, r = [], i = 0; i < arguments.length; i++) r[i] = n[i];
			--t.workers, e.callback.apply(e, r), r[0] != null && t.error(r[0], e.data), t.workers <= t.concurrency - t.buffer && t.unsaturated(), t.idle() && t.drain(), t.process();
		};
	}, e.prototype.push = function(e, t) {
		this._insert(e, !1, t);
	}, e.prototype.kill = function() {
		this.workers = 0, this.drain = oh, this.started = !1, this._tasks = [];
	}, e.prototype.unshift = function(e, t) {
		this._insert(e, !0, t);
	}, e.prototype.length = function() {
		return this._tasks.length;
	}, e.prototype.running = function() {
		return this.workers;
	}, e.prototype.idle = function() {
		return this._tasks.length + this.workers === 0;
	}, e.prototype.pause = function() {
		this.paused !== !0 && (this.paused = !0);
	}, e.prototype.resume = function() {
		if (this.paused !== !1) {
			this.paused = !1;
			for (var e = 1; e <= this.concurrency; e++) this.process();
		}
	}, e.eachSeries = function(e, t, n, r) {
		var i = 0, a = e.length;
		function o(s) {
			s || i === a ? n && n(s) : r ? setTimeout(function() {
				t(e[i++], o);
			}, 1) : t(e[i++], o);
		}
		o();
	}, e.queue = function(t, n) {
		return new e(t, n);
	}, e;
}(), uh = 100, dh = /(#[\w-]+)?$/, fh = function() {
	function e(t, n) {
		var r = this;
		t === void 0 && (t = ""), n === void 0 && (n = 10), this.progress = 0, this.loading = !1, this.defaultQueryString = "", this._beforeMiddleware = [], this._afterMiddleware = [], this._resourcesParsing = [], this._boundLoadResource = function(e, t) {
			return r._loadResource(e, t);
		}, this.resources = {}, this.baseUrl = t, this._beforeMiddleware = [], this._afterMiddleware = [], this._resourcesParsing = [], this._boundLoadResource = function(e, t) {
			return r._loadResource(e, t);
		}, this._queue = lh.queue(this._boundLoadResource, n), this._queue.pause(), this.resources = {}, this.onProgress = new fm(), this.onError = new fm(), this.onLoad = new fm(), this.onStart = new fm(), this.onComplete = new fm();
		for (var i = 0; i < e._plugins.length; ++i) {
			var a = e._plugins[i], o = a.pre, s = a.use;
			o && this.pre(o), s && this.use(s);
		}
		this._protected = !1;
	}
	return e.prototype._add = function(e, t, n, r) {
		if (this.loading && (!n || !n.parentResource)) throw Error("Cannot add resources while the loader is running.");
		if (this.resources[e]) throw Error("Resource named \"" + e + "\" already exists.");
		if (t = this._prepareUrl(t), this.resources[e] = new Z(e, t, n), typeof r == "function" && this.resources[e].onAfterMiddleware.once(r), this.loading) {
			for (var i = n.parentResource, a = [], o = 0; o < i.children.length; ++o) i.children[o].isComplete || a.push(i.children[o]);
			var s = i.progressChunk * (a.length + 1) / (a.length + 2);
			i.children.push(this.resources[e]), i.progressChunk = s;
			for (var o = 0; o < a.length; ++o) a[o].progressChunk = s;
			this.resources[e].progressChunk = s;
		}
		return this._queue.push(this.resources[e]), this;
	}, e.prototype.pre = function(e) {
		return this._beforeMiddleware.push(e), this;
	}, e.prototype.use = function(e) {
		return this._afterMiddleware.push(e), this;
	}, e.prototype.reset = function() {
		for (var e in this.progress = 0, this.loading = !1, this._queue.kill(), this._queue.pause(), this.resources) {
			var t = this.resources[e];
			t._onLoadBinding && t._onLoadBinding.detach(), t.isLoading && t.abort("loader reset");
		}
		return this.resources = {}, this;
	}, e.prototype.load = function(e) {
		if (rr("6.5.0", "@pixi/loaders is being replaced with @pixi/assets in the next major release."), typeof e == "function" && this.onComplete.once(e), this.loading) return this;
		if (this._queue.idle()) this._onStart(), this._onComplete();
		else {
			for (var t = uh / this._queue._tasks.length, n = 0; n < this._queue._tasks.length; ++n) this._queue._tasks[n].data.progressChunk = t;
			this._onStart(), this._queue.resume();
		}
		return this;
	}, Object.defineProperty(e.prototype, "concurrency", {
		get: function() {
			return this._queue.concurrency;
		},
		set: function(e) {
			this._queue.concurrency = e;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype._prepareUrl = function(e) {
		var t = pm(e, { strictMode: !0 }), n = t.protocol || !t.path || e.indexOf("//") === 0 ? e : this.baseUrl.length && this.baseUrl.lastIndexOf("/") !== this.baseUrl.length - 1 && e.charAt(0) !== "/" ? this.baseUrl + "/" + e : this.baseUrl + e;
		if (this.defaultQueryString) {
			var r = dh.exec(n)[0];
			(n = n.slice(0, n.length - r.length)).indexOf("?") === -1 ? n += "?" + this.defaultQueryString : n += "&" + this.defaultQueryString, n += r;
		}
		return n;
	}, e.prototype._loadResource = function(e, t) {
		var n = this;
		e._dequeue = t, lh.eachSeries(this._beforeMiddleware, function(t, r) {
			t.call(n, e, function() {
				r(e.isComplete ? {} : null);
			});
		}, function() {
			e.isComplete ? n._onLoad(e) : (e._onLoadBinding = e.onComplete.once(n._onLoad, n), e.load());
		}, !0);
	}, e.prototype._onStart = function() {
		this.progress = 0, this.loading = !0, this.onStart.dispatch(this);
	}, e.prototype._onComplete = function() {
		this.progress = uh, this.loading = !1, this.onComplete.dispatch(this, this.resources);
	}, e.prototype._onLoad = function(e) {
		var t = this;
		e._onLoadBinding = null, this._resourcesParsing.push(e), e._dequeue(), lh.eachSeries(this._afterMiddleware, function(n, r) {
			n.call(t, e, r);
		}, function() {
			e.onAfterMiddleware.dispatch(e), t.progress = Math.min(uh, t.progress + e.progressChunk), t.onProgress.dispatch(t, e), e.error ? t.onError.dispatch(e.error, t, e) : t.onLoad.dispatch(t, e), t._resourcesParsing.splice(t._resourcesParsing.indexOf(e), 1), t._queue.idle() && t._resourcesParsing.length === 0 && t._onComplete();
		}, !0);
	}, e.prototype.destroy = function() {
		this._protected || this.reset();
	}, Object.defineProperty(e, "shared", {
		get: function() {
			var t = e._shared;
			return t || (t = new e(), t._protected = !0, e._shared = t), t;
		},
		enumerable: !1,
		configurable: !0
	}), e.registerPlugin = function(t) {
		return rr("6.5.0", "Loader.registerPlugin() is deprecated, use extensions.add() instead."), na.add({
			type: K.Loader,
			ref: t
		}), e;
	}, e._plugins = [], e;
}();
na.handleByList(K.Loader, fh._plugins), fh.prototype.add = function(e, t, n, r) {
	if (Array.isArray(e)) {
		for (var i = 0; i < e.length; ++i) this.add(e[i]);
		return this;
	}
	if (typeof e == "object" && (n = e, r = t || n.callback || n.onComplete, t = n.url, e = n.name || n.key || n.url), typeof t != "string" && (r = n, n = t, t = e), typeof t != "string") throw Error("No url passed to add resource to loader.");
	return typeof n == "function" && (r = n, n = null), this._add(e, t, n, r);
};
var ph = function() {
	function e() {}
	return e.init = function(e) {
		e = Object.assign({ sharedLoader: !1 }, e), this.loader = e.sharedLoader ? fh.shared : new fh();
	}, e.destroy = function() {
		this.loader &&= (this.loader.destroy(), null);
	}, e.extension = K.Application, e;
}(), mh = function() {
	function e() {}
	return e.add = function() {
		Z.setExtensionLoadType("svg", Z.LOAD_TYPE.XHR), Z.setExtensionXhrType("svg", Z.XHR_RESPONSE_TYPE.TEXT);
	}, e.use = function(e, t) {
		if (e.data && (e.type === Z.TYPE.IMAGE || e.extension === "svg")) {
			var n = e.data, r = e.url, i = e.name, a = e.metadata;
			Y.fromLoader(n, r, i, a).then(function(n) {
				e.texture = n, t();
			}).catch(t);
		} else t();
	}, e.extension = K.Loader, e;
}(), hh = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function gh(e, t) {
	if (!e.data) t();
	else {
		if (e.xhr && e.xhrType === Z.XHR_RESPONSE_TYPE.BLOB) {
			if (!self.Blob || typeof e.data == "string") {
				var n = e.xhr.getResponseHeader("content-type");
				if (n && n.indexOf("image") === 0) {
					e.data = new Image(), e.data.src = "data:" + n + ";base64," + function(e) {
						for (var t = "", n = 0; n < e.length;) {
							for (var r = [
								0,
								0,
								0
							], i = [
								0,
								0,
								0,
								0
							], a = 0; a < r.length; ++a) n < e.length ? r[a] = e.charCodeAt(n++) & 255 : r[a] = 0;
							switch (i[0] = r[0] >> 2, i[1] = (r[0] & 3) << 4 | r[1] >> 4, i[2] = (r[1] & 15) << 2 | r[2] >> 6, i[3] = r[2] & 63, n - (e.length - 1)) {
								case 2:
									i[3] = 64, i[2] = 64;
									break;
								case 1: i[3] = 64;
							}
							for (var a = 0; a < i.length; ++a) t += hh.charAt(i[a]);
						}
						return t;
					}(e.xhr.responseText), e.type = Z.TYPE.IMAGE, e.data.onload = function() {
						e.data.onload = null, t();
					};
					return;
				}
			} else if (e.data.type.indexOf("image") === 0) {
				var r = globalThis.URL || globalThis.webkitURL, i = r.createObjectURL(e.data);
				e.blob = e.data, e.data = new Image(), e.data.src = i, e.type = Z.TYPE.IMAGE, e.data.onload = function() {
					r.revokeObjectURL(i), e.data.onload = null, t();
				};
				return;
			}
		}
		t();
	}
}
var _h = function() {
	function e() {}
	return e.extension = K.Loader, e.use = gh, e;
}();
na.add(mh, _h);
// node_modules/@pixi/compressed-textures/dist/esm/compressed-textures.mjs
var Q, $;
{
	let e = $ ||= {};
	e[e.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", e[e.COMPRESSED_RGBA_S3TC_DXT1_EXT = 33777] = "COMPRESSED_RGBA_S3TC_DXT1_EXT", e[e.COMPRESSED_RGBA_S3TC_DXT3_EXT = 33778] = "COMPRESSED_RGBA_S3TC_DXT3_EXT", e[e.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", e[e.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT", e[e.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT", e[e.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT", e[e.COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916] = "COMPRESSED_SRGB_S3TC_DXT1_EXT", e[e.COMPRESSED_R11_EAC = 37488] = "COMPRESSED_R11_EAC", e[e.COMPRESSED_SIGNED_R11_EAC = 37489] = "COMPRESSED_SIGNED_R11_EAC", e[e.COMPRESSED_RG11_EAC = 37490] = "COMPRESSED_RG11_EAC", e[e.COMPRESSED_SIGNED_RG11_EAC = 37491] = "COMPRESSED_SIGNED_RG11_EAC", e[e.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", e[e.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", e[e.COMPRESSED_SRGB8_ETC2 = 37493] = "COMPRESSED_SRGB8_ETC2", e[e.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497] = "COMPRESSED_SRGB8_ALPHA8_ETC2_EAC", e[e.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494] = "COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2", e[e.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495] = "COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2", e[e.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", e[e.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", e[e.COMPRESSED_RGB_PVRTC_2BPPV1_IMG = 35841] = "COMPRESSED_RGB_PVRTC_2BPPV1_IMG", e[e.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG = 35843] = "COMPRESSED_RGBA_PVRTC_2BPPV1_IMG", e[e.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", e[e.COMPRESSED_RGB_ATC_WEBGL = 35986] = "COMPRESSED_RGB_ATC_WEBGL", e[e.COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL = 35986] = "COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL", e[e.COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL = 34798] = "COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL", e[e.COMPRESSED_RGBA_ASTC_4x4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4x4_KHR";
}
var eg = (Q = {}, Q[$.COMPRESSED_RGB_S3TC_DXT1_EXT] = .5, Q[$.COMPRESSED_RGBA_S3TC_DXT1_EXT] = .5, Q[$.COMPRESSED_RGBA_S3TC_DXT3_EXT] = 1, Q[$.COMPRESSED_RGBA_S3TC_DXT5_EXT] = 1, Q[$.COMPRESSED_SRGB_S3TC_DXT1_EXT] = .5, Q[$.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT] = .5, Q[$.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT] = 1, Q[$.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT] = 1, Q[$.COMPRESSED_R11_EAC] = .5, Q[$.COMPRESSED_SIGNED_R11_EAC] = .5, Q[$.COMPRESSED_RG11_EAC] = 1, Q[$.COMPRESSED_SIGNED_RG11_EAC] = 1, Q[$.COMPRESSED_RGB8_ETC2] = .5, Q[$.COMPRESSED_RGBA8_ETC2_EAC] = 1, Q[$.COMPRESSED_SRGB8_ETC2] = .5, Q[$.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC] = 1, Q[$.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2] = .5, Q[$.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2] = .5, Q[$.COMPRESSED_RGB_PVRTC_4BPPV1_IMG] = .5, Q[$.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG] = .5, Q[$.COMPRESSED_RGB_PVRTC_2BPPV1_IMG] = .25, Q[$.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG] = .25, Q[$.COMPRESSED_RGB_ETC1_WEBGL] = .5, Q[$.COMPRESSED_RGB_ATC_WEBGL] = .5, Q[$.COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL] = 1, Q[$.COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL] = 1, Q[$.COMPRESSED_RGBA_ASTC_4x4_KHR] = 1, Q), tg = function(e, t) {
	return tg = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, tg(e, t);
};
function ng(e, t) {
	function n() {
		this.constructor = e;
	}
	tg(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var rg = function(e) {
	function t(n, r) {
		var i = e.call(this, n, r) || this;
		return i.format = r.format, i.levels = r.levels || 1, i._width = r.width, i._height = r.height, i._extension = t._formatToExtension(i.format), (r.levelBuffers || i.buffer) && (i._levelBuffers = r.levelBuffers || t._createLevelBuffers(n instanceof Uint8Array ? n : i.buffer.uint8View, i.format, i.levels, 4, 4, i.width, i.height)), i;
	}
	return ng(t, e), t.prototype.upload = function(e, t, n) {
		var r = e.gl;
		if (!e.context.extensions[this._extension]) throw Error(this._extension + " textures are not supported on the current machine");
		if (!this._levelBuffers) return !1;
		for (var i = 0, a = this.levels; i < a; i++) {
			var o = this._levelBuffers[i], s = o.levelID, c = o.levelWidth, l = o.levelHeight, u = o.levelBuffer;
			r.compressedTexImage2D(r.TEXTURE_2D, s, this.format, c, l, 0, u);
		}
		return !0;
	}, t.prototype.onBlobLoaded = function() {
		this._levelBuffers = t._createLevelBuffers(this.buffer.uint8View, this.format, this.levels, 4, 4, this.width, this.height);
	}, t._formatToExtension = function(e) {
		if (e >= 33776 && e <= 33779) return "s3tc";
		if (e >= 37488 && e <= 37497) return "etc";
		if (e >= 35840 && e <= 35843) return "pvrtc";
		if (e >= 36196) return "etc1";
		if (e >= 35986 && e <= 34798) return "atc";
		throw Error("Invalid (compressed) texture format given!");
	}, t._createLevelBuffers = function(e, t, n, r, i, a, o) {
		for (var s = Array(n), c = e.byteOffset, l = a, u = o, d = l + r - 1 & ~(r - 1), f = u + i - 1 & ~(i - 1), p = d * f * eg[t], m = 0; m < n; m++) s[m] = {
			levelID: m,
			levelWidth: n > 1 ? l : d,
			levelHeight: n > 1 ? u : f,
			levelBuffer: new Uint8Array(e.buffer, c, p)
		}, c += p, l = l >> 1 || 1, u = u >> 1 || 1, d = l + r - 1 & ~(r - 1), f = u + i - 1 & ~(i - 1), p = d * f * eg[t];
		return s;
	}, t;
}(function(e) {
	function t(t, n) {
		n === void 0 && (n = {
			width: 1,
			height: 1,
			autoLoad: !0
		});
		var r = this, i, a;
		return typeof t == "string" ? (i = t, a = /* @__PURE__ */ new Uint8Array()) : (i = null, a = t), r = e.call(this, a, n) || this, r.origin = i, r.buffer = a ? new pf(a) : null, r.origin && n.autoLoad !== !1 && r.load(), a && a.length && (r.loaded = !0, r.onBlobLoaded(r.buffer.rawBinaryData)), r;
	}
	return ng(t, e), t.prototype.onBlobLoaded = function(e) {}, t.prototype.load = function() {
		return function(e, t, n, r) {
			return new (n ||= Promise)(function(t, i) {
				function a(e) {
					try {
						s(r.next(e));
					} catch (e) {
						i(e);
					}
				}
				function o(e) {
					try {
						s(r.throw(e));
					} catch (e) {
						i(e);
					}
				}
				function s(e) {
					e.done ? t(e.value) : function(e) {
						return e instanceof n ? e : new n(function(t) {
							t(e);
						});
					}(e.value).then(a, o);
				}
				s((r = r.apply(e, [])).next());
			});
		}(this, void 0, Promise, function() {
			var e, t, n;
			return function(e, t) {
				var n = {
					label: 0,
					sent: function() {
						if (a[0] & 1) throw a[1];
						return a[1];
					},
					trys: [],
					ops: []
				}, r, i, a, o = {
					next: s(0),
					throw: s(1),
					return: s(2)
				};
				return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
					return this;
				}), o;
				function s(o) {
					return function(s) {
						return function(o) {
							if (r) throw TypeError("Generator is already executing.");
							for (; n;) try {
								if (r = 1, i && (a = o[0] & 2 ? i.return : o[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, o[1])).done) return a;
								switch (i = 0, a && (o = [o[0] & 2, a.value]), o[0]) {
									case 0:
									case 1:
										a = o;
										break;
									case 4: return n.label++, {
										value: o[1],
										done: !1
									};
									case 5:
										n.label++, i = o[1], o = [0];
										continue;
									case 7:
										o = n.ops.pop(), n.trys.pop();
										continue;
									default:
										if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (o[0] === 6 || o[0] === 2)) {
											n = 0;
											continue;
										}
										if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
											n.label = o[1];
											break;
										}
										if (o[0] === 6 && n.label < a[1]) {
											n.label = a[1], a = o;
											break;
										}
										if (a && n.label < a[2]) {
											n.label = a[2], n.ops.push(o);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								o = t.call(e, n);
							} catch (e) {
								o = [6, e], i = 0;
							} finally {
								r = a = 0;
							}
							if (o[0] & 5) throw o[1];
							return {
								value: o[0] ? o[1] : void 0,
								done: !0
							};
						}([o, s]);
					};
				}
			}(this, function(r) {
				switch (r.label) {
					case 0: return [4, fetch(this.origin)];
					case 1: return e = r.sent(), [4, e.blob()];
					case 2: return t = r.sent(), [4, t.arrayBuffer()];
					case 3: return n = r.sent(), this.data = new Uint32Array(n), this.buffer = new pf(n), this.loaded = !0, this.onBlobLoaded(n), this.update(), [2, this];
				}
			});
		});
	}, t;
}(pa)), ig = function() {
	function e() {}
	return e.use = function(t, n) {
		var r = t.data, i = this;
		if (t.type === Z.TYPE.JSON && r && r.cacheID && r.textures) {
			for (var a = r.textures, o = void 0, s = void 0, c = 0, l = a.length; c < l; c++) {
				var u = a[c], d = u.src, f = u.format;
				if (f || (s = d), e.textureFormats[f]) {
					o = d;
					break;
				}
			}
			if (!(o ||= s)) {
				n(/* @__PURE__ */ Error("Cannot load compressed-textures in " + t.url + ", make sure you provide a fallback"));
				return;
			}
			if (o === t.url) {
				n(/* @__PURE__ */ Error("URL of compressed texture cannot be the same as the manifest's URL"));
				return;
			}
			var p = {
				crossOrigin: t.crossOrigin,
				metadata: t.metadata.imageMetadata,
				parentResource: t
			}, m = gt.resolve(t.url.replace(i.baseUrl, ""), o), h = r.cacheID;
			i.add(h, m, p, function(e) {
				if (e.error) n(e.error);
				else {
					var r = e.texture, i = r === void 0 ? null : r, a = e.textures;
					Object.assign(t, {
						texture: i,
						textures: a === void 0 ? {} : a
					}), n();
				}
			});
		} else n();
	}, Object.defineProperty(e, "textureExtensions", {
		get: function() {
			if (!e._textureExtensions) {
				var t = B.ADAPTER.createCanvas().getContext("webgl");
				if (!t) return console.warn("WebGL not available for compressed textures. Silently failing."), {};
				e._textureExtensions = {
					s3tc: t.getExtension("WEBGL_compressed_texture_s3tc"),
					s3tc_sRGB: t.getExtension("WEBGL_compressed_texture_s3tc_srgb"),
					etc: t.getExtension("WEBGL_compressed_texture_etc"),
					etc1: t.getExtension("WEBGL_compressed_texture_etc1"),
					pvrtc: t.getExtension("WEBGL_compressed_texture_pvrtc") || t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),
					atc: t.getExtension("WEBGL_compressed_texture_atc"),
					astc: t.getExtension("WEBGL_compressed_texture_astc")
				};
			}
			return e._textureExtensions;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "textureFormats", {
		get: function() {
			if (!e._textureFormats) {
				var t = e.textureExtensions;
				for (var n in e._textureFormats = {}, t) {
					var r = t[n];
					r && Object.assign(e._textureFormats, Object.getPrototypeOf(r));
				}
			}
			return e._textureFormats;
		},
		enumerable: !1,
		configurable: !0
	}), e.extension = K.Loader, e;
}();
function ag(e, t, n) {
	var r = {
		textures: {},
		texture: null
	};
	return t && t.map(function(e) {
		return new Y(new J(e, Object.assign({
			mipmap: se.OFF,
			alphaMode: ce.NO_PREMULTIPLIED_ALPHA
		}, n)));
	}).forEach(function(t, n) {
		var i = t.baseTexture, a = e + "-" + (n + 1);
		J.addToCache(i, a), Y.addToCache(t, a), n === 0 && (J.addToCache(i, e), Y.addToCache(t, e), r.texture = t), r.textures[a] = t;
	}), r;
}
var og, sg, cg = 4, lg = 124, ug = 32, dg = 20, fg = 542327876, pg = {
	SIZE: 1,
	FLAGS: 2,
	HEIGHT: 3,
	WIDTH: 4,
	MIPMAP_COUNT: 7,
	PIXEL_FORMAT: 19
}, mg = {
	SIZE: 0,
	FLAGS: 1,
	FOURCC: 2,
	RGB_BITCOUNT: 3,
	R_BIT_MASK: 4,
	G_BIT_MASK: 5,
	B_BIT_MASK: 6,
	A_BIT_MASK: 7
}, hg = {
	DXGI_FORMAT: 0,
	RESOURCE_DIMENSION: 1,
	MISC_FLAG: 2,
	ARRAY_SIZE: 3,
	MISC_FLAGS2: 4
}, gg;
{
	let e = gg ||= {};
	e[e.DXGI_FORMAT_UNKNOWN = 0] = "DXGI_FORMAT_UNKNOWN", e[e.DXGI_FORMAT_R32G32B32A32_TYPELESS = 1] = "DXGI_FORMAT_R32G32B32A32_TYPELESS", e[e.DXGI_FORMAT_R32G32B32A32_FLOAT = 2] = "DXGI_FORMAT_R32G32B32A32_FLOAT", e[e.DXGI_FORMAT_R32G32B32A32_UINT = 3] = "DXGI_FORMAT_R32G32B32A32_UINT", e[e.DXGI_FORMAT_R32G32B32A32_SINT = 4] = "DXGI_FORMAT_R32G32B32A32_SINT", e[e.DXGI_FORMAT_R32G32B32_TYPELESS = 5] = "DXGI_FORMAT_R32G32B32_TYPELESS", e[e.DXGI_FORMAT_R32G32B32_FLOAT = 6] = "DXGI_FORMAT_R32G32B32_FLOAT", e[e.DXGI_FORMAT_R32G32B32_UINT = 7] = "DXGI_FORMAT_R32G32B32_UINT", e[e.DXGI_FORMAT_R32G32B32_SINT = 8] = "DXGI_FORMAT_R32G32B32_SINT", e[e.DXGI_FORMAT_R16G16B16A16_TYPELESS = 9] = "DXGI_FORMAT_R16G16B16A16_TYPELESS", e[e.DXGI_FORMAT_R16G16B16A16_FLOAT = 10] = "DXGI_FORMAT_R16G16B16A16_FLOAT", e[e.DXGI_FORMAT_R16G16B16A16_UNORM = 11] = "DXGI_FORMAT_R16G16B16A16_UNORM", e[e.DXGI_FORMAT_R16G16B16A16_UINT = 12] = "DXGI_FORMAT_R16G16B16A16_UINT", e[e.DXGI_FORMAT_R16G16B16A16_SNORM = 13] = "DXGI_FORMAT_R16G16B16A16_SNORM", e[e.DXGI_FORMAT_R16G16B16A16_SINT = 14] = "DXGI_FORMAT_R16G16B16A16_SINT", e[e.DXGI_FORMAT_R32G32_TYPELESS = 15] = "DXGI_FORMAT_R32G32_TYPELESS", e[e.DXGI_FORMAT_R32G32_FLOAT = 16] = "DXGI_FORMAT_R32G32_FLOAT", e[e.DXGI_FORMAT_R32G32_UINT = 17] = "DXGI_FORMAT_R32G32_UINT", e[e.DXGI_FORMAT_R32G32_SINT = 18] = "DXGI_FORMAT_R32G32_SINT", e[e.DXGI_FORMAT_R32G8X24_TYPELESS = 19] = "DXGI_FORMAT_R32G8X24_TYPELESS", e[e.DXGI_FORMAT_D32_FLOAT_S8X24_UINT = 20] = "DXGI_FORMAT_D32_FLOAT_S8X24_UINT", e[e.DXGI_FORMAT_R32_FLOAT_X8X24_TYPELESS = 21] = "DXGI_FORMAT_R32_FLOAT_X8X24_TYPELESS", e[e.DXGI_FORMAT_X32_TYPELESS_G8X24_UINT = 22] = "DXGI_FORMAT_X32_TYPELESS_G8X24_UINT", e[e.DXGI_FORMAT_R10G10B10A2_TYPELESS = 23] = "DXGI_FORMAT_R10G10B10A2_TYPELESS", e[e.DXGI_FORMAT_R10G10B10A2_UNORM = 24] = "DXGI_FORMAT_R10G10B10A2_UNORM", e[e.DXGI_FORMAT_R10G10B10A2_UINT = 25] = "DXGI_FORMAT_R10G10B10A2_UINT", e[e.DXGI_FORMAT_R11G11B10_FLOAT = 26] = "DXGI_FORMAT_R11G11B10_FLOAT", e[e.DXGI_FORMAT_R8G8B8A8_TYPELESS = 27] = "DXGI_FORMAT_R8G8B8A8_TYPELESS", e[e.DXGI_FORMAT_R8G8B8A8_UNORM = 28] = "DXGI_FORMAT_R8G8B8A8_UNORM", e[e.DXGI_FORMAT_R8G8B8A8_UNORM_SRGB = 29] = "DXGI_FORMAT_R8G8B8A8_UNORM_SRGB", e[e.DXGI_FORMAT_R8G8B8A8_UINT = 30] = "DXGI_FORMAT_R8G8B8A8_UINT", e[e.DXGI_FORMAT_R8G8B8A8_SNORM = 31] = "DXGI_FORMAT_R8G8B8A8_SNORM", e[e.DXGI_FORMAT_R8G8B8A8_SINT = 32] = "DXGI_FORMAT_R8G8B8A8_SINT", e[e.DXGI_FORMAT_R16G16_TYPELESS = 33] = "DXGI_FORMAT_R16G16_TYPELESS", e[e.DXGI_FORMAT_R16G16_FLOAT = 34] = "DXGI_FORMAT_R16G16_FLOAT", e[e.DXGI_FORMAT_R16G16_UNORM = 35] = "DXGI_FORMAT_R16G16_UNORM", e[e.DXGI_FORMAT_R16G16_UINT = 36] = "DXGI_FORMAT_R16G16_UINT", e[e.DXGI_FORMAT_R16G16_SNORM = 37] = "DXGI_FORMAT_R16G16_SNORM", e[e.DXGI_FORMAT_R16G16_SINT = 38] = "DXGI_FORMAT_R16G16_SINT", e[e.DXGI_FORMAT_R32_TYPELESS = 39] = "DXGI_FORMAT_R32_TYPELESS", e[e.DXGI_FORMAT_D32_FLOAT = 40] = "DXGI_FORMAT_D32_FLOAT", e[e.DXGI_FORMAT_R32_FLOAT = 41] = "DXGI_FORMAT_R32_FLOAT", e[e.DXGI_FORMAT_R32_UINT = 42] = "DXGI_FORMAT_R32_UINT", e[e.DXGI_FORMAT_R32_SINT = 43] = "DXGI_FORMAT_R32_SINT", e[e.DXGI_FORMAT_R24G8_TYPELESS = 44] = "DXGI_FORMAT_R24G8_TYPELESS", e[e.DXGI_FORMAT_D24_UNORM_S8_UINT = 45] = "DXGI_FORMAT_D24_UNORM_S8_UINT", e[e.DXGI_FORMAT_R24_UNORM_X8_TYPELESS = 46] = "DXGI_FORMAT_R24_UNORM_X8_TYPELESS", e[e.DXGI_FORMAT_X24_TYPELESS_G8_UINT = 47] = "DXGI_FORMAT_X24_TYPELESS_G8_UINT", e[e.DXGI_FORMAT_R8G8_TYPELESS = 48] = "DXGI_FORMAT_R8G8_TYPELESS", e[e.DXGI_FORMAT_R8G8_UNORM = 49] = "DXGI_FORMAT_R8G8_UNORM", e[e.DXGI_FORMAT_R8G8_UINT = 50] = "DXGI_FORMAT_R8G8_UINT", e[e.DXGI_FORMAT_R8G8_SNORM = 51] = "DXGI_FORMAT_R8G8_SNORM", e[e.DXGI_FORMAT_R8G8_SINT = 52] = "DXGI_FORMAT_R8G8_SINT", e[e.DXGI_FORMAT_R16_TYPELESS = 53] = "DXGI_FORMAT_R16_TYPELESS", e[e.DXGI_FORMAT_R16_FLOAT = 54] = "DXGI_FORMAT_R16_FLOAT", e[e.DXGI_FORMAT_D16_UNORM = 55] = "DXGI_FORMAT_D16_UNORM", e[e.DXGI_FORMAT_R16_UNORM = 56] = "DXGI_FORMAT_R16_UNORM", e[e.DXGI_FORMAT_R16_UINT = 57] = "DXGI_FORMAT_R16_UINT", e[e.DXGI_FORMAT_R16_SNORM = 58] = "DXGI_FORMAT_R16_SNORM", e[e.DXGI_FORMAT_R16_SINT = 59] = "DXGI_FORMAT_R16_SINT", e[e.DXGI_FORMAT_R8_TYPELESS = 60] = "DXGI_FORMAT_R8_TYPELESS", e[e.DXGI_FORMAT_R8_UNORM = 61] = "DXGI_FORMAT_R8_UNORM", e[e.DXGI_FORMAT_R8_UINT = 62] = "DXGI_FORMAT_R8_UINT", e[e.DXGI_FORMAT_R8_SNORM = 63] = "DXGI_FORMAT_R8_SNORM", e[e.DXGI_FORMAT_R8_SINT = 64] = "DXGI_FORMAT_R8_SINT", e[e.DXGI_FORMAT_A8_UNORM = 65] = "DXGI_FORMAT_A8_UNORM", e[e.DXGI_FORMAT_R1_UNORM = 66] = "DXGI_FORMAT_R1_UNORM", e[e.DXGI_FORMAT_R9G9B9E5_SHAREDEXP = 67] = "DXGI_FORMAT_R9G9B9E5_SHAREDEXP", e[e.DXGI_FORMAT_R8G8_B8G8_UNORM = 68] = "DXGI_FORMAT_R8G8_B8G8_UNORM", e[e.DXGI_FORMAT_G8R8_G8B8_UNORM = 69] = "DXGI_FORMAT_G8R8_G8B8_UNORM", e[e.DXGI_FORMAT_BC1_TYPELESS = 70] = "DXGI_FORMAT_BC1_TYPELESS", e[e.DXGI_FORMAT_BC1_UNORM = 71] = "DXGI_FORMAT_BC1_UNORM", e[e.DXGI_FORMAT_BC1_UNORM_SRGB = 72] = "DXGI_FORMAT_BC1_UNORM_SRGB", e[e.DXGI_FORMAT_BC2_TYPELESS = 73] = "DXGI_FORMAT_BC2_TYPELESS", e[e.DXGI_FORMAT_BC2_UNORM = 74] = "DXGI_FORMAT_BC2_UNORM", e[e.DXGI_FORMAT_BC2_UNORM_SRGB = 75] = "DXGI_FORMAT_BC2_UNORM_SRGB", e[e.DXGI_FORMAT_BC3_TYPELESS = 76] = "DXGI_FORMAT_BC3_TYPELESS", e[e.DXGI_FORMAT_BC3_UNORM = 77] = "DXGI_FORMAT_BC3_UNORM", e[e.DXGI_FORMAT_BC3_UNORM_SRGB = 78] = "DXGI_FORMAT_BC3_UNORM_SRGB", e[e.DXGI_FORMAT_BC4_TYPELESS = 79] = "DXGI_FORMAT_BC4_TYPELESS", e[e.DXGI_FORMAT_BC4_UNORM = 80] = "DXGI_FORMAT_BC4_UNORM", e[e.DXGI_FORMAT_BC4_SNORM = 81] = "DXGI_FORMAT_BC4_SNORM", e[e.DXGI_FORMAT_BC5_TYPELESS = 82] = "DXGI_FORMAT_BC5_TYPELESS", e[e.DXGI_FORMAT_BC5_UNORM = 83] = "DXGI_FORMAT_BC5_UNORM", e[e.DXGI_FORMAT_BC5_SNORM = 84] = "DXGI_FORMAT_BC5_SNORM", e[e.DXGI_FORMAT_B5G6R5_UNORM = 85] = "DXGI_FORMAT_B5G6R5_UNORM", e[e.DXGI_FORMAT_B5G5R5A1_UNORM = 86] = "DXGI_FORMAT_B5G5R5A1_UNORM", e[e.DXGI_FORMAT_B8G8R8A8_UNORM = 87] = "DXGI_FORMAT_B8G8R8A8_UNORM", e[e.DXGI_FORMAT_B8G8R8X8_UNORM = 88] = "DXGI_FORMAT_B8G8R8X8_UNORM", e[e.DXGI_FORMAT_R10G10B10_XR_BIAS_A2_UNORM = 89] = "DXGI_FORMAT_R10G10B10_XR_BIAS_A2_UNORM", e[e.DXGI_FORMAT_B8G8R8A8_TYPELESS = 90] = "DXGI_FORMAT_B8G8R8A8_TYPELESS", e[e.DXGI_FORMAT_B8G8R8A8_UNORM_SRGB = 91] = "DXGI_FORMAT_B8G8R8A8_UNORM_SRGB", e[e.DXGI_FORMAT_B8G8R8X8_TYPELESS = 92] = "DXGI_FORMAT_B8G8R8X8_TYPELESS", e[e.DXGI_FORMAT_B8G8R8X8_UNORM_SRGB = 93] = "DXGI_FORMAT_B8G8R8X8_UNORM_SRGB", e[e.DXGI_FORMAT_BC6H_TYPELESS = 94] = "DXGI_FORMAT_BC6H_TYPELESS", e[e.DXGI_FORMAT_BC6H_UF16 = 95] = "DXGI_FORMAT_BC6H_UF16", e[e.DXGI_FORMAT_BC6H_SF16 = 96] = "DXGI_FORMAT_BC6H_SF16", e[e.DXGI_FORMAT_BC7_TYPELESS = 97] = "DXGI_FORMAT_BC7_TYPELESS", e[e.DXGI_FORMAT_BC7_UNORM = 98] = "DXGI_FORMAT_BC7_UNORM", e[e.DXGI_FORMAT_BC7_UNORM_SRGB = 99] = "DXGI_FORMAT_BC7_UNORM_SRGB", e[e.DXGI_FORMAT_AYUV = 100] = "DXGI_FORMAT_AYUV", e[e.DXGI_FORMAT_Y410 = 101] = "DXGI_FORMAT_Y410", e[e.DXGI_FORMAT_Y416 = 102] = "DXGI_FORMAT_Y416", e[e.DXGI_FORMAT_NV12 = 103] = "DXGI_FORMAT_NV12", e[e.DXGI_FORMAT_P010 = 104] = "DXGI_FORMAT_P010", e[e.DXGI_FORMAT_P016 = 105] = "DXGI_FORMAT_P016", e[e.DXGI_FORMAT_420_OPAQUE = 106] = "DXGI_FORMAT_420_OPAQUE", e[e.DXGI_FORMAT_YUY2 = 107] = "DXGI_FORMAT_YUY2", e[e.DXGI_FORMAT_Y210 = 108] = "DXGI_FORMAT_Y210", e[e.DXGI_FORMAT_Y216 = 109] = "DXGI_FORMAT_Y216", e[e.DXGI_FORMAT_NV11 = 110] = "DXGI_FORMAT_NV11", e[e.DXGI_FORMAT_AI44 = 111] = "DXGI_FORMAT_AI44", e[e.DXGI_FORMAT_IA44 = 112] = "DXGI_FORMAT_IA44", e[e.DXGI_FORMAT_P8 = 113] = "DXGI_FORMAT_P8", e[e.DXGI_FORMAT_A8P8 = 114] = "DXGI_FORMAT_A8P8", e[e.DXGI_FORMAT_B4G4R4A4_UNORM = 115] = "DXGI_FORMAT_B4G4R4A4_UNORM", e[e.DXGI_FORMAT_P208 = 116] = "DXGI_FORMAT_P208", e[e.DXGI_FORMAT_V208 = 117] = "DXGI_FORMAT_V208", e[e.DXGI_FORMAT_V408 = 118] = "DXGI_FORMAT_V408", e[e.DXGI_FORMAT_SAMPLER_FEEDBACK_MIN_MIP_OPAQUE = 119] = "DXGI_FORMAT_SAMPLER_FEEDBACK_MIN_MIP_OPAQUE", e[e.DXGI_FORMAT_SAMPLER_FEEDBACK_MIP_REGION_USED_OPAQUE = 120] = "DXGI_FORMAT_SAMPLER_FEEDBACK_MIP_REGION_USED_OPAQUE", e[e.DXGI_FORMAT_FORCE_UINT = 121] = "DXGI_FORMAT_FORCE_UINT";
}
var _g;
{
	let e = _g ||= {};
	e[e.DDS_DIMENSION_TEXTURE1D = 2] = "DDS_DIMENSION_TEXTURE1D", e[e.DDS_DIMENSION_TEXTURE2D = 3] = "DDS_DIMENSION_TEXTURE2D", e[e.DDS_DIMENSION_TEXTURE3D = 6] = "DDS_DIMENSION_TEXTURE3D";
}
var e_ = 1, t_ = 2, n_ = 4, r_ = 64, i_ = 512, a_ = 131072, o_ = 808540228, s_ = 4, c_ = (og = {}, og[827611204] = $.COMPRESSED_RGBA_S3TC_DXT1_EXT, og[861165636] = $.COMPRESSED_RGBA_S3TC_DXT3_EXT, og[894720068] = $.COMPRESSED_RGBA_S3TC_DXT5_EXT, og), l_ = (sg = {}, sg[gg.DXGI_FORMAT_BC1_TYPELESS] = $.COMPRESSED_RGBA_S3TC_DXT1_EXT, sg[gg.DXGI_FORMAT_BC1_UNORM] = $.COMPRESSED_RGBA_S3TC_DXT1_EXT, sg[gg.DXGI_FORMAT_BC2_TYPELESS] = $.COMPRESSED_RGBA_S3TC_DXT3_EXT, sg[gg.DXGI_FORMAT_BC2_UNORM] = $.COMPRESSED_RGBA_S3TC_DXT3_EXT, sg[gg.DXGI_FORMAT_BC3_TYPELESS] = $.COMPRESSED_RGBA_S3TC_DXT5_EXT, sg[gg.DXGI_FORMAT_BC3_UNORM] = $.COMPRESSED_RGBA_S3TC_DXT5_EXT, sg[gg.DXGI_FORMAT_BC1_UNORM_SRGB] = $.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, sg[gg.DXGI_FORMAT_BC2_UNORM_SRGB] = $.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT, sg[gg.DXGI_FORMAT_BC3_UNORM_SRGB] = $.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT, sg);
function u_(e) {
	var t = new Uint32Array(e);
	if (t[0] !== fg) throw Error("Invalid DDS file magic word");
	var n = new Uint32Array(e, 0, lg / Uint32Array.BYTES_PER_ELEMENT), r = n[pg.HEIGHT], i = n[pg.WIDTH], a = n[pg.MIPMAP_COUNT], o = new Uint32Array(e, pg.PIXEL_FORMAT * Uint32Array.BYTES_PER_ELEMENT, ug / Uint32Array.BYTES_PER_ELEMENT), s = o[e_];
	if (s & n_) {
		var c = o[mg.FOURCC];
		if (c !== o_) {
			var l = c_[c], u = cg + lg;
			return [new rg(new Uint8Array(e, u), {
				format: l,
				width: i,
				height: r,
				levels: a
			})];
		}
		var d = cg + lg, f = new Uint32Array(t.buffer, d, dg / Uint32Array.BYTES_PER_ELEMENT), p = f[hg.DXGI_FORMAT], m = f[hg.RESOURCE_DIMENSION], h = f[hg.MISC_FLAG], g = f[hg.ARRAY_SIZE], _ = l_[p];
		if (_ === void 0) throw Error("DDSParser cannot parse texture data with DXGI format " + p);
		if (h === s_) throw Error("DDSParser does not support cubemap textures");
		if (m === _g.DDS_DIMENSION_TEXTURE3D) throw Error("DDSParser does not supported 3D texture data");
		var v = [], y = cg + lg + dg;
		if (g === 1) v.push(new Uint8Array(e, y));
		else {
			for (var b = eg[_], x = 0, S = i, C = r, w = 0; w < a; w++) {
				var T = Math.max(1, S + 3 & -4) * Math.max(1, C + 3 & -4) * b;
				x += T, S >>>= 1, C >>>= 1;
			}
			for (var E = y, w = 0; w < g; w++) v.push(new Uint8Array(e, E, x)), E += x;
		}
		return v.map(function(e) {
			return new rg(e, {
				format: _,
				width: i,
				height: r,
				levels: a
			});
		});
	}
	throw s & r_ ? Error("DDSParser does not support uncompressed texture data.") : s & i_ ? Error("DDSParser does not supported YUV uncompressed texture data.") : s & a_ ? Error("DDSParser does not support single-channel (lumninance) texture data!") : s & t_ ? Error("DDSParser does not support single-channel (alpha) texture data!") : Error("DDSParser failed to load a texture file due to an unknown reason!");
}
var d_, f_, p_, m_ = [
	171,
	75,
	84,
	88,
	32,
	49,
	49,
	187,
	13,
	10,
	26,
	10
], h_ = 67305985, g_ = {
	FILE_IDENTIFIER: 0,
	ENDIANNESS: 12,
	GL_TYPE: 16,
	GL_TYPE_SIZE: 20,
	GL_FORMAT: 24,
	GL_INTERNAL_FORMAT: 28,
	GL_BASE_INTERNAL_FORMAT: 32,
	PIXEL_WIDTH: 36,
	PIXEL_HEIGHT: 40,
	PIXEL_DEPTH: 44,
	NUMBER_OF_ARRAY_ELEMENTS: 48,
	NUMBER_OF_FACES: 52,
	NUMBER_OF_MIPMAP_LEVELS: 56,
	BYTES_OF_KEY_VALUE_DATA: 60
}, __ = 64, e1 = (d_ = {}, d_[F.UNSIGNED_BYTE] = 1, d_[F.UNSIGNED_SHORT] = 2, d_[F.INT] = 4, d_[F.UNSIGNED_INT] = 4, d_[F.FLOAT] = 4, d_[F.HALF_FLOAT] = 8, d_), t1 = (f_ = {}, f_[P.RGBA] = 4, f_[P.RGB] = 3, f_[P.RG] = 2, f_[P.RED] = 1, f_[P.LUMINANCE] = 1, f_[P.LUMINANCE_ALPHA] = 2, f_[P.ALPHA] = 1, f_), n1 = (p_ = {}, p_[F.UNSIGNED_SHORT_4_4_4_4] = 2, p_[F.UNSIGNED_SHORT_5_5_5_1] = 2, p_[F.UNSIGNED_SHORT_5_6_5] = 2, p_);
function r1(e, t, n) {
	n === void 0 && (n = !1);
	var r = new DataView(t);
	if (!function(e, t) {
		for (var n = 0; n < m_.length; n++) if (t.getUint8(n) !== m_[n]) return console.error(e + " is not a valid *.ktx file!"), !1;
		return !0;
	}(e, r)) return null;
	var i = r.getUint32(g_.ENDIANNESS, !0) === h_, a = r.getUint32(g_.GL_TYPE, i), o = r.getUint32(g_.GL_FORMAT, i), s = r.getUint32(g_.GL_INTERNAL_FORMAT, i), c = r.getUint32(g_.PIXEL_WIDTH, i), l = r.getUint32(g_.PIXEL_HEIGHT, i) || 1, u = r.getUint32(g_.PIXEL_DEPTH, i) || 1, d = r.getUint32(g_.NUMBER_OF_ARRAY_ELEMENTS, i) || 1, f = r.getUint32(g_.NUMBER_OF_FACES, i), p = r.getUint32(g_.NUMBER_OF_MIPMAP_LEVELS, i), m = r.getUint32(g_.BYTES_OF_KEY_VALUE_DATA, i);
	if (l === 0 || u !== 1) throw Error("Only 2D textures are supported");
	if (f !== 1) throw Error("CubeTextures are not supported by KTXLoader yet!");
	if (d !== 1) throw Error("WebGL does not support array textures");
	var h = c + 3 & -4, g = l + 3 & -4, _ = Array(d), v = c * l;
	a === 0 && (v = h * g);
	var y = a === 0 ? eg[s] : e1[a] ? e1[a] * t1[o] : n1[a];
	if (y === void 0) throw Error("Unable to resolve the pixel format stored in the *.ktx file!");
	for (var b = n ? i1(r, m, i) : null, x = v * y, S = c, C = l, w = h, T = g, E = __ + m, D = 0; D < p; D++) {
		for (var O = r.getUint32(E, i), k = E + 4, ee = 0; ee < d; ee++) {
			var A = _[ee];
			A ||= _[ee] = Array(p), A[D] = {
				levelID: D,
				levelWidth: p > 1 || a !== 0 ? S : w,
				levelHeight: p > 1 || a !== 0 ? C : T,
				levelBuffer: new Uint8Array(t, k, x)
			}, k += x;
		}
		E += O + 4, E = E % 4 == 0 ? E : E + 4 - E % 4, S = S >> 1 || 1, C = C >> 1 || 1, w = S + 4 - 1 & -4, T = C + 4 - 1 & -4, x = w * T * y;
	}
	return a === 0 ? {
		compressed: _.map(function(e) {
			return new rg(null, {
				format: s,
				width: c,
				height: l,
				levels: p,
				levelBuffers: e
			});
		}),
		kvData: b
	} : {
		uncompressed: _.map(function(e) {
			var t = e[0].levelBuffer, n = !1;
			return a === F.FLOAT ? t = new Float32Array(e[0].levelBuffer.buffer, e[0].levelBuffer.byteOffset, e[0].levelBuffer.byteLength / 4) : a === F.UNSIGNED_INT ? (n = !0, t = new Uint32Array(e[0].levelBuffer.buffer, e[0].levelBuffer.byteOffset, e[0].levelBuffer.byteLength / 4)) : a === F.INT && (n = !0, t = new Int32Array(e[0].levelBuffer.buffer, e[0].levelBuffer.byteOffset, e[0].levelBuffer.byteLength / 4)), {
				resource: new pa(t, {
					width: e[0].levelWidth,
					height: e[0].levelHeight
				}),
				type: a,
				format: n ? function(e) {
					switch (e) {
						case P.RGBA: return P.RGBA_INTEGER;
						case P.RGB: return P.RGB_INTEGER;
						case P.RG: return P.RG_INTEGER;
						case P.RED: return P.RED_INTEGER;
						default: return e;
					}
				}(o) : o
			};
		}),
		kvData: b
	};
}
function i1(e, t, n) {
	for (var r = /* @__PURE__ */ new Map(), i = 0; i < t;) {
		var a = e.getUint32(__ + i, n), o = __ + i + 4, s = 3 - (a + 3) % 4;
		if (a === 0 || a > t - i) {
			console.error("KTXLoader: keyAndValueByteSize out of bounds");
			break;
		}
		for (var c = 0; c < a && e.getUint8(o + c) !== 0; c++);
		if (c === -1) {
			console.error("KTXLoader: Failed to find null byte terminating kvData key");
			break;
		}
		var l = new TextDecoder().decode(new Uint8Array(e.buffer, o, c)), u = new DataView(e.buffer, o + c + 1, a - c - 1);
		r.set(l, u), i += 4 + a + s;
	}
	return r;
}
Z.setExtensionXhrType("dds", Z.XHR_RESPONSE_TYPE.BUFFER);
var a1 = function() {
	function e() {}
	return e.use = function(e, t) {
		if (e.extension === "dds" && e.data) try {
			Object.assign(e, ag(e.name || e.url, u_(e.data), e.metadata));
		} catch (e) {
			t(e);
			return;
		}
		t();
	}, e.extension = K.Loader, e;
}();
Z.setExtensionXhrType("ktx", Z.XHR_RESPONSE_TYPE.BUFFER);
var o1 = function() {
	function e() {}
	return e.use = function(e, t) {
		if (e.extension === "ktx" && e.data) try {
			var n = e.name || e.url, r = r1(n, e.data, this.loadKeyValueData), i = r.compressed, a = r.uncompressed, o = r.kvData;
			if (i) {
				var s = ag(n, i, e.metadata);
				if (o && s.textures) for (var c in s.textures) s.textures[c].baseTexture.ktxKeyValueData = o;
				Object.assign(e, s);
			} else if (a) {
				var l = {};
				a.forEach(function(e, t) {
					var r = new Y(new J(e.resource, {
						mipmap: se.OFF,
						alphaMode: ce.NO_PREMULTIPLIED_ALPHA,
						type: e.type,
						format: e.format
					})), i = n + "-" + (t + 1);
					o && (r.baseTexture.ktxKeyValueData = o), J.addToCache(r.baseTexture, i), Y.addToCache(r, i), t === 0 && (l[n] = r, J.addToCache(r.baseTexture, n), Y.addToCache(r, n)), l[i] = r;
				}), Object.assign(e, { textures: l });
			}
		} catch (e) {
			t(e);
			return;
		}
		t();
	}, e.extension = K.Loader, e.loadKeyValueData = !1, e;
}(), 
// node_modules/@pixi/particle-container/dist/esm/particle-container.mjs
s1 = function(e, t) {
	return s1 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, s1(e, t);
};
function c1(e, t) {
	function n() {
		this.constructor = e;
	}
	s1(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
(function(e) {
	function t(t, n, r, i) {
		t === void 0 && (t = 1500), r === void 0 && (r = 16384), i === void 0 && (i = !1);
		var a = e.call(this) || this;
		return r > 16384 && (r = 16384), a._properties = [
			!1,
			!0,
			!1,
			!1,
			!1
		], a._maxSize = t, a._batchSize = r, a._buffers = null, a._bufferUpdateIDs = [], a._updateID = 0, a.interactiveChildren = !1, a.blendMode = N.NORMAL, a.autoResize = i, a.roundPixels = !0, a.baseTexture = null, a.setProperties(n), a._tint = 0, a.tintRgb = /* @__PURE__ */ new Float32Array(4), a.tint = 0xffffff, a;
	}
	return c1(t, e), t.prototype.setProperties = function(e) {
		e && (this._properties[0] = "vertices" in e || "scale" in e ? !!e.vertices || !!e.scale : this._properties[0], this._properties[1] = "position" in e ? !!e.position : this._properties[1], this._properties[2] = "rotation" in e ? !!e.rotation : this._properties[2], this._properties[3] = "uvs" in e ? !!e.uvs : this._properties[3], this._properties[4] = "tint" in e || "alpha" in e ? !!e.tint || !!e.alpha : this._properties[4]);
	}, t.prototype.updateTransform = function() {
		this.displayObjectUpdateTransform();
	}, Object.defineProperty(t.prototype, "tint", {
		get: function() {
			return this._tint;
		},
		set: function(e) {
			this._tint = e, an(e, this.tintRgb);
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.render = function(e) {
		var t = this;
		!this.visible || this.worldAlpha <= 0 || !this.children.length || !this.renderable || (this.baseTexture || (this.baseTexture = this.children[0]._texture.baseTexture, this.baseTexture.valid || this.baseTexture.once("update", function() {
			return t.onChildrenChange(0);
		})), e.batch.setObjectRenderer(e.plugins.particle), e.plugins.particle.render(this));
	}, t.prototype.onChildrenChange = function(e) {
		for (var t = Math.floor(e / this._batchSize); this._bufferUpdateIDs.length < t;) this._bufferUpdateIDs.push(0);
		this._bufferUpdateIDs[t] = ++this._updateID;
	}, t.prototype.dispose = function() {
		if (this._buffers) {
			for (var e = 0; e < this._buffers.length; ++e) this._buffers[e].destroy();
			this._buffers = null;
		}
	}, t.prototype.destroy = function(t) {
		e.prototype.destroy.call(this, t), this.dispose(), this._properties = null, this._buffers = null, this._bufferUpdateIDs = null;
	}, t;
})(_i);
var l1 = function() {
	function e(e, t, n) {
		this.geometry = new as(), this.indexBuffer = null, this.size = n, this.dynamicProperties = [], this.staticProperties = [];
		for (var r = 0; r < e.length; ++r) {
			var i = e[r];
			i = {
				attributeName: i.attributeName,
				size: i.size,
				uploadFunction: i.uploadFunction,
				type: i.type || F.FLOAT,
				offset: i.offset
			}, t[r] ? this.dynamicProperties.push(i) : this.staticProperties.push(i);
		}
		this.staticStride = 0, this.staticBuffer = null, this.staticData = null, this.staticDataUint32 = null, this.dynamicStride = 0, this.dynamicBuffer = null, this.dynamicData = null, this.dynamicDataUint32 = null, this._updateID = 0, this.initBuffers();
	}
	return e.prototype.initBuffers = function() {
		var e = this.geometry, t = 0;
		this.indexBuffer = new X(function(e, t) {
			t === void 0 && (t = null);
			var n = e * 6;
			if ((t ||= new Uint16Array(n)).length !== n) throw Error("Out buffer length is incorrect, got " + t.length + " and expected " + n);
			for (var r = 0, i = 0; r < n; r += 6, i += 4) t[r + 0] = i + 0, t[r + 1] = i + 1, t[r + 2] = i + 2, t[r + 3] = i + 0, t[r + 4] = i + 2, t[r + 5] = i + 3;
			return t;
		}(this.size), !0, !0), e.addIndex(this.indexBuffer), this.dynamicStride = 0;
		for (var n = 0; n < this.dynamicProperties.length; ++n) {
			var r = this.dynamicProperties[n];
			r.offset = t, t += r.size, this.dynamicStride += r.size;
		}
		var i = new ArrayBuffer(this.size * this.dynamicStride * 4 * 4);
		this.dynamicData = new Float32Array(i), this.dynamicDataUint32 = new Uint32Array(i), this.dynamicBuffer = new X(this.dynamicData, !1, !1);
		var a = 0;
		this.staticStride = 0;
		for (var n = 0; n < this.staticProperties.length; ++n) {
			var r = this.staticProperties[n];
			r.offset = a, a += r.size, this.staticStride += r.size;
		}
		var o = new ArrayBuffer(this.size * this.staticStride * 4 * 4);
		this.staticData = new Float32Array(o), this.staticDataUint32 = new Uint32Array(o), this.staticBuffer = new X(this.staticData, !0, !1);
		for (var n = 0; n < this.dynamicProperties.length; ++n) {
			var r = this.dynamicProperties[n];
			e.addAttribute(r.attributeName, this.dynamicBuffer, 0, r.type === F.UNSIGNED_BYTE, r.type, this.dynamicStride * 4, r.offset * 4);
		}
		for (var n = 0; n < this.staticProperties.length; ++n) {
			var r = this.staticProperties[n];
			e.addAttribute(r.attributeName, this.staticBuffer, 0, r.type === F.UNSIGNED_BYTE, r.type, this.staticStride * 4, r.offset * 4);
		}
	}, e.prototype.uploadDynamic = function(e, t, n) {
		for (var r = 0; r < this.dynamicProperties.length; r++) {
			var i = this.dynamicProperties[r];
			i.uploadFunction(e, t, n, i.type === F.UNSIGNED_BYTE ? this.dynamicDataUint32 : this.dynamicData, this.dynamicStride, i.offset);
		}
		this.dynamicBuffer._updateID++;
	}, e.prototype.uploadStatic = function(e, t, n) {
		for (var r = 0; r < this.staticProperties.length; r++) {
			var i = this.staticProperties[r];
			i.uploadFunction(e, t, n, i.type === F.UNSIGNED_BYTE ? this.staticDataUint32 : this.staticData, this.staticStride, i.offset);
		}
		this.staticBuffer._updateID++;
	}, e.prototype.destroy = function() {
		this.indexBuffer = null, this.dynamicProperties = null, this.dynamicBuffer = null, this.dynamicData = null, this.dynamicDataUint32 = null, this.staticProperties = null, this.staticBuffer = null, this.staticData = null, this.staticDataUint32 = null, this.geometry.destroy();
	}, e;
}(), u1 = "varying vec2 vTextureCoord;\nvarying vec4 vColor;\n\nuniform sampler2D uSampler;\n\nvoid main(void){\n    vec4 color = texture2D(uSampler, vTextureCoord) * vColor;\n    gl_FragColor = color;\n}", d1 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\nattribute vec4 aColor;\n\nattribute vec2 aPositionCoord;\nattribute float aRotation;\n\nuniform mat3 translationMatrix;\nuniform vec4 uColor;\n\nvarying vec2 vTextureCoord;\nvarying vec4 vColor;\n\nvoid main(void){\n    float x = (aVertexPosition.x) * cos(aRotation) - (aVertexPosition.y) * sin(aRotation);\n    float y = (aVertexPosition.x) * sin(aRotation) + (aVertexPosition.y) * cos(aRotation);\n\n    vec2 v = vec2(x, y);\n    v = v + aPositionCoord;\n\n    gl_Position = vec4((translationMatrix * vec3(v, 1.0)).xy, 0.0, 1.0);\n\n    vTextureCoord = aTextureCoord;\n    vColor = aColor * uColor;\n}\n", f1 = function(e) {
	function t(t) {
		var n = e.call(this, t) || this;
		return n.shader = null, n.properties = null, n.tempMatrix = new U(), n.properties = [
			{
				attributeName: "aVertexPosition",
				size: 2,
				uploadFunction: n.uploadVertices,
				offset: 0
			},
			{
				attributeName: "aPositionCoord",
				size: 2,
				uploadFunction: n.uploadPosition,
				offset: 0
			},
			{
				attributeName: "aRotation",
				size: 1,
				uploadFunction: n.uploadRotation,
				offset: 0
			},
			{
				attributeName: "aTextureCoord",
				size: 2,
				uploadFunction: n.uploadUvs,
				offset: 0
			},
			{
				attributeName: "aColor",
				size: 1,
				type: F.UNSIGNED_BYTE,
				uploadFunction: n.uploadTint,
				offset: 0
			}
		], n.shader = fl.from(d1, u1, {}), n.state = tu.for2d(), n;
	}
	return c1(t, e), t.prototype.render = function(e) {
		var t = e.children, n = e._maxSize, r = e._batchSize, i = this.renderer, a = t.length;
		if (a !== 0) {
			a > n && !e.autoResize && (a = n);
			var o = e._buffers;
			o ||= e._buffers = this.generateBuffers(e);
			var s = t[0]._texture.baseTexture, c = s.alphaMode > 0;
			this.state.blendMode = ln(e.blendMode, c), i.state.set(this.state);
			var l = i.gl, u = e.worldTransform.copyTo(this.tempMatrix);
			u.prepend(i.globalUniforms.uniforms.projectionMatrix), this.shader.uniforms.translationMatrix = u.toArray(!0), this.shader.uniforms.uColor = function(e, t, n, r) {
				return n ||= /* @__PURE__ */ new Float32Array(4), r || r === void 0 ? (n[0] = e[0] * t, n[1] = e[1] * t, n[2] = e[2] * t) : (n[0] = e[0], n[1] = e[1], n[2] = e[2]), n[3] = t, n;
			}(e.tintRgb, e.worldAlpha, this.shader.uniforms.uColor, c), this.shader.uniforms.uSampler = s, this.renderer.shader.bind(this.shader);
			for (var d = !1, f = 0, p = 0; f < a; f += r, p += 1) {
				var m = a - f;
				m > r && (m = r), p >= o.length && o.push(this._generateOneMoreBuffer(e));
				var h = o[p];
				h.uploadDynamic(t, f, m);
				var g = e._bufferUpdateIDs[p] || 0;
				(d ||= h._updateID < g) && (h._updateID = e._updateID, h.uploadStatic(t, f, m)), i.geometry.bind(h.geometry), l.drawElements(l.TRIANGLES, m * 6, l.UNSIGNED_SHORT, 0);
			}
		}
	}, t.prototype.generateBuffers = function(e) {
		for (var t = [], n = e._maxSize, r = e._batchSize, i = e._properties, a = 0; a < n; a += r) t.push(new l1(this.properties, i, r));
		return t;
	}, t.prototype._generateOneMoreBuffer = function(e) {
		var t = e._batchSize, n = e._properties;
		return new l1(this.properties, n, t);
	}, t.prototype.uploadVertices = function(e, t, n, r, i, a) {
		for (var o = 0, s = 0, c = 0, l = 0, u = 0; u < n; ++u) {
			var d = e[t + u], f = d._texture, p = d.scale.x, m = d.scale.y, h = f.trim, g = f.orig;
			h ? (s = h.x - d.anchor.x * g.width, o = s + h.width, l = h.y - d.anchor.y * g.height, c = l + h.height) : (o = g.width * (1 - d.anchor.x), s = g.width * -d.anchor.x, c = g.height * (1 - d.anchor.y), l = g.height * -d.anchor.y), r[a] = s * p, r[a + 1] = l * m, r[a + i] = o * p, r[a + i + 1] = l * m, r[a + i * 2] = o * p, r[a + i * 2 + 1] = c * m, r[a + i * 3] = s * p, r[a + i * 3 + 1] = c * m, a += i * 4;
		}
	}, t.prototype.uploadPosition = function(e, t, n, r, i, a) {
		for (var o = 0; o < n; o++) {
			var s = e[t + o].position;
			r[a] = s.x, r[a + 1] = s.y, r[a + i] = s.x, r[a + i + 1] = s.y, r[a + i * 2] = s.x, r[a + i * 2 + 1] = s.y, r[a + i * 3] = s.x, r[a + i * 3 + 1] = s.y, a += i * 4;
		}
	}, t.prototype.uploadRotation = function(e, t, n, r, i, a) {
		for (var o = 0; o < n; o++) {
			var s = e[t + o].rotation;
			r[a] = s, r[a + i] = s, r[a + i * 2] = s, r[a + i * 3] = s, a += i * 4;
		}
	}, t.prototype.uploadUvs = function(e, t, n, r, i, a) {
		for (var o = 0; o < n; ++o) {
			var s = e[t + o]._texture._uvs;
			s ? (r[a] = s.x0, r[a + 1] = s.y0, r[a + i] = s.x1, r[a + i + 1] = s.y1, r[a + i * 2] = s.x2, r[a + i * 2 + 1] = s.y2, r[a + i * 3] = s.x3, r[a + i * 3 + 1] = s.y3) : (r[a] = 0, r[a + 1] = 0, r[a + i] = 0, r[a + i + 1] = 0, r[a + i * 2] = 0, r[a + i * 2 + 1] = 0, r[a + i * 3] = 0, r[a + i * 3 + 1] = 0), a += i * 4;
		}
	}, t.prototype.uploadTint = function(e, t, n, r, i, a) {
		for (var o = 0; o < n; ++o) {
			var s = e[t + o], c = s._texture.baseTexture.alphaMode > 0, l = s.alpha, u = l < 1 && c ? un(s._tintRGB, l) : s._tintRGB + (l * 255 << 24);
			r[a] = u, r[a + i] = u, r[a + i * 2] = u, r[a + i * 3] = u, a += i * 4;
		}
	}, t.prototype.destroy = function() {
		e.prototype.destroy.call(this), this.shader &&= (this.shader.destroy(), null), this.tempMatrix = null;
	}, t.extension = {
		name: "particle",
		type: K.RendererPlugin
	}, t;
}(ms), 
// node_modules/@pixi/graphics/dist/esm/graphics.mjs
p1;
{
	let e = p1 ||= {};
	e.MITER = "miter", e.BEVEL = "bevel", e.ROUND = "round";
}
var m1;
{
	let e = m1 ||= {};
	e.BUTT = "butt", e.ROUND = "round", e.SQUARE = "square";
}
var h1 = {
	adaptive: !0,
	maxLength: 10,
	minSegments: 8,
	maxSegments: 2048,
	epsilon: 1e-4,
	_segmentsCount: function(e, t) {
		if (t === void 0 && (t = 20), !this.adaptive || !e || isNaN(e)) return t;
		var n = Math.ceil(e / this.maxLength);
		return n < this.minSegments ? n = this.minSegments : n > this.maxSegments && (n = this.maxSegments), n;
	}
}, g1 = function() {
	function e() {
		this.color = 0xffffff, this.alpha = 1, this.texture = Y.WHITE, this.matrix = null, this.visible = !1, this.reset();
	}
	return e.prototype.clone = function() {
		var t = new e();
		return t.color = this.color, t.alpha = this.alpha, t.texture = this.texture, t.matrix = this.matrix, t.visible = this.visible, t;
	}, e.prototype.reset = function() {
		this.color = 0xffffff, this.alpha = 1, this.texture = Y.WHITE, this.matrix = null, this.visible = !1;
	}, e.prototype.destroy = function() {
		this.texture = null, this.matrix = null;
	}, e;
}(), _1 = function(e, t) {
	return _1 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, _1(e, t);
};
function e0(e, t) {
	function n() {
		this.constructor = e;
	}
	_1(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function t0(e, t) {
	var n, r;
	t === void 0 && (t = !1);
	var i = e.length;
	if (!(i < 6)) {
		for (var a = 0, o = 0, s = e[i - 2], c = e[i - 1]; o < i; o += 2) {
			var l = e[o], u = e[o + 1];
			a += (l - s) * (u + c), s = l, c = u;
		}
		if (!t && a > 0 || t && a <= 0) for (var d = i / 2, o = d + d % 2; o < i; o += 2) {
			var f = i - o - 2, p = i - o - 1, m = o, h = o + 1;
			n = [e[m], e[f]], e[f] = n[0], e[m] = n[1], r = [e[h], e[p]], e[p] = r[0], e[h] = r[1];
		}
	}
}
var n0 = {
	build: function(e) {
		e.points = e.shape.points.slice();
	},
	triangulate: function(e, t) {
		var n = e.points, r = e.holes, i = t.points, a = t.indices;
		if (n.length >= 6) {
			t0(n, !1);
			for (var o = [], s = 0; s < r.length; s++) {
				var c = r[s];
				t0(c.points, !0), o.push(n.length / 2), n = n.concat(c.points);
			}
			var l = (0, ht.default)(n, o, 2);
			if (!l) return;
			for (var u = i.length / 2, s = 0; s < l.length; s += 3) a.push(l[s] + u), a.push(l[s + 1] + u), a.push(l[s + 2] + u);
			for (var s = 0; s < n.length; s++) i.push(n[s]);
		}
	}
}, r0 = {
	build: function(e) {
		var t = e.points, n, r, i, a, o, s;
		if (e.type === hr.CIRC) {
			var c = e.shape;
			n = c.x, r = c.y, o = s = c.radius, i = a = 0;
		} else if (e.type === hr.ELIP) {
			var l = e.shape;
			n = l.x, r = l.y, o = l.width, s = l.height, i = a = 0;
		} else {
			var u = e.shape, d = u.width / 2, f = u.height / 2;
			n = u.x + d, r = u.y + f, o = s = Math.max(0, Math.min(u.radius, Math.min(d, f))), i = d - o, a = f - s;
		}
		if (!(o >= 0 && s >= 0 && i >= 0 && a >= 0)) t.length = 0;
		else {
			var p = Math.ceil(2.3 * Math.sqrt(o + s)), m = p * 8 + (i ? 4 : 0) + (a ? 4 : 0);
			if (t.length = m, m !== 0) {
				if (p === 0) t.length = 8, t[0] = t[6] = n + i, t[1] = t[3] = r + a, t[2] = t[4] = n - i, t[5] = t[7] = r - a;
				else {
					var h = 0, g = p * 4 + (i ? 2 : 0) + 2, _ = g, v = m, y = i + o, b = a, x = n + y, S = n - y, C = r + b;
					if (t[h++] = x, t[h++] = C, t[--g] = C, t[--g] = S, a) {
						var w = r - b;
						t[_++] = S, t[_++] = w, t[--v] = w, t[--v] = x;
					}
					for (var T = 1; T < p; T++) {
						var E = Math.PI / 2 * (T / p), y = i + Math.cos(E) * o, b = a + Math.sin(E) * s, x = n + y, S = n - y, C = r + b, w = r - b;
						t[h++] = x, t[h++] = C, t[--g] = C, t[--g] = S, t[_++] = S, t[_++] = w, t[--v] = w, t[--v] = x;
					}
					var y = i, b = a + s, x = n + y, S = n - y, C = r + b, w = r - b;
					t[h++] = x, t[h++] = C, t[--v] = w, t[--v] = x, i && (t[h++] = S, t[h++] = C, t[--v] = w, t[--v] = S);
				}
			}
		}
	},
	triangulate: function(e, t) {
		var n = e.points, r = t.points, i = t.indices;
		if (n.length !== 0) {
			var a = r.length / 2, o = a, s, c;
			if (e.type !== hr.RREC) {
				var l = e.shape;
				s = l.x, c = l.y;
			} else {
				var u = e.shape;
				s = u.x + u.width / 2, c = u.y + u.height / 2;
			}
			var d = e.matrix;
			r.push(e.matrix ? d.a * s + d.c * c + d.tx : s, e.matrix ? d.b * s + d.d * c + d.ty : c), a++, r.push(n[0], n[1]);
			for (var f = 2; f < n.length; f += 2) r.push(n[f], n[f + 1]), i.push(a++, o, a);
			i.push(o + 1, o, a);
		}
	}
}, i0 = {
	build: function(e) {
		var t = e.shape, n = t.x, r = t.y, i = t.width, a = t.height, o = e.points;
		o.length = 0, o.push(n, r, n + i, r, n + i, r + a, n, r + a);
	},
	triangulate: function(e, t) {
		var n = e.points, r = t.points, i = r.length / 2;
		r.push(n[0], n[1], n[2], n[3], n[6], n[7], n[4], n[5]), t.indices.push(i, i + 1, i + 2, i + 1, i + 2, i + 3);
	}
};
function a0(e, t, n) {
	return e + (t - e) * n;
}
function o0(e, t, n, r, i, a, o) {
	o === void 0 && (o = []);
	for (var s = o, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0; m <= 20; ++m) h = m / 20, c = a0(e, n, h), l = a0(t, r, h), u = a0(n, i, h), d = a0(r, a, h), f = a0(c, u, h), p = a0(l, d, h), (m !== 0 || s[s.length - 2] !== f || s[s.length - 1] !== p) && s.push(f, p);
	return s;
}
var s0 = {
	build: function(e) {
		if (sv.nextRoundedRectBehavior) r0.build(e);
		else {
			var t = e.shape, n = e.points, r = t.x, i = t.y, a = t.width, o = t.height, s = Math.max(0, Math.min(t.radius, Math.min(a, o) / 2));
			n.length = 0, s ? (o0(r, i + s, r, i, r + s, i, n), o0(r + a - s, i, r + a, i, r + a, i + s, n), o0(r + a, i + o - s, r + a, i + o, r + a - s, i + o, n), o0(r + s, i + o, r, i + o, r, i + o - s, n)) : n.push(r, i, r + a, i, r + a, i + o, r, i + o);
		}
	},
	triangulate: function(e, t) {
		if (sv.nextRoundedRectBehavior) r0.triangulate(e, t);
		else {
			for (var n = e.points, r = t.points, i = t.indices, a = r.length / 2, o = (0, ht.default)(n, null, 2), s = 0, c = o.length; s < c; s += 3) i.push(o[s] + a), i.push(o[s + 1] + a), i.push(o[s + 2] + a);
			for (var s = 0, c = n.length; s < c; s++) r.push(n[s], n[++s]);
		}
	}
};
function c0(e, t, n, r, i, a, o, s) {
	var c = e - n * i, l = t - r * i, u = e + n * a, d = t + r * a, f, p;
	o ? (f = r, p = -n) : (f = -r, p = n);
	var m = c + f, h = l + p, g = u + f, _ = d + p;
	return s.push(m, h), s.push(g, _), 2;
}
function l0(e, t, n, r, i, a, o, s) {
	var c = n - e, l = r - t, u = Math.atan2(c, l), d = Math.atan2(i - e, a - t);
	s && u < d ? u += Math.PI * 2 : !s && u > d && (d += Math.PI * 2);
	var f = u, p = d - u, m = Math.abs(p), h = Math.sqrt(c * c + l * l), g = (15 * m * Math.sqrt(h) / Math.PI | 0) + 1, _ = p / g;
	if (f += _, s) {
		o.push(e, t), o.push(n, r);
		for (var v = 1, y = f; v < g; v++, y += _) o.push(e, t), o.push(e + Math.sin(y) * h, t + Math.cos(y) * h);
		o.push(e, t), o.push(i, a);
	} else {
		o.push(n, r), o.push(e, t);
		for (var v = 1, y = f; v < g; v++, y += _) o.push(e + Math.sin(y) * h, t + Math.cos(y) * h), o.push(e, t);
		o.push(i, a), o.push(e, t);
	}
	return g * 2;
}
function u0(e, t) {
	e.lineStyle.native ? function(e, t) {
		var n = 0, r = e.shape, i = e.points || r.points, a = r.type !== hr.POLY || r.closeStroke;
		if (i.length !== 0) {
			var o = t.points, s = t.indices, c = i.length / 2, l = o.length / 2, u = l;
			for (o.push(i[0], i[1]), n = 1; n < c; n++) o.push(i[n * 2], i[n * 2 + 1]), s.push(u, u + 1), u++;
			a && s.push(u, l);
		}
	}(e, t) : function(e, t) {
		var n = e.shape, r = e.points || n.points.slice(), i = t.closePointEps;
		if (r.length !== 0) {
			var a = e.lineStyle, o = new V(r[0], r[1]), s = new V(r[r.length - 2], r[r.length - 1]), c = n.type !== hr.POLY || n.closeStroke, l = Math.abs(o.x - s.x) < i && Math.abs(o.y - s.y) < i;
			if (c) {
				r = r.slice(), l && (r.pop(), r.pop(), s.set(r[r.length - 2], r[r.length - 1]));
				var u = (o.x + s.x) * .5, d = (s.y + o.y) * .5;
				r.unshift(u, d), r.push(u, d);
			}
			var f = t.points, p = r.length / 2, m = r.length, h = f.length / 2, g = a.width / 2, _ = g * g, v = a.miterLimit * a.miterLimit, y = r[0], b = r[1], x = r[2], S = r[3], C = 0, w = 0, T = -(b - S), E = y - x, D = 0, O = 0, k = Math.sqrt(T * T + E * E);
			T /= k, E /= k, T *= g, E *= g;
			var ee = a.alignment, A = (1 - ee) * 2, j = ee * 2;
			c || (a.cap === m1.ROUND ? m += l0(y - T * (A - j) * .5, b - E * (A - j) * .5, y - T * A, b - E * A, y + T * j, b + E * j, f, !0) + 2 : a.cap === m1.SQUARE && (m += c0(y, b, T, E, A, j, !0, f))), f.push(y - T * A, b - E * A), f.push(y + T * j, b + E * j);
			for (var M = 1; M < p - 1; ++M) {
				y = r[(M - 1) * 2], b = r[(M - 1) * 2 + 1], x = r[M * 2], S = r[M * 2 + 1], C = r[(M + 1) * 2], w = r[(M + 1) * 2 + 1], T = -(b - S), E = y - x, k = Math.sqrt(T * T + E * E), T /= k, E /= k, T *= g, E *= g, D = -(S - w), O = x - C, k = Math.sqrt(D * D + O * O), D /= k, O /= k, D *= g, O *= g;
				var te = x - y, N = b - S, ne = x - C, P = w - S, re = te * ne + N * P, F = N * ne - P * te, ie = F < 0;
				if (Math.abs(F) < .001 * Math.abs(re)) f.push(x - T * A, S - E * A), f.push(x + T * j, S + E * j), re >= 0 && (a.join === p1.ROUND ? m += l0(x, S, x - T * A, S - E * A, x - D * A, S - O * A, f, !1) + 4 : m += 2, f.push(x - D * j, S - O * j), f.push(x + D * A, S + O * A));
				else {
					var ae = (-T + y) * (-E + S) - (-T + x) * (-E + b), oe = (-D + C) * (-O + S) - (-D + x) * (-O + w), se = (te * oe - ne * ae) / F, ce = (P * ae - N * oe) / F, le = (se - x) * (se - x) + (ce - S) * (ce - S), ue = x + (se - x) * A, I = S + (ce - S) * A, L = x - (se - x) * j, de = S - (ce - S) * j, R = Math.min(te * te + N * N, ne * ne + P * P), z = ie ? A : j;
					le <= R + z * z * _ ? a.join === p1.BEVEL || le / _ > v ? (ie ? (f.push(ue, I), f.push(x + T * j, S + E * j), f.push(ue, I), f.push(x + D * j, S + O * j)) : (f.push(x - T * A, S - E * A), f.push(L, de), f.push(x - D * A, S - O * A), f.push(L, de)), m += 2) : a.join === p1.ROUND ? ie ? (f.push(ue, I), f.push(x + T * j, S + E * j), m += l0(x, S, x + T * j, S + E * j, x + D * j, S + O * j, f, !0) + 4, f.push(ue, I), f.push(x + D * j, S + O * j)) : (f.push(x - T * A, S - E * A), f.push(L, de), m += l0(x, S, x - T * A, S - E * A, x - D * A, S - O * A, f, !1) + 4, f.push(x - D * A, S - O * A), f.push(L, de)) : (f.push(ue, I), f.push(L, de)) : (f.push(x - T * A, S - E * A), f.push(x + T * j, S + E * j), a.join === p1.ROUND ? m += ie ? l0(x, S, x + T * j, S + E * j, x + D * j, S + O * j, f, !0) + 2 : l0(x, S, x - T * A, S - E * A, x - D * A, S - O * A, f, !1) + 2 : a.join === p1.MITER && le / _ <= v && (ie ? (f.push(L, de), f.push(L, de)) : (f.push(ue, I), f.push(ue, I)), m += 2), f.push(x - D * A, S - O * A), f.push(x + D * j, S + O * j), m += 2);
				}
			}
			y = r[(p - 2) * 2], b = r[(p - 2) * 2 + 1], x = r[(p - 1) * 2], S = r[(p - 1) * 2 + 1], T = -(b - S), E = y - x, k = Math.sqrt(T * T + E * E), T /= k, E /= k, T *= g, E *= g, f.push(x - T * A, S - E * A), f.push(x + T * j, S + E * j), c || (a.cap === m1.ROUND ? m += l0(x - T * (A - j) * .5, S - E * (A - j) * .5, x - T * A, S - E * A, x + T * j, S + E * j, f, !1) + 2 : a.cap === m1.SQUARE && (m += c0(x, S, T, E, A, j, !1, f)));
			for (var fe = t.indices, pe = h1.epsilon * h1.epsilon, M = h; M < m + h - 2; ++M) y = f[M * 2], b = f[M * 2 + 1], x = f[(M + 1) * 2], S = f[(M + 1) * 2 + 1], C = f[(M + 2) * 2], w = f[(M + 2) * 2 + 1], Math.abs(y * (S - w) + x * (w - b) + C * (b - S)) < pe || fe.push(M, M + 1, M + 2);
		}
	}(e, t);
}
var d0 = function() {
	function e() {}
	return e.curveTo = function(e, t, n, r, i, a) {
		var o = a[a.length - 2], s = a[a.length - 1] - t, c = o - e, l = r - t, u = n - e, d = Math.abs(s * u - c * l);
		if (d < 1e-8 || i === 0) return (a[a.length - 2] !== e || a[a.length - 1] !== t) && a.push(e, t), null;
		var f = s * s + c * c, p = l * l + u * u, m = s * l + c * u, h = i * Math.sqrt(f) / d, g = i * Math.sqrt(p) / d, _ = h * m / f, v = g * m / p, y = h * u + g * c, b = h * l + g * s, x = c * (g + _), S = s * (g + _), C = u * (h + v), w = l * (h + v), T = Math.atan2(S - b, x - y), E = Math.atan2(w - b, C - y);
		return {
			cx: y + e,
			cy: b + t,
			radius: i,
			startAngle: T,
			endAngle: E,
			anticlockwise: c * l > u * s
		};
	}, e.arc = function(e, t, n, r, i, a, o, s, c) {
		for (var l = o - a, u = h1._segmentsCount(Math.abs(l) * i, Math.ceil(Math.abs(l) / fr) * 40), d = l / (u * 2), f = d * 2, p = Math.cos(d), m = Math.sin(d), h = u - 1, g = h % 1 / h, _ = 0; _ <= h; ++_) {
			var v = _ + g * _, y = d + a + f * v, b = Math.cos(y), x = -Math.sin(y);
			c.push((p * b + m * x) * i + n, (p * -x + m * b) * i + r);
		}
	}, e;
}(), f0 = function() {
	function e() {}
	return e.curveLength = function(e, t, n, r, i, a, o, s) {
		for (var c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0, y = e, b = t, x = 1; x <= 10; ++x) l = x / 10, u = l * l, d = u * l, f = 1 - l, p = f * f, m = p * f, h = m * e + 3 * p * l * n + 3 * f * u * i + d * o, g = m * t + 3 * p * l * r + 3 * f * u * a + d * s, _ = y - h, v = b - g, y = h, b = g, c += Math.sqrt(_ * _ + v * v);
		return c;
	}, e.curveTo = function(t, n, r, i, a, o, s) {
		var c = s[s.length - 2], l = s[s.length - 1];
		s.length -= 2;
		var u = h1._segmentsCount(e.curveLength(c, l, t, n, r, i, a, o)), d = 0, f = 0, p = 0, m = 0, h = 0;
		s.push(c, l);
		for (var g = 1, _ = 0; g <= u; ++g) _ = g / u, d = 1 - _, f = d * d, p = f * d, m = _ * _, h = m * _, s.push(p * c + 3 * f * _ * t + 3 * d * m * r + h * a, p * l + 3 * f * _ * n + 3 * d * m * i + h * o);
	}, e;
}(), p0 = function() {
	function e() {}
	return e.curveLength = function(e, t, n, r, i, a) {
		var o = e - 2 * n + i, s = t - 2 * r + a, c = 2 * n - 2 * e, l = 2 * r - 2 * t, u = 4 * (o * o + s * s), d = 4 * (o * c + s * l), f = c * c + l * l, p = 2 * Math.sqrt(u + d + f), m = Math.sqrt(u), h = 2 * u * m, g = 2 * Math.sqrt(f), _ = d / m;
		return (h * p + m * d * (p - g) + (4 * f * u - d * d) * Math.log((2 * m + _ + p) / (_ + g))) / (4 * h);
	}, e.curveTo = function(t, n, r, i, a) {
		for (var o = a[a.length - 2], s = a[a.length - 1], c = h1._segmentsCount(e.curveLength(o, s, t, n, r, i)), l = 0, u = 0, d = 1; d <= c; ++d) {
			var f = d / c;
			l = o + (t - o) * f, u = s + (n - s) * f, a.push(l + (t + (r - t) * f - l) * f, u + (n + (i - n) * f - u) * f);
		}
	}, e;
}(), m0 = function() {
	function e() {
		this.reset();
	}
	return e.prototype.begin = function(e, t, n) {
		this.reset(), this.style = e, this.start = t, this.attribStart = n;
	}, e.prototype.end = function(e, t) {
		this.attribSize = t - this.attribStart, this.size = e - this.start;
	}, e.prototype.reset = function() {
		this.style = null, this.size = 0, this.start = 0, this.attribStart = 0, this.attribSize = 0;
	}, e;
}(), h0 = {}, g0 = (h0[hr.POLY] = n0, h0[hr.CIRC] = r0, h0[hr.ELIP] = r0, h0[hr.RECT] = i0, h0[hr.RREC] = s0, h0), _0 = [], ev = [], tv = function() {
	function e(e, t, n, r) {
		t === void 0 && (t = null), n === void 0 && (n = null), r === void 0 && (r = null), this.points = [], this.holes = [], this.shape = e, this.lineStyle = n, this.fillStyle = t, this.matrix = r, this.type = e.type;
	}
	return e.prototype.clone = function() {
		return new e(this.shape, this.fillStyle, this.lineStyle, this.matrix);
	}, e.prototype.destroy = function() {
		this.shape = null, this.holes.length = 0, this.holes = null, this.points.length = 0, this.points = null, this.lineStyle = null, this.fillStyle = null;
	}, e;
}(), nv = new V(), rv = function(e) {
	function t() {
		var t = e.call(this) || this;
		return t.closePointEps = 1e-4, t.boundsPadding = 0, t.uvsFloat32 = null, t.indicesUint16 = null, t.batchable = !1, t.points = [], t.colors = [], t.uvs = [], t.indices = [], t.textureIds = [], t.graphicsData = [], t.drawCalls = [], t.batchDirty = -1, t.batches = [], t.dirty = 0, t.cacheDirty = -1, t.clearDirty = 0, t.shapeIndex = 0, t._bounds = new fi(), t.boundsDirty = -1, t;
	}
	return e0(t, e), Object.defineProperty(t.prototype, "bounds", {
		get: function() {
			return this.updateBatches(), this.boundsDirty !== this.dirty && (this.boundsDirty = this.dirty, this.calculateBounds()), this._bounds;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.invalidate = function() {
		this.boundsDirty = -1, this.dirty++, this.batchDirty++, this.shapeIndex = 0, this.points.length = 0, this.colors.length = 0, this.uvs.length = 0, this.indices.length = 0, this.textureIds.length = 0;
		for (var e = 0; e < this.drawCalls.length; e++) this.drawCalls[e].texArray.clear(), ev.push(this.drawCalls[e]);
		this.drawCalls.length = 0;
		for (var e = 0; e < this.batches.length; e++) {
			var t = this.batches[e];
			t.reset(), _0.push(t);
		}
		this.batches.length = 0;
	}, t.prototype.clear = function() {
		return this.graphicsData.length > 0 && (this.invalidate(), this.clearDirty++, this.graphicsData.length = 0), this;
	}, t.prototype.drawShape = function(e, t, n, r) {
		t === void 0 && (t = null), n === void 0 && (n = null), r === void 0 && (r = null);
		var i = new tv(e, t, n, r);
		return this.graphicsData.push(i), this.dirty++, this;
	}, t.prototype.drawHole = function(e, t) {
		if (t === void 0 && (t = null), !this.graphicsData.length) return null;
		var n = new tv(e, null, null, t), r = this.graphicsData[this.graphicsData.length - 1];
		return n.lineStyle = r.lineStyle, r.holes.push(n), this.dirty++, this;
	}, t.prototype.destroy = function() {
		e.prototype.destroy.call(this);
		for (var t = 0; t < this.graphicsData.length; ++t) this.graphicsData[t].destroy();
		this.points.length = 0, this.points = null, this.colors.length = 0, this.colors = null, this.uvs.length = 0, this.uvs = null, this.indices.length = 0, this.indices = null, this.indexBuffer.destroy(), this.indexBuffer = null, this.graphicsData.length = 0, this.graphicsData = null, this.drawCalls.length = 0, this.drawCalls = null, this.batches.length = 0, this.batches = null, this._bounds = null;
	}, t.prototype.containsPoint = function(e) {
		for (var t = this.graphicsData, n = 0; n < t.length; ++n) {
			var r = t[n];
			if (r.fillStyle.visible && r.shape && (r.matrix ? r.matrix.applyInverse(e, nv) : nv.copyFrom(e), r.shape.contains(nv.x, nv.y))) {
				var i = !1;
				if (r.holes) {
					for (var a = 0; a < r.holes.length; a++) if (r.holes[a].shape.contains(nv.x, nv.y)) {
						i = !0;
						break;
					}
				}
				if (!i) return !0;
			}
		}
		return !1;
	}, t.prototype.updateBatches = function() {
		if (!this.graphicsData.length) this.batchable = !0;
		else if (this.validateBatching()) {
			this.cacheDirty = this.dirty;
			var e = this.uvs, t = this.graphicsData, n = null, r = null;
			this.batches.length > 0 && (n = this.batches[this.batches.length - 1], r = n.style);
			for (var i = this.shapeIndex; i < t.length; i++) {
				this.shapeIndex++;
				var a = t[i], o = a.fillStyle, s = a.lineStyle;
				g0[a.type].build(a), a.matrix && this.transformPoints(a.points, a.matrix), (o.visible || s.visible) && this.processHoles(a.holes);
				for (var c = 0; c < 2; c++) {
					var l = c === 0 ? o : s;
					if (l.visible) {
						var u = l.texture.baseTexture, d = this.indices.length, f = this.points.length / 2;
						u.wrapMode = oe.REPEAT, c === 0 ? this.processFill(a) : this.processLine(a);
						var p = this.points.length / 2 - f;
						p !== 0 && (n && !this._compareStyles(r, l) && (n.end(d, f), n = null), n || ((n = _0.pop() || new m0()).begin(l, d, f), this.batches.push(n), r = l), this.addUvs(this.points, e, l.texture, f, p, l.matrix));
					}
				}
			}
			var m = this.indices.length, h = this.points.length / 2;
			if (n && n.end(m, h), this.batches.length === 0) this.batchable = !0;
			else {
				var g = h > 65535;
				this.indicesUint16 && this.indices.length === this.indicesUint16.length && g === this.indicesUint16.BYTES_PER_ELEMENT > 2 ? this.indicesUint16.set(this.indices) : this.indicesUint16 = g ? new Uint32Array(this.indices) : new Uint16Array(this.indices), this.batchable = this.isBatchable(), this.batchable ? this.packBatches() : this.buildDrawCalls();
			}
		}
	}, t.prototype._compareStyles = function(e, t) {
		return !(!e || !t || e.texture.baseTexture !== t.texture.baseTexture || e.color + e.alpha !== t.color + t.alpha || !!e.native != !!t.native);
	}, t.prototype.validateBatching = function() {
		if (this.dirty === this.cacheDirty || !this.graphicsData.length) return !1;
		for (var e = 0, t = this.graphicsData.length; e < t; e++) {
			var n = this.graphicsData[e], r = n.fillStyle, i = n.lineStyle;
			if (r && !r.texture.baseTexture.valid || i && !i.texture.baseTexture.valid) return !1;
		}
		return !0;
	}, t.prototype.packBatches = function() {
		this.batchDirty++, this.uvsFloat32 = new Float32Array(this.uvs);
		for (var e = this.batches, t = 0, n = e.length; t < n; t++) for (var r = e[t], i = 0; i < r.size; i++) {
			var a = r.start + i;
			this.indicesUint16[a] = this.indicesUint16[a] - r.attribStart;
		}
	}, t.prototype.isBatchable = function() {
		if (this.points.length > 131070) return !1;
		for (var e = this.batches, n = 0; n < e.length; n++) if (e[n].style.native) return !1;
		return this.points.length < t.BATCHABLE_SIZE * 2;
	}, t.prototype.buildDrawCalls = function() {
		for (var e = ++J._globalBatch, t = 0; t < this.drawCalls.length; t++) this.drawCalls[t].texArray.clear(), ev.push(this.drawCalls[t]);
		this.drawCalls.length = 0;
		var n = this.colors, r = this.textureIds, i = ev.pop();
		i || (i = new df(), i.texArray = new ff()), i.texArray.count = 0, i.start = 0, i.size = 0, i.type = ne.TRIANGLES;
		var a = 0, o = null, s = 0, c = !1, l = ne.TRIANGLES, u = 0;
		this.drawCalls.push(i);
		for (var t = 0; t < this.batches.length; t++) {
			var d = this.batches[t], f = 8, p = d.style, m = p.texture.baseTexture;
			c !== !!p.native && (c = !!p.native, l = c ? ne.LINES : ne.TRIANGLES, o = null, a = f, e++), o !== m && (o = m, m._batchEnabled !== e && (a === f && (e++, a = 0, i.size > 0 && ((i = ev.pop()) || (i = new df(), i.texArray = new ff()), this.drawCalls.push(i)), i.start = u, i.size = 0, i.texArray.count = 0, i.type = l), m.touched = 1, m._batchEnabled = e, m._batchLocation = a, m.wrapMode = oe.REPEAT, i.texArray.elements[i.texArray.count++] = m, a++)), i.size += d.size, u += d.size, s = m._batchLocation, this.addColors(n, p.color, p.alpha, d.attribSize, d.attribStart), this.addTextureIds(r, s, d.attribSize, d.attribStart);
		}
		J._globalBatch = e, this.packAttributes();
	}, t.prototype.packAttributes = function() {
		for (var e = this.points, t = this.uvs, n = this.colors, r = this.textureIds, i = new ArrayBuffer(e.length * 3 * 4), a = new Float32Array(i), o = new Uint32Array(i), s = 0, c = 0; c < e.length / 2; c++) a[s++] = e[c * 2], a[s++] = e[c * 2 + 1], a[s++] = t[c * 2], a[s++] = t[c * 2 + 1], o[s++] = n[c], a[s++] = r[c];
		this._buffer.update(i), this._indexBuffer.update(this.indicesUint16);
	}, t.prototype.processFill = function(e) {
		e.holes.length ? n0.triangulate(e, this) : g0[e.type].triangulate(e, this);
	}, t.prototype.processLine = function(e) {
		u0(e, this);
		for (var t = 0; t < e.holes.length; t++) u0(e.holes[t], this);
	}, t.prototype.processHoles = function(e) {
		for (var t = 0; t < e.length; t++) {
			var n = e[t];
			g0[n.type].build(n), n.matrix && this.transformPoints(n.points, n.matrix);
		}
	}, t.prototype.calculateBounds = function() {
		var e = this._bounds;
		e.clear(), e.addVertexData(this.points, 0, this.points.length), e.pad(this.boundsPadding, this.boundsPadding);
	}, t.prototype.transformPoints = function(e, t) {
		for (var n = 0; n < e.length / 2; n++) {
			var r = e[n * 2], i = e[n * 2 + 1];
			e[n * 2] = t.a * r + t.c * i + t.tx, e[n * 2 + 1] = t.b * r + t.d * i + t.ty;
		}
	}, t.prototype.addColors = function(e, t, n, r, i) {
		i === void 0 && (i = 0);
		var a = un((t >> 16) + (t & 65280) + ((t & 255) << 16), n);
		e.length = Math.max(e.length, i + r);
		for (var o = 0; o < r; o++) e[i + o] = a;
	}, t.prototype.addTextureIds = function(e, t, n, r) {
		r === void 0 && (r = 0), e.length = Math.max(e.length, r + n);
		for (var i = 0; i < n; i++) e[r + i] = t;
	}, t.prototype.addUvs = function(e, t, n, r, i, a) {
		a === void 0 && (a = null);
		for (var o = 0, s = t.length, c = n.frame; o < i;) {
			var l = e[(r + o) * 2], u = e[(r + o) * 2 + 1];
			if (a) {
				var d = a.a * l + a.c * u + a.tx;
				u = a.b * l + a.d * u + a.ty, l = d;
			}
			o++, t.push(l / c.width, u / c.height);
		}
		var f = n.baseTexture;
		(c.width < f.width || c.height < f.height) && this.adjustUvs(t, n, s, i);
	}, t.prototype.adjustUvs = function(e, t, n, r) {
		for (var i = t.baseTexture, a = 1e-6, o = n + r * 2, s = t.frame, c = s.width / i.width, l = s.height / i.height, u = s.x / s.width, d = s.y / s.height, f = Math.floor(e[n] + a), p = Math.floor(e[n + 1] + a), m = n + 2; m < o; m += 2) f = Math.min(f, Math.floor(e[m] + a)), p = Math.min(p, Math.floor(e[m + 1] + a));
		u -= f, d -= p;
		for (var m = n; m < o; m += 2) e[m] = (e[m] + u) * c, e[m + 1] = (e[m + 1] + d) * l;
	}, t.BATCHABLE_SIZE = 100, t;
}(gf), iv = function(e) {
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.width = 0, t.alignment = .5, t.native = !1, t.cap = m1.BUTT, t.join = p1.MITER, t.miterLimit = 10, t;
	}
	return e0(t, e), t.prototype.clone = function() {
		var e = new t();
		return e.color = this.color, e.alpha = this.alpha, e.texture = this.texture, e.matrix = this.matrix, e.visible = this.visible, e.width = this.width, e.alignment = this.alignment, e.native = this.native, e.cap = this.cap, e.join = this.join, e.miterLimit = this.miterLimit, e;
	}, t.prototype.reset = function() {
		e.prototype.reset.call(this), this.color = 0, this.alignment = .5, this.width = 0, this.native = !1;
	}, t;
}(g1), av = /* @__PURE__ */ new Float32Array(3), ov = {}, sv = function(e) {
	function t(t) {
		t === void 0 && (t = null);
		var n = e.call(this) || this;
		return n.shader = null, n.pluginName = "batch", n.currentPath = null, n.batches = [], n.batchTint = -1, n.batchDirty = -1, n.vertexData = null, n._fillStyle = new g1(), n._lineStyle = new iv(), n._matrix = null, n._holeMode = !1, n.state = tu.for2d(), n._geometry = t || new rv(), n._geometry.refCount++, n._transformID = -1, n.tint = 0xffffff, n.blendMode = N.NORMAL, n;
	}
	return e0(t, e), Object.defineProperty(t.prototype, "geometry", {
		get: function() {
			return this._geometry;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.clone = function() {
		return this.finishPoly(), new t(this._geometry);
	}, Object.defineProperty(t.prototype, "blendMode", {
		get: function() {
			return this.state.blendMode;
		},
		set: function(e) {
			this.state.blendMode = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "tint", {
		get: function() {
			return this._tint;
		},
		set: function(e) {
			this._tint = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "fill", {
		get: function() {
			return this._fillStyle;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "line", {
		get: function() {
			return this._lineStyle;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.lineStyle = function(e, t, n, r, i) {
		return e === void 0 && (e = null), t === void 0 && (t = 0), n === void 0 && (n = 1), r === void 0 && (r = .5), i === void 0 && (i = !1), typeof e == "number" && (e = {
			width: e,
			color: t,
			alpha: n,
			alignment: r,
			native: i
		}), this.lineTextureStyle(e);
	}, t.prototype.lineTextureStyle = function(e) {
		e = Object.assign({
			width: 0,
			texture: Y.WHITE,
			color: e && e.texture ? 0xffffff : 0,
			alpha: 1,
			matrix: null,
			alignment: .5,
			native: !1,
			cap: m1.BUTT,
			join: p1.MITER,
			miterLimit: 10
		}, e), this.currentPath && this.startPoly();
		var t = e.width > 0 && e.alpha > 0;
		return t ? (e.matrix && (e.matrix = e.matrix.clone(), e.matrix.invert()), Object.assign(this._lineStyle, { visible: t }, e)) : this._lineStyle.reset(), this;
	}, t.prototype.startPoly = function() {
		if (this.currentPath) {
			var e = this.currentPath.points, t = this.currentPath.points.length;
			t > 2 && (this.drawShape(this.currentPath), this.currentPath = new ti(), this.currentPath.closeStroke = !1, this.currentPath.points.push(e[t - 2], e[t - 1]));
		} else this.currentPath = new ti(), this.currentPath.closeStroke = !1;
	}, t.prototype.finishPoly = function() {
		this.currentPath && (this.currentPath.points.length > 2 ? (this.drawShape(this.currentPath), this.currentPath = null) : this.currentPath.points.length = 0);
	}, t.prototype.moveTo = function(e, t) {
		return this.startPoly(), this.currentPath.points[0] = e, this.currentPath.points[1] = t, this;
	}, t.prototype.lineTo = function(e, t) {
		this.currentPath || this.moveTo(0, 0);
		var n = this.currentPath.points, r = n[n.length - 2], i = n[n.length - 1];
		return (r !== e || i !== t) && n.push(e, t), this;
	}, t.prototype._initCurve = function(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = 0), this.currentPath ? this.currentPath.points.length === 0 && (this.currentPath.points = [e, t]) : this.moveTo(e, t);
	}, t.prototype.quadraticCurveTo = function(e, t, n, r) {
		this._initCurve();
		var i = this.currentPath.points;
		return i.length === 0 && this.moveTo(0, 0), p0.curveTo(e, t, n, r, i), this;
	}, t.prototype.bezierCurveTo = function(e, t, n, r, i, a) {
		return this._initCurve(), f0.curveTo(e, t, n, r, i, a, this.currentPath.points), this;
	}, t.prototype.arcTo = function(e, t, n, r, i) {
		this._initCurve(e, t);
		var a = this.currentPath.points, o = d0.curveTo(e, t, n, r, i, a);
		if (o) {
			var s = o.cx, c = o.cy, l = o.radius, u = o.startAngle, d = o.endAngle, f = o.anticlockwise;
			this.arc(s, c, l, u, d, f);
		}
		return this;
	}, t.prototype.arc = function(e, t, n, r, i, a) {
		if (a === void 0 && (a = !1), r === i || (!a && i <= r ? i += fr : a && r <= i && (r += fr), i - r === 0)) return this;
		var o = e + Math.cos(r) * n, s = t + Math.sin(r) * n, c = this._geometry.closePointEps, l = this.currentPath ? this.currentPath.points : null;
		if (l) {
			var u = Math.abs(l[l.length - 2] - o), d = Math.abs(l[l.length - 1] - s);
			u < c && d < c || l.push(o, s);
		} else this.moveTo(o, s), l = this.currentPath.points;
		return d0.arc(o, s, e, t, n, r, i, a, l), this;
	}, t.prototype.beginFill = function(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = 1), this.beginTextureFill({
			texture: Y.WHITE,
			color: e,
			alpha: t
		});
	}, t.prototype.beginTextureFill = function(e) {
		e = Object.assign({
			texture: Y.WHITE,
			color: 0xffffff,
			alpha: 1,
			matrix: null
		}, e), this.currentPath && this.startPoly();
		var t = e.alpha > 0;
		return t ? (e.matrix && (e.matrix = e.matrix.clone(), e.matrix.invert()), Object.assign(this._fillStyle, { visible: t }, e)) : this._fillStyle.reset(), this;
	}, t.prototype.endFill = function() {
		return this.finishPoly(), this._fillStyle.reset(), this;
	}, t.prototype.drawRect = function(e, t, n, r) {
		return this.drawShape(new H(e, t, n, r));
	}, t.prototype.drawRoundedRect = function(e, t, n, r, i) {
		return this.drawShape(new ni(e, t, n, r, i));
	}, t.prototype.drawCircle = function(e, t, n) {
		return this.drawShape(new _r(e, t, n));
	}, t.prototype.drawEllipse = function(e, t, n, r) {
		return this.drawShape(new ei(e, t, n, r));
	}, t.prototype.drawPolygon = function() {
		for (var e = arguments, t = [], n = 0; n < arguments.length; n++) t[n] = e[n];
		var r, i = !0, a = t[0];
		a.points ? (i = a.closeStroke, r = a.points) : r = Array.isArray(t[0]) ? t[0] : t;
		var o = new ti(r);
		return o.closeStroke = i, this.drawShape(o), this;
	}, t.prototype.drawShape = function(e) {
		return this._holeMode ? this._geometry.drawHole(e, this._matrix) : this._geometry.drawShape(e, this._fillStyle.clone(), this._lineStyle.clone(), this._matrix), this;
	}, t.prototype.clear = function() {
		return this._geometry.clear(), this._lineStyle.reset(), this._fillStyle.reset(), this._boundsID++, this._matrix = null, this._holeMode = !1, this.currentPath = null, this;
	}, t.prototype.isFastRect = function() {
		var e = this._geometry.graphicsData;
		return e.length === 1 && e[0].shape.type === hr.RECT && !e[0].matrix && !e[0].holes.length && !(e[0].lineStyle.visible && e[0].lineStyle.width);
	}, t.prototype._render = function(e) {
		this.finishPoly();
		var t = this._geometry;
		t.updateBatches(), t.batchable ? (this.batchDirty !== t.batchDirty && this._populateBatches(), this._renderBatched(e)) : (e.batch.flush(), this._renderDirect(e));
	}, t.prototype._populateBatches = function() {
		var e = this._geometry, t = this.blendMode, n = e.batches.length;
		this.batchTint = -1, this._transformID = -1, this.batchDirty = e.batchDirty, this.batches.length = n, this.vertexData = new Float32Array(e.points);
		for (var r = 0; r < n; r++) {
			var i = e.batches[r], a = i.style.color, o = new Float32Array(this.vertexData.buffer, i.attribStart * 4 * 2, i.attribSize * 2), s = new Float32Array(e.uvsFloat32.buffer, i.attribStart * 4 * 2, i.attribSize * 2), c = {
				vertexData: o,
				blendMode: t,
				indices: new Uint16Array(e.indicesUint16.buffer, i.start * 2, i.size),
				uvs: s,
				_batchRGB: an(a),
				_tintRGB: a,
				_texture: i.style.texture,
				alpha: i.style.alpha,
				worldAlpha: 1
			};
			this.batches[r] = c;
		}
	}, t.prototype._renderBatched = function(e) {
		if (this.batches.length) {
			e.batch.setObjectRenderer(e.plugins[this.pluginName]), this.calculateVertices(), this.calculateTints();
			for (var t = 0, n = this.batches.length; t < n; t++) {
				var r = this.batches[t];
				r.worldAlpha = this.worldAlpha * r.alpha, e.plugins[this.pluginName].render(r);
			}
		}
	}, t.prototype._renderDirect = function(e) {
		var t = this._resolveDirectShader(e), n = this._geometry, r = this.tint, i = this.worldAlpha, a = t.uniforms, o = n.drawCalls;
		a.translationMatrix = this.transform.worldTransform, a.tint[0] = (r >> 16 & 255) / 255 * i, a.tint[1] = (r >> 8 & 255) / 255 * i, a.tint[2] = (r & 255) / 255 * i, a.tint[3] = i, e.shader.bind(t), e.geometry.bind(n, t), e.state.set(this.state);
		for (var s = 0, c = o.length; s < c; s++) this._renderDrawCallDirect(e, n.drawCalls[s]);
	}, t.prototype._renderDrawCallDirect = function(e, t) {
		for (var n = t.texArray, r = t.type, i = t.size, a = t.start, o = n.count, s = 0; s < o; s++) e.texture.bind(n.elements[s], s);
		e.geometry.draw(r, i, a);
	}, t.prototype._resolveDirectShader = function(e) {
		var t = this.shader, n = this.pluginName;
		if (!t) {
			if (!ov[n]) {
				for (var r = e.plugins[n].MAX_TEXTURES, i = new Int32Array(r), a = 0; a < r; a++) i[a] = a;
				var o = {
					tint: new Float32Array([
						1,
						1,
						1,
						1
					]),
					translationMatrix: new U(),
					default: ls.from({ uSamplers: i }, !0)
				};
				ov[n] = new fl(e.plugins[n]._shader.program, o);
			}
			t = ov[n];
		}
		return t;
	}, t.prototype._calculateBounds = function() {
		this.finishPoly();
		var e = this._geometry;
		if (e.graphicsData.length) {
			var t = e.bounds, n = t.minX, r = t.minY, i = t.maxX, a = t.maxY;
			this._bounds.addFrame(this.transform, n, r, i, a);
		}
	}, t.prototype.containsPoint = function(e) {
		return this.worldTransform.applyInverse(e, t._TEMP_POINT), this._geometry.containsPoint(t._TEMP_POINT);
	}, t.prototype.calculateTints = function() {
		if (this.batchTint !== this.tint) {
			this.batchTint = this.tint;
			for (var e = an(this.tint, av), t = 0; t < this.batches.length; t++) {
				var n = this.batches[t], r = n._batchRGB, i = e[0] * r[0] * 255, a = e[1] * r[1] * 255, o = e[2] * r[2] * 255, s = (i << 16) + (a << 8) + (o | 0);
				n._tintRGB = (s >> 16) + (s & 65280) + ((s & 255) << 16);
			}
		}
	}, t.prototype.calculateVertices = function() {
		var e = this.transform._worldID;
		if (this._transformID !== e) {
			this._transformID = e;
			for (var t = this.transform.worldTransform, n = t.a, r = t.b, i = t.c, a = t.d, o = t.tx, s = t.ty, c = this._geometry.points, l = this.vertexData, u = 0, d = 0; d < c.length; d += 2) {
				var f = c[d], p = c[d + 1];
				l[u++] = n * f + i * p + o, l[u++] = a * p + r * f + s;
			}
		}
	}, t.prototype.closePath = function() {
		var e = this.currentPath;
		return e && (e.closeStroke = !0, this.finishPoly()), this;
	}, t.prototype.setMatrix = function(e) {
		return this._matrix = e, this;
	}, t.prototype.beginHole = function() {
		return this.finishPoly(), this._holeMode = !0, this;
	}, t.prototype.endHole = function() {
		return this.finishPoly(), this._holeMode = !1, this;
	}, t.prototype.destroy = function(t) {
		this._geometry.refCount--, this._geometry.refCount === 0 && this._geometry.dispose(), this._matrix = null, this.currentPath = null, this._lineStyle.destroy(), this._lineStyle = null, this._fillStyle.destroy(), this._fillStyle = null, this._geometry = null, this.shader = null, this.vertexData = null, this.batches.length = 0, this.batches = null, e.prototype.destroy.call(this, t);
	}, t.nextRoundedRectBehavior = !1, t._TEMP_POINT = new V(), t;
}(_i), 
// node_modules/@pixi/sprite/dist/esm/sprite.mjs
cv = function(e, t) {
	return cv = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, cv(e, t);
}, lv = new V(), uv = new Uint16Array([
	0,
	1,
	2,
	0,
	2,
	3
]), dv = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		cv(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t) {
		var n = e.call(this) || this;
		return n._anchor = new ri(n._onAnchorUpdate, n, t ? t.defaultAnchor.x : 0, t ? t.defaultAnchor.y : 0), n._texture = null, n._width = 0, n._height = 0, n._tint = null, n._tintRGB = null, n.tint = 0xffffff, n.blendMode = N.NORMAL, n._cachedTint = 0xffffff, n.uvs = null, n.texture = t || Y.EMPTY, n.vertexData = /* @__PURE__ */ new Float32Array(8), n.vertexTrimmedData = null, n._transformID = -1, n._textureID = -1, n._transformTrimmedID = -1, n._textureTrimmedID = -1, n.indices = uv, n.pluginName = "batch", n.isSprite = !0, n._roundPixels = B.ROUND_PIXELS, n;
	}
	return t.prototype._onTextureUpdate = function() {
		this._textureID = -1, this._textureTrimmedID = -1, this._cachedTint = 0xffffff, this._width && (this.scale.x = _n(this.scale.x) * this._width / this._texture.orig.width), this._height && (this.scale.y = _n(this.scale.y) * this._height / this._texture.orig.height);
	}, t.prototype._onAnchorUpdate = function() {
		this._transformID = -1, this._transformTrimmedID = -1;
	}, t.prototype.calculateVertices = function() {
		var e = this._texture;
		if (this._transformID !== this.transform._worldID || this._textureID !== e._updateID) {
			this._textureID !== e._updateID && (this.uvs = this._texture._uvs.uvsFloat32), this._transformID = this.transform._worldID, this._textureID = e._updateID;
			var t = this.transform.worldTransform, n = t.a, r = t.b, i = t.c, a = t.d, o = t.tx, s = t.ty, c = this.vertexData, l = e.trim, u = e.orig, d = this._anchor, f = 0, p = 0, m = 0, h = 0;
			if (l ? (p = l.x - d._x * u.width, f = p + l.width, h = l.y - d._y * u.height, m = h + l.height) : (p = -d._x * u.width, f = p + u.width, h = -d._y * u.height, m = h + u.height), c[0] = n * p + i * h + o, c[1] = a * h + r * p + s, c[2] = n * f + i * h + o, c[3] = a * h + r * f + s, c[4] = n * f + i * m + o, c[5] = a * m + r * f + s, c[6] = n * p + i * m + o, c[7] = a * m + r * p + s, this._roundPixels) for (var g = B.RESOLUTION, _ = 0; _ < c.length; ++_) c[_] = Math.round((c[_] * g | 0) / g);
		}
	}, t.prototype.calculateTrimmedVertices = function() {
		if (!this.vertexTrimmedData) this.vertexTrimmedData = /* @__PURE__ */ new Float32Array(8);
		else if (this._transformTrimmedID === this.transform._worldID && this._textureTrimmedID === this._texture._updateID) return;
		this._transformTrimmedID = this.transform._worldID, this._textureTrimmedID = this._texture._updateID;
		var e = this._texture, t = this.vertexTrimmedData, n = e.orig, r = this._anchor, i = this.transform.worldTransform, a = i.a, o = i.b, s = i.c, c = i.d, l = i.tx, u = i.ty, d = -r._x * n.width, f = d + n.width, p = -r._y * n.height, m = p + n.height;
		t[0] = a * d + s * p + l, t[1] = c * p + o * d + u, t[2] = a * f + s * p + l, t[3] = c * p + o * f + u, t[4] = a * f + s * m + l, t[5] = c * m + o * f + u, t[6] = a * d + s * m + l, t[7] = c * m + o * d + u;
	}, t.prototype._render = function(e) {
		this.calculateVertices(), e.batch.setObjectRenderer(e.plugins[this.pluginName]), e.plugins[this.pluginName].render(this);
	}, t.prototype._calculateBounds = function() {
		var e = this._texture.trim, t = this._texture.orig;
		!e || e.width === t.width && e.height === t.height ? (this.calculateVertices(), this._bounds.addQuad(this.vertexData)) : (this.calculateTrimmedVertices(), this._bounds.addQuad(this.vertexTrimmedData));
	}, t.prototype.getLocalBounds = function(t) {
		return this.children.length === 0 ? (this._localBounds ||= new fi(), this._localBounds.minX = this._texture.orig.width * -this._anchor._x, this._localBounds.minY = this._texture.orig.height * -this._anchor._y, this._localBounds.maxX = this._texture.orig.width * (1 - this._anchor._x), this._localBounds.maxY = this._texture.orig.height * (1 - this._anchor._y), t ||= (this._localBoundsRect ||= new H(), this._localBoundsRect), this._localBounds.getRectangle(t)) : e.prototype.getLocalBounds.call(this, t);
	}, t.prototype.containsPoint = function(e) {
		this.worldTransform.applyInverse(e, lv);
		var t = this._texture.orig.width, n = this._texture.orig.height, r = -t * this.anchor.x, i = 0;
		return lv.x >= r && lv.x < r + t && (i = -n * this.anchor.y, lv.y >= i && lv.y < i + n);
	}, t.prototype.destroy = function(t) {
		if (e.prototype.destroy.call(this, t), this._texture.off("update", this._onTextureUpdate, this), this._anchor = null, typeof t == "boolean" ? t : t && t.texture) {
			var n = typeof t == "boolean" ? t : t && t.baseTexture;
			this._texture.destroy(!!n);
		}
		this._texture = null;
	}, t.from = function(e, n) {
		return new t(e instanceof Y ? e : Y.from(e, n));
	}, Object.defineProperty(t.prototype, "roundPixels", {
		get: function() {
			return this._roundPixels;
		},
		set: function(e) {
			this._roundPixels !== e && (this._transformID = -1), this._roundPixels = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "width", {
		get: function() {
			return Math.abs(this.scale.x) * this._texture.orig.width;
		},
		set: function(e) {
			var t = _n(this.scale.x) || 1;
			this.scale.x = t * e / this._texture.orig.width, this._width = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return Math.abs(this.scale.y) * this._texture.orig.height;
		},
		set: function(e) {
			var t = _n(this.scale.y) || 1;
			this.scale.y = t * e / this._texture.orig.height, this._height = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "anchor", {
		get: function() {
			return this._anchor;
		},
		set: function(e) {
			this._anchor.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "tint", {
		get: function() {
			return this._tint;
		},
		set: function(e) {
			this._tint = e, this._tintRGB = (e >> 16) + (e & 65280) + ((e & 255) << 16);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "texture", {
		get: function() {
			return this._texture;
		},
		set: function(e) {
			this._texture !== e && (this._texture && this._texture.off("update", this._onTextureUpdate, this), this._texture = e || Y.EMPTY, this._cachedTint = 0xffffff, this._textureID = -1, this._textureTrimmedID = -1, e && (e.baseTexture.valid ? this._onTextureUpdate() : e.once("update", this._onTextureUpdate, this)));
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(_i), 
// node_modules/@pixi/text/dist/esm/text.mjs
fv = function(e, t) {
	return fv = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, fv(e, t);
}, pv;
{
	let e = pv ||= {};
	e[e.LINEAR_VERTICAL = 0] = "LINEAR_VERTICAL", e[e.LINEAR_HORIZONTAL = 1] = "LINEAR_HORIZONTAL";
}
var mv = {
	align: "left",
	breakWords: !1,
	dropShadow: !1,
	dropShadowAlpha: 1,
	dropShadowAngle: Math.PI / 6,
	dropShadowBlur: 0,
	dropShadowColor: "black",
	dropShadowDistance: 5,
	fill: "black",
	fillGradientType: pv.LINEAR_VERTICAL,
	fillGradientStops: [],
	fontFamily: "Arial",
	fontSize: 26,
	fontStyle: "normal",
	fontVariant: "normal",
	fontWeight: "normal",
	letterSpacing: 0,
	lineHeight: 0,
	lineJoin: "miter",
	miterLimit: 10,
	padding: 0,
	stroke: "black",
	strokeThickness: 0,
	textBaseline: "alphabetic",
	trim: !1,
	whiteSpace: "pre",
	wordWrap: !1,
	wordWrapWidth: 100,
	leading: 0
}, hv = [
	"serif",
	"sans-serif",
	"monospace",
	"cursive",
	"fantasy",
	"system-ui"
], gv = function() {
	function e(e) {
		this.styleID = 0, this.reset(), ty(this, e, e);
	}
	return e.prototype.clone = function() {
		var t = {};
		return ty(t, this, mv), new e(t);
	}, e.prototype.reset = function() {
		ty(this, mv, mv);
	}, Object.defineProperty(e.prototype, "align", {
		get: function() {
			return this._align;
		},
		set: function(e) {
			this._align !== e && (this._align = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "breakWords", {
		get: function() {
			return this._breakWords;
		},
		set: function(e) {
			this._breakWords !== e && (this._breakWords = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "dropShadow", {
		get: function() {
			return this._dropShadow;
		},
		set: function(e) {
			this._dropShadow !== e && (this._dropShadow = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "dropShadowAlpha", {
		get: function() {
			return this._dropShadowAlpha;
		},
		set: function(e) {
			this._dropShadowAlpha !== e && (this._dropShadowAlpha = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "dropShadowAngle", {
		get: function() {
			return this._dropShadowAngle;
		},
		set: function(e) {
			this._dropShadowAngle !== e && (this._dropShadowAngle = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "dropShadowBlur", {
		get: function() {
			return this._dropShadowBlur;
		},
		set: function(e) {
			this._dropShadowBlur !== e && (this._dropShadowBlur = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "dropShadowColor", {
		get: function() {
			return this._dropShadowColor;
		},
		set: function(e) {
			var t = ey(e);
			this._dropShadowColor !== t && (this._dropShadowColor = t, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "dropShadowDistance", {
		get: function() {
			return this._dropShadowDistance;
		},
		set: function(e) {
			this._dropShadowDistance !== e && (this._dropShadowDistance = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fill", {
		get: function() {
			return this._fill;
		},
		set: function(e) {
			var t = ey(e);
			this._fill !== t && (this._fill = t, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fillGradientType", {
		get: function() {
			return this._fillGradientType;
		},
		set: function(e) {
			this._fillGradientType !== e && (this._fillGradientType = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fillGradientStops", {
		get: function() {
			return this._fillGradientStops;
		},
		set: function(e) {
			(function(e, t) {
				if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
				for (var n = 0; n < e.length; ++n) if (e[n] !== t[n]) return !1;
				return !0;
			})(this._fillGradientStops, e) || (this._fillGradientStops = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fontFamily", {
		get: function() {
			return this._fontFamily;
		},
		set: function(e) {
			this.fontFamily !== e && (this._fontFamily = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fontSize", {
		get: function() {
			return this._fontSize;
		},
		set: function(e) {
			this._fontSize !== e && (this._fontSize = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fontStyle", {
		get: function() {
			return this._fontStyle;
		},
		set: function(e) {
			this._fontStyle !== e && (this._fontStyle = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fontVariant", {
		get: function() {
			return this._fontVariant;
		},
		set: function(e) {
			this._fontVariant !== e && (this._fontVariant = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "fontWeight", {
		get: function() {
			return this._fontWeight;
		},
		set: function(e) {
			this._fontWeight !== e && (this._fontWeight = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "letterSpacing", {
		get: function() {
			return this._letterSpacing;
		},
		set: function(e) {
			this._letterSpacing !== e && (this._letterSpacing = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "lineHeight", {
		get: function() {
			return this._lineHeight;
		},
		set: function(e) {
			this._lineHeight !== e && (this._lineHeight = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "leading", {
		get: function() {
			return this._leading;
		},
		set: function(e) {
			this._leading !== e && (this._leading = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "lineJoin", {
		get: function() {
			return this._lineJoin;
		},
		set: function(e) {
			this._lineJoin !== e && (this._lineJoin = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "miterLimit", {
		get: function() {
			return this._miterLimit;
		},
		set: function(e) {
			this._miterLimit !== e && (this._miterLimit = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "padding", {
		get: function() {
			return this._padding;
		},
		set: function(e) {
			this._padding !== e && (this._padding = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "stroke", {
		get: function() {
			return this._stroke;
		},
		set: function(e) {
			var t = ey(e);
			this._stroke !== t && (this._stroke = t, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "strokeThickness", {
		get: function() {
			return this._strokeThickness;
		},
		set: function(e) {
			this._strokeThickness !== e && (this._strokeThickness = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "textBaseline", {
		get: function() {
			return this._textBaseline;
		},
		set: function(e) {
			this._textBaseline !== e && (this._textBaseline = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "trim", {
		get: function() {
			return this._trim;
		},
		set: function(e) {
			this._trim !== e && (this._trim = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "whiteSpace", {
		get: function() {
			return this._whiteSpace;
		},
		set: function(e) {
			this._whiteSpace !== e && (this._whiteSpace = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "wordWrap", {
		get: function() {
			return this._wordWrap;
		},
		set: function(e) {
			this._wordWrap !== e && (this._wordWrap = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "wordWrapWidth", {
		get: function() {
			return this._wordWrapWidth;
		},
		set: function(e) {
			this._wordWrapWidth !== e && (this._wordWrapWidth = e, this.styleID++);
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.toFontString = function() {
		var e = typeof this.fontSize == "number" ? this.fontSize + "px" : this.fontSize, t = this.fontFamily;
		Array.isArray(this.fontFamily) || (t = this.fontFamily.split(","));
		for (var n = t.length - 1; n >= 0; n--) {
			var r = t[n].trim();
			!/([\"\'])[^\'\"]+\1/.test(r) && hv.indexOf(r) < 0 && (r = "\"" + r + "\""), t[n] = r;
		}
		return this.fontStyle + " " + this.fontVariant + " " + this.fontWeight + " " + e + " " + t.join(",");
	}, e;
}();
function _v(e) {
	return typeof e == "number" ? on(e) : (typeof e == "string" && e.indexOf("0x") === 0 && (e = e.replace("0x", "#")), e);
}
function ey(e) {
	if (Array.isArray(e)) {
		for (var t = 0; t < e.length; ++t) e[t] = _v(e[t]);
		return e;
	}
	return _v(e);
}
function ty(e, t, n) {
	for (var r in n) e[r] = Array.isArray(t[r]) ? t[r].slice() : t[r];
}
var ny = { willReadFrequently: !0 }, ry = function() {
	function e(e, t, n, r, i, a, o, s, c) {
		this.text = e, this.style = t, this.width = n, this.height = r, this.lines = i, this.lineWidths = a, this.lineHeight = o, this.maxLineWidth = s, this.fontProperties = c;
	}
	return e.measureText = function(t, n, r, i) {
		i === void 0 && (i = e._canvas), r ??= n.wordWrap;
		var a = n.toFontString(), o = e.measureFont(a);
		o.fontSize === 0 && (o.fontSize = n.fontSize, o.ascent = n.fontSize);
		var s = i.getContext("2d", ny);
		s.font = a;
		for (var c = (r ? e.wordWrap(t, n, i) : t).split(/(?:\r\n|\r|\n)/), l = Array(c.length), u = 0, d = 0; d < c.length; d++) {
			var f = s.measureText(c[d]).width + (c[d].length - 1) * n.letterSpacing;
			l[d] = f, u = Math.max(u, f);
		}
		var p = u + n.strokeThickness;
		n.dropShadow && (p += n.dropShadowDistance);
		var m = n.lineHeight || o.fontSize + n.strokeThickness, h = Math.max(m, o.fontSize + n.strokeThickness) + (c.length - 1) * (m + n.leading);
		return n.dropShadow && (h += n.dropShadowDistance), new e(t, n, p, h, c, l, m + n.leading, u, o);
	}, e.wordWrap = function(t, n, r) {
		r === void 0 && (r = e._canvas);
		for (var i = r.getContext("2d", ny), a = 0, o = "", s = "", c = Object.create(null), l = n.letterSpacing, u = n.whiteSpace, d = e.collapseSpaces(u), f = e.collapseNewlines(u), p = !d, m = n.wordWrapWidth + l, h = e.tokenize(t), g = 0; g < h.length; g++) {
			var _ = h[g];
			if (e.isNewline(_)) {
				if (!f) {
					s += e.addLine(o), p = !d, o = "", a = 0;
					continue;
				}
				_ = " ";
			}
			if (d) {
				var v = e.isBreakingSpace(_), y = e.isBreakingSpace(o[o.length - 1]);
				if (v && y) continue;
			}
			var b = e.getFromCache(_, l, c, i);
			if (b > m) {
				if (o !== "" && (s += e.addLine(o), o = "", a = 0), e.canBreakWords(_, n.breakWords)) for (var x = e.wordWrapSplit(_), S = 0; S < x.length; S++) {
					for (var C = x[S], w = 1; x[S + w];) {
						var T = x[S + w], E = C[C.length - 1];
						if (!e.canBreakChars(E, T, _, S, n.breakWords)) C += T;
						else break;
						w++;
					}
					S += C.length - 1;
					var D = e.getFromCache(C, l, c, i);
					D + a > m && (s += e.addLine(o), p = !1, o = "", a = 0), o += C, a += D;
				}
				else {
					o.length > 0 && (s += e.addLine(o), o = "", a = 0);
					var O = g === h.length - 1;
					s += e.addLine(_, !O), p = !1, o = "", a = 0;
				}
			} else b + a > m && (p = !1, s += e.addLine(o), o = "", a = 0), (o.length > 0 || !e.isBreakingSpace(_) || p) && (o += _, a += b);
		}
		return s += e.addLine(o, !1);
	}, e.addLine = function(t, n) {
		return n === void 0 && (n = !0), t = e.trimRight(t), t = n ? t + "\n" : t;
	}, e.getFromCache = function(e, t, n, r) {
		var i = n[e];
		if (typeof i != "number") {
			var a = e.length * t;
			i = r.measureText(e).width + a, n[e] = i;
		}
		return i;
	}, e.collapseSpaces = function(e) {
		return e === "normal" || e === "pre-line";
	}, e.collapseNewlines = function(e) {
		return e === "normal";
	}, e.trimRight = function(t) {
		if (typeof t != "string") return "";
		for (var n = t.length - 1; n >= 0; n--) {
			var r = t[n];
			if (!e.isBreakingSpace(r)) break;
			t = t.slice(0, -1);
		}
		return t;
	}, e.isNewline = function(t) {
		return typeof t == "string" && e._newlines.indexOf(t.charCodeAt(0)) >= 0;
	}, e.isBreakingSpace = function(t, n) {
		return typeof t == "string" && e._breakingSpaces.indexOf(t.charCodeAt(0)) >= 0;
	}, e.tokenize = function(t) {
		var n = [], r = "";
		if (typeof t != "string") return n;
		for (var i = 0; i < t.length; i++) {
			var a = t[i], o = t[i + 1];
			e.isBreakingSpace(a, o) || e.isNewline(a) ? (r !== "" && (n.push(r), r = ""), n.push(a)) : r += a;
		}
		return r !== "" && n.push(r), n;
	}, e.canBreakWords = function(e, t) {
		return t;
	}, e.canBreakChars = function(e, t, n, r, i) {
		return !0;
	}, e.wordWrapSplit = function(e) {
		return e.split("");
	}, e.measureFont = function(t) {
		if (e._fonts[t]) return e._fonts[t];
		var n = {
			ascent: 0,
			descent: 0,
			fontSize: 0
		}, r = e._canvas, i = e._context;
		i.font = t;
		var a = e.METRICS_STRING + e.BASELINE_SYMBOL, o = Math.ceil(i.measureText(a).width), s = Math.ceil(i.measureText(e.BASELINE_SYMBOL).width), c = Math.ceil(e.HEIGHT_MULTIPLIER * s);
		s = s * e.BASELINE_MULTIPLIER | 0, r.width = o, r.height = c, i.fillStyle = "#f00", i.fillRect(0, 0, o, c), i.font = t, i.textBaseline = "alphabetic", i.fillStyle = "#000", i.fillText(a, 0, s);
		var l = i.getImageData(0, 0, o, c).data, u = l.length, d = o * 4, f = 0, p = 0, m = !1;
		for (f = 0; f < s; ++f) {
			for (var h = 0; h < d; h += 4) if (l[p + h] !== 255) {
				m = !0;
				break;
			}
			if (!m) p += d;
			else break;
		}
		for (n.ascent = s - f, p = u - d, m = !1, f = c; f > s; --f) {
			for (var h = 0; h < d; h += 4) if (l[p + h] !== 255) {
				m = !0;
				break;
			}
			if (!m) p -= d;
			else break;
		}
		return n.descent = f - s, n.fontSize = n.ascent + n.descent, e._fonts[t] = n, n;
	}, e.clearMetrics = function(t) {
		t === void 0 && (t = ""), t ? delete e._fonts[t] : e._fonts = {};
	}, Object.defineProperty(e, "_canvas", {
		get: function() {
			if (!e.__canvas) {
				var t = void 0;
				try {
					var n = new OffscreenCanvas(0, 0), r = n.getContext("2d", ny);
					if (r && r.measureText) return e.__canvas = n, n;
					t = B.ADAPTER.createCanvas();
				} catch {
					t = B.ADAPTER.createCanvas();
				}
				t.width = t.height = 10, e.__canvas = t;
			}
			return e.__canvas;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "_context", {
		get: function() {
			return e.__context ||= e._canvas.getContext("2d", ny), e.__context;
		},
		enumerable: !1,
		configurable: !0
	}), e;
}();
ry._fonts = {}, ry.METRICS_STRING = "|ÉqÅ", ry.BASELINE_SYMBOL = "M", ry.BASELINE_MULTIPLIER = 1.4, ry.HEIGHT_MULTIPLIER = 2, ry._newlines = [10, 13], ry._breakingSpaces = [
	9,
	32,
	8192,
	8193,
	8194,
	8195,
	8196,
	8197,
	8198,
	8200,
	8201,
	8202,
	8287,
	12288
];
var iy = {
	texture: !0,
	children: !1,
	baseTexture: !0
}, ay = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		fv(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t, n, r) {
		var i = this, a = !1;
		r || (r = B.ADAPTER.createCanvas(), a = !0), r.width = 3, r.height = 3;
		var o = Y.from(r);
		return o.orig = new H(), o.trim = new H(), i = e.call(this, o) || this, i._ownCanvas = a, i.canvas = r, i.context = r.getContext("2d", { willReadFrequently: !0 }), i._resolution = B.RESOLUTION, i._autoResolution = !0, i._text = null, i._style = null, i._styleListener = null, i._font = "", i.text = t, i.style = n, i.localStyleID = -1, i;
	}
	return t.prototype.updateText = function(e) {
		var n = this._style;
		if (this.localStyleID !== n.styleID && (this.dirty = !0, this.localStyleID = n.styleID), this.dirty || !e) {
			this._font = this._style.toFontString();
			var r = this.context, i = ry.measureText(this._text || " ", this._style, this._style.wordWrap, this.canvas), a = i.width, o = i.height, s = i.lines, c = i.lineHeight, l = i.lineWidths, u = i.maxLineWidth, d = i.fontProperties;
			this.canvas.width = Math.ceil(Math.ceil(Math.max(1, a) + n.padding * 2) * this._resolution), this.canvas.height = Math.ceil(Math.ceil(Math.max(1, o) + n.padding * 2) * this._resolution), r.scale(this._resolution, this._resolution), r.clearRect(0, 0, this.canvas.width, this.canvas.height), r.font = this._font, r.lineWidth = n.strokeThickness, r.textBaseline = n.textBaseline, r.lineJoin = n.lineJoin, r.miterLimit = n.miterLimit;
			for (var f, p, m = n.dropShadow ? 2 : 1, h = 0; h < m; ++h) {
				var g = n.dropShadow && h === 0, _ = g ? Math.ceil(Math.max(1, o) + n.padding * 2) : 0, v = _ * this._resolution;
				if (g) {
					r.fillStyle = "black", r.strokeStyle = "black";
					var y = n.dropShadowColor, b = an(typeof y == "number" ? y : sn(y)), x = n.dropShadowBlur * this._resolution, S = n.dropShadowDistance * this._resolution;
					r.shadowColor = "rgba(" + b[0] * 255 + "," + b[1] * 255 + "," + b[2] * 255 + "," + n.dropShadowAlpha + ")", r.shadowBlur = x, r.shadowOffsetX = Math.cos(n.dropShadowAngle) * S, r.shadowOffsetY = Math.sin(n.dropShadowAngle) * S + v;
				} else r.fillStyle = this._generateFillStyle(n, s, i), r.strokeStyle = n.stroke, r.shadowColor = "black", r.shadowBlur = 0, r.shadowOffsetX = 0, r.shadowOffsetY = 0;
				var C = (c - d.fontSize) / 2;
				(!t.nextLineHeightBehavior || c - d.fontSize < 0) && (C = 0);
				for (var w = 0; w < s.length; w++) f = n.strokeThickness / 2, p = n.strokeThickness / 2 + w * c + d.ascent + C, n.align === "right" ? f += u - l[w] : n.align === "center" && (f += (u - l[w]) / 2), n.stroke && n.strokeThickness && this.drawLetterSpacing(s[w], f + n.padding, p + n.padding - _, !0), n.fill && this.drawLetterSpacing(s[w], f + n.padding, p + n.padding - _);
			}
			this.updateTexture();
		}
	}, t.prototype.drawLetterSpacing = function(e, n, r, i) {
		i === void 0 && (i = !1);
		var a = this._style.letterSpacing, o = t.experimentalLetterSpacing && ("letterSpacing" in CanvasRenderingContext2D.prototype || "textLetterSpacing" in CanvasRenderingContext2D.prototype);
		if (a === 0 || o) o && (this.context.letterSpacing = a, this.context.textLetterSpacing = a), i ? this.context.strokeText(e, n, r) : this.context.fillText(e, n, r);
		else for (var s = n, c = Array.from ? Array.from(e) : e.split(""), l = this.context.measureText(e).width, u = 0, d = 0; d < c.length; ++d) {
			var f = c[d];
			i ? this.context.strokeText(f, s, r) : this.context.fillText(f, s, r);
			for (var p = "", m = d + 1; m < c.length; ++m) p += c[m];
			u = this.context.measureText(p).width, s += l - u + a, l = u;
		}
	}, t.prototype.updateTexture = function() {
		var e = this.canvas;
		if (this._style.trim) {
			var t = function(e) {
				for (var t = e.width, n = e.height, r = e.getContext("2d", { willReadFrequently: !0 }), i = r.getImageData(0, 0, t, n).data, a = i.length, o = {
					top: null,
					left: null,
					right: null,
					bottom: null
				}, s = null, c = 0, l, u; c < a; c += 4) i[c + 3] !== 0 && (l = c / 4 % t, u = ~~(c / 4 / t), o.top === null && (o.top = u), (o.left === null || l < o.left) && (o.left = l), (o.right === null || o.right < l) && (o.right = l + 1), o.bottom === null || o.bottom < u) && (o.bottom = u);
				return o.top !== null && (t = o.right - o.left, n = o.bottom - o.top + 1, s = r.getImageData(o.left, o.top, t, n)), {
					height: n,
					width: t,
					data: s
				};
			}(e);
			t.data && (e.width = t.width, e.height = t.height, this.context.putImageData(t.data, 0, 0));
		}
		var n = this._texture, r = this._style, i = r.trim ? 0 : r.padding, a = n.baseTexture;
		n.trim.width = n._frame.width = e.width / this._resolution, n.trim.height = n._frame.height = e.height / this._resolution, n.trim.x = -i, n.trim.y = -i, n.orig.width = n._frame.width - i * 2, n.orig.height = n._frame.height - i * 2, this._onTextureUpdate(), a.setRealSize(e.width, e.height, this._resolution), n.updateUvs(), this.dirty = !1;
	}, t.prototype._render = function(t) {
		this._autoResolution && this._resolution !== t.resolution && (this._resolution = t.resolution, this.dirty = !0), this.updateText(!0), e.prototype._render.call(this, t);
	}, t.prototype.updateTransform = function() {
		this.updateText(!0), e.prototype.updateTransform.call(this);
	}, t.prototype.getBounds = function(t, n) {
		return this.updateText(!0), this._textureID === -1 && (t = !1), e.prototype.getBounds.call(this, t, n);
	}, t.prototype.getLocalBounds = function(t) {
		return this.updateText(!0), e.prototype.getLocalBounds.call(this, t);
	}, t.prototype._calculateBounds = function() {
		this.calculateVertices(), this._bounds.addQuad(this.vertexData);
	}, t.prototype._generateFillStyle = function(e, t, n) {
		var r = e.fill;
		if (!Array.isArray(r)) return r;
		if (r.length === 1) return r[0];
		var i, a = e.dropShadow ? e.dropShadowDistance : 0, o = e.padding || 0, s = this.canvas.width / this._resolution - a - o * 2, c = this.canvas.height / this._resolution - a - o * 2, l = r.slice(), u = e.fillGradientStops.slice();
		if (!u.length) for (var d = l.length + 1, f = 1; f < d; ++f) u.push(f / d);
		if (l.unshift(r[0]), u.unshift(0), l.push(r[r.length - 1]), u.push(1), e.fillGradientType === pv.LINEAR_VERTICAL) {
			i = this.context.createLinearGradient(s / 2, o, s / 2, c + o);
			for (var p = n.fontProperties.fontSize + e.strokeThickness, f = 0; f < t.length; f++) {
				var m = n.lineHeight * (f - 1) + p, h = n.lineHeight * f, g = h;
				f > 0 && m > h && (g = (h + m) / 2);
				var _ = h + p, v = n.lineHeight * (f + 1), y = _;
				f + 1 < t.length && v < _ && (y = (_ + v) / 2);
				for (var b = (y - g) / c, x = 0; x < l.length; x++) {
					var S = 0;
					S = typeof u[x] == "number" ? u[x] : x / l.length;
					var C = Math.min(1, Math.max(0, g / c + S * b));
					C = Number(C.toFixed(5)), i.addColorStop(C, l[x]);
				}
			}
		} else {
			i = this.context.createLinearGradient(o, c / 2, s + o, c / 2);
			for (var w = l.length + 1, T = 1, f = 0; f < l.length; f++) {
				var E = void 0;
				E = typeof u[f] == "number" ? u[f] : T / w, i.addColorStop(E, l[f]), T++;
			}
		}
		return i;
	}, t.prototype.destroy = function(t) {
		typeof t == "boolean" && (t = { children: t }), t = Object.assign({}, iy, t), e.prototype.destroy.call(this, t), this._ownCanvas && (this.canvas.height = this.canvas.width = 0), this.context = null, this.canvas = null, this._style = null;
	}, Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this.updateText(!0), Math.abs(this.scale.x) * this._texture.orig.width;
		},
		set: function(e) {
			this.updateText(!0);
			var t = _n(this.scale.x) || 1;
			this.scale.x = t * e / this._texture.orig.width, this._width = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return this.updateText(!0), Math.abs(this.scale.y) * this._texture.orig.height;
		},
		set: function(e) {
			this.updateText(!0);
			var t = _n(this.scale.y) || 1;
			this.scale.y = t * e / this._texture.orig.height, this._height = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "style", {
		get: function() {
			return this._style;
		},
		set: function(e) {
			e ||= {}, this._style = e instanceof gv ? e : new gv(e), this.localStyleID = -1, this.dirty = !0;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "text", {
		get: function() {
			return this._text;
		},
		set: function(e) {
			e = String(e ?? ""), this._text !== e && (this._text = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "resolution", {
		get: function() {
			return this._resolution;
		},
		set: function(e) {
			this._autoResolution = !1, this._resolution !== e && (this._resolution = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), t.nextLineHeightBehavior = !1, t.experimentalLetterSpacing = !1, t;
}(dv);
// node_modules/@pixi/prepare/dist/esm/prepare.mjs
B.UPLOADS_PER_FRAME = 4;
var oy = function(e, t) {
	return oy = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, oy(e, t);
}, sy = function() {
	function e(e) {
		this.maxItemsPerFrame = e, this.itemsLeft = 0;
	}
	return e.prototype.beginFrame = function() {
		this.itemsLeft = this.maxItemsPerFrame;
	}, e.prototype.allowedToUpload = function() {
		return this.itemsLeft-- > 0;
	}, e;
}();
function cy(e, t) {
	var n = !1;
	if (e && e._textures && e._textures.length) {
		for (var r = 0; r < e._textures.length; r++) if (e._textures[r] instanceof Y) {
			var i = e._textures[r].baseTexture;
			t.indexOf(i) === -1 && (t.push(i), n = !0);
		}
	}
	return n;
}
function ly(e, t) {
	if (e.baseTexture instanceof J) {
		var n = e.baseTexture;
		return t.indexOf(n) === -1 && t.push(n), !0;
	}
	return !1;
}
function uy(e, t) {
	if (e._texture && e._texture instanceof Y) {
		var n = e._texture.baseTexture;
		return t.indexOf(n) === -1 && t.push(n), !0;
	}
	return !1;
}
function dy(e, t) {
	return t instanceof ay && (t.updateText(!0), !0);
}
function fy(e, t) {
	if (t instanceof gv) {
		var n = t.toFontString();
		return ry.measureFont(n), !0;
	}
	return !1;
}
function py(e, t) {
	if (e instanceof ay) {
		t.indexOf(e.style) === -1 && t.push(e.style), t.indexOf(e) === -1 && t.push(e);
		var n = e._texture.baseTexture;
		return t.indexOf(n) === -1 && t.push(n), !0;
	}
	return !1;
}
function my(e, t) {
	return e instanceof gv && (t.indexOf(e) === -1 && t.push(e), !0);
}
function hy(e, t) {
	return t instanceof J && (t._glTextures[e.CONTEXT_UID] || e.texture.bind(t), !0);
}
function gy(e, t) {
	if (!(t instanceof sv)) return !1;
	var n = t.geometry;
	t.finishPoly(), n.updateBatches();
	for (var r = n.batches, i = 0; i < r.length; i++) {
		var a = r[i].style.texture;
		a && hy(e, a.baseTexture);
	}
	return n.batchable || e.geometry.bind(n, t._resolveDirectShader(e)), !0;
}
function _y(e, t) {
	return e instanceof sv && (t.push(e), !0);
}
var e2 = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		oy(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.uploadHookHelper = n.renderer, n.registerFindHook(_y), n.registerUploadHook(hy), n.registerUploadHook(gy), n;
	}
	return t.extension = {
		name: "prepare",
		type: K.RendererPlugin
	}, t;
}(function() {
	function e(e) {
		var t = this;
		this.limiter = new sy(B.UPLOADS_PER_FRAME), this.renderer = e, this.uploadHookHelper = null, this.queue = [], this.addHooks = [], this.uploadHooks = [], this.completes = [], this.ticking = !1, this.delayedTick = function() {
			t.queue && t.prepareItems();
		}, this.registerFindHook(py), this.registerFindHook(my), this.registerFindHook(cy), this.registerFindHook(ly), this.registerFindHook(uy), this.registerUploadHook(dy), this.registerUploadHook(fy);
	}
	return e.prototype.upload = function(e, t) {
		var n = this;
		return typeof e == "function" && (t = e, e = null), t && rr("6.5.0", "BasePrepare.upload callback is deprecated, use the return Promise instead."), new Promise(function(r) {
			e && n.add(e);
			var i = function() {
				t?.(), r();
			};
			n.queue.length ? (n.completes.push(i), n.ticking || (n.ticking = !0, oa.system.addOnce(n.tick, n, ia.UTILITY))) : i();
		});
	}, e.prototype.tick = function() {
		setTimeout(this.delayedTick, 0);
	}, e.prototype.prepareItems = function() {
		for (this.limiter.beginFrame(); this.queue.length && this.limiter.allowedToUpload();) {
			var e = this.queue[0], t = !1;
			if (e && !e._destroyed) {
				for (var n = 0, r = this.uploadHooks.length; n < r; n++) if (this.uploadHooks[n](this.uploadHookHelper, e)) {
					this.queue.shift(), t = !0;
					break;
				}
			}
			t || this.queue.shift();
		}
		if (this.queue.length) oa.system.addOnce(this.tick, this, ia.UTILITY);
		else {
			this.ticking = !1;
			var i = this.completes.slice(0);
			this.completes.length = 0;
			for (var n = 0, r = i.length; n < r; n++) i[n]();
		}
	}, e.prototype.registerFindHook = function(e) {
		return e && this.addHooks.push(e), this;
	}, e.prototype.registerUploadHook = function(e) {
		return e && this.uploadHooks.push(e), this;
	}, e.prototype.add = function(e) {
		for (var t = 0, n = this.addHooks.length; t < n && !this.addHooks[t](e, this.queue); t++);
		if (e instanceof _i) for (var t = e.children.length - 1; t >= 0; t--) this.add(e.children[t]);
		return this;
	}, e.prototype.destroy = function() {
		this.ticking && oa.system.remove(this.tick, this), this.ticking = !1, this.addHooks = null, this.uploadHooks = null, this.renderer = null, this.completes = null, this.queue = null, this.limiter = null, this.uploadHookHelper = null;
	}, e;
}());
(function() {
	function e(e) {
		this.maxMilliseconds = e, this.frameStart = 0;
	}
	return e.prototype.beginFrame = function() {
		this.frameStart = Date.now();
	}, e.prototype.allowedToUpload = function() {
		return Date.now() - this.frameStart < this.maxMilliseconds;
	}, e;
})();
// node_modules/@pixi/spritesheet/dist/esm/spritesheet.mjs
var t2 = function() {
	function e(e, t, n) {
		n === void 0 && (n = null), this.linkedSheets = [], this._texture = e instanceof Y ? e : null, this.baseTexture = e instanceof J ? e : this._texture.baseTexture, this.textures = {}, this.animations = {}, this.data = t;
		var r = this.baseTexture.resource;
		this.resolution = this._updateResolution(n || (r ? r.url : null)), this._frames = this.data.frames, this._frameKeys = Object.keys(this._frames), this._batchIndex = 0, this._callback = null;
	}
	return e.prototype._updateResolution = function(e) {
		e === void 0 && (e = null);
		var t = this.data.meta.scale, n = dr(e, null);
		return n === null && (n = t === void 0 ? 1 : parseFloat(t)), n !== 1 && this.baseTexture.setResolution(n), n;
	}, e.prototype.parse = function(t) {
		var n = this;
		return t && rr("6.5.0", "Spritesheet.parse callback is deprecated, use the return Promise instead."), new Promise(function(r) {
			n._callback = function(e) {
				t?.(e), r(e);
			}, n._batchIndex = 0, n._frameKeys.length <= e.BATCH_SIZE ? (n._processFrames(0), n._processAnimations(), n._parseComplete()) : n._nextBatch();
		});
	}, e.prototype._processFrames = function(t) {
		for (var n = t, r = e.BATCH_SIZE; n - t < r && n < this._frameKeys.length;) {
			var i = this._frameKeys[n], a = this._frames[i], o = a.frame;
			if (o) {
				var s = null, c = null, l = a.trimmed !== !1 && a.sourceSize ? a.sourceSize : a.frame, u = new H(0, 0, Math.floor(l.w) / this.resolution, Math.floor(l.h) / this.resolution);
				s = a.rotated ? new H(Math.floor(o.x) / this.resolution, Math.floor(o.y) / this.resolution, Math.floor(o.h) / this.resolution, Math.floor(o.w) / this.resolution) : new H(Math.floor(o.x) / this.resolution, Math.floor(o.y) / this.resolution, Math.floor(o.w) / this.resolution, Math.floor(o.h) / this.resolution), a.trimmed !== !1 && a.spriteSourceSize && (c = new H(Math.floor(a.spriteSourceSize.x) / this.resolution, Math.floor(a.spriteSourceSize.y) / this.resolution, Math.floor(o.w) / this.resolution, Math.floor(o.h) / this.resolution)), this.textures[i] = new Y(this.baseTexture, s, u, c, a.rotated ? 2 : 0, a.anchor), Y.addToCache(this.textures[i], i);
			}
			n++;
		}
	}, e.prototype._processAnimations = function() {
		var e = this.data.animations || {};
		for (var t in e) {
			this.animations[t] = [];
			for (var n = 0; n < e[t].length; n++) {
				var r = e[t][n];
				this.animations[t].push(this.textures[r]);
			}
		}
	}, e.prototype._parseComplete = function() {
		var e = this._callback;
		this._callback = null, this._batchIndex = 0, e.call(this, this.textures);
	}, e.prototype._nextBatch = function() {
		var t = this;
		this._processFrames(this._batchIndex * e.BATCH_SIZE), this._batchIndex++, setTimeout(function() {
			t._batchIndex * e.BATCH_SIZE < t._frameKeys.length ? t._nextBatch() : (t._processAnimations(), t._parseComplete());
		}, 0);
	}, e.prototype.destroy = function(e) {
		var t;
		for (var n in e === void 0 && (e = !1), this.textures) this.textures[n].destroy();
		this._frames = null, this._frameKeys = null, this.data = null, this.textures = null, e && ((t = this._texture) == null || t.destroy(), this.baseTexture.destroy()), this._texture = null, this.baseTexture = null, this.linkedSheets = [];
	}, e.BATCH_SIZE = 1e3, e;
}(), n2 = function() {
	function e() {}
	return e.use = function(t, n) {
		var r = this, i = t.name + "_image";
		if (!t.data || t.type !== Z.TYPE.JSON || !t.data.frames || r.resources[i]) n();
		else {
			var a = t.data?.meta?.related_multi_packs;
			if (Array.isArray(a)) for (var o = function(e) {
				if (typeof e != "string") return "continue";
				var n = e.replace(".json", ""), i = gt.resolve(t.url.replace(r.baseUrl, ""), e);
				if (r.resources[n] || Object.values(r.resources).some(function(e) {
					return gt.format(gt.parse(e.url)) === i;
				})) return "continue";
				var a = {
					crossOrigin: t.crossOrigin,
					loadType: Z.LOAD_TYPE.XHR,
					xhrType: Z.XHR_RESPONSE_TYPE.JSON,
					parentResource: t,
					metadata: t.metadata
				};
				r.add(n, i, a);
			}, s = 0, c = a; s < c.length; s++) o(c[s]);
			var l = {
				crossOrigin: t.crossOrigin,
				metadata: t.metadata.imageMetadata,
				parentResource: t
			}, u = e.getResourcePath(t, r.baseUrl);
			r.add(i, u, l, function(e) {
				if (e.error) n(e.error);
				else {
					var r = new t2(e.texture, t.data, t.url);
					r.parse().then(function() {
						t.spritesheet = r, t.textures = r.textures, n();
					});
				}
			});
		}
	}, e.getResourcePath = function(e, t) {
		return e.isDataUrl ? e.data.meta.image : gt.resolve(e.url.replace(t, ""), e.data.meta.image);
	}, e.extension = K.Loader, e;
}(), 
// node_modules/@pixi/sprite-tiling/dist/esm/sprite-tiling.mjs
r2 = function(e, t) {
	return r2 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, r2(e, t);
};
function i2(e, t) {
	function n() {
		this.constructor = e;
	}
	r2(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var a2 = new V();
(function(e) {
	function t(t, n, r) {
		n === void 0 && (n = 100), r === void 0 && (r = 100);
		var i = e.call(this, t) || this;
		return i.tileTransform = new di(), i._width = n, i._height = r, i.uvMatrix = i.texture.uvMatrix || new cu(t), i.pluginName = "tilingSprite", i.uvRespectAnchor = !1, i;
	}
	return i2(t, e), Object.defineProperty(t.prototype, "clampMargin", {
		get: function() {
			return this.uvMatrix.clampMargin;
		},
		set: function(e) {
			this.uvMatrix.clampMargin = e, this.uvMatrix.update(!0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "tileScale", {
		get: function() {
			return this.tileTransform.scale;
		},
		set: function(e) {
			this.tileTransform.scale.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "tilePosition", {
		get: function() {
			return this.tileTransform.position;
		},
		set: function(e) {
			this.tileTransform.position.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._onTextureUpdate = function() {
		this.uvMatrix && (this.uvMatrix.texture = this._texture), this._cachedTint = 0xffffff;
	}, t.prototype._render = function(e) {
		var t = this._texture;
		t && t.valid && (this.tileTransform.updateLocalTransform(), this.uvMatrix.update(), e.batch.setObjectRenderer(e.plugins[this.pluginName]), e.plugins[this.pluginName].render(this));
	}, t.prototype._calculateBounds = function() {
		var e = this._width * -this._anchor._x, t = this._height * -this._anchor._y, n = this._width * (1 - this._anchor._x), r = this._height * (1 - this._anchor._y);
		this._bounds.addFrame(this.transform, e, t, n, r);
	}, t.prototype.getLocalBounds = function(t) {
		return this.children.length === 0 ? (this._bounds.minX = this._width * -this._anchor._x, this._bounds.minY = this._height * -this._anchor._y, this._bounds.maxX = this._width * (1 - this._anchor._x), this._bounds.maxY = this._height * (1 - this._anchor._y), t ||= (this._localBoundsRect ||= new H(), this._localBoundsRect), this._bounds.getRectangle(t)) : e.prototype.getLocalBounds.call(this, t);
	}, t.prototype.containsPoint = function(e) {
		this.worldTransform.applyInverse(e, a2);
		var t = this._width, n = this._height, r = -t * this.anchor._x;
		if (a2.x >= r && a2.x < r + t) {
			var i = -n * this.anchor._y;
			if (a2.y >= i && a2.y < i + n) return !0;
		}
		return !1;
	}, t.prototype.destroy = function(t) {
		e.prototype.destroy.call(this, t), this.tileTransform = null, this.uvMatrix = null;
	}, t.from = function(e, n) {
		return new t(e instanceof Y ? e : Y.from(e, n), n.width, n.height);
	}, Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this._width;
		},
		set: function(e) {
			this._width = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return this._height;
		},
		set: function(e) {
			this._height = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
})(dv);
var o2 = "#version 100\n#define SHADER_NAME Tiling-Sprite-Simple-100\n\nprecision lowp float;\n\nvarying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform vec4 uColor;\n\nvoid main(void)\n{\n    vec4 texSample = texture2D(uSampler, vTextureCoord);\n    gl_FragColor = texSample * uColor;\n}\n", s2 = "#version 100\n#define SHADER_NAME Tiling-Sprite-100\n\nprecision lowp float;\n\nattribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform mat3 uTransform;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n\n    vTextureCoord = (uTransform * vec3(aTextureCoord, 1.0)).xy;\n}\n", c2 = "#version 100\n#ifdef GL_EXT_shader_texture_lod\n    #extension GL_EXT_shader_texture_lod : enable\n#endif\n#define SHADER_NAME Tiling-Sprite-100\n\nprecision lowp float;\n\nvarying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform vec4 uColor;\nuniform mat3 uMapCoord;\nuniform vec4 uClampFrame;\nuniform vec2 uClampOffset;\n\nvoid main(void)\n{\n    vec2 coord = vTextureCoord + ceil(uClampOffset - vTextureCoord);\n    coord = (uMapCoord * vec3(coord, 1.0)).xy;\n    vec2 unclamped = coord;\n    coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);\n\n    #ifdef GL_EXT_shader_texture_lod\n        vec4 texSample = unclamped == coord\n            ? texture2D(uSampler, coord) \n            : texture2DLodEXT(uSampler, coord, 0);\n    #else\n        vec4 texSample = texture2D(uSampler, coord);\n    #endif\n\n    gl_FragColor = texSample * uColor;\n}\n", l2 = "#version 300 es\n#define SHADER_NAME Tiling-Sprite-300\n\nprecision lowp float;\n\nin vec2 aVertexPosition;\nin vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform mat3 uTransform;\n\nout vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n\n    vTextureCoord = (uTransform * vec3(aTextureCoord, 1.0)).xy;\n}\n", u2 = "#version 300 es\n#define SHADER_NAME Tiling-Sprite-100\n\nprecision lowp float;\n\nin vec2 vTextureCoord;\n\nout vec4 fragmentColor;\n\nuniform sampler2D uSampler;\nuniform vec4 uColor;\nuniform mat3 uMapCoord;\nuniform vec4 uClampFrame;\nuniform vec2 uClampOffset;\n\nvoid main(void)\n{\n    vec2 coord = vTextureCoord + ceil(uClampOffset - vTextureCoord);\n    coord = (uMapCoord * vec3(coord, 1.0)).xy;\n    vec2 unclamped = coord;\n    coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);\n\n    vec4 texSample = texture(uSampler, coord, unclamped == coord ? 0.0f : -32.0f);// lod-bias very negative to force lod 0\n\n    fragmentColor = texSample * uColor;\n}\n", d2 = new U(), f2 = function(e) {
	function t(t) {
		var n = e.call(this, t) || this;
		return t.runners.contextChange.add(n), n.quad = new ss(), n.state = tu.for2d(), n;
	}
	return i2(t, e), t.prototype.contextChange = function() {
		var e = this.renderer, t = { globals: e.globalUniforms };
		this.simpleShader = fl.from(s2, o2, t), this.shader = e.context.webGLVersion > 1 ? fl.from(l2, u2, t) : fl.from(s2, c2, t);
	}, t.prototype.render = function(e) {
		var t = this.renderer, n = this.quad, r = n.vertices;
		r[0] = r[6] = e._width * -e.anchor.x, r[1] = r[3] = e._height * -e.anchor.y, r[2] = r[4] = e._width * (1 - e.anchor.x), r[5] = r[7] = e._height * (1 - e.anchor.y);
		var i = e.uvRespectAnchor ? e.anchor.x : 0, a = e.uvRespectAnchor ? e.anchor.y : 0;
		r = n.uvs, r[0] = r[6] = -i, r[1] = r[3] = -a, r[2] = r[4] = 1 - i, r[5] = r[7] = 1 - a, n.invalidate();
		var o = e._texture, s = o.baseTexture, c = s.alphaMode > 0, l = e.tileTransform.localTransform, u = e.uvMatrix, d = s.isPowerOfTwo && o.frame.width === s.width && o.frame.height === s.height;
		d && (s._glTextures[t.CONTEXT_UID] ? d = s.wrapMode !== oe.CLAMP : s.wrapMode === oe.CLAMP && (s.wrapMode = oe.REPEAT));
		var f = d ? this.simpleShader : this.shader, p = o.width, m = o.height, h = e._width, g = e._height;
		d2.set(l.a * p / h, l.b * p / g, l.c * m / h, l.d * m / g, l.tx / h, l.ty / g), d2.invert(), d ? d2.prepend(u.mapCoord) : (f.uniforms.uMapCoord = u.mapCoord.toArray(!0), f.uniforms.uClampFrame = u.uClampFrame, f.uniforms.uClampOffset = u.uClampOffset), f.uniforms.uTransform = d2.toArray(!0), f.uniforms.uColor = dn(e.tint, e.worldAlpha, f.uniforms.uColor, c), f.uniforms.translationMatrix = e.transform.worldTransform.toArray(!0), f.uniforms.uSampler = o, t.shader.bind(f), t.geometry.bind(n), this.state.blendMode = ln(e.blendMode, c), t.state.set(this.state), t.geometry.draw(this.renderer.gl.TRIANGLES, 6, 0);
	}, t.extension = {
		name: "tilingSprite",
		type: K.RendererPlugin
	}, t;
}(ms), 
// node_modules/@pixi/mesh/dist/esm/mesh.mjs
p2 = function(e, t) {
	return p2 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, p2(e, t);
};
function m2(e, t) {
	function n() {
		this.constructor = e;
	}
	p2(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var h2 = function() {
	function e(e, t) {
		this.uvBuffer = e, this.uvMatrix = t, this.data = null, this._bufferUpdateId = -1, this._textureUpdateId = -1, this._updateID = 0;
	}
	return e.prototype.update = function(e) {
		if (e || this._bufferUpdateId !== this.uvBuffer._updateID || this._textureUpdateId !== this.uvMatrix._updateID) {
			this._bufferUpdateId = this.uvBuffer._updateID, this._textureUpdateId = this.uvMatrix._updateID;
			var t = this.uvBuffer.data;
			this.data && this.data.length === t.length || (this.data = new Float32Array(t.length)), this.uvMatrix.multiplyUvs(t, this.data), this._updateID++;
		}
	}, e;
}(), g2 = new V(), _2 = new ti(), e4 = function(e) {
	function t(t, n, r, i) {
		i === void 0 && (i = ne.TRIANGLES);
		var a = e.call(this) || this;
		return a.geometry = t, a.shader = n, a.state = r || tu.for2d(), a.drawMode = i, a.start = 0, a.size = 0, a.uvs = null, a.indices = null, a.vertexData = /* @__PURE__ */ new Float32Array(1), a.vertexDirty = -1, a._transformID = -1, a._roundPixels = B.ROUND_PIXELS, a.batchUvs = null, a;
	}
	return m2(t, e), Object.defineProperty(t.prototype, "geometry", {
		get: function() {
			return this._geometry;
		},
		set: function(e) {
			this._geometry !== e && (this._geometry && (this._geometry.refCount--, this._geometry.refCount === 0 && this._geometry.dispose()), this._geometry = e, this._geometry && this._geometry.refCount++, this.vertexDirty = -1);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "uvBuffer", {
		get: function() {
			return this.geometry.buffers[1];
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "verticesBuffer", {
		get: function() {
			return this.geometry.buffers[0];
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "material", {
		get: function() {
			return this.shader;
		},
		set: function(e) {
			this.shader = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "blendMode", {
		get: function() {
			return this.state.blendMode;
		},
		set: function(e) {
			this.state.blendMode = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "roundPixels", {
		get: function() {
			return this._roundPixels;
		},
		set: function(e) {
			this._roundPixels !== e && (this._transformID = -1), this._roundPixels = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "tint", {
		get: function() {
			return "tint" in this.shader ? this.shader.tint : null;
		},
		set: function(e) {
			this.shader.tint = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "texture", {
		get: function() {
			return "texture" in this.shader ? this.shader.texture : null;
		},
		set: function(e) {
			this.shader.texture = e;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._render = function(e) {
		var n = this.geometry.buffers[0].data;
		this.shader.batchable && this.drawMode === ne.TRIANGLES && n.length < t.BATCHABLE_SIZE * 2 ? this._renderToBatch(e) : this._renderDefault(e);
	}, t.prototype._renderDefault = function(e) {
		var t = this.shader;
		t.alpha = this.worldAlpha, t.update && t.update(), e.batch.flush(), t.uniforms.translationMatrix = this.transform.worldTransform.toArray(!0), e.shader.bind(t), e.state.set(this.state), e.geometry.bind(this.geometry, t), e.geometry.draw(this.drawMode, this.size, this.start, this.geometry.instanceCount);
	}, t.prototype._renderToBatch = function(e) {
		var t = this.geometry, n = this.shader;
		n.uvMatrix && (n.uvMatrix.update(), this.calculateUvs()), this.calculateVertices(), this.indices = t.indexBuffer.data, this._tintRGB = n._tintRGB, this._texture = n.texture;
		var r = this.material.pluginName;
		e.batch.setObjectRenderer(e.plugins[r]), e.plugins[r].render(this);
	}, t.prototype.calculateVertices = function() {
		var e = this.geometry.buffers[0], t = e.data, n = e._updateID;
		if (n !== this.vertexDirty || this._transformID !== this.transform._worldID) {
			this._transformID = this.transform._worldID, this.vertexData.length !== t.length && (this.vertexData = new Float32Array(t.length));
			for (var r = this.transform.worldTransform, i = r.a, a = r.b, o = r.c, s = r.d, c = r.tx, l = r.ty, u = this.vertexData, d = 0; d < u.length / 2; d++) {
				var f = t[d * 2], p = t[d * 2 + 1];
				u[d * 2] = i * f + o * p + c, u[d * 2 + 1] = a * f + s * p + l;
			}
			if (this._roundPixels) for (var m = B.RESOLUTION, d = 0; d < u.length; ++d) u[d] = Math.round((u[d] * m | 0) / m);
			this.vertexDirty = n;
		}
	}, t.prototype.calculateUvs = function() {
		var e = this.geometry.buffers[1], t = this.shader;
		t.uvMatrix.isSimple ? this.uvs = e.data : (this.batchUvs ||= new h2(e, t.uvMatrix), this.batchUvs.update(), this.uvs = this.batchUvs.data);
	}, t.prototype._calculateBounds = function() {
		this.calculateVertices(), this._bounds.addVertexData(this.vertexData, 0, this.vertexData.length);
	}, t.prototype.containsPoint = function(e) {
		if (!this.getBounds().contains(e.x, e.y)) return !1;
		this.worldTransform.applyInverse(e, g2);
		for (var t = this.geometry.getBuffer("aVertexPosition").data, n = _2.points, r = this.geometry.getIndex().data, i = r.length, a = this.drawMode === 4 ? 3 : 1, o = 0; o + 2 < i; o += a) {
			var s = r[o] * 2, c = r[o + 1] * 2, l = r[o + 2] * 2;
			if (n[0] = t[s], n[1] = t[s + 1], n[2] = t[c], n[3] = t[c + 1], n[4] = t[l], n[5] = t[l + 1], _2.contains(g2.x, g2.y)) return !0;
		}
		return !1;
	}, t.prototype.destroy = function(t) {
		e.prototype.destroy.call(this, t), this._cachedTexture &&= (this._cachedTexture.destroy(), null), this.geometry = null, this.shader = null, this.state = null, this.uvs = null, this.indices = null, this.vertexData = null;
	}, t.BATCHABLE_SIZE = 100, t;
}(_i), t4 = "varying vec2 vTextureCoord;\nuniform vec4 uColor;\n\nuniform sampler2D uSampler;\n\nvoid main(void)\n{\n    gl_FragColor = texture2D(uSampler, vTextureCoord) * uColor;\n}\n", n4 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform mat3 uTextureMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n\n    vTextureCoord = (uTextureMatrix * vec3(aTextureCoord, 1.0)).xy;\n}\n", r4 = function(e) {
	function t(t, n) {
		var r = this, i = {
			uSampler: t,
			alpha: 1,
			uTextureMatrix: U.IDENTITY,
			uColor: new Float32Array([
				1,
				1,
				1,
				1
			])
		};
		return (n = Object.assign({
			tint: 0xffffff,
			alpha: 1,
			pluginName: "batch"
		}, n)).uniforms && Object.assign(i, n.uniforms), r = e.call(this, n.program || dl.from(n4, t4), i) || this, r._colorDirty = !1, r.uvMatrix = new cu(t), r.batchable = n.program === void 0, r.pluginName = n.pluginName, r.tint = n.tint, r.alpha = n.alpha, r;
	}
	return m2(t, e), Object.defineProperty(t.prototype, "texture", {
		get: function() {
			return this.uniforms.uSampler;
		},
		set: function(e) {
			this.uniforms.uSampler !== e && (!this.uniforms.uSampler.baseTexture.alphaMode != !e.baseTexture.alphaMode && (this._colorDirty = !0), this.uniforms.uSampler = e, this.uvMatrix.texture = e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "alpha", {
		get: function() {
			return this._alpha;
		},
		set: function(e) {
			e !== this._alpha && (this._alpha = e, this._colorDirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "tint", {
		get: function() {
			return this._tint;
		},
		set: function(e) {
			e !== this._tint && (this._tint = e, this._tintRGB = (e >> 16) + (e & 65280) + ((e & 255) << 16), this._colorDirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.update = function() {
		if (this._colorDirty) {
			this._colorDirty = !1;
			var e = this.texture.baseTexture;
			dn(this._tint, this._alpha, this.uniforms.uColor, e.alphaMode);
		}
		this.uvMatrix.update() && (this.uniforms.uTextureMatrix = this.uvMatrix.mapCoord);
	}, t;
}(fl), i4 = function(e) {
	function t(t, n, r) {
		var i = e.call(this) || this, a = new X(t), o = new X(n, !0), s = new X(r, !0, !0);
		return i.addAttribute("aVertexPosition", a, 2, !1, F.FLOAT).addAttribute("aTextureCoord", o, 2, !1, F.FLOAT).addIndex(s), i._updateId = -1, i;
	}
	return m2(t, e), Object.defineProperty(t.prototype, "vertexDirtyId", {
		get: function() {
			return this.buffers[0]._updateID;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(as), 
// node_modules/@pixi/text-bitmap/dist/esm/text-bitmap.mjs
a4 = function(e, t) {
	return a4 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, a4(e, t);
}, o4 = function() {
	this.info = [], this.common = [], this.page = [], this.char = [], this.kerning = [], this.distanceField = [];
}, s4 = function() {
	function e() {}
	return e.test = function(e) {
		return typeof e == "string" && e.indexOf("info face=") === 0;
	}, e.parse = function(e) {
		var t = e.match(/^[a-z]+\s+.+$/gm), n = {
			info: [],
			common: [],
			page: [],
			char: [],
			chars: [],
			kerning: [],
			kernings: [],
			distanceField: []
		};
		for (var r in t) {
			var i = t[r].match(/^[a-z]+/gm)[0], a = t[r].match(/[a-zA-Z]+=([^\s"']+|"([^"]*)")/gm), o = {};
			for (var s in a) {
				var c = a[s].split("="), l = c[0], u = c[1].replace(/"/gm, ""), d = parseFloat(u);
				o[l] = isNaN(d) ? u : d;
			}
			n[i].push(o);
		}
		var f = new o4();
		return n.info.forEach(function(e) {
			return f.info.push({
				face: e.face,
				size: parseInt(e.size, 10)
			});
		}), n.common.forEach(function(e) {
			return f.common.push({ lineHeight: parseInt(e.lineHeight, 10) });
		}), n.page.forEach(function(e) {
			return f.page.push({
				id: parseInt(e.id, 10),
				file: e.file
			});
		}), n.char.forEach(function(e) {
			return f.char.push({
				id: parseInt(e.id, 10),
				page: parseInt(e.page, 10),
				x: parseInt(e.x, 10),
				y: parseInt(e.y, 10),
				width: parseInt(e.width, 10),
				height: parseInt(e.height, 10),
				xoffset: parseInt(e.xoffset, 10),
				yoffset: parseInt(e.yoffset, 10),
				xadvance: parseInt(e.xadvance, 10)
			});
		}), n.kerning.forEach(function(e) {
			return f.kerning.push({
				first: parseInt(e.first, 10),
				second: parseInt(e.second, 10),
				amount: parseInt(e.amount, 10)
			});
		}), n.distanceField.forEach(function(e) {
			return f.distanceField.push({
				distanceRange: parseInt(e.distanceRange, 10),
				fieldType: e.fieldType
			});
		}), f;
	}, e;
}(), c4 = function() {
	function e() {}
	return e.test = function(e) {
		return e instanceof XMLDocument && e.getElementsByTagName("page").length && e.getElementsByTagName("info")[0].getAttribute("face") !== null;
	}, e.parse = function(e) {
		for (var t = new o4(), n = e.getElementsByTagName("info"), r = e.getElementsByTagName("common"), i = e.getElementsByTagName("page"), a = e.getElementsByTagName("char"), o = e.getElementsByTagName("kerning"), s = e.getElementsByTagName("distanceField"), c = 0; c < n.length; c++) t.info.push({
			face: n[c].getAttribute("face"),
			size: parseInt(n[c].getAttribute("size"), 10)
		});
		for (var c = 0; c < r.length; c++) t.common.push({ lineHeight: parseInt(r[c].getAttribute("lineHeight"), 10) });
		for (var c = 0; c < i.length; c++) t.page.push({
			id: parseInt(i[c].getAttribute("id"), 10) || 0,
			file: i[c].getAttribute("file")
		});
		for (var c = 0; c < a.length; c++) {
			var l = a[c];
			t.char.push({
				id: parseInt(l.getAttribute("id"), 10),
				page: parseInt(l.getAttribute("page"), 10) || 0,
				x: parseInt(l.getAttribute("x"), 10),
				y: parseInt(l.getAttribute("y"), 10),
				width: parseInt(l.getAttribute("width"), 10),
				height: parseInt(l.getAttribute("height"), 10),
				xoffset: parseInt(l.getAttribute("xoffset"), 10),
				yoffset: parseInt(l.getAttribute("yoffset"), 10),
				xadvance: parseInt(l.getAttribute("xadvance"), 10)
			});
		}
		for (var c = 0; c < o.length; c++) t.kerning.push({
			first: parseInt(o[c].getAttribute("first"), 10),
			second: parseInt(o[c].getAttribute("second"), 10),
			amount: parseInt(o[c].getAttribute("amount"), 10)
		});
		for (var c = 0; c < s.length; c++) t.distanceField.push({
			fieldType: s[c].getAttribute("fieldType"),
			distanceRange: parseInt(s[c].getAttribute("distanceRange"), 10)
		});
		return t;
	}, e;
}(), l4 = [
	s4,
	c4,
	function() {
		function e() {}
		return e.test = function(e) {
			if (typeof e == "string" && e.indexOf("<font>") > -1) {
				var t = new globalThis.DOMParser().parseFromString(e, "text/xml");
				return c4.test(t);
			}
			return !1;
		}, e.parse = function(e) {
			var t = new globalThis.DOMParser().parseFromString(e, "text/xml");
			return c4.parse(t);
		}, e;
	}()
];
function u4(e) {
	for (var t = 0; t < l4.length; t++) if (l4[t].test(e)) return l4[t];
	return null;
}
function d4(e, t, n, r, i, a, o) {
	var s = n.text, c = n.fontProperties;
	t.translate(r, i), t.scale(a, a);
	var l = o.strokeThickness / 2, u = -(o.strokeThickness / 2);
	if (t.font = o.toFontString(), t.lineWidth = o.strokeThickness, t.textBaseline = o.textBaseline, t.lineJoin = o.lineJoin, t.miterLimit = o.miterLimit, t.fillStyle = function(e, t, n, r, i, a) {
		var o = n.fill;
		if (!Array.isArray(o)) return o;
		if (o.length === 1) return o[0];
		var s, c = n.dropShadow ? n.dropShadowDistance : 0, l = n.padding || 0, u = e.width / r - c - l * 2, d = e.height / r - c - l * 2, f = o.slice(), p = n.fillGradientStops.slice();
		if (!p.length) for (var m = f.length + 1, h = 1; h < m; ++h) p.push(h / m);
		if (f.unshift(o[0]), p.unshift(0), f.push(o[o.length - 1]), p.push(1), n.fillGradientType === pv.LINEAR_VERTICAL) {
			s = t.createLinearGradient(u / 2, l, u / 2, d + l);
			for (var g = 0, _ = (a.fontProperties.fontSize + n.strokeThickness) / d, h = 0; h < i.length; h++) for (var v = a.lineHeight * h, y = 0; y < f.length; y++) {
				var b = 0;
				b = typeof p[y] == "number" ? p[y] : y / f.length;
				var x = v / d + b * _, S = Math.max(g, x);
				S = Math.min(S, 1), s.addColorStop(S, f[y]), g = S;
			}
		} else {
			s = t.createLinearGradient(l, d / 2, u + l, d / 2);
			for (var C = f.length + 1, w = 1, h = 0; h < f.length; h++) {
				var T = void 0;
				T = typeof p[h] == "number" ? p[h] : w / C, s.addColorStop(T, f[h]), w++;
			}
		}
		return s;
	}(e, t, o, a, [s], n), t.strokeStyle = o.stroke, o.dropShadow) {
		var d = o.dropShadowColor, f = an(typeof d == "number" ? d : sn(d)), p = o.dropShadowBlur * a, m = o.dropShadowDistance * a;
		t.shadowColor = "rgba(" + f[0] * 255 + "," + f[1] * 255 + "," + f[2] * 255 + "," + o.dropShadowAlpha + ")", t.shadowBlur = p, t.shadowOffsetX = Math.cos(o.dropShadowAngle) * m, t.shadowOffsetY = Math.sin(o.dropShadowAngle) * m;
	} else t.shadowColor = "black", t.shadowBlur = 0, t.shadowOffsetX = 0, t.shadowOffsetY = 0;
	o.stroke && o.strokeThickness && t.strokeText(s, l, u + n.lineHeight - c.descent), o.fill && t.fillText(s, l, u + n.lineHeight - c.descent), t.setTransform(1, 0, 0, 1, 0, 0), t.fillStyle = "rgba(0, 0, 0, 0)";
}
function f4(e) {
	return Array.from ? Array.from(e) : e.split("");
}
function p4(e) {
	return e.codePointAt ? e.codePointAt(0) : e.charCodeAt(0);
}
var m4 = function() {
	function e(e, t, n) {
		var r = e.info[0], i = e.common[0], a = e.page[0], o = e.distanceField[0], s = dr(a.file), c = {};
		this._ownsTextures = n, this.font = r.face, this.size = r.size, this.lineHeight = i.lineHeight / s, this.chars = {}, this.pageTextures = c;
		for (var l = 0; l < e.page.length; l++) {
			var u = e.page[l], d = u.id, f = u.file;
			c[d] = t instanceof Array ? t[l] : t[f], o?.fieldType && o.fieldType !== "none" && (c[d].baseTexture.alphaMode = ce.NO_PREMULTIPLIED_ALPHA, c[d].baseTexture.mipmap = se.OFF);
		}
		for (var l = 0; l < e.char.length; l++) {
			var p = e.char[l], d = p.id, m = p.page, h = e.char[l], g = h.x, _ = h.y, v = h.width, y = h.height, b = h.xoffset, x = h.yoffset, S = h.xadvance;
			g /= s, _ /= s, v /= s, y /= s, b /= s, x /= s, S /= s;
			var C = new H(g + c[m].frame.x / s, _ + c[m].frame.y / s, v, y);
			this.chars[d] = {
				xOffset: b,
				yOffset: x,
				xAdvance: S,
				kerning: {},
				texture: new Y(c[m].baseTexture, C),
				page: m
			};
		}
		for (var l = 0; l < e.kerning.length; l++) {
			var w = e.kerning[l], T = w.first, E = w.second, D = w.amount;
			T /= s, E /= s, D /= s, this.chars[E] && (this.chars[E].kerning[T] = D);
		}
		this.distanceFieldRange = o?.distanceRange, this.distanceFieldType = (o?.fieldType)?.toLowerCase() ?? "none";
	}
	return e.prototype.destroy = function() {
		for (var e in this.chars) this.chars[e].texture.destroy(), this.chars[e].texture = null;
		for (var e in this.pageTextures) this._ownsTextures && this.pageTextures[e].destroy(!0), this.pageTextures[e] = null;
		this.chars = null, this.pageTextures = null;
	}, e.install = function(t, n, r) {
		var i;
		if (t instanceof o4) i = t;
		else {
			var a = u4(t);
			if (!a) throw Error("Unrecognized data format for font.");
			i = a.parse(t);
		}
		n instanceof Y && (n = [n]);
		var o = new e(i, n, r);
		return e.available[o.font] = o, o;
	}, e.uninstall = function(t) {
		var n = e.available[t];
		if (!n) throw Error("No font found named '" + t + "'");
		n.destroy(), delete e.available[t];
	}, e.from = function(t, n, r) {
		if (!t) throw Error("[BitmapFont] Property `name` is required.");
		var i = Object.assign({}, e.defaultOptions, r), a = i.chars, o = i.padding, s = i.resolution, c = i.textureWidth, l = i.textureHeight, u = function(e) {
			typeof e == "string" && (e = [e]);
			for (var t = [], n = 0, r = e.length; n < r; n++) {
				var i = e[n];
				if (Array.isArray(i)) {
					if (i.length !== 2) throw Error("[BitmapFont]: Invalid character range length, expecting 2 got " + i.length + ".");
					var a = i[0].charCodeAt(0), o = i[1].charCodeAt(0);
					if (o < a) throw Error("[BitmapFont]: Invalid character range.");
					for (var s = a, c = o; s <= c; s++) t.push(String.fromCharCode(s));
				} else t.push.apply(t, f4(i));
			}
			if (t.length === 0) throw Error("[BitmapFont]: Empty set when resolving characters.");
			return t;
		}(a), d = n instanceof gv ? n : new gv(n), f = new o4();
		f.info[0] = {
			face: d.fontFamily,
			size: d.fontSize
		}, f.common[0] = { lineHeight: d.fontSize };
		for (var p = 0, m = 0, h, g, _, v = 0, y = [], b = 0; b < u.length; b++) {
			h || (h = B.ADAPTER.createCanvas(), h.width = c, h.height = l, g = h.getContext("2d"), _ = new J(h, { resolution: s }), y.push(new Y(_)), f.page.push({
				id: y.length - 1,
				file: ""
			}));
			var x = u[b], S = ry.measureText(x, d, !1, h), C = S.width, w = Math.ceil(S.height), T = Math.ceil((d.fontStyle === "italic" ? 2 : 1) * C);
			if (m >= l - w * s) {
				if (m === 0) throw Error("[BitmapFont] textureHeight " + l + "px is too small (fontFamily: '" + d.fontFamily + "', fontSize: " + d.fontSize + "px, char: '" + x + "')");
				--b, _ = g = h = null, v = p = m = 0;
			} else if (v = Math.max(w + S.fontProperties.descent, v), T * s + p >= c) {
				if (p === 0) throw Error("[BitmapFont] textureWidth " + c + "px is too small (fontFamily: '" + d.fontFamily + "', fontSize: " + d.fontSize + "px, char: '" + x + "')");
				--b, m += v * s, m = Math.ceil(m), v = p = 0;
			} else {
				d4(h, g, S, p, m, s, d);
				var E = p4(S.text);
				f.char.push({
					id: E,
					page: y.length - 1,
					x: p / s,
					y: m / s,
					width: T,
					height: w,
					xoffset: 0,
					yoffset: 0,
					xadvance: Math.ceil(C - (d.dropShadow ? d.dropShadowDistance : 0) - (d.stroke ? d.strokeThickness : 0))
				}), p += (T + 2 * o) * s, p = Math.ceil(p);
			}
		}
		if (!r?.skipKerning) for (var b = 0, D = u.length; b < D; b++) for (var O = u[b], k = 0; k < D; k++) {
			var ee = u[k], A = g.measureText(O).width, j = g.measureText(ee).width, M = g.measureText(O + ee).width - (A + j);
			M && f.kerning.push({
				first: p4(O),
				second: p4(ee),
				amount: M
			});
		}
		var te = new e(f, y, !0);
		return e.available[t] !== void 0 && e.uninstall(t), e.available[t] = te, te;
	}, e.ALPHA = [
		["a", "z"],
		["A", "Z"],
		" "
	], e.NUMERIC = [["0", "9"]], e.ALPHANUMERIC = [
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		" "
	], e.ASCII = [[" ", "~"]], e.defaultOptions = {
		resolution: 1,
		textureWidth: 512,
		textureHeight: 512,
		padding: 4,
		chars: e.ALPHANUMERIC
	}, e.available = {}, e;
}(), h4 = "// Pixi texture info\r\nvarying vec2 vTextureCoord;\r\nuniform sampler2D uSampler;\r\n\r\n// Tint\r\nuniform vec4 uColor;\r\n\r\n// on 2D applications fwidth is screenScale / glyphAtlasScale * distanceFieldRange\r\nuniform float uFWidth;\r\n\r\nvoid main(void) {\r\n\r\n  // To stack MSDF and SDF we need a non-pre-multiplied-alpha texture.\r\n  vec4 texColor = texture2D(uSampler, vTextureCoord);\r\n\r\n  // MSDF\r\n  float median = texColor.r + texColor.g + texColor.b -\r\n                  min(texColor.r, min(texColor.g, texColor.b)) -\r\n                  max(texColor.r, max(texColor.g, texColor.b));\r\n  // SDF\r\n  median = min(median, texColor.a);\r\n\r\n  float screenPxDistance = uFWidth * (median - 0.5);\r\n  float alpha = clamp(screenPxDistance + 0.5, 0.0, 1.0);\r\n  if (median < 0.01) {\r\n    alpha = 0.0;\r\n  } else if (median > 0.99) {\r\n    alpha = 1.0;\r\n  }\r\n\r\n  // NPM Textures, NPM outputs\r\n  gl_FragColor = vec4(uColor.rgb, uColor.a * alpha);\r\n\r\n}\r\n", g4 = "// Mesh material default fragment\r\nattribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\nuniform mat3 translationMatrix;\r\nuniform mat3 uTextureMatrix;\r\n\r\nvarying vec2 vTextureCoord;\r\n\r\nvoid main(void)\r\n{\r\n    gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n\r\n    vTextureCoord = (uTextureMatrix * vec3(aTextureCoord, 1.0)).xy;\r\n}\r\n", _4 = [], e3 = [], t3 = [];
(function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		a4(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(n, r) {
		r === void 0 && (r = {});
		var i = e.call(this) || this;
		i._tint = 0xffffff;
		var a = Object.assign({}, t.styleDefaults, r), o = a.align, s = a.tint, c = a.maxWidth, l = a.letterSpacing, u = a.fontName, d = a.fontSize;
		if (!m4.available[u]) throw Error("Missing BitmapFont \"" + u + "\"");
		return i._activePagesMeshData = [], i._textWidth = 0, i._textHeight = 0, i._align = o, i._tint = s, i._font = void 0, i._fontName = u, i._fontSize = d, i.text = n, i._maxWidth = c, i._maxLineHeight = 0, i._letterSpacing = l, i._anchor = new ri(function() {
			i.dirty = !0;
		}, i, 0, 0), i._roundPixels = B.ROUND_PIXELS, i.dirty = !0, i._resolution = B.RESOLUTION, i._autoResolution = !0, i._textureCache = {}, i;
	}
	return t.prototype.updateText = function() {
		for (var e = m4.available[this._fontName], t = this.fontSize, n = t / e.size, r = new V(), i = [], a = [], o = [], s = f4(this._text.replace(/(?:\r\n|\r)/g, "\n") || " "), c = this._maxWidth * e.size / t, l = e.distanceFieldType === "none" ? _4 : e3, u = null, d = 0, f = 0, p = 0, m = -1, h = 0, g = 0, _ = 0, v = 0, y = 0; y < s.length; y++) {
			var b = s[y], x = p4(b);
			if (/(?:\s)/.test(b) && (m = y, h = d, v++), b === "\r" || b === "\n") a.push(d), o.push(-1), f = Math.max(f, d), ++p, ++g, r.x = 0, r.y += e.lineHeight, u = null, v = 0;
			else {
				var S = e.chars[x];
				if (S) {
					u && S.kerning[u] && (r.x += S.kerning[u]);
					var C = t3.pop() || {
						texture: Y.EMPTY,
						line: 0,
						charCode: 0,
						prevSpaces: 0,
						position: new V()
					};
					C.texture = S.texture, C.line = p, C.charCode = x, C.position.x = r.x + S.xOffset + this._letterSpacing / 2, C.position.y = r.y + S.yOffset, C.prevSpaces = v, i.push(C), d = C.position.x + Math.max(S.xAdvance - S.xOffset, S.texture.orig.width), r.x += S.xAdvance + this._letterSpacing, _ = Math.max(_, S.yOffset + S.texture.height), u = x, m !== -1 && c > 0 && r.x > c && (++g, gn(i, 1 + m - g, 1 + y - m), y = m, m = -1, a.push(h), o.push(i.length > 0 ? i[i.length - 1].prevSpaces : 0), f = Math.max(f, h), p++, r.x = 0, r.y += e.lineHeight, u = null, v = 0);
				}
			}
		}
		var w = s[s.length - 1];
		w !== "\r" && w !== "\n" && (/(?:\s)/.test(w) && (d = h), a.push(d), f = Math.max(f, d), o.push(-1));
		for (var T = [], y = 0; y <= p; y++) {
			var E = 0;
			this._align === "right" ? E = f - a[y] : this._align === "center" ? E = (f - a[y]) / 2 : this._align === "justify" && (E = o[y] < 0 ? 0 : (f - a[y]) / o[y]), T.push(E);
		}
		var D = i.length, O = {}, k = [], ee = this._activePagesMeshData;
		l.push.apply(l, ee);
		for (var y = 0; y < D; y++) {
			var A = i[y].texture, j = A.baseTexture.uid;
			if (!O[j]) {
				var M = l.pop();
				if (!M) {
					var te = new i4(), ne = void 0, P = void 0;
					e.distanceFieldType === "none" ? (ne = new r4(Y.EMPTY), P = N.NORMAL) : (ne = new r4(Y.EMPTY, {
						program: dl.from(g4, h4),
						uniforms: { uFWidth: 0 }
					}), P = N.NORMAL_NPM);
					var re = new e4(te, ne);
					re.blendMode = P, M = {
						index: 0,
						indexCount: 0,
						vertexCount: 0,
						uvsCount: 0,
						total: 0,
						mesh: re,
						vertices: null,
						uvs: null,
						indices: null
					};
				}
				M.index = 0, M.indexCount = 0, M.vertexCount = 0, M.uvsCount = 0, M.total = 0;
				var F = this._textureCache;
				F[j] = F[j] || new Y(A.baseTexture), M.mesh.texture = F[j], M.mesh.tint = this._tint, k.push(M), O[j] = M;
			}
			O[j].total++;
		}
		for (var y = 0; y < ee.length; y++) k.indexOf(ee[y]) === -1 && this.removeChild(ee[y].mesh);
		for (var y = 0; y < k.length; y++) k[y].mesh.parent !== this && this.addChild(k[y].mesh);
		for (var y in this._activePagesMeshData = k, O) {
			var M = O[y], ie = M.total;
			if (!(M.indices?.length > 6 * ie) || M.vertices.length < e4.BATCHABLE_SIZE * 2) M.vertices = new Float32Array(8 * ie), M.uvs = new Float32Array(8 * ie), M.indices = new Uint16Array(6 * ie);
			else for (var ae = M.total, oe = M.vertices, se = ae * 4 * 2; se < oe.length; se++) oe[se] = 0;
			M.mesh.size = 6 * ie;
		}
		for (var y = 0; y < D; y++) {
			var b = i[y], ce = b.position.x + T[b.line] * (this._align === "justify" ? b.prevSpaces : 1);
			this._roundPixels && (ce = Math.round(ce));
			var le = ce * n, ue = b.position.y * n, A = b.texture, I = O[A.baseTexture.uid], L = A.frame, de = A._uvs, R = I.index++;
			I.indices[R * 6 + 0] = 0 + R * 4, I.indices[R * 6 + 1] = 1 + R * 4, I.indices[R * 6 + 2] = 2 + R * 4, I.indices[R * 6 + 3] = 0 + R * 4, I.indices[R * 6 + 4] = 2 + R * 4, I.indices[R * 6 + 5] = 3 + R * 4, I.vertices[R * 8 + 0] = le, I.vertices[R * 8 + 1] = ue, I.vertices[R * 8 + 2] = le + L.width * n, I.vertices[R * 8 + 3] = ue, I.vertices[R * 8 + 4] = le + L.width * n, I.vertices[R * 8 + 5] = ue + L.height * n, I.vertices[R * 8 + 6] = le, I.vertices[R * 8 + 7] = ue + L.height * n, I.uvs[R * 8 + 0] = de.x0, I.uvs[R * 8 + 1] = de.y0, I.uvs[R * 8 + 2] = de.x1, I.uvs[R * 8 + 3] = de.y1, I.uvs[R * 8 + 4] = de.x2, I.uvs[R * 8 + 5] = de.y2, I.uvs[R * 8 + 6] = de.x3, I.uvs[R * 8 + 7] = de.y3;
		}
		for (var y in this._textWidth = f * n, this._textHeight = (r.y + e.lineHeight) * n, O) {
			var M = O[y];
			if (this.anchor.x !== 0 || this.anchor.y !== 0) for (var z = 0, fe = this._textWidth * this.anchor.x, pe = this._textHeight * this.anchor.y, me = 0; me < M.total; me++) M.vertices[z++] -= fe, M.vertices[z++] -= pe, M.vertices[z++] -= fe, M.vertices[z++] -= pe, M.vertices[z++] -= fe, M.vertices[z++] -= pe, M.vertices[z++] -= fe, M.vertices[z++] -= pe;
			this._maxLineHeight = _ * n;
			var he = M.mesh.geometry.getBuffer("aVertexPosition"), ge = M.mesh.geometry.getBuffer("aTextureCoord"), _e = M.mesh.geometry.getIndex();
			he.data = M.vertices, ge.data = M.uvs, _e.data = M.indices, he.update(), ge.update(), _e.update();
		}
		for (var y = 0; y < i.length; y++) t3.push(i[y]);
		this._font = e, this.dirty = !1;
	}, t.prototype.updateTransform = function() {
		this.validate(), this.containerUpdateTransform();
	}, t.prototype._render = function(t) {
		this._autoResolution && this._resolution !== t.resolution && (this._resolution = t.resolution, this.dirty = !0);
		var n = m4.available[this._fontName], r = n.distanceFieldRange, i = n.distanceFieldType, a = n.size;
		if (i !== "none") for (var o = this.worldTransform, s = o.a, c = o.b, l = o.c, u = o.d, d = Math.sqrt(s * s + c * c), f = Math.sqrt(l * l + u * u), p = (Math.abs(d) + Math.abs(f)) / 2, m = this.fontSize / a, h = 0, g = this._activePagesMeshData; h < g.length; h++) {
			var _ = g[h];
			_.mesh.shader.uniforms.uFWidth = p * r * m * this._resolution;
		}
		e.prototype._render.call(this, t);
	}, t.prototype.getLocalBounds = function() {
		return this.validate(), e.prototype.getLocalBounds.call(this);
	}, t.prototype.validate = function() {
		var e = m4.available[this._fontName];
		if (!e) throw Error("Missing BitmapFont \"" + this._fontName + "\"");
		this._font !== e && (this.dirty = !0), this.dirty && this.updateText();
	}, Object.defineProperty(t.prototype, "tint", {
		get: function() {
			return this._tint;
		},
		set: function(e) {
			if (this._tint !== e) {
				this._tint = e;
				for (var t = 0; t < this._activePagesMeshData.length; t++) this._activePagesMeshData[t].mesh.tint = e;
			}
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "align", {
		get: function() {
			return this._align;
		},
		set: function(e) {
			this._align !== e && (this._align = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "fontName", {
		get: function() {
			return this._fontName;
		},
		set: function(e) {
			if (!m4.available[e]) throw Error("Missing BitmapFont \"" + e + "\"");
			this._fontName !== e && (this._fontName = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "fontSize", {
		get: function() {
			return this._fontSize ?? m4.available[this._fontName].size;
		},
		set: function(e) {
			this._fontSize !== e && (this._fontSize = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "anchor", {
		get: function() {
			return this._anchor;
		},
		set: function(e) {
			typeof e == "number" ? this._anchor.set(e) : this._anchor.copyFrom(e);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "text", {
		get: function() {
			return this._text;
		},
		set: function(e) {
			e = String(e ?? ""), this._text !== e && (this._text = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "maxWidth", {
		get: function() {
			return this._maxWidth;
		},
		set: function(e) {
			this._maxWidth !== e && (this._maxWidth = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "maxLineHeight", {
		get: function() {
			return this.validate(), this._maxLineHeight;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "textWidth", {
		get: function() {
			return this.validate(), this._textWidth;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "letterSpacing", {
		get: function() {
			return this._letterSpacing;
		},
		set: function(e) {
			this._letterSpacing !== e && (this._letterSpacing = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "roundPixels", {
		get: function() {
			return this._roundPixels;
		},
		set: function(e) {
			e !== this._roundPixels && (this._roundPixels = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "textHeight", {
		get: function() {
			return this.validate(), this._textHeight;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "resolution", {
		get: function() {
			return this._resolution;
		},
		set: function(e) {
			this._autoResolution = !1, this._resolution !== e && (this._resolution = e, this.dirty = !0);
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.destroy = function(t) {
		var n = this._textureCache, r = m4.available[this._fontName].distanceFieldType === "none" ? _4 : e3;
		r.push.apply(r, this._activePagesMeshData);
		for (var i = 0, a = this._activePagesMeshData; i < a.length; i++) {
			var o = a[i];
			this.removeChild(o.mesh);
		}
		for (var s in this._activePagesMeshData = [], r.filter(function(e) {
			return n[e.mesh.texture.baseTexture.uid];
		}).forEach(function(e) {
			e.mesh.texture = Y.EMPTY;
		}), n) n[s].destroy(), delete n[s];
		this._font = null, this._textureCache = null, e.prototype.destroy.call(this, t);
	}, t.styleDefaults = {
		align: "left",
		tint: 0xffffff,
		maxWidth: 0,
		letterSpacing: 0
	}, t;
})(_i);
var n3 = function() {
	function e() {}
	return e.add = function() {
		Z.setExtensionXhrType("fnt", Z.XHR_RESPONSE_TYPE.TEXT);
	}, e.use = function(t, n) {
		var r = u4(t.data);
		if (!r) n();
		else for (var i = e.getBaseUrl(this, t), a = r.parse(t.data), o = {}, s = function(e) {
			o[e.metadata.pageFile] = e.texture, Object.keys(o).length === a.page.length && (t.bitmapFont = m4.install(a, o, !0), n());
		}, c = 0; c < a.page.length; ++c) {
			var l = a.page[c].file, u = i + l, d = !1;
			for (var f in this.resources) {
				var p = this.resources[f];
				if (p.url === u) {
					p.metadata.pageFile = l, p.texture ? s(p) : p.onAfterMiddleware.add(s), d = !0;
					break;
				}
			}
			if (!d) {
				var m = {
					crossOrigin: t.crossOrigin,
					loadType: Z.LOAD_TYPE.IMAGE,
					metadata: Object.assign({ pageFile: l }, t.metadata.imageMetadata),
					parentResource: t
				};
				this.add(u, m, s);
			}
		}
	}, e.getBaseUrl = function(t, n) {
		var r = n.isDataUrl ? "" : e.dirname(n.url);
		return n.isDataUrl && (r === "." && (r = ""), t.baseUrl && r && t.baseUrl.charAt(t.baseUrl.length - 1) === "/" && (r += "/")), (r = r.replace(t.baseUrl, "")) && r.charAt(r.length - 1) !== "/" && (r += "/"), r;
	}, e.dirname = function(e) {
		var t = e.replace(/\\/g, "/").replace(/\/$/, "").replace(/\/[^\/]*$/, "");
		return t === e ? "." : t === "" ? "/" : t;
	}, e.extension = K.Loader, e;
}(), 
// node_modules/@pixi/filter-alpha/dist/esm/filter-alpha.mjs
r3 = function(e, t) {
	return r3 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, r3(e, t);
}, i3 = "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform float uAlpha;\n\nvoid main(void)\n{\n   gl_FragColor = texture2D(uSampler, vTextureCoord) * uAlpha;\n}\n", a3 = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		r3(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t) {
		t === void 0 && (t = 1);
		var n = e.call(this, "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}", i3, { uAlpha: 1 }) || this;
		return n.alpha = t, n;
	}
	return Object.defineProperty(t.prototype, "alpha", {
		get: function() {
			return this.uniforms.uAlpha;
		},
		set: function(e) {
			this.uniforms.uAlpha = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(iu), 
// node_modules/@pixi/filter-blur/dist/esm/filter-blur.mjs
o3 = function(e, t) {
	return o3 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, o3(e, t);
};
function s3(e, t) {
	function n() {
		this.constructor = e;
	}
	o3(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var c3 = "\n    attribute vec2 aVertexPosition;\n\n    uniform mat3 projectionMatrix;\n\n    uniform float strength;\n\n    varying vec2 vBlurTexCoords[%size%];\n\n    uniform vec4 inputSize;\n    uniform vec4 outputFrame;\n\n    vec4 filterVertexPosition( void )\n    {\n        vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n        return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n    }\n\n    vec2 filterTextureCoord( void )\n    {\n        return aVertexPosition * (outputFrame.zw * inputSize.zw);\n    }\n\n    void main(void)\n    {\n        gl_Position = filterVertexPosition();\n\n        vec2 textureCoord = filterTextureCoord();\n        %blur%\n    }", l3 = {
	5: [
		.153388,
		.221461,
		.250301
	],
	7: [
		.071303,
		.131514,
		.189879,
		.214607
	],
	9: [
		.028532,
		.067234,
		.124009,
		.179044,
		.20236
	],
	11: [
		.0093,
		.028002,
		.065984,
		.121703,
		.175713,
		.198596
	],
	13: [
		.002406,
		.009255,
		.027867,
		.065666,
		.121117,
		.174868,
		.197641
	],
	15: [
		489e-6,
		.002403,
		.009246,
		.02784,
		.065602,
		.120999,
		.174697,
		.197448
	]
}, u3 = "varying vec2 vBlurTexCoords[%size%];\nuniform sampler2D uSampler;\nvoid main(void)\n{\n    gl_FragColor = vec4(0.0);\n    %blur%\n}", d3 = function(e) {
	function t(t, n, r, i, a) {
		n === void 0 && (n = 8), r === void 0 && (r = 4), i === void 0 && (i = B.FILTER_RESOLUTION), a === void 0 && (a = 5);
		var o = this, s = function(e, t) {
			for (var n = Math.ceil(e / 2), r = c3, i = "", a = t ? "vBlurTexCoords[%index%] =  textureCoord + vec2(%sampleIndex% * strength, 0.0);" : "vBlurTexCoords[%index%] =  textureCoord + vec2(0.0, %sampleIndex% * strength);", o = 0; o < e; o++) {
				var s = a.replace("%index%", o.toString());
				s = s.replace("%sampleIndex%", o - (n - 1) + ".0"), i += s, i += "\n";
			}
			return r = r.replace("%blur%", i), r = r.replace("%size%", e.toString());
		}(a, t), c = function(e) {
			for (var t = l3[e], n = t.length, r = u3, i = "", a, o = 0; o < e; o++) {
				var s = "gl_FragColor += texture2D(uSampler, vBlurTexCoords[%index%]) * %value%;".replace("%index%", o.toString());
				a = o, o >= n && (a = e - o - 1), s = s.replace("%value%", t[a].toString()), i += s, i += "\n";
			}
			return r = r.replace("%blur%", i), r = r.replace("%size%", e.toString());
		}(a);
		return o = e.call(this, s, c) || this, o.horizontal = t, o.resolution = i, o._quality = 0, o.quality = r, o.blur = n, o;
	}
	return s3(t, e), t.prototype.apply = function(e, t, n, r) {
		if (n ? this.horizontal ? this.uniforms.strength = 1 / n.width * (n.width / t.width) : this.uniforms.strength = 1 / n.height * (n.height / t.height) : this.horizontal ? this.uniforms.strength = 1 / e.renderer.width * (e.renderer.width / t.width) : this.uniforms.strength = 1 / e.renderer.height * (e.renderer.height / t.height), this.uniforms.strength *= this.strength, this.uniforms.strength /= this.passes, this.passes === 1) e.applyFilter(this, t, n, r);
		else {
			var i = e.getFilterTexture(), a = e.renderer, o = t, s = i;
			this.state.blend = !1, e.applyFilter(this, o, s, le.CLEAR);
			for (var c = 1; c < this.passes - 1; c++) {
				e.bindAndClear(o, le.BLIT), this.uniforms.uSampler = s;
				var l = s;
				s = o, o = l, a.shader.bind(this), a.geometry.draw(5);
			}
			this.state.blend = !0, e.applyFilter(this, s, n, r), e.returnFilterTexture(i);
		}
	}, Object.defineProperty(t.prototype, "blur", {
		get: function() {
			return this.strength;
		},
		set: function(e) {
			this.padding = 1 + Math.abs(e) * 2, this.strength = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "quality", {
		get: function() {
			return this._quality;
		},
		set: function(e) {
			this._quality = e, this.passes = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(iu), f3 = function(e) {
	function t(t, n, r, i) {
		t === void 0 && (t = 8), n === void 0 && (n = 4), r === void 0 && (r = B.FILTER_RESOLUTION), i === void 0 && (i = 5);
		var a = e.call(this) || this;
		return a.blurXFilter = new d3(!0, t, n, r, i), a.blurYFilter = new d3(!1, t, n, r, i), a.resolution = r, a.quality = n, a.blur = t, a.repeatEdgePixels = !1, a;
	}
	return s3(t, e), t.prototype.apply = function(e, t, n, r) {
		var i = Math.abs(this.blurXFilter.strength), a = Math.abs(this.blurYFilter.strength);
		if (i && a) {
			var o = e.getFilterTexture();
			this.blurXFilter.apply(e, t, o, le.CLEAR), this.blurYFilter.apply(e, o, n, r), e.returnFilterTexture(o);
		} else a ? this.blurYFilter.apply(e, t, n, r) : this.blurXFilter.apply(e, t, n, r);
	}, t.prototype.updatePadding = function() {
		this.padding = this._repeatEdgePixels ? 0 : Math.max(Math.abs(this.blurXFilter.strength), Math.abs(this.blurYFilter.strength)) * 2;
	}, Object.defineProperty(t.prototype, "blur", {
		get: function() {
			return this.blurXFilter.blur;
		},
		set: function(e) {
			this.blurXFilter.blur = this.blurYFilter.blur = e, this.updatePadding();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "quality", {
		get: function() {
			return this.blurXFilter.quality;
		},
		set: function(e) {
			this.blurXFilter.quality = this.blurYFilter.quality = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "blurX", {
		get: function() {
			return this.blurXFilter.blur;
		},
		set: function(e) {
			this.blurXFilter.blur = e, this.updatePadding();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "blurY", {
		get: function() {
			return this.blurYFilter.blur;
		},
		set: function(e) {
			this.blurYFilter.blur = e, this.updatePadding();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "blendMode", {
		get: function() {
			return this.blurYFilter.blendMode;
		},
		set: function(e) {
			this.blurYFilter.blendMode = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "repeatEdgePixels", {
		get: function() {
			return this._repeatEdgePixels;
		},
		set: function(e) {
			this._repeatEdgePixels = e, this.updatePadding();
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(iu), 
// node_modules/@pixi/filter-color-matrix/dist/esm/filter-color-matrix.mjs
p3 = function(e, t) {
	return p3 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, p3(e, t);
}, m3 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform float m[20];\nuniform float uAlpha;\n\nvoid main(void)\n{\n    vec4 c = texture2D(uSampler, vTextureCoord);\n\n    if (uAlpha == 0.0) {\n        gl_FragColor = c;\n        return;\n    }\n\n    // Un-premultiply alpha before applying the color matrix. See issue #3539.\n    if (c.a > 0.0) {\n      c.rgb /= c.a;\n    }\n\n    vec4 result;\n\n    result.r = (m[0] * c.r);\n        result.r += (m[1] * c.g);\n        result.r += (m[2] * c.b);\n        result.r += (m[3] * c.a);\n        result.r += m[4];\n\n    result.g = (m[5] * c.r);\n        result.g += (m[6] * c.g);\n        result.g += (m[7] * c.b);\n        result.g += (m[8] * c.a);\n        result.g += m[9];\n\n    result.b = (m[10] * c.r);\n       result.b += (m[11] * c.g);\n       result.b += (m[12] * c.b);\n       result.b += (m[13] * c.a);\n       result.b += m[14];\n\n    result.a = (m[15] * c.r);\n       result.a += (m[16] * c.g);\n       result.a += (m[17] * c.b);\n       result.a += (m[18] * c.a);\n       result.a += m[19];\n\n    vec3 rgb = mix(c.rgb, result.rgb, uAlpha);\n\n    // Premultiply alpha again.\n    rgb *= result.a;\n\n    gl_FragColor = vec4(rgb, result.a);\n}\n", h3 = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		p3(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t() {
		var t = this, n = {
			m: new Float32Array([
				1,
				0,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				0,
				1,
				0
			]),
			uAlpha: 1
		};
		return t = e.call(this, "attribute vec2 aVertexPosition;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{\n    vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n    return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n}\n\nvec2 filterTextureCoord( void )\n{\n    return aVertexPosition * (outputFrame.zw * inputSize.zw);\n}\n\nvoid main(void)\n{\n    gl_Position = filterVertexPosition();\n    vTextureCoord = filterTextureCoord();\n}\n", m3, n) || this, t.alpha = 1, t;
	}
	return t.prototype._loadMatrix = function(e, t) {
		t === void 0 && (t = !1);
		var n = e;
		t && (this._multiply(n, this.uniforms.m, e), n = this._colorMatrix(n)), this.uniforms.m = n;
	}, t.prototype._multiply = function(e, t, n) {
		return e[0] = t[0] * n[0] + t[1] * n[5] + t[2] * n[10] + t[3] * n[15], e[1] = t[0] * n[1] + t[1] * n[6] + t[2] * n[11] + t[3] * n[16], e[2] = t[0] * n[2] + t[1] * n[7] + t[2] * n[12] + t[3] * n[17], e[3] = t[0] * n[3] + t[1] * n[8] + t[2] * n[13] + t[3] * n[18], e[4] = t[0] * n[4] + t[1] * n[9] + t[2] * n[14] + t[3] * n[19] + t[4], e[5] = t[5] * n[0] + t[6] * n[5] + t[7] * n[10] + t[8] * n[15], e[6] = t[5] * n[1] + t[6] * n[6] + t[7] * n[11] + t[8] * n[16], e[7] = t[5] * n[2] + t[6] * n[7] + t[7] * n[12] + t[8] * n[17], e[8] = t[5] * n[3] + t[6] * n[8] + t[7] * n[13] + t[8] * n[18], e[9] = t[5] * n[4] + t[6] * n[9] + t[7] * n[14] + t[8] * n[19] + t[9], e[10] = t[10] * n[0] + t[11] * n[5] + t[12] * n[10] + t[13] * n[15], e[11] = t[10] * n[1] + t[11] * n[6] + t[12] * n[11] + t[13] * n[16], e[12] = t[10] * n[2] + t[11] * n[7] + t[12] * n[12] + t[13] * n[17], e[13] = t[10] * n[3] + t[11] * n[8] + t[12] * n[13] + t[13] * n[18], e[14] = t[10] * n[4] + t[11] * n[9] + t[12] * n[14] + t[13] * n[19] + t[14], e[15] = t[15] * n[0] + t[16] * n[5] + t[17] * n[10] + t[18] * n[15], e[16] = t[15] * n[1] + t[16] * n[6] + t[17] * n[11] + t[18] * n[16], e[17] = t[15] * n[2] + t[16] * n[7] + t[17] * n[12] + t[18] * n[17], e[18] = t[15] * n[3] + t[16] * n[8] + t[17] * n[13] + t[18] * n[18], e[19] = t[15] * n[4] + t[16] * n[9] + t[17] * n[14] + t[18] * n[19] + t[19], e;
	}, t.prototype._colorMatrix = function(e) {
		var t = new Float32Array(e);
		return t[4] /= 255, t[9] /= 255, t[14] /= 255, t[19] /= 255, t;
	}, t.prototype.brightness = function(e, t) {
		var n = [
			e,
			0,
			0,
			0,
			0,
			0,
			e,
			0,
			0,
			0,
			0,
			0,
			e,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(n, t);
	}, t.prototype.tint = function(e, t) {
		var n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255, a = [
			n / 255,
			0,
			0,
			0,
			0,
			0,
			r / 255,
			0,
			0,
			0,
			0,
			0,
			i / 255,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(a, t);
	}, t.prototype.greyscale = function(e, t) {
		var n = [
			e,
			e,
			e,
			0,
			0,
			e,
			e,
			e,
			0,
			0,
			e,
			e,
			e,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(n, t);
	}, t.prototype.blackAndWhite = function(e) {
		this._loadMatrix([
			.3,
			.6,
			.1,
			0,
			0,
			.3,
			.6,
			.1,
			0,
			0,
			.3,
			.6,
			.1,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.hue = function(e, t) {
		e = (e || 0) / 180 * Math.PI;
		var n = Math.cos(e), r = Math.sin(e), i = Math.sqrt, a = 1 / 3, o = i(a), s = [
			n + (1 - n) * a,
			a * (1 - n) - o * r,
			a * (1 - n) + o * r,
			0,
			0,
			a * (1 - n) + o * r,
			n + a * (1 - n),
			a * (1 - n) - o * r,
			0,
			0,
			a * (1 - n) - o * r,
			a * (1 - n) + o * r,
			n + a * (1 - n),
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(s, t);
	}, t.prototype.contrast = function(e, t) {
		var n = (e || 0) + 1, r = -.5 * (n - 1), i = [
			n,
			0,
			0,
			0,
			r,
			0,
			n,
			0,
			0,
			r,
			0,
			0,
			n,
			0,
			r,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(i, t);
	}, t.prototype.saturate = function(e, t) {
		e === void 0 && (e = 0);
		var n = e * 2 / 3 + 1, r = (n - 1) * -.5, i = [
			n,
			r,
			r,
			0,
			0,
			r,
			n,
			r,
			0,
			0,
			r,
			r,
			n,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(i, t);
	}, t.prototype.desaturate = function() {
		this.saturate(-1);
	}, t.prototype.negative = function(e) {
		this._loadMatrix([
			-1,
			0,
			0,
			1,
			0,
			0,
			-1,
			0,
			1,
			0,
			0,
			0,
			-1,
			1,
			0,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.sepia = function(e) {
		this._loadMatrix([
			.393,
			.7689999,
			.18899999,
			0,
			0,
			.349,
			.6859999,
			.16799999,
			0,
			0,
			.272,
			.5339999,
			.13099999,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.technicolor = function(e) {
		this._loadMatrix([
			1.9125277891456083,
			-.8545344976951645,
			-.09155508482755585,
			0,
			11.793603434377337,
			-.3087833385928097,
			1.7658908555458428,
			-.10601743074722245,
			0,
			-70.35205161461398,
			-.231103377548616,
			-.7501899197440212,
			1.847597816108189,
			0,
			30.950940869491138,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.polaroid = function(e) {
		this._loadMatrix([
			1.438,
			-.062,
			-.062,
			0,
			0,
			-.122,
			1.378,
			-.122,
			0,
			0,
			-.016,
			-.016,
			1.483,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.toBGR = function(e) {
		this._loadMatrix([
			0,
			0,
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.kodachrome = function(e) {
		this._loadMatrix([
			1.1285582396593525,
			-.3967382283601348,
			-.03992559172921793,
			0,
			63.72958762196502,
			-.16404339962244616,
			1.0835251566291304,
			-.05498805115633132,
			0,
			24.732407896706203,
			-.16786010706155763,
			-.5603416277695248,
			1.6014850761964943,
			0,
			35.62982807460946,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.browni = function(e) {
		this._loadMatrix([
			.5997023498159715,
			.34553243048391263,
			-.2708298674538042,
			0,
			47.43192855600873,
			-.037703249837783157,
			.8609577587992641,
			.15059552388459913,
			0,
			-36.96841498319127,
			.24113635128153335,
			-.07441037908422492,
			.44972182064877153,
			0,
			-7.562075277591283,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.vintage = function(e) {
		this._loadMatrix([
			.6279345635605994,
			.3202183420819367,
			-.03965408211312453,
			0,
			9.651285835294123,
			.02578397704808868,
			.6441188644374771,
			.03259127616149294,
			0,
			7.462829176470591,
			.0466055556782719,
			-.0851232987247891,
			.5241648018700465,
			0,
			5.159190588235296,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.colorTone = function(e, t, n, r, i) {
		e ||= .2, t ||= .15, n ||= 0xffe580, r ||= 3375104;
		var a = (n >> 16 & 255) / 255, o = (n >> 8 & 255) / 255, s = (n & 255) / 255, c = (r >> 16 & 255) / 255, l = (r >> 8 & 255) / 255, u = (r & 255) / 255, d = [
			.3,
			.59,
			.11,
			0,
			0,
			a,
			o,
			s,
			e,
			0,
			c,
			l,
			u,
			t,
			0,
			a - c,
			o - l,
			s - u,
			0,
			0
		];
		this._loadMatrix(d, i);
	}, t.prototype.night = function(e, t) {
		e ||= .1;
		var n = [
			e * -2,
			-e,
			0,
			0,
			0,
			-e,
			0,
			e,
			0,
			0,
			0,
			e,
			e * 2,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(n, t);
	}, t.prototype.predator = function(e, t) {
		var n = [
			11.224130630493164 * e,
			-4.794486999511719 * e,
			-2.8746118545532227 * e,
			0 * e,
			.40342438220977783 * e,
			-3.6330697536468506 * e,
			9.193157196044922 * e,
			-2.951810836791992 * e,
			0 * e,
			-1.316135048866272 * e,
			-3.2184197902679443 * e,
			-4.2375030517578125 * e,
			7.476448059082031 * e,
			0 * e,
			.8044459223747253 * e,
			0,
			0,
			0,
			1,
			0
		];
		this._loadMatrix(n, t);
	}, t.prototype.lsd = function(e) {
		this._loadMatrix([
			2,
			-.4,
			.5,
			0,
			0,
			-.5,
			2,
			-.4,
			0,
			0,
			-.4,
			-.5,
			3,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		], e);
	}, t.prototype.reset = function() {
		this._loadMatrix([
			1,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		], !1);
	}, Object.defineProperty(t.prototype, "matrix", {
		get: function() {
			return this.uniforms.m;
		},
		set: function(e) {
			this.uniforms.m = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "alpha", {
		get: function() {
			return this.uniforms.uAlpha;
		},
		set: function(e) {
			this.uniforms.uAlpha = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(iu);
h3.prototype.grayscale = h3.prototype.greyscale;
// node_modules/@pixi/filter-displacement/dist/esm/filter-displacement.mjs
var g3 = function(e, t) {
	return g3 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, g3(e, t);
}, _3 = "varying vec2 vFilterCoord;\nvarying vec2 vTextureCoord;\n\nuniform vec2 scale;\nuniform mat2 rotation;\nuniform sampler2D uSampler;\nuniform sampler2D mapSampler;\n\nuniform highp vec4 inputSize;\nuniform vec4 inputClamp;\n\nvoid main(void)\n{\n  vec4 map =  texture2D(mapSampler, vFilterCoord);\n\n  map -= 0.5;\n  map.xy = scale * inputSize.zw * (rotation * map.xy);\n\n  gl_FragColor = texture2D(uSampler, clamp(vec2(vTextureCoord.x + map.x, vTextureCoord.y + map.y), inputClamp.xy, inputClamp.zw));\n}\n", e6 = "attribute vec2 aVertexPosition;\n\nuniform mat3 projectionMatrix;\nuniform mat3 filterMatrix;\n\nvarying vec2 vTextureCoord;\nvarying vec2 vFilterCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{\n    vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n    return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n}\n\nvec2 filterTextureCoord( void )\n{\n    return aVertexPosition * (outputFrame.zw * inputSize.zw);\n}\n\nvoid main(void)\n{\n	gl_Position = filterVertexPosition();\n	vTextureCoord = filterTextureCoord();\n	vFilterCoord = ( filterMatrix * vec3( vTextureCoord, 1.0)  ).xy;\n}\n", t6 = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		g3(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t, n) {
		var r = this, i = new U();
		return t.renderable = !1, r = e.call(this, e6, _3, {
			mapSampler: t._texture,
			filterMatrix: i,
			scale: {
				x: 1,
				y: 1
			},
			rotation: new Float32Array([
				1,
				0,
				0,
				1
			])
		}) || this, r.maskSprite = t, r.maskMatrix = i, n ??= 20, r.scale = new V(n, n), r;
	}
	return t.prototype.apply = function(e, t, n, r) {
		this.uniforms.filterMatrix = e.calculateSpriteMatrix(this.maskMatrix, this.maskSprite), this.uniforms.scale.x = this.scale.x, this.uniforms.scale.y = this.scale.y;
		var i = this.maskSprite.worldTransform, a = Math.sqrt(i.a * i.a + i.b * i.b), o = Math.sqrt(i.c * i.c + i.d * i.d);
		a !== 0 && o !== 0 && (this.uniforms.rotation[0] = i.a / a, this.uniforms.rotation[1] = i.b / a, this.uniforms.rotation[2] = i.c / o, this.uniforms.rotation[3] = i.d / o), e.applyFilter(this, t, n, r);
	}, Object.defineProperty(t.prototype, "map", {
		get: function() {
			return this.uniforms.mapSampler;
		},
		set: function(e) {
			this.uniforms.mapSampler = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(iu), 
// node_modules/@pixi/filter-fxaa/dist/esm/filter-fxaa.mjs
n6 = function(e, t) {
	return n6 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, n6(e, t);
}, r6 = "\nattribute vec2 aVertexPosition;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 v_rgbNW;\nvarying vec2 v_rgbNE;\nvarying vec2 v_rgbSW;\nvarying vec2 v_rgbSE;\nvarying vec2 v_rgbM;\n\nvarying vec2 vFragCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{\n    vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n    return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n}\n\nvoid texcoords(vec2 fragCoord, vec2 inverseVP,\n               out vec2 v_rgbNW, out vec2 v_rgbNE,\n               out vec2 v_rgbSW, out vec2 v_rgbSE,\n               out vec2 v_rgbM) {\n    v_rgbNW = (fragCoord + vec2(-1.0, -1.0)) * inverseVP;\n    v_rgbNE = (fragCoord + vec2(1.0, -1.0)) * inverseVP;\n    v_rgbSW = (fragCoord + vec2(-1.0, 1.0)) * inverseVP;\n    v_rgbSE = (fragCoord + vec2(1.0, 1.0)) * inverseVP;\n    v_rgbM = vec2(fragCoord * inverseVP);\n}\n\nvoid main(void) {\n\n   gl_Position = filterVertexPosition();\n\n   vFragCoord = aVertexPosition * outputFrame.zw;\n\n   texcoords(vFragCoord, inputSize.zw, v_rgbNW, v_rgbNE, v_rgbSW, v_rgbSE, v_rgbM);\n}\n", i6 = "varying vec2 v_rgbNW;\nvarying vec2 v_rgbNE;\nvarying vec2 v_rgbSW;\nvarying vec2 v_rgbSE;\nvarying vec2 v_rgbM;\n\nvarying vec2 vFragCoord;\nuniform sampler2D uSampler;\nuniform highp vec4 inputSize;\n\n\n/**\n Basic FXAA implementation based on the code on geeks3d.com with the\n modification that the texture2DLod stuff was removed since it's\n unsupported by WebGL.\n\n --\n\n From:\n https://github.com/mitsuhiko/webgl-meincraft\n\n Copyright (c) 2011 by Armin Ronacher.\n\n Some rights reserved.\n\n Redistribution and use in source and binary forms, with or without\n modification, are permitted provided that the following conditions are\n met:\n\n * Redistributions of source code must retain the above copyright\n notice, this list of conditions and the following disclaimer.\n\n * Redistributions in binary form must reproduce the above\n copyright notice, this list of conditions and the following\n disclaimer in the documentation and/or other materials provided\n with the distribution.\n\n * The names of the contributors may not be used to endorse or\n promote products derived from this software without specific\n prior written permission.\n\n THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS\n \"AS IS\" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT\n LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR\n A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT\n OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,\n SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT\n LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,\n DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY\n THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT\n (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE\n OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.\n */\n\n#ifndef FXAA_REDUCE_MIN\n#define FXAA_REDUCE_MIN   (1.0/ 128.0)\n#endif\n#ifndef FXAA_REDUCE_MUL\n#define FXAA_REDUCE_MUL   (1.0 / 8.0)\n#endif\n#ifndef FXAA_SPAN_MAX\n#define FXAA_SPAN_MAX     8.0\n#endif\n\n//optimized version for mobile, where dependent\n//texture reads can be a bottleneck\nvec4 fxaa(sampler2D tex, vec2 fragCoord, vec2 inverseVP,\n          vec2 v_rgbNW, vec2 v_rgbNE,\n          vec2 v_rgbSW, vec2 v_rgbSE,\n          vec2 v_rgbM) {\n    vec4 color;\n    vec3 rgbNW = texture2D(tex, v_rgbNW).xyz;\n    vec3 rgbNE = texture2D(tex, v_rgbNE).xyz;\n    vec3 rgbSW = texture2D(tex, v_rgbSW).xyz;\n    vec3 rgbSE = texture2D(tex, v_rgbSE).xyz;\n    vec4 texColor = texture2D(tex, v_rgbM);\n    vec3 rgbM  = texColor.xyz;\n    vec3 luma = vec3(0.299, 0.587, 0.114);\n    float lumaNW = dot(rgbNW, luma);\n    float lumaNE = dot(rgbNE, luma);\n    float lumaSW = dot(rgbSW, luma);\n    float lumaSE = dot(rgbSE, luma);\n    float lumaM  = dot(rgbM,  luma);\n    float lumaMin = min(lumaM, min(min(lumaNW, lumaNE), min(lumaSW, lumaSE)));\n    float lumaMax = max(lumaM, max(max(lumaNW, lumaNE), max(lumaSW, lumaSE)));\n\n    mediump vec2 dir;\n    dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));\n    dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));\n\n    float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) *\n                          (0.25 * FXAA_REDUCE_MUL), FXAA_REDUCE_MIN);\n\n    float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);\n    dir = min(vec2(FXAA_SPAN_MAX, FXAA_SPAN_MAX),\n              max(vec2(-FXAA_SPAN_MAX, -FXAA_SPAN_MAX),\n                  dir * rcpDirMin)) * inverseVP;\n\n    vec3 rgbA = 0.5 * (\n                       texture2D(tex, fragCoord * inverseVP + dir * (1.0 / 3.0 - 0.5)).xyz +\n                       texture2D(tex, fragCoord * inverseVP + dir * (2.0 / 3.0 - 0.5)).xyz);\n    vec3 rgbB = rgbA * 0.5 + 0.25 * (\n                                     texture2D(tex, fragCoord * inverseVP + dir * -0.5).xyz +\n                                     texture2D(tex, fragCoord * inverseVP + dir * 0.5).xyz);\n\n    float lumaB = dot(rgbB, luma);\n    if ((lumaB < lumaMin) || (lumaB > lumaMax))\n        color = vec4(rgbA, texColor.a);\n    else\n        color = vec4(rgbB, texColor.a);\n    return color;\n}\n\nvoid main() {\n\n      vec4 color;\n\n      color = fxaa(uSampler, vFragCoord, inputSize.zw, v_rgbNW, v_rgbNE, v_rgbSW, v_rgbSE, v_rgbM);\n\n      gl_FragColor = color;\n}\n", a6 = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		n6(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t() {
		return e.call(this, r6, i6) || this;
	}
	return t;
}(iu), 
// node_modules/@pixi/filter-noise/dist/esm/filter-noise.mjs
o6 = function(e, t) {
	return o6 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, o6(e, t);
}, s6 = "precision highp float;\n\nvarying vec2 vTextureCoord;\nvarying vec4 vColor;\n\nuniform float uNoise;\nuniform float uSeed;\nuniform sampler2D uSampler;\n\nfloat rand(vec2 co)\n{\n    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);\n}\n\nvoid main()\n{\n    vec4 color = texture2D(uSampler, vTextureCoord);\n    float randomValue = rand(gl_FragCoord.xy * uSeed);\n    float diff = (randomValue - 0.5) * uNoise;\n\n    // Un-premultiply alpha before applying the color matrix. See issue #3539.\n    if (color.a > 0.0) {\n        color.rgb /= color.a;\n    }\n\n    color.r += diff;\n    color.g += diff;\n    color.b += diff;\n\n    // Premultiply alpha again.\n    color.rgb *= color.a;\n\n    gl_FragColor = color;\n}\n", c6 = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		o6(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t, n) {
		t === void 0 && (t = .5), n === void 0 && (n = Math.random());
		var r = e.call(this, "attribute vec2 aVertexPosition;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{\n    vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n    return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n}\n\nvec2 filterTextureCoord( void )\n{\n    return aVertexPosition * (outputFrame.zw * inputSize.zw);\n}\n\nvoid main(void)\n{\n    gl_Position = filterVertexPosition();\n    vTextureCoord = filterTextureCoord();\n}\n", s6, {
			uNoise: 0,
			uSeed: 0
		}) || this;
		return r.noise = t, r.seed = n, r;
	}
	return Object.defineProperty(t.prototype, "noise", {
		get: function() {
			return this.uniforms.uNoise;
		},
		set: function(e) {
			this.uniforms.uNoise = e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "seed", {
		get: function() {
			return this.uniforms.uSeed;
		},
		set: function(e) {
			this.uniforms.uSeed = e;
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(iu), 
// node_modules/@pixi/mixin-cache-as-bitmap/dist/esm/mixin-cache-as-bitmap.mjs
l6 = new U();
G.prototype._cacheAsBitmap = !1, G.prototype._cacheData = null, G.prototype._cacheAsBitmapResolution = null, G.prototype._cacheAsBitmapMultisample = R.NONE;
var u6 = function() {
	this.textureCacheId = null, this.originalRender = null, this.originalRenderCanvas = null, this.originalCalculateBounds = null, this.originalGetLocalBounds = null, this.originalUpdateTransform = null, this.originalDestroy = null, this.originalMask = null, this.originalFilterArea = null, this.originalContainsPoint = null, this.sprite = null;
};
// node_modules/@pixi/mixin-get-global-position/dist/esm/mixin-get-global-position.mjs
Object.defineProperties(G.prototype, {
	cacheAsBitmapResolution: {
		get: function() {
			return this._cacheAsBitmapResolution;
		},
		set: function(e) {
			e !== this._cacheAsBitmapResolution && (this._cacheAsBitmapResolution = e, this.cacheAsBitmap &&= (this.cacheAsBitmap = !1, !0));
		}
	},
	cacheAsBitmapMultisample: {
		get: function() {
			return this._cacheAsBitmapMultisample;
		},
		set: function(e) {
			e !== this._cacheAsBitmapMultisample && (this._cacheAsBitmapMultisample = e, this.cacheAsBitmap &&= (this.cacheAsBitmap = !1, !0));
		}
	},
	cacheAsBitmap: {
		get: function() {
			return this._cacheAsBitmap;
		},
		set: function(e) {
			if (this._cacheAsBitmap !== e) {
				this._cacheAsBitmap = e;
				var t;
				e ? (this._cacheData ||= new u6(), t = this._cacheData, t.originalRender = this.render, t.originalRenderCanvas = this.renderCanvas, t.originalUpdateTransform = this.updateTransform, t.originalCalculateBounds = this.calculateBounds, t.originalGetLocalBounds = this.getLocalBounds, t.originalDestroy = this.destroy, t.originalContainsPoint = this.containsPoint, t.originalMask = this._mask, t.originalFilterArea = this.filterArea, this.render = this._renderCached, this.renderCanvas = this._renderCachedCanvas, this.destroy = this._cacheAsBitmapDestroy) : ((t = this._cacheData).sprite && this._destroyCachedDisplayObject(), this.render = t.originalRender, this.renderCanvas = t.originalRenderCanvas, this.calculateBounds = t.originalCalculateBounds, this.getLocalBounds = t.originalGetLocalBounds, this.destroy = t.originalDestroy, this.updateTransform = t.originalUpdateTransform, this.containsPoint = t.originalContainsPoint, this._mask = t.originalMask, this.filterArea = t.originalFilterArea);
			}
		}
	}
}), G.prototype._renderCached = function(e) {
	!this.visible || this.worldAlpha <= 0 || !this.renderable || (this._initCachedDisplayObject(e), this._cacheData.sprite.transform._worldID = this.transform._worldID, this._cacheData.sprite.worldAlpha = this.worldAlpha, this._cacheData.sprite._render(e));
}, G.prototype._initCachedDisplayObject = function(e) {
	if (!(this._cacheData && this._cacheData.sprite)) {
		var t = this.alpha;
		this.alpha = 1, e.batch.flush();
		var n = this.getLocalBounds(null, !0).clone();
		if (this.filters && this.filters.length) {
			var r = this.filters[0].padding;
			n.pad(r);
		}
		n.ceil(B.RESOLUTION);
		var i = e.renderTexture.current, a = e.renderTexture.sourceFrame.clone(), o = e.renderTexture.destinationFrame.clone(), s = e.projection.transform, c = mo.create({
			width: n.width,
			height: n.height,
			resolution: this.cacheAsBitmapResolution || e.resolution,
			multisample: this.cacheAsBitmapMultisample ?? e.multisample
		}), l = "cacheAsBitmap_" + tr();
		this._cacheData.textureCacheId = l, J.addToCache(c.baseTexture, l), Y.addToCache(c, l);
		var u = this.transform.localTransform.copyTo(l6).invert().translate(-n.x, -n.y);
		this.render = this._cacheData.originalRender, e.render(this, {
			renderTexture: c,
			clear: !0,
			transform: u,
			skipUpdateTransform: !1
		}), e.framebuffer.blit(), e.projection.transform = s, e.renderTexture.bind(i, a, o), this.render = this._renderCached, this.updateTransform = this.displayObjectUpdateTransform, this.calculateBounds = this._calculateCachedBounds, this.getLocalBounds = this._getCachedLocalBounds, this._mask = null, this.filterArea = null, this.alpha = t;
		var d = new dv(c);
		d.transform.worldTransform = this.transform.worldTransform, d.anchor.x = -(n.x / n.width), d.anchor.y = -(n.y / n.height), d.alpha = t, d._bounds = this._bounds, this._cacheData.sprite = d, this.transform._parentID = -1, this.parent ? this.updateTransform() : (this.enableTempParent(), this.updateTransform(), this.disableTempParent(null)), this.containsPoint = d.containsPoint.bind(d);
	}
}, G.prototype._renderCachedCanvas = function(e) {
	!this.visible || this.worldAlpha <= 0 || !this.renderable || (this._initCachedDisplayObjectCanvas(e), this._cacheData.sprite.worldAlpha = this.worldAlpha, this._cacheData.sprite._renderCanvas(e));
}, G.prototype._initCachedDisplayObjectCanvas = function(e) {
	if (!(this._cacheData && this._cacheData.sprite)) {
		var t = this.getLocalBounds(null, !0), n = this.alpha;
		this.alpha = 1;
		var r = e.context, i = e._projTransform;
		t.ceil(B.RESOLUTION);
		var a = mo.create({
			width: t.width,
			height: t.height
		}), o = "cacheAsBitmap_" + tr();
		this._cacheData.textureCacheId = o, J.addToCache(a.baseTexture, o), Y.addToCache(a, o);
		var s = l6;
		this.transform.localTransform.copyTo(s), s.invert(), s.tx -= t.x, s.ty -= t.y, this.renderCanvas = this._cacheData.originalRenderCanvas, e.render(this, {
			renderTexture: a,
			clear: !0,
			transform: s,
			skipUpdateTransform: !1
		}), e.context = r, e._projTransform = i, this.renderCanvas = this._renderCachedCanvas, this.updateTransform = this.displayObjectUpdateTransform, this.calculateBounds = this._calculateCachedBounds, this.getLocalBounds = this._getCachedLocalBounds, this._mask = null, this.filterArea = null, this.alpha = n;
		var c = new dv(a);
		c.transform.worldTransform = this.transform.worldTransform, c.anchor.x = -(t.x / t.width), c.anchor.y = -(t.y / t.height), c.alpha = n, c._bounds = this._bounds, this._cacheData.sprite = c, this.transform._parentID = -1, this.parent ? this.updateTransform() : (this.parent = e._tempDisplayObjectParent, this.updateTransform(), this.parent = null), this.containsPoint = c.containsPoint.bind(c);
	}
}, G.prototype._calculateCachedBounds = function() {
	this._bounds.clear(), this._cacheData.sprite.transform._worldID = this.transform._worldID, this._cacheData.sprite._calculateBounds(), this._bounds.updateID = this._boundsID;
}, G.prototype._getCachedLocalBounds = function() {
	return this._cacheData.sprite.getLocalBounds(null);
}, G.prototype._destroyCachedDisplayObject = function() {
	this._cacheData.sprite._texture.destroy(!0), this._cacheData.sprite = null, J.removeFromCache(this._cacheData.textureCacheId), Y.removeFromCache(this._cacheData.textureCacheId), this._cacheData.textureCacheId = null;
}, G.prototype._cacheAsBitmapDestroy = function(e) {
	this.cacheAsBitmap = !1, this.destroy(e);
}, G.prototype.name = null, _i.prototype.getChildByName = function(e, t) {
	for (var n = 0, r = this.children.length; n < r; n++) if (this.children[n].name === e) return this.children[n];
	if (t) for (var n = 0, r = this.children.length; n < r; n++) {
		var i = this.children[n];
		if (i.getChildByName) {
			var a = i.getChildByName(e, !0);
			if (a) return a;
		}
	}
	return null;
}, G.prototype.getGlobalPosition = function(e, t) {
	return e === void 0 && (e = new V()), t === void 0 && (t = !1), this.parent ? this.parent.toGlobal(this.position, e, t) : (e.x = this.position.x, e.y = this.position.y), e;
};
// node_modules/@pixi/app/dist/esm/app.mjs
var d6 = function() {
	function e() {}
	return e.init = function(e) {
		var t = this;
		Object.defineProperty(this, "resizeTo", {
			set: function(e) {
				globalThis.removeEventListener("resize", this.queueResize), this._resizeTo = e, e && (globalThis.addEventListener("resize", this.queueResize), this.resize());
			},
			get: function() {
				return this._resizeTo;
			}
		}), this.queueResize = function() {
			t._resizeTo && (t.cancelResize(), t._resizeId = requestAnimationFrame(function() {
				return t.resize();
			}));
		}, this.cancelResize = function() {
			t._resizeId &&= (cancelAnimationFrame(t._resizeId), null);
		}, this.resize = function() {
			if (t._resizeTo) {
				t.cancelResize();
				var e, n;
				if (t._resizeTo === globalThis.window) e = globalThis.innerWidth, n = globalThis.innerHeight;
				else {
					var r = t._resizeTo, i = r.clientWidth, a = r.clientHeight;
					e = i, n = a;
				}
				t.renderer.resize(e, n);
			}
		}, this._resizeId = null, this._resizeTo = null, this.resizeTo = e.resizeTo || null;
	}, e.destroy = function() {
		globalThis.removeEventListener("resize", this.queueResize), this.cancelResize(), this.cancelResize = null, this.queueResize = null, this.resizeTo = null, this.resize = null;
	}, e.extension = K.Application, e;
}(), f6 = function() {
	function e(t) {
		var n = this;
		this.stage = new _i(), t = Object.assign({ forceCanvas: !1 }, t), this.renderer = uf(t), e._plugins.forEach(function(e) {
			e.init.call(n, t);
		});
	}
	return e.registerPlugin = function(e) {
		rr("6.5.0", "Application.registerPlugin() is deprecated, use extensions.add()"), na.add({
			type: K.Application,
			ref: e
		});
	}, e.prototype.render = function() {
		this.renderer.render(this.stage);
	}, Object.defineProperty(e.prototype, "view", {
		get: function() {
			return this.renderer.view;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "screen", {
		get: function() {
			return this.renderer.screen;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.destroy = function(t, n) {
		var r = this, i = e._plugins.slice(0);
		i.reverse(), i.forEach(function(e) {
			e.destroy.call(r);
		}), this.stage.destroy(n), this.stage = null, this.renderer.destroy(t), this.renderer = null;
	}, e._plugins = [], e;
}();
na.handleByList(K.Application, f6._plugins), na.add(d6);
// node_modules/@pixi/mesh-extras/dist/esm/mesh-extras.mjs
var p6 = function(e, t) {
	return p6 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, p6(e, t);
};
function m6(e, t) {
	function n() {
		this.constructor = e;
	}
	p6(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var h6 = function(e) {
	function t(t, n, r, i) {
		t === void 0 && (t = 100), n === void 0 && (n = 100), r === void 0 && (r = 10), i === void 0 && (i = 10);
		var a = e.call(this) || this;
		return a.segWidth = r, a.segHeight = i, a.width = t, a.height = n, a.build(), a;
	}
	return m6(t, e), t.prototype.build = function() {
		for (var e = this.segWidth * this.segHeight, t = [], n = [], r = [], i = this.segWidth - 1, a = this.segHeight - 1, o = this.width / i, s = this.height / a, c = 0; c < e; c++) {
			var l = c % this.segWidth, u = c / this.segWidth | 0;
			t.push(l * o, u * s), n.push(l / i, u / a);
		}
		for (var d = i * a, c = 0; c < d; c++) {
			var f = c % i, p = c / i | 0, m = p * this.segWidth + f, h = p * this.segWidth + f + 1, g = (p + 1) * this.segWidth + f, _ = (p + 1) * this.segWidth + f + 1;
			r.push(m, h, g, h, _, g);
		}
		this.buffers[0].data = new Float32Array(t), this.buffers[1].data = new Float32Array(n), this.indexBuffer.data = new Uint16Array(r), this.buffers[0].update(), this.buffers[1].update(), this.indexBuffer.update();
	}, t;
}(i4), g6 = function(e) {
	function t(t, n, r) {
		t === void 0 && (t = 200), r === void 0 && (r = 0);
		var i = e.call(this, new Float32Array(n.length * 4), new Float32Array(n.length * 4), new Uint16Array((n.length - 1) * 6)) || this;
		return i.points = n, i._width = t, i.textureScale = r, i.build(), i;
	}
	return m6(t, e), Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this._width;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.build = function() {
		var e = this.points;
		if (e) {
			var t = this.getBuffer("aVertexPosition"), n = this.getBuffer("aTextureCoord"), r = this.getIndex();
			if (!(e.length < 1)) {
				t.data.length / 4 !== e.length && (t.data = new Float32Array(e.length * 4), n.data = new Float32Array(e.length * 4), r.data = new Uint16Array((e.length - 1) * 6));
				var i = n.data, a = r.data;
				i[0] = 0, i[1] = 0, i[2] = 0, i[3] = 1;
				for (var o = 0, s = e[0], c = this._width * this.textureScale, l = e.length, u = 0; u < l; u++) {
					var d = u * 4;
					if (this.textureScale > 0) {
						var f = s.x - e[u].x, p = s.y - e[u].y, m = Math.sqrt(f * f + p * p);
						s = e[u], o += m / c;
					} else o = u / (l - 1);
					i[d] = o, i[d + 1] = 0, i[d + 2] = o, i[d + 3] = 1;
				}
				for (var h = 0, u = 0; u < l - 1; u++) {
					var d = u * 2;
					a[h++] = d, a[h++] = d + 1, a[h++] = d + 2, a[h++] = d + 2, a[h++] = d + 1, a[h++] = d + 3;
				}
				n.update(), r.update(), this.updateVertices();
			}
		}
	}, t.prototype.updateVertices = function() {
		var e = this.points;
		if (!(e.length < 1)) {
			for (var t = e[0], n, r = 0, i = 0, a = this.buffers[0].data, o = e.length, s = 0; s < o; s++) {
				var c = e[s], l = s * 4;
				n = s < e.length - 1 ? e[s + 1] : c, i = -(n.x - t.x), r = n.y - t.y;
				var u = Math.sqrt(r * r + i * i), d = this.textureScale > 0 ? this.textureScale * this._width / 2 : this._width / 2;
				r /= u, i /= u, r *= d, i *= d, a[l] = c.x + r, a[l + 1] = c.y + i, a[l + 2] = c.x - r, a[l + 3] = c.y - i, t = c;
			}
			this.buffers[0].update();
		}
	}, t.prototype.update = function() {
		this.textureScale > 0 ? this.build() : this.updateVertices();
	}, t;
}(i4);
(function(e) {
	function t(t, n, r) {
		r === void 0 && (r = 0);
		var i = this, a = new g6(t.height, n, r), o = new r4(t);
		return r > 0 && (t.baseTexture.wrapMode = oe.REPEAT), i = e.call(this, a, o) || this, i.autoUpdate = !0, i;
	}
	return m6(t, e), t.prototype._render = function(t) {
		var n = this.geometry;
		(this.autoUpdate || n._width !== this.shader.texture.height) && (n._width = this.shader.texture.height, n.update()), e.prototype._render.call(this, t);
	}, t;
})(e4);
var _6 = function(e) {
	function t(t, n, r) {
		var i = this, a = new h6(t.width, t.height, n, r), o = new r4(Y.WHITE);
		return i = e.call(this, a, o) || this, i.texture = t, i.autoResize = !0, i;
	}
	return m6(t, e), t.prototype.textureUpdated = function() {
		this._textureID = this.shader.texture._updateID;
		var e = this.geometry, t = this.shader.texture, n = t.width, r = t.height;
		this.autoResize && (e.width !== n || e.height !== r) && (e.width = this.shader.texture.width, e.height = this.shader.texture.height, e.build());
	}, Object.defineProperty(t.prototype, "texture", {
		get: function() {
			return this.shader.texture;
		},
		set: function(e) {
			this.shader.texture !== e && (this.shader.texture = e, this._textureID = -1, e.baseTexture.valid ? this.textureUpdated() : e.once("update", this.textureUpdated, this));
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._render = function(t) {
		this._textureID !== this.shader.texture._updateID && this.textureUpdated(), e.prototype._render.call(this, t);
	}, t.prototype.destroy = function(t) {
		this.shader.texture.off("update", this.textureUpdated, this), e.prototype.destroy.call(this, t);
	}, t;
}(e4);
(function(e) {
	function t(t, n, r, i, a) {
		t === void 0 && (t = Y.EMPTY);
		var o = this, s = new i4(n, r, i);
		s.getBuffer("aVertexPosition").static = !1;
		var c = new r4(t);
		return o = e.call(this, s, c, null, a) || this, o.autoUpdate = !0, o;
	}
	return m6(t, e), Object.defineProperty(t.prototype, "vertices", {
		get: function() {
			return this.geometry.getBuffer("aVertexPosition").data;
		},
		set: function(e) {
			this.geometry.getBuffer("aVertexPosition").data = e;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._render = function(t) {
		this.autoUpdate && this.geometry.getBuffer("aVertexPosition").update(), e.prototype._render.call(this, t);
	}, t;
})(e4);
var eb = 10;
(function(e) {
	function t(t, n, r, i, a) {
		n === void 0 && (n = eb), r === void 0 && (r = eb), i === void 0 && (i = eb), a === void 0 && (a = eb);
		var o = e.call(this, Y.WHITE, 4, 4) || this;
		return o._origWidth = t.orig.width, o._origHeight = t.orig.height, o._width = o._origWidth, o._height = o._origHeight, o._leftWidth = n, o._rightWidth = i, o._topHeight = r, o._bottomHeight = a, o.texture = t, o;
	}
	return m6(t, e), t.prototype.textureUpdated = function() {
		this._textureID = this.shader.texture._updateID, this._refresh();
	}, Object.defineProperty(t.prototype, "vertices", {
		get: function() {
			return this.geometry.getBuffer("aVertexPosition").data;
		},
		set: function(e) {
			this.geometry.getBuffer("aVertexPosition").data = e;
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.updateHorizontalVertices = function() {
		var e = this.vertices, t = this._getMinScale();
		e[9] = e[11] = e[13] = e[15] = this._topHeight * t, e[17] = e[19] = e[21] = e[23] = this._height - this._bottomHeight * t, e[25] = e[27] = e[29] = e[31] = this._height;
	}, t.prototype.updateVerticalVertices = function() {
		var e = this.vertices, t = this._getMinScale();
		e[2] = e[10] = e[18] = e[26] = this._leftWidth * t, e[4] = e[12] = e[20] = e[28] = this._width - this._rightWidth * t, e[6] = e[14] = e[22] = e[30] = this._width;
	}, t.prototype._getMinScale = function() {
		var e = this._leftWidth + this._rightWidth, t = this._width > e ? 1 : this._width / e, n = this._topHeight + this._bottomHeight, r = this._height > n ? 1 : this._height / n;
		return Math.min(t, r);
	}, Object.defineProperty(t.prototype, "width", {
		get: function() {
			return this._width;
		},
		set: function(e) {
			this._width = e, this._refresh();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "height", {
		get: function() {
			return this._height;
		},
		set: function(e) {
			this._height = e, this._refresh();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "leftWidth", {
		get: function() {
			return this._leftWidth;
		},
		set: function(e) {
			this._leftWidth = e, this._refresh();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "rightWidth", {
		get: function() {
			return this._rightWidth;
		},
		set: function(e) {
			this._rightWidth = e, this._refresh();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "topHeight", {
		get: function() {
			return this._topHeight;
		},
		set: function(e) {
			this._topHeight = e, this._refresh();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "bottomHeight", {
		get: function() {
			return this._bottomHeight;
		},
		set: function(e) {
			this._bottomHeight = e, this._refresh();
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype._refresh = function() {
		var e = this.texture, t = this.geometry.buffers[1].data;
		this._origWidth = e.orig.width, this._origHeight = e.orig.height;
		var n = 1 / this._origWidth, r = 1 / this._origHeight;
		t[0] = t[8] = t[16] = t[24] = 0, t[1] = t[3] = t[5] = t[7] = 0, t[6] = t[14] = t[22] = t[30] = 1, t[25] = t[27] = t[29] = t[31] = 1, t[2] = t[10] = t[18] = t[26] = n * this._leftWidth, t[4] = t[12] = t[20] = t[28] = 1 - n * this._rightWidth, t[9] = t[11] = t[13] = t[15] = r * this._topHeight, t[17] = t[19] = t[21] = t[23] = 1 - r * this._bottomHeight, this.updateHorizontalVertices(), this.updateVerticalVertices(), this.geometry.buffers[0].update(), this.geometry.buffers[1].update();
	}, t;
})(_6);
// node_modules/@pixi/sprite-animated/dist/esm/sprite-animated.mjs
var tb = function(e, t) {
	return tb = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, tb(e, t);
}, nb = function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		tb(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t, n) {
		n === void 0 && (n = !0);
		var r = e.call(this, t[0] instanceof Y ? t[0] : t[0].texture) || this;
		return r._textures = null, r._durations = null, r._autoUpdate = n, r._isConnectedToTicker = !1, r.animationSpeed = 1, r.loop = !0, r.updateAnchor = !1, r.onComplete = null, r.onFrameChange = null, r.onLoop = null, r._currentTime = 0, r._playing = !1, r._previousFrame = null, r.textures = t, r;
	}
	return t.prototype.stop = function() {
		this._playing && (this._playing = !1, this._autoUpdate && this._isConnectedToTicker && (oa.shared.remove(this.update, this), this._isConnectedToTicker = !1));
	}, t.prototype.play = function() {
		this._playing || (this._playing = !0, this._autoUpdate && !this._isConnectedToTicker && (oa.shared.add(this.update, this, ia.HIGH), this._isConnectedToTicker = !0));
	}, t.prototype.gotoAndStop = function(e) {
		this.stop();
		var t = this.currentFrame;
		this._currentTime = e, t !== this.currentFrame && this.updateTexture();
	}, t.prototype.gotoAndPlay = function(e) {
		var t = this.currentFrame;
		this._currentTime = e, t !== this.currentFrame && this.updateTexture(), this.play();
	}, t.prototype.update = function(e) {
		if (this._playing) {
			var t = this.animationSpeed * e, n = this.currentFrame;
			if (this._durations !== null) {
				var r = this._currentTime % 1 * this._durations[this.currentFrame];
				for (r += t / 60 * 1e3; r < 0;) this._currentTime--, r += this._durations[this.currentFrame];
				var i = Math.sign(this.animationSpeed * e);
				for (this._currentTime = Math.floor(this._currentTime); r >= this._durations[this.currentFrame];) r -= this._durations[this.currentFrame] * i, this._currentTime += i;
				this._currentTime += r / this._durations[this.currentFrame];
			} else this._currentTime += t;
			this._currentTime < 0 && !this.loop ? (this.gotoAndStop(0), this.onComplete && this.onComplete()) : this._currentTime >= this._textures.length && !this.loop ? (this.gotoAndStop(this._textures.length - 1), this.onComplete && this.onComplete()) : n !== this.currentFrame && (this.loop && this.onLoop && (this.animationSpeed > 0 && this.currentFrame < n || this.animationSpeed < 0 && this.currentFrame > n) && this.onLoop(), this.updateTexture());
		}
	}, t.prototype.updateTexture = function() {
		var e = this.currentFrame;
		this._previousFrame !== e && (this._previousFrame = e, this._texture = this._textures[e], this._textureID = -1, this._textureTrimmedID = -1, this._cachedTint = 0xffffff, this.uvs = this._texture._uvs.uvsFloat32, this.updateAnchor && this._anchor.copyFrom(this._texture.defaultAnchor), this.onFrameChange && this.onFrameChange(this.currentFrame));
	}, t.prototype.destroy = function(t) {
		this.stop(), e.prototype.destroy.call(this, t), this.onComplete = null, this.onFrameChange = null, this.onLoop = null;
	}, t.fromFrames = function(e) {
		for (var n = [], r = 0; r < e.length; ++r) n.push(Y.from(e[r]));
		return new t(n);
	}, t.fromImages = function(e) {
		for (var n = [], r = 0; r < e.length; ++r) n.push(Y.from(e[r]));
		return new t(n);
	}, Object.defineProperty(t.prototype, "totalFrames", {
		get: function() {
			return this._textures.length;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "textures", {
		get: function() {
			return this._textures;
		},
		set: function(e) {
			if (e[0] instanceof Y) this._textures = e, this._durations = null;
			else {
				this._textures = [], this._durations = [];
				for (var t = 0; t < e.length; t++) this._textures.push(e[t].texture), this._durations.push(e[t].time);
			}
			this._previousFrame = null, this.gotoAndStop(0), this.updateTexture();
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "currentFrame", {
		get: function() {
			var e = Math.floor(this._currentTime) % this._textures.length;
			return e < 0 && (e += this._textures.length), e;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "playing", {
		get: function() {
			return this._playing;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "autoUpdate", {
		get: function() {
			return this._autoUpdate;
		},
		set: function(e) {
			e !== this._autoUpdate && (this._autoUpdate = e, !this._autoUpdate && this._isConnectedToTicker ? (oa.shared.remove(this.update, this), this._isConnectedToTicker = !1) : this._autoUpdate && !this._isConnectedToTicker && this._playing && (oa.shared.add(this.update, this), this._isConnectedToTicker = !0));
		},
		enumerable: !1,
		configurable: !0
	}), t;
}(dv);
// node_modules/pixi.js/dist/esm/pixi.mjs
na.add(gp, lm, om, f1, e2, tp, f2, n3, ig, a1, o1, n2, sa, ph);
var rb = {
	AlphaFilter: a3,
	BlurFilter: f3,
	BlurFilterPass: d3,
	ColorMatrixFilter: h3,
	DisplacementFilter: t6,
	FXAAFilter: a6,
	NoiseFilter: c6
}, 
// src/sn/EventListenerCtn.ts
ib = class {
	#e = /* @__PURE__ */ new Set();
	add(e, t, n, r = {}) {
		let i;
		return e instanceof mt.default ? (e.on(t, n, r), i = () => {
			e.off(t, n, r);
		}) : (e.addEventListener(t, n, r), i = () => {
			e.removeEventListener(t, n, { capture: r.capture ?? !1 });
		}), this.#e.add(i), () => {
			this.#e.delete(i) && i();
		};
	}
	clear() {
		for (let e of this.#e) e();
		this.#e.clear();
	}
	get isEmpty() {
		return this.#e.size === 0;
	}
};
export { u as C, N as S, H as _, ay as a, an as b, sv as c, iu as d, mo as f, U as g, _i as h, f6 as i, fh as l, uf as m, rb as n, gv as o, Y as p, nb as r, dv as s, ib as t, Z as u, ar as v, tn as x, sr as y };

//# sourceMappingURL=EventListenerCtn.js.map