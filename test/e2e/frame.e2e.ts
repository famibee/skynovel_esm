/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// FrameMng.ts の#set_frame()：[frame disabled=]反映がinput/selectのみでbutton要素が
//	抜けていた不具合（bluesnovel側27034c0で先に発覚・修正）の回帰確認。
//	iframe内の実DOMを見る必要があるためブラウザでしか確かめられない

import {test, expect} from '@playwright/test';
import {gotoSn, jump, waitMes, waitStop} from './snPage';

// clickNext()の既定クリック位置(10, 10)はiframe(#yesno)の直下に重なりpointer-eventsを
//	奪われるため、ここだけiframeの外（右下）を狙って進める
async function clickNextAway(page: import('@playwright/test').Page) {
	await waitStop(page);
	await page.locator('#skynovel_act').click({position: {x: 620, y: 460}});
}

test('[frame disabled=true]でフレーム内のbutton要素もdisabledになる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');

	const btnDisabled = ()=> page.frameLocator('#yesno').locator('#btn').isDisabled();
	expect(await btnDisabled()).toBe(false);

	await clickNextAway(page);
	await waitMes(page, 'むこうにした');
	expect(await btnDisabled()).toBe(true);

	await clickNextAway(page);
	await waitMes(page, 'もどした');
	expect(await btnDisabled()).toBe(false);
});

test('別フレームに前面から覆われている間、[frame disabled=]無しでも自動でフォーカスの輪から外れる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');

	const activeYesnoId = ()=> page.evaluate(
		()=> (document.getElementById('yesno') as HTMLIFrameElement)
			.contentDocument?.activeElement?.id || null);

	await clickNextAway(page);
	await waitMes(page, 'むこうにした');
	await clickNextAway(page);
	await waitMes(page, 'もどした');
	await clickNextAway(page);
	await waitMes(page, 'とれた');

	// 覆われる前：[set_focus to=next]でyesnoフレーム内のbtnへ届く
	expect(await activeYesnoId()).toBe('btn');

	await clickNextAway(page);
	await waitMes(page, 'おおった');	// coverフレームがyesnoの手前(float=true)に重なる
	await clickNextAway(page);
	await waitMes(page, 'かくれた');

	// 覆われている間：[set_focus to=next]してもyesno:#btnへは届かない（輪から外れる）
	expect(await activeYesnoId()).toBeNull();

	await clickNextAway(page);
	await waitMes(page, 'もどってきた');	// coverを隠すと再びyesno側へ届くようになる

	expect(await activeYesnoId()).toBe('btn');
});

// フレーム内にフォーカスがある間は keyup もフレーム側にしか届かない。拾い漏らすと
//	二重発火除けのフラグが立ったままになり、下キーが一度しか効かない
test('フレーム内にフォーカスがあっても、下キーで続けて読み進められる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await page.frameLocator('#yesno').locator('#btn').focus();

	await page.keyboard.press('ArrowDown');
	await waitMes(page, 'むこうにした');
	await waitStop(page);
	await page.keyboard.press('ArrowDown');
	await waitMes(page, 'もどした');
});

// アプリ版の blur() は cvs.focus() しか呼ばず、canvas に tabindex が無いので何も起きない。
//	E2Eで動くのはWeb版（globalThis.focus()でも外れる）なので、isApp の FocusMng を直に作る。
//	フォーカスの輪に無い要素は off() でも外れないので、blur() 自身が外せるかを見られる
test('アプリ版の FocusMng.blur()でフレーム内のフォーカスが外れ、下キーが親に届く', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await page.frameLocator('#yesno').locator('#btn').focus();
	const activeTag = ()=> page.evaluate(()=> document.activeElement?.tagName);
	expect(await activeTag()).toBe('IFRAME');

	await page.evaluate(async path=> {
		const {FocusMng} = await import(/* @vite-ignore */ path);
		new FocusMng(document.createElement('canvas'), {isApp: true}).blur();
		document.addEventListener('keydown', e=> {(<any>globalThis).__key = e.key}, {capture: true});	// 本体側の stopImmediatePropagation() より先に拾う
	}, '/src/sn/FocusMng.ts');
	expect(await activeTag()).toBe('BODY');

	await page.keyboard.press('ArrowDown');
	expect(await page.evaluate(()=> <unknown>(<any>globalThis).__key)).toBe('ArrowDown');
});

