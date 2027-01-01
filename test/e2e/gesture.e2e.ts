/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// EventMng.ts の#tgが張るTinyGesture（tap/longpress/panend/swipeleft/right/up/down）の
//	発火経路を検査する。TODO.md「tinygesture依存の削減」の置き換え作業に入る前の回帰確認用に
//	追加した（着手前は専用のテストが無く、置き換えの安全網が無かった）。
//	マウスのdown/move/upだけで模擬する（PlaywrightはCDP経由でネイティブイベントを発行するため、
//	TinyGestureのmousedown（要素）/mousemove・mouseup（document）リスナーがそのまま反応する）

import {expect, test, type Page} from '@playwright/test';
import {gotoSn, mesStr, waitMes, waitStop} from './snPage';

// 稼働中のキャンバス中心（ビューポート座標）。#skynovel_act は稼働中のみ存在する
//	（#skynovel は破棄時に差し戻すクローン。snPage.ts の clickNext() 参照）
async function cvsCenter(page: Page) {
	const box = await page.locator('#skynovel_act').boundingBox();
	if (! box) throw new Error('#skynovel_act が見つかりません');
	return {x: box.x + box.width / 2, y: box.y + box.height / 2};
}

// スワイプ判定の閾値（tinygesture既定の辺の15%／EventMng.tsのdisregardVelocityThreshold）は
//	ビューポート寸法に依存するので、余裕を持って動かせる大きさを確保する
test.use({viewport: {width: 1200, height: 900}});

test('tapでイベントが発火する', async ({page})=> {
	await gotoSn(page, 'gesture');
	const {x, y} = await cvsCenter(page);

	await page.mouse.click(x, y);
	await waitMes(page, 'OKtap');
});

test('longpressでイベントが発火し、直後のクリックもpanendで正しく効く', async ({page})=> {
	await gotoSn(page, 'gesture');
	const {x, y} = await cvsCenter(page);

	await page.mouse.move(x, y);
	await page.mouse.down();
	// 動かさず押したまま、長押し（500ms）の発火を確かめてから離す。固定時間待ちで離すと、
	//	高負荷でページ側のタイマーが遅れた時に pointerup が先に処理され、tap になってしまう
	await waitMes(page, 'OKlongpress');
	await page.mouse.up();

	// panend検証：longpressで立つpressedフラグ（EventMng.ts）がpanendで正しく落ちないと
	//	直後のクリック（tap）が握り潰され、[p]から先へ進めない。
	//	ただし tinygesture の doubleTapTime（既定300ms）以内に連打すると、この2回目のクリックが
	//	'tap'ではなく'doubletap'（EventMng.tsは未使用）として扱われてしまい、pressedとは無関係に
	//	発火しなくなる。それを避けるためだけの間を空ける（本題のpanend検証とは別の待ち）
	await waitStop(page);
	await page.waitForTimeout(350);
	await page.mouse.click(x, y);
	await waitMes(page, 'つぎへ。');
});

// 押した直後にフレームが前面へ出ると、pointerup はフレーム側に届き親は受け取れない
//	（アルバム画面をタイトルのボタンで開く場面）。残った長押しの排他フラグが
//	次のクリックを捨てないこと
test('pointerupを受け取れなくても、次のクリックが1回で効く', async ({page})=> {
	await gotoSn(page, 'gesture');
	const {x, y} = await cvsCenter(page);

	await page.mouse.move(x, y);
	await page.mouse.down();
	await waitMes(page, 'OKlongpress');
	await page.evaluate(()=> {
		const f = document.createElement('iframe');
		f.id = 'cover';
		f.style.cssText = 'position: fixed; inset: 0; width: 100%; height: 100%; z-index: 9999;';
		document.body.appendChild(f);
	});
	await page.mouse.up();
	await page.evaluate(()=> {document.getElementById('cover')?.remove()});

	await waitStop(page);
	await page.mouse.click(x, y);
	await waitMes(page, 'つぎへ。');
});

// フレーム側の pointerup でも打ち切る（残ると、離した後に長押しが発火する）。
//	実操作では離すのが長押しの時間に間に合うか負荷次第なので、イベントを続けて発行する
test('フレームで離すと、長押しは発火しない', async ({page})=> {
	await gotoSn(page, 'gesture');

	await page.evaluate(()=> {
		const cvs = document.querySelector('#skynovel_act');
		const frm = <HTMLIFrameElement | null>document.getElementById('frm');
		const body = frm?.contentDocument?.body;
		if (! cvs || ! body) throw new Error('キャンバスかフレームがありません');

		const o = {bubbles: true, button: 0};
		cvs.dispatchEvent(new PointerEvent('pointerdown', o));
		body.dispatchEvent(new PointerEvent('pointerup', o));
	});
	// 長押し（500ms）が発火しないことの確認なので、固定時間待つ
	await page.waitForTimeout(800);
	expect(await mesStr(page)).not.toContain('OKlongpress');
});

// pointerup を取りこぼす他の経路。残った起点や長押しタイマーが後で効かないこと
for (const [name, type, button] of [
	<const>['pointercancel の後は、長押しが発火しない', 'pointercancel', 0],
	<const>['右ボタンを押すと、前の押下の長押しは打ち切る', 'pointerdown', 2],
]) {
	test(name, async ({page})=> {
		await gotoSn(page, 'gesture');

		await page.evaluate(([type, button])=> {
			const cvs = document.querySelector('#skynovel_act');
			if (! cvs) throw new Error('キャンバスがありません');

			cvs.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true, button: 0}));
			cvs.dispatchEvent(new PointerEvent(type, {bubbles: true, button}));
		}, <const>[type, button]);
		// 長押し（500ms）が発火しないことの確認なので、固定時間待つ
		await page.waitForTimeout(800);
		expect(await mesStr(page)).not.toContain('OKlongpress');
	});
}

for (const [dir, mes, dx, dy] of [
	<const>['swipeleft',  'OKswipeleft',  -350, 0],
	<const>['swiperight', 'OKswiperight',  350, 0],
	<const>['swipeup',    'OKswipeup',    0, -350],
	<const>['swipedown',  'OKswipedown',  0,  350],
]) {
	test(`${dir}でイベントが発火する`, async ({page})=> {
		await gotoSn(page, 'gesture');
		const {x, y} = await cvsCenter(page);

		await page.mouse.move(x, y);
		await page.mouse.down();
		await page.mouse.move(x + dx, y + dy, {steps: 10});
		await page.mouse.up();
		await waitMes(page, mes);
	});
}
