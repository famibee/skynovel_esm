/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {existsSync} from 'node:fs';
import {readFile, rename} from 'node:fs/promises';
import {ensureDir, remove} from 'fs-extra/esm';
import AdmZip from 'adm-zip';


// プレイデータの[import]で、セーブのフォルダ out を zip の内容へ入れ替える。
//	別の場所へ展開し、中身まで読めてセーブデータだと確かめてから入れ替えるので、
//	失敗しても今のセーブは残る
export async function unzipSave(inp: string, out: string) {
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
