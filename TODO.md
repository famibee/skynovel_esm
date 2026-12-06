#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

- **eslint が動かない** … `typescript-eslint` が TypeScript 7.0 に未対応（`bunx eslint` が落ちる）。
  対応版が出るか、TS 6 の API で動かす設定を入れるまで、lint は未実行。
- **デバッガ停止の見分け**（リリース後でよい。実害は限定的） … 切断時の再開は `BreakState` が Wait/Break/Step のときだけ。
  ステップ実行で `[l]` を実行した後は Stepping なので再開されない（e2e で確認済み）。
  誤って再開しうるのは、データブレーク（Wait）からステップインして Step のまま `[s]` に着いた場合など、ごく限られた経路だけ。
  これは e2e で再現できなかった。直すなら、デバッガが止めたかを示す専用の印（`#setLoop` 経由で切り替え）を持つ。
- **デバッガ周りの未確認**（リリース後でよい） … 実拡張でのブラウザ違い（Firefox・WebKit）の接続と、
  アプリ版で「停止」ボタン・ウィンドウを閉じた場合の切断。模擬サーバーでの検証は、Chromium・Firefox・WebKit とも通っている。
- **e2e を Windows で全件通した記録が無い** … mac では Chromium 138 件・Firefox/WebKit 411 件が通った（3 件は対象外でスキップ）。

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。
