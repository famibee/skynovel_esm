#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

## そのほか

- **e2e「フレーム内の色選択を押しても、読み進まない」が全件実行で1回落ちた**（Chromium） …
  並列 4 で 60 回繰り返しても全部通り、再現できない（失敗時の内容は記録が無い）。並列を 6 に上げると
  ほかの frame テストが時間切れになるので、負荷の可能性がある。次に落ちたら出力を残す。
- **e2e「[fadese]で目標音量まで下がり[wf]が待つ」が Windows の Firefox の全件実行で1回落ちた** …
  音量が 0.2 になるはずが 1 のまま。単独で 3 回走らせると全部通る。並列時の負荷の可能性がある（未確認）。

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。

## 凍結

- **マクロ呼び出しで `design_unit` を引き継がない疑い**（デザインモードそのものと同じく凍結。再検討しない）
  … `src/sn/ScriptIterator.ts` の `hArgM.design_unit = hArg.design_unit;`（1429行付近）がコメントアウトされている。
  6976bdb「howler@2.2.4 へ」で入った。影響は未確認。
