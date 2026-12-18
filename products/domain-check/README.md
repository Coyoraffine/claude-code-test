# domain-check(仕様の下書き)

状態: 下書き。公開は `release.json` の `status` を `approved` にする PR を所有者がマージしたときだけ。
根拠: `company/research/apify-portfolio.md` の 4.1 ①。この商品は AI を使って制作する。

## 目的

ドメイン名の一覧について、登録済みか空きか、有効期限はいつかを、公式の照会の仕組み(RDAP)でまとめて確認する。

## 入力

| 項目 | 型 | 内容 |
|---|---|---|
| `domains` | 文字列の配列 | 確認するドメイン名(例: `example.com`) |
| `names` + `tlds` | 文字列の配列 ×2 | 名前と末尾の組み合わせを展開する(`domains` の代わり、または併用) |
| `expiringWithinDays` | 整数(任意) | 指定すると、期限までの日数がこの値以下の登録済みドメインだけを返す |
| `maxConcurrencyPerRegistry` | 整数(既定 2) | 照会先ごとの同時接続数 |

既定の入力(Apify の自動テスト用)は、IANA が例示用に予約しているドメインを2〜3件。

## 出力(1ドメイン1行)

`domain`, `status`(`registered` / `available` / `unsupported` / `unknown`), `registrar`, `createdAt`, `updatedAt`, `expiresAt`, `daysToExpiry`, `statusCodes`, `nameservers`, `rdapServer`, `checkedAt`, `error`。

## 守ること

- 登録者・管理者・技術担当の氏名、住所、メール、電話は読み取っても出力しない。
- 照会先の一覧は IANA の公開ファイル(`https://data.iana.org/rdap/dns.json`)から取得し、実行中は使い回す。
- 429(制限)を受けたら待って再試行する。再試行は3回まで。それでも取れなければ `unknown` と理由を返す。
- 404 は「空き」と判定するが、照会先が RDAP の仕様どおりに応答している場合に限る。判断できなければ `unknown`。
- 課金は結果を保存した後に1件ずつ行う。利用者の上限額に達したら終了する。

## 完了条件(実装課題 T-0002)

課題ファイルの `acceptance` を正とする。
