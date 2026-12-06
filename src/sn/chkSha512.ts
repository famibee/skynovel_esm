/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [update_check] でダウンロードしたファイルが、配布側（latest.yml・_index.json）の
//	sha512（base64。electron-builder の形式）と一致するか確かめる。
//	壊れたファイル・すり替えられたファイルを保存しないために、保存の前に呼ぶ。
//	不一致なら例外（何を比べたかを含める）
export async function chkSha512(data: ArrayBuffer, expected: string, nm: string) {
	// yml の値は引用符で囲まれることがある。base64 は大文字小文字を区別するので、そのまま比べる
	const exp = expected.trim().replace(/^(['"])(.*)\1$/, '$2');

	const buf = await crypto.subtle.digest('SHA-512', data);
	let bin = '';
	for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b);
	const act = btoa(bin);

	if (act !== exp) throw `[update_check] ダウンロードしたファイルが壊れているか、配布元の指定と一致しません（sha512） file=${nm}`;
}