const setBody = async (page: import('@playwright/test').Page, html: string)=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate((b, h)=> {b.innerHTML = h}, html);
	await waitStop(page);
	return frm;
};

test('登録したラジオボタン群で実キーの上下を押しても、通知は1回', async ({page})=> {
	const frm = await setBody(page, '<span id="g"><input type="radio" name="n" id="a" checked><input type="radio" name="n" id="b"><input type="radio" name="n" id="c"></span>');
	await page.evaluate(async path=> {
		const {FocusMng} = await import(/* @vite-ignore */ path);
		const d = (<HTMLIFrameElement>document.getElementById('yesno')).contentDocument!;
		const g = d.getElementById('g')!;
		g.addEventListener('click', ()=> {d.body.dataset.n = String(Number(d.body.dataset.n ?? 0) +1)});
		new FocusMng(document.createElement('canvas'), {isApp: false}).add(g, ()=> true, ()=> {});
	}, '/src/sn/FocusMng.ts');

	await frm.locator('#a').focus();
	await page.keyboard.press('ArrowDown');
	await expect(frm.locator('#b')).toBeChecked();
	await expect(frm.locator('body')).toHaveAttribute('data-n', '1');
});

// Safari と PC版 Firefox には無いもの。参照すると起動やクリックが例外で止まる
test('DisposableStack と TouchEvent が無いブラウザでも起動し、フレーム内のクリックで読み進む', async ({page})=> {
	await page.addInitScript(()=> {
		delete (<any>globalThis).DisposableStack;
		delete (<any>globalThis).TouchEvent;
	});
	const frm = await setBody(page, '<span id="other">そと</span>');

	await frm.locator('#other').click();
	await waitMes(page, 'むこうにした');
});

test('<button formmethod="dialog"> はダイアログを閉じられる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.innerHTML = '<dialog id="dlg" open><form><button id="cls" formmethod="dialog">x</button></form></dialog>';
	});
	await jump(page, '*ctl');	// 読み進みで[frame disabled=true]にならない停止点へ
	await waitMes(page, 'OKctl');
	await frm.locator('#cls').click();
	await expect(frm.locator('#dlg')).not.toHaveAttribute('open');
});

test('フレーム内でページ遷移しても、[add_frame]後に変えた組み込み変数は戻らない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await jump(page, '*move');
	await waitMes(page, 'OKmove');
	const x = ()=> page.evaluate(()=> <unknown>(<any>globalThis).__sn.val('tmp:const.sn.frm.yesno.x'));
	expect(Number(await x())).toBe(123);

	await frm.locator('body').evaluate(b=> {
		b.innerHTML = '<form action="prj_frame/yesno.html"><button id="go">go</button></form>';
	});
	await frm.locator('#go').click();
	await expect(frm.locator('#btn')).toBeAttached();	// 遷移して元のページが出る
	await page.waitForTimeout(500);
	expect(Number(await x())).toBe(123);
});

test('action の無いフォームは、name="method" の部品があっても再読み込みしない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.innerHTML = '<form><input id="txt" name="method" value="v"></form>'});

	await frm.locator('#txt').press('Enter');
	await page.waitForTimeout(500);
	await expect(frm.locator('#txt')).toHaveValue('v');
});

// 前の文書のリスナは張り直しの前に外す（EventListenerCtn が古い body を掴み続けないように）。
//	外から数える口が無いので、ここでは張り直しを繰り返してもイベントが効くことを見る
test('フレーム内でページ遷移を繰り返しても、イベントは効き続ける', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await jump(page, '*ctl');
	await waitMes(page, 'OKctl');
	for (let i=0; i<2; ++i) {
		await frm.locator('body').evaluate(b=> {b.innerHTML = '<form action="/test/e2e/app/prj_frame/yesno.html"><button id="go">go</button></form>'});
		await frm.locator('#go').click();
		await expect(frm.locator('#btn')).toBeAttached();
		await page.waitForTimeout(500);
	}

	await frm.locator('#btn').focus();
	await page.keyboard.press('ArrowRight');
	await waitMes(page, 'OKrighted');
});

