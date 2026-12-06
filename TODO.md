#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

- **デバッガのアプリ版（Electron）での確認** … 冒頭停止と続行の修正は、Web 版は VSCode 実接続（Windows、
  stopOnEntry=true、アタッチ・切断 3 回、ステップ・続行で例外なし）と模擬サーバー（`dbg.e2e.ts`）で確認済み。
  Electron のアプリ版（`SKYNOVEL_DBG`）は未確認。
- **eslint が動かない** … `typescript-eslint` が TypeScript 7.0 に未対応（`bunx eslint` が落ちる）。
  対応版が出るか、TS 6 の API で動かす設定を入れるまで、lint は未実行。
- **Web 版 `[snapshot]` の「フォント無しで再試行」の経路** … 大きなフォントでの再試行は未確認。
  Firefox・WebKit の [snapshot] の e2e は通過（`SN_E2E_BROWSERS=firefox,webkit` で実行。目視はしていない）。
- **`[import]` の限界** … 実アプリ（Electron）の `[import]` 画面経由と、`update_check` の sha512 は未確認。
  （暗号化プロジェクトの取り込みは Windows で確認済み）

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。
