/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 音声まわり（シナリオ：test/e2e/app/prj_sound/main.sn）。
//	元はギャラリー <SKYNovel_gallery/public/prj/sound/> のボタン駆動の手動テスト。
//	耳で確かめていた項目を、機械が見られる値に置き換えている：
//		・組み込み変数（tmp:…playing / save:…fn / save:…volume / const.sn.loopPlaying）
//		・SndBuf の設定値（loop / speed / pan / volume / duration / startMs / endMs / retMs）
//	・[ws]/[wf] が実際に待つかどうか（停止点に着くまでの経過時間）
//	**鳴っている音そのものは確かめられない**ので、そこは対象外とする。
//	音源は尺で区別できる： snd=4秒 / snd2=2秒 / f_*=1秒

import {expect, test} from '@playwright/test';
import {clickDuring, glbVolume, gotoSn, jump, jumpTo, sndBufList, val, waitMes} from './snPage';

test.beforeEach(async ({page})=> {await gotoSn(page, 'sound')});

const playing = (page: Parameters<typeof val>[0], buf: string)=> val(page, `tmp:const.sn.sound.${buf}.playing`);
const loopPlaying = async (page: Parameters<typeof val>[0])=>
	<{[key: string]: string}>JSON.parse(String(await val(page, 'save:const.sn.loopPlaying')));


test.describe('単発再生（非ループ）', ()=> {
	test('[playse]で鳴り、組み込み変数が立つ', async ({page})=> {
		await jump(page, '*play');

		const [h] = await sndBufList(page);
		expect(h?.src).toBe('snd.mp3');
		expect(h?.loop).toBe(false);
		expect(h?.playing).toBe(true);
		expect(h?.duration).toBe(4);
		expect(await playing(page, 'SE')).toBe(true);
		// 非ループは loopPlaying に載らない（[load]で鳴らし直す対象ではない）
		expect(await loopPlaying(page)).toEqual({});
	});

	test('[stopse]で止まり SndBuf も解放される', async ({page})=> {
		await jump(page, '*play_stop');

		expect(await sndBufList(page)).toEqual([]);
		expect(await playing(page, 'SE')).toBe(false);
	});
});


test.describe('連続再生（ループ）', ()=> {
	test('[playse loop=true]は loopPlaying に載る', async ({page})=> {
		await jump(page, '*loop');

		const [h] = await sndBufList(page);
		expect(h?.loop).toBe(true);
		expect(h?.playing).toBe(true);
		expect(await playing(page, 'SE')).toBe(true);
		expect(await val(page, 'save:const.sn.sound.SE.fn')).toBe('snd');
		expect(await loopPlaying(page)).toEqual({SE: 'snd'});
	});

	test('[stopse]で loopPlaying から消える', async ({page})=> {
		await jump(page, '*loop_stop');

		expect(await sndBufList(page)).toEqual([]);
		expect(await playing(page, 'SE')).toBe(false);
		expect(await loopPlaying(page)).toEqual({});
	});

	test('[stop_allse]は全バッファを止める', async ({page})=> {
		await jump(page, '*stop_allse');

		expect(await sndBufList(page)).toEqual([]);
		expect(await playing(page, 'SE')).toBe(false);
		expect(await playing(page, 'SE2')).toBe(false);
		expect(await loopPlaying(page)).toEqual({});
	});
});


test.describe('待ち（[ws]/[wf]）', ()=> {
	test('[ws]は再生が終わるまで待つ', async ({page})=> {
		const t0 = Date.now();
		await jump(page, '*ws');
		const ms = Date.now() - t0;

		// 4秒の音。待たなければ一瞬で着いてしまう
		expect(ms).toBeGreaterThan(3500);
		// 待ち切ったので鳴り終わって解放されている
		expect(await sndBufList(page)).toEqual([]);
		expect(await playing(page, 'SE')).toBe(false);
	});

	test('ループ再生に[ws]は効かない', async ({page})=> {
		const t0 = Date.now();
		await jump(page, '*ws_loop');

		expect(Date.now() - t0).toBeLessThan(2000);	// 素通りする
		expect((await sndBufList(page))[0]?.playing).toBe(true);
	});
});


