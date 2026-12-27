/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test, type Page} from '@playwright/test';
import {clickNext, gotoSn, mesStr, sndBufList, waitMes, waitStop} from './snPage';

// 履歴に入っている本文（タグを除く）
const log = async (page: Page)=> page.evaluate(()=> String(globalThis.__sn.val('const.sn.log.json')));

test('読み戻りから戻っても、履歴が残る', async ({page})=> {
	await gotoSn(page, 'page');
	await waitMes(page, 'いち。');
	await clickNext(page);
	await waitMes(page, 'に。');
	await clickNext(page);
	await waitMes(page, 'さん。');
	await waitStop(page);
	const before = await log(page);

	await page.keyboard.press('b');
	// 読み戻り中は isWait が立たないので、履歴の件数で待つ
	await expect.poll(async ()=> (<unknown[]>JSON.parse(await log(page))).length).toBe(2);
	await page.keyboard.press('e');
	await waitMes(page, 'さん。');
	await waitStop(page);
	expect(await log(page)).toBe(before);
});

// 本文だけの並び。ルビと文字を囲むタグは除く
const texts = async (page: Page)=> (<{text: string}[]>JSON.parse(await log(page)))
	.map(v=> v.text.replace(/<rt>.*?<\/rt>|<[^>]+>/g, '')).filter(Boolean).join('|');

// 本文の無い停止点、記録が最初の1回だけ、同じ位置を何度も通る、の形
const A_CASE: [nm: string, body: string, stops: number, cntBack: number][] = [
	['本文の無い停止点', '[record_place]\nあ[p][er]\n[record_place]\nい[p][er]\n[record_place]\n[p]\n', 2, 1],
	['記録が一度だけ', '[record_place]\nあ[p][er]\nい[p][er]\nう[p]\n', 2, 1],
	['同じ位置の繰り返し', '[record_place]\nあ[p][er]\n[let name=tmp:i text=0]\n*hub\n[record_place]\nは[p][er]\n&tmp:i = tmp:i + 1\n[jump label=*hub cond="tmp:i < 3"]\n[record_place]\nん[p]\n', 4, 2],
	['上限と同じ本文', 'XbXdXfXhX'.split('').map(c=> `[record_place]\n${c}[p][er]\n`).join(''), 8, 3],
	['行の途中の記録', '[record_place]\nあ[p][er]\n[record_place]\nし[l]\n[record_place]\nて[p]\n', 2, 1],
];
for (const [nm, body, stops, cntBack] of A_CASE) {
	test(`読み戻りを往復しても、履歴は欠けも重複もしない（${nm}）`, async ({page})=> {
		await page.route(/prj_page\/main\.sn/, route=> route.fulfill({body: `[add_lay layer=base class=grp]
[add_lay layer=mes class=txt]
[current layer=mes]
&save:sn.doRecLog = true
[event key=b label=*prev call=true global=true]
[event key=e label=*exit call=true global=true]
${body}[s]
*prev
[page to=prev]
[return]
*exit
[page to=exit]
[return]
`}));
		if (nm === '上限と同じ本文') await page.route(/prj_page\/prj\.json/, async route=> {
			const o = <{log: {max_len: number}}>await (await route.fetch()).json();
			o.log.max_len = 5;
			await route.fulfill({json: o});
		});
		await gotoSn(page, 'page');
		for (let i=0; i<stops; ++i) await clickNext(page);
		await waitStop(page);
		const before = await texts(page);

		for (let n=0; n<2; ++n) {
			for (let i=0; i<cntBack; ++i) {
				await page.keyboard.press('b');
				await page.waitForTimeout(500);
			}
			await page.keyboard.press('e');
			await page.waitForTimeout(500);
			await waitStop(page);
			const after = await texts(page);
			if (nm === '記録が一度だけ') expect(before.startsWith(after)).toBe(true);	// 記録位置まで戻る
			// 行の途中で記録した所は、セーブ・ロードと同じく項目が分かれる
			else if (nm === '行の途中の記録') expect(after.replaceAll('|', '')).toBe(before.replaceAll('|', ''));
			else expect(after).toBe(before);
		}
		if (nm !== '記録が一度だけ') return;

		// 読み進めても重複しない
		for (let i=0; i<stops; ++i) await clickNext(page);
		await waitStop(page);
		expect(await texts(page)).toBe(before);
	});
}

test('読み戻り先の[s]から別の枝へ進んでも、次の読み戻りで前の枝の履歴にならない', async ({page})=> {
	await page.route(/prj_page\/main\.sn/, route=> route.fulfill({body: `[add_lay layer=base class=grp]
[add_lay layer=mes class=txt]
[current layer=mes]
&save:sn.doRecLog = true
[event key=b label=*prev call=true global=true]
[event key=e label=*exit call=true global=true]
[record_place]
あ[p][er]
*sel
[record_place]
[event key=x label=*x]
[event key=y label=*y]
選[s]
*x
[er]
[record_place]
エ[p][er]
[jump label=*end]
*y
[er]
[record_place]
ワ[p][er]
[record_place]
ヲ[p][er]
[record_place]
ヌ[p]
[s]
*end
[record_place]
ん[p][er]
[record_place]
ず[p]
[s]
*prev
[page to=prev]
[return]
*exit
[page to=exit]
[return]
`}));
	const key = async (k: string)=> {
		await page.keyboard.press(k);
		await page.waitForTimeout(500);
	};
	await gotoSn(page, 'page');
	await clickNext(page);
	await waitMes(page, '選');
	await key('x');
	await waitStop(page);
	await clickNext(page);
	await waitMes(page, 'ん');
	await clickNext(page);
	await waitMes(page, 'ず');
	// 選択肢まで戻って、別の枝へ
	for (let i=0; i<6 && ! (await mesStr(page)).includes('選'); ++i) await key('b');
	await waitMes(page, '選');
	await key('y');
	await waitStop(page);
	await clickNext(page);
	await waitMes(page, 'ヲ');
	await clickNext(page);
	await waitMes(page, 'ヌ');
	await waitStop(page);
	const before = await texts(page);
	await key('b');
	await key('e');
	await waitStop(page);
	expect(await texts(page)).toBe(before);
});

