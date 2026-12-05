/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2019-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {GlobalRegistrator} from '@happy-dom/global-registrator';
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
if (! globalThis.document) GlobalRegistrator.register();

import {CmnTween} from '../src/sn/CmnTween';
import type {IEvtMng} from '../src/sn/CmnLib';
import type {TArg} from '../src/sn/Grammar';


// CmnTween.tween() は this.#evtMng.isSkipping を参照するため、
// LayerMng.init()/destroy() 相当のライフサイクルをテストごとに再現する。
let	isSkipping = false;
const	stubEvtMng	: IEvtMng = {
	button: ()=> { /* empty */ },
	unButton: ()=> { /* empty */ },
	get isSkipping() {return isSkipping},
	hideHint: ()=> { /* empty */ },
	cvsResize: ()=> { /* empty */ },
	resvFlameEvent: ()=> ()=> { /* empty */ },
};

beforeEach(()=> {
	isSkipping = false;
	CmnTween.init(stubEvtMng);
});
afterEach(()=> {
	CmnTween.destroy();	// 前テストのトゥイーンを止める（テスト間の巻き添え防止）
});


// ==== ease() ====
it('ease_default_Linear', ()=> {
	const fnc = CmnTween.ease(undefined);
	expect(fnc(0.5)).toBe(0.5);
});
it('ease_named', ()=> {
	const fnc = CmnTween.ease('Cubic.In');
	expect(fnc(0.5)).toBe(0.125);	// 0.5 * 0.5 * 0.5
});
it('ease_invalid_throw', ()=> {
	expect(()=> CmnTween.ease('NoSuchEase')).toThrow('異常なease指定です');
});


// ==== cnvTweenArg() ====
it('cnvTweenArg_absolute', ()=> {
	const hTo = CmnTween.cnvTweenArg(<TArg>{x: 500}, {x: 0});
	expect(hTo.x).toBe(500);
});
it('cnvTweenArg_relative_plus', ()=> {
	const hTo = CmnTween.cnvTweenArg(<TArg>{x: '=500'}, {x: 100});
	expect(hTo.x).toBe(600);
});
it('cnvTweenArg_relative_minus', ()=> {
	const hTo = CmnTween.cnvTweenArg(<TArg>{x: '=-500'}, {x: 1000});
	expect(hTo.x).toBe(500);
});
it('cnvTweenArg_no_arg_skipped', ()=> {
	const hTo = CmnTween.cnvTweenArg(<TArg>{}, {x: 0});
	expect('x' in hTo).toBe(false);
});
it('cnvTweenArg_empty_string_skipped', ()=> {
	const hTo = CmnTween.cnvTweenArg(<TArg>{x: ''}, {x: 0});
	expect('x' in hTo).toBe(false);
});
// 乱数範囲は指定の上限を超えない
it('cnvTweenArg_range_within_documented_bounds', ()=> {
	for (let i=0; i<50; ++i) {
		const hTo = CmnTween.cnvTweenArg(<TArg>{x: '250,500'}, {x: 0});
		expect(hTo.x).toBeGreaterThanOrEqual(250);
		expect(hTo.x).toBeLessThanOrEqual(500);
	}
});
it('cnvTweenArg_reversed_range_covers_both_ends', ()=> {
	const a = Array.from({length: 300}, ()=> Number(CmnTween.cnvTweenArg(<TArg>{x: '1,-1'}, {x: 0}).x));
	expect([...new Set(a)].sort((p, q)=> p -q)).toEqual([-1, 0, 1]);
});
it('cnvTweenArg_range_with_decimal_point_is_continuous', ()=> {
	const a = Array.from({length: 50}, ()=> Number(CmnTween.cnvTweenArg(<TArg>{x: '0.0,2.0'}, {x: 0}).x));
	expect(a.some(v=> ! Number.isInteger(v))).toBe(true);
});
it('cnvTweenArg_fractional_range_gives_values_between', ()=> {
	for (const [nm, arg] of [['alpha', '0,0.5'], ['alpha', '0,1'], ['x', '0.5,1.5']] as const) {
		const a = Array.from({length: 50}, ()=> Number(CmnTween.cnvTweenArg(<TArg><unknown>{[nm]: arg}, {})[nm]));
		const [min, max] = <[number, number]>arg.split(',').map(Number);
		expect(a.every(v=> v >= min && v <= max)).toBe(true);
		expect(a.some(v=> ! Number.isInteger(v) && v !== min && v !== max)).toBe(true);
	}
});
it('cnvTweenArg_range_relative_within_documented_bounds', ()=> {
	for (let i=0; i<50; ++i) {
		const hTo = CmnTween.cnvTweenArg(<TArg>{x: '=250,500'}, {x: 100});
		expect(hTo.x).toBeGreaterThanOrEqual(350);
		expect(hTo.x).toBeLessThanOrEqual(601);
	}
});


