/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test} from '@playwright/test';
import {clickNext, gotoSn, mesStr, val, waitMes, waitStop} from './snPage';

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
	// 定義元を読み直しても、セーブポイントは動かない
	await waitMes(page, 'OKidx。');
});

// 定義が消えていたら停止する。書き換わったファイルの古い位置からは実行しない
test('[reload_script] 後にマクロ定義が消えていたら、そこで停止する', async ({page})=> {
	let edited = false;
	await page.route(/prj_reload_macro\/def\.sn/, route=> edited
		?route.fulfill({body: '[trace text=a]\nはしった。\n[s]\n'})
		:route.continue());
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	edited = true;
	await clickNext(page);
	await expect.poll(()=> errs.join('\n')).toContain('マクロ[m]の定義が見つかりません');
	// 停止中にイベントのサブルーチンを呼んで戻っても、停止したまま
	await page.keyboard.press('g');
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('tmp:cached'))).toBeTruthy();
	// 実行が続かないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(await mesStr(page)).not.toContain('はしった。');
});

// 読み込んだ先にラベルが無くても、そこで停止する
test('未読込のファイルに無いラベルへの[jump]は、そこで停止する', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*nolabel')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	// 実行が続かないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(await mesStr(page)).not.toContain('はしった。');
});

// 定義元が読み込み済みでも、定義が消えていたら停止する
test('読み込み済みの定義元からマクロが消えていたら、後から再開しても進まない', async ({page})=> {
	let edited = false;
	await page.route(/prj_reload_macro\/def\.sn/, route=> edited
		?route.fulfill({body: '[trace text=a]\nはしった。\n[return]\n*nop\n[return]\n'})
		:route.continue());
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	edited = true;
	await page.keyboard.press('c');
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('tmp:cached'))).toBeTruthy();
	await clickNext(page);
	await expect.poll(()=> errs.join('\n')).toContain('マクロ[m]の定義が見つかりません');
	// イベントやトゥイーンの完了で再開した場合
	await page.evaluate(()=> {globalThis.__sn.resume()});
	// 実行が続かないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(await mesStr(page)).not.toContain('はしった。');
});

// 呼べなかったサブルーチンの戻り先は残さない（残るとセーブポイントが呼び出し元のままになる）
for (const [label, errMes] of <[string, string][]>[
	['*call_nolabel', '*nothing'],
	['*call_nolabel_file', '*nothing'],
	['*call_badlabel', 'labelは*で始まります'],
]) {
	test(`無いラベルへの[call]で停止した後は、戻り先が残らない ${label}`, async ({page})=> {
		const errs: string[] = [];
		page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

		await gotoSn(page, 'reload_macro');
		await waitMes(page, 'まえ。');
		await page.evaluate(label=> {globalThis.__sn.jump(label)}, label);
		await expect.poll(()=> errs.join('\n')).toContain(errMes);
		// 別ファイルで停止した場合もあるので、ファイル名も指定して戻る
		await page.evaluate(()=> {globalThis.__sn.jump('*ret', 'main')});
		await expect.poll(()=> errs.join('\n')).toContain('スタックが空です');
	});
}

// 読み込み済みのファイルでも、無いラベルなら停止する
test('読み込み済みのファイルに無いラベルへの[jump]は、後から再開しても進まない', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*nolabel_cached')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	const len = errs.length;
	// 何度再開しても同じ
	for (let i=0; i<3; ++i) await page.evaluate(()=> {globalThis.__sn.resume()});
	// 先頭から実行し直さない（定義済みのレイヤなどでエラーになる）ことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(errs.slice(len)).toEqual([]);
});

// 無いファイルでも停止する
test('無いファイルへの[jump]は、後から再開しても進まない', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*nofile')});
	await expect.poll(()=> errs.join('\n')).toContain('nofile');
	const len = errs.length;
	await page.evaluate(()=> {globalThis.__sn.resume()});
	// 先頭から実行し直さないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(errs.slice(len)).toEqual([]);
	// シナリオのタグで失敗した時も、表示は1回
	expect(errs.filter(v=> v.includes('nofile'))).toHaveLength(1);
});

