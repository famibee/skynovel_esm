/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// ブラウザUIテスト（E2E）設定。ユニットテスト（bun test）とは完全に分離する。
//	webServerオプションで vite dev サーバーの起動・待受・終了まで Playwright に任せるため、
//	開発者が事前にサーバーを起動しておく必要はない。

// テストの設定は環境変数で切り替える
/* eslint-disable no-process-env */

import {defineConfig, devices} from '@playwright/test';
import {fileURLToPath} from 'node:url';

// E2E専用ポート。viteの既定(5173)やその繰り上がりは他プロジェクトのdevサーバーが
//	居座っている事があり、そちらを掴むと「別のアプリを叩いて全部落ちる」ため意図的に離す。
//	bluesnovel が 5199 を使うので、同時に走らせても衝突しない番号にする
const PORT = 5198;
const BASE = `http://localhost:${String(PORT)}`;

// リポジトリルート。viteのルート（＝配信の基点）をここへ固定する
const ROOT = fileURLToPath(new URL('../../', import.meta.url));

export default defineConfig({
	testDir	: '.',	// この設定ファイルと同じ階層（test/e2e/）
	// bun test は *.test.ts を自動で拾ってしまうため、E2Eは *.e2e.ts 命名で棲み分ける
	testMatch	: '**/*.e2e.ts',
	// 失敗時のスクショ等の出力先。明示しないとカレント（＝リポジトリルート）が散らかる
	outputDir	: fileURLToPath(new URL('./test-results/', import.meta.url)),

	// Windows は vite dev サーバーの初回の読込に約2分かかり、最初のテストが時間切れになる
	...process.platform === 'win32' ?{timeout: 180_000} :{},

	// リーク検査は「計装カウンタの増減」を見るため、1テスト＝1ページで完結させる。
	//	並列でも別コンテキストなので干渉しない
	fullyParallel	: true,
	// ただし**同時実行数は絞る**。ワーカーごとにブラウザが1つ起き、そのそれぞれが
	//	PixiJS の WebGL コンテキストと（暗号化テストでは）動画デコードを抱えるため、
	//	既定（CPU数の半分＝この機で8）だと資源が足りず Main の作り直しが完了しない。
	//	実測：8で leak_crypto が必ず落ち、3・5では全通過。所要時間はほぼ変わらない
	//	Windows は4だと初回の読込が時間切れになるので2（分家と同じ）。--workers=N で上書きできる
	workers			: process.env.CI || process.platform === 'win32' ? 2 : 4,
	forbidOnly		: Boolean(process.env.CI),
	retries			: process.env.CI ? 2 : 0,
	reporter		: process.env.CI ? 'github' : 'list',

	use	: {
		baseURL	: BASE,
		trace	: 'on-first-retry',
		// 音は出さない。headless は自動で付くが、--headed や --ui では鳴る
		launchOptions	: {args: ['--mute-audio']},
	},

	// 既定は Chromium のみ。他は SN_E2E_BROWSERS=firefox,webkit で足す
	//	（bunx playwright install firefox webkit が必要。WebKit は Safari そのものではない）
	//	Windows の WebKit には AudioContext が無く起動できないので、足さないこと
	projects	: [
		{name: 'chromium', use: {...devices['Desktop Chrome']}},
		...(process.env.SN_E2E_BROWSERS ?? '').split(',').flatMap(nm=> nm === 'firefox'
			? [{name: 'firefox', use: {...devices['Desktop Firefox']}}]
			: nm === 'webkit'
				? [{name: 'webkit', use: {...devices['Desktop Safari']}}]
				: []),
	],

	webServer	: {
		// 注意：実行中に src/ のファイルが書き換わると（Syncthing の同期を含む）、vite が
		//	ページを丸ごと再読み込みして、その時に走っているテストが落ちる（変数が消える・
		//	「Execution context was destroyed」）。実行中は編集しない
		// viteのルートはリポジトリルート、テストページは /test/e2e/app/index.html
		command				: `bunx vite --port ${String(PORT)} --strictPort`,
		cwd					: ROOT,
		url					: `${BASE}/test/e2e/app/index.html`,
		// 既存サーバーの再利用はしない：他プロジェクトのdevサーバーを掴む事故を防ぐ。
		//	ポートが塞がっていれば --strictPort が即エラーで知らせてくれる
		reuseExistingServer	: false,
		stdout				: 'pipe',
		stderr				: 'pipe',
		timeout				: 120_000,
	},
});
