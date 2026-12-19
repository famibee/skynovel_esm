/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {afterEach, beforeEach, describe, expect, it} from 'bun:test';
import {recoverSave, unzipSave} from '../src/unzipSave';

import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import AdmZip from 'adm-zip';

let root = '', dir = '', inp = '';
beforeEach(async ()=> {
	root = await mkdtemp(tmpdir() +'/sn_unzip_');
	dir = root +'/storage';
	inp = root +'/in.spd';
	await mkdir(dir +'/1', {recursive: true});
	await writeFile(dir +'/data.json', '{"sys":{"v":"old"}}');
	await writeFile(dir +'/1/mark.txt', 'old');
});
afterEach(async ()=> rm(root, {recursive: true, force: true}));

const zipOf = (h: {[nm: string]: string})=> {
	const z = new AdmZip;
	for (const [nm, v] of Object.entries(h)) z.addFile(nm, Buffer.from(v));
	return z.toBuffer();
};
const expectKept = async ()=> {
	expect(await readFile(dir +'/data.json', 'utf8')).toBe('{"sys":{"v":"old"}}');
	expect(await readFile(dir +'/1/mark.txt', 'utf8')).toBe('old');
	expect((await readdir(root)).filter(f=> f.startsWith('storage'))).toEqual(['storage']);
};

it('セーブの zip で入れ替える', async ()=> {
	await writeFile(inp, zipOf({'data.json': '{"sys":{"v":"new"}}'}));
	await unzipSave(inp, dir +'/');

	expect(await readFile(dir +'/data.json', 'utf8')).toBe('{"sys":{"v":"new"}}');
	expect(existsSync(dir +'/1')).toBe(false);
	expect((await readdir(root)).filter(f=> f.startsWith('storage'))).toEqual(['storage']);
});

it('圧縮データだけが壊れた zip では、今のセーブを残す', async ()=> {
	const buf = zipOf({'data.json': JSON.stringify({sys: Array.from({length: 500}, (_, i)=> i)})});
	buf.fill(0xFF, 30 +'data.json'.length, 30 +'data.json'.length +20);	// 先頭の項目の圧縮データ
	await writeFile(inp, buf);

	await expect(unzipSave(inp, dir +'/')).rejects.toThrow();
	await expectKept();
});

// inp・dir は beforeEach で入れ替わる。テストの実行時の値を読むのが狙い
for (const [nm, h] of <const>[
	['セーブでない zip', {'readme.txt': 'a'}],
	['data.json が壊れた zip', {'data.json': '{'}],
	['data.json が空の zip', {'data.json': '{}'}],
// eslint-disable-next-line no-loop-func
]) it(`${nm}では、今のセーブを残す`, async ()=> {
	await writeFile(inp, zipOf(h));

	await expect(unzipSave(inp, dir +'/')).rejects.toThrow();
	await expectKept();
});

it('zip でないファイルでは、今のセーブを残す', async ()=> {
	await writeFile(inp, 'not a zip');

	await expect(unzipSave(inp, dir +'/')).rejects.toThrow();
	await expectKept();
});

it('「../」を含む項目があっても、セーブのフォルダの外へは書かない', async ()=> {
	// addFile() は名前を正規化するので、同じ長さの名前で作ってから、バイト列を書き換える
	const buf = zipOf({'data.json': '{"sys":{"v":"new"}}', 'ab/evil.txt': 'x'});
	let n = 0;
	for (let i=buf.indexOf('ab/evil.txt'); i>=0; i=buf.indexOf('ab/evil.txt', i +1), ++n) buf.write('../evil.txt', i);
	expect(n).toBe(2);	// ローカルヘッダと中央ディレクトリ
	await writeFile(inp, buf);
	await unzipSave(inp, dir +'/');

	expect(existsSync(root +'/evil.txt')).toBe(false);
	expect(await readFile(dir +'/data.json', 'utf8')).toBe('{"sys":{"v":"new"}}');
});

describe('入れ替えの途中で強制終了された後', ()=> {
	// rename(dir, bak) の直後で止まった状態：セーブのフォルダが無く、元のセーブは .import_bak にある
	beforeEach(async ()=> {await rename(dir, dir +'.import_bak')});

	it('recoverSave() が、元のセーブを戻す', async ()=> {
		await recoverSave(dir +'/');
		expect(await readFile(dir +'/data.json', 'utf8')).toBe('{"sys":{"v":"old"}}');
		expect(existsSync(dir +'.import_bak')).toBe(false);
	});

	it('セーブのフォルダがあれば、recoverSave() は何もしない', async ()=> {
		await mkdir(dir, {recursive: true});
		await writeFile(dir +'/data.json', '{"sys":{"v":"cur"}}');
		await recoverSave(dir);
		expect(await readFile(dir +'/data.json', 'utf8')).toBe('{"sys":{"v":"cur"}}');
		expect(existsSync(dir +'.import_bak')).toBe(true);
	});

	it('zip でないファイルを選んで失敗する[import]でも、元のセーブは戻っている', async ()=> {
		await writeFile(inp, 'zip ではない');
		await expect(unzipSave(inp, dir +'/')).rejects.toThrow();
		await expectKept();
	});

	it('失敗する[import]でも、元のセーブは戻っている', async ()=> {
		await writeFile(inp, zipOf({'readme.txt': 'a'}));
		await expect(unzipSave(inp, dir +'/')).rejects.toThrow();
		await expectKept();
	});
});