test.describe('フェード', ()=> {
	test('[fadese]で目標音量まで下がり[wf]が待つ', async ({page})=> {
		await jump(page, '*fade');

		// [wf]の完了は実時間のタイマー、音量はオーディオの時計で変わる。負荷で後者が遅れることがある
		await expect.poll(async ()=> (await sndBufList(page))[0]?.volume).toBeCloseTo(0.2, 3);
		expect(await val(page, 'save:const.sn.sound.SE.volume')).toBe(0.2);
		expect(await playing(page, 'SE')).toBe(true);	// 0でないので鳴り続ける
	});

	test('[fadeoutse]は鳴り終わって停止まで行く', async ({page})=> {
		await jump(page, '*fadeout');

		// volume=0 は stop 扱い（SndBuf の fade は savevol===0 で stop 既定）
		expect(await sndBufList(page)).toEqual([]);
		expect(await playing(page, 'SE')).toBe(false);
		expect(await loopPlaying(page)).toEqual({});
	});

	test('time=0 は即時反映', async ({page})=> {
		await jump(page, '*fade_now');

		expect((await sndBufList(page))[0]?.volume).toBeCloseTo(0.5, 3);
	});
});


test.describe('音量', ()=> {
	test('[volume]は基準音量（sys:）を変え、実音量に掛かる', async ({page})=> {
		await jump(page, '*volume');

		// 実音量 = 目標音量(save:) × 基準音量(sys:)
		expect(await val(page, 'sys:const.sn.sound.SE.volume')).toBe(0.5);
		expect(await val(page, 'save:const.sn.sound.SE.volume')).toBe(1);
		expect((await sndBufList(page))[0]?.volume).toBeCloseTo(0.5, 3);
		// グローバル音量（SndCtx側）は別物なので動かない
		expect(await glbVolume(page)).toBe(1);
	});

	test('無音で鳴らし続けている音は[volume]で止まらない', async ({page})=> {
		await jump(page, '*volume_silent');

		expect(await sndBufList(page)).toHaveLength(1);
		expect(await playing(page, 'SE')).toBe(true);
		expect(await loopPlaying(page)).toEqual({SE: 'snd'});
	});

	test('読み込み中の[volume]も反映する', async ({page})=> {
		await jump(page, '*volume_loading');

		await expect.poll(async ()=> (await sndBufList(page))[0]?.playing).toBe(true);
		await expect.poll(async ()=> (await sndBufList(page))[0]?.volume).toBeCloseTo(0.5, 3);
	});

	test('フェード中の[volume]は、フェードの目標へ掛かる', async ({page})=> {
		await jump(page, '*volume_fade');

		await expect.poll(async ()=> (await sndBufList(page))[0]?.volume).toBeCloseTo(0.25, 3);
		expect(await val(page, 'save:const.sn.sound.SE.volume')).toBe(0.5);
	});

	test('フェードアウト中の[volume]で、音は戻らない', async ({page})=> {
		await jump(page, '*volume_fadeout');

		expect(await sndBufList(page)).toEqual([]);
		expect(await loopPlaying(page)).toEqual({});
	});

	test('VOICE終了で戻るのはBGMの音量', async ({page})=> {
		await jump(page, '*downBGM_vol');

		expect((await sndBufList(page))[0]?.volume).toBeCloseTo(0.6, 3);
	});

	test('VOICE再生中はBGMが vol_mul_talking ぶん絞られる', async ({page})=> {
		await jump(page, '*downBGM');

		const a = await sndBufList(page);
		const bgm = a.find(h=> h.src === 'snd.mp3');
		const voice = a.find(h=> h.src === 'snd2.mp3');
		expect(bgm?.volume).toBeCloseTo(0.2, 3);	// 1 × 1 × 0.2
		expect(voice?.volume).toBeCloseTo(1, 3);	// VOICE 自身は絞らない
	});

	test('VOICEが終わるとBGMの音量が戻る', async ({page})=> {
		await jump(page, '*downBGM_end');

		expect((await sndBufList(page))[0]?.volume).toBeCloseTo(1, 3);
		expect(await playing(page, 'VOICE')).toBe(false);
		expect(await playing(page, 'BGM')).toBe(true);
	});
});


