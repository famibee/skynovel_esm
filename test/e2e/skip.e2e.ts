/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 下キー押しっぱなしスキップと、読み込み中の入力（シナリオ：test/e2e/app/prj_skip/main.sn）。
//	[l][p]が足す読み進み用の予約は停止点だけで働く物で、残ったそれを待ちや読み込みの
//	最中に実行すると、シナリオの実行が二重になって操作を受け付けなくなる。
//	読み込み中は、シナリオが[event]で予約した入力も同じ理由で捨てる

import {expect, test, type Page} from '@playwright/test';
import {clickNext, gotoSn, mesStr, raf2, val, waitMes, waitStop} from './snPage';
import {must} from '../must';

test.beforeEach(async ({page})=> {await gotoSn(page, 'skip')});


// ラベルへ飛び、最初の[p]まで進む
async function toLabel(page: Page, label: string, mark: string) {
	await page.evaluate(l=> {globalThis.__sn.jump(l)}, label);
	await waitMes(page, mark);
	await waitStop(page);
}

// 下キーを押しっぱなしにする（2回目以降の keydown は repeat=true になる）
async function holdDown(page: Page) {
	for (let i = 0; i < 20; ++i) {
		await page.keyboard.down('ArrowDown');
		await page.waitForTimeout(30);
	}
	await page.keyboard.up('ArrowDown');
	await raf2(page);
}

// 読み込みを遅らせる
async function delay(page: Page, url: string) {
	await page.route(url, async route=> {
		await new Promise(re=> setTimeout(re, 1500));
		await route.continue();
	});
}

// 上ホイール（[event key=upwheel]の予約）
async function wheelUp(page: Page) {
	await page.mouse.move(100, 100);
	await page.mouse.wheel(0, -100);
}


test('canskip=false の待ちは、押しっぱなしでも飛ばせない', async ({page})=> {
	await toLabel(page, '*noskip', 'まつまえ。');
	await holdDown(page);

	expect(await mesStr(page)).not.toContain('まちぬけ。');
});

test('別ファイルの読み込み中に押し続けても、読み込み前の続きを実行しない', async ({page})=> {
	await page.route('**/prj_skip/sub_jump.sn*', async route=> {
		await new Promise(re=> setTimeout(re, 1000));
		await route.continue();
	});
	await toLabel(page, '*load', 'よむまえ。');
	await holdDown(page);

	await waitMes(page, 'とびさき。');
	expect(await mesStr(page)).not.toContain('よみこみまえをじっこう。');
});

test('[call]から戻った後の[s]は、クリックや下キーで越えられない', async ({page})=> {
	await toLabel(page, '*call', 'よぶまえ。');
	await clickNext(page);	// [call]先の[p]へ
	await waitMes(page, 'よばれた。');
	await clickNext(page);	// [return]して[s]へ
	await waitMes(page, 'もどり。');

	await clickNext(page);
	await page.keyboard.press('ArrowDown');
	await raf2(page);
	expect(await mesStr(page)).not.toContain('とおりぬけ。');
});

test('スクリプトの読み込み中の入力は捨て、読み込み後は受け付ける', async ({page})=> {
	await delay(page, '**/prj_skip/sub_jump.sn*');
	await toLabel(page, '*load', 'よむまえ。');
	await clickNext(page);	// [jump fn=sub_jump]
	await page.waitForTimeout(300);
	await wheelUp(page);

	await waitMes(page, 'とびさき。');
	await waitStop(page);
	expect(await mesStr(page)).not.toContain('ホイール。');

	await wheelUp(page);
	await waitMes(page, 'ホイール。');
});

test('しおりの復元中の入力は捨てる', async ({page})=> {
	await toLabel(page, '*mksave', 'ほぞん。');
	await delay(page, '**/prj_skip/pic.png*');
	await page.reload();	// 画像のキャッシュを捨てる。しおりは残る
	await waitMes(page, 'はじめ。');
	await waitStop(page);

	await page.evaluate(()=> {globalThis.__sn.jump('*restore')});
	await page.waitForTimeout(300);
	await wheelUp(page);

	await waitMes(page, 'ほぞん。');
	await waitStop(page);
	// 復元は画面を書き戻すので、本文ではなく変数で予約の実行を見る
	expect(await val(page, 'tmp:wheeled')).toBeFalsy();
});

// 保存は 500ms の間隔を開けて書く。後回しの分は、ページを離れる時に書き出す
test('保存の直後に再読み込みしても、失われない', async ({page})=> {
	await page.evaluate(()=> {
		const {sys} = globalThis.__sn;
		sys.flush();	// 直後の保存を後回しにさせる
		sys.data.mark = {probe: 1};
		sys.flush();
	});
	await page.reload();

	expect(await page.evaluate(()=> localStorage.getItem(Object.keys(localStorage).find(k=> k.endsWith('mark')) ?? '') ?? '')).toContain('probe');
});

