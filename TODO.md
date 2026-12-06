#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

- **eslint が動かない** … `typescript-eslint` が TypeScript 7.0 に未対応（`bunx eslint` が落ちる）。
  対応版が出るか、TS 6 の API で動かす設定を入れるまで、lint は未実行。
- **デバッガ停止の見分け**（リリース後でよい） … 切断時の再開は `BreakState` が Wait/Break/Step のときだけ。
  ステップ実行（Step）で `[s]` に着いて止まっている最中に切断すると、シナリオ自身の停止と区別できず再開する。
  デバッガが止めたかを示す専用の印を持てば解消する。
- **デバッガ周りの未確認**（リリース後でよい） … Web 版のブラウザ違い（Firefox・WebKit）での実拡張との接続、
  アプリ版で「停止」ボタン・ウィンドウを閉じた場合の切断。模擬サーバーでの検証は全て通っている。
- **e2e の全件を Firefox・WebKit・Windows で通した記録が無い** … 今回は Chromium 全 138 件のみ。
  `SN_E2E_BROWSERS=firefox,webkit` で流して差を確認する。

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。