test.describe('BGMのフェードとVOICE', ()=> {
	const bgmVol = async (page: Parameters<typeof val>[0])=>
		(await sndBufList(page)).find(h=> h.src === 'snd.mp3')?.volume;

	test('フェード中にVOICEが始まっても[wf]が明け、目標は絞った音量になる', async ({page})=> {
		await jump(page, '*duck_fade_start');

		await expect.poll(()=> bgmVol(page)).toBeCloseTo(0.1, 3);	// 0.5 × 0.2
	});

	test('フェード中にVOICEが終わっても[wf]が明け、目標は元の音量になる', async ({page})=> {
		await jump(page, '*duck_fade_end');

		await expect.poll(()=> bgmVol(page)).toBeCloseTo(0.5, 3);
	});

	test('VOICE再生中のBGMのフェードは、絞った音量へ向かう', async ({page})=> {
		await jump(page, '*duck_fade_during');

		await expect.poll(()=> bgmVol(page)).toBeCloseTo(0.1, 3);	// 0.5 × 0.2
		expect(await val(page, 'save:const.sn.sound.BGM.volume')).toBe(0.5);
	});

	test('長いフェードの最中でも、VOICEの絞りはすぐ掛かる', async ({page})=> {
		await jump(page, '*duck_fade_long');

		await expect.poll(()=> bgmVol(page), {timeout: 1000}).toBeCloseTo(0.2, 3);
	});

	test('長いフェードアウト中の[volume volume=0]は、すぐ無音になる', async ({page})=> {
		await jump(page, '*volume_fadeout_long');

		await expect.poll(async ()=> (await sndBufList(page))[0]?.volume, {timeout: 1000}).toBeCloseTo(0, 3);
	});

	test('フェード中の[fadeoutbgm]で止まる', async ({page})=> {
		await jump(page, '*refade_stop');

		expect(await sndBufList(page)).toEqual([]);
		expect(await loopPlaying(page)).toEqual({});
	});

	test('フェード中の次のフェード（time=0）が効き、[wb]も明ける', async ({page})=> {
		await jump(page, '*refade_now');

		await expect.poll(()=> bgmVol(page)).toBeCloseTo(0.2, 3);
	});

	test('読み込めないVOICEでは、BGMの絞りが戻る', async ({page})=> {
		await jump(page, '*duck_broken');

		await expect.poll(async ()=> (await sndBufList(page)).length).toBe(1);
		await expect.poll(()=> bgmVol(page)).toBeCloseTo(1, 3);
	});

	test('[xchgbuf]で移したVOICEを止めると、BGMの絞りが戻る', async ({page})=> {
		await jump(page, '*duck_xchg');

		await expect.poll(()=> bgmVol(page)).toBeCloseTo(1, 3);
	});

	test('フェードアウト中にVOICEが終わっても、そのまま止まる', async ({page})=> {
		await jump(page, '*duck_fadeout');

		expect(await sndBufList(page)).toEqual([]);
		expect(await loopPlaying(page)).toEqual({});
	});
});