// ==== tween() のライフサイクル（onUpdate/onComplete/onEnd） ====
// motionは内部rAFで自走するため手動でtickを進められない。end()（同期的即時終了）で
// onUpdate→onComplete→onEndの発火順と最終値到達を検証する
it('tween_onUpdate_onComplete_onEnd', ()=> {
	const hNow = {x: 0};
	let updated = false, completed = false, ended = false;
	const tw = CmnTween.tween('test_tw_1', <TArg>{time: 100}, hNow, {x: 100},
		d=> {updated = true; hNow.x = <number>d.x},
		()=> {completed = true},
		()=> {ended = true},
		false,	// end()で終わらせるためstartさせない
	);
	tw.end();

	expect(updated).toBe(true);
	expect(completed).toBe(true);
	expect(ended).toBe(true);
	expect(hNow.x).toBe(100);
});

it('tween_chain_to_unknown_throw', ()=> {
	expect(()=> CmnTween.tween('test_tw_2', <TArg>{time: 100, chain: 'unknown_tw'}, {x: 0}, {x: 0},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }))
	.toThrow('unknown_twは存在しない・または終了したトゥイーンです');
});


// ==== #tw_nm 優先順位（id > name > layer）と未指定時のエラー ====
it('tw_nm_priority_id_over_name_and_layer', ()=> {
	const tw = CmnTween.tween('frm\n123', <TArg>{time: 100}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false);
	tw.start();

	CmnTween.pause_tsy(<TArg>{id: '123', name: 'other', layer: 'otherlay'});
	expect(tw.isPaused()).toBe(true);
});
it('tw_nm_priority_name_over_layer', ()=> {
	const tw = CmnTween.tween('nm_A', <TArg>{time: 100}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false);
	tw.start();

	CmnTween.pause_tsy(<TArg>{name: 'nm_A', layer: 'otherlay'});
	expect(tw.isPaused()).toBe(true);
});
it('tw_nm_layer_fallback', ()=> {
	const tw = CmnTween.tween('lay_A', <TArg>{time: 100}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false);
	tw.start();

	CmnTween.pause_tsy(<TArg>{layer: 'lay_A'});
	expect(tw.isPaused()).toBe(true);
});
it('tw_nm_none_throw', ()=> {
	expect(()=> CmnTween.pause_tsy(<TArg>{})).toThrow('トゥイーンが指定されていません');
});
it('stop_tsy_no_throw_when_not_found', ()=> {
	expect(CmnTween.stop_tsy(<TArg>{name: 'not_exist'})).toBe(false);
});
it('resume_tsy_targets_correct_tween', ()=> {
	const tw = CmnTween.tween('resume_A', <TArg>{time: 100}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false);
	tw.start();
	tw.pause();
	expect(tw.isPaused()).toBe(true);

	CmnTween.resume_tsy(<TArg>{name: 'resume_A'});
	expect(tw.isPaused()).toBe(false);
});


