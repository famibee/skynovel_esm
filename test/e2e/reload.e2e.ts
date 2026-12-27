/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test} from '@playwright/test';
import {clickNext, gotoSn, mesStr, waitMes} from './snPage';

// 読み込み済みの派生ファイルは、基本の言語へ戻しても[reload_script]で読み直す
test('[reload_script] は言語を戻すと基本のスクリプトを読み直す', async ({page})=> {
	await gotoSn(page, 'reload');
	await waitMes(page, 'English.');
	await clickNext(page);
	await waitMes(page, 'にほんご。');
});

// マクロの定義元が書き換わったら、[reload_script]の後の呼び出しは定義の位置を探し直す
test('[reload_script] は書き換わったマクロ定義の位置を探し直す', async ({page})=> {
	let edited = false;
	await page.route(/prj_reload_macro\/def\.sn/, route=> edited
		?route.fulfill({body: '[trace text=a]\n[trace text=b]\nずれ。\n[macro name=m]\nあと。\n[endmacro]\n[return]\n'})
		:route.continue());

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	edited = true;
	await clickNext(page);
	await waitMes(page, 'あと。');
	expect(await mesStr(page)).not.toContain('ずれ。');
});
