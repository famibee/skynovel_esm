/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2018-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import type {T_HTag} from '../src/sn/Grammar';
import {Variable} from '../src/sn/Variable';
import {SysTest} from './SysTest';
import {Config} from '../src/sn/Config';
import {creSYS_DATA} from '../src/sn/CmnInterface';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
if (! globalThis.document) GlobalRegistrator.register();


let	val	: Variable;
beforeEach(async ()=> {
	const sys = new SysTest({}, {cur: 'test/', crypto: false, dip: ''});
	const cfg = await Config.generate(sys);

	val = new Variable(sys, cfg, <T_HTag><unknown>{});
});

it('getVal_-1', ()=> {
	expect(val.getVal('mp:fn')).toBe(undefined);
});

it('getVal_0', ()=> {
	expect(val.getVal('mp:fn', 'def')).toBe('def');	// 516
});
it('getVal_1', ()=> {
	val.setVal_Nochk('mp', 'fn', 'うひひ');
	expect(val.getVal('mp:fn', 'def')).toBe('うひひ');
});
it('getVal_2', ()=> {
	val.setVal_Nochk('tmp', 'ぎょへー', 'もきゅ');
	expect(val.getVal('tmp:ぎょへー', 'def')).toBe('もきゅ');
});
it('getVal_3', ()=> {
	val.setVal_Nochk('tmp', 'hD.数値', '1.20');
	expect(val.getVal('tmp:hD.数値', 'def')).toBe(1.20);
});
it('getVal_4', ()=> {
	val.setVal_Nochk('tmp', 'one_n', 1);
	expect(val.getVal('tmp:one_n', 'def')).toBe(1);
});
it('getVal_5', ()=> {
	val.setVal_Nochk('sys', '_album.img.渡り廊下・桜昼', true);
	expect(val.getVal('sys:_album.img.渡り廊下・桜昼', 'def')).toBe(true);
});

it('getVal_6_touch', ()=> {
	expect(val.getVal('sys:存在しない')).toBe(undefined);

	expect(val.getVal('sys:存在しない', '♨')).toBe('♨');
	expect(val.getVal('sys:存在しない')).toBe(undefined);

	expect(val.getVal('sys:存在しない', '♨', true)).toBe('♨');
	expect(val.getVal('sys:存在しない')).toBe('♨');
});

it('getVal_10_fnc', ()=> {
	let c = 0;
	val.defTmp('counter', ()=> ++c);

	expect(val.getVal('counter', 'def')).toBe(1);
	expect(val.getVal('counter', 'def')).toBe(2);
	expect(val.getVal('counter', 'def')).toBe(3);
});

it('getVal_20_json', ()=> {
	val.setVal_Nochk('mp', 'const.sn.sound.codecs', '{"aac": true, "flac": false}');

	expect(val.getVal('mp:const.sn.sound.codecs', 'def')).toBe('{"aac": true, "flac": false}');
	expect(val.getVal('mp:const.sn.sound.codecs.aac', 'def')).toBe(true);
	expect(val.getVal('mp:const.sn.sound.codecs.aac0', 'def')).toBe('def');
});
it('getVal_21_json', ()=> {
	val.setVal_Nochk('tmp', 'const.db', `
{
	"紀子": {
		"fn"	: "nori",
		"col"	: "lightskyblue"
	},
	"晶": {
		"fn"	: "akir",
		"col"	: "gold"
	}
}
`);

	expect(val.getVal('tmp:const.db', 'def')).toBe(`
{
	"紀子": {
		"fn"	: "nori",
		"col"	: "lightskyblue"
	},
	"晶": {
		"fn"	: "akir",
		"col"	: "gold"
	}
}
`);
	expect(val.getVal('tmp:const.db.紀子', 'def')).toBe('{"fn":"nori","col":"lightskyblue"}');
	expect(val.getVal('tmp:const.db["紀子"]', 'def')).toBe('{"fn":"nori","col":"lightskyblue"}');
	expect(val.getVal('tmp:const.db.紀子0', 'def')).toBe('def');
	expect(val.getVal('tmp:const.db.梨香', 'def')).toBe('def');
	expect(val.getVal('tmp:const.db.紀子.fn', 'def')).toBe('nori');
	expect(val.getVal('tmp:const.db.紀子.fn0', 'def')).toBe('def');
});
it('getVal_22_json 不具合2021/01/18', ()=> {
	val.setVal_Nochk('mp', 'const.sn.sound', 'true');
	val.setVal_Nochk('mp', 'const.sn.sound.codecs', '{"aac": true, "flac": false}');

	expect(val.getVal('mp:const.sn.sound.codecs', 'def')).toBe('{"aac": true, "flac": false}');
	expect(val.getVal('mp:const.sn.sound.codecs.aac', 'def')).toBe(true);
	expect(val.getVal('mp:const.sn.sound.codecs.aac0', 'def')).toBe('def');

	expect(val.getVal('mp:const.sn.sound', 'def')).toBe(true);
		// TypeError: Cannot use 'in' operator to search for 'codecs' in true
});

it('getVal_23_非JSONの値を持つ変数の下を参照', ()=> {
	val.setVal_Nochk('tmp', 'who', 'うひひ');

	expect(val.getVal('tmp:who.first', 'def')).toBe('def');
});

it('clearsysvar_表示ウェイトの控えも初期値へ戻る', async ()=> {
	const sys = new SysTest({}, {cur: 'test/', crypto: false, dip: ''});
	const hTag = <T_HTag><unknown>{};
	const v = new Variable(sys, await Config.generate(sys), hTag);
	v.updateData({sys: creSYS_DATA(), mark: {}, kidoku: {}});
	v.setVal_Nochk('sys', 'sn.tagCh.doWait', false);
	expect(v.tagCh_doWait).toBe(false);

	hTag.clearsysvar({});
	expect(v.tagCh_doWait).toBe(true);
});


// [import]時の照合に使う値。読み込んだ保存データや全消去で、空にならないこと
describe('const.sn.cfg.ns', ()=> {
	let cfg	: Config;
	let hTag: T_HTag;
	beforeEach(async ()=> {
		const sys = new SysTest({}, {cur: 'test/', crypto: false, dip: ''});
		cfg = await Config.generate(sys);
		cfg.oCfg.save_ns = 'tst_ns';
		hTag = <T_HTag><unknown>{};
		val = new Variable(sys, cfg, hTag);
	});

	it('空で保存されたデータを読み込んでも、プロジェクト名が入る', ()=> {
		val.updateData({sys: creSYS_DATA(), mark: {}, kidoku: {}});

		expect(val.getVal('sys:const.sn.cfg.ns')).toBe('tst_ns');
	});

	it('[clearsysvar]の後も、プロジェクト名が入る', ()=> {
		hTag.clearsysvar({});

		expect(val.getVal('sys:const.sn.cfg.ns')).toBe('tst_ns');
	});
});