test.describe('バッファ操作', ()=> {
	test('[xchgbuf]は fn も loopPlaying も入れ替える', async ({page})=> {
		await jump(page, '*xchgbuf');

		expect(await val(page, 'save:const.sn.sound.SE.fn')).toBe('snd2');
		expect(await val(page, 'save:const.sn.sound.SE2.fn')).toBe('snd');
		// 直す前は「片方だけがループ中」の時しか hLP を更新しておらず、
		//	両方ループ中だと交換前のまま取り残されていた。[load]がこれを読むので
		//	しおりから戻すと音が入れ替わる
		expect(await loopPlaying(page)).toEqual({SE: 'snd2', SE2: 'snd'});
	});

	test('[xchgbuf]は開始位置と再生中フラグも入れ替える', async ({page})=> {
		await jump(page, '*xchgbuf_pos');

		expect(await val(page, 'save:const.sn.sound.SE2.start_ms')).toBe(1000);
		expect(await val(page, 'save:const.sn.sound.SE.start_ms')).toBe(0);
		expect(await playing(page, 'SE2')).toBe(true);
		expect(await playing(page, 'SE')).toBe(false);
	});

	test('同じbufへ重ねて[playse]すると前のは止まる', async ({page})=> {
		await jump(page, '*playplay');

		const a = await sndBufList(page);
		expect(a).toHaveLength(1);			// 前の SndBuf は解放済み
		expect(a[0]?.src).toBe('snd2.mp3');
		expect(await loopPlaying(page)).toEqual({SE: 'snd2'});
	});
});


test.describe('再生パラメータ', ()=> {
	test('pan がステレオ位置になる', async ({page})=> {
		await jump(page, '*pan_l');
		expect((await sndBufList(page))[0]?.pan).toBe(-1);

		await jump(page, '*pan_r');
		expect((await sndBufList(page))[0]?.pan).toBe(1);
	});

	test('speed が再生レートになる', async ({page})=> {
		await jump(page, '*speed');
		expect((await sndBufList(page))[0]?.speed).toBe(2);
	});
});


// start_ms/end_ms/ret_ms は SndBuf の startMs/endMs/retMs（すべてms）にそのまま落ちる。
//	end_ms は実尺で解決済みの値：負の値は「末尾から何ms手前」、既定値(MAX)は「ファイル末端」
test.describe('start_ms / end_ms / ret_ms', ()=> {
	const msTriple = async (page: Parameters<typeof sndBufList>[0])=> {
		const [h] = await sndBufList(page);
		return {startMs: h?.startMs, endMs: h?.endMs, retMs: h?.retMs};
	};

	test('start_ms のみ', async ({page})=> {
		await jump(page, '*s2L');
		expect(await msTriple(page)).toEqual({startMs: 2000, endMs: 4000, retMs: 0});
	});

	test('end_ms が正の値（冒頭から何ms目）', async ({page})=> {
		await jump(page, '*e3L');
		expect(await msTriple(page)).toEqual({startMs: 0, endMs: 3000, retMs: 0});
	});

	test('end_ms が負の値（末尾から何ms手前）', async ({page})=> {
		await jump(page, '*eM1L');
		expect(await msTriple(page)).toEqual({startMs: 0, endMs: 2500, retMs: 0});
	});

	test('start_ms と end_ms', async ({page})=> {
		await jump(page, '*s1e3L');
		expect(await msTriple(page)).toEqual({startMs: 1000, endMs: 3000, retMs: 0});
	});

	test('ret_ms のみ（二周目だけ開始位置が変わる）', async ({page})=> {
		await jump(page, '*r2L');
		expect(await msTriple(page)).toEqual({startMs: 0, endMs: 4000, retMs: 2000});
	});

	test('start_ms と end_ms と ret_ms', async ({page})=> {
		await jump(page, '*s1e3r2L');
		expect(await msTriple(page)).toEqual({startMs: 1000, endMs: 3000, retMs: 2000});
	});
});


