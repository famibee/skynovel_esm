/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// FrameMng.ts の#set_frame()：[frame disabled=]反映がinput/selectのみでbutton要素が
//	抜けていた不具合（bluesnovel側27034c0で先に発覚・修正）の回帰確認。
//	iframe内の実DOMを見る必要があるためブラウザでしか確かめられない

import {test, expect} from '@playwright/test';
import {gotoSn, jump, mesStr, raf2, waitMes, waitStop} from './snPage';
import {must} from '../must';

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
		()=> (<HTMLIFrameElement>document.getElementById('yesno'))
			// id が無い要素（''）も null にする
			// eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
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

test('フレーム内の文字入力欄には文字が打て、読み進みもしない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.insertAdjacentHTML('beforeend', '<input id="txt"><textarea id="area"></textarea><div id="edit" contenteditable="true"></div>');
	});

	await frm.locator('#txt').pressSequentially('a b');
	await frm.locator('#txt').press('ArrowDown');
	await frm.locator('#txt').press('Enter');
	await expect(frm.locator('#txt')).toHaveValue('a b');

	await frm.locator('#area').pressSequentially('c\nd');
	await expect(frm.locator('#area')).toHaveValue('c\nd');

	await frm.locator('#edit').pressSequentially('ef');
	await expect(frm.locator('#edit')).toHaveText('ef');

	await raf2(page);
	expect(await mesStr(page)).not.toContain('むこうにした');
});

// アプリ版の blur() は cvs.focus() しか呼ばず、canvas に tabindex が無いので何も起きない。
//	E2Eで動くのはWeb版（globalThis.focus()でも外れる）なので、isApp の FocusMng を直に作る。
//	フォーカスの輪に無い要素は off() でも外れないので、blur() 自身が外せるかを見られる
test('アプリ版の FocusMng.blur()でフレーム内のフォーカスが外れ、下キーが親に届く', async ({page, browserName})=> {
	// アプリ版は Electron（＝Chromium）だけ。WebKit は iframe.blur() で外れない（Web 版の globalThis.focus() では外れる）
	test.skip(browserName !== 'chromium', 'アプリ版の経路は Chromium のみ');
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await page.frameLocator('#yesno').locator('#btn').focus();
	const activeTag = ()=> page.evaluate(()=> document.activeElement?.tagName);
	expect(await activeTag()).toBe('IFRAME');

	await page.evaluate(async path=> {
		const {FocusMng} = <typeof import('../../src/sn/FocusMng')>await import(/* @vite-ignore */ path);
		// FocusMng が見るのは isApp だけ
		type T_SYS = ConstructorParameters<typeof FocusMng>[1];
		new FocusMng(document.createElement('canvas'), <T_SYS><unknown>{isApp: true}).blur();
		document.addEventListener('keydown', e=> {globalThis.__key = e.key}, {capture: true});	// 本体側の stopImmediatePropagation() より先に拾う
	}, '/src/sn/FocusMng.ts');
	expect(await activeTag()).toBe('BODY');

	await page.keyboard.press('ArrowDown');
	expect(await page.evaluate(()=> <unknown>globalThis.__key)).toBe('ArrowDown');
});

test('フレーム内の文字入力欄とそのラベルをクリックしても読み進まない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.innerHTML = '<input id="txt" size="5"><br><label id="lbl" for="txt">なまえ</label><br><span id="other">そと</span>';
	});

	await frm.locator('#txt').click();
	await raf2(page);
	await frm.locator('#lbl').click();
	await raf2(page);
	expect(await mesStr(page)).not.toContain('むこうにした');

	// 入力欄以外のクリックでも読み進まない。下キーは進む
	await waitStop(page);
	await frm.locator('#other').click();
	await page.waitForTimeout(300);
	expect(await mesStr(page)).not.toContain('むこうにした');
	await frm.locator('body').press('ArrowDown');
	await waitMes(page, 'むこうにした');
});