test('行の途中で記録して[s]で止まるページまで戻り、もう一度戻っても、先の履歴が欠けない', async ({page})=> {
	await page.route(/prj_page\/main\.sn/, route=> route.fulfill({body: `[add_lay layer=base class=grp]
[add_lay layer=mes class=txt]
[current layer=mes]
&save:sn.doRecLog = true
[event key=b label=*prev call=true global=true]
[event key=e label=*exit call=true global=true]
[record_place]
あ[p][er]
[record_place]
し[l]
[record_place]
[event key=x label=*x]
選[s]
*x
[er]
[record_place]
エ[p][er]
[record_place]
ず[p]
[s]
*prev
[page to=prev]
[return]
*exit
[page to=exit]
[return]
`}));
	const key = async (k: string)=> {
		await page.keyboard.press(k);
		await page.waitForTimeout(500);
	};
	await gotoSn(page, 'page');
	await clickNext(page);
	await clickNext(page);
	await waitMes(page, '選');
	await key('x');
	await waitMes(page, 'エ');
	await clickNext(page);
	await waitMes(page, 'ず');
	await waitStop(page);
	const before = (await texts(page)).replaceAll('|', '');
	for (let i=0; i<6 && ! (await mesStr(page)).includes('選'); ++i) await key('b');
	await waitMes(page, '選');
	await key('b');
	await key('e');
	await waitStop(page);
	expect((await texts(page)).replaceAll('|', '')).toBe(before);
});

test('読み戻り先の[s]から[reset_rec]した後は、次の読み戻りで消した履歴が戻らない', async ({page})=> {
	await page.route(/prj_page\/main\.sn/, route=> route.fulfill({body: `[add_lay layer=base class=grp]
[add_lay layer=mes class=txt]
[current layer=mes]
&save:sn.doRecLog = true
[event key=b label=*prev call=true global=true]
[event key=e label=*exit call=true global=true]
[record_place]
あ[p][er]
[record_place]
[event key=x label=*x]
[event key=y label=*y]
選[s]
*x
[er]
[record_place]
エ[p][er]
[record_place]
ず[p]
[s]
*y
[er]
[reset_rec]
[s]
*prev
[page to=prev]
[return]
*exit
[page to=exit]
[return]
`}));
	const key = async (k: string)=> {
		await page.keyboard.press(k);
		await page.waitForTimeout(500);
	};
	await gotoSn(page, 'page');
	await clickNext(page);
	await waitMes(page, '選');
	await key('x');
	await waitMes(page, 'エ');
	await clickNext(page);
	await waitMes(page, 'ず');
	for (let i=0; i<6 && ! (await mesStr(page)).includes('選'); ++i) await key('b');
	await waitMes(page, '選');
	await key('y');
	expect(await texts(page)).toBe('');
	// 戻った先は演じ直すページの本文だけ。抜けた後も、消した「あ」は戻らない
	await key('b');
	expect(await texts(page)).not.toContain('あ');
	await key('e');
	expect(await texts(page)).not.toContain('あ');
});
test('BGMのフェードアウト中に読み戻っても、BGMは鳴り続ける', async ({page})=> {
	await page.route(/prj_page\/path\.json/, route=> route.fulfill({json: {
		main: {':cnt': 1, sn: 'main.sn'},
		snd	: {':cnt': 1, mp3: 'snd.mp3'},
	}}));
	await page.route(/prj_page\/snd\.mp3/, route=> route.fulfill({path: 'test/e2e/app/prj_sound/snd.mp3'}));
	await page.route(/prj_page\/main\.sn/, route=> route.fulfill({body: `[add_lay layer=base class=grp]
[add_lay layer=mes class=txt]
[current layer=mes]
&save:sn.doRecLog = true
[event key=b label=*prev call=true global=true]
[playbgm fn=snd volume=0.8]
[record_place]
一[p][er]
[record_place]
二[p]
[fadeoutbgm time=2000]
[s]
*prev
[page to=prev]
[return]
`}));
	await gotoSn(page, 'page');
	await clickNext(page);
	await waitMes(page, '二');
	await clickNext(page);	// [s]まで進む
	await waitStop(page);
	await page.keyboard.press('b');
	await page.waitForTimeout(2500);	// フェードの長さより長く

	const a = await sndBufList(page);
	expect(a.length).toBe(1);
	expect(a[0]?.volume).toBeCloseTo(0.8, 3);
});
