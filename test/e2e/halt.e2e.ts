/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test} from '@playwright/test';
import {clickNext, gotoSn, jumpTo, mesStr, waitMes, waitStop} from './snPage';

// 分岐や移動を決めるタグの属性が誤っていたら、[s]と同じ停止になる。クリックでは進まず、予約は効く
for (const nm of <const>[
	's_cond', 's_amp', 'if_exp', 'if_cond', 'elsif_exp', 'else_cond',
	'jump_cond', 'call_cond', 'macro_cond', 'load_cond', 'else_noif', 'macro_dup',
	'l_cond', 'p_cond', 'wait_cond', 'wait_time', 'waitclick_cond', 'wt_cond', 'wv_nofn',
]) {
	test(`属性の誤りで停止する：${nm}`, async ({page})=> {
		await gotoSn(page, 'halt');
		await jumpTo(page, '*'+ nm, 'まつ。');
		await clickNext(page);	// ここで失敗する
		// 進まないことの確認なので、固定時間待つ
		await page.waitForTimeout(500);
		// エラー表示の帯が左上を覆うので、右下をクリックする
		await page.locator('#skynovel_act').click({position: {x: 600, y: 450}});
		await page.waitForTimeout(500);
		expect(await mesStr(page)).not.toContain('NG。');

		await page.keyboard.press('g');
		await waitMes(page, 'SUB。');
		await page.waitForTimeout(500);
		expect(await mesStr(page)).not.toContain('NG。');
	});
}

test('[page]の演じ直しに失敗したら停止し、予約は効く', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*page', 'まえ。');
	await clickNext(page);
	await waitMes(page, 'なか。');
	await waitStop(page);
	await page.evaluate(()=> {globalThis.__sn.breakPlayback()});
	await page.keyboard.press('u');
	// 進まないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);

	await page.keyboard.press('g');
	await waitMes(page, 'SUB。');
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('NG。');
});

// 別のファイルへ[jump]したら抜けたとみなし、再開位置を記録する。[return]すれば停止位置へ戻る
test('停止中のcallから別ファイルへ[jump]したら、記録できる', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*s_cond', 'まつ。');
	await clickNext(page);	// ここで失敗する
	await page.keyboard.press('j');
	await waitMes(page, 'よそ。');
	await waitStop(page);
	expect(await page.evaluate(()=> globalThis.__sn.val('save:const.sn.scriptFn'))).toBe('other');

	await waitStop(page);
	await page.locator('#skynovel_act').click({position: {x: 600, y: 450}});	// [return]で停止位置へ戻る
	// 進まないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('NG。');
});

test('しおりの復元中の通知は、復元が済んでから受ける', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*notify', 'まつ。');
	await waitStop(page);
	await page.evaluate(()=> {globalThis.__sn.holdPlayback()});
	await clickNext(page);	// [load]の復元が止まる
	await page.emulateMedia({colorScheme: 'dark'});
	// 復元中には実行しないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('DARK。');

	await page.evaluate(()=> {globalThis.__sn.releasePlayback()});
	await waitMes(page, 'DARK。');
});

test('[if]の中から呼んだ先で取ったしおりを読んでも、[endif]を越えられる', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*ifsave', 'あと。');
	await waitStop(page);
	await page.keyboard.press('m');	// [load]
	// 読み込みが済むまで、固定時間待つ
	await page.waitForTimeout(1000);
	await clickNext(page);
	await waitMes(page, 'おわり。');
});

test('抜ける[jump]が一度失敗しても、飛び直せば記録できる', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*s_cond', 'まつ。');
	await clickNext(page);	// ここで失敗する
	await page.keyboard.press('b');	// 呼び先から、無いラベルへ抜ける
	await expect(page.locator('body')).toContainText('*typo');
	await waitStop(page);
	await page.keyboard.press('n');
	await waitMes(page, 'よそ２。');
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('save:const.sn.scriptFn'))).toBe('other');
});

test('[pop_stack]の後は、呼び先で開いた[if]をしおりの呼び元の分にしない', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*popif', 'とった。');
	const aIfStk = await page.evaluate(()=> (<{aIfStk: number[]}>globalThis.__sn.sys.data.mark['3']).aIfStk);
	expect(aIfStk).toEqual([-1]);
});

test('予約のjumpが失敗しても、ローカル予約は残る', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*evjump', 'まつ。');
	await waitStop(page);
	await page.keyboard.press('x');	// 無いラベル
	await expect(page.locator('body')).toContainText('*nothing');
	await waitStop(page);
	await page.keyboard.press('w');
	await waitMes(page, 'SUB。');
});

