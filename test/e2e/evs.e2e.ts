/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [event key=click|enter]（global=false）の直後の[s]で、予約が消えず発火する事の確認。
//	ReadingState.waitRsvEvent() は[s]で読み進み用（[l][p]が足した物）だけを外す。
//	以前は click・enter・arrowdown を無条件に消していて、シナリオの予約も巻き込んでいた

import {test, expect} from '@playwright/test';
import {gotoSn, mesStr, waitMes} from './snPage';

test('[event key=click]の直後の[s]で、クリックの予約が発火する', async ({page})=> {
	await gotoSn(page, 'evs');
	await waitMes(page, 'まち');
	await page.locator('#skynovel_act').click({position: {x: 100, y: 100}});
	await waitMes(page, 'ヒット');
	expect(await mesStr(page)).toContain('ヒット');
});

test('[event key=enter]の直後の[s]で、Enterの予約が発火する', async ({page})=> {
	await gotoSn(page, 'evs');
	await waitMes(page, 'まち');
	await page.keyboard.press('Enter');
	await waitMes(page, 'ヒット');
	expect(await mesStr(page)).toContain('ヒット');
});