test('[tsy_frame]で指定した位置・不透明度・拡大・回転・大きさがフレームへ反映される', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');

	const get = ()=> page.evaluate(()=> {
		const f = <HTMLIFrameElement>document.getElementById('yesno');
		const v = (n: string)=> (<any>globalThis).__sn.val(`tmp:const.sn.frm.yesno.${n}`);
		const r = f.getBoundingClientRect();
		return {
			left: f.style.left, top: f.style.top, opacity: f.style.opacity, transform: f.style.transform,
			width: f.width, height: f.height, w: Math.round(r.width), h: Math.round(r.height),
			vAlpha: Number(v('alpha')), vX: v('x'), vY: v('y'), vW: v('width'),
		};
	});
	const scale = await page.evaluate(()=> Number((<HTMLIFrameElement>document.getElementById('yesno')).width) /200);
	await jump(page, '*tsy');
	await waitMes(page, 'OKtsy');
	const r = await get();
	expect(r).toMatchObject({
		opacity: '0.5', transform: 'scale(2, 1) rotate(90deg)',
		width: String(300 *scale), height: String(150 *scale),
		vAlpha: 0.5, vX: 100, vY: 50, vW: 300,
	});
	// y='=30' は現在値（20）への相対指定
	const base = await page.evaluate(()=> {
		const f = <HTMLIFrameElement>document.getElementById('yesno');
		return {left: parseFloat(f.style.left), top: parseFloat(f.style.top)};
	});

	// path= の区間もフレームへ反映される（0 の指定を含む）
	await jump(page, '*tsy_path');
	await waitMes(page, 'OKtsy_path');
	const p = await page.evaluate(()=> {
		const f = <HTMLIFrameElement>document.getElementById('yesno');
		return {left: parseFloat(f.style.left), top: parseFloat(f.style.top), opacity: f.style.opacity, transform: f.style.transform};
	});
	expect(p.left -base.left).toBeCloseTo((0 -100) *scale, 1);
	expect(p.top -base.top).toBeCloseTo((0 -50) *scale, 1);
	expect(p.opacity).toBe('0');
	expect(p.transform).toBe('scale(2, 1) rotate(90deg)');	// 指定しない属性は変わらない
});

test('[tsy_frame]の実行中に[frame]で指定した属性は、開始前の値へ戻らない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await jump(page, '*tsy_mix');
	await waitMes(page, 'OKtsy_mix');

	expect(await page.evaluate(()=> {
		const f = <HTMLIFrameElement>document.getElementById('yesno');
		const v = (n: string)=> Number((<any>globalThis).__sn.val(`tmp:const.sn.frm.yesno.${n}`));
		return [v('x'), v('alpha'), f.style.opacity, f.style.transform];
	})).toEqual([77, 0.2, '0.2', expect.stringMatching(/^scale\(1(, 1)?\) rotate\(45deg\)$/)]);	// 回転は path= の JSON 指定（Firefox は scale(1) と書く）
});

test('[tsy_frame]に数値でない値を指定しても、フレームの値は壊れない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const aLog: string[] = [];
	page.on('console', m=> aLog.push(m.text()));
	await page.evaluate(()=> {(<any>globalThis).__sn.jump('*tsy_nan')});

	await expect.poll(()=> aLog.join('\n')).toContain('属性 x の値【abc】が数値ではありません');
	expect(await page.evaluate(()=> Number((<any>globalThis).__sn.val('tmp:const.sn.frm.yesno.x')))).toBe(0);
});

