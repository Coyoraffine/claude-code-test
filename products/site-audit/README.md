# site-audit(仕様の下書き)

状態: 下書き。公開は `release.json` の `status` を `approved` にする PR を所有者がマージしたときだけ。
根拠: `company/research/apify-portfolio.md` の 4.1 ③。この商品は AI を使って制作する。

## 目的

自分のサイトのリンク切れ、転送の経路、ページ内の SEO 上の問題を、1回の実行でまとめて点検する。

## 入力

| 項目 | 型 | 内容 |
|---|---|---|
| `sitemapUrls` | 文字列の配列 | サイトマップの URL |
| `startUrls` | 文字列の配列(任意) | 点検する URL。サイトマップがないときに使う |
| `followInternalLinks` | 真偽(既定 false) | ページ内の同一サイトへのリンクをたどる |
| `checkExternalLinks` | 真偽(既定 false) | 外部リンクの応答コードを1回だけ確認する |
| `maxPages` | 整数(既定 200) | 点検するページ数の上限 |
| `maxConcurrency` | 整数(既定 4) | 同時接続数 |
| `compareWithPreviousRun` | 真偽(既定 false) | 前回の結果と比べ、新しく出た問題に印をつける |

既定の入力(Apify の自動テスト用)は、IANA が例示用に予約しているサイトの1ページ。

## 出力

1ページ1行: `url`, `status`, `redirectChain[]`, `responseMs`, `title`, `metaDescription`, `canonical`, `robotsMeta`, `hreflang[]`, `h1[]`, `openGraph`, `jsonLdTypes[]`, `brokenLinks[]`(リンク先と応答コード), `issues[]`(`code`, `severity`, `message`, `isNew`)。
最後に要約の1行: 問題の種類ごとの件数。

## 守ること

- robots.txt を読み、拒否されている URL は取得しない。`Crawl-delay` があれば従う。
- 自分が何者かわかる User-Agent を名乗る。
- 利用者が入力したサイト(同じホスト)の外はたどらない。外部リンクは確認する設定のときだけ、1回だけ取得する。
- ブラウザを起動しない。JavaScript で描画する内容は点検できないことを説明に書く。
- 課金は結果を保存した後に1ページずつ行う。利用者の上限額に達したら終了する。

## 完了条件(実装課題 T-0004)

課題ファイルの `acceptance` を正とする。
