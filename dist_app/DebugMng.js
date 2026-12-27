import { t, u as e } from "./CmnLib.js";
// src/sn/DebugMng.ts
var n = class n {
	sys;
	static #e;
	static #t;
	static #n;
	static #r;
	constructor(t, e, r) {
		this.sys = t, n.#e = r, n.#t = e, n.#n = e.title, n.myTrace = n.#s, e.log = (t) => this.#a(t), e.trace = (t) => this.#o(t), n.#r = document.createElement("span"), n.#r.hidden = !0, n.#r.textContent = "", n.#r.style.cssText = `	z-index: ${String(2 ** 53 - 1)};
			position: absolute; left: 0; top: 0;
			color: black;
			background-color: rgba(255, 255, 255, 0.7);`, document.body.appendChild(n.#r);
	}
	destroy() {
		n.#n = () => !1, document.body.removeChild(n.#r), n.myTrace = n.trace_beforeNew;
	}
	#i = !0;
	#a(r) {
		let i = "";
		return this.#i && (this.#i = !1, i = `== ${t.plat_desc} ==
`), this.sys.appendFile(this.sys.path_downloads + "log.txt", `${i}--- ${e("-", "_", "")} [fn:${n.#e.scriptFn} line:${String(n.#e.lineNum)}] prj:${this.sys.arg.cur}
${r.text || `(text is ${String(r.text)})`}
`), !1;
	}
	#o(t) {
		return n.myTrace(t.text || `(text is ${String(t.text)})`, "I"), !1;
	}
	static trace_beforeNew = (e, n = "E") => {
		let r = `{${n}} ` + e, i;
		switch (n) {
			case "D":
				i = `color:#${t.isDarkMode ? "49F" : "05A"};`;
				break;
			case "W":
				i = "color:#FF8800;";
				break;
			case "F":
				i = "color:#BB0000;";
				break;
			case "ET": throw r;
			case "E":
				console.error("%c" + r, "color:#FF3300;");
				return;
			default: i = "color:black;", r = " " + r;
		}
		console.info("%c" + r, i);
	};
	static myTrace = n.trace_beforeNew;
	static strPos = () => n.#e.lineNum > 0 ? `(fn:${n.#e.scriptFn} line:${String(n.#e.lineNum)}) ` : "";
	static #s = (e, r = "E") => {
		let i = `{${r}} ` + n.strPos() + e, a;
		switch (n.#c(i, r), r) {
			case "D":
				a = `color:#${t.isDarkMode ? "49F" : "05A"};`;
				break;
			case "W":
				a = "color:#F80;";
				break;
			case "F":
				a = "color:#B00;";
				break;
			case "ET":
			case "E":
				if (n.#n({ text: e }), this.#t.dump_lay({}), this.#t.dump_val({}), n.#e.dumpErrForeLine(), this.#t.dump_stack({}), r === "ET") throw i;
				console.error("%c" + i, "color:#F30;");
				return;
			default: a = "", i = " " + i;
		}
		console.info("%c" + i, a);
	};
	static #c = (t, e) => {
		let r;
		switch (e) {
			case "D":
				r = "color:#05A;";
				break;
			case "W":
				r = "color:#F80;";
				break;
			case "F":
				r = "color:#B00;";
				break;
			case "ET":
			case "E":
				r = "color:#F30;";
				break;
			default: r = "";
		}
		let i = t.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
		n.#r.innerHTML += `<span style='${r}'>${i}</span><br/>`, n.#r.hidden = !1;
	};
};
export { n as t };

//# sourceMappingURL=DebugMng.js.map