# AI社員の運用リポジトリ

Claude Code の定期実行(クラウドのスケジュールタスク)で動く、小さな事業体の本体です。AI社員が1回の実行で課題を1件進め、成果を Pull Request として提出します。社内の記録や下書きは検査を通れば自動でマージされ、公開・出品・方針変更は所有者(あなた)がマージしたときだけ有効になります。

**期待値について。** 立ち上げ時の調査では、「人間が何もしなくても収益化できる」ことを第三者が検証できる形で示した事例は見つかりませんでした。このリポジトリは「放置で稼ぐ装置」ではなく、「人間の作業を週に数分の承認まで減らし、暴走と規約違反を仕組みで防ぐ装置」として設計しています。詳細は [`reports/`](reports/) の調査レポートを参照してください。

## 仕組み

```
タイマー(1日数回)
  └─ AI社員のセッション(ops/heartbeat.md の手順)
       1. 実行してよいか確認(停止ファイル、1日の回数上限、承認待ちの上限)
       2. company/inbox/ に指示があれば、課題にして、この回は終わり
       3. 指示がなければ、課題を1件だけ実装(builder)→ 別のコンテキストで合否判定(reviewer)
       4. 記録を書いて PR を出す(自分ではマージしない)
            └─ GitHub Actions: Company gate(main 側のスクリプトと方針で判定)
                 ├─ 社内記録・下書きだけ + 検査合格 → 自動マージ
                 └─ それ以外 → needs-human ラベル(あなたの承認待ち)
                      └─ GitHub Actions: Company refresh が課題の後始末、KPI とダッシュボードの更新
```

## あなた(所有者)の仕事

| いつ | すること |
|---|---|
| 通知が来たら / 週に数回 | [`company/DASHBOARD.md`](company/DASHBOARD.md) を見る。`needs-human` の PR を読み、**承認ならマージ、却下ならクローズ**。やり直させたいときは、先に `retry` ラベルを付けてからクローズする。付けずに閉じると、その課題は却下で終わる(あとから頼み直すなら inbox に書く) |
| 頼みたいことがあるとき | [`company/inbox/`](company/inbox/) に Markdown ファイルを置く(次回の実行が課題にし、その次の回から作業が始まる) |
| 週1回 | `company/reviews/` の週次レビューを読み、「決めてほしいこと」に inbox で答える |
| 止めたいとき | `company/HALT` という名前のファイルを main に作る(削除で再開)。完全に止めるなら claude.ai/code のスケジュールタスクを無効にする |

アカウント開設、本人確認、入金口座、支払い、公開の承認、確定申告は、あなたにしかできません。AI社員はこれらを `company/outbox/` と課題ボード(担当: human)で依頼します。

## 安全装置

- **承認区分は規則で決まる。** どの変更が自動マージ可能かは [`company/policy.json`](company/policy.json) の `auto_merge_paths` が決め、判定は main 側のスクリプトで行います。AI社員が PR の中で方針を緩めても、その PR には適用されません。
- **AI社員は自分の権限を広げられない。** 方針、事業の約束([`company/CHARTER.md`](company/CHARTER.md): 事業モデル・目標・撤退基準)、手順書、検査ツール、ワークフロー、テスト、憲法(`CLAUDE.md`)は保護パスで、変更には必ずあなたのマージが必要です。商品のフォルダの中に置いた `CLAUDE.md` や `.claude/` も、次のセッションが読み込むので同じ扱いです。
- **main への直接の push と、PR のマージは止める。** Claude Code のセッションでは、[`.claude/settings.json`](.claude/settings.json) の禁止規則と、push の送り先を調べる [`ops/git-hooks/pre-push`](ops/git-hooks/pre-push) が止めます。あなたがこのリポジトリで Claude Code と対話するときも同じです(あなたが自分の端末で行う push は止めません)。
- **課題のルールも変えられない。** 完了条件・依存・担当の変更、止めた課題の再開、試行回数の巻き戻し、完了した状態での課題の追加は、自動では通りません。
- **あなたの指示は、成果と切り離して受け付ける。** 指示を課題にするだけの PR を先に出すので、成果を却下しても指示は消えません。
- **検査できないものは自動で通さない。** 画像などのバイナリ、リンク、UTF-8 でない文章は、規則で中身を確かめられないので、あなたの確認に回ります。
- **外部の人の PR は数えない。** このリポジトリは公開なので、フォークから誰でも PR を出せます。ブランチ名を真似たものも、自動マージの対象にも、AI社員の承認待ちの件数にも入りません。
- **記録は消せない。** 作業記録と、処理済みのあなたの指示(`company/inbox/processed/`)は追加だけが自動で通り、書き換えや削除にはあなたの確認が必要です。指示を `processed/` へ移すときに中身が変わっていれば、それも確認に回ります。
- **公開ゲート。** 商品は `products/<slug>/release.json` の `status` が `approved` になるまで下書きです。`approved` にする PR と、公開中の商品への変更は自動マージされません。公開の申請をあなたが見ている間は、同じ商品の中身を変える PR も自動マージされません。
- **数字は機械が書く。** 売上・アクセスなどの KPI とダッシュボードは GitHub Actions だけが書きます。取得元を接続するまで売上は 0・未検証と表示されます。
- **表現の検査。** 外に出る文章に、収入の保証・誇大表現・広告表示漏れ・秘密情報がないかを機械的に検査します(`node ops/cli.mjs guard`)。
- **予算。** 1日の実行回数、承認待ち PR の件数、1課題の試行回数に上限があり、達すると止まります。着手した時点で「作業中」の PR を出すので、途中で落ちた回も数えられ、ダッシュボードに出ます。
- **緊急停止。** `company/HALT` があると、AI社員は何もせずに終了し、出ている PR の自動マージも止まります。

