# SKYNovel (skynovel_esm) — 開発メモ

ノベルゲームエンジン本体 `@famibee/skynovel_esm` のリポジトリ。姉妹プロジェクト
`../bluesnovel` はこれを React + zustand で書き直したフレームワーク（コード中の
`bluesnovel <file>:<line> の移植` コメントは双方向の知見融通の跡）。

## Architecture（概要）

`hTag`（タグ名→処理関数の辞書）を中心に、`ScriptIterator` がトークンを読み進めて
タグを実行し、各 Mng クラス（`LayerMng`/`EventMng`/`SoundMng`/`Variable`/`SysBase` 等）が
自分の担当タグをコンストラクタで登録する構成。主要ファイルの役割・設計判断・起動〜
シナリオ実行のデータフローは **[.claude/docs/ARCHITECTURE.md](.claude/docs/ARCHITECTURE.md)**。

**このリポジトリは本家。新機能は追加しない。** 分家（`bluesnovel`）は本家の一部を写す先で、
機能追加は分家側だけで完結させる。分家の新タグ・新属性を本家へ逆輸入しない。

## コマンド

```bash
bun test                                # 単体テスト
bun run chk:types                       # 型チェック（bun check。bun test では走らない。約0.2秒）
bun run lint                            # bun 組み込みリンター（約1秒）。従来の ESLint は lint:eslint（約20秒）
bun run test:e2e                        # Playwright
bun run build                           # dist/・dist_app/ を出力
```

## 規約

- コメントは**日本語**。周囲のコメント密度に合わせる。コミットメッセージの書式はグローバルの規約どおり。
- **TODO は `.ts` で `//TODO: ` の形で**（`//` の前に空白なし、コロンの後に1個）。
  VSCode 拡張 *Todo+* がこの prefix しか拾わない。
- **`TODO.md`** がルートの作業計画（*Todo+* のチェックボックス形式、ほぼ優先度順）。
  - セッション開始時に読む。冒頭から少しずつ進める。続きの作業、などがあればy/n確認してから着手。
  - `CHANGELOG.md` は release-please が自動生成するので、手で書かない。


## サンプルプロジェクト tmp_esm_uc

- **`src/sn/*.ts` を直したら必ず `bun run build`（= `bun src/build.ts`）**。
  利用側が読むのは `dist/`（Web版）と `dist_app/`（アプリ版）であって `src/` ではない。
  ビルドを忘れると「直したのに直らない」になる。`bun run watch` で監視も可。
- ローカルの `../tmp_esm_uc` での起動・反映確認は skill: `tmp-esm-uc`。

## 共有ソース（本家・分家・拡張機能）

本家 `skynovel_esm`・分家 `bluesnovel`・拡張機能 `sn_extension` は、同じ由来の ts を持つ。

| 本家 | 分家 | 拡張機能 |
|---|---|---|
| `src/sn/Grammar.ts` | `src/sn/Grammar.ts` | `server/src/Grammar.ts` |
| `src/sn/AnalyzeTagArg.ts` | `src/sn/AnalyzeTagArg.ts` | `src/AnalyzeTagArg.ts` |
| `src/sn/ConfigBase.ts` | `src/sn/ConfigBase.ts` | `src/ConfigBase.ts` |
| `src/sn/PropParser.ts`（文字列の正規表現） | `src/ts/ExprEval.ts` | 無し |

- 共通部分の不具合を直すときは、他の2つに同じ不具合が無いか確かめる。直す場合は同じ内容にそろえる。
- 他のプロジェクトを別のセッションが作業中なら、直接書き換えず `SendMessage` で協調する。
- 意図した違い: 拡張機能の `Grammar.resolveScript()` は例外を投げず、呼び出し側で診断を出す（解析全体を止めないため）。`ConfigBase.searchPath()` のエラー文は英語キーで、`setTr()` で差し替えて訳す（拡張機能だけ）。

## mac↔Windows の2環境（Syncthing）

共通の決まりは skill: `win-mac-env`。このリポジトリの分だけ：既定ブランチは `main`。

## 公開しない情報

このリポジトリは Public。非公開の指示・機器固有の情報・経緯は、git 管理外の
`src/docs/CLAUDE.private.md`（下で読み込む）と `src/docs/TODO.private.md`。

@src/docs/CLAUDE.private.md
