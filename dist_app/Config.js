import { t } from "./CmnLib.js";
import { n, t as e } from "./ConfigBase.js";
// src/sn/Config.ts
var r = "userdata:/", i = "downloads:/", a = class r extends e {
	sys;
	static async generate(t) {
		let n = new r(t), e = t.arg.cur + "prj.json", i = await t.fetch(e);
		if (!i.ok) throw Error(`プロジェクトが見つかりません: ${e} (${String(i.status)} ${i.statusText})`);
		let a = await t.dec(e, await i.text()), o;
		try {
			o = JSON.parse(a);
		} catch {
			throw Error(`プロジェクトが見つかりません（JSONとして解析できませんでした）: ${e}`);
		}
		return await n.load(o), n;
	}
	constructor(t) {
		super(t), this.sys = t;
	}
	async load(n) {
		return n.window ??= {
			width: 300,
			height: 300
		}, t.stageW = n.window.width, t.stageH = n.window.height, t.debugLog = n.debug.debugLog, t.init(), super.load(n);
	}
	searchPath(t, e = n.DEFAULT) {
		return t.startsWith("downloads:/") ? this.sys.path_downloads + t.slice(11) : t.startsWith("userdata:/") ? this.sys.path_userdata + "storage/" + t.slice(10) : super.searchPath(t, e);
	}
};
export { i as n, r, a as t };

//# sourceMappingURL=Config.js.map