// ==== stopTsyByLayer()（[er]/[clear_lay]で片付くレイヤの[tsy]を畳む） ====
// Layer.clearLay()は見た目を戻すだけでCmnTweenへ何も伝えないため、放置すると
// クリア後もトゥイーンのonUpdateが毎フレーム上書きし続ける。第9引数layerを手掛かりに畳む。
it('stopTsyByLayer_kills_matching_layer_and_detaches', ()=> {
	const hNow = {x: 0};
	let completed = false, ended = false;
	const tw = CmnTween.tween('nm_over_lay', <TArg>{time: 1000}, hNow, {x: 100},
		()=> { /* empty */ }, ()=> {completed = true}, ()=> {ended = true},
		false, 'myLay');	// tw_nmはnm、レイヤ手掛かりはmyLay
	tw.start();

	CmnTween.stopTsyByLayer(['myLay']);

	// 管理情報から外れ、名前引きの操作はもう届かない
	CmnTween.pause_tsy(<TArg>{name: 'nm_over_lay'});
	expect(tw.isPaused()).toBe(false);
	// [stop_tsy]と違いend()は呼ばないので、コールバックは黙ったまま
	tw.end();
	expect(completed).toBe(false);
	expect(ended).toBe(false);
});
it('stopTsyByLayer_leaves_other_layers_untouched', ()=> {
	const twA = CmnTween.tween('twA', <TArg>{time: 1000}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false, 'layA');
	twA.start();
	const twB = CmnTween.tween('twB', <TArg>{time: 1000}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false, 'layB');
	twB.start();

	CmnTween.stopTsyByLayer(['layA']);

	CmnTween.pause_tsy(<TArg>{name: 'twB'});
	expect(twB.isPaused()).toBe(true);	// layBは無傷
});
it('stopTsyByLayer_ignores_entries_without_layer (trans/tsy_frame)', ()=> {
	const twFrm = CmnTween.tween('frm\n999', <TArg>{time: 1000}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false);	// layer未指定
	twFrm.start();

	CmnTween.stopTsyByLayer(['frm\n999']);	// レイヤ名リストにキーが混ざっても畳まない

	CmnTween.pause_tsy(<TArg>{id: '999'});
	expect(twFrm.isPaused()).toBe(true);
});


// ==== stopAllTw() 不具合再発防止 ====
// CHANGELOG 2.0.1「ロード直後にトゥイーン管理情報までクリアしていた件」の対象。
// [load]系タグからは CmnTween.stopAllTw() が呼ばれる想定（ScriptIterator#loadFromMark）。
// - 管理テーブル(#hTwInf)はクリアされ、既存のトゥイーンは名前引きで操作できなくなる
// - しかし destroy() のようにループやグループ自体まで破棄されるわけではなく、
//   ロード後も新規トゥイーンは問題なく動作し続ける必要がある
it('stopAllTw_detaches_old_tween_from_registry', ()=> {
	const tw = CmnTween.tween('load_test', <TArg>{time: 1000}, {x: 0}, {x: 100},
		()=> { /* empty */ }, ()=> { /* empty */ }, ()=> { /* empty */ }, false);
	tw.start();

	CmnTween.stopAllTw();	// [load]系タグ相当の処理

	// 管理情報経由の操作はもう届かない（意図通り）
	CmnTween.pause_tsy(<TArg>{name: 'load_test'});
	expect(tw.isPaused()).toBe(false);
});
it('stopAllTw_does_not_kill_future_tweens (destroy()との違いの確認)', ()=> {
	CmnTween.stopAllTw();

	const hNow = {x: 0};
	let completed = false;
	const tw = CmnTween.tween('after_load_tw', <TArg>{time: 100}, hNow, {x: 100},
		()=> { /* empty */ }, ()=> {completed = true}, ()=> { /* empty */ }, false);
	tw.start();
	tw.end();	// motionは内部rAFで自走するため、手動tickの代わりにend()で即時終了させる

	expect(completed).toBe(true);
	expect(hNow.x).toBe(100);
});


// ==== destroy()で追跡中の全アニメが止まること ====
// tween.js版にあった単一rAFループ・Groupはmotion移行で廃止された（各アニメが自走するため）。
// 代わりに、destroy()後は#hTwInf経由のend()がもう効かない（＝killされ黙って止まる）ことを確認する
it('destroy_kills_pending_tween', ()=> {
	const hNow = {x: 0};
	let completed = false;
	const tw = CmnTween.tween('destroy_test', <TArg>{time: 1000}, hNow, {x: 100},
		()=> { /* empty */ }, ()=> {completed = true}, ()=> { /* empty */ }, false);
	tw.start();

	CmnTween.destroy();

	tw.end();	// killされた後なので何も起きない
	expect(completed).toBe(false);
});
