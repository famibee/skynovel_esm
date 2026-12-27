#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

## 保留中（着手条件待ち・作業なし）

- **`dbg.e2e.ts`「hi に auth が返らなくても…」が並列実行で 1 回落ちた** … 原因未確認。次に落ちたら出力を残す。
- **e2e「フレーム内の色選択を押しても、読み進まない」が全件実行で1回落ちた**（Chromium） …
  並列 4 で 60 回繰り返しても全部通り、再現できない（失敗時の内容は記録が無い）。並列を 6 に上げると
  ほかの frame テストが時間切れになるので、負荷の可能性がある。次に落ちたら出力を残す。
- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。

## 凍結

- **停止中に呼んだサブルーチンから、同じファイル内の `[jump]` で抜けると、読み戻りのページが残らない**
  … サブルーチン内の移動と区別できないため。`[record_place]` はできる。`[pop_stack]` すれば残る（分家も同じ）。