test('フレーム内の文字入力欄の右クリックは、ブラウザのメニューに任せる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.innerHTML = '<input id="txt" size="5"><br><span id="other">そと</span>';
		// 本体側の stopImmediatePropagation() に左右されないよう、capture で掴んで後から結果を見る
		b.ownerDocument.addEventListener('contextmenu', e=> {globalThis.__ev = e}, {capture: true});
	});
	const prevented = ()=> frm.locator('body').evaluate(()=> globalThis.__ev.defaultPrevented);

	await frm.locator('#txt').click({button: 'right'});
	expect(await prevented()).toBe(false);

	// 入力欄以外はこれまで通り（本体の rightclick になる）
	await frm.locator('#other').click({button: 'right'});
	expect(await prevented()).toBe(true);
});

test('フレーム内の文字入力欄でホイールを回しても downwheel が発火しない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.innerHTML = '<textarea id="area" rows="2" cols="5">1\n2\n3\n4\n5\n6</textarea><br><span id="other">そと</span>';
	});
	await jump(page, '*wheel');
	await waitStop(page);

	await frm.locator('#area').hover();
	await page.mouse.wheel(0, 100);
	await expect.poll(()=> frm.locator('#area').evaluate(e=> e.scrollTop)).toBeGreaterThan(0);
	await page.waitForTimeout(500);	// 連続ホイールをまとめる待ち（EventMng #ev_wheel_waitstop）も抜ける
	expect(await mesStr(page)).not.toContain('OKwheeled');

	// 入力欄以外のホイールはこれまで通り発火する。
	//	実操作のホイールは親ページまでスクロールして座標がずれることがあるので、直に送る
	await frm.locator('#other').dispatchEvent('wheel', {deltaY: 100});
	await waitMes(page, 'OKwheeled');
});

// ゲームパッドは合成イベントを欄へ送る。ブラウザは処理しないので、本体が受ける
test('フレーム内の文字入力欄でも、合成のキーイベントは本体に届く', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.innerHTML = '<input id="txt">'});

	await waitStop(page);
	await frm.locator('#txt').dispatchEvent('keydown', {key: 'ArrowDown', bubbles: true});
	await waitMes(page, 'むこうにした');
});

test('フレーム内の<form>の入力欄で Enter を押しても、再読み込みされない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.innerHTML = '<form><input id="txt"></form>';
		b.querySelector('form')?.addEventListener('submit', ()=> {b.dataset.submitted = 'y'});
	});

	await frm.locator('#txt').fill('abc');
	await frm.locator('#txt').press('Enter');
	await expect(frm.locator('body')).toHaveAttribute('data-submitted', 'y');
	await page.waitForTimeout(500);	// 遷移するなら起きるのを待つ
	await expect(frm.locator('#txt')).toHaveValue('abc');
});

test('フレーム内の readonly の欄は、下キーで読み進められ、クリックでは進まない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.innerHTML = '<textarea id="area" readonly rows="2" cols="5">a</textarea>'});

	await waitStop(page);
	await frm.locator('#area').click();
	await page.waitForTimeout(300);
	expect(await mesStr(page)).not.toContain('むこうにした');
	await frm.locator('#area').press('ArrowDown');
	await waitMes(page, 'むこうにした');
	await waitStop(page);
	await frm.locator('#area').press('ArrowDown');
	await waitMes(page, 'もどした');
});

test('フレーム内の select はキーボードで選べ、クリックしても読み進まない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.innerHTML = '<select id="sel"><option>apple</option><option>banana</option></select>'});
	const sel = frm.locator('#sel');

	await sel.click();
	await sel.press('Escape');
	await sel.press('b');	// 頭文字での選択
	await expect(sel).toHaveValue('banana');
	await raf2(page);
	expect(await mesStr(page)).not.toContain('むこうにした');
});

const setBody = async (page: import('@playwright/test').Page, html: string)=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate((b, h)=> {b.innerHTML = h}, html);
	await waitStop(page);
	return frm;
};
const notAdvanced = async (page: import('@playwright/test').Page)=> {
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('むこうにした');
};
const isSkipping = (page: import('@playwright/test').Page)=> page.evaluate(()=> globalThis.__sn.isSkipping());

