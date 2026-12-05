/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2020-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {CmnLib, EVNM_KEY} from './CmnLib';
import {EventListenerCtn} from './EventListenerCtn';
import type {SysBase} from './SysBase';

import {Container} from 'pixi.js';

type IFocusBtn = {
	btn	: Container | HTMLElement;
	on	: ()=> boolean;
	off	: ()=> void;
	offEvt	: ()=> void;	// add()で張ったリスナの解除。remove()時に必須
}


export class FocusMng {
	#aBtn	: IFocusBtn[]	= [];
	#idx					= -1;
	readonly	#elc		= new EventListenerCtn;

	constructor(cvs: HTMLCanvasElement, sys: SysBase, private readonly onKey: ()=> void = ()=> { /* empty */ }) {
		this.#blurSub = sys.isApp
		? ()=> cvs.focus()
		: ()=> globalThis.focus();
	}
	destroy() {this.#aBtn = []; this.#idx = -1; this.#elc.clear()}

	add(cmp: Container | HTMLElement, on: ()=> boolean, off: ()=> void) {
//console.log(`fn:FocusMng.ts line:62 ADD idx:${this.aBtn.length} local:${(cmp as HTMLElement).localName} type:${(cmp as HTMLInputElement).type} cmp:%o`, cmp);
		// 重複チェック
		if (this.#aBtn.findIndex(b=> b.btn === cmp) >= 0) return;
		const fncFocus = ()=> {
			for (let i=this.#aBtn.length -1; i>=0; --i) {
				if (this.#aBtn[i]!.btn === cmp) {this.#idx = i; return}
			}
			this.#idx = -1;
		};
		if (cmp instanceof Container) {
			// フレーム部品に【 if (btn instanceof HTMLElement) 】が上手く使えない
			cmp.on('pointerdown', fncFocus);

			this.#aBtn.push({btn: cmp, on, off,
				offEvt: ()=> {cmp.off('pointerdown', fncFocus)}});
			return;
		}

		const offFocus = this.#elc.add(cmp, 'focus', fncFocus);

		let fnc = (_: KeyboardEvent)=> { /* empty */ };
		// 実キーの Enter でブラウザが押してくれる部品は、合成キーの時だけ click する（二度押し防止）
		let fnc4EnterSwitch: (e: KeyboardEvent)=> boolean
		= cmp.localName === 'button' || cmp.localName === 'a'
		|| cmp.localName === 'input' && /^(button|submit|reset|image)$/.test((<HTMLInputElement>cmp).type)
			? e=> ! e.isTrusted && e.key === 'Enter'
			: e=> e.key === 'Enter';
			// Enterで全画面スイッチは切り替わるが画面が全画面化しない対応
		const inp = <HTMLInputElement>cmp;
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
		switch (inp.type ?? '') {
	//	switch (btn.getAttribute('type') ?? '') {	// textareaで''になる
			// checked を直に書き換えると input が出ず、シナリオに値が伝わらないので click() する
			case 'checkbox':	fnc = ()=> {inp.click()};	break;
			case '':
				// ラジオボタン
				if (cmp.querySelectorAll('input[type]').length > 0) {
					fnc = e=> {
						// 実キーを扱うのは、群の入れ物自身と、ラジオボタン上の Enter だけ。
						//	ラジオボタン上の上下キーはブラウザが移動と通知をし、
						//	他の部品上のキーはその部品のもの
						const t = <HTMLInputElement>e.target;
						if (e.isTrusted && t !== cmp
						&& ! (t.type === 'radio' && e.key === 'Enter')) return;
						this.#radio_next(cmp, t, e.key);
					};
					fnc4EnterSwitch = ()=> false;
				}
				break;
			case 'range':
				fnc = e=> {
					if (e.isTrusted) return;	// Gamepadのみ処理したい
					if (e.key === 'ArrowUp') inp.stepUp(); else inp.stepDown();
				};
				break;
			case 'select-one':
				fnc = e=> {
					if (e.isTrusted) return;	// Gamepadのみ処理したい
					this.#select_next(<HTMLSelectElement>cmp, e.key);
				};
				break;
			case 'text':
			case 'textarea':
				fnc = e=> {
					if (e.isTrusted) return;	// Gamepadのみ処理したい
					let cur = (inp.selectionStart ?? 0)
						+(e.key === 'ArrowUp' ?-1 :1);
					if (cur < 0) cur = 0;
					inp.setSelectionRange(cur, cur);
				};
				break;
		}
		const offKey = this.#elc.add(cmp, EVNM_KEY, (e: KeyboardEvent)=> {
			if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown'
			&& e.key !== 'Enter') return;

			e.stopImmediatePropagation();
			this.onKey();	// ここで止めるので、body 側の「操作したら自動読みを止める」は呼ばれない
			if (fnc4EnterSwitch(e)) {
				cmp.dispatchEvent(new MouseEvent('click'));
				return;
			}
			fnc(e);
		}, {passive: true});

		// spanなどでもフォーカスを持つように
		if (! cmp.hasAttribute('tabindex')) cmp.tabIndex = 0;

		this.#aBtn.push({btn: cmp, on, off,
			offEvt: ()=> {offFocus(); offKey()}});
	}
	remove(cmp: Container | HTMLElement) {
		const idx = this.#aBtn.findIndex(b=> b.btn === cmp);
		if (idx < 0) return;
		this.#aBtn[idx]!.offEvt();	// リスナも外さないと #elc に溜まり続ける
		this.#aBtn.splice(idx, 1);
		if (this.#aBtn.length === 0) this.#idx = -1;
		else if (idx <= this.#idx) --this.#idx;	// -1 でもOK
	}
	#radio_next(elm: HTMLElement, t: HTMLInputElement, key: string) {
		// 同じ群のボタンやチェックボックスは click() すると実行・反転してしまうので、ラジオボタンに限る
		const aRd = Array.from(elm.querySelectorAll<HTMLInputElement>('input[type=radio]'));
		// 入れ物に群が複数あるときは、操作されたラジオボタンの群。入れ物自身なら選択中（なければ先頭）の群
		const ref = aRd.includes(t) ?t :aRd.find(o=> o.checked) ?? aRd[0];
		const op = aRd.filter(o=> o.name === ref?.name && o.form === ref.form);	// 群はフォームごと
		const cur = op.find(o=> o.checked);
		const len = op.length;
		const step = key === 'ArrowUp' ?-1 :1;
		// どれも選ばれていなければ、向きに応じて先頭か末尾から
		const i = cur ?op.indexOf(cur) :step > 0 ?-1 :len;
		for (let n=1; n <= (cur ?len -1 :len); ++n) {	// 選べない項目は飛ばす
			const o = op[((i +step *n) %len +len) %len]!;
			if (o.matches(':disabled')) continue;

			o.click();	// click() で選ぶ。checked を直に書き換えると通知が出ない
			break;
		}
	}

	// 隣の選べる項目へ移る（端では止まる）。ブラウザの操作と同じく input と change を知らせる
	#select_next(sel: HTMLSelectElement, key: string) {
		const step = key === 'ArrowUp' ?-1 :1;
		// 何も選ばれていなければ、向きに応じて先頭か末尾から
		const from = sel.selectedIndex < 0 && step < 0 ?sel.options.length :sel.selectedIndex;
		for (let i=from +step; i>=0 && i<sel.options.length; i+=step) {
			const o = sel.options[i]!;
			if (o.matches(':disabled') || this.#isHiddenOption(o)) continue;

			sel.selectedIndex = i;
			sel.dispatchEvent(new Event('input', {bubbles: true}));
			sel.dispatchEvent(new Event('change', {bubbles: true}));
			break;
		}
	}

	// 一覧に出ない選択肢（自身か optgroup が隠されている）か
	#isHiddenOption(o: HTMLOptionElement): boolean {
		const grp = o.parentElement?.tagName === 'OPTGROUP' ?o.parentElement :null;
		return [o, grp].some(e=> e && (e.hidden
			|| e.ownerDocument.defaultView?.getComputedStyle(e).display === 'none'));
	}

	isFocus(cmp: Container | HTMLElement) {
		if (this.#idx < 0) return false;	//  || this.aBtn.length === 0 は略できる
		return this.#aBtn[this.#idx]!.btn === cmp;
	}

	prev() {
		this.#allOff();
		const len = this.#aBtn.length;
		if (len === 0) return;

		if (--this.#idx < 0) this.#idx = len -1;
		for (let i=len; i>=1; --i) {
			const j = (this.#idx +i) % len;
			if (this.#aBtn[j]!.on()) {this.#idx = j; this.#logFocus(j); return}
		}
		this.#idx = -1;
	}
	next() {
		this.#allOff();
		const len = this.#aBtn.length;
		if (len === 0) return;

		if (++this.#idx >= len) this.#idx = 0;
		for (let i=0; i<len; ++i) {
			const j = (this.#idx +i) % len;
			if (this.#aBtn[j]!.on()) {this.#idx = j; this.#logFocus(j); return}
		}
		this.#idx = -1;
	}
	readonly	#logFocus = CmnLib.debugLog
		? (i: number)=> console.log(`👾 <FocusMng idx:${String(i)} btn:%o`, this.#aBtn[i]!.btn)
		: ()=> { /* empty */ };
	getFocus(): Container | HTMLElement | null {
		if (this.#idx < 0) return null;

		this.#allOff();
		if (this.#aBtn.length === 0) {this.#idx = -1; return null}
			// #allOff()が破棄済みを間引くので、空になり得る

		if (this.#idx >= this.#aBtn.length) this.#idx = 0;
		const b = this.#aBtn[this.#idx]!;
		return b.on() ?b.btn : null;
	}

	blur() {
		this.#allOff();
		this.#idx = -1;
		// フレーム内にあるフォーカスは、親から見ると iframe が持っている。先にそれを外す
		//	（アプリ版の cvs.focus() は canvas に tabindex が無いので何もせず、非表示にした
		//	フレームがキー入力を受け続ける。bluesnovel FocusMng.ts の blur() と同じ手当て）
		(document.activeElement as HTMLElement | null)?.blur();
		this.#blurSub();
	}
	readonly	#blurSub = ()=> { /* empty */ }
	#allOff() {
		for (let i=this.#aBtn.length -1; i>=0; --i) {
			const b = this.#aBtn[i]!;
			if (this.#isAlive(b.btn)) {b.off(); continue}

			b.offEvt();	// 破棄済み。リスナごと外さないと掴んだままになる
			this.#aBtn.splice(i, 1);
		}
	}
		// 表示ツリーから外れた（＝もう使われない）btn か判定する。
		// Container の親なし判定と同じ方針を HTMLElement にも適用する
		#isAlive(btn: Container | HTMLElement) {
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
			if (btn instanceof Container) return Boolean(btn.parent);

			// フレーム内要素は、iframe が再読込されると isConnected が
			// true のままなので、文書が生きているかも併せて見る
			return btn.isConnected && Boolean(btn.ownerDocument.defaultView);
		}

}
