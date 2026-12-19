/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, it} from 'bun:test';
import {chkSha512} from '../src/sn/chkSha512';

import {createHash} from 'node:crypto';

const bytes = new TextEncoder().encode('インストーラの中身');
const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset +bytes.byteLength);
// electron-builder の latest.yml の sha512 は base64
const sha = createHash('sha512').update(bytes).digest('base64');

it('一致すれば通る', async ()=> {
	await expect(chkSha512(data, sha, 'a.exe')).resolves.toBeUndefined();
});

it('yml の引用符つきの値でも通る', async ()=> {
	await expect(chkSha512(data, `"${sha}"`, 'a.exe')).resolves.toBeUndefined();
	await expect(chkSha512(data, `'${sha}'`, 'a.exe')).resolves.toBeUndefined();
	await expect(chkSha512(data, ` ${sha}\n`, 'a.exe')).resolves.toBeUndefined();
});

it('1 バイトでも違えば、ファイル名つきで例外にする', async ()=> {
	const bad = new Uint8Array(bytes);
	bad[0] = (bad[0] ?? 0) ^ 1;
	await expect(chkSha512(bad.buffer, sha, 'a.exe')).rejects.toMatch(/sha512.*file=a\.exe/);
});

it('値が違っても空でも、例外にする', async ()=> {
	await expect(chkSha512(data, sha.slice(0, -4) +'AAAA', 'a.exe')).rejects.toBeDefined();
	await expect(chkSha512(data, '', 'a.exe')).rejects.toBeDefined();
});