// リストボックスは、イベントの対象が SELECT でなく OPTION になる
test('フレーム内のリストボックスは項目をクリックで選べ、読み進まない', async ({page, browserName})=> {
	test.skip(browserName === 'webkit', 'Playwright の WebKit は option の位置を返せず、click できない');
	const frm = await setBody(page, '<select id="sel" size="3"><option>a</option><optgroup label="g"><option id="o">b</option></optgroup></select>');

	await frm.locator('#o').click();
	await expect(frm.locator('#sel')).toHaveValue('b');
	await frm.locator('#o').click({button: 'right'});
	await frm.locator('#o').dispatchEvent('wheel', {deltaY: 100, bubbles: true});
	await notAdvanced(page);
});

test('フレーム内のチェックボックス・ラジオ・スライダーはマウスとキーで操作でき、読み進まない', async ({page})=> {
	const frm = await setBody(page, '<label id="lbl"><input type="checkbox" id="c">c</label><br><input type="radio" name="n" id="r1" checked><input type="radio" name="n" id="r2"><br><input type="range" id="r" min="0" max="10" value="0" style="width:100px">');
	const c = frm.locator('#c');
	await c.click();
	await expect(c).toBeChecked();
	await frm.locator('#lbl').click({position: {x: 22, y: 8}});
	await expect(c).not.toBeChecked();
	await c.press(' ');
	await expect(c).toBeChecked();

	await frm.locator('#r1').press('ArrowRight');
	await expect(frm.locator('#r2')).toBeChecked();

	const r = frm.locator('#r');
	const bb = must(await r.boundingBox());
	await page.mouse.move(bb.x +5, bb.y +bb.height /2);
	await page.mouse.down();
	await page.mouse.move(bb.x +95, bb.y +bb.height /2, {steps: 5});
	await page.mouse.up();
	await expect(r).toHaveValue('10');
	await r.press('ArrowLeft');
	await expect(r).toHaveValue('9');
	await r.press('Home');
	await expect(r).toHaveValue('0');
	await notAdvanced(page);

	// 部品が使わないキーは、これまで通り読み進みに使う
	await c.press('ArrowDown');
	await waitMes(page, 'むこうにした');
});

test('入力欄でのキー長押しは、押しっぱなしスキップにならない', async ({page})=> {
	const frm = await setBody(page, '<input id="txt"><span id="other" tabindex="0">そと</span>');
	const repeat = (id: string)=> async ()=> {
		await frm.locator(id).focus();
		await page.keyboard.down('Control');
		await page.keyboard.down('Control');	// 2回目は repeat になる
	};

	await repeat('#txt')();
	expect(await isSkipping(page)).toBe(false);
	await page.keyboard.up('Control');

	await repeat('#other')();
	expect(await isSkipping(page)).toBe(true);
	// 親とフレームの間でフォーカスが移っただけの blur では、解除しない
	const blur = ()=> frm.locator('body').evaluate(b=> new Promise<void>(re=> {
		b.ownerDocument.defaultView?.dispatchEvent(new Event('blur'));
		setTimeout(re, 50);
	}));
	await blur();
	expect(await isSkipping(page)).toBe(true);
	// 押したままページからフォーカスが外れたら、解除する
	await page.evaluate(()=> {document.hasFocus = ()=> false});
	await blur();
	expect(await isSkipping(page)).toBe(false);
	await page.keyboard.up('Control');
});

