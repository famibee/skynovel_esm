#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

- **`update_check` URL上書き機構の生成コマンド（`sn_extension`側）** … 配布済みアプリ側の
  読込・優先処理は `SysApp.ts` の `update_check`（`#resolveUpdUrl()`）に実装済み
  （`userData` 直下の `upd_url.json` を確認し、あれば `dec('json', tx)` で復号して優先使用、
  無ければ従来通りスクリプト内蔵の既定URLにフォールバック）。
  残作業：上書きファイルの生成をこのリポジトリとは別の `sn_extension` にCLI/コマンドとして
  追加すること（プロジェクトごとの `pass.json` の鍵で `Encryptor.enc()` した結果を
  `upd_url.json` として出力）。配布は作者のブログ等、既存の告知手段を想定（署名検証等の
  改竄対策は不要と判断——任意ファイル設置が可能な状況は既により重大な侵害のため）。

- **デバッグ接続中のステップオーバー・続行で、定義が二度実行される** … 冒頭の停止から進めると
  「layer【base】はすでにあります」「[sys_title_start]はタグかすでに定義済みのマクロです」の
  例外になる（模擬デバッグサーバーでの Windows の確認、`sub.sn:28`）。VSCode の画面からの確認はまだ。
  原因の見立て（コード読みのみ、未検証）：デバッグ時は `analyzeInit` を差し替えて `hi` を送るだけにするが、
  `jumpWork` のロード完了コールバックが先に `Reading.endProc()` で Main のループを再開するため、
  `auth`（`stopOnEntry` の指定）が届く前にシナリオの先頭が走り始める可能性がある。
  `auth` 到着時の `nextToken()` での読み飛ばしが、実行中の位置から始まって一部を二重に実行する形になる。
  確かめること：`auth` 到着時点の `#idxToken` と、既に実行済みのタグ数を `debug.token` で比べる。
  再現は `tmp_esm_uc` の一時コピー（`file:` 参照）＋模擬デバッグサーバー。
- **デバッガの無限再帰修正（`analyzeInit` の差し替え）の mac 側の確認** … Windows で
  `RangeError` が出ないことは確認済み。mac では未確認（上の再現と一緒に）。
- **Web 版 `[snapshot]` のフォント埋め込みの他ブラウザ確認** … Chromium の e2e のみ通過。
  WebKit・Firefox（`bunx playwright install webkit firefox`）と、大きなフォントでの
  「フォント無しで再試行」の経路は未確認。
- **`[s]` は、ローカルに予約した click・enter・arrowdown を消す** … `ReadingState.waitRsvEvent()` の
  仕様（`[event key=enter]` の直後の `[s]` で効かない。`global=true` なら効く）。意図した仕様か未確認。
  タグリファレンスの `[event]`・`[s]` に書くかも含めて判断待ち。
- **`[import]` の限界（Windows の報告）** … 2 回の rename の間で強制終了すると、セーブが
  `storage.import_bak` に残る。暗号化プロジェクト（`data_.json`）での取り込み、`update_check` の sha512 は未確認。
- **`update_check` URL上書き** … 上の項目（`sn_extension` 側の生成コマンド）。`sn_extension` の
  `Debugger.ts` に Windows のブレークポイントのパス（`/`）の修正が未コミットで残っている（別リポジトリ）。

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。