// ラベル名の書き誤りでも停止する
test('ラベル名に * が無い[jump]は、そこで停止する', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*badjump')});
	await expect.poll(()=> errs.join('\n')).toContain('labelは*で始まります');
	await expect(page.evaluate(()=> {globalThis.__sn.jump('**after')})).rejects.toThrow('停止中は無名ラベルへ飛べません');
});

// [load]で飛び先の指定が誤っていた時も停止する
test('無いファイルを指定した[load]は、そこで停止する', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*load_nofile')});
	await expect.poll(()=> errs.join('\n')).toContain('nofile');
	await expect(page.evaluate(()=> {globalThis.__sn.jump('**after')})).rejects.toThrow('停止中は無名ラベルへ飛べません');
});

// クリックの直後に[load]が失敗しても、[s]で止まって予約イベントを受ける
test('クリック直後の[load]が失敗して停止しても、イベントは効く', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*click_load_nofile')});
	await waitMes(page, 'まつ。');
	await clickNext(page);
	await expect.poll(()=> errs.join('\n')).toContain('nofile');
	await page.keyboard.press('h');
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('tmp:cached'))).toBeTruthy();
});

// 読めなかったファイルは、イベントから戻る時に読み直さない
test('読めないファイルで停止した後にイベントから戻っても、同じエラーを繰り返さない', async ({page})=> {
	await page.route(/prj_reload_macro\/nolabel\.sn/, route=> route.fulfill({body: '[lay'}));
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*nolabel')});
	await expect.poll(()=> errs.join('\n')).toContain('閉じていません');
	const len = errs.length;
	await page.keyboard.press('h');
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('tmp:cached'))).toBeTruthy();
	// 読み直さないことの確認なので、固定時間待つ
	await page.waitForTimeout(1500);
	expect(errs.slice(len)).toEqual([]);
});

// 停止中は無名ラベルを探さない（先頭より前へ探し続けて固まらない）
test('停止中の無名ラベルへの[jump]は、固まらずにエラーになる', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*nolabel_cached')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	// 直接呼ぶので、例外は呼び出し元へ返る
	await expect(page.evaluate(()=> {globalThis.__sn.jump('**after')})).rejects.toThrow('停止中は無名ラベルへ飛べません');
});

// 飛び先が無かった時は、その位置をセーブポイントにしない
test('無いラベルで停止した後に保存して読み直しても、飛び先の冒頭は実行しない', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*nolabel')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	await page.keyboard.press('r');
	await waitMes(page, 'OKidx。');
	expect(await mesStr(page)).not.toContain('はしった。');
});

// [load]の呼び出し先がマクロで保存先ファイルを読み直しても、戻った所がセーブポイントになる
test('[load label=]の呼び出し先でマクロを呼んでも、戻った所を記録する', async ({page})=> {
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*load_macro')});
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('save:flag'))).toBeTruthy();
	await waitStop(page);
	await page.evaluate(()=> {globalThis.__sn.jump('*reload_flag')});
	await waitMes(page, 'FLAG');
	expect(await mesStr(page)).toContain('FLAGOK。');
});

// マクロの定義元を読み込んでいる間に割り込んだジャンプは、定義の位置を探し直さない
test('読み込み中に割り込んだジャンプは、マクロ定義を探さない', async ({page})=> {
	let hold = false;
	let release: (()=> Promise<void>) | undefined;
	await page.route(/prj_reload_macro\/def\.sn/, route=> {
		if (! hold) return route.continue();
		release = ()=> route.continue();
		return Promise.resolve();
	});
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	hold = true;
	await clickNext(page);	// [reload_script]後の[m]で def.sn を読み直す
	await expect.poll(()=> release).toBeDefined();
	await page.evaluate(()=> {globalThis.__sn.jump('*interrupt')});
	await waitMes(page, 'わりこみ。');
	// 後から済んだ読み込みは、割り込み側の指定を使わない
	await release?.();
	await page.waitForTimeout(1000);
	expect(errs).toEqual([]);
});