test('別オリジンへ遷移したフレームへフォーカスが移ったら、押しっぱなしスキップは解除する', async ({page})=> {
	await page.route('http://other.invalid/**', r=> r.fulfill({body: '<!doctype html><p>other</p>', contentType: 'text/html'}));
	const frm = await setBody(page, '<span id="other" tabindex="0">そと</span>');
	await frm.locator('#other').focus();
	await page.keyboard.down('Control');
	await page.keyboard.down('Control');
	expect(await isSkipping(page)).toBe(true);

	await frm.locator('body').evaluate(b=> {b.ownerDocument.location.href = 'http://other.invalid/a.html'});
	await expect(page.frameLocator('#yesno').locator('p')).toHaveText('other');
	await page.evaluate(()=> new Promise<void>(re=> {
		document.getElementById('yesno')?.focus();
		globalThis.dispatchEvent(new Event('blur'));
		setTimeout(re, 50);
	}));
	expect(await isSkipping(page)).toBe(false);
	await page.keyboard.up('Control');
});

// 実機の代わりに navigator.getGamepads を差し替え、本体の GamepadMng から通す
test('ゲームパッドのスティックは、フレーム内の入力欄にフォーカスがあっても左右が届く', async ({page})=> {
	const frm = await setBody(page, '<input id="txt">');
	await jump(page, '*right');
	await waitStop(page);
	await expect(frm.locator('#txt')).toBeFocused();

	await page.evaluate(()=> {
		const pad = {index: 0, axes: [1, 0], buttons: []};
		Object.defineProperty(navigator, 'getGamepads', {configurable: true, value: ()=> [pad]});
		document.hasFocus = ()=> true;
	});
	await waitMes(page, 'OKrighted');
});

// サンプルは左右キーをフォーカス移動に割り当てる。部品の上でもそれを優先する
for (const [nm, html, id] of <const>[
	['スライダー', '<input type="range" id="c" min="0" max="10" value="5">', 'c'],
	['ラジオボタン', '<input type="radio" name="n" id="c" checked><input type="radio" name="n">', 'c'],
	['select', '<select id="c" size="2"><option selected>a</option><option>b</option></select>', 'c'],
]) test(`フレーム内の${nm}の上でも、シナリオがイベントを予約したキーはシナリオが受ける`, async ({page})=> {
	const frm = await setBody(page, html);
	const state = ()=> frm.locator(`#${id}`).evaluate(e=> {
		const c = <HTMLInputElement>e;
		return `${c.value} ${String(c.checked)}`;
	});
	await jump(page, '*ctl');
	await waitStop(page);
	const before = await state();

	await frm.locator(`#${id}`).press('ArrowRight');
	await waitMes(page, 'OKrighted');
	expect(await state()).toBe(before);
});

test('フレーム内のスライダーは、予約の無いキーなら[p]待ちの下キーでも操作できる', async ({page})=> {
	const frm = await setBody(page, '<input type="range" id="r" min="0" max="10" value="5">');
	await frm.locator('#r').press('ArrowDown');	// [p]が読み進み用に持つキー
	await expect(frm.locator('#r')).toHaveValue('4');
	await notAdvanced(page);

	await jump(page, '*ctl');
	await waitStop(page);
	await frm.locator('#r').press('ArrowLeft');	// 右だけ予約している
	await expect(frm.locator('#r')).toHaveValue('3');
});

// 行き先を書いたフォームは意図した遷移。読み込み直した文書にもイベントが張り直される
test('フレーム内の action を指定した<form>は送信でき、遷移先でも下キーが効く', async ({page})=> {
	const frm = await setBody(page, '<form action="prj_frame/yesno.html"><input id="txt" name="q"></form>');

	await frm.locator('#txt').press('Enter');
	await expect(frm.locator('#btn')).toBeVisible();
	await page.waitForTimeout(500);	// onload を待つ
	await waitStop(page);
	await frm.locator('#btn').press('ArrowDown');
	await waitMes(page, 'むこうにした');
});

