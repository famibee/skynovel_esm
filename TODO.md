#TODO 優先順位順

> このファイルは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> **完了項目は `CHANGELOG.md` へは移さず、ここから消すだけ**。経緯はコミットメッセージが代替する
> （release-please が `CHANGELOG.md` を自動生成しているため、bluesnovel 方式の手動転記は行わない）。
> 冒頭から少しずつ進める。

- **サンプル（`tmp_esm_uc`）の CSP がデバッガの接続を遮断する** … `src/renderer/index.html` の CSP が
  `default-src 'self'` だけで `connect-src` が無く、アプリ版は `SKYNOVEL_DBG` を付けても `ws://localhost` へ
  接続できない（接続できない場合のエンジンの挙動は直した）。デバッグする時の CSP をどうするか
  （拡張機能が足す／テンプレートに入れる）は未決。本リポジトリの外の話なので、決まったら該当側で。
- **eslint が動かない** … `typescript-eslint` が TypeScript 7.0 に未対応（`bunx eslint` が落ちる）。
  対応版が出るか、TS 6 の API で動かす設定を入れるまで、lint は未実行。
- **`[import]` の画面経由** … main プロセスのハンドラ（Store・unzip）は、実 Electron・Windows の実ファイルで確認済み
  （復元・壊れた .spd の拒否）。未確認は、OS のファイル選択ダイアログから `setStore`・`val` 更新・
  `sn:imported` 発火までの、アプリ本体（`tmp_esm_uc` を `file:` 参照で起動）経由。ダイアログの操作が要る。
- **`update_check` の sha512 照合の実機確認** … 実装済み（`chkSha512.ts`・`SysApp.ts` の `#dl_app`）。単体テストと、
  Electron の `file://` で `crypto.subtle` が使えることは確認した。未確認は、`latest.yml`・`_index.json` と実ファイルを
  置いた URL からの、実際のダウンロードと不一致時の通知（メッセージボックスの操作が要る）。

## 保留中（着手条件待ち・作業なし）

- **`.sn_hint` ツールチップの CSS anchor positioning 化** … modern-web-guidance を引いた結果、
  flip 後の矢印切り替えに必要な Anchor position container queries が Chrome 143+ のみ・
  Firefox / Safari 未対応で、JS フォールバック（現 `HintPos.ts`）必須ゆえコード増。
  anchor positioning が Baseline widely available になったら再評価。詳細は
  [.claude/docs/refactor-candidates.md](.claude/docs/refactor-candidates.md) 末尾。
