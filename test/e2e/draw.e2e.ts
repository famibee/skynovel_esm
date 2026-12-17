/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 文字演出・バック単色（シナリオ：test/e2e/app/prj_draw/main.sn）。
//	/simplify 本家スイープ 第3〜4弾の実機確認：
//		・TxtStage.#defChStyle … [ch_in_style]/[ch_out_style] の共通化。格納先が別ハッシュか、
//		  join の既定（in=true / out=false）、重複名チェックが効くか
//		・TxtLayer.#pctOrPx … addStyle() で <head> へ注入される @keyframes の translate 量が
//		  「頭が '=' なら %、でなければ px」になっているか
//		・TxtLayer.#remakeBackColor … [lay b_color=] と Back.Alpha 変更でバック矩形を作り直す
//		  経路を通ってもシナリオが停止しない（pixi Graphics なので DOM では見えない＝進行で確認）

import {expect, test, type Page} from '@playwright/test';
import {chStyle, clickNext, gotoSn, headStyleText, jump, jumpTo, mesStr, waitMes} from './snPage';

test.beforeEach(async ({page})=> {await gotoSn(page, 'draw')});


test.describe('[ch_in_style]/[ch_out_style]（#defChStyle）', ()=> {
	test('in と out は別ハッシュに入り、join の既定が in=true / out=false', async ({page})=> {
		const ci = await chStyle(page, 'in', 'e2e_in');
		expect(ci?.wait).toBe(400);
		expect(ci?.rotate).toBe(30);
		expect(ci?.join).toBe(true);		// in の既定
		expect(ci?.nx).toBe(1.5);

		const co = await chStyle(page, 'out', 'e2e_out');
		expect(co?.wait).toBe(350);
		expect(co?.join).toBe(false);		// out の既定

		const coj = await chStyle(page, 'out', 'e2e_out_join');
		expect(coj?.join).toBe(true);		// join=true を明示したぶん

		// 別ハッシュなので、in の名前で out を引いても出てこない（逆も）
		expect(await chStyle(page, 'out', 'e2e_in')).toBeFalsy();
		expect(await chStyle(page, 'in', 'e2e_out')).toBeFalsy();

		// 最初から定義済みの default も両方に居る
		expect((await chStyle(page, 'in', 'default'))?.join).toBe(true);
		expect((await chStyle(page, 'out', 'default'))?.join).toBe(false);
	});

	test('同名の再定義は #defChStyle の重複チェックで弾かれる', async ({page})=> {
		const errs: string[] = [];
		page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

		await waitMes(page, 'ていぎ。');
		// *dup へ飛ぶと [ch_in_style name=e2e_in]（再定義）で例外→停止し、NGdup。には着かない
		await page.evaluate(()=> {globalThis.__sn.jump('*dup')});

		await expect.poll(()=> errs.join('\n'), {timeout: 5_000}).toContain('e2e_in');
		expect(await mesStr(page)).not.toContain('NGdup');
	});
});


