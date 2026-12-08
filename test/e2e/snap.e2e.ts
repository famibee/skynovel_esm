/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// ブラウザ版[snapshot]の文字の画像化（シナリオ：test/e2e/app/prj_snap/main.sn）。
//	htm2tx は文字を SVG にして画像化する

import {expect, test} from '@playwright/test';
import {gotoSn, mesStr, waitMes} from './snPage';


test('画像化に失敗しても[snapshot]は終わり、シナリオが進む', async ({page})=> {
	// 画像化に渡る SVG を壊れた画像にすり替える
	await page.addInitScript(()=> {
		const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
		// eslint-disable-next-line @typescript-eslint/unbound-method
		const set = d?.set;
		if (! set) throw new Error('src の setter がありません');
		Object.defineProperty(HTMLImageElement.prototype, 'src', {...d, set(v: string) {
			set.call(this, v.startsWith('data:image/svg+xml') ?'data:image/png;base64,AAAA' :v);
		}});
	});
	await gotoSn(page, 'snap');
	await page.evaluate(()=> {globalThis.__sn.jump('*snap')});

	await waitMes(page, 'とった。');
	expect(await mesStr(page)).toContain('とった。');
});

test('画像の保存に失敗しても[snapshot]は終わり、シナリオが進む', async ({page})=> {
	await gotoSn(page, 'snap');
	await page.evaluate(()=> {
		HTMLCanvasElement.prototype.toDataURL = ()=> {throw new Error('保存できない')};
		globalThis.__sn.jump('*snap');
	});

	await waitMes(page, 'とった。');
});
