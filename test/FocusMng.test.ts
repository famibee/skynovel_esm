/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {GlobalRegistrator} from '@happy-dom/global-registrator';
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
if (! globalThis.document) GlobalRegistrator.register();

import {FocusMng} from '../src/sn/FocusMng';
import type {SysBase} from '../src/sn/SysBase';
import {must} from './must';

// FocusMng が見るのは isApp だけ
const sysStub = (isApp: boolean)=> <SysBase><unknown>{isApp};


// add()/remove()が対になっているかを見る。実際のリスナ本数ではなく
//	「addした回数 − removeした回数」を数えれば、非対称はそのまま差として出る
function mkElm() {
	const el = document.createElement('input');
	el.type = 'checkbox';
	let n = 0;
	const oAdd = el.addEventListener.bind(el);
	const oRmv = el.removeEventListener.bind(el);
	el.addEventListener	= (...a: Parameters<typeof oAdd>)=> {++n; oAdd(...a)};
	el.removeEventListener	= (...a: Parameters<typeof oRmv>)=> {--n; oRmv(...a)};
	return {el, live: ()=> n};
}

function mkFcs() {
	return new FocusMng(
		document.createElement('canvas'),
		sysStub(false),	// #blurSub の分岐にしか使わない
	);
}

const on = ()=> true;
const off = ()=> { /* empty */ };


it('add_registers_focus_and_key', ()=> {
	const {el, live} = mkElm();
	const fcs = mkFcs();

	fcs.add(el, on, off);
	expect(live()).toBe(2);	// focus と keydown
});

it('remove_unregisters_listeners', ()=> {
	const {el, live} = mkElm();
	const fcs = mkFcs();

	fcs.add(el, on, off);
	fcs.remove(el);
	expect(live()).toBe(0);	// 外さないと #elc に溜まり、要素も掴んだままになる
});

it('add_remove_cycles_do_not_accumulate', ()=> {
	const {el, live} = mkElm();
	const fcs = mkFcs();

	// [set_focus add='dom=…']→[set_focus del='dom=…']の往復。
	//	重複チェックは #aBtn しか見ないので、remove()の後の add()は素通りする
	for (let i=0; i<5; ++i) {
		fcs.add(el, on, off);
		fcs.remove(el);
	}
	expect(live()).toBe(0);
});

it('destroy_unregisters_listeners', ()=> {
	const {el, live} = mkElm();
	const fcs = mkFcs();

	fcs.add(el, on, off);
	fcs.destroy();
	expect(live()).toBe(0);
});

it('allOff_drops_detached_element', ()=> {
	const {el, live} = mkElm();
	const fcs = mkFcs();

	document.body.appendChild(el);
	fcs.add(el, on, off);
	expect(fcs.getFocus()).toBe(null);	// #idx が -1 のうちは null

	fcs.next();	// #idx を進めて輪に入れる
	expect(fcs.getFocus()).toBe(el);

	// 文書から外れた要素は「破棄済み」として輪から間引かれる。
	//	pixi の Container を親なしで捨てる時と同じ扱い
	el.remove();
	expect(fcs.getFocus()).toBe(null);
	expect(live()).toBe(0);
});

it('blur_releases_focus_in_app', ()=> {
	const fcs = new FocusMng(
		document.createElement('canvas'),	// tabindex が無いので focus() しても移らない
		sysStub(true),
	);
	const el = document.createElement('input');
	document.body.appendChild(el);
	el.focus();
	expect(document.activeElement).toBe(el);

	fcs.blur();
	expect(document.activeElement).not.toBe(el);
	el.remove();
});

// ゲームパッドの合成キー（isTrusted=false）はブラウザが処理しないので、値を進める
it('synthetic_arrow_moves_select_skipping_disabled', ()=> {
	const sel = document.createElement('select');
	sel.innerHTML = '<option>a</option><option disabled>b</option><option>c</option>';
	const aLog: string[] = [];
	for (const t of ['input', 'change']) sel.addEventListener(t, ()=> aLog.push(`${t}:${sel.value}`));
	mkFcs().add(sel, on, off);
	const press = (key: string)=> sel.dispatchEvent(new KeyboardEvent('keydown', {key}));

	press('ArrowDown');
	press('ArrowDown');	// 端では止まり、通知もしない
	expect(sel.value).toBe('c');
	press('ArrowUp');
	expect(sel.value).toBe('a');
	expect(aLog).toEqual(['input:c', 'change:c', 'input:a', 'change:a']);
});

