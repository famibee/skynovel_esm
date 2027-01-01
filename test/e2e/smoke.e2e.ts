/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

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
		// 計装（__sn）の最小の型。page.evaluate の中なのでテスト側の型は渡せない
		const {main} = (<{__sn: {sys: {main: {errScript(mes: string, isThrow?: boolean): void}}}}><unknown>window).__sn.sys;
		const f = (isThrow?: boolean)=> {
			try {
				if (isThrow === undefined) main.errScript('x'); else main.errScript('x', isThrow);
				return false;
			}
			catch {return true}
		};
		return {def: f(), no: f(false)};
	});
	expect(r).toEqual({def: true, no: false});
});

// 受けた側が「表示済み」と区別できる Error を投げる。文字列にすると本文だけになる
test('errScript が投げる物は Error で、String() は本文', async ({page})=> {
	await gotoSn(page);
	const r = await page.evaluate(()=> {
		try {globalThis.__sn.sys.main?.errScript('x')}
		catch (e) {return {isError: e instanceof Error, str: String(e)}}
		return undefined;
	});
	expect(r).toEqual({isError: true, str: 'x'});
});
