/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {existsSync} from 'node:fs';
import {readdir, readFile, rename} from 'node:fs/promises';
import {relative, resolve, sep} from 'node:path';
import {ensureDir, remove} from 'fs-extra/esm';
import AdmZip from 'adm-zip';


// [export]：書き出すのは今の保存データ（store）と userdata:/ の中身だけ。
//	控えや別構成の保存データ、OSが作るファイルは入れない（分家 bluesnovel src/SaveZip.ts）
export async function zipSave(dir: string, store: string, out: string) {
	const zip = new AdmZip;
	for (const d of await readdir(dir, {recursive: true, withFileTypes: true})) {
		if (! d.isFile() || d.name === '.DS_Store' || d.name.startsWith('._')) continue;

		const p = resolve(d.parentPath, d.name);
		const fn = relative(dir, p).split(sep).join('/');
		// Windows は末尾の点と空白を落とすので、その書き方も同じ扱い
		if (fn !== store && /^data_?\.json(\..*)?$/i.test(fn.replace(/[. ]+$/, ''))) continue;

		zip.addFile(fn, await readFile(p));
	}
	await zip.writeZipPromise(out);
}

// プレイデータの[import]で、セーブのフォルダ out を zip の内容へ入れ替える。
//	別の場所へ展開し、中身まで読めてセーブデータだと確かめてから入れ替えるので、
//	失敗しても今のセーブは残る
export async function unzipSave(inp: string, out: string, chk?: (dir: string)=> void) {
	await recoverSave(out);	// zip が壊れていて失敗する場合でも、先に元のセーブを戻しておく
	const zip = new AdmZip(inp);	// 目次が壊れていれば例外

	const dir = trimSlash(out);
	const tmp = dir +'.import_tmp';
	const bak = bakPath(out);
	await remove(tmp);
	try {
		await ensureDir(tmp);
		zip.extractAllTo(tmp, true);	// 圧縮データが壊れていれば例外
		await chkSave(tmp);
		chk?.(tmp);	// 入れ替える前なので、例外なら今のセーブは残る

		const hasOld = existsSync(dir);
		if (hasOld) {
			await remove(bak);
			await rename(dir, bak);
		}
		try {await rename(tmp, dir)}
		catch (e) {
			if (hasOld) await rename(bak, dir);
			throw e;
		}
		// 入れ替えは済んでいるので、消し残しは失敗にしない（次の[import]で消す）
		if (hasOld) await remove(bak).catch((e: unknown)=> console.error(e));
	}
	finally {await remove(tmp)}
}

const trimSlash = (p: string)=> p.replace(/[/\\]+$/, '');
const bakPath = (out: string)=> trimSlash(out) +'.import_bak';	// 入れ替えの途中で強制終了すると、元のセーブはここに残る

// 入れ替えの途中で強制終了され、セーブのフォルダが無く退避だけが残っていれば、戻す。
//	セーブを開く前（起動時）と、[import] の最初に呼ぶ
export async function recoverSave(out: string) {
	const dir = trimSlash(out), bak = bakPath(out);
	if (! existsSync(dir) && existsSync(bak)) await rename(bak, dir);
}

async function chkSave(dir: string) {
	if (existsSync(dir +'/data_.json')) return;	// 暗号化されているので中は見ない

	if (! existsSync(dir +'/data.json')) throw new Error('セーブデータのファイルではありません');
	const o = <{sys?: unknown} | null>JSON.parse(await readFile(dir +'/data.json', 'utf8'));
	if (! o?.sys) throw new Error('セーブデータの内容がありません');
}
