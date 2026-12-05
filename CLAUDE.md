# SKYNovel (skynovel_esm) — 開発メモ

ノベルゲームエンジン本体 `@famibee/skynovel_esm` のリポジトリ。姉妹プロジェクト
`../bluesnovel` はこれを React + zustand で書き直したフレームワーク（コード中の
`bluesnovel <file>:<line> の移植` コメントは双方向の知見融通の跡）。

## Architecture（概要）

`hTag`（タグ名→処理関数の辞書）を中心に、`ScriptIterator` がトークンを読み進めて
タグを実行し、各 Mng クラス（`LayerMng`/`EventMng`/`SoundMng`/`Variable`/`SysBase` 等）が
自分の担当タグをコンストラクタで登録する構成。主要ファイルの役割・設計判断・起動〜
シナリオ実行のデータフローは **[.claude/docs/ARCHITECTURE.md](.claude/docs/ARCHITECTURE.md)**。

## 規約

- コメントとコミットメッセージは**日本語**。周囲のコメント密度に合わせる（このコードベースは特に本家との相違について厚く書く）。
- git add / git commit はユーザーが行う。作業完了時は最後にコミットメッセージ案を提示。
  - 実際のcommitは実行しない。ユーザーがそのまま使うか手直しするか判断。
- **TODO は `.ts` で `//TODO: ` の形で**（`//` の前に空白なし、コロンの後に1個）。
  VSCode 拡張 *Todo+* がこの prefix しか拾わない。
- **`TODO.md`** がルートの作業計画（*Todo+* のチェックボックス形式、ほぼ優先度順）。
  - セッション開始時に読む。冒頭から少しずつ進める。続きの作業、などがあればy/n確認してから着手。
  - **完了項目は `TODO.md` から消すだけで、`CHANGELOG.md` へは移さない**。経緯はコミット
    メッセージが代替する（`CHANGELOG.md` は release-please が自動生成しているため、
    bluesnovel の「完了項目を日付見出し＋経緯付きで手動転記する」運用とは合わせない）。


## サンプルプロジェクト tmp_esm_uc

- READMEに載っている `tmp_esm_uc`（「桜の樹の下には」）は GitHub 上だけでなく、
  **`../tmp_esm_uc`（このリポジトリの1つ上の階層）にローカルでも存在する**。
  GitHub API を叩く前に、まずローカルを見ること。
- **本体の参照方法（公開版か、このリポジトリの `file:` 参照か）は時期によって切り替わる**。
  思い込まず、確認の前に `../tmp_esm_uc/package.json` の `@famibee/skynovel_esm` の指定と、
  `node_modules` 側の中身が手元の `dist/` と一致するか（`cmp` 等）を見る。
  手元の修正を試したいのに公開版を参照している場合は、`tmp_esm_uc` を直接書き換えず、
  一時ディレクトリへコピーしてそちらの指定を `file:` に変えて `bun install` する。
- シナリオ本体は `../tmp_esm_uc/doc/prj/` 配下（`script/*.sn`, `theme/*.sn`,
  `frames/*.sn` など）。`src/prj_base/` は空（配布/雛形用で中身が無いことがある）。
- 起動: `../tmp_esm_uc` で `npm run web`（Web版、vite dev server）/ `npm run app`（アプリ版）。
- **`src/sn/*.ts` を直したら必ず `bun run build`（= `bun src/build.ts`）**。
  利用側が読むのは `dist/`（Web版）と `dist_app/`（アプリ版）であって `src/` ではない。
  ビルドを忘れると「直したのに直らない」になる。`bun run watch` で監視も可。
  反映確認は利用側 `node_modules/@famibee/skynovel_esm/` の minify 済みコードを grep する
  （例: `grep -o "capture[^,;)]*" dist/EventMng.js`）。
  minify で記号やスペースが変わるので、grep パターンは緩めにすること。
  反映されていなければ、利用側の再インストールや Vite のキャッシュ（`node_modules/.vite`）を疑う。
- 初回アクセス時、Vite の依存最適化（optimize deps）の再読み込みが挟まると
  シナリオの `.sn` 逐次ロードが一部止まって見えることがある（`ext_fg.sn` 等が
  リクエストされないまま stall する）。1〜2回 reload すると解消するので、
  発生してもエンジン側のバグと即断しない。

## mac↔Windows の2環境（Syncthing）

開発機の mac と Windows 実機で、別々の Claude セッションが使う。作業ツリーは
Syncthing で同期し、`.git` は各側で別に持つ。**共通の決まりと手順はグローバルの
CLAUDE.md と skill（`win-ping`・`win-task-dispatch` など）。** 既定ブランチは `main`。

## 公開しない情報

このリポジトリは Public。非公開の指示・機器固有の情報は、git 管理外の
`CLAUDE.private.md`（下で読み込む）、経緯の記録は `TODO.private.md`。

@CLAUDE.private.md
