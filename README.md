# AI社員の運用リポジトリ

Claude Code の定期実行(クラウドのスケジュールタスク)で動く、小さな事業体の本体です。AI社員が1回の実行で課題を1件進め、成果を Pull Request として提出します。社内の記録や下書きは検査を通れば自動でマージされ、公開・出品・方針変更は所有者(あなた)がマージしたときだけ有効になります。

**期待値について。** 立ち上げ時の調査では、「人間が何もしなくても収益化できる」ことを第三者が検証できる形で示した事例は見つかりませんでした。このリポジトリは「放置で稼ぐ装置」ではなく、「人間の作業を週に数分の承認まで減らし、暴走と規約違反を仕組みで防ぐ装置」として設計しています。詳細は [`reports/`](reports/) の調査レポートを参照してください。

## 仕組み

```
タイマー(1日数回)
  └─ AI社員のセッション(ops/heartbeat.md の手順)
       1. 実行してよいか確認(停止ファイル、1日の回数上限、承認待ちの上限)
       2. company/inbox/ の指示を課題にする
       3. 課題を1件だけ実装(builder)→ 別のコンテキストで合否判定(reviewer)
       4. 記録を書いて PR を出す(自分ではマージしない)
            └─ GitHub Actions: Company gate(main 側のスクリプトと方針で判定)
                 ├─ 社内記録・下書きだけ + 検査合格 → 自動マージ
                 └─ それ以外 → needs-human ラベル(あなたの承認待ち)
                      └─ GitHub Actions: Company refresh が KPI とダッシュボードを更新
```

## あなた(所有者)の仕事

| いつ | すること |
|---|---|
| 通知が来たら / 週に数回 | [`company/DASHBOARD.md`](company/DASHBOARD.md) を見る。`needs-human` の PR を読み、**承認ならマージ、却下ならクローズ** |
| 頼みたいことがあるとき | [`company/inbox/`](company/inbox/) に Markdown ファイルを置く(次回の実行が読む) |
| 週1回 | `company/reviews/` の週次レビューを読み、「決めてほしいこと」に inbox で答える |
| 止めたいとき | `company/HALT` という名前のファイルを main に作る(削除で再開)。完全に止めるなら claude.ai/code のスケジュールタスクを無効にする |

アカウント開設、本人確認、入金口座、支払い、公開の承認、確定申告は、あなたにしかできません。AI社員はこれらを `company/outbox/` と課題ボード(担当: human)で依頼します。

## 安全装置

- **承認区分は規則で決まる。** どの変更が自動マージ可能かは [`company/policy.json`](company/policy.json) の `auto_merge_paths` が決め、判定は main 側のスクリプトで行います。AI社員が PR の中で方針を緩めても、その PR には適用されません。
- **AI社員は自分の権限を広げられない。** 方針、事業の約束([`company/CHARTER.md`](company/CHARTER.md): 事業モデル・目標・撤退基準)、手順書、検査ツール、ワークフロー、テスト、憲法(`CLAUDE.md`)は保護パスで、変更には必ずあなたのマージが必要です。
- **記録は消せない。** 作業記録は追加だけが自動で通り、書き換えや削除にはあなたの確認が必要です。
- **公開ゲート。** 商品は `products/<slug>/release.json` の `status` が `approved` になるまで下書きです。`approved` にする PR と、公開中の商品への変更は自動マージされません。
- **数字は機械が書く。** 売上・アクセスなどの KPI とダッシュボードは GitHub Actions だけが書きます。取得元を接続するまで売上は 0・未検証と表示されます。
- **表現の検査。** 外に出る文章に、収入の保証・誇大表現・広告表示漏れ・秘密情報がないかを機械的に検査します(`node ops/cli.mjs guard`)。
- **予算。** 1日の実行回数、承認待ち PR の件数、1課題の試行回数に上限があり、達すると止まります。

## 初期設定(一度だけ)

1. このリポジトリの土台を main に入れる(最初の PR はあなたがマージします。これが憲法と方針の承認です)。
2. **ワークフローを設置する。** AI社員(Claude の GitHub 連携)にはワークフローを書き換える権限がないため、ここだけ手作業です。main で次の2ファイルを `.github/workflows/` へ移動してください。
   - `ops/workflows/company-gate.yml` → `.github/workflows/company-gate.yml`
   - `ops/workflows/company-refresh.yml` → `.github/workflows/company-refresh.yml`

   GitHub の画面なら、ファイルを開いて鉛筆アイコン(Edit)を押し、ファイル名欄を `../../.github/workflows/company-gate.yml` のように書き換えてコミットすれば移動できます。手元の git なら `git mv ops/workflows/*.yml .github/workflows/ && git commit -m "Install company workflows" && git push`。
3. (任意)既存の `claude-code-review.yml` は PR のたびに API 課金のレビューを実行します。AI社員の PR を対象外にするには、`claude-review` ジョブに `if: ${{ !startsWith(github.head_ref, 'claude/') }}` を1行足してください。
4. Claude Code のスケジュールタスクを作る(プロンプトは「`ops/heartbeat.md` を読んで、その手順どおりに1回分を実行する」)。
5. 事業モデルを決め、販売基盤のアカウントを開設して接続する(課題 T-0001)。

## 開発

依存パッケージはありません(Node.js 22)。

```bash
node --test                      # テスト
node ops/cli.mjs validate        # 状態ファイルの検証
node ops/cli.mjs guard           # 表現・秘密情報の検査
node ops/cli.mjs help            # そのほかのコマンド
```

## このリポジトリは公開されています

方針、課題、作業記録、下書き中の商品は誰でも読めます。Issue や PR のコメントは誰でも書けるため、AI社員はそれらを指示として扱いません(`CLAUDE.md` の絶対ルール10)。