// ギャラリーが形式ごとにボタンを置いていた項目。
//	Chromium が復号できるか＝ロードが通って再生に入れるかだけを見る
test.describe('音声形式', ()=> {
	for (const [nm, fn] of <const>[
		['m4a', 'f_m4a.m4a'], ['ogg', 'f_ogg.ogg'], ['aac', 'f_aac.aac'],
		['flac', 'f_flac.flac'], ['wav', 'f_wav.wav'],
	]) {
		test(`${nm} が読める`, async ({page})=> {
			await jump(page, `*fmt_${nm}`);

			const [h] = await sndBufList(page);
			expect(h?.src).toBe(fn);
			expect(h?.playing).toBe(true);
			expect(h?.duration).toBeGreaterThan(0.9);	// 1秒の音源
		});
	}
});


// [load]は const.sn.loopPlaying を見てループ音を鳴らし直す（SoundMng.playLoopFromSaveObj）。
//	しおりが指すのは [save] の位置ではなく最後に [record_place] した位置なので、
//	シナリオ側は保存の直前にそれを置いている。
//	[load]は保存位置へ戻るため、*save_* 側の目印がそのまま復元後の停止点になる
test.describe('しおりからのBGM復元', ()=> {
	test('ループ再生が鳴り直し、しおりに無いバッファは止まる', async ({page})=> {
		await jump(page, '*save_bgm');
		expect(await loopPlaying(page)).toEqual({BGM: 'snd'});

		// *load_bgm は [stop_allse]して別の音（SE=snd2）を鳴らしてから [load]する。
		//	復元が仕事をしていなければ SE が鳴ったままになる
		await jumpTo(page, '*load_bgm', 'OKsave_bgm');

		const a = await sndBufList(page);
		expect(a).toHaveLength(1);
		expect(a[0]?.src).toBe('snd.mp3');
		expect(a[0]?.loop).toBe(true);
		expect(a[0]?.playing).toBe(true);
		expect(await playing(page, 'BGM')).toBe(true);
		expect(await playing(page, 'SE')).toBe(false);	// しおりに無いので止まる
		expect(await loopPlaying(page)).toEqual({BGM: 'snd'});
	});

	// [xchgbuf]の loopPlaying 取りこぼしが実害を出す経路。
	//	交換後に保存して戻すと、直す前は SE と SE2 の音が入れ替わって鳴っていた
	test('[xchgbuf]した状態で保存・復元しても入れ替わらない', async ({page})=> {
		await jump(page, '*save_xchg');
		expect(await val(page, 'save:const.sn.sound.SE.fn')).toBe('snd2');
		expect(await val(page, 'save:const.sn.sound.SE2.fn')).toBe('snd');

		await jumpTo(page, '*load_xchg', 'OKsave_xchg');

		// 復元後の fn は loopPlaying から作り直されるので、これが交換後のままなら
		//	loopPlaying も正しく交換されていたという事になる
		expect(await val(page, 'save:const.sn.sound.SE.fn')).toBe('snd2');
		expect(await val(page, 'save:const.sn.sound.SE2.fn')).toBe('snd');
		expect(await loopPlaying(page)).toEqual({SE: 'snd2', SE2: 'snd'});

		// 尺で見ても2音とも生きている（snd=4秒 / snd2=2秒）
		const a = await sndBufList(page);
		expect(a.map(h=> h.duration).sort()).toEqual([2, 4]);
		expect(a.every(h=> h.playing && h.loop)).toBe(true);
	});
});


test('[wf]待ちの最中に停止されると、待ちが解除される', async ({page})=> {
	await jumpTo(page, '*wf_stopse', 'フェード待ち');
	await page.evaluate(()=> {globalThis.__sn.stopse('SE')});

	await waitMes(page, 'OKwf_stopse');
	expect(await sndBufList(page)).toEqual([]);
});


test('フェードアウトを別のフェードで取り消すと、しおりに残る', async ({page})=> {
	await jump(page, '*fade_revive');

	expect(await val(page, 'save:const.sn.sound.BGM.fn')).toBe('snd');
	expect(await loopPlaying(page)).toEqual({BGM: 'snd'});
});

