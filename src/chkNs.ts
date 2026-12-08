/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 別のゲームのプレイデータなら例外。直る前のアプリ版が書いた物は目印が空なので受け付ける
export function chkNs(o: unknown, ns: string) {
	const sys = (<{sys?: {[k: string]: unknown}} | null>o)?.sys;
	if (! sys) throw new Error('セーブデータの内容がありません');

	const v = sys['const.sn.cfg.ns'];
	if (v && v !== ns) throw new Error(`別のゲーム【プロジェクト名=${JSON.stringify(v)}】のプレイデータです`);
}