test.describe('#pctOrPx（addStyle の @keyframes）', ()=> {
	test('x=\'=1.5\' は 150%、y=-40 は -40px、未指定 y は 0%', async ({page})=> {
		const css = await headStyleText(page);

		// e2e_in: from に translate(150%, -40px)（'=' 付き→比率%、素の数値→px）
		expect(css).toMatch(/@keyframes sn_ch_in_e2e_in\s*\{[\s\S]*?translate\(150%, -40px\)/);
		// e2e_out: x=-25（px）, y 未指定→'=0'→0%
		expect(css).toMatch(/@keyframes go_ch_out_e2e_out\s*\{[\s\S]*?translate\(-25px, 0%\)/);
	});
});


test.describe('[lay b_color=]（#remakeBackColor）', ()=> {
	test('b_color → Back.Alpha 変更 → back_clear の経路を通ってもシナリオが止まらない', async ({page})=> {
		await waitMes(page, 'ていぎ。');

		await clickNext(page);	// [lay b_color=0xcc2244 b_alpha=1] → あか。[p]
		await waitMes(page, 'あか。');

		await clickNext(page);	// [let sys:TextLayer.Back.Alpha=0.3]（chgBackAlpha→#remakeBackColor）→ うすく。[p]
		await waitMes(page, 'うすく。');

		await clickNext(page);	// [lay back_clear=true] → けした。[s]
		await waitMes(page, 'けした。');
	});
});


// 舞台右下（文字の無い所）の画素の明るさ。舞台は黒、バックは白なので、不透明度×255 になる
async function backLum(page: Page) {
	const box = await page.locator('#skynovel_act').boundingBox();
	if (! box) throw new Error('舞台がありません');
	const png = await page.screenshot({clip: {x: box.x +box.width *.9, y: box.y +box.height *.9, width: 1, height: 1}});
	return page.evaluate(async src=> {
		const img = new Image;
		img.src = src;
		await img.decode();
		const ctx = document.createElement('canvas').getContext('2d');
		if (! ctx) throw new Error('2d コンテキストがありません');
		ctx.drawImage(img, 0, 0);
		return ctx.getImageData(0, 0, 1, 1).data[0] ?? -1;
	}, 'data:image/png;base64,'+ png.toString('base64'));
}
const expectLum = (page: Page, alpha: number)=> expect.poll(async ()=> Math.abs(await backLum(page) -alpha *255)).toBeLessThan(4);

test('[lay b_color=]の不透明度は b_alpha × Back.Alpha で、二重に掛からない', async ({page})=> {
	await jump(page, '*backalpha');
	await waitMes(page, 'OKbackalpha');
	await expectLum(page, 0.7);		// [lay]で塗る経路

	await clickNext(page);
	await waitMes(page, 'OKalpha2');
	await expectLum(page, 0.5);		// Back.Alpha 変更で塗り直す経路

	await clickNext(page);
	await waitMes(page, 'OKalpha3');
	await expectLum(page, 0.25);	// b_alpha だけを変えても効く
});

test('b_pic の読み込み中に Back.Alpha を変えると、読み込んだ画像にその値が掛かる', async ({page})=> {
	const errs: string[] = [];
	page.on('pageerror', e=> {errs.push(e.message)});
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});
	// 画像の応答を止めて、読み込み中の状態を作る
	let release = ()=> { /* empty */ };
	const held = new Promise<void>(re=> {release = re});
	let requested = false;
	await page.route('**/white.png', async route=> {
		requested = true;
		await held;
		await route.continue();
	});

	await jump(page, '*backpic');
	await clickNext(page);
	await expect.poll(()=> requested).toBe(true);

	await page.evaluate(()=> {
		const val = <{setVal_Nochk(scope: string, nm: string, v: number): void}><unknown>globalThis.__sn.sys.val;
		val.setVal_Nochk('sys', 'TextLayer.Back.Alpha', 0.4);
	});
	release();

	await waitMes(page, 'OKbackpic2');
	await expectLum(page, 0.4);
	expect(errs).toEqual([]);
});

test('b_pic の読み込み中に back_clear すると、後から届く画像は表示しない', async ({page})=> {
	let release = ()=> { /* empty */ };
	const held = new Promise<void>(re=> {release = re});
	let requested = false;
	await page.route('**/white.png', async route=> {
		requested = true;
		await held;
		await route.continue();
	});

	await page.evaluate(()=> {globalThis.__sn.jump('*backstale')});
	await expect.poll(()=> requested).toBe(true);
	await jump(page, '*backwipe');
	await expectLum(page, 0);

	const res = page.waitForResponse('**/white.png');
	release();
	await res;
	await page.waitForTimeout(500);	// 読み込み完了後の処理を待つ
	await expectLum(page, 0);
});

test('重ねた b_pic は、b_color へ切り替えると全て消える', async ({page})=> {
	await jump(page, '*backmulti');
	await expectLum(page, 1);

	await clickNext(page);
	await waitMes(page, 'OKbackmulti2');
	await expectLum(page, 0);
});