test('登録したラジオボタン群で実キーの上下を押しても、通知は1回', async ({page})=> {
	const frm = await setBody(page, '<span id="g"><input type="radio" name="n" id="a" checked><input type="radio" name="n" id="b"><input type="radio" name="n" id="c"></span>');
	await page.evaluate(async path=> {
		const {FocusMng} = <typeof import('../../src/sn/FocusMng')>await import(/* @vite-ignore */ path);
		// FocusMng が見るのは isApp だけ
		type T_SYS = ConstructorParameters<typeof FocusMng>[1];
		const d = (<HTMLIFrameElement>document.getElementById('yesno')).contentDocument;
		const g = d?.getElementById('g');
		if (! d || ! g) throw new Error('部品がありません');
		g.addEventListener('click', ()=> {d.body.dataset.n = String(Number(d.body.dataset.n ?? 0) +1)});
		new FocusMng(document.createElement('canvas'), <T_SYS><unknown>{isApp: false}).add(g, ()=> true, ()=> { /* empty */ });
	}, '/src/sn/FocusMng.ts');

	await frm.locator('#a').focus();
	await page.keyboard.press('ArrowDown');
	await expect(frm.locator('#b')).toBeChecked();
	await expect(frm.locator('body')).toHaveAttribute('data-n', '1');
});


// Safari と PC版 Firefox には無いもの。参照すると起動やクリックが例外で止まる
test('DisposableStack と TouchEvent が無いブラウザでも起動し、フレーム内のクリックが例外にならない', async ({page})=> {
	await page.addInitScript(()=> {
		Reflect.deleteProperty(globalThis, 'DisposableStack');
		Reflect.deleteProperty(globalThis, 'TouchEvent');
	});
	const errs: string[] = [];
	page.on('pageerror', e=> errs.push(e.message));
	const frm = await setBody(page, '<span id="other">そと</span>');

	await frm.locator('#other').click();
	await page.waitForTimeout(300);
	expect(errs).toEqual([]);
});

test('[event dom=]で予約した部品のキー操作でも、自動読みは止まる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.insertAdjacentHTML('beforeend', '<div id="grp"><input type="radio" name="g" checked><input type="radio" name="g"></div>')});
	await jump(page, '*radio');
	await waitMes(page, 'OKradio');
	await waitStop(page);
	const auto = (v?: boolean)=> page.evaluate(v=> globalThis.__sn.auto(v ?? undefined), v ?? null);

	await auto(true);
	await frm.locator('#grp input').first().press('ArrowDown');
	await expect.poll(()=> auto()).toBe(false);
});

test('フレーム内の入力欄や部品を操作すると、自動読みは止まる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.insertAdjacentHTML('beforeend', '<input id="txt" size="4"><input type="checkbox" id="chk">');
	});
	const auto = (v?: boolean)=> page.evaluate(v=> globalThis.__sn.auto(v ?? undefined), v ?? null);

	const aOp: [string, ()=> Promise<void>][] = [
		['部品のクリック',	()=> frm.locator('#chk').click()],
		['入力欄のキー',	()=> frm.locator('#txt').press('a')],
		['入力欄の右クリック',	()=> frm.locator('#txt').click({button: 'right'})],
		// 実操作のホイールは欄の位置しだいで届かないので、直に送る
		['入力欄のホイール',	()=> frm.locator('#txt').dispatchEvent('wheel', {deltaY: 100, bubbles: true})],
	];
	await frm.locator('#txt').focus();
	for (const [nm, op] of aOp) {
		await auto(true);
		await op();
		await expect.poll(()=> auto(), {message: nm}).toBe(false);
	}
});

test('ラジオボタン群の中で実キーの Enter を押すと、次の項目へ移る', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.insertAdjacentHTML('beforeend', '<div id="grp"><input type="radio" name="r" id="r1" checked><input type="radio" name="r" id="r2"></div>');
	});
	await jump(page, '*radio');
	await waitMes(page, 'OKradio');
	await waitStop(page);
	await frm.locator('#r1').focus();

	await page.keyboard.press('Enter');
	await expect(frm.locator('#r2')).toBeChecked();
	await raf2(page);
	expect(await mesStr(page)).toContain('OKradio');	// 読み進まない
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