// 保存先と同じファイルを呼んだ場合、途中のマクロ終了ではなく、最後の[return]で記録する
test('[load label=]で保存先と同じファイルを呼んでも、最後に戻った所を記録する', async ({page})=> {
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*load_same')});
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('save:flag'))).toBe(2);
	await waitStop(page);
	await page.evaluate(()=> {globalThis.__sn.jump('*reload_flag')});
	await waitMes(page, 'FLAG');
	expect(await mesStr(page)).toContain('FLAGSAME。');
});

// [call]の飛び先の指定が誤っていた時も停止する
test('無いファイルへの[call]は、後から再開しても進まない', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*call_nofile')});
	await expect.poll(()=> errs.join('\n')).toContain('nofile');
	await page.evaluate(()=> {globalThis.__sn.resume()});
	// 次の行へ流れないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(await mesStr(page)).not.toContain('NGcall。');
});

// 読み込み中の通知（'sn:'）は、済んでから受ける
test('読み込み中にダークモードが切り替わったら、読み込んだ後で飛ぶ', async ({page})=> {
	let hold = false;
	let release: (()=> Promise<void>) | undefined;
	await page.route(/prj_reload_macro\/def\.sn/, route=> {
		if (! hold) return route.continue();
		release = ()=> route.continue();
		return Promise.resolve();
	});
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await page.emulateMedia({colorScheme: 'light'});
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	hold = true;
	await clickNext(page);
	await expect.poll(()=> release).toBeDefined();
	await page.emulateMedia({colorScheme: 'dark'});
	// 読み込み中は飛ばないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('わりこみ。');
	await release?.();
	await waitMes(page, 'わりこみ。');
	expect(errs).toEqual([]);
});

// 通知（'sn:'）は、文字の出現中でも瞬時表示に使わず実行する
test('文字の出現中にダークモードが切り替わっても飛ぶ', async ({page})=> {
	await page.emulateMedia({colorScheme: 'light'});
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*slow')});
	await waitMes(page, 'ゆっくり');
	await page.emulateMedia({colorScheme: 'dark'});
	await waitMes(page, 'わりこみ。');
});

// [load]の指定の誤りは、1回だけ表示する
test('ラベル名に * が無い[load]は、エラーを1回だけ出す', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*load_badlabel')});
	await expect.poll(()=> errs.join('\n')).toContain('labelは*で始まります');
	// 2回目が出ないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect(errs.filter(v=> v.includes('labelは*で始まります'))).toHaveLength(1);
});

// クリックの直後に飛び先の誤りで停止しても、[s]で止まって予約イベントを受ける
for (const [label, errMes] of <[string, string][]>[
	['*click_nolabel', '*nothing'],
	['*click_badlabel', 'labelは*で始まります'],
	['*click_call_nofile', 'nofile'],
]) {
	test(`クリック直後の飛び先の誤りで停止しても、イベントは効く ${label}`, async ({page})=> {
		const errs: string[] = [];
		page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

		await gotoSn(page, 'reload_macro');
		await waitMes(page, 'まえ。');
		await clickNext(page);
		await waitMes(page, 'OKidx。');
		await page.evaluate(label=> {globalThis.__sn.jump(label)}, label);
		await waitMes(page, 'まつ。');
		await clickNext(page);
		await expect.poll(()=> errs.join('\n')).toContain(errMes);
		await page.keyboard.press('h');
		await expect.poll(()=> page.evaluate(()=> globalThis.__sn.val('tmp:cached'))).toBeTruthy();
	});
}

// イベントから呼んで失敗した時は、受ける所が無いので、停止する側で表示する
test('イベントで無いファイルを[call]しても、エラーを表示する', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*reg_event_nofile')});
	await waitMes(page, 'よやく。');
	await waitStop(page);
	await page.keyboard.press('n');
	await expect.poll(()=> errs.join('\n')).toContain('nofile');
});

// [load]の指定の誤りは、保存先でなく[load]を書いた側の位置で表示する
test('別のファイルに書いた[load]の指定の誤りは、書いた側を表示する', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*badload', 'sub')});
	await expect.poll(()=> errs.join('\n')).toContain('labelは*で始まります');
	expect(errs.join('\n')).toContain('(fn:sub ');
	expect(errs.join('\n')).not.toContain('(fn:main ');
});

