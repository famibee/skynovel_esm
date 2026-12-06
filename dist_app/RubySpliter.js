// src/sn/RubySpliter.ts
var e = /^\w+｜{"/, t = /^\*.?$/;
function n(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
var r = class r {
	static #e = "ヽ";
	static setting(e) {
		e.sesame && (r.#e = e.sesame);
	}
	static getSesame() {
		return r.#e;
	}
	static destroy() {
		r.#e = "ヽ";
	}
	#t = () => {};
	init(e) {
		this.#t = e;
	}
	static #n;
	static setEscape(e) {
		r.#n = RegExp((e ? `(?<ce>\\${e}\\S)|` : "") + r.#r, "gs");
	}
	static #r = "｜(?<str>[^《\\n]+)《(?<ruby>[^》\\n]+)》|(?:(?<kan>[⺀-⿟々〇〻㐀-鿿豈-﫿]+[ぁ-ヿ]*|[^　｜《》\\n])《(?<kan_ruby>[^》\\n]+)》)|(?<txt>[\\uD800-\\uDBFF][\\uDC00-\\uDFFF]|[^｜《》]+?|.)";
	putTxt(e) {
		for (let { groups: t } of e.matchAll(r.#n)) {
			let { ruby: e, kan_ruby: r, kan: i = "", ce: a, txt: o = "", str: s = "" } = t;
			if (e) this.putTxtRb(n(s), e);
			else if (r) this.putTxtRb(i, r);
			else if (a) this.#t(a.slice(1), "");
			else for (let e of Array.from(o)) this.#t(e, "");
		}
	}
	putTxtRb(i, a) {
		if (e.test(a)) {
			this.#t(i, a);
			return;
		}
		let o = Array.from(i), s = o.length;
		if (t.test(a)) {
			let e = "center｜" + (a === "*" ? r.#e : a.charAt(1));
			for (let t of o) this.#t(t, e);
			return;
		}
		if (s === 1 || !a.includes(" ")) {
			this.#t(i, n(a));
			return;
		}
		let c = a.split(" "), l = c.length, u = l > s ? l : s;
		for (let e = 0; e < u; ++e) this.#t(e < s ? o[e] : "", e < l ? n(c[e]) : "");
	}
};
export { r as t };

//# sourceMappingURL=RubySpliter.js.map