test('早送り中のしおりの保存は、後回しにする', async ({page})=> {
	expect(await page.evaluate(()=> {
		const {sys} = globalThis.__sn;
		const read = ()=> localStorage.getItem(Object.keys(localStorage).find(k=> k.endsWith('mark')) ?? '') ?? '';
		sys.flush();	// 直後の通常の保存は後回しになる
		globalThis.__sn.skip(true);
		sys.val.setMark(9, {probe: 1, hSave: {}, hPages: {}, aIfStk: [-1]});
		globalThis.__sn.skip(false);
		return read();
	})).not.toContain('probe');
	await expect.poll(()=> page.evaluate(()=> localStorage.getItem(Object.keys(localStorage).find(k=> k.endsWith('mark')) ?? '') ?? '')).toContain('probe');
});

// 暗号化版は書き出しが非同期なので、しおりは後回しにしない
test('しおりの保存は、間隔を開けずにすぐ書く', async ({page})=> {
	expect(await page.evaluate(()=> {
		const {sys} = globalThis.__sn;
		sys.flush();	// 直後の通常の保存は後回しになる
		sys.val.setMark(9, {probe: 1, hSave: {}, hPages: {}, aIfStk: [-1]});
		return localStorage.getItem(Object.keys(localStorage).find(k=> k.endsWith('mark')) ?? '') ?? '';
	})).toContain('probe');
});

// [wait]の最中に下ホイールの予約で飛ぶ。下ホイールは canskip の打ち切りも兼ねるが、
//	予約があるとそちらが先に入力を取るので、打ち切りにはならない
async function jumpInWait(page: Page, label: string, mark: string) {
	await toLabel(page, label, mark);
	await clickNext(page);	// [wait time=1500]
	await page.waitForTimeout(300);
	await page.mouse.move(100, 100);
	await page.mouse.wheel(0, 100);
	await page.waitForTimeout(2500);	// 元の待ち時間を過ぎるまで
}

test('待ちの最中に予約で飛んだら、元の待ちが明けても[s]を越えない', async ({page})=> {
	await jumpInWait(page, '*waitjump', 'まつまえに。');

	expect(await mesStr(page)).not.toContain('つきぬけ。');
});

test('元の待ちは、飛び先の待ちを早く終わらせない', async ({page})=> {
	await jumpInWait(page, '*waitlong', 'ながいまちまえ。');

	expect(await mesStr(page)).not.toContain('はやすぎ。');
});

test('画像の読み込みに失敗しても、読み込み中のままにならない', async ({page})=> {
	await page.evaluate(()=> {
		globalThis.__sn.sys.decAB = ()=> Promise.reject(new Error('テスト：復号失敗'));
	});
	await toLabel(page, '*mksave', 'ほぞん。');
});

test('ホイールで待ちを打ち切った直後のキーは、1回目から効く', async ({page})=> {
	await toLabel(page, '*wheelskip', 'うちきるまえ。');
	await clickNext(page);	// [wait time=60000]
	await page.waitForTimeout(300);
	await page.mouse.move(100, 100);
	await page.mouse.wheel(0, 100);
	await waitMes(page, 'あけた。');
	await waitStop(page);

	await page.keyboard.press('Enter');
	await waitMes(page, 'つぎへ。');
});

// 下ホイール。続けて回すと1回の操作にまとめられるので、間を空ける
async function wheelDown(page: Page) {
	await page.waitForTimeout(400);
	await page.mouse.move(100, 100);
	await page.mouse.wheel(0, 100);
}

test('下ホイールは[p]で読み進み、[s]は越えない', async ({page})=> {
	await toLabel(page, '*wheelnext', 'ほいーるで。');
	await wheelDown(page);
	await waitMes(page, 'すすんだ。');
	await waitStop(page);

	await wheelDown(page);
	await raf2(page);
	expect(await mesStr(page)).not.toContain('とおった。');
});

for (const [nm, label] of <const>[['ローカル', '*wheelrsv'], ['グローバル', '*wheelrsv_g']]) {
	test(`${nm}で予約した下ホイールは、[p]の読み進みより優先する`, async ({page})=> {
		await toLabel(page, label, 'よやくあり。');
		await wheelDown(page);

		await waitMes(page, 'よやくさき。');
		expect(await mesStr(page)).not.toContain('よみすすんだ。');
	});
}

for (const [tag, label] of <const>[['playse', '*nofile_snd'], ['add_frame', '*nofile_frm']]) {
	test(`[${tag}]のファイルが無くても、読み込み中のままにならない`, async ({page})=> {
		await page.evaluate(l=> {globalThis.__sn.jump(l)}, label);
		await page.waitForTimeout(1000);
		await page.keyboard.press('z');	// グローバル予約

		await expect.poll(()=> val(page, 'tmp:wheeled')).toBeTruthy();
	});
}

test('フレーム内のホイールは読み進みにしない', async ({page})=> {
	await toLabel(page, '*frmwheel', 'ふれーむ。');
	const b = must(await page.locator('iframe#frm').boundingBox());
	await page.waitForTimeout(400);
	await page.mouse.move(b.x +b.width /2, b.y +b.height /2);
	await page.mouse.wheel(0, 100);
	await page.waitForTimeout(600);
	expect(await mesStr(page)).not.toContain('ふれーむのつぎ。');

	await wheelDown(page);	// フレームの外なら読み進む
	await waitMes(page, 'ふれーむのつぎ。');
});