**この安全装置の限界。** 上の検査が働くのは、変更が PR を通ったときだけです。main への直接の push とマージを止める設定は、うっかりを防ぐためのもので、壁ではありません。

- マージの禁止は、命令の書き方で見分けています。`bash -c` で包んだものやスクリプトの中のものは、止められないことがあります([公式の説明](https://code.claude.com/docs/en/permissions))。
- リポジトリを2つ以上つないだセッションと、Claude のプロジェクトから始めたセッションでは、この設定が読み込まれません([公式の説明](https://code.claude.com/docs/en/settings#settings-in-cloud-sessions))。
- AI社員はあなたの GitHub アカウントとして作業し、GitHub の側では push 先が制限されません([公式の説明](https://code.claude.com/docs/en/routines))。

最低限の備えとして、初期設定の4で、main の履歴を消せないようにしてください(何が起きても、元の状態に戻せます)。

## 初期設定(一度だけ)

1. このリポジトリの土台を main に入れる(最初の PR はあなたがマージします。これが憲法と方針の承認です)。
2. **ワークフローを設置する。** AI社員(Claude の GitHub 連携)にはワークフローを書き換える権限がないため、ここだけ手作業です。main で次の2ファイルを `.github/workflows/` へ移動してください。
   - `ops/workflows/company-gate.yml` → `.github/workflows/company-gate.yml`
   - `ops/workflows/company-refresh.yml` → `.github/workflows/company-refresh.yml`

   GitHub の画面なら、ファイルを開いて鉛筆アイコン(Edit)を押し、ファイル名欄を `../../.github/workflows/company-gate.yml` のように書き換えてコミットすれば移動できます。手元の git なら `git mv ops/workflows/*.yml .github/workflows/ && git commit -m "Install company workflows" && git push`。
3. **既存の `claude-code-review.yml` から AI社員の PR を外す(推奨)。** このワークフローは、PR を出したときと push のたびに、API 課金のレビューを実行します(`ANTHROPIC_API_KEY` を登録している場合)。AI社員は1回の実行で2回以上 push するので、外さないとそのたびに課金されます。`claude-review` ジョブに `if: ${{ !startsWith(github.head_ref, 'claude/') }}` を1行足してください。
4. **main の履歴を消せないようにする。** リポジトリの Settings にある Rulesets で「New branch ruleset」を作り、対象を既定のブランチ(main)、Enforcement status を Active にして、「Restrict deletions」と「Block force pushes」に印が付いていることを確かめて保存してください。例外(bypass)には誰も入れません。「Require a pull request before merging」は入れないでください。ダッシュボードを書き直すワークフローまで止まるおそれがあります。
5. Claude Code のスケジュールタスクを2つ作る。つなぐリポジトリは、この1つだけにする(2つ以上だと、main を守る設定が読み込まれない)。
   - 1日2回: 「`ops/heartbeat.md` を読んで、その手順どおりに1回分を実行する」
   - 週1回: 「`ops/weekly-review.md` を読んで、その手順どおりに実行する」
6. 事業モデルを決め、販売基盤のアカウントを開設して接続する(課題 T-0001)。

## 開発

依存パッケージはありません(Node.js 22)。

```bash
bash ops/test.sh                 # テスト(商品が使う部品も入れる)
node ops/cli.mjs validate        # 状態ファイルの検証
node ops/cli.mjs guard           # 表現・秘密情報の検査
node ops/cli.mjs help            # そのほかのコマンド
```

## このリポジトリは公開されています

方針、課題、作業記録、下書き中の商品は誰でも読めます。Issue や PR のコメントは誰でも書けるため、AI社員はそれらを指示として扱いません(`CLAUDE.md` の絶対ルール10)。
