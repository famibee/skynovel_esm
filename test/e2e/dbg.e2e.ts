/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// デバッガ接続（?dip={"dbg":true}）の回帰確認。VSCode 拡張の代わりに、
//	Playwright の routeWebSocket で模擬デバッグサーバーを立てる。
//	・stopOnEntry の指定が届く前に、シナリオの先頭が走らない（冒頭で止まる）
//	・続行で、[call] 先のロード待ちの間に別のループが古いスクリプトを走らせない
//	  （＝ [call] や定義が二重実行されず、例外にならない）

import {test, expect} from '@playwright/test';
import {waitMes, mesStr, waitStop, clickNext, val} from './snPage';

const URL_DBG = '/test/e2e/app/index.html?prj=dbg&dip='+ encodeURIComponent('{"dbg":true,"port":3776}');

async function connectDbg(page: import('@playwright/test').Page, onStop: (send: (type: string, ri?: string)=> void)=> void, isReplyAuth = true) {
	const aSnd: string[] = [];	// sn → デバッガ（[type, レイヤ名]）
	const aErr: string[] = [];
	const aMsg: [string, {[nm: string]: unknown}][] = [];	// 送られた中身
	let sendAuth = ()=> { /* empty */ };	// 遅れて auth を返す用
	page.on('pageerror', e=> {aErr.push(String(e))});
	await page.routeWebSocket(/localhost:3776/, ws=> {
		ws.onMessage(m=> {
			const [type, o] = <[string, {[nm: string]: unknown}]>JSON.parse(String(m));
			aMsg.push([type, o]);
			aSnd.push(type === '_recodeDesign' ?`${type}:${String(o.layer)}` :type);
			sendAuth = ()=> {
				ws.send(JSON.stringify(['auth', {t: '', stopOnEntry: true,
					hBreakpoint: {hFn2hLineBP: {}, aFunc: [], aData: []}}]));
			};
			if (type === 'hi' && isReplyAuth) setTimeout(sendAuth, 300);	// 実機のように、少し遅れて届く
			if (type === 'stopOnEntry') onStop((t, ri = 'r1')=> {ws.send(JSON.stringify([t, {ri}]))});
		});
	});
	return {aSnd, aErr, aMsg, sendAuth: ()=> {sendAuth()}};
}

test('デバッガ接続：冒頭で止まり、続行で[call]先の定義が一度ずつ実行される', async ({page})=> {
	const {aSnd, aErr} = await connectDbg(page, send=> {setTimeout(()=> {send('continue')}, 500)});
	await page.goto(URL_DBG);
	await waitMes(page, 'おわり');

	// stopOnEntry の前に、シナリオのタグは1つも走っていない
	const iStop = aSnd.indexOf('stopOnEntry');
	expect(iStop).toBeGreaterThanOrEqual(0);
	expect(aSnd.slice(0, iStop).filter(v=> v.startsWith('_recodeDesign'))).toEqual([]);

	// 続行後は、各レイヤの追加が一度ずつ
	for (const lay of ['a1', 'a2', 'mes']) {
		expect(aSnd.filter(v=> v === `_recodeDesign:${lay}`), lay).toHaveLength(1);
	}
	expect(aErr).toEqual([]);
});

test('デバッガ接続：hi に auth が返らなくても、待たされ続けずにシナリオが始まる', async ({page})=> {
	const {aSnd, aErr, sendAuth} = await connectDbg(page, ()=> { /* empty */ }, false);
	await page.goto(URL_DBG);
	await waitMes(page, 'おわり');	// 保留のタイムアウト（5秒）の後に始まる

	// 遅れて届いた auth では、冒頭停止の読み飛ばしをしない（止まらず、二重実行もしない）
	sendAuth();
	await page.waitForTimeout(500);
	expect(aSnd).not.toContain('stopOnEntry');
	for (const lay of ['a1', 'a2', 'mes']) {
		expect(aSnd.filter(v=> v === `_recodeDesign:${lay}`), lay).toHaveLength(1);
	}
	expect(aErr).toEqual([]);
});

test('デバッガに接続できなくても（SKYNOVEL_DBG だけ付いた状態）、シナリオは通常どおり動く', async ({page})=> {
	const aErr: string[] = [];
	page.on('pageerror', e=> {aErr.push(String(e))});
	const aLog: string[] = [];
	page.on('console', m=> {aLog.push(m.text())});
	await page.routeWebSocket(/localhost:3776/, ws=> {void ws.close()});	// 接続が成立しない
	await page.goto(URL_DBG);
	await waitMes(page, 'おわり');

	// [jump label=] が先頭から再実行されると、[call] 先の定義が二重になって例外になる
	expect(aLog.filter(v=> v.includes('すでに'))).toEqual([]);
	expect(aErr).toEqual([]);
});

test('デバッガ接続：hi の後、auth が届く前に切断されても、定義が二重実行されない', async ({page})=> {
	const aErr: string[] = [];
	const aLog: string[] = [];
	page.on('pageerror', e=> {aErr.push(String(e))});
	page.on('console', m=> {aLog.push(m.text())});
	await page.routeWebSocket(/localhost:3776/, ws=> {
		ws.onMessage(m=> {
			// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
			const [type] = JSON.parse(String(m));
			if (type === 'hi') setTimeout(()=> {void ws.close()}, 150);	// auth を返さず切る
		});
	});
	await page.goto(URL_DBG);
	await waitMes(page, 'おわり');
	await page.waitForTimeout(6000);	// 保留のタイムアウト（5秒）が残っていても、二重に始まらない

	expect(aLog.filter(v=> v.includes('すでに'))).toEqual([]);
	expect(aErr).toEqual([]);
});

