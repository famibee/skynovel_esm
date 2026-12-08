/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {GlobalRegistrator} from '@happy-dom/global-registrator';
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
if (! globalThis.document) GlobalRegistrator.register();

import {GamepadMng} from '../src/sn/GamepadMng';
import type {FocusMng} from '../src/sn/FocusMng';
import {Reading, ReadingState} from '../src/sn/Reading';
import {must} from './must';


// rAF を手回しにして、1フレームごとのパッド状態を与える
let tick: FrameRequestCallback = ()=> { /* empty */ };
let pad = {index: 0, mapping: '', axes: [0, 0], buttons: [{pressed: false}, {pressed: false}]};
const aLog: string[] = [];
const log = (e: KeyboardEvent)=> aLog.push(`${e.type}:${e.key}`);

let focused: HTMLElement | null = null;
let cntGetFocus = 0;
let aSpy: {mockRestore(): void}[] = [];
let gpm: GamepadMng;
beforeEach(()=> {
	aSpy = [
		jest.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((f: FrameRequestCallback)=> {tick = f; return 1}),
		jest.spyOn(document, 'hasFocus').mockReturnValue(true),
		jest.spyOn(Reading, 'cancelAutoSkip').mockImplementation(()=> { /* empty */ }),
		jest.spyOn(Reading, 'fire').mockImplementation(()=> { /* empty */ }),
	];
	pad = {index: 0, mapping: '', axes: [0, 0], buttons: [{pressed: false}, {pressed: false}]};
	// happy-dom には getGamepads が無いので直接生やす
	Object.defineProperty(navigator, 'getGamepads', {configurable: true, value: ()=> [pad]});
	aLog.length = 0;
	document.addEventListener('keydown', log);
	document.addEventListener('keyup', log);
	ReadingState.resetFired();
	focused = null;
	cntGetFocus = 0;
	gpm = new GamepadMng(<FocusMng><unknown>{getFocus: ()=> {++cntGetFocus; return focused}});
	gpm.start();
});
afterEach(()=> {
	gpm.stop();
	document.removeEventListener('keydown', log);
	document.removeEventListener('keyup', log);
	for (const s of aSpy) s.mockRestore();
});


it('button_release_dispatches_keyup', ()=> {
	must(pad.buttons[0]).pressed = true;
	tick(0);
	tick(0);	// 押しっぱなしでは再送しない
	must(pad.buttons[0]).pressed = false;
	tick(0);

	expect(aLog).toEqual(['keydown:Enter', 'keyup:Enter']);
});

it('odd_button_release_resets_fired', ()=> {
	must(pad.buttons[1]).pressed = true;
	tick(0);
	ReadingState.isFirstFire();	// middleclick の発火で立つ
	must(pad.buttons[1]).pressed = false;
	tick(0);

	expect(ReadingState.isFirstFire()).toBe(true);
});

it('stick_without_focus_reaches_document', ()=> {
	pad.axes = [0, 1];
	tick(0);
	pad.axes = [1, 0];
	tick(0);
	pad.axes = [0, 0];
	tick(0);

	expect(aLog).toEqual([
		'keydown:ArrowDown', 'keyup:ArrowDown',
		'keydown:ArrowRight', 'keyup:ArrowRight',
	]);
});

it('release_dispatches_keyup_to_keydown_target_without_getFocus', ()=> {
	const a = document.body.appendChild(document.createElement('button'));
	const b = document.body.appendChild(document.createElement('button'));
	const aTo: string[] = [];
	a.addEventListener('keyup', ()=> aTo.push('a'));
	b.addEventListener('keyup', ()=> aTo.push('b'));
	focused = a;
	must(pad.buttons[0]).pressed = true;
	tick(0);
	focused = b;	// 押している間にフォーカスが移った
	must(pad.buttons[0]).pressed = false;
	tick(0);

	expect(aTo).toEqual(['a']);
	expect(cntGetFocus).toBe(1);	// 離した時は呼ばない（呼ぶとフォーカスを引き戻す）
	a.remove(); b.remove();
});

it('release_after_target_removed_reaches_document', ()=> {
	focused = document.body.appendChild(document.createElement('button'));
	pad.axes = [0, 1];
	tick(0);
	focused.remove();
	pad.axes = [0, 0];
	tick(0);

	expect(aLog).toEqual(['keydown:ArrowDown', 'keyup:ArrowDown']);
});

// 値の変わらない左右キーで input を送ると、スライダーの処理が呼ばれてフォーカス移動を打ち消す
it('stick_on_range_dispatches_input_only_for_up_down', ()=> {
	const r = document.body.appendChild(document.createElement('input'));
	r.type = 'range';
	let n = 0;
	r.addEventListener('input', ()=> ++n);
	focused = r;
	const tilt = (axes: number[])=> {pad.axes = axes; tick(0); pad.axes = [0, 0]; tick(0)};

	tilt([1, 0]);
	tilt([-1, 0]);
	expect(n).toBe(0);
	tilt([0, -1]);
	tilt([0, 1]);
	expect(n).toBe(2);
	r.remove();
});

it('standard_dpad_buttons_dispatch_arrow_keys', ()=> {
	pad = {index: 0, mapping: 'standard', axes: [0, 0], buttons: Array.from({length: 17}, ()=> ({pressed: false}))};
	for (const i of [12, 13, 14, 15]) {
		must(pad.buttons[i]).pressed = true;
		tick(0);
		must(pad.buttons[i]).pressed = false;
		tick(0);
	}

	expect(aLog).toEqual(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
		.flatMap(k=> [`keydown:${k}`, `keyup:${k}`]));
});

