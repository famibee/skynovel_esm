/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 入力まわりの不具合の回帰確認（分家 bluesnovel 677b43d で直した問題の本家版）

import {test, expect, type Page} from '@playwright/test';
import {gotoSn, jump, jumpTo, mesStr, raf2, val, waitMes, waitStop} from './snPage';
import {must} from '../must';

async function start(page: Page, label: string) {
	await gotoSn(page, 'input');
	await jump(page, label);
	await waitStop(page);
}

// 範囲外へ出ないことの確認用。少し待ってから本文を見る
async function stays(page: Page, mark: string) {
	await page.waitForTimeout(300);
	expect(await mesStr(page)).toContain(mark);
	expect(await mesStr(page)).not.toMatch(new RegExp(`${mark}.*OK`));
}

for (const [nm, sel, mark] of <const>[
	['スライダー', '#rng', 'OKranged'],
	['チェックボックス', '#chk', 'OKchecked'],
]) {
	test(`待ちの最中の${nm}操作は、停止点に着いてから実行する`, async ({page})=> {
		await gotoSn(page, 'input');
		await page.evaluate(()=> {globalThis.__sn.jump('*slider')});
		await raf2(page);
		const el = page.frameLocator('#frm').locator(sel);
		if (sel === '#rng') await el.fill('90'); else await el.evaluate(e=> {(<HTMLInputElement>e).click()});
		// 操作したのが待ちの最中であること
		expect(await mesStr(page)).not.toContain('OKslider');

		await waitMes(page, mark);
		// 待ちは打ち切らない
		expect(await mesStr(page)).toContain('OKslider');
	});
}

test('読めない動画を表示しても、読み込みが終わり先へ進む', async ({page})=> {
	await gotoSn(page, 'input');
	await jumpTo(page, '*broken', 'OKbroken');
});

test('飛ばせない[wv]の最中に動画が失敗しても、先へ進む', async ({page})=> {
	await gotoSn(page, 'input');
	await jumpTo(page, '*wverr', 'OKwverr');
	await waitStop(page);
	await page.locator('#skynovel_act').click({position: {x: 10, y: 10}});
	await raf2(page);
	await page.evaluate(async path=> {
		const {SpritesMng} = <typeof import('../../src/sn/SpritesMng')>await import(/* @vite-ignore */ path);
		const v = SpritesMng.getHFn2VElm('mov');
		if (! v) throw new Error('動画がありません');
		v.innerHTML = '';
		v.src = 'data:video/webm;base64,AAAA';
	}, '/src/sn/SpritesMng.ts');
	await waitMes(page, 'OKwvend');
});

test('横だけのホイールは upwheel にしない', async ({page})=> {
	await start(page, '*wheel');
	await page.mouse.move(100, 100);
	await page.mouse.wheel(100, 0);
	await stays(page, 'OKwheel');
});

// mac のマウスは Shift+ホイールが横スクロール（deltaX だけ）になる
for (const [dx, mark] of <const>[[100, 'OKsdown'], [-100, 'OKsup']]) {
	test(`Shift+横スクロール(${String(dx)})は向きに応じた shift+wheel`, async ({page})=> {
		await start(page, '*wheel');
		await page.mouse.move(100, 100);
		await page.keyboard.down('Shift');
		await page.mouse.wheel(dx, 0);
		await page.keyboard.up('Shift');
		await waitMes(page, mark);
	});
}

test('右ドラッグでは、スワイプを実行しない', async ({page})=> {
	await start(page, '*drag');
	await page.mouse.move(500, 100);
	await page.mouse.down({button: 'right'});
	// rightclick（contextmenu）は、mac は押した時、Windows は離した時に起きる。
	//	押した時に起きる環境では、飛び先が停止してから動かす
	await page.waitForTimeout(500);
	await page.mouse.move(100, 100, {steps: 5});
	await page.mouse.up({button: 'right'});
	await waitMes(page, 'OKright');
	await page.waitForTimeout(300);
	expect(await mesStr(page)).not.toContain('OKswiped');
});

