/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の[export]/[import]/[navigate_to]のうち、Electron に依らない部分

import {afterEach, beforeEach, expect, it} from 'bun:test';
import {unzipSave, zipSave} from '../src/unzipSave';
import {chkNs} from '../src/chkNs';
import {urlKind} from '../src/urlKind';

import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import AdmZip from 'adm-zip';
import Conf from 'conf';

let root = '', dir = '';
beforeEach(async ()=> {
	root = await mkdtemp(tmpdir() +'/sn_appsave_');
	dir = root +'/storage';
	await mkdir(dir +'/1', {recursive: true});
});
afterEach(async ()=> rm(root, {recursive: true, force: true}));

it('[export]は、今の保存データと userdata:/ の中身だけを入れる', async ()=> {
	for (const fn of ['data.json', 'data_.json', 'data.json.bak', 'data.json.', '.DS_Store', '1/._a.png', '1/a.png', '1/data.json']) await writeFile(`${dir}/${fn}`, fn);
	await zipSave(dir +'/', 'data.json', root +'/out.spd');

	expect(new AdmZip(root +'/out.spd').getEntries().map(e=> e.entryName).sort())
	.toEqual(['1/a.png', '1/data.json', 'data.json']);
});

it('目印が同じか空なら受け付け、別ゲームは断る', ()=> {
	for (const ns of ['mine', '', undefined]) expect(()=> chkNs({sys: {'const.sn.cfg.ns': ns}}, 'mine')).not.toThrow();
	expect(()=> chkNs({sys: {'const.sn.cfg.ns': 'other'}}, 'mine')).toThrow('別のゲーム');
	expect(()=> chkNs({}, 'mine')).toThrow();
});

// appMain_cmn の 'unzip' と同じ確かめ方。electron-store の中身は conf
// root・dir は beforeEach で入れ替わる。テストの実行時の値を読むのが狙い
// eslint-disable-next-line no-loop-func
for (const encryptionKey of ['', 'key']) it(`別ゲームの[import]は、今のセーブを残す（${encryptionKey ?'暗号化' :'平文'}）`, async ()=> {
	const name = encryptionKey ?'data_' :'data';
	const opt = (cwd: string)=> ({cwd, configName: name, projectName: 'x', ...encryptionKey ?{encryptionKey} :{}});
	const make = async (ns: string)=> {
		const src = `${root}/src_${ns}`;
		new Conf(opt(src)).store = {sys: {'const.sn.cfg.ns': ns}};
		await zipSave(src, name +'.json', `${root}/${ns}.spd`);
		return `${root}/${ns}.spd`;
	};
	const chk = (cwd: string)=> chkNs(new Conf(opt(cwd)).store, 'mine');
	await writeFile(`${dir}/${name}.json`, 'old');

	await expect(unzipSave(await make('other'), dir, chk)).rejects.toThrow('別のゲーム');
	expect(await readFile(`${dir}/${name}.json`, 'utf8')).toBe('old');

	await unzipSave(await make('mine'), dir, chk);
	expect(await readFile(`${dir}/${name}.json`, 'utf8')).not.toBe('old');
});

// 直る前の[export]はフォルダごと書いたので、両方の保存データが入った .spd がある
it('両方の保存データがある .spd は、今の構成の方を確かめる', async ()=> {
	const z = new AdmZip;
	z.addFile('data.json', Buffer.from('{"sys":{"const.sn.cfg.ns":"mine"}}'));
	z.addFile('data_.json', Buffer.from('よその暗号文'));
	await writeFile(root +'/both.spd', z.toBuffer());

	await unzipSave(root +'/both.spd', dir, cwd=> chkNs(new Conf({cwd, configName: 'data', projectName: 'x'}).store, 'mine'));
	expect(await readFile(dir +'/data.json', 'utf8')).toContain('mine');
});

it('OSへ渡すのは http・https・mailto だけ', ()=> {
	for (const u of ['http://a.jp', 'HTTPS://a.jp', 'mailto:a@a.jp', '//a.jp/x']) expect(urlKind(u)).toBe('os');
	for (const u of ['page.html', './a/b.html', '/a.html', '?x=1', 'a/b:c']) expect(urlKind(u)).toBe('page');
	// eslint-disable-next-line no-script-url
	for (const u of ['file:///etc/passwd', 'javascript:alert(1)', ' java\tscript:1', 'steam://run/1', 'C:\\a.exe', 'data:text/html,a']) expect(urlKind(u)).toBe('deny');
});