// 呼び出し先で停止した後でも、イベントから呼んだサブルーチンは記録する（読み込んで[return]すると停止する）
test('呼び出し先で停止した後でも、予約で呼んだサブルーチンの[record_place]は効く', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	const idx = await val(page, 'save:const.sn.scriptIdx');
	await page.evaluate(()=> {globalThis.__sn.jump('*call_halt')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	await page.keyboard.press('j');
	await expect.poll(()=> val(page, 'tmp:rec')).toBeTruthy();
	expect(await val(page, 'save:const.sn.scriptIdx')).not.toBe(idx);
	expect(await val(page, 'save:const.sn.haltFloor')).toBe(true);
});

// 停止中に呼んだサブルーチンを[pop_stack]して抜ければ、また記録できる
test('停止から[pop_stack]と[jump]で抜けた後の[record_place]は効く', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	const idx = await val(page, 'save:const.sn.scriptIdx');
	await page.evaluate(()=> {globalThis.__sn.jump('*nolabel_cached')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	await page.keyboard.press('k');
	await expect.poll(()=> val(page, 'tmp:rec2')).toBeTruthy();
	expect(await val(page, 'save:const.sn.scriptIdx')).not.toBe(idx);
});

// 呼び出し先が保存先を読み直さない場合は、戻る時の読み込みで記録する
test('[load label=]の呼び出し先から戻って保存先を読み込んだ所を記録する', async ({page})=> {
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*load_sub')});
	await expect.poll(()=> val(page, 'save:flag')).toBe(1);
	await waitStop(page);
	await page.evaluate(()=> {globalThis.__sn.jump('*reload_flag')});
	await waitMes(page, 'FLAG');
	expect(await mesStr(page)).toContain('FLAGOK。');
});

// url の予約を何度押しても、読み出し位置は待ちのタグより前へ戻らない
test('待ちの間に url の予約を何度押しても、前のタグを実行し直さない', async ({page})=> {
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.open = ()=> null});
	await page.evaluate(()=> {globalThis.__sn.jump('*url_wait')});
	await waitMes(page, 'まつ。');
	await waitStop(page);
	for (let i=0; i<6; ++i) await page.keyboard.press('u');
	await clickNext(page);	// 戻した[p]を実行し直す
	await clickNext(page);
	await expect.poll(()=> val(page, 'tmp:after')).toBeTruthy();
	expect(Number(await val(page, 'tmp:pass'))).toBe(1);
	expect(await mesStr(page)).not.toContain('まつ。まつ。');
});

// 読み直したファイルの、通っていない所にある呼び出し元も行番号を表示する
test('読み直した保存先の呼び出し元も、[dump_stack]で行番号が出る', async ({page})=> {
	const logs: string[] = [];
	page.on('console', m=> {logs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*load_macro')});
	await expect.poll(()=> logs.filter(v=> v.includes('つ前のコール元')).length).toBeGreaterThan(1);
	expect(logs.join('\n')).not.toContain('line:undefined');
	// 本文が改行で始まる[let_ml]より後ろでも、ファイルの行数を超えない
	const aLn = [...logs.join('\n').matchAll(/line:(\d+)/g)].map(m=> Number(m[1]));
	expect(Math.max(...aLn)).toBeLessThan(300);
});

// url の予約で戻した位置を、続けて押した call の予約でさらに戻さない
test('url の予約の後に call の予約を押しても、待ちの前の文字を出し直さない', async ({page})=> {
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.open = ()=> null});
	await page.evaluate(()=> {globalThis.__sn.jump('*url_wait')});
	await waitMes(page, 'まつ。');
	await waitStop(page);
	await page.keyboard.press('u');
	await page.keyboard.press('h');
	await expect.poll(()=> val(page, 'tmp:cached')).toBeTruthy();
	await waitStop(page);
	expect(await mesStr(page)).not.toContain('まつ。まつ。');
});

