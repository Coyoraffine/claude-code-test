# pdf-to-markdown(仕様の下書き)

状態: 下書き。公開は `release.json` の `status` を `approved` にする PR を所有者がマージしたときだけ。
根拠: `company/research/apify-portfolio.md` の 4.1 ②。この商品は AI を使って制作する。

## 目的

利用者が指定した PDF から、文章を Markdown とプレーンテキストで取り出す。AI に読ませる前処理(分割)までを1回で済ませる。

## 入力

| 項目 | 型 | 内容 |
|---|---|---|
| `urls` | 文字列の配列 | PDF の URL |
| `keyValueStoreKeys` | 文字列の配列(任意) | 実行のキーバリューストアに置いた PDF のキー |
| `output` | `markdown` / `text` / `both`(既定 `markdown`) | 出力形式 |
| `perPage` | 真偽(既定 false) | ページごとの文章も返す |
| `chunk` | `{ size, overlap }`(任意) | 指定すると、ページ番号つきの分割を返す |
| `maxPagesPerDocument` | 整数(既定 200) | これを超える文書は 200 ページごとに1文書として課金する |

既定の入力(Apify の自動テスト用)は、このリポジトリで作成した数ページの見本 PDF。第三者の文書を既定値にしない。

## 出力(1文書1行)

`source`, `title`, `pageCount`, `markdown`, `text`, `pages[]`, `chunks[]`, `pagesWithoutText[]`(文字の層がないページ番号), `warnings[]`, `error`。

## 守ること

- Web の巡回はしない。指定された URL を1回取得するだけ。
- 文書の内容をログに出さない。実行の外に保存しない。
- 空の結果を成功として返さない。文字が取れなかった理由(スキャン画像、暗号化、破損)を返す。
- PDF を読む部品は、採用前にライセンスを確認して `THIRD_PARTY.md` に記録する。
- 課金は結果を保存した後に行う。利用者の上限額に達したら終了する。

## 完了条件(実装課題 T-0003)

課題ファイルの `acceptance` を正とする。