test('重ねた b_pic は、ボタンより奥に表示する', async ({page})=> {
	await jump(page, '*backbtn');
	await expectLum(page, 0);	// 右下には黒いボタンがある
});

test('[lay width= height=]だけでも、単色の背景が大きさに追従する', async ({page})=> {
	await jump(page, '*backsize');
	await expectLum(page, 1);
});

test('読み込み済みの data: URI を b_pic に指定し直せる', async ({page})=> {
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});

	await jump(page, '*backdata');
	await expectLum(page, 1);
	expect(errs).toEqual([]);
});

test('[lay style=]で大きさを変えても、単色の背景が追従する', async ({page})=> {
	await jump(page, '*backstyle');
	await expectLum(page, 1);
});

test('重ねた b_pic は、2枚目以降にも不透明度が掛かる', async ({page})=> {
	await jump(page, '*backmultialpha');
	await expectLum(page, 0);
});

test('b_pic の動画は、表裏の両方で使わなくなった時に止まる', async ({page})=> {
	// 消す前の要素を掴んでおく（止めると辞書から外れる）
	const paused = ()=> page.evaluate(()=> (<{__hve: HTMLVideoElement}><unknown>globalThis).__hve.paused);
	await jump(page, '*backmovie');
	await page.evaluate(async ()=> {
		const path = '/src/sn/SpritesMng.ts';
		const {SpritesMng} = <typeof import('../../src/sn/SpritesMng')>await import(/* @vite-ignore */ path);
		const hve = SpritesMng.getHFn2VElm('movie');
		if (! hve) throw new Error('動画がありません');
		(<{__hve: HTMLVideoElement}><unknown>globalThis).__hve = hve;
	});
	await expect.poll(paused).toBe(false);

	await clickNext(page);	// 裏だけ消す
	await waitMes(page, 'OKbackmovie2');
	expect(await paused()).toBe(false);

	await clickNext(page);	// 表も消す
	await waitMes(page, 'OKbackmovie3');
	await expect.poll(paused).toBe(true);
});

test('[lay ffs=]が文字の font-feature-settings になる', async ({page})=> {
	await jump(page, '*ffs');

	await expect.poll(()=> page.evaluate(()=> Array.from(document.querySelectorAll<HTMLElement>('span.sn_tx .sn_ch'))
		.some(e=> e.style.fontFeatureSettings === '"palt"'))).toBe(true);
});


test('消去演出つきで[er]を重ねても、古い文字のDOMは残らない', async ({page})=> {
	const cnt = ()=> page.locator('span.sn_tx').count();
	const before = await cnt();

	await jump(page, '*fadeer');

	await expect.poll(cnt, {timeout: 10_000}).toBe(before);
});


test('\' を含むリンクを表示でき、指定の書体になる', async ({page})=> {
	await jump(page, '*apos');

	await expect.poll(()=> page.evaluate(()=> Array.from(document.querySelectorAll<HTMLElement>('span.sn_tx [data-arg]'))
		.map(e=> e.style.fontFamily))).toContain('"serif"');
});

test('\' を含むボタンがあるしおりを読み込める', async ({page})=> {
	await jump(page, '*aposbtn');
	await jump(page, '*ffs');

	await jumpTo(page, '*load_aposbtn', 'OKaposbtn');
});


test('[autowc]で2文字以上を指定したしおりを読み込める', async ({page})=> {
	await jump(page, '*autowc');
	await jump(page, '*apos2');

	await jumpTo(page, '*load_autowc', 'OKautowc');
});

test('[autowc enabled=false]の後のしおりを読み込める', async ({page})=> {
	await jump(page, '*autowc_off');
	await jump(page, '*apos2');

	await jumpTo(page, '*load_autowc_off', 'OKautowc_off');
});


