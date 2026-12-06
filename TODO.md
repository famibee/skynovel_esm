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

- **デバッガの確認（VSCode の画面から）** … 冒頭停止と続行の修正は、模擬サーバー（`dbg.e2e.ts`）と
  `tmp_esm_uc` で確認済み。VSCode 拡張からの実接続は未確認。`hi` を送った時点でシナリオを保留するため、
  接続できても `hi` に `auth` が返らないと保留のままになる（切断・トークン不一致なら再開する）。
- **`frame.e2e.ts` の「フレーム内でページ遷移しても…組み込み変数は戻らない」の不安定さ** … Windows の
  全体実行（4 workers）で 1 回だけ、遷移後の `tmp:const.sn.frm.yesno.x` が 123 でなく `NaN` になった。
  単独・繰り返し（Windows 5/5、mac 10 並列 80/80）では再現しない。「戻らない」ことを見る否定形のテストで、
  固定 500ms の待ちを伸ばすと見逃しが増えるため、再現するまで触らない。再発したら遷移直後の値を記録する。
- **eslint が動かない** … `typescript-eslint` が TypeScript 7.0 に未対応（`bunx eslint` が落ちる）。
  対応版が出るか、TS 6 の API で動かす設定を入れるまで、lint は未実行。
- **Web 版 `[snapshot]` のフォント埋め込みの他ブラウザ確認** … Chromium の e2e のみ通過。
  WebKit・Firefox（`bunx playwright install webkit firefox`）と、大きなフォントでの
  「フォント無しで再試行」の経路は未確認。
- **`[import]` の限界（Windows の報告）** … 2 回の rename の間で強制終了すると、セーブが
  `storage.import_bak` に残る。実アプリ（Electron）の `[import]` 画面経由と、`update_check` の sha512 は未確認。
  （暗号化プロジェクトの取り込みは Windows で確認済み）
- **`update_check` URL上書き** … 上の項目（`sn_extension` 側の生成コマンド）。`sn_extension` の
  `Debugger.ts` に Windows のブレークポイントのパス（`/`）の修正が未コミットで残っている（別リポジトリ）。

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。