// 待ちの間の url の予約は、読み出し位置を戻さない
test('[wait]の間に url の予約を押しても、同じ[wait]を待ち直さない', async ({page})=> {
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.open = ()=> null});
	await page.evaluate(()=> {globalThis.__sn.jump('*url_in_wait')});
	await waitMes(page, 'まつ。');
	await page.waitForTimeout(500);
	await page.keyboard.press('u');
	// 待ち直すと、さらに4秒かかる
	await expect.poll(()=> val(page, 'tmp:waited'), {timeout: 6000}).toBeTruthy();
});

// 停止中のページ履歴は、呼び出し先で停止した後にイベントで呼んだ先でも増やさない
test('呼び出し先で停止した後は、ページ履歴を記録しない', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*page')});
	await waitMes(page, 'まえの頁。');
	await waitStop(page);
	const log = await val(page, 'sys:const.sn.aPageLog');
	expect(log).not.toBe('[]');	// 停止する前は記録する
	await clickNext(page);
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	await page.keyboard.press('q');
	await waitMes(page, 'よびさき。');
	await waitStop(page);
	expect(await val(page, 'sys:const.sn.aPageLog')).toBe(log);
});

// 読めなかったファイルの分として、前のファイルの内容を送らない
test('読めないファイルで停止した時、[dump_script]へ前の内容を送らない', async ({page})=> {
	await page.route(/prj_reload_macro\/nolabel\.sn/, route=> route.fulfill({body: '[lay'}));
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {
		const g = <{aDump?: string[], snDumpSet?: (t: string)=> void, snDumpBreak?: ()=> void}><unknown>globalThis;
		g.aDump = [];
		g.snDumpSet = t=> {g.aDump?.push(t)};
		g.snDumpBreak = ()=> { /* empty */ };
		globalThis.__sn.jump('*dump');
	});
	const aDump = ()=> page.evaluate(()=> (<{aDump: string[]}><unknown>globalThis).aDump);
	await waitMes(page, 'まつ。');
	await waitStop(page);
	const len = (await aDump()).length;
	expect(len).toBeGreaterThan(0);
	await clickNext(page);
	await expect.poll(()=> errs.join('\n')).toContain('nolabel');
	// 読み込み中は前の内容が届くこともあるが、最後は読めなかったファイルの仮のスクリプトになる
	await expect.poll(async ()=> (await aDump()).at(-1)).toBe('[s]');
	// 後から戻らないことの確認なので、固定時間待つ
	await page.waitForTimeout(1000);
	expect((await aDump()).at(-1)).toBe('[s]');
});

// [return]の飛び先の誤りは、位置を書き換える前に表示するので該当行が出る
test('[return fn=]の書き誤りは、該当行を表示する', async ({page})=> {
	const logs: string[] = [];
	page.on('console', m=> {logs.push(m.text())});

	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*ret_nofile')});
	await expect.poll(()=> logs.join('\n')).toContain('Error line');
	expect(logs.join('\n')).toContain('nofile');
	expect(logs.join('\n')).not.toContain('from 0 rows before');
});

// 読み込み中に同じ通知が何度来ても、済んでから1回だけ受ける
test('読み込み中の同じ通知は、まとめて1回実行する', async ({page})=> {
	let release: (()=> Promise<void>) | undefined;
	await page.route(/prj_reload_macro\/nolabel\.sn/, route=> {
		release = ()=> route.fulfill({body: '*wait\nよみこんだ。\n[s]\n'});
		return Promise.resolve();
	});

	await page.emulateMedia({colorScheme: 'light'});
	await gotoSn(page, 'reload_macro');
	await waitMes(page, 'まえ。');
	await page.evaluate(()=> {globalThis.__sn.jump('*dark')});
	await expect.poll(()=> release).toBeDefined();
	for (const colorScheme of <const>['dark', 'light', 'dark']) {
		await page.emulateMedia({colorScheme});
		await page.waitForTimeout(100);
	}
	expect(await val(page, 'tmp:dark')).toBe(0);
	await release?.();
	await waitMes(page, 'よみこんだ。');
	await expect.poll(()=> val(page, 'tmp:dark')).toBe(1);
	// 2回目が実行されないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect(await val(page, 'tmp:dark')).toBe(1);
});