test('ラジオボタン群の中の他の部品は、上下キーで操作されない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.insertAdjacentHTML('beforeend', '<div id="grp"><input type="radio" name="r" id="r1" checked><input type="button" id="bt" value="b" onclick="this.value+=\'!\'"><input type="radio" name="r" id="r2"><input type="text" id="tx"></div>');
	});
	await jump(page, '*radio');
	await waitMes(page, 'OKradio');
	await waitStop(page);

	await frm.locator('#tx').focus();
	await page.keyboard.press('ArrowDown');
	await raf2(page);
	await expect(frm.locator('#r1')).toBeChecked();

	await frm.locator('#r1').focus();
	await page.keyboard.press('Enter');
	await expect(frm.locator('#r2')).toBeChecked();
	await expect(frm.locator('#bt')).toHaveValue('b');
});

test('隠した選択肢は、ゲームパッドの上下で選ばれない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.insertAdjacentHTML('beforeend', '<select id="sel"><option>a</option><option hidden>b</option><option style="display:none">c</option><optgroup hidden label="g"><option>d</option></optgroup><option>e</option></select>');
	});
	await jump(page, '*select');
	await waitMes(page, 'OKselect');
	await waitStop(page);

	// ゲームパッドと同じ合成キー。[event]で予約した select は、値の変更で飛ぶ
	await frm.locator('#sel').dispatchEvent('keydown', {key: 'ArrowDown', bubbles: true});
	await expect(frm.locator('#sel')).toHaveValue('e');
	await waitMes(page, 'OKselected');
});

test('フレーム内の select をクリックしただけでは、予約したラベルへ飛ばない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {
		b.insertAdjacentHTML('beforeend', '<select id="sel" size="3"><option selected>a</option><option>b</option></select>');
	});
	await jump(page, '*select');
	await waitMes(page, 'OKselect');
	await waitStop(page);

	// 先頭の選択済みの項目の位置を押す（WebKit は option を直接クリックできない）。選択は変わらない
	await frm.locator('#sel').click({position: {x: 5, y: 5}});
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('OKselected');
	await frm.locator('#sel').selectOption('b');
	await waitMes(page, 'OKselected');
});

test('フレーム内でページ遷移しても、[add_frame]後に変えた組み込み変数は戻らない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await jump(page, '*move');
	await waitMes(page, 'OKmove');
	const x = ()=> page.evaluate(()=> globalThis.__sn.val('tmp:const.sn.frm.yesno.x'));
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

test('予約した select は、決定（Enter／ゲームパッド）でも飛ぶ', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.insertAdjacentHTML('beforeend', '<select id="sel"><option>a</option><option>b</option></select>')});
	await jump(page, '*select');
	await waitMes(page, 'OKselect');
	await waitStop(page);

	await frm.locator('#sel').dispatchEvent('keydown', {key: 'Enter', bubbles: true});
	await waitMes(page, 'OKselected');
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
		const v = (n: string)=> globalThis.__sn.val(`tmp:const.sn.frm.yesno.${n}`);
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
		const v = (n: string)=> Number(globalThis.__sn.val(`tmp:const.sn.frm.yesno.${n}`));
		return [v('x'), v('alpha'), f.style.opacity, f.style.transform];
	})).toEqual([77, 0.2, '0.2', expect.stringMatching(/^scale\(1(, 1)?\) rotate\(45deg\)$/)]);	// 回転は path= の JSON 指定（Firefox は scale(1) と書く）
});

test('[tsy_frame]に数値でない値を指定しても、フレームの値は壊れない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const aLog: string[] = [];
	page.on('console', m=> aLog.push(m.text()));
	await page.evaluate(()=> {globalThis.__sn.jump('*tsy_nan')});

	await expect.poll(()=> aLog.join('\n')).toContain('属性 x の値【abc】が数値ではありません');
	expect(await page.evaluate(()=> Number(globalThis.__sn.val('tmp:const.sn.frm.yesno.x')))).toBe(0);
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

	const [x, alpha] = await page.evaluate(()=> ['x', 'alpha'].map(n=> Number(globalThis.__sn.val(`tmp:const.sn.frm.yesno.${n}`))));
	expect(x).toBe(10);
	expect(alpha).toBeCloseTo(0.3, 5);	// 相対指定は[tsy_frame]開始時の値（0.8）が基準
});