test('右ボタンの押しっぱなしでは、longpress を実行しない', async ({page})=> {
	await start(page, '*long');
	await page.mouse.move(100, 100);
	await page.mouse.down({button: 'right'});
	await page.waitForTimeout(800);
	await page.mouse.up({button: 'right'});
	expect(await mesStr(page)).not.toContain('OKlonged');
});

// window.open を数えるだけにする
async function hookOpen(page: Page) {
	await page.evaluate(()=> {
		const a: string[] = globalThis.__opened = [];
		globalThis.open = (u?: string | URL)=> {a.push(String(u)); return null};
	});
	return ()=> page.evaluate(()=> globalThis.__opened);
}

for (const [nm, key, sel] of <const>[
	['キー', 'z', ''],
	['Enter', 'Enter', ''],
	['フレーム内ボタンの Enter', 'Enter', '#open'],
	['フレーム内の要素の Enter', 'Enter', '#opendiv'],
]) {
	test(`url 予約は${nm}を押し続けても1回だけ開く`, async ({page})=> {
		await start(page, '*url');
		const opened = await hookOpen(page);
		if (sel) await page.frameLocator('#frm').locator(sel).focus();
		for (let i=0; i<3; ++i) {	// 2回目以降は repeat になる
			await page.keyboard.down(key);
			await page.waitForTimeout(100);
		}
		await page.keyboard.up(key);
		expect(await opened()).toHaveLength(1);

		// 離して押し直せば、また開く
		await page.waitForTimeout(100);
		await page.keyboard.press(key);
		await expect.poll(opened).toHaveLength(2);
	});
}

test('ゲームパッドの決定で押したリンクは、return false で止められる', async ({page})=> {
	await start(page, '*link');
	const frm = page.frameLocator('#frm');
	await frm.locator('#lnk').evaluate(a=> {(<HTMLAnchorElement>a).onclick = ()=> false});
	await frm.locator('#lnk').focus();
	// ゲームパッドの決定は、合成の keydown
	await frm.locator('#lnk').dispatchEvent('keydown', {key: 'Enter', bubbles: true});
	await page.waitForTimeout(300);
	expect(await frm.locator('body').evaluate(()=> location.hash)).toBe('');
});

test('飛ばせない待ちの間に call 予約を2回受けても、実行は1回で戻り先も壊れない', async ({page})=> {
	await gotoSn(page, 'input');
	await page.evaluate(()=> {globalThis.__sn.jump('*callw')});
	await page.waitForTimeout(300);
	// 次のスクリプト実行を挟まず、続けて2回
	await page.evaluate(()=> {
		for (let i=0; i<2; ++i) document.body.dispatchEvent(new KeyboardEvent('keydown', {key: 'z', bubbles: true}));
	});
	await waitMes(page, 'OKcallw');
	await waitStop(page);
	expect(await val(page, 'tmp:cnt')).toBe(1);
});

// <label>の右端（文字の部分）を押す。click は label と部品の2回起きる
for (const [nm, sel] of <const>[
	['ラジオ群の入れ物', '#lb2'],
	['<label>', '#lb3'],
]) {
	test(`${nm}への dom= 予約は、文字を押しても1回だけ実行する`, async ({page})=> {
		await start(page, '*radio');
		const lbl = page.frameLocator('#frm').locator(sel);
		const {width} = must(await lbl.boundingBox());
		await lbl.click({position: {x: width -3, y: 8}});
		await page.waitForTimeout(300);
		expect(await val(page, 'tmp:cnt')).toBe(1);
	});
}

test('ラジオ群の入れ物への dom= 予約は、Enter の決定でも1回だけ実行する', async ({page})=> {
	await start(page, '*radio');
	await page.frameLocator('#frm').locator('#ra').focus();
	await page.keyboard.press('Enter');
	await page.waitForTimeout(300);
	expect(await val(page, 'tmp:cnt')).toBe(1);
});

