/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 土台の疎通確認。fixture が起動し、計装（__probe）が効いている事だけを見る。
//	ここが落ちたら他のE2Eを疑う前にこちらを直す

import {expect, test} from '@playwright/test';
import {countLsn, gotoSn, rafPending, sndLive, waitMes} from './snPage';

test('シナリオが起動して1行目が表示される', async ({page})=> {
	await gotoSn(page);
	await waitMes(page, 'はじめ。');
});

test('計装（__probe）が生きている', async ({page})=> {
	await gotoSn(page);

	// PixiJS の Ticker が回っているので、必ず1件以上は予約されている
	expect(await rafPending(page)).toBeGreaterThan(0);
	// document には EventMng がキー操作を張っている
	expect(await countLsn(page, {sel: 'document'})).toBeGreaterThan(0);
	// SndBuf は読み込まれているが、まだ何も再生していない
	expect(await sndLive(page)).toBe(0);
});

// Main#errScript は既定で投げる（呼び出し側が「投げる前提」で書かれている）
test('errScript は既定で投げ、isThrow=false なら投げない', async ({page})=> {
	await gotoSn(page);
	const r = await page.evaluate(()=> {
		const main = (<any>window).__sn.sys.main;	// eslint-disable-line @typescript-eslint/no-explicit-any
		const f = (isThrow?: boolean)=> {
			try {isThrow === undefined ? main.errScript('x') : main.errScript('x', isThrow); return false}
			catch {return true}
		};
		return {def: f(), no: f(false)};
	});
	expect(r).toEqual({def: true, no: false});
});