test('[wf]をクリックで飛ばした後も、次のフェードを受け付ける', async ({page})=> {
	await jumpTo(page, '*wf_skip_fade', '飛ばせる待ち');
	await clickDuring(page);

	await waitMes(page, 'OKwf_skip_fade');
	expect(await sndBufList(page)).toEqual([]);
});

test('読み込めないループ音も、しおりには残る', async ({page})=> {
	await jump(page, '*loop_broken');

	await expect.poll(async ()=> (await sndBufList(page)).length).toBe(0);
	expect(await loopPlaying(page)).toEqual({SE: 'broken'});
});

test('[clearsysvar]で戻した基準音量は、次のフェードで反映する', async ({page})=> {
	await jump(page, '*sys_vol_fade');

	const [h] = await sndBufList(page);
	expect(h?.volume).toBeCloseTo(1, 3);
});


test('読み込めないループ音を止めると、しおりの記録から消える', async ({page})=> {
	await jump(page, '*broken_stop');

	expect(await loopPlaying(page)).toEqual({});
});

test('[ws]をクリックで飛ばした後も、次のフェードを受け付ける', async ({page})=> {
	await jumpTo(page, '*ws_skip_fade', '再生待ち');
	await clickDuring(page);

	await waitMes(page, 'OKws_skip_fade');
	expect(await sndBufList(page)).toEqual([]);
});

test('フェードアウト中に[load]しても、復元した音は鳴り続ける', async ({page})=> {
	await jumpTo(page, '*load_fade', 'OKload_fade');
	await page.waitForTimeout(1500);	// フェードの長さより長く

	const [h] = await sndBufList(page);
	expect(h?.volume).toBeCloseTo(0.8, 3);
	expect(await loopPlaying(page)).toEqual({BGM: 'snd'});
});

test('読み込み中の音へのフェードアウトも効く', async ({page})=> {
	await jump(page, '*loading_fade');

	await expect.poll(async ()=> (await sndBufList(page)).length).toBe(0);
	expect(await loopPlaying(page)).toEqual({});
});


test('読み込み中の即時フェードは、保留したフェードを捨てる', async ({page})=> {
	await jump(page, '*loading_fade_now');
	await page.waitForTimeout(1000);

	const [h] = await sndBufList(page);
	expect(h?.volume).toBeCloseTo(0.8, 3);
});

test('読み込み中のフェードは、目標音量と記録をすぐ更新する', async ({page})=> {
	await jump(page, '*loading_fade_rec');

	expect(await val(page, 'tmp:vol')).toBe(0.3);
	expect(JSON.parse(String(await val(page, 'tmp:lp')))).toEqual({BGM: 'snd'});
});

test('読み込み中のフェードも[wb]で待つ', async ({page})=> {
	await jump(page, '*loading_fade_wait');

	const [h] = await sndBufList(page);
	expect(h?.volume).toBeCloseTo(0.3, 3);
});

test('[wf]の待ち中にジャンプしても、次のフェードを受け付ける', async ({page})=> {
	await jumpTo(page, '*wf_jump', 'ジャンプ待ち');
	await jump(page, '*wf_jump_next');

	expect(await sndBufList(page)).toEqual([]);
});


test('[wf]がジャンプで中断されても、もう一度待てる', async ({page})=> {
	await jumpTo(page, '*wf_again', '一度目の待ち');
	await jump(page, '*wf_again_next');

	const [h] = await sndBufList(page);
	expect(h?.volume).toBeCloseTo(0.2, 3);
});

test('[ws]がジャンプで中断されても、もう一度待てる', async ({page})=> {
	await jumpTo(page, '*ws_again', '一度目の待ち');
	await jump(page, '*ws_again_next');

	expect(await val(page, 'tmp:playing')).toBe(false);
});

test('止まった後の音への volume の無い[fadese]は、何もしない', async ({page})=> {
	await jump(page, '*stopped_fade');
});