test('しおりを読み込むと、操作対象の文字レイヤもその時点のものに戻る', async ({page})=> {
	await jumpTo(page, '*loadcur', 'OKloadcur');
	await jump(page, '*apos2');

	// 読込で文字レイヤの DOM の並びが変わるので、全レイヤの本文を繋いで見る
	await page.evaluate(()=> {globalThis.__sn.jump('*load_cur')});
	const allMes = ()=> page.evaluate(()=> Array.from(document.querySelectorAll('span.sn_tx'), e=> {
		const c = <HTMLElement>e.cloneNode(true);
		c.querySelectorAll('rt, .sn_ch_last').forEach(v=> {v.remove()});
		return c.textContent.trim();
	}).join('|'));
	await expect.poll(allMes).toContain('OKloadcur');
	expect(await allMes()).not.toContain('ZZOKloadcur');
});

test('[lay back_clear=true]は背景を消す', async ({page})=> {
	const aDump: string[] = [];
	page.on('console', async m=> {
		// ダンプは、Chromium は引数3つ（%c の書式つき）、Firefox は書式を除いた2つで届く
		if (! m.text().includes('dump_lay') && m.args().length < 2) return;
		const a = await Promise.all(m.args().map(v=> v.jsonValue().catch(()=> '')));
		aDump.push(JSON.stringify(a));
	});
	await jump(page, '*backclr');

	await expect.poll(()=> aDump.find(s=> s.includes('pixi_obj'))).toBeTruthy();
	expect(aDump.find(s=> s.includes('pixi_obj'))).not.toContain('back(color)');
});


// [snapshot]で保存した画像の白い画素の範囲と、画面上の本文の範囲（キャンバス左上基準の舞台座標）
async function snapBox(page: Page, label: string) {
	const dl = page.waitForEvent('download');
	await jump(page, label);
	const path = await (await dl).path();
	const {readFile} = await import('node:fs/promises');
	const b64 = (await readFile(path)).toString('base64');

	// 画像の白い画素の範囲と、画面上の本文の範囲（キャンバス左上基準の舞台座標）を比べる
	const r = await page.evaluate(async src=> {
		const img = new Image;
		img.src = src;
		await img.decode();
		const c = document.createElement('canvas');
		c.width = img.width; c.height = img.height;
		const ctx = c.getContext('2d');
		if (! ctx) throw new Error('2d コンテキストがありません');
		ctx.drawImage(img, 0, 0);
		const d = ctx.getImageData(0, 0, c.width, c.height).data;
		let l = Infinity, t = Infinity, rt = -Infinity, b = -Infinity;
		for (let y=0; y<c.height; ++y) for (let x=0; x<c.width; ++x) {
			const i = (y *c.width +x) *4;
			if ((d[i] ?? 0) < 200 || (d[i +1] ?? 0) < 200 || (d[i +2] ?? 0) < 200) continue;
			l = Math.min(l, x); rt = Math.max(rt, x); t = Math.min(t, y); b = Math.max(b, y);
		}
		const tx = Array.from(document.querySelectorAll('span.sn_tx')).find(e=> e.textContent.includes('■'));
		const act = document.getElementById('skynovel_act');
		if (! tx || ! act) throw new Error('部品がありません');
		const cvs = act.getBoundingClientRect();
		const scale = img.width /cvs.width;
		const aCh = Array.from(tx.querySelectorAll(':scope > span.sn_ch')).filter(e=> e.textContent.includes('■')).map(e=> e.getBoundingClientRect());
		return {
			w: img.width,
			img: [l, t, rt, b],
			dom: [
				(Math.min(...aCh.map(v=> v.left)) -cvs.left) *scale,
				(Math.min(...aCh.map(v=> v.top)) -cvs.top) *scale,
				(Math.max(...aCh.map(v=> v.right)) -cvs.left) *scale,
				(Math.max(...aCh.map(v=> v.bottom)) -cvs.top) *scale,
			],
		};
	}, 'data:image/png;base64,'+ b64);
	return {
		img: <[number, number, number, number]>r.img,
		dom: <[number, number, number, number]>r.dom,
		w: r.w,
	};
}