// 上下キーで値を変えたら、シナリオが値を取り込めるよう通知する
it('arrow_on_checkbox_notifies_input', ()=> {
	const el = document.body.appendChild(document.createElement('input'));
	el.type = 'checkbox';
	const aLog: boolean[] = [];
	el.addEventListener('input', ()=> aLog.push(el.checked));
	mkFcs().add(el, on, off);

	el.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown'}));
	el.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowUp'}));
	expect(aLog).toEqual([true, false]);
	el.remove();
});

it('arrow_on_radio_group_notifies_click', ()=> {
	const g = document.body.appendChild(document.createElement('span'));
	g.innerHTML = '<input type="radio" name="n" value="a" checked><input type="radio" name="n" value="b">';
	const aLog: string[] = [];
	g.addEventListener('click', e=> aLog.push((<HTMLInputElement>e.target).value));
	mkFcs().add(g, on, off);

	g.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown'}));
	expect(aLog).toEqual(['b']);
	g.remove();
});

it('arrow_on_radio_group_skips_disabled', ()=> {
	const g = document.body.appendChild(document.createElement('span'));
	g.innerHTML = '<input type="radio" name="s" value="a" checked><input type="radio" name="s" value="b" disabled><input type="radio" name="s" value="c">';
	mkFcs().add(g, on, off);
	const press = (key: string)=> {
		g.dispatchEvent(new KeyboardEvent('keydown', {key}));
		return Array.from(g.querySelectorAll('input')).find(e=> e.checked)?.value;
	};

	expect([press('ArrowDown'), press('ArrowDown'), press('ArrowUp')]).toEqual(['c', 'a', 'c']);
	g.remove();
});


it('unchecked_radio_group_selects_from_the_end_of_the_direction', ()=> {
	for (const [key, want] of <const>[['ArrowDown', 'a'], ['Enter', 'a'], ['ArrowUp', 'b']]) {
		document.body.innerHTML = '<div id="g"><input type="radio" name="u" value="a"><input type="radio" name="u" value="b"><input type="radio" name="u" value="c" disabled></div>';
		const g = must(document.getElementById('g'));
		const fcs = mkFcs();
		fcs.add(g, on, off);

		g.dispatchEvent(new KeyboardEvent('keydown', {key}));
		expect(g.querySelector<HTMLInputElement>('input:checked')?.value).toBe(want);
		fcs.destroy();
	}
});

it('unselected_select_starts_from_the_end_of_the_direction', ()=> {
	for (const [key, want] of <const>[['ArrowDown', 'a'], ['ArrowUp', 'b']]) {
		const sel = document.createElement('select');
		sel.innerHTML = '<option>a</option><option>b</option><option disabled>c</option>';
		sel.selectedIndex = -1;
		const fcs = mkFcs();
		fcs.add(sel, on, off);

		sel.dispatchEvent(new KeyboardEvent('keydown', {key}));
		expect(sel.value).toBe(want);
		fcs.destroy();
	}
});

it('enter_on_radio_of_second_group_moves_within_that_group', ()=> {
	document.body.innerHTML = '<div id="g"><input type="radio" name="a" value="a1" checked><input type="radio" name="a" value="a2"><input type="radio" name="b" id="b1" value="b1" checked><input type="radio" name="b" value="b2"></div>';
	const g = must(document.getElementById('g'));
	let n = 0;
	const fcs = new FocusMng(document.createElement('canvas'), sysStub(false), ()=> {++n});
	fcs.add(g, on, off);

	must(document.getElementById('b1')).dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true}));
	expect(Array.from(g.querySelectorAll<HTMLInputElement>('input:checked')).map(e=> e.value)).toEqual(['a1', 'b2']);
	expect(n).toBe(1);	// 操作したことを知らせる（自動読みを止める）
	fcs.destroy();
});

it('radio_groups_of_the_same_name_in_different_forms_are_separate', ()=> {
	const form = (v: string)=> `<form><input type="radio" name="n" value="${v}1" checked><input type="radio" name="n" value="${v}2"></form>`;
	document.body.innerHTML = `<div id="g">${form('a')}${form('b')}</div>`;
	const g = must(document.getElementById('g'));
	const fcs = mkFcs();
	fcs.add(g, on, off);

	must(g.querySelector('[value=b1]')).dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true}));
	expect(Array.from(g.querySelectorAll<HTMLInputElement>('input:checked')).map(e=> e.value)).toEqual(['a1', 'b2']);
	fcs.destroy();
});