test('待ちの最中のラジオ群の選択は、停止点に着いてから実行する', async ({page})=> {
	await gotoSn(page, 'input');
	await page.evaluate(()=> {globalThis.__sn.jump('*radiow')});
	await page.waitForTimeout(300);
	await page.frameLocator('#frm').locator('#rb').click();
	expect(await mesStr(page)).not.toContain('OKradiow');

	await waitMes(page, 'OKradiow');
	await expect.poll(()=> val(page, 'tmp:cnt')).toBe(1);
});

// 待ちに入ってから返る
async function intoWait(page: Page, label: string) {
	await gotoSn(page, 'input');
	await page.evaluate(l=> {globalThis.__sn.jump(l)}, label);
	await raf2(page);
	await raf2(page);
}

test('飛ばせない待ちの間の予約は、明けてから1回だけ実行し、[return]は待ち直さない', async ({page})=> {
	await intoWait(page, '*hold_call');
	await page.keyboard.press('z');
	await page.keyboard.press('z');
	await page.keyboard.press('x');
	await page.waitForTimeout(300);
	expect(await mesStr(page)).not.toContain('OKheld');

	await waitMes(page, 'OKheld');
	const t = Date.now();
	await waitMes(page, 'OKafter');
	expect(Date.now() -t).toBeLessThan(1000);
	await page.waitForTimeout(300);
	expect(await mesStr(page)).toMatch(/OKheld\s*OKafter/);
	expect(await mesStr(page)).not.toMatch(/OKheld.*OKheld|OKxjump/);
});

test('飛ばせない待ちの間の[jump]予約は、明けてから飛び、次のタグへは進まない', async ({page})=> {
	await intoWait(page, '*hold_jump');
	await page.keyboard.press('x');
	await page.waitForTimeout(300);
	expect(await mesStr(page)).not.toContain('OKxjump');

	await waitMes(page, 'OKxjump');
	expect(await mesStr(page)).not.toContain('OKafter');
});

for (const [nm, label] of <const>[
	['飛ばせる待ち', '*skippable'],
	['飛ばせない[wait_tsy]', '*hold_tsy'],
]) test(`${nm}の間の予約は、すぐ実行する`, async ({page})=> {
	await intoWait(page, label);
	await page.keyboard.press('x');
	await expect.poll(()=> mesStr(page), {timeout: 3000}).toContain('OKxjump');
});

test('フレーム内の左クリックでは、[p]を読み進めない', async ({page})=> {
	await start(page, '*frm_p');
	await page.frameLocator('#frm').locator('#opendiv').click();
	await stays(page, 'OKfrm_p');
	expect(await mesStr(page)).not.toContain('OKfrmnext');

	await page.locator('#skynovel_act').click({position: {x: 10, y: 10}});
	await waitMes(page, 'OKfrmnext');
});

test('フレーム内の左クリックは、[event key=click]の予約を実行する', async ({page})=> {
	await start(page, '*frm_ev');
	await page.frameLocator('#frm').locator('#opendiv').click();
	await waitMes(page, 'OKxjump');
});

test('dom= 予約のある要素のクリックは、[event key=click]へ中継しない', async ({page})=> {
	await start(page, '*frm_dom');
	await page.frameLocator('#frm').locator('#opendiv').click();
	await page.waitForTimeout(300);
	expect(await val(page, 'tmp:cnt')).toBe(1);
	expect(await mesStr(page)).not.toContain('OKxjump');
});

test('HTML側が preventDefault() したクリックは、中継しない', async ({page})=> {
	await start(page, '*frm_ev');
	const el = page.frameLocator('#frm').locator('#opendiv');
	await el.evaluate(e=> {e.addEventListener('click', ev=> {ev.preventDefault()})});
	await el.click();
	await stays(page, 'OKfrm_ev');
	expect(await mesStr(page)).not.toContain('OKxjump');
});