// 画像の文字は、画面上の本文と同じ位置・大きさで描く（表示倍率が 1 でない画面で確かめる）
for (const [nm, label] of <const>[['縦書き', '*snaptate'], ['横書き', '*snapyoko']]) {
	test(`[snapshot]の${nm}本文は、画面と同じ位置・大きさで描かれる`, async ({page})=> {
		const r = await snapBox(page, label);

		const [il, it, ir, ib] = r.img;
		const [dl2, dt, dr, db] = r.dom;
		expect(Math.abs((il +ir) /2 -(dl2 +dr) /2)).toBeLessThan(8);
		expect(Math.abs((it +ib) /2 -(dt +db) /2)).toBeLessThan(8);
		// 4文字の並ぶ向きの長さ
		const [lenImg, lenDom] = label === '*snaptate' ?[ib -it, db -dt] :[ir -il, dr -dl2];
		expect(Math.abs(lenImg -lenDom)).toBeLessThan(12);
	});
}

// 画像の大きさで、プロジェクトのフォント（■ が横長の棒になる自作の物）を使うかが変わる
test('原寸の[snapshot]は、本文のプロジェクトのフォントで描かれる', async ({page})=> {
	const {img: [, it, , ib]} = await snapBox(page, '*snapfont');

	expect(ib -it).toBeLessThan(8);
});

// フォントが大きすぎて読めない（FileReader の result が null になる）と、以前は画像化が
//	resolve されないまま止まり、フォント無しのやり直しにも進めず、[snapshot] が終わらなかった
test('フォントを読めなくても[snapshot]は終わり、代わりの書体で描かれる', async ({page})=> {
	// ページは beforeEach で開いてあるので、addInitScript ではなく今のページを差し替える
	await page.evaluate(()=> {
		Object.defineProperty(FileReader.prototype, 'result', {get: ()=> null});
	});
	const {img: [, it, , ib]} = await snapBox(page, '*snapfont');

	expect(ib -it).toBeGreaterThan(8);	// プロジェクトのフォント（棒）ではない
});

test('縮小した[snapshot]は、全体が縮み、フォントは埋め込まない', async ({page})=> {
	const aReq: string[] = [];
	page.on('request', q=> {if (q.url().endsWith('.ttf') && q.resourceType() === 'xhr') aReq.push(q.url())});
	const {img: [il, it, , ib], dom: [dl, dt, , db], w} = await snapBox(page, '*snapsmall');

	expect(w).toBe(320);
	// 左端は画面と同じ比の位置（幅は代わりの書体の字幅になるので比べない）
	expect(Math.abs(il -dl)).toBeLessThan(4);
	expect(Math.abs((it +ib) /2 -(dt +db) /2)).toBeLessThan(6);
	expect(ib -it).toBeGreaterThan(2);	// 代わりの書体の ■（棒なら 1 以下）
	expect(aReq).toEqual([]);
});

// [snapshot]で保存した画像の、舞台座標 (x, y) の色
async function snapPixel(page: Page, label: string, x: number, y: number) {
	const dl = page.waitForEvent('download');
	await jump(page, label);
	const {readFile} = await import('node:fs/promises');
	const b64 = (await readFile(await (await dl).path())).toString('base64');

	return page.evaluate(async ([src, x, y])=> {
		const img = new Image;
		img.src = src;
		await img.decode();
		const c = document.createElement('canvas');
		c.width = img.width; c.height = img.height;
		const ctx = c.getContext('2d');
		if (! ctx) throw new Error('2d コンテキストがありません');
		ctx.drawImage(img, 0, 0);
		return Array.from(ctx.getImageData(x, y, 1, 1).data);
	}, <const>['data:image/png;base64,'+ b64, x, y]);
}

test('[snapshot layer=]は指定のレイヤだけを撮り、b_color= で背景を塗る', async ({page})=> {
	expect(await snapPixel(page, '*snaplayer', 250, 300)).toEqual([255, 0, 0, 255]);	// 文字レイヤのある位置
});

test('[snapshot page=back]は裏ページを撮る', async ({page})=> {
	const [r, g] = await snapPixel(page, '*snapback', 250, 300);	// 表は赤、裏は緑の文字レイヤ

	expect(r).toBe(0);
	expect(g).toBeGreaterThan(0);
});