test('フレーム内の色選択を押しても、読み進まない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.innerHTML = '<input type="color" id="col">'});
	await waitStop(page);

	await frm.locator('#col').click();
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('むこうにした');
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

	expect(await page.evaluate(()=> ['x', 'y', 'scale_x', 'rotate'].map(n=> Number(globalThis.__sn.val(`tmp:const.sn.frm.yesno.${n}`))))).toEqual([77, 20, 2, 45]);
	expect(await page.evaluate(()=> (<HTMLIFrameElement>document.getElementById('yesno')).style.transform)).toBe('scale(2, 1) rotate(45deg)');
});

test('[tsy_frame]にレイヤ用の属性を指定すると、分かるエラーになる', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const aLog: string[] = [];
	page.on('console', m=> aLog.push(m.text()));
	await page.evaluate(()=> {globalThis.__sn.jump('*tsy_attr')});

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

	expect(await page.evaluate(()=> Number(globalThis.__sn.val('tmp:const.sn.frm.yesno.x')))).toBe(300);
});

test('予約した input type=button は、実キーの Enter で一度だけ押される', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate(b=> {b.innerHTML = '<input type="button" id="b" value="0" onclick="this.value = String(Number(this.value) +1)">'});
	await jump(page, '*inbtn');
	await waitMes(page, 'OKinbtn');
	await waitStop(page);

	await frm.locator('#b').press('Enter');
	await page.waitForTimeout(300);
	await expect(frm.locator('#b')).toHaveValue('1');
});

for (const [nm, html, key, clicks] of <const>[
	['button の Enter', '<button id="b" value="0">B</button>', 'Enter', '1'],
	['button の Space', '<button id="b" value="0">B</button>', ' ', '1'],
	['input type=submit の Enter', '<input type="submit" id="b" value="0">', 'Enter', '1'],
	['リンクの Enter', '<a id="b" href="#x">B</a>', 'Enter', '1'],
]) test(`予約していないフレーム内の${nm}は、部品を実行して読み進まない`, async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	const frm = page.frameLocator('#yesno');
	await frm.locator('body').evaluate((b, h)=> {
		b.innerHTML = h;
		b.querySelector('#b')?.addEventListener('click', e=> {
			e.preventDefault();	// リンクの移動やフォーム送信はしない
			const t = <HTMLElement>e.currentTarget;
			t.dataset.n = String(Number(t.dataset.n ?? 0) +1);
		});
	}, html);
	await waitStop(page);

	await frm.locator('#b').press(key === ' ' ?'Space' :key);
	await page.waitForTimeout(500);
	await expect(frm.locator('#b')).toHaveAttribute('data-n', clicks);
	expect(await mesStr(page)).toContain('よみこんだ');
});

test('フレーム内のボタンにいても、予約されたキーはシナリオが受ける', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await jump(page, '*press_resv');
	await waitMes(page, 'OKpress_resv');
	await waitStop(page);

	await page.frameLocator('#yesno').locator('#btn').press('Enter');
	await waitMes(page, 'OKpressed');
});

test('dom= で予約したフレーム内のボタンは、実キーの Space でも発火する', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await jump(page, '*press_dom');
	await waitMes(page, 'OKpress_dom');
	await waitStop(page);

	await page.frameLocator('#yesno').locator('#btn').press('Space');
	await waitMes(page, 'OKpressed');
});

test('フレーム内のボタンのマウスクリックでは、読み進まない', async ({page})=> {
	await gotoSn(page, 'frame');
	await waitMes(page, 'よみこんだ');
	await waitStop(page);

	await page.frameLocator('#yesno').locator('#btn').click();
	await page.waitForTimeout(300);
	expect(await mesStr(page)).not.toContain('むこうにした');
});
