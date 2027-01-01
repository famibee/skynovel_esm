# Changelog

このプロジェクトのすべての重要な変更点は、このファイルに記録されます。
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.5.9](https://github.com/famibee/skynovel_esm/compare/v2.5.8...v2.5.9) (2027-01-01)


### Bug Fixes

* **EventMng:** フレームが前面に出た直後の、次のクリックが効かないのを修正 ([4b425f3](https://github.com/famibee/skynovel_esm/commit/4b425f305c117d4b72ff9708f16e86a5d33a5d6d))
* **Grammar:** 閉じていないタグなどで固まる不具合を修正 ([daa6c17](https://github.com/famibee/skynovel_esm/commit/daa6c170a4d9af365941571ade37b06a6a52e3ef))
* **Reading:** 読み戻りで履歴が消えるのを直す ([49a60a3](https://github.com/famibee/skynovel_esm/commit/49a60a3652c714723bf8d45e615a5ed8bc14cff8))
* **ScriptIterator:** [reload_script]で編集や言語の切り替えが反映されないのを修正 ([710d427](https://github.com/famibee/skynovel_esm/commit/710d4274091c2172dad6c80fb4d082b16048c2de))
* **ScriptIterator:** 誤りがあれば停止し、停止・しおり・予約まわりの不具合を直す ([cdc58c3](https://github.com/famibee/skynovel_esm/commit/cdc58c36f8f191c2cc0ec13e7ffc955e59b5b17e))
* **SndBuf:** [volume]・VOICEの絞り・フェードまわりの不具合を直す ([a435ad8](https://github.com/famibee/skynovel_esm/commit/a435ad8c91fd5a7f7cd6adb916e21436a5527796))

## [2.5.8](https://github.com/famibee/skynovel_esm/compare/v2.5.7...v2.5.8) (2026-12-17)


### Bug Fixes

* **TxtLayer:** 文字レイヤ背景の切り替え・読み込み・動画停止の不具合を修正 ([21d49ff](https://github.com/famibee/skynovel_esm/commit/21d49ff9bc6cd7cdc8bd646e793798c6c78e4412))

## [2.5.7](https://github.com/famibee/skynovel_esm/compare/v2.5.6...v2.5.7) (2026-12-17)


### Bug Fixes

* **TxtLayer:** 単色の文字レイヤ背景の不透明度が二重に掛かる件を修正 ([a726816](https://github.com/famibee/skynovel_esm/commit/a7268164b7df6d88a664e681646e89c3c3f605d1))

## [2.5.6](https://github.com/famibee/skynovel_esm/compare/v2.5.5...v2.5.6) (2026-12-10)


### Performance Improvements

* **src:** アプリ版の撮影（しおり保存・[snapshot]）を速くする ([08e5342](https://github.com/famibee/skynovel_esm/commit/08e5342f0dc923a74640426280b0a5956a8fed76))

## [2.5.5](https://github.com/famibee/skynovel_esm/compare/v2.5.4...v2.5.5) (2026-12-10)


### Bug Fixes

* **src/sn:** errScriptの既定throwとAlt+Enterの全画面切替を復旧 ([4f38102](https://github.com/famibee/skynovel_esm/commit/4f3810235826d2533fb8811edf6935968ac89082))

## [2.5.4](https://github.com/famibee/skynovel_esm/compare/v2.5.3...v2.5.4) (2026-12-09)


### Bug Fixes

* **src/sn/Main.ts:** 画面ごと上へずれうる土台を解消 ([5dad17f](https://github.com/famibee/skynovel_esm/commit/5dad17fd6df1ddb2f22747a60613f54717c95f9f))
* **src/sn/ScriptIterator.ts:** 新規保存が常にスロット1に入る件を修正 ([69bed6d](https://github.com/famibee/skynovel_esm/commit/69bed6deb32236266aa83e09efd6fb4eb507a0cb))
* **src:** アプリ版のしおり保存でセーブ画面自身がサムネイルに写る件を修正 ([60eace4](https://github.com/famibee/skynovel_esm/commit/60eace49d29cf5b7e13c06cea3ab09138c615dcc))

## [2.5.3](https://github.com/famibee/skynovel_esm/compare/v2.5.2...v2.5.3) (2026-12-08)


### Bug Fixes

* **src/sn:** 待ちの間の予約・プレイデータ・URL・フレーム内クリックを分家に合わせる ([7efd67c](https://github.com/famibee/skynovel_esm/commit/7efd67c286cd6da26b2c52e2aa96d14c50d46934))

## [2.5.2](https://github.com/famibee/skynovel_esm/compare/v2.5.1...v2.5.2) (2026-12-08)


### Bug Fixes

* **input:** 待ちの最中の操作が失われる件など、入力まわりを修正 ([c1ecf7e](https://github.com/famibee/skynovel_esm/commit/c1ecf7e34612133ed9b5eaa25bd6d0e6d0f1940e))
* **save:** 閉じる・再読み込みの直前の保存が失われる件を修正 ([804c345](https://github.com/famibee/skynovel_esm/commit/804c3452fbe45e97c064d0c9606cb7c5a6a5d91b))

## [2.5.1](https://github.com/famibee/skynovel_esm/compare/v2.5.0...v2.5.1) (2026-12-07)


### Bug Fixes

* **src/sn:** 早送りや読み込み中の入力で操作不能になる件と、ホイール操作の不具合を修正 ([8913980](https://github.com/famibee/skynovel_esm/commit/89139803fe1f5f707c8b2a56d4f4d358fd271730))
* **src/sn:** 読み込み開始の失敗で操作できなくなる件と、フレーム内ホイールで読み進む件を修正 ([95fa853](https://github.com/famibee/skynovel_esm/commit/95fa8539335aced89de624e337beb30fa028ff5f))

## [2.5.0](https://github.com/famibee/skynovel_esm/compare/v2.4.1...v2.5.0) (2026-12-06)


### Features

* **src/sn/SysApp.ts:** [update_check] でダウンロードしたファイルを、配布元の sha512 と照合する ([7c3e7bb](https://github.com/famibee/skynovel_esm/commit/7c3e7bbb4bed14f465e98a510785ce6aed7a3c9a))


### Bug Fixes

* **src/build.ts:** ビルドに失敗しても終了コードが 0 になり、Windows では型定義が出ない件 ([a85fbad](https://github.com/famibee/skynovel_esm/commit/a85fbad24e48f14d9ce0f494debd8567cf590f8d))
* **src/sn:** [autowc] の設定があると、しおりの読込が例外になる件 ([cc5867b](https://github.com/famibee/skynovel_esm/commit/cc5867bf8cab9bfb0a6adbcf4ed5aaf7b1af32ee))
* **src/sn:** [tsy] の chain= や打ち切りで後始末が抜ける件 ([26d0a5f](https://github.com/famibee/skynovel_esm/commit/26d0a5fa9711e41493d8e40202d65b6eef76022e))
* **src/sn/CmnLib.ts:** 解釈できない色の指定が、直前に使った色になる件 ([af735ac](https://github.com/famibee/skynovel_esm/commit/af735acae91ff2e7571bfcbd97b51df9b2ed730c))
* **src/sn/ConfigBase.ts:** https:// で始まる指定がサーチパス扱いになる件 ([d153415](https://github.com/famibee/skynovel_esm/commit/d153415fb786c0f2128b8dbb3ebc8627f0bab836))
* **src/sn/DebugMng.ts:** デバッグ表示の文言が HTML として解釈される件 ([7a4a66d](https://github.com/famibee/skynovel_esm/commit/7a4a66d5437f4f38660baf617c3d6c62fd156134))
* **src/sn/EventMng.ts:** フレーム内で下キーが一度しか効かず、押下状態が残る件 ([302daa3](https://github.com/famibee/skynovel_esm/commit/302daa3ef28471403daa0829c5aa2accaa314c7a))
* **src/sn/EventMng.ts:** フレーム内のボタン・リンクを、Space・Enter で実行できるように ([52e78f2](https://github.com/famibee/skynovel_esm/commit/52e78f269b9dcc7da1f011cbbb360ce80f843dd2))
* **src/sn/EventMng.ts:** フレーム内の行き先の無いフォームで、フレームが再読み込みされる件 ([f790fdd](https://github.com/famibee/skynovel_esm/commit/f790fdd1c7a57b561a7e88d3ec85cbef640eb9b5))
* **src/sn/EventMng.ts:** 画面を拡大縮小していると、ヒントの位置がずれる件 ([f031a41](https://github.com/famibee/skynovel_esm/commit/f031a41bae2095ff771a9e28ed4439eee4cf9df7))
* **src/sn/FocusMng.ts:** フォーカスの解除と、チェックボックス・ラジオボタン群・select の操作 ([eb6f7cb](https://github.com/famibee/skynovel_esm/commit/eb6f7cb577476eb444ae7b4b1103c0ac0743dd24))
* **src/sn/FrameMng.ts:** [tsy_frame] が機能しない件と、[frame] で指定しない属性が戻る件 ([cfea818](https://github.com/famibee/skynovel_esm/commit/cfea8184038eb73951cab9db3d90a5d9e03db843))
* **src/sn/FrameMng.ts:** フレームの ../ や絶対指定のリンクが壊れ、読込中に破棄すると iframe が残る件 ([8f830c0](https://github.com/famibee/skynovel_esm/commit/8f830c008b8b7380f3c905790e8a49a1823050cf))
* **src/sn/GamepadMng.ts:** ゲームパッドの押下・離し・スティック・十字キーの不具合 ([a330659](https://github.com/famibee/skynovel_esm/commit/a330659000d1c56d180f2923fd7bef186dff56a2))
* **src/sn/htm2tx.ts:** [snapshot] でフォントを読めないと、画像化が止まって終わらない件 ([ca993fe](https://github.com/famibee/skynovel_esm/commit/ca993fe5d7ad420c9bf37b06078cbe882a6cd081))
* **src/sn/htm2tx.ts:** % に続けて英数字がある本文は、ブラウザ版の [snapshot] で化ける件 ([ae94ca7](https://github.com/famibee/skynovel_esm/commit/ae94ca7686cfc6fcaaedffea1d07f2178ebd03de))
* **src/sn/htm2tx.ts:** RegExp.escape() の無いブラウザで url() の埋め込みが失敗する件 ([6581c15](https://github.com/famibee/skynovel_esm/commit/6581c155e08e34dfc07faa5d5ae7adcf990dd576))
* **src/sn/htm2tx.ts:** ブラウザ版 [snapshot] の文字にプロジェクトのフォントが使われない件 ([192f7c8](https://github.com/famibee/skynovel_esm/commit/192f7c8ca00535702fd264e423c3c48529ec0041))
* **src/sn/Hyphenation.ts:** [lay kinsoku_*=] で変えた禁則文字がしおりに残らない件 ([05459a5](https://github.com/famibee/skynovel_esm/commit/05459a5a4e33e6949a33e36be68d4bf12438039a))
* **src/sn/Hyphenation.ts:** 禁則文字に ] や - などを指定すると判定がおかしくなる件 ([4bb6b5b](https://github.com/famibee/skynovel_esm/commit/4bb6b5b881d2f6d6273118dd754fd0a8e5161d89))
* **src/sn/LayerMng.ts:** [loadplugin] の読み込みに失敗すると、何も表示せず止まる件 ([c1acb2b](https://github.com/famibee/skynovel_esm/commit/c1acb2bb16e628ed4bcfb9c67531376c4a754316))
* **src/sn/LayerMng.ts:** しおりの読込で操作対象の文字レイヤが戻らず、新しく作るレイヤが管理対象にならない件 ([32351ea](https://github.com/famibee/skynovel_esm/commit/32351ea36f78adacfc8b4ac046884ac79cd992bd))
* **src/sn/LayerMng.ts:** ブラウザ版 [snapshot] の width/height・layer=・page=・b_color= が効かない件 ([5563c05](https://github.com/famibee/skynovel_esm/commit/5563c0573e83853387deaec3746e0469c2982b89))
* **src/sn/Main.ts:** HTML に canvas が無いと、再生成で例外になる件 ([52e78f2](https://github.com/famibee/skynovel_esm/commit/52e78f269b9dcc7da1f011cbbb360ce80f843dd2))
* **src/sn/Main.ts:** 初期化中にデバッガが切断されると clearBreak で TypeError になる件 ([1b6851b](https://github.com/famibee/skynovel_esm/commit/1b6851b4d6f5875b2afe055dd19e921b703dba4d))
* **src/sn/Reading.ts:** 履歴のページ送りでは、シナリオ予約の click 等を従来どおり外す ([e798aca](https://github.com/famibee/skynovel_esm/commit/e798aca7e74a7e5d07b09dcd2463386c00bf978c))
* **src/sn/RubySpliter.ts:** % を含むルビで例外になる件 ([ebf9b62](https://github.com/famibee/skynovel_esm/commit/ebf9b620bc6f7b2c5257686fdfd826f291381dd6))
* **src/sn/ScriptIterator.ts:** auth 待ちの間にデバッガが切断されると、定義が二重実行される件 ([19b5743](https://github.com/famibee/skynovel_esm/commit/19b5743933a14a5cdfacbc9c29aec8ac216b0043))
* **src/sn/ScriptIterator.ts:** ステップ実行中に通過した行のヒットカウントが減らない件 ([61fc81b](https://github.com/famibee/skynovel_esm/commit/61fc81be884e495d072502e8f63f75a0e70f3876))
* **src/sn/ScriptIterator.ts:** デバッガから hi に auth が返らないと、シナリオが保留のままになる件 ([8ddeb9e](https://github.com/famibee/skynovel_esm/commit/8ddeb9e90cfef87eb848cab1184302162ca34520))
* **src/sn/ScriptIterator.ts:** デバッガに接続すると analyzeInit が無限再帰する件 ([df64bce](https://github.com/famibee/skynovel_esm/commit/df64bce3ee17b77a88339150c847b13e608438ad))
* **src/sn/ScriptIterator.ts:** デバッガに接続できないと、以後の [jump label=] が先頭から再実行される件 ([edcb791](https://github.com/famibee/skynovel_esm/commit/edcb791ef72a9cabbbbf7ef83956ce0f7d79e01e))
* **src/sn/ScriptIterator.ts:** 切断で、[s]・[l] などシナリオ自身の停止まで解かれる件 ([ccd7dee](https://github.com/famibee/skynovel_esm/commit/ccd7dee23ba5bcbf60c6e79632889dde5bc0e99e))
* **src/sn/SndBuf.ts:** [xchgbuf] が再生位置の指定と再生中フラグを交換しない件 ([7307a7a](https://github.com/famibee/skynovel_esm/commit/7307a7a581fe4d788f1658e07bf614441b4f1c7f))
* **src/sn/SndBuf.ts:** VOICE 終了後の BGM が VOICE の音量になる件 ([d3a87a6](https://github.com/famibee/skynovel_esm/commit/d3a87a688630941bd957af8a3d2e04c6c6dfeffe))
* **src/sn/SndCtx.ts:** Safari で MP3 の尺が伸びる件 ([4b783a7](https://github.com/famibee/skynovel_esm/commit/4b783a7d118e1df9ce75143155d2288305da5446))
* **src/sn/SoundMng.ts:** 停止済みの BGM がページ移動で鳴り直さない件 ([71b3c23](https://github.com/famibee/skynovel_esm/commit/71b3c23ae3fb3585cdf18b411d2a59c617031f5f))
* **src/sn/SoundMng.ts:** 目標音量が0の音が [volume] で停止する件 ([b216643](https://github.com/famibee/skynovel_esm/commit/b216643458df7d9bf0c57377d77c2477b265dfa1))
* **src/sn/SpritesMng.ts:** 暗号化素材の復号失敗が表示されず、読み込み完了の通知が二重になる場合がある件 ([69261e5](https://github.com/famibee/skynovel_esm/commit/69261e5547c14c69cff467b7551607c5ecda2c68))
* **src/sn/SysApp.ts:** [update_check] が了解の前にダウンロードを始め、失敗しても完了と表示する件 ([4c56634](https://github.com/famibee/skynovel_esm/commit/4c56634fdbe3301ff6c9f0bc1b56b9c622f635eb))
* **src/sn/SysApp.ts:** アプリ版でウインドウを動かすたび値の初期化が走り、作り直すと受け口が積み重なる件 ([7298162](https://github.com/famibee/skynovel_esm/commit/72981621deb4c9f323f42ce9c06cc342edd250b9))
* **src/sn/SysApp.ts:** 画像の保存で base64 の文字列がそのまま書き込まれる件 ([2d90a68](https://github.com/famibee/skynovel_esm/commit/2d90a6800f550b8ed1c4b163df556c412a345abd))
* **src/sn/SysBase.ts:** [toggle_full_screen key=] を二度実行すると、キーを押しても切り替わらない件 ([813ccaf](https://github.com/famibee/skynovel_esm/commit/813ccaf7297d704568006f3b4cf55eec0b16aa88))
* **src/sn/SysWeb.ts:** ブラウザ版の [toggle_full_screen] で全画面を解除できない件 ([d28f930](https://github.com/famibee/skynovel_esm/commit/d28f930c79913968b75ec615162dfbd7c114cc8e))
* **src/sn/TxtLayer.ts:** ' を含む属性でリンクやボタンが例外になる件 ([2c99e6a](https://github.com/famibee/skynovel_esm/commit/2c99e6abbe57977df80baa7b56df2da91f92a8bc))
* **src/sn/TxtLayer.ts:** [lay back_clear=true] や背景の無いしおりで背景が残る件 ([8862b8f](https://github.com/famibee/skynovel_esm/commit/8862b8f4da2cae8dd397195005eaa3d5f1d86c44))
* **src/sn/TxtLayer.ts:** [lay ffs=] が効かない件 ([91f0b95](https://github.com/famibee/skynovel_esm/commit/91f0b95c0d28a8669017d4666d62f3ce35d1c661))
* **src/sn/TxtStage.ts:** [snapshot] のたびに文字の画像が破棄されず溜まる件 ([c03bc58](https://github.com/famibee/skynovel_esm/commit/c03bc589d030905c2558a2e6cd0189b6fce9221c))
* **src/sn/TxtStage.ts:** リンクやインライン画像の wait= が文字出現演出の定義を書き換える件 ([4cc3612](https://github.com/famibee/skynovel_esm/commit/4cc36127219a4a907ccff0638a33a10a54bc4378))
* **src/sn/TxtStage.ts:** 文字消去後の style 指定で重なり順が失われる件 ([597e659](https://github.com/famibee/skynovel_esm/commit/597e65997958e6d596864e8157a8c7cda73e2992))
* **src/sn/TxtStage.ts:** 文字消去演出の途中で作り直すと古い文字が残る件 ([46733cd](https://github.com/famibee/skynovel_esm/commit/46733cd451bb9ca454e7d05902134972f359c29a))
* **src/sn/Variable.ts:** [clearsysvar] の後も表示ウェイトの有無・全体音量・文字レイヤの不透明度が消去前のままになる件 ([b2fef1a](https://github.com/famibee/skynovel_esm/commit/b2fef1a8c22b25a1fe32610535761e69453fe2b6))
* **src/sn/Variable.ts:** debug.variable の kidoku が [object Object] になる件 ([2f93744](https://github.com/famibee/skynovel_esm/commit/2f93744621569774524da89fbb653a551af9eb26))
* **src/sn/Variable.ts:** 文字列を持つ変数の下の名前を参照すると例外になる件 ([673c5ba](https://github.com/famibee/skynovel_esm/commit/673c5ba628ceb4052c9fd58a06f1d659e955145b))
* **src/sn:** Safari で起動せず、PC版の Safari・Firefox でフレーム内のクリックが効かない件 ([5f9c6af](https://github.com/famibee/skynovel_esm/commit/5f9c6af40b2978b74f025fbd5813a48e20503080))
* **src/sn:** デバッガ接続時の定義の二重実行と冒頭停止の遅れ、[s] が [event] の click・enter 予約を消す件 ([5b052bc](https://github.com/famibee/skynovel_esm/commit/5b052bc1cd48660a4c512954db1e26261b640c02))
* **src/sn:** トゥイーンの path=・乱数範囲・arrive= の不具合 ([aa01e8e](https://github.com/famibee/skynovel_esm/commit/aa01e8e098f99affe1f94ebcff6a3d8535352173))
* **src/sn:** ブラウザ版 [snapshot] が画像化や保存の失敗で止まったままになる件 ([a533a00](https://github.com/famibee/skynovel_esm/commit/a533a00d3d4219fa9f45f0c0c7f9cb4195a26abb))
* **src/sn:** ブラウザ版 [snapshot] の本文の位置と大きさがずれる件 ([562403a](https://github.com/famibee/skynovel_esm/commit/562403a9b3888e391fb238ac69697257550a04b2))
* **src/sn:** フレーム内のページ遷移と disabled の不具合 ([01e706d](https://github.com/famibee/skynovel_esm/commit/01e706db57bb48ab5b8eeed9859c6f94bda02131))
* **src/sn:** フレーム内の入力欄や部品が操作できない件 ([80623b6](https://github.com/famibee/skynovel_esm/commit/80623b604e46f61be47a08341835e6698f56b596))
* **src/unzipSave.ts:** [import] の入れ替え途中で強制終了されても、元のセーブを戻す ([5fd2aab](https://github.com/famibee/skynovel_esm/commit/5fd2aaba57a69b865f892612fcaf03e1552324b5))
* **src/unzipSave.ts:** zip が壊れた [import] でも、先に退避したセーブを戻す ([6b21103](https://github.com/famibee/skynovel_esm/commit/6b2110357905d63a52b2f1f2fcea55528163c31d))
* **src/unzipSave.ts:** 壊れた zip の [import] でセーブが失われる件 ([52e78f2](https://github.com/famibee/skynovel_esm/commit/52e78f269b9dcc7da1f011cbbb360ce80f843dd2))
* **src:** アプリ版の [import] の後の保存が無限再帰になり、壊れたファイルを選ぶとセーブデータが消える件 ([f84c61f](https://github.com/famibee/skynovel_esm/commit/f84c61f61ecdfff82de2e71ed723074faf7f3c65))

## [2.4.1](https://github.com/famibee/skynovel_esm/compare/v2.4.0...v2.4.1) (2026-12-03)


### Bug Fixes

* **deps:** electron 45・electron-store 12・motion 14 ほか依存パッケージを更新 ([69ced88](https://github.com/famibee/skynovel_esm/commit/69ced8856870e50c385bbd77ac05b179e2a30ec9))

## [2.4.0](https://github.com/famibee/skynovel_esm/compare/v2.3.0...v2.4.0) (2026-09-15)


### Features

* **app:** update_check失敗時に出版者サイトを開くか確認するダイアログを追加 ([8988f77](https://github.com/famibee/skynovel_esm/commit/8988f77c13904bcc32ccc97f66ce64782ce681ab))


### Bug Fixes

* **ci:** release PRの自動マージが検索インデックス遅延で無効化される不具合を修正 ([c5b65f9](https://github.com/famibee/skynovel_esm/commit/c5b65f925104d8e21e2b859f630146b69a4722ff))

## [2.3.0](https://github.com/famibee/skynovel_esm/compare/v2.2.3...v2.3.0) (2026-09-12)


### Features

* **app:** update_checkのURLをuserData直下のupd_url.jsonで上書き可能にする ([fadfc1a](https://github.com/famibee/skynovel_esm/commit/fadfc1a45db25dd5e6e5ac17193a481deb51dae9))


### Bug Fixes

* **app:** update_checkがサーバーに接続できない場合のエラーメッセージを改善 ([f95b7ac](https://github.com/famibee/skynovel_esm/commit/f95b7accbde2ff77f81b47e86509653de4f18c29))
* **app:** マルチモニタ構成変更後にウインドウが画面外へ出て非表示になる不具合を修正 ([e64221c](https://github.com/famibee/skynovel_esm/commit/e64221c5cf21d01ace86126b05a5732be5554ddc))

## [2.2.3](https://github.com/famibee/skynovel_esm/compare/v2.2.2...v2.2.3) (2026-09-11)


### Bug Fixes

* **grammar:** splitAmpersand()が===を含む式を誤分解するバグを修正 ([b511940](https://github.com/famibee/skynovel_esm/commit/b511940fc8172ee8b6437b9c0eb88366b543e6c4))

## [2.2.2](https://github.com/famibee/skynovel_esm/compare/v2.2.1...v2.2.2) (2026-09-03)


### Bug Fixes

* **sn:** フィルタ工場の仮引数を hArg へ戻す＋文字演出/バック生成の重複除去（/simplify 第4弾） ([d93d55d](https://github.com/famibee/skynovel_esm/commit/d93d55dac41d237c1d58ef93ecd5cdf605a57e81))


### Performance Improvements

* **sn:** ConfigBase.searchPath の拡張子群包含判定を #extInGroup() へ集約（/simplify 第8弾） ([fdd89c6](https://github.com/famibee/skynovel_esm/commit/fdd89c6cc8261c76f953a247b8fb3995be829c8f))
* **sn:** LayerMng のレイヤ対象解決とレンダゲートを共通化（/simplify 本家版・第3弾） ([1b1e2da](https://github.com/famibee/skynovel_esm/commit/1b1e2dabf227b7647a97a20935e6d9664861bb15))
* **sn:** システム基盤の重複除去（SysBase.setData／SysWeb.#clickDL）（/simplify 第7弾） ([10036f5](https://github.com/famibee/skynovel_esm/commit/10036f533056c6191aa890e477193c69d7a417bb))
* **sn:** パースユーティリティ群のホットパス regex 定数化ほか（/simplify 本家版・第1弾） ([53620ad](https://github.com/famibee/skynovel_esm/commit/53620ad65ab34f512fe2ea38853dedf7a753c5fd))
* **sn:** フィルタ定義 hBldFilter の ColorMatrixFilter 系を工場化（/simplify 本家版・第2弾続き） ([6e71575](https://github.com/famibee/skynovel_esm/commit/6e715753e83e8d554de778009e59da6a2b3481fe))
* **sn:** 描画層 Layer/Pages の重複除去（/simplify 本家版・第2弾） ([aa50b82](https://github.com/famibee/skynovel_esm/commit/aa50b82432504e0701b5ef760a557eb6ae11dc4e))
* **sn:** 改行カウントを Grammar.numLF() へ集約＋Variable の RegExp 生成整理（/simplify 第5弾） ([61859fb](https://github.com/famibee/skynovel_esm/commit/61859fb1c3a1c7dead03615db76b321387c85c35))
* **sn:** 音声・入力層の重複除去（getVol 共有／resvSe／Button.#applyStyleJson）（/simplify 第6弾） ([7ef5cea](https://github.com/famibee/skynovel_esm/commit/7ef5ceaa7c105b04bc4e2d82fef8666dde146a94))

## [2.2.1](https://github.com/famibee/skynovel_esm/compare/v2.2.0...v2.2.1) (2026-08-27)


### Bug Fixes

* [er]/[clear_lay] が走行中の [tsy] を止めない不具合を修正 ([7f08cdf](https://github.com/famibee/skynovel_esm/commit/7f08cdf19b67385cff95855cb1d3ccf3417d6abd))

## [2.2.0](https://github.com/famibee/skynovel_esm/compare/v2.1.0...v2.2.0) (2026-08-27)


### Features

* PlgLayer に z順管理と [trans] 参加を追加 ([3183735](https://github.com/famibee/skynovel_esm/commit/3183735add15430dfadb48418f1958cc899f51bf))

## [2.1.0](https://github.com/famibee/skynovel_esm/compare/v2.0.25...v2.1.0) (2026-08-27)


### Features

* プラグインレイヤ用のDOMオーバーレイ基底クラス PlgLayer を追加 ([edbf49c](https://github.com/famibee/skynovel_esm/commit/edbf49cc4cd02c1eaba4d79fb7cd3028342a31f3))

## [2.0.25](https://github.com/famibee/skynovel_esm/compare/v2.0.24...v2.0.25) (2026-08-25)


### Bug Fixes

* [wait_tsy canskip=false]継続中はグローバルボタンが一切効かない不具合を修正 ([a973e78](https://github.com/famibee/skynovel_esm/commit/a973e78706c07cc9ccec1dd0c11beda9df7da3bc))

## [2.0.24](https://github.com/famibee/skynovel_esm/compare/v2.0.23...v2.0.24) (2026-08-23)


### Bug Fixes

* OSのモーションを減らす設定でtsyのx/y/width/height等が瞬時移動になる不具合を修正 ([4b8c4c4](https://github.com/famibee/skynovel_esm/commit/4b8c4c464d1e727f162b2945c544af10d02f29ed))

## [2.0.23](https://github.com/famibee/skynovel_esm/compare/v2.0.22...v2.0.23) (2026-08-20)


### Bug Fixes

* #REG_NG4MAC_NMの正規表現エスケープ漏れを修正 ([337e6b8](https://github.com/famibee/skynovel_esm/commit/337e6b87c420e9b86863fcf218c2240f639c0332))

## [2.0.22](https://github.com/famibee/skynovel_esm/compare/v2.0.21...v2.0.22) (2026-08-19)


### Bug Fixes

* [frame disabled=true]がbutton要素に反映されない不具合を修正 ([c1f8f1b](https://github.com/famibee/skynovel_esm/commit/c1f8f1b124720b0c7ea86029a04ac077e15cf619))
* [wait_tsy]等の打ち切りクリックが次の停止点まで読み進めてしまう不具合を修正 ([e04bd81](https://github.com/famibee/skynovel_esm/commit/e04bd8134e3af3b0335d7114611a7792f4162c55))
* #canFocus()のvisibility:hidden判定をcheckVisibility()で有効化 ([e80fe93](https://github.com/famibee/skynovel_esm/commit/e80fe93b1b88515ede02d1d721e10ac9c0a40d24))
* motion移行後のCmnTweenでstop()が効かず値が巻き戻る不具合を修正 ([e04bd81](https://github.com/famibee/skynovel_esm/commit/e04bd8134e3af3b0335d7114611a7792f4162c55))
* Reading#fireのkey_name判定が大文字小文字不一致でEnter/ArrowDown系が効かない不具合を修正 ([3fa304e](https://github.com/famibee/skynovel_esm/commit/3fa304e1d07225d2fc0241ad780fac05fc75276d))
* モーダル的なフレームの裏へのフォーカス漏れを自動的に防止 ([2fe82dc](https://github.com/famibee/skynovel_esm/commit/2fe82dcf86c9a91b7b4c03867c0ffdbaa67df437))
* 自作tooltipに横幅上限を追加 ([7455872](https://github.com/famibee/skynovel_esm/commit/7455872a804c1820dbcfbdc1c1adfda11899df6b))

## [2.0.21](https://github.com/famibee/skynovel_esm/compare/v2.0.20...v2.0.21) (2026-08-18)


### Bug Fixes

* **sound:** [xchgbuf]でループ再生の記録が入れ替わらない ([3a1d23c](https://github.com/famibee/skynovel_esm/commit/3a1d23cead717fcad9cdd77a27d7b792d8346e11))

## [2.0.20](https://github.com/famibee/skynovel_esm/compare/v2.0.19...v2.0.20) (2026-07-29)


### Bug Fixes

* **mem:** リソースの解放漏れと、音声の二重再生・偽エラーを修正 ([2cdaf8e](https://github.com/famibee/skynovel_esm/commit/2cdaf8e474de187dd589ae30cf830d5632b6ca0e))

## [2.0.19](https://github.com/famibee/skynovel_esm/compare/v2.0.18...v2.0.19) (2026-07-26)


### Bug Fixes

* **build:** 型定義(.d.ts)をtscで出し、dist/一箇所へ集約 ([7988e15](https://github.com/famibee/skynovel_esm/commit/7988e15b196f144b9786446dd32d85511ed4dd56))

## [2.0.18](https://github.com/famibee/skynovel_esm/compare/v2.0.17...v2.0.18) (2026-07-19)


### Bug Fixes

* **net:** DEP0169警告解消のためsocket.io-clientを標準WebSocketに置き換え ([3fd2331](https://github.com/famibee/skynovel_esm/commit/3fd2331496a090481116586cc496845485da092e))

## [2.0.17](https://github.com/famibee/skynovel_esm/compare/v2.0.16...v2.0.17) (2026-07-17)


### Bug Fixes

* **appMain:** fs-extra の名前付きimportがCJS/ESM相互運用で解決できない問題を修正 ([d2f0a78](https://github.com/famibee/skynovel_esm/commit/d2f0a783218affcbceab6d0c7b539eab3482ee31))

## [2.0.16](https://github.com/famibee/skynovel_esm/compare/v2.0.15...v2.0.16) (2026-07-16)


### Bug Fixes

* Keep a Changelog形式のヘッダーを追加 ([f469014](https://github.com/famibee/skynovel_esm/commit/f469014502191e882059bbd76fce6da24f204134))
* Keep a Changelog形式のヘッダーを追加2 ([0fc2dca](https://github.com/famibee/skynovel_esm/commit/0fc2dca88b341d4a2dcd472a68e6b022d0e1758f))

## [2.0.14](https://github.com/famibee/skynovel_esm/compare/skynovel_esm-v2.0.13...skynovel_esm-v2.0.14) (2026-07-16)


### Bug Fixes

* release-please動作確認用のダミー修正 ([377f716](https://github.com/famibee/skynovel_esm/commit/377f7168674f4e78824707b038195f252cd701e9))

## [2.0.15](https://github.com/famibee/skynovel_esm/compare/v2.0.14...v2.0.15) (2026-07-16)


### Bug Fixes

* レビュー通過後に自動マージ、include-component-in-tag: false追加 ([587b69a](https://github.com/famibee/skynovel_esm/commit/587b69a8dc77a2a10bf7fb3c4bd237d77176b8b0))

## [2.0.13](https://github.com/famibee/skynovel_esm/compare/v2.0.12...v2.0.13) (2026-07-15)

## [2.0.11](https://github.com/famibee/skynovel_esm/compare/v2.0.10...v2.0.11) (2026-07-15)

## [2.0.10](https://github.com/famibee/skynovel_esm/compare/v2.0.9...v2.0.10) (2026-07-15)

## [2.0.9](https://github.com/famibee/skynovel_esm/compare/v2.0.8...v2.0.9) (2026-07-14)

## [2.0.8](https://github.com/famibee/skynovel_esm/compare/v2.0.7...v2.0.8) (2026-07-14)

- fix(package.json, release.yml): リリーストラブル1（戻す）


## [2.0.7](https://github.com/famibee/skynovel_esm/compare/v2.0.6...v2.0.7) (2026-07-14)

## [2.0.6](https://github.com/famibee/skynovel_esm/compare/v2.0.5...v2.0.6) (2026-07-13)


### Bug Fixes

* **package.json:** リリース時Semantic Releaseエラーについて4 ([ad4297c](https://github.com/famibee/skynovel_esm/commit/ad4297c2b74292b9cdefbf818b2466b9aa945f87))

## [2.0.5](https://github.com/famibee/skynovel_esm/compare/v2.0.4...v2.0.5) (2026-7-13)

- fix(package.json): リリース時Semantic Releaseエラーについて3


## [2.0.4](https://github.com/famibee/skynovel_esm/compare/v2.0.2...v2.0.3) (2026-7-13)

- fix(package.json): リリース時Semantic Releaseエラーについて2


## [2.0.3](https://github.com/famibee/skynovel_esm/compare/v2.0.2...v2.0.3) (2026-7-13)

- fix(SysWeb, build.ts, release.yml): store.js依存を排除、リビルドを軽量化、リリースymlを更新 · famibee/skynovel_esm@5bfea64
- fix(package.json): リリース時Semantic Releaseエラーについて


# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [2.0.2](https://github.com/famibee/skynovel_esm/compare/v2.0.1...v2.0.2) (2025-12-19)

### Bug Fixes

* **src/sn/RubySpliter.ts:** ルビ解析正規表現リテラルが出力jsで壊れていた件 ([0c82e51](https://github.com/famibee/skynovel_esm/commit/0c82e51fc667ff7c3a166677103dcf4c5058b6fe))

- fix(src/sn/RubySpliter.ts): ルビ解析正規表現リテラルが出力jsで壊れていた件


## [2.0.1](https://github.com/famibee/skynovel_esm/compare/v2.0.0...v2.0.1) (2025-12-18)

### Bug Fixes

* **src/sn/CmnTween.ts:** ロード直後にトゥイーン管理情報までクリアしていた件 ([e4bfaf2](https://github.com/famibee/skynovel_esm/commit/e4bfaf2b2ed255454b1c74ca32123b367db598d3))

- fix(src/sn/CmnTween.ts): ロード直後にトゥイーン管理情報までクリアしていた件
- update: ライブラリ更新（vite@8.0.0-beta.3）


## [2.0.0](https://github.com/famibee/skynovel_esm/compare/v1.9.0...v2.0.0) (2025-12-17)

### ⚠ BREAKING CHANGES

* conventionalcommits によりコミットメッセージtype後の!をbreaking changeとして認識するように

### Miscellaneous Chores

* conventionalcommits によりコミットメッセージtype後の!をbreaking changeとして認識するように ([c5f7795](https://github.com/famibee/skynovel_esm/commit/c5f7795341661dcf989a524f47bbcc1e379cc197))


# [2.0.0](https://github.com/famibee/skynovel_esm/compare/v1.9.0...v2.0.0) (2025-12-17)

- chore!: conventionalcommits によりコミットメッセージtype後の!をbreaking changeとして認識するように


# [1.9.0](https://github.com/famibee/skynovel_esm/compare/v1.8.0...v1.9.0) (2025-12-17)


### Features

* ライブラリ更新・最新 howler@2.2.4 へ、howler への対応 ([08e3867](https://github.com/famibee/skynovel_esm/commit/08e3867dd977e49ed3f117dd8c7984e80be3fad7))

- update: ライブラリ更新・最新 howler@2.2.4 へ
- feat: howler への対応
- update: (cjs版)ライブラリ更新、最新 electron-store@11.0.2 へ
- change!(src/sn/SndBuf.ts): [ws canskip=true] でのクリックで音を止めるように
	- クリックキャンセルしなかった場合と状況を合わせる
- remove!(src/sn/SndBuf.ts): [stopfadese] ほぼ使わないし、タグを廃止（機能無し）に
- fix(src/sn/SndBuf.ts): [fadese volume=0.2 time=2000][wf] で音量がゼロになっていた件
- fix(src/sn/CmnTween.ts): ギャラリーでプロジェクト切り替え時、[tsy] が始動しない件
- fix(src/sn/CmnTween.ts): [wait_tsy] 中にイベントを受け付けるように
	- ギャラリー（トゥイーンアニメ）で「MouseOn...」 [button] のマウスホバー系イベント onenter・onleave が発生しなくなっていた
	- [wait] は ひとまずイベント待ちはしない方向で
	- [waitclick] は内部的に [s] と同様
- fix(src/sn/EventMng.ts): ボタンクリックでマウスクリックも発火イベント処理していた件
- fix: クリックキャンセル無効の処理を手直し
	- [wt][wait_tsy][wv][wf][ws]
- refactor(src/sn/SndBuf.ts): 登場人物が三つも居てややこしい
	- 情報をすべて持つ SndBuf と、ストラテジーパターンの ISndState に
- chore: tsconfig.json の exactOptionalPropertyTypes を true に
	- それにより発現したエラー・警告を解消
- update(package.json): vite を 8.0.0-beta.2 に
- build(src/build.ts): vite v8 対応に
- chore(.github/workflows/release.yml): github actions 更新
- chore(.github/workflows/codeql-analysis.yml): github actions 更新
	- actions/checkout v5.0.0 -> v6.0.1
	- actions/cache v4.3.0 -> v5.0.1
	- actions/setup-node v6.0.0 -> v6.1.0
	- github/codeql-action v3.31.0 -> v4.31.8
- **BREAKING CHANGE**: [ws canskip=true] でのクリックで音を止めるように
- **BREAKING CHANGE**: [stopfadese] タグを廃止（機能無し）に


# [1.8.0](https://github.com/famibee/skynovel_esm/compare/v1.7.18...v1.8.0) (2025-12-02)


### Features

* ライブラリ更新、最新 @tweenjs/tween.js@25.0.0 へ ([052592b](https://github.com/famibee/skynovel_esm/commit/052592bc033af011d525fe53ebba743df3e68570))

- feat: ライブラリ更新、最新 @tweenjs/tween.js@25.0.0 へ
	- src/sn/CmnTween.ts
	- src/sn/Reading.ts
	- src/sn/SndBuf.ts
	- src/sn/TxtStage.ts
- feat: (ESM版)ライブラリ更新、最新 electron-store@11.0.2 へ
- docs: 【SKYNovel 開発者向け情報】にPSDから立ち絵素材を生成する機能について解説を追記


## [1.7.18](https://github.com/famibee/skynovel_esm/compare/v1.7.17...v1.7.18) (2025-11-30)


### Bug Fixes

* メモリリーク修正 ([bf2ba0b](https://github.com/famibee/skynovel_esm/commit/bf2ba0b3ba95609797afef87b7c10207242e65f4))

- fix: メモリリーク修正
	- src/sn/Button.ts
	- src/sn/SpritesMng.ts
	- src/sn/TxtLayer.ts
	- src/sn/TxtStage.ts


## [1.7.17](https://github.com/famibee/skynovel_esm/compare/v1.7.16...v1.7.17) (2025-11-27)


### Bug Fixes

* フォーカスを失った場合、ブラウザ版では globalThis（v1.7.14頃の動作）、アプリ版はメインCanvas にフォーカスを移動させるように ([abcce57](https://github.com/famibee/skynovel_esm/commit/abcce57b1c3e6088a5d9befb7db59d4d267368a9))

- fix: フォーカスを失った場合、ブラウザ版では globalThis（v1.7.14頃の動作）、アプリ版はメインCanvas にフォーカスを移動させるように


## [1.7.16](https://github.com/famibee/skynovel_esm/compare/v1.7.15...v1.7.16) (2025-11-26)


### Bug Fixes

* @typescript-eslint/restrict-template-expressions 無効化を使わないように ([ded25c2](https://github.com/famibee/skynovel_esm/commit/ded25c21de78a3046b37b6de1f5c378a732fc322))

- fix: @typescript-eslint/restrict-template-expressions 無効化を使わないように


## [1.7.15](https://github.com/famibee/skynovel_esm/compare/v1.7.14...v1.7.15) (2025-11-25)


### Bug Fixes

* **src/sn/FocusMng.ts:** フレームを非表示にした場合など、フォーカスを失った場合はメインキャンバスにフォーカスを移動させるように ([91a48f2](https://github.com/famibee/skynovel_esm/commit/91a48f2308af3acfc264698ac87ac3eba7b7c3be))

-fix(src/sn/FocusMng.ts): フレームを非表示にした場合など、フォーカスを失った場合はメインキャンバスにフォーカスを移動させるように


## [1.7.14](https://github.com/famibee/skynovel_esm/compare/v1.7.13...v1.7.14) (2025-11-24)


### Bug Fixes

* **src/sn/SndBuf.ts:** fade 系が機能していなかった件 ([ba7a0d7](https://github.com/famibee/skynovel_esm/commit/ba7a0d798eb1b90e12221ac370c3316d510e4916))

- fix(src/sn/SndBuf.ts): fade 系が機能していなかった件
- fix(src/sn/FrameMng.ts): [tsy_frame] を手直し


## [1.7.13](https://github.com/famibee/skynovel_esm/compare/v1.7.12...v1.7.13) (2025-11-22)


### Bug Fixes

* sys:const.sn.aPageLog が巨大になりすぎセーブデータを圧迫する件 ([dd6f5c0](https://github.com/famibee/skynovel_esm/commit/dd6f5c09cc88dc10059c145cd02f63d10b94e409))

- fix: sys:const.sn.aPageLog が巨大になりすぎセーブデータを圧迫する件
	- 内容は配列で、（一つの要素）.mark.hSave['const.sn.sLog'] が 5.9MB 程度のサイズになっていた。しかしページ移動処理・状態で無くてもいいモノだった。
		- 5.9MB x 64配列要素個だった。これを '[]'（4文字） x 配列要素個に。
	- たまにエラーが出ていた
		- Uncaught (in promise) QuotaExceededError: Failed to execute 'setItem' on 'Storage': Setting the value of ...


## [1.7.12](https://github.com/famibee/skynovel_esm/compare/v1.7.11...v1.7.12) (2025-11-21)


### Bug Fixes

* 特定のケースで音声再生終了イベントも発生しないため、タイマーで擬似的に発生させるように ([fdbd72c](https://github.com/famibee/skynovel_esm/commit/fdbd72cf4d75e5ff9b99b78363807e30fbd3b683))

- fix: 特定のケースで音声再生終了イベントも発生しないため、タイマーで擬似的に発生させるように
	- タブのミュート中や AudioContext.state === 'suspended' の場合は再生もされないので再生終了イベントも発生しない


## [1.7.11](https://github.com/famibee/skynovel_esm/compare/v1.7.10...v1.7.11) (2025-11-20)


### Bug Fixes

* **src/sn/SndBuf.ts:** 再生完了した際に、状態変化させていなかったケースがあった件 ([24b214e](https://github.com/famibee/skynovel_esm/commit/24b214edaf6a3d54d0a83eb08dd1b4b5c4c5f0c3))

- fix(src/sn/SndBuf.ts): 再生完了した際に、状態変化させていなかったケースがあった件


## [1.7.10](https://github.com/famibee/skynovel_esm/compare/v1.7.9...v1.7.10) (2025-11-16)


### Bug Fixes

* **src/sn/LayerMng.ts:** [quake] 後の [wq] で一度クリックしないと次へ進まない件 ([391e450](https://github.com/famibee/skynovel_esm/commit/391e45052c64f252d8ed6d3fc5dd13c7259b74ed))

- fix(src/sn/LayerMng.ts): [quake] 後の [wq] で一度クリックしないと次へ進まない件


## [1.7.9](https://github.com/famibee/skynovel_esm/compare/v1.7.8...v1.7.9) (2025-11-14)


### Bug Fixes

* **src/sn/Reading.ts:** 下キーなど押しっぱなしスキップが効かない件 ([48ad427](https://github.com/famibee/skynovel_esm/commit/48ad427f91ce45ff522b2015c2fc9ae1771ecd54))

- fix(src/sn/Reading.ts): 下キーなど押しっぱなしスキップが効かない件
	- v1.3.0 (2025-08-27)【SKYNovel cjs v1.62.0 相当更新】でのデグレード


## [1.7.8](https://github.com/famibee/skynovel_esm/compare/v1.7.7...v1.7.8) (2025-11-14)


### Bug Fixes

* **src/sn/ScriptIterator.ts:** Fスキップ時に処理の流れが狂う場合がある件 ([9a29406](https://github.com/famibee/skynovel_esm/commit/9a294065558618a3c080fa455799eeaa29631ace))

- fix(src/sn/ScriptIterator.ts): Fスキップ時に処理の流れが狂う場合がある件
	- スキップ時の [wt] で同期的にトランス終了させるよう
	- キー押しっぱなしスキップなどでの処理が動いていなかった
- fix(src/sn/Reading.ts): stopImmediatePropagation がないイベントへの対応
	- キーボードでボタン選択し、Enter 押下でエラーになっていた
- fix(src/sn/GrpLayer.ts, LayerMng.ts): pixi不具合対策
- fix(src/sn/SndBuf.ts): レア発生の不具合対応
- fix(src/sn/LayerMng.ts): [trans time=0] でのむやみな queueMicrotask などを削除
- fix: ESLint とにらめっこで型記述手直し
- docs: AIRNovel 時代からのコード、瀬戸愛羅さんの貢献（のごく一部）を明記


## [1.7.7](https://github.com/famibee/skynovel_esm/compare/v1.7.6...v1.7.7) (2025-11-08)


### Bug Fixes

* ESM版で [update_check] でアイコンが表示されなかった件を修正 ([b2c5874](https://github.com/famibee/skynovel_esm/commit/b2c58740f78ce6dca5ac20df096039670f67d8af))

- fix: ESM版で [update_check] でアイコンが表示されなかった件を修正
- fix: 手直し


## [1.7.6](https://github.com/famibee/skynovel_esm/compare/v1.7.5...v1.7.6) (2025-11-06)


### Bug Fixes

* アプリ版の「初回」ウインドウ初期値が 300x300 になる件 ([eb4b370](https://github.com/famibee/skynovel_esm/commit/eb4b370f182eedd6ff08d3b225d2984cf79090ee))

- fix: アプリ版の「初回」ウインドウ初期値が 300x300 になる件
- fix: アプリ版の「二回目」起動時にウインドウ位置が (0, 0) になる件
- fix: 初期化の流れをリファクタリング
	- 簡略化、不要変数削除、引数削除
	- ライブラリインポートの場所を集約増進
		- platform、CmnLib.init() に移動し Config.load() 内という初期で
		- Button も動的 import に
	- 型名を T_ 始まりに統一


## [1.7.5](https://github.com/famibee/skynovel_esm/compare/v1.7.4...v1.7.5) (2025-11-04)


### Bug Fixes

* 暗号化画像のロード処理が終了しない件 ([35518ff](https://github.com/famibee/skynovel_esm/commit/35518ff014c5325a508f58b3037f359880d0dd9a))

- fix: 暗号化画像のロード処理が終了しない件


## [1.7.4](https://github.com/famibee/skynovel_esm/compare/v1.7.3...v1.7.4) (2025-11-02)


### Bug Fixes

* 画像から生成するタイプの [button] を含む[trans]が終了しなくなる件 ([be4937d](https://github.com/famibee/skynovel_esm/commit/be4937d605712bca52cb96502b3aa2e9c9303e3c))

- fix: 画像から生成するタイプの [button] を含む[trans]が終了しなくなる件


## [1.7.3](https://github.com/famibee/skynovel_esm/compare/v1.7.2...v1.7.3) (2025-11-01)


### Bug Fixes

* semantic-release2 ([7f22f79](https://github.com/famibee/skynovel_esm/commit/7f22f79032d31f321708c3d439fb01b1728135bb))
* semantic-release3 ([1dd5f70](https://github.com/famibee/skynovel_esm/commit/1dd5f70d74cf6801f19991e23805f3e1f464528a))

## [1.7.2](https://github.com/famibee/skynovel_esm/compare/v1.7.1...v1.7.2) (2025-11-01)


### Bug Fixes

* semantic-release1 ([b339602](https://github.com/famibee/skynovel_esm/commit/b339602cf2224e8702d036a9102921c6a03d2d9b))

## [1.7.1](https://github.com/famibee/skynovel_esm/compare/v1.7.0...v1.7.1) (2025-11-01)


### Bug Fixes

* ライブラリ更新 ([9e6948d](https://github.com/famibee/skynovel_esm/commit/9e6948de7ad28831ad57042c1baad45cd2f15730))

# [1.7.0](https://github.com/famibee/skynovel_esm/compare/v1.6.10...v1.7.0) (2025-11-01)


### Features

* release.yml 手直し3、bun update 確認 ([38c9247](https://github.com/famibee/skynovel_esm/commit/38c9247ae27e4ed976afdefe09b0cf54c30ce9c1))

- feat: release.yml 手直し3、bun update 確認

：（試行錯誤中の過程に付き省略）


### Features

* release.yml 手直し2 ([29a2435](https://github.com/famibee/skynovel_esm/commit/29a2435c74e810a6f1edf768a74a24107d0826ac))

- feat: release.yml 手直し


## [1.5.20](https://github.com/famibee/skynovel_esm/compare/v1.5.19...v1.5.20) (2025-10-31)


：（試行錯誤中の過程に付き省略）


* npmjs でも bun publish できる？ ([d5b241d](https://github.com/famibee/skynovel_esm/commit/d5b241db779a13c38e285a80d66b7718b078dce1))

## [1.5.1](https://github.com/famibee/skynovel_esm/compare/v1.5.0...v1.5.1) (2025-10-31)


### Bug Fixes

* npmjs にも公開 ([3b6984b](https://github.com/famibee/skynovel_esm/commit/3b6984b47febf34abedd4d894c134bc4ab1af9b1))

- fix: npmjs にも公開


# [1.5.0](https://github.com/famibee/skynovel_esm/compare/v1.4.0...v1.5.0) (2025-10-31)


### Features

* release.yml 手直し ([119cfb2](https://github.com/famibee/skynovel_esm/commit/119cfb2784758f8f83ffb2a620f8411b1b7dff95))

- feat: release.yml 手直し
	- actions のバージョンアップ
	- npm Trusted Publishing で npm パッケージ公開に移行
	- secrets.NPM_TOKEN への依存削除
	- npmjs へのリリースが止まっていたのを回復（cjs版のみ）
	- GitHub ActionsのSHA Pinを行った
		- また、GitHubリポジトリの"Require actions to be pinned to a full-length commit SHA”を有効に
	- actions/setup-nodeで cache
	- node_modulesで cache
- fix: その他細かい手直し


# [1.4.0](https://github.com/famibee/skynovel_esm/compare/v1.3.4...v1.4.0) (2025-10-28)


### Features

* ESLint 導入、一部指摘無効化しつつも全ソースクリンナップ完了 ([bb27d26](https://github.com/famibee/skynovel_esm/commit/bb27d26173f07df73d1a4abe446ca05a3f21e73d))

- feat: ESLint 導入、一部指摘無効化しつつも全ソースクリンナップ完了
	- @eslint/js: configs.recommended
	- typescript-eslint: configs.strictTypeChecked
	- typescript-eslint: configs.stylisticTypeChecked
	- jest.configs['flat/recommended']
	- plgImport.flatConfigs.recommended
	- plgImport.flatConfigs.typescript
- fix: セーブデータ関連の処理を手直し。型宣言厳密化、修正
- fix: 使い回す定数オブジェクトはファクトリメソッドで
	- なんらかの理由で定数が変更されたりディープコピーに弱かったりするため
- fix: async / await 関連の手直し
- feat: 再生開始時に sys:const.sn.sound.【buf】.volume（サウンドバッファの目標音量）がなければデフォルト値 1 で追加するように
- fix: src/appMain.ts の csj/ESM 共通点を src/appMain_cmn.ts に抽出
- fix: 履歴関係の手直し、src/sn/Log.ts に抽出
- fix: その他細かい手直し
- test: ギャラリーで一通り動作確認


## [1.3.4](https://github.com/famibee/skynovel_esm/compare/v1.3.3...v1.3.4) (2025-09-20)


### Bug Fixes

* [wait_tsy] の chk_exist_tw 属性を廃止 ([e511cf1](https://github.com/famibee/skynovel_esm/commit/e511cf122e924e806befc6255d1e9b1fac4aaf83))

- fix: [wait_tsy] の chk_exist_tw 属性を廃止
	- [tsy]〜文字表示＆待ち＋[wait_tsy chk_exist_tw=true] という状況で、[tsy]のアニメが先に終り文字表示がゆっくり終了した場合、必ずエラーになってしまうため。


## [1.3.3](https://github.com/famibee/skynovel_esm/compare/v1.3.2...v1.3.3) (2025-09-13)


### Bug Fixes

* クラス import に影響が出ていた定数の記述を EventMng -> CmnLib に変更 ([168ddca](https://github.com/famibee/skynovel_esm/commit/168ddca11c364ee22f99d6c59d600303de5ea713))

- fix: クラス import に影響が出ていた定数の記述を EventMng -> CmnLib に変更
- fix: プラグイン初期化時に await が抜けていたのを修正


## [1.3.2](https://github.com/famibee/skynovel_esm/compare/v1.3.1...v1.3.2) (2025-08-31)


### Bug Fixes

* **src/sn/EventMng.ts:** 下矢印キーでの読み進めで一度しか効かず、読み進められない件 ([b9f0312](https://github.com/famibee/skynovel_esm/commit/b9f0312be97009402e5bbc2eb0ba2cf25e80283f))

- fix(src/sn/EventMng.ts): 下矢印キーでの読み進めで一度しか効かず、読み進められない件
	- イベントダブリ弾き機構のミス。
- fix(src/sn/EventMng.ts): 矢印キー押下時にページが移動するので preventDefault() を行うように
-fix: SKYNovel cjs v1.62.1 相当更新


## [1.3.1](https://github.com/famibee/skynovel_esm/compare/v1.3.0...v1.3.1) (2025-08-28)


### Bug Fixes

* ビルド ([6333c9d](https://github.com/famibee/skynovel_esm/commit/6333c9dc141ffd6c129102e54e7e0f60f2b4d78d))
* ビルド2 ([0b85893](https://github.com/famibee/skynovel_esm/commit/0b85893e410bf1bfa083da53f0df33b4a5621748))

# [1.3.0](https://github.com/famibee/skynovel_esm/compare/v1.2.4...v1.3.0) (2025-08-27)


### Features

* SKYNovel cjs v1.62.0 相当更新 ([ab85d58](https://github.com/famibee/skynovel_esm/commit/ab85d58335c26aa859af8b39bad46f2768b3b166))

-feat: SKYNovel cjs v1.62.0 相当更新


## [1.2.4](https://github.com/famibee/skynovel_esm/compare/v1.2.3...v1.2.4) (2025-07-20)


### Bug Fixes

* **src/sn/TxtLayer.ts:** 文字レイヤ背景の単色塗りに b_alpha が効かなかった件 ([7f12b82](https://github.com/famibee/skynovel_esm/commit/7f12b82931650d69e8082060f6126ce344201b3f))
* **src/sn/TxtLayer.ts:** 文字レイヤ背景の単色塗りに b_alpha が効かなかった件2 ([7590028](https://github.com/famibee/skynovel_esm/commit/75900288dd8f2d4fb5c9f15e605b30aaa25f3b3f))

-fix(src/sn/TxtLayer.ts): 文字レイヤ背景の単色塗りに b_alpha が効かなかった件


## [1.2.3](https://github.com/famibee/skynovel_esm/compare/v1.2.2...v1.2.3) (2025-07-14)


### Bug Fixes

* SKYNovel cjs v1.61.22 相当更新 ([30a3d3d](https://github.com/famibee/skynovel_esm/commit/30a3d3d7368c41f238e6b71c1abc3a50cf16e1dd))

-fix: SKYNovel cjs v1.61.22 相当更新
-fix(src/appMain.ts): win版でウインドウ右部分に空白ができてしまう件
-fix(src/appMain.ts): 終了→再度アプリ起動でウインドウ位置とサイズが復帰しない件
-fix(src/sn/CmnLib.ts, src/appMain.ts): mainプロセスで platform によるOS=windows判定が失敗するようになっていた件
-fix(src/appMain.ts): ウインドウイベント関係の初期化シーケンス処理を整理・修正
-fix(src/appMain.ts): Electron API 不具合の対処療法（後者はどうしようもない）
	- ウインドウ右辺をクリックするだけで nh が縦に短くなる件
	- ウインドウ下辺を変更しても、ContentSizeやSizeのhが変化しない件


## [1.2.2](https://github.com/famibee/skynovel_esm/compare/v1.2.1...v1.2.2) (2025-07-12)


### Bug Fixes

* [update_check] 前回修正でデータが main -> render 間で受け渡せてなかった件 ([c7372c7](https://github.com/famibee/skynovel_esm/commit/c7372c748226ff7b683d6b48a7453ced61d15dcf))

- fix: [update_check] 前回修正でデータが main -> render 間で受け渡せてなかった件


## [1.2.1](https://github.com/famibee/skynovel_esm/compare/v1.2.0...v1.2.1) (2025-07-12)


### Bug Fixes

* [update_check] で CSP(Content Security Policy) エラーになるため、この処理での fetch だけ Main process で行うように ([d79c5ef](https://github.com/famibee/skynovel_esm/commit/d79c5efae3b7cd29fb02aa06961b976bdfe1489f))
* [update_check] で CSP(その二) ([11dca8c](https://github.com/famibee/skynovel_esm/commit/11dca8c677878989021433b166f0730ceb371447))

- fix: [update_check] で CSP(Content Security Policy) エラーになるため、この処理での fetch だけ Main process で行うように
	- (非ESM ver 1.61.21 相当)


# [1.2.0](https://github.com/famibee/skynovel_esm/compare/v1.1.0...v1.2.0) (2025-07-02)


### Features

* ひとまずリリース ([881bd62](https://github.com/famibee/skynovel_esm/commit/881bd629e551867a72bbd7f6b6b0d866c85eb8f0))
* リファクタリング：forEach 削除（for や for of に変更） ([d906a5d](https://github.com/famibee/skynovel_esm/commit/d906a5d8eda7f5e3b245453342486db7b337c78b))
* 一文中の[l]後〜次の[l]でクリック待ちが表示されず、ワンクリックして表示される場合がある件 ([38f85cf](https://github.com/famibee/skynovel_esm/commit/38f85cf73c7d7cbf27415e4cc2c5c5c9828dddd5))
* 画像表示でキャッシュの掛かり方によって表示されなくなる件 ([07761b6](https://github.com/famibee/skynovel_esm/commit/07761b66bbfc9a9d7e536c88e70b1142d01060b9))


## v1.61.21
- fix: 画像表示でキャッシュの掛かり方によって表示されなくなる件
	- 立ち絵の差分が一部表示されない事がある件
	- 1.61.7 (2024-12-15) 付近でデグレード
## v1.61.20
- fix: 一文中の[l]後〜次の[l]でクリック待ちが表示されず、ワンクリックして表示される場合がある件
- fix: [ch_in_style][ch_out_style] に name属性に使えない文字を追加
	- 正規表現は /[{\s\.,*\{]/
- perf: 正規表現見直し
- perf: 文字表示時処理の見直し
- fix: ライブラリ更新
	- Electron 37.0.0 (Stable)
	- vite v7.0.0
## v1.61.19 動作確認（2025-06-20）
	- BGMが冒頭で鳴ってる
	- 本文へ行く
	- appMain に TODO が残ってる？
	- DevTools 対策
## v1.61.19 相当に更新（2025-05-11）
## v1.61.8 (2024-12-17)
- 全クラス含有し、web版でタイトル画面表示まで
	- BGMが冒頭で鳴らない？
	- （いつの間にか直った）ボタンクリックで妙な間？
	- 本文へ行かず停止、画面黒のまま。リロードしても同様
		- リロード -> ESC押しっぱなしでタイトルへ戻るので、暴走ではない
	- ぜんぶ @tweenjs/tween.js@25.0.0 のせいだった。 @23.1.3 に戻せば動いた。
	- 後々 useTween を使うようになるかもなのでこのままで。
- electron-store は v8.2.0 止まりで。v9.0.0・v10.0.0 で「window.」が含まれており、アプリ版でエラーになる。
	- v1.53.13 の頃にも
## v1.61.6 (2024-11-23)
- Initial commit
- 非 EMS SKYNovel 1.61.6 (2024-11-16) 版相当
