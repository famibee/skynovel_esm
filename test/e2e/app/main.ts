/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// E2E（Playwright）専用の起動エントリ。src/ 配下には一切手を入れず、
//	ここだけでテスト用のフック（window.__probe / window.__sn）を生やす。
//	vite dev が src/ をそのままトランスパイルして配信するため、
//	src/ 側と同一モジュール実体を掴める（＝SndBuf.live も本番と同じ物）。

// **この import は必ず先頭**。src/ より先に評価してブラウザAPIを包む必要がある
import './probe';

import {SysWeb} from '../../../src/web';
import {Reading} from '../../../src/sn/Reading';
import {SndBuf} from '../../../src/sn/SndBuf';
import {SndCtx} from '../../../src/sn/SndCtx';
import {CmnTween} from '../../../src/sn/CmnTween';
import {TxtStage} from '../../../src/sn/TxtStage';
import type {T_SYS_PEEK} from '../globals';

// SndBuf.live は解放漏れの最も直接的な指標。unload()でしか除去されないので、
//	「再生と停止を繰り返しても増えない」が SndBuf の検査そのものになる
globalThis.__probe.sndLive = ()=> SndBuf.live.size;

// CmnTween.liveCount は [tsy]/[trans] の登録漏れ検査に使う。motion移行で自己再帰rAF
//	ループが無くなった（各アニメが自走する）ため、rafPending では多重化を検知できない
globalThis.__probe.tsyLive = ()=> CmnTween.liveCount;

// ?prj=leak でシナリオ（プロジェクトフォルダ）を切り替える。
//	読むのは常に main（path.json の "main"）なので、シナリオごとにフォルダを分ける
const prj = new URLSearchParams(location.search).get('prj') ?? 'leak';

// 暗号化アセットの検査用。復号は本家に無く snsys_pre プラグインが供給する
//	（SysBase.loaded の setDec/setDecAB）ので、そのときだけ読み込む。
//	鍵はE2E専用の使い捨て（test/e2e/app/mkPrjCrypto.mjs が生成）
const crypto = prj === 'crypto';
const hPlg = crypto ? {snsys_pre: await import('./snsys_pre')} : {};

const sys = new SysWeb(hPlg, {cur: `/test/e2e/app/prj_${prj}/`, crypto, dip: ''});

// index.html の [data-reload] ボタンが SysWeb 側で run() に繋がれる。
//	sys 自体も出しておく（Main を作り直す検査で使う）。
//	isWait は「[l]/[p]で本物の停止点に着いたか」。文字送り演出の最中にクリックすると
//	「読み進め」ではなく「瞬時完了」として消費されてしまい、進行が1回ぶん失われるため、
//	クリック前には必ずこれを見る（本文の表示だけでは判定できない）。
//
//	main/val は protected だが、**src/ に手を入れずに中を見るため**ここだけ型を付け替えて覗く。
//	音声まわりは組み込み変数（const.sn.sound.*）と SndBuf の公開ゲッタが唯一の観測点で、
//	鳴っている音そのものはヘッドレスでは確かめようがない
const peekSys = <T_SYS_PEEK><unknown>sys;
// Reading の非公開の状態
const peekReading = <{
	evtMng		: {isSkipping: boolean};
	skip_enabled: boolean;
	auto_enabled: boolean;
}><unknown>Reading;

let releaseHold = ()=> { /* empty */ };

globalThis.__sn = {
	sys		: peekSys,
	isWait	: ()=> Reading.isWait,
	// 押しっぱなしスキップ中か
	isSkipping: ()=> peekReading.evtMng.isSkipping,

	// 早送り（Fスキップ）の切り替え
	skip	: v=> {peekReading.skip_enabled = v},

	// 自動読みすすみ中か。引数があれば切り替える（停止点の[s]が一度止めるので、着いてから立てる）
	auto	: v=> {
		if (v !== undefined) peekReading.auto_enabled = v;
		return peekReading.auto_enabled;
	},

	// シナリオの任意ラベルへ飛ぶ。元のギャラリーはボタンで選ばせていたが、
	//	E2Eではこれで直接その項目だけを走らせる（[event]の発火と同じ経路）
	jump	: (label, fn)=> {peekSys.main?.resumeByJumpOrCall({label, ...fn ?{fn} :{}})},
	// 次のレイヤの復元を失敗させる（prj_halt の[page]用）
	breakPlayback: ()=> {
		(<{layMng: {playback: ()=> never}}><unknown>Reading).layMng.playback = ()=> {throw new Error('fail_playback')};
	},
	// レイヤの復元を releasePlayback() まで終わらせない
	holdPlayback: ()=> {
		const {layMng} = <{layMng: {playback: (h: object)=> Promise<void>[]}}><unknown>Reading;
		const org = layMng.playback.bind(layMng);
		const held = new Promise<void>(re=> {releaseHold = re});
		layMng.playback = h=> [...org(h), held];
	},
	releasePlayback: ()=> {releaseHold()},
	// 待ちの最中はタグを実行できないので、停止を外から呼ぶ
	stopse	: buf=> {Reading.hTag.stopse({buf, ':タグ名': 'stopse'})},
	// 演出の完了などと同じ再開
	resume	: ()=> {peekSys.main?.resume()},

	// 組み込み変数（'save:const.sn.…' 等、スコープ付きで渡す）
	val		: nm=> peekSys.val.getVal(nm),

	// 生きている SndBuf の設定値。すべて公開ゲッタ経由（旧Howlの私有プロパティ覗きが不要になった）
	sndBufs	: ()=> [...SndBuf.live].map(sb=> ({
		src		: sb.src.split('/').pop() ?? '',
		loop	: sb.loop,
		speed	: sb.speed,
		pan		: sb.effPan,
		volume	: sb.volume,
		duration: sb.duration,
		playing	: sb.playing,
		startMs	: sb.startMs,
		endMs	: sb.endMs,
		retMs	: sb.retMs,
	})),
	glbVolume: ()=> SndCtx.globalVol,

	// [ch_in_style]/[ch_out_style] で登録された演出定義（TxtStage.#defChStyle の結果）。
	//	prj_draw 用。getChInStyle / getChOutStyle は public static
	chStyle	: (io, nm)=>
		io === 'in' ? TxtStage.getChInStyle(nm) : TxtStage.getChOutStyle(nm),
};
