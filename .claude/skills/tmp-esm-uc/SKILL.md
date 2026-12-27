---
name: tmp-esm-uc
description: サンプルプロジェクト tmp_esm_uc（「桜の樹の下には」）で、エンジンの手元の修正を確かめる手順。tmp_esm_uc を起動・参照するとき、src/sn を直して利用側への反映を確認するとき、シナリオの読み込みが途中で止まって見えるときに使う。
---

# サンプルプロジェクト tmp_esm_uc

- READMEに載っている `tmp_esm_uc`（「桜の樹の下には」）は GitHub 上だけでなく、
  **`../tmp_esm_uc`（このリポジトリの1つ上の階層）にローカルでも存在する**。
  GitHub API を叩く前に、まずローカルを見ること。
- **本体の参照方法（公開版か、このリポジトリの `file:` 参照か）は時期によって切り替わる**。
  思い込まず、確認の前に `../tmp_esm_uc/package.json` の `@famibee/skynovel_esm` の指定と、
  `node_modules` 側の中身が手元の `dist/` と一致するか（`cmp` 等）を見る。
  手元の修正を試したいのに公開版を参照している場合は、`tmp_esm_uc` を直接書き換えず、
  一時ディレクトリへコピーしてそちらの指定を `file:` に変えて `bun install` する。
- シナリオ本体は `../tmp_esm_uc/doc/prj/` 配下（`script/*.sn`, `theme/*.sn`,
  `frames/*.sn` など）。
- 起動: `../tmp_esm_uc` で `npm run web`（Web版、vite dev server）/ `npm run app`（アプリ版）。
- 反映確認（エンジン側で `bun run build` した後）は、利用側
  `node_modules/@famibee/skynovel_esm/` の minify 済みコードを grep する
  （例: `grep -o "capture[^,;)]*" dist/EventMng.js`）。
  minify で記号やスペースが変わるので、grep パターンは緩めにすること。
  反映されていなければ、利用側の再インストールや Vite のキャッシュ（`node_modules/.vite`）を疑う。
- 初回アクセス時、Vite の依存最適化（optimize deps）の再読み込みが挟まると
  シナリオの `.sn` 逐次ロードが一部止まって見えることがある（`ext_fg.sn` 等が
  リクエストされないまま stall する）。1〜2回 reload すると解消するので、
  発生してもエンジン側のバグと即断しない。