test('[frame disabled=true]は、フレーム内の遷移先の部品にも効く', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await jump(page, '*disabled_move');
	await waitMes(page, 'OKdisabled_move');

	await frm.locator('body').evaluate(b=> {b.ownerDocument.location.href = '/test/e2e/app/prj_frame/yesno.html'});
	await page.waitForTimeout(500);
	await expect(frm.locator('#btn')).toBeDisabled();
});

test('[tsy_frame]の path= は不透明度の相対指定が効き、数値でない値は無視する', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await jump(page, '*tsy_path_alpha');
	await waitMes(page, 'OKtsy_path_alpha');

	const [x, alpha] = await page.evaluate(()=> ['x', 'alpha'].map(n=> Number((<any>globalThis).__sn.val(`tmp:const.sn.frm.yesno.${n}`))));
	expect(x).toBe(10);
	expect(alpha).toBeCloseTo(0.3, 5);	// 相対指定は[tsy_frame]開始時の値（0.8）が基準
});

test('[frame disabled=true]はフレーム内の textarea にも効く', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.insertAdjacentHTML('beforeend', '<textarea id="ta"></textarea>')});
	await jump(page, '*disabled_move');
	await waitMes(page, 'OKdisabled_move');

	await expect(frm.locator('#ta')).toBeDisabled();
});

test('[frame]で指定しない属性は、今の値のまま', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await jump(page, '*frame_part');
	await waitMes(page, 'OKframe_part');

	expect(await page.evaluate(()=> ['x', 'y', 'scale_x', 'rotate'].map(n=> Number((<any>globalThis).__sn.val(`tmp:const.sn.frm.yesno.${n}`))))).toEqual([77, 20, 2, 45]);
	expect(await page.evaluate(()=> (<HTMLIFrameElement>document.getElementById('yesno')).style.transform)).toBe('scale(2, 1) rotate(45deg)');
});

test('[tsy_frame]にレイヤ用の属性を指定すると、分かるエラーになる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const aLog: string[] = [];
	page.on('console', m=> aLog.push(m.text()));
	await page.evaluate(()=> {(<any>globalThis).__sn.jump('*tsy_attr')});

	await expect.poll(()=> aLog.join('\n')).toContain('属性 rotation はフレームでは使えません');
});

test('フレームが別オリジンのページへ遷移しても、例外にならない', async ({page, browserName})=> {
	const aErr: string[] = [];
	page.on('pageerror', e=> aErr.push(e.message));
	await page.route('http://other.invalid/**', r=> r.fulfill({body: '<!doctype html><p>other</p>', contentType: 'text/html'}));
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');

	await page.frameLocator('#yesno').locator('body').evaluate(b=> {b.ownerDocument.location.href = 'http://other.invalid/a.html'});
	await expect(page.frameLocator('#yesno').locator('p')).toHaveText('other');
	await page.waitForTimeout(500);
	await jump(page, '*disabled_move');
	await waitMes(page, 'OKdisabled_move');
	// WebKit は、別オリジンの contentDocument が null を返すだけでも pageerror を出す
	if (browserName !== 'webkit') expect(aErr).toEqual([]);
});

test('フレームが body の無い文書へ遷移しても、例外にならない', async ({page})=> {
	const aErr: string[] = [];
	page.on('pageerror', e=> aErr.push(e.message));
	await page.route('**/prj_frame/a.svg', r=> r.fulfill({body: '<svg xmlns="http://www.w3.org/2000/svg"/>', contentType: 'image/svg+xml'}));
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');

	await page.frameLocator('#yesno').locator('body').evaluate(b=> {b.ownerDocument.location.href = '/test/e2e/app/prj_frame/a.svg'});
	await page.waitForTimeout(800);
	expect(aErr).toEqual([]);
});

test('path= の先頭の区間が終わった後でも、[stop_tsy]で残りを畳める', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await jump(page, '*tsy_stop');
	await page.waitForTimeout(1500);	// 3区間（各1秒）の2区間目
	await clickNextAway(page);
	await waitMes(page, 'OKtsy_stopped');

	expect(await page.evaluate(()=> Number((<any>globalThis).__sn.val('tmp:const.sn.frm.yesno.x')))).toBe(300);
});