test('改ページを記録しても、保存済みのしおりの履歴は消えない', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*slog', 'ろぐ。');
	await waitStop(page);
	await clickNext(page);
	await waitMes(page, 'つぎ。');
	await waitStop(page);
	expect(await page.evaluate(()=> (<{hSave: {[nm: string]: string}}>globalThis.__sn.sys.data.mark['4']).hSave['const.sn.sLog'])).toContain('ろ');
});

test('続けて別のスロットへ保存しても、前のスロットは変わらない', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*twosave', 'ほぞん。');
	expect(await page.evaluate(()=> (<{json: {text: string}}>globalThis.__sn.sys.data.mark['5']).json.text)).toBe('A');
});

test('[マクロ *]は、呼び出し元の予約を戻さない', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*star', 'なか。');
	await waitStop(page);
	await page.keyboard.press('w');
	// 進まないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('SUB。');
});

test('正規表現の記号を含むマクロ名を定義できる', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*rgx', 'てすと。');
});

test('slot0が無くても[reload_script]できる', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*noslot', 'よみなおし。');
});

test('シナリオの復号に失敗したら、実行せず停止する', async ({page})=> {
	await gotoSn(page, 'halt');
	await page.evaluate(()=> {
		(<{dec: ()=> Promise<never>}><unknown>globalThis.__sn.sys).dec = ()=> Promise.reject(new Error('fail_dec'));
		globalThis.__sn.jump('*start', 'other');
	});
	await expect(page.locator('body')).toContainText('fail_dec');
	// 進まないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('よそ。');
});

test('[reload_script]の後は、[dump_script]へ読み直した本文を送る', async ({page})=> {
	await gotoSn(page, 'halt');
	await page.evaluate(()=> {
		const a: string[] = [];
		Object.assign(globalThis, {__aDump: a, __dump: (t: string)=> a.push(t)});
	});
	// 読み直しの時だけ中身を変える
	await page.route('**/prj_halt/main.sn*', async route=> {
		const res = await route.fetch();
		await route.fulfill({response: res, body: await res.text() +'\n; CHANGED\n'});
	});
	await jumpTo(page, '*dump', 'よみなおし。');
	await expect.poll(()=> page.evaluate(()=> (<{__aDump: string[]}><unknown>globalThis).__aDump.at(-1))).toContain('; CHANGED');
});

test('停止中のcallの入れ子から別ファイルへ抜けたら、移った先の位置を記録する', async ({page})=> {
	await gotoSn(page, 'halt');
	await jumpTo(page, '*nest', 'まつ。');
	await clickNext(page);	// ここで失敗する
	await page.keyboard.press('w');
	await waitMes(page, 'とおい。');
	const mark = (place: string)=> page.evaluate(p=> <{hSave: {[nm: string]: unknown}, aIfStk: number[]}>globalThis.__sn.sys.data.mark[p], place);
	const m7 = await mark('7');
	expect(m7.hSave['const.sn.scriptFn']).toBe('other');
	expect(m7.aIfStk).toEqual([-1]);
	// *nestfar は抜けた後の[call]の中なので、呼び元（other）を記録する
	expect((await mark('8')).hSave['const.sn.scriptFn']).toBe('other');
});
for (const [nm, label, mark] of <const>[
	['同じファイル内の[jump]で抜けた先', '*floor_same', 'ぬけた。'],
	['停止中のcallの中', '*floor_sub', 'なか。'],
	['抜けて1段戻った先', '*floor_ret', 'なか。'],
]) {
	test(`停止をまたぐしおりを読み込める：${nm}`, async ({page})=> {
		const aLog: string[] = [];
		page.on('console', m=> aLog.push(m.text()));
		await gotoSn(page, 'halt');
		await jumpTo(page, label, 'まつ。');
		await clickNext(page);	// ここで失敗する
		await page.keyboard.press('w');
		await waitMes(page, mark);
		if (mark === 'なか。') {
			await waitStop(page);
			// [return]で停止位置へ戻る。エラー表示の帯が左上を覆うので、右下をクリックする
			await page.locator('#skynovel_act').click({position: {x: 600, y: 450}});
			// 進まないことの確認なので、固定時間待つ
			await page.waitForTimeout(500);
		}
		expect(await mesStr(page)).not.toContain('NG。');
		expect(aLog.filter(v=> v.includes('呼び出し元がありません') || v.includes('スタックが空'))).toEqual([]);
	});
}