test('デバッガ接続：続行後に[l]で止まっているとき切断しても、シナリオは先へ進まない', async ({page})=> {
	const aErr: string[] = [];
	page.on('pageerror', e=> {aErr.push(String(e))});
	let close = ()=> { /* empty */ };
	await page.routeWebSocket(/localhost:3776/, ws=> {
		close = ()=> {void ws.close()};
		ws.onMessage(m=> {
			// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
			const [type] = JSON.parse(String(m));
			if (type === 'hi') setTimeout(()=> {ws.send(JSON.stringify(['auth', {t: '', stopOnEntry: true,
				hBreakpoint: {hFn2hLineBP: {}, aFunc: [], aData: []}}]))}, 100);
			if (type === 'stopOnEntry') setTimeout(()=> {ws.send(JSON.stringify(['continue', {ri: 'r1'}]))}, 100);
		});
	});
	await page.goto(URL_DBG);
	await waitMes(page, 'おわり');	// [l] のクリック待ち

	close();	// デバッガ側の都合の切断。シナリオ自身の停止（[l]）を解いてはいけない
	await page.waitForTimeout(1500);
	expect(await mesStr(page)).not.toContain('つづき');
	expect(aErr).toEqual([]);
});

// デバッガが止めている間（冒頭停止・ブレーク）の切断は、再開してシナリオを続ける
for (const [nm, aFunc, stopType] of <[string, {name: string}[], string][]>[
	['冒頭停止', [], 'stopOnEntry'],
	['関数ブレーク', [{name: 'add_lay'}], 'stopOnBreakpoint'],
]) test(`デバッガ接続：${nm}で止まっているとき切断すると、再開してシナリオが進む`, async ({page})=> {
	const aErr: string[] = [];
	const aLog: string[] = [];
	page.on('pageerror', e=> {aErr.push(String(e))});
	page.on('console', m=> {aLog.push(m.text())});
	let close = ()=> { /* empty */ };
	let isStopped = false;
	await page.routeWebSocket(/localhost:3776/, ws=> {
		close = ()=> {void ws.close()};
		ws.onMessage(m=> {
			// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
			const [type] = JSON.parse(String(m));
			if (type === 'hi') setTimeout(()=> {ws.send(JSON.stringify(['auth', {t: '', stopOnEntry: aFunc.length === 0,
				hBreakpoint: {hFn2hLineBP: {}, aFunc, aData: []}}]))}, 100);
			if (type === stopType) isStopped = true;
		});
	});
	await page.goto(URL_DBG);
	await expect.poll(()=> isStopped, {timeout: 10000}).toBe(true);
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('おわり');	// 止まっている

	close();
	await waitMes(page, 'おわり');	// 切断で再開した
	expect(aLog.filter(v=> v.includes('すでに'))).toEqual([]);
	expect(aErr).toEqual([]);
});

// エラーで停止中は読み出し位置が負で、今のトークンが無い
test('デバッガ接続：エラーで停止中でも、呼び出し元を含む呼び出し履歴を返す', async ({page})=> {
	let send: (type: string, ri?: string)=> void = ()=> { /* empty */ };
	const {aSnd, aMsg} = await connectDbg(page, s=> {send = s; setTimeout(()=> {s('continue')}, 500)});
	const errs: string[] = [];
	page.on('console', m=> {if (m.type() === 'error') errs.push(m.text())});
	await page.goto(URL_DBG.replace('prj=dbg', 'prj=reload_macro'));
	await waitMes(page, 'まえ。');
	const names = (ri: string)=> (<{a: {nm: string}[]}><unknown>aMsg.find(([t])=> t === ri)?.[1]).a.map(v=> v.nm);

	// [event]の登録を済ませてから、呼び出し先で停止
	await clickNext(page);
	await waitMes(page, 'OKidx。');
	await page.evaluate(()=> {globalThis.__sn.jump('*call_halt')});
	await expect.poll(()=> errs.join('\n')).toContain('*nothing');
	send('stack', 'rStack');
	await expect.poll(()=> aSnd).toContain('rStack');
	expect(names('rStack')).toEqual(['（停止中）', '[call]']);

	// 停止中にイベントで呼んだサブルーチンからも、停止位置と呼び元が見える
	await waitStop(page);
	await page.keyboard.press('q');
	await waitMes(page, 'よびさき。');
	await waitStop(page);
	send('stack', 'rStack2');
	await expect.poll(()=> aSnd).toContain('rStack2');
	expect(names('rStack2').slice(1)).toEqual(['（停止中）', '[call]']);
});

// [load label=]の呼び出し先では、呼び元（保存先）のファイルがキャッシュに無い
test('デバッガ接続：呼び元が未読込なら、別のファイルの内容をデザイン情報として送らない', async ({page})=> {
	const {aMsg} = await connectDbg(page, s=> {setTimeout(()=> {s('continue')}, 500)});
	await page.goto(URL_DBG.replace('prj=dbg', 'prj=reload_macro'));
	await waitMes(page, 'まえ。');
	await clickNext(page);	// この後の[save place=0]まで進める
	await waitMes(page, 'OKidx。');
	aMsg.length = 0;
	await page.evaluate(()=> {globalThis.__sn.jump('*load_design')});
	await expect.poll(()=> val(page, 'tmp:design')).toBeTruthy();

	const aLay = aMsg.filter(([t, o])=> t === '_recodeDesign' && String(o[':token']).startsWith('[lay '));
	expect(aLay.filter(([, o])=> String(o[':token']).includes('design_unit'))).toEqual([]);
	expect(aMsg.filter(([t, o])=> t === '_recodeDesign' && o.design_unit)).toEqual([]);
	expect(aLay).toHaveLength(1);	// design_unit の無い方は送る
});
