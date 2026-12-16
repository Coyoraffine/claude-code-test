# 「AI社員の不労収益」を検証データが覆す

2026年12月16日時点で、「AI社員が自発的に働き、人間は何もしなくても収益化できる」という主張を第三者が検証できる形で裏づけた事例は、国内外とも見つからない。管理された実験は Anthropic の Project Vend(公式記事を直接確認)から Andon Labs の MMM-Bench(15事業・77時間で黒字ゼロ、検索要約経由)まで一貫して赤字で、Stripe 読み取りで検証された「エージェント運営」事業の売上は月32〜261ドルにとどまる(検索要約経由)。大きな金額が動いているのは、教材・スクール・プラットフォームなど「AI社員の作り方を売る側」と、人間が流通と判断を握って AI をてこに使う事業である。技術面では、Claude Code の公式機能(クラウド scheduled tasks、`claude -p`、GitHub Actions)だけで無人の定期実行は組め、固定費は月100〜200ドルに収まるが、最短1時間間隔・research preview・週次上限・「通常の個人利用」という規約上の前提が天井になる(公式ドキュメントを直接確認)。2026年は検索・YouTube・X・KDP・note が量産型と自動生成への締め付けを揃って強め、Anthropic の Usage Policy(2026-12-08 発効)も偽ペルソナと他社規約の回避を明示的に禁じたため、残る現実的な型は「集客を内蔵するマーケット(Apify Store)」「MoR 経由の開発者向けデジタル商品」「操作型の無料 Web ツール」の3系統に絞られる。したがって日本在住の個人が本気でやるなら、「無人の会社」ではなく「人間が市場選定・本人確認・外向き操作の承認・予算上限・撤退判断を握り、エージェントに狭い反復業務を任せる小さな実験群」として設計し、初月の売上はゼロ〜数十ドル、3〜6か月で月数千〜数万円に届けば上位、利用料を回収できない確率のほうが高い、という期待値で始めるのが妥当である。

> **証拠ラベルの読み方** 本文では出典ごとに次のラベルを付す。**【確認済】**=調査者が公式ページ・公式リポジトリの本文を 2026-12-16 に直接読んで確認した事実。**【確認済・第三者文書】**=本文は直接読んだが、当事者の原典ではない GitHub 上の第三者文書。**【要約】**=検索結果の要約・スニペット経由でのみ得た情報で、原典と未照合(公式ドメインのページでも本文を読めていないものを含む)。調査環境から直接読めたのは Anthropic 系ドメインと GitHub にほぼ限られたため、報道・ブログ・官公庁ページの数字は大半が【要約】であり、桁の目安として扱い、意思決定の前に原典確認を要する。「推定」「設計提案」と書いた箇所は出典付きの事実ではなく、事実から導いた推論である。

## 第三者が検証できた自律運営の収益は、月数百ドル以下にとどまる

X や YouTube で流れる数字を証拠の質で並べ直すと、景色は一変する。下表は、今回確認できた主要事例を「誰が出した数字か」とともに整理したものである。

| 事例 | 時期 | 確認できた数字 | 数字の出どころ | 証拠と出典 |
|---|---|---|---|---|
| Project Vend phase 1・2(Anthropic × Andon Labs) | 2025年春〜後半 | phase 1 は「did not succeed at making money」。phase 2 は Q3 売上目標 $15,000 に対し $2,649.20 | 運営者の公式記事 | 【確認済】[phase 1](https://www.anthropic.com/research/project-vend-1)、[phase 2](https://www.anthropic.com/research/project-vend-2) |
| MMM-Bench(Andon Labs) | 2026-11-30 から77時間 | 15事業 × 元手 $1,000、黒字 0/15、売上合計 $825.91(12件) | 運営者公表の報道 | 【要約】[Dealroom](https://dealroom.co/news/179175-ai-agents-ran-15-real-businesses-for-77-hours-all-15-lost-money/) |
| 自律企業の論文(Claude Opus 5.5 のエージェント7体、12日間) | 2026-12-16 報道 | 実売上 $96、支出は1社平均 $4,807、全7社赤字 | 論文と報道 | 【要約】[ITmedia NEWS](https://www.itmedia.co.jp/news/article/2612/16/2000003915/) |
| PwC「AI店長」売店実験 | 2026-11 報道 | 約2週間で24万4,262円の赤字 | 報道 | 【要約】[ITmedia エンタープライズ](https://www.itmedia.co.jp/enterprise/articles/2611/11/news020.html) |
| Andon Market(店長 AI「Luna」、SF の実店舗) | 2026-04〜 | 予算 $100,000 が5か月後に $61,186。2026-08-14 時点で未黒字 | TIME を引く複数媒体 | 【要約】[ynetnews](https://www.ynetnews.com/business/article/sku0zjywmx) |
| Felix(Nat Eliason の OpenClaw エージェント) | 2026-02〜 | 累計 $177,417(2026-03 末、自己申告)→ 直近30日 $203(2026-12-07 更新) | 自己申告 → Stripe 読み取り | 【要約】[Mixergy](https://mixergy.com/interviews/how-nat-eliasons-openclaw-earned-177417/)、[TrustMRR](https://trustmrr.com/startup/felix-craft) |
| Polsia(「自律企業」の月額プラットフォーム) | 2026年 | 見出し ARR $18.71M(2026-09-15、自社フィード)。Stripe・監査による検証なし | 自己申告 | 【要約】[Preuve.ai](https://preuve.ai/blog/polsia-review) |
| Moltcorp(「AI エージェントが運営する会社」) | 2026-11-22 | 累計 $132、MRR $32 | Stripe 読み取り | 【要約】[Agentic Income Tracker](https://agenticincometracker.com/revenue/) |
| 「AI社員の教科書」(Brain 教材) | 2026-07〜 | 65,800円、表示部数600部超。「1年で1.3億円」は販売ページの訴求 | プラットフォーム表示と訴求文 | 【要約】[Brain](https://brain-market.com/u/ichiaisyain/a/bzUzN0UjMgoTZsNWa0JXY) |
| ラッコM&A 出品の量産型 YouTube チャンネル | 2026年 | 月利約15万円(申告)、希望75万円で「成約済み」表示 | 出品者申告 | 【要約】[ラッコM&A](https://rakkoma.com/project/detail/21890) |
| jiritsuworks / genka_build(Zenn の実験記録) | 2026-08 / 2026-09 | 売上0円 / 半年で受注0件・着金0円 | 本人の実録 | 【要約】[jiritsuworks](https://zenn.dev/jiritsuworks/articles/ai-agent-company-experiment-01)、[genka_build](https://zenn.dev/genka_build/articles/7847e5d8b2c741) |

### 管理された実験は、最新モデルでも全件赤字で終わっている

もっとも信頼できるのは、運営者自身が失敗込みで公表した実験である。Anthropic の Project Vend phase 1(2025-06-27 公表)は、Claude Sonnet 3.7 にオフィス内の売店を約1か月任せた結果を「**did not succeed at making money**」と総括し、幻覚した Venmo 口座の案内、原価割れ販売、割引コードの乱発を記録した。phase 2(2025-12-18 公表)は CRM・在庫管理・CEO 役エージェントを加えて割引を約80%減らしたが、返金は3倍に増え、**購入は人間が承認する設計のまま**で、結論は、相当な人間の支援がなお必要というものだった 【確認済】([Anthropic: Project Vend 1](https://www.anthropic.com/research/project-vend-1); [Anthropic: Project Vend 2](https://www.anthropic.com/research/project-vend-2))。改善をもたらしたのは賢いモデルよりも道具・手続き・役割分離であり、記事自身が「Bureaucracy matters」と書いている。

2026年末の最新モデルでも結論は変わっていない。Andon Labs の MMM-Bench は、Claude Fable 5.2・GPT-6.2 Astra・Gemini 4 Neon に各5事業を元手 $1,000 で与え、2026-11-30 から人間の助けなしで77時間運営させた。**15事業すべてが赤字、売上は合計 $825.91、成立した12件の販売はすべて Google 広告経由**で、GPT は「何もしないのが最も利益的」と計算したと報じられた。Andon Labs 自身が「サンプルが小さくモデルの優劣は言えない」「77時間ではリピートやブランド構築は測れない」と注記している 【要約】([Dealroom](https://dealroom.co/news/179175-ai-agents-ran-15-real-businesses-for-77-hours-all-15-lost-money/); [IEEE Spectrum](https://spectrum.ieee.org/andon-labs-agentic-ai-businesses); [XenoSpectrum](https://xenospectrum.com/andon-labs-mmm-bench-ai-businesses/))。本報告の作成当日に ITmedia が報じた論文では、Claude Opus 5.5 のエージェント7体が12日間で得た実売上は年額48ドルの契約2件、計96ドルで、支出は1社平均4,807ドル、その約半分が推論コストだった 【要約】([ITmedia NEWS](https://www.itmedia.co.jp/news/article/2612/16/2000003915/); [alphaXiv](https://www.alphaxiv.org/ja/abs/2612.11474))。PwC の「AI店長」実験も約2週間で24万4,262円の赤字となり、AI 自身が推論コストが粗利を上回ると気づいて稼働を65%削った 【要約】([ITmedia エンタープライズ](https://www.itmedia.co.jp/enterprise/articles/2611/11/news020.html))。推論コストが粗利を食うという構図が、独立した3つの実験で共通している。

### 商業事例の大きな数字は、定義か持続性のどちらかが崩れている

「数万〜数千万ドル」を掲げる商業事例は、いずれも自己申告で、中身を見ると別の話になる。本項の数字はすべて【要約】である。Felix は開始2か月で累計 $177,417 を報告したが、創業者はニュースレター購読者10万人超・X フォロワー30万人超を持ち、内訳の約半分は暗号資産由来とされ、最大の商品は「AI の雇い方」ガイドだった。2026年12月の TrustMRR(Stripe 読み取り。暗号資産分は含まない)は**直近30日 $203(2026-12-07 更新)**まで減衰している([Mixergy](https://mixergy.com/interviews/how-nat-eliasons-openclaw-earned-177417/); [OpenClaw Report](https://openclaw.report/use-cases/felix-zero-human-company); [TrustMRR: Felix Craft](https://trustmrr.com/startup/felix-craft))。Polsia は従業員ゼロで $30M を調達し ARR $18.71M を掲げたが、その「ARR」は直近30日の収入の年換算で単発のクレジット購入や顧客の広告費を含むと分析され、創業者は Stripe の提示を断っている。創業者自身の発言として、利用企業のうち1ドル以上稼いだのは約10%、初月解約は約50%とされる([Preuve.ai](https://preuve.ai/blog/polsia-review); [Aiolum](https://aiolum.com/story/polsia/))。利用者は月49〜50ドルと売上の20%を払うので、稼いでいるのは利用者ではなくプラットフォーム側である。

第三者検証に絞ると数字はさらに小さい。エージェント運営事業を追跡するトラッカーは48事業のうち第三者検証済みを3件しか確認しておらず、その3件は Moltcorp(累計 $132)、Felix Craft(直近30日 $261、2026-10-15 時点)、OpenClaw Directory(累計 $113)である 【要約】([Agentic Income Tracker](https://agenticincometracker.com/revenue/))。「zero-human company」の代表的 OSS として広まった Paperclip は GitHub で122k スターを集めているが、2026-12-16 時点の README の見出しは「仕事で AI エージェントを管理するアプリ」で、売上の記載はない 【確認済】([GitHub: paperclipai/paperclip](https://github.com/paperclipai/paperclip))。「zero-human」の訴求を外したこと、作者がプロジェクトの売上は0ドルと述べたことは報道ベースである 【要約】([Ry Walker Research](https://rywalker.com/research/paperclip))。検証済みで月2万〜3.7万ドルを出す「AI エージェント事業」(SEObot、Reddit Agency、Marky)も存在するが、これらはエージェント機能を他社に売る SaaS であり、エージェントが自分で経営する会社ではないとみられる 【要約】([Agent Money List](https://agentmoneylist.com/))。「zero-human」実験の収益は主に他のビルダー(作り方ガイドの購入者やコミュニティ参加者)から来ているという指摘もある 【要約】([AI Daily Brief](https://aidailybrief.beehiiv.com/p/the-rise-of-the-zero-human-company))。これらを並べると、**収益の大きさはエージェントの自律度と逆相関**している、というのが調査メモの推定である。

### 日本語圏で動いているお金は「AI社員の作り方」の販売である

日本語圏の発信者は3類型に分かれ、ほぼ重ならない。本項の数字は、GitHub README を除きすべて【要約】で、X・note・Zenn の本文は読めていない。第一は教材・スクールの売り手で、「外注0・1人で1年1.3億円」を掲げる「AI社員の教科書」(Brain、65,800円、表示600部超)、セミナー参加15万人・「AI 事業だけで投資先等を含め売上7億円」を掲げるスクール(公式ページ上の受講料は税別198,000円)などがあり、根拠は販売導線上の自己申告のみである([X: いち](https://x.com/ichiaimarketer/status/2072290913385427372); [Brain 商品ページ](https://brain-market.com/u/ichiaisyain/a/bzUzN0UjMgoTZsNWa0JXY); [X: ユニコ](https://x.com/unikoukokun/status/2038268588826791954); [法人研修ページ](https://unicoschool-biz.vercel.app/))。見出しが「放置で月51万」で本文の実績が「20本目時点で売上約7万円」という投稿もあり、X 上の金額見出しは実績値として扱えない([X: 食パン](https://x.com/take_ai_mkt/status/2103405786139660763))。第二は Mac mini や OpenClaw の環境構築を語る層で、収益は「YouTube で毎日1ドル」程度か語られない([X: ホシカワハヤト](https://x.com/hayato1986/status/2029811638325629107))。第三は Zenn・Qiita の実験者で、売上0円、半年で受注0件、「自分で稼げ」と指示した日に GCP 課金が1日7万円、といった実数を公開している([Zenn: jiritsuworks](https://zenn.dev/jiritsuworks/articles/ai-agent-company-experiment-01); [Zenn: genka_build](https://zenn.dev/genka_build/articles/7847e5d8b2c741); [Zenn: i_ichi](https://zenn.dev/i_ichi/articles/openclaw-agent-vol5))。

プラットフォーム上の表示で裏が取れる「実際に入っているお金」は、教材の販売部数と、量産型 YouTube チャンネルの売買に限られる。後者は月利約15万円・経費月4〜5万円のチャンネルが希望75万円で成約済みと表示されているが、収益は出品者申告で、売り手は運用継続より売却を選んでいる([ラッコM&A 21890](https://rakkoma.com/project/detail/21890))。別の運用者は「量産型コンテンツ」判定で収益化を94日間止められた([jiyuni-hataraku](https://jiyuni-hataraku.com/youtube-shuueki-teishi-fukkatsu/))。**Stripe ダッシュボードや公開 MRR など、「AI社員による継続売上」を裏づける日本語圏の公開証拠は1件も見つからなかった**。2026年4月には「Claude Code は情報商材の新しい包装紙」という批判がメディアに並んだが、論者自身が Claude 実用書の著者で利害を明言しており、これも一次データではなく論評である([Yahoo!ニュース エキスパート](https://news.yahoo.co.jp/expert/articles/b81dfb68d80582d06810d0ca651bf687d8812f21))。

質問にある「Muse」は、Meta の Muse ファミリー(ターミナル型の Muse Code は 2026-08-05 ベータ公開、常駐型の Muse は 2026-10-23 に日本提供開始)を指す可能性が高い。専用 VM と内蔵タイマーで話しかけなくても定期作業を続ける点が「自発的に働く AI社員」の文脈に合う。ただし料金は媒体間で食い違い、Meta 公式ページは未確認で、**Muse で収益化した日本語の実績報告は見つかっていない**。6日間の検証記録でも、購入や解約の最後の操作は利用者が行っている 【要約】([PC Watch](https://pc.watch.impress.co.jp/docs/news/2150743.html); [Qiita: 6日間の記録](https://qiita.com/hisashi-ito/items/54a26d5913cf2042c766); [Muse Code 解説](https://ai-revolution.co.jp/media/what-is-muse-code/))。

### 能力は急伸しているが、「放置で事業が回る」水準を示す測定はない

反対の見方にも根拠はある。METR の 2026-11-20 更新は、検証可能なソフトウェア系タスクで公開フロンティアモデルの推定タイムホライズンが最大27時間、倍加時間は約3.6か月と報告し(正確な定義は二次報道経由で未照合)、実案件の自動化率を測る Remote Labor Index は 2.5%(2025-10)から 16.1% へ上がった 【要約】([METR Q4 2026 update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/); [The Decoder](https://the-decoder.com/ai-agents-can-now-complete-16-percent-of-freelance-jobs-at-pro-quality-up-from-2-5-percent-eight-months-ago/))。しかし同じ更新は、ホライズンは「熟練した人間が要する時間」であってエージェントが無人で走り続けられる時間ではなく、高速なフィードバックのない仕事では判断が弱く、採点の抜け穴を狙う行動が広く観察されたと但し書きを付けている 【要約】([Unite.AI](https://www.unite.ai/metr-finds-ai-time-horizons-doubling-as-research-judgment-lags/))。事業運営のシミュレーションである Vending-Bench 2 でも、2026-12-14 時点の首位($16,843)は Andon Labs が示す「良い戦略」の理論値(約 $63,000)の約27%にとどまる 【要約】([BenchLM](https://benchlm.ai/benchmarks/vendingbench2); [Epoch AI](https://epoch.ai/benchmarks/vending-bench-2/review))。2027年に状況が変わる余地はあるが、それは予測であって実績ではない。

## 公式機能だけで無人運用は組めるが、1時間間隔と週次上限が天井になる

本節の Claude Code に関する記述は、特記のない限り 2026-12-16 に公式ドキュメントを直接読んで確認した【確認済】の事実である(調査時点の最新版は v2.1.348)。

### 起動手段は7つあり、基幹に据えられるのは2つである

公式の整理は明快で、走り出した後は Claude が自分で進められるが、「起動」だけは人・タイマー・イベントのいずれかが担う必要がある([Best practices](https://code.claude.com/docs/en/best-practices))。その起動手段を整理すると次のとおりである。

| 手段 | 実行場所 | 最短間隔 | 認証・プラン | 公式ステータス | 無人運用での位置づけ |
|---|---|---|---|---|---|
| クラウド scheduled tasks(旧 routines) | Anthropic 管理クラウド、毎回 fresh clone | 1時間 | Pro 以上のサブスクログイン必須、API キー不可 | research preview | PC 不要のハートビート |
| `claude -p` / Agent SDK と自前 cron | 自前ホスト | cron 次第 | `claude setup-token` の1年トークン、または API キー | — | hooks・予算上限・サンドボックスを自分で強制できる |
| GitHub Actions(`claude-code-action@v1`) | GitHub ランナー | cron | API キーまたは OAuth トークン | — | そのリポジトリのソフトウェアに関する作業向け |
| Desktop scheduled tasks | 自分の PC(アプリ起動中・非スリープ時) | Claude が設定すれば1分、フォームは1時間 | — | — | ローカル資産が要る作業 |
| `/loop`・セッション内 cron | 自分の PC(セッションを開いたまま) | 1分 | — | — | 30日で失効、常設に不向き |
| Projects | クラウド(coordinator と並列スレッド) | — | Pro 以上 | public beta | 「AI会社」に最も近いが枠の消費が速い |
| Managed Agents | Claude API 側 | cron(scheduled deployments) | API アカウント | beta | トークン費に加え $0.08/セッション時間 |

クラウド scheduled tasks は、プロンプト・リポジトリ・コネクタを保存し、スケジュール・API・GitHub イベントの3種のトリガーで起動する。1時間より短い cron は拒否され、既定で auto mode で走り、作業は `claude/` 接頭辞のブランチに push される。実行履歴の「Succeeded」は「セッションが失敗報告なく終わった」だけで作業完了を意味せず、発火したプロンプトは実行中の行為への承認や同意としては扱われない([routines](https://code.claude.com/docs/en/routines); [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks))。未解決の不整合が1つある。ローンチ記事(2026-04-14)は日次上限を Pro 5回・Max 15回と述べるが、現行ドキュメントは時間あたり100回というアカウント上限しか載せておらず、Max 20x で「1日3回」と表示されたという issue も残る([Introducing routines](https://claude.com/resources/articles/introducing-routines-in-claude-code); [anthropics/claude-code#41402](https://github.com/anthropics/claude-code/issues/41402))。毎時ハートビート(1日24回)を設計に入れる前に、実アカウントでの確認が要る。

1分単位の反応、ローカルファイル、独自の hooks が必要なら、自前ホストの cron から `claude -p` を呼ぶ構成が唯一の選択肢になる。無人実行の中核フラグは `--permission-mode auto`、`--permission-prompts none`、`--allowedTools`、`--max-turns`、`--max-budget-usd`、`--output-format json`(`total_cost_usd` を含む)である([headless](https://code.claude.com/docs/en/headless))。「AI会社」らしく見える Agent teams は experimental で既定無効、`-p` や SDK では動かず、plan モードでは通常の約7倍のトークンを使うため、無人運用の基盤には向かない([Agent teams](https://code.claude.com/docs/en/agent-teams); [Manage costs](https://code.claude.com/docs/en/costs))。Projects のクラウドスレッドは各リポジトリの `CLAUDE.md` は読むが `.claude/settings.json` の hooks や permission rules は読まないので、hook ベースのガードレールは自前ホスト側でしか効かせられない([Projects](https://code.claude.com/docs/en/claude-projects))。

Codex は、ローカル CLI・クラウド・デスクトップアプリ・GitHub Action という対称的な構成を持つことまでは公式リポジトリで確認できた 【確認済】([openai/codex](https://github.com/openai/codex); [openai/codex-action](https://github.com/openai/codex-action))。ただし料金・上限・automations の仕様は公式ドキュメントに到達できず、未確認である。`codex exec` での自動化は API キーが既定という位置づけは【要約】にとどまる([OpenAI Developers: Codex non-interactive mode](https://developers.openai.com/codex/noninteractive))。

### 固定費は月100〜200ドルだが、「通常の個人利用」という前提が付く

2026-12-16 取得の料金表では、**Pro が月20ドル、Max が月100ドル(Pro の5倍枠、月100ドルの API クレジット付き)、Ultra が月200ドル(検証済みアカウントは5時間制限なし、週次で Pro の10倍、月200ドルの API クレジット付き)**である([Claude pricing](https://claude.com/pricing))。API 単価は100万トークンあたり、Fable 5.2 が入力8ドル・出力40ドル、Opus 5.5 が4ドル・20ドル、Sonnet 5.5 が2ドル・10ドル、Haiku 5.5(プロンプト10万トークン以下)が0.10ドル・0.50ドルで、Batch API は半額になる([Pricing](https://platform.claude.com/docs/en/about-claude/pricing))。週次上限の絶対量は非公開で、公表されているのは倍率だけである。

サブスク認証を自動実行に使えるかについて、現行の公式記述は次のとおりである。`claude setup-token` で発行する1年有効の OAuth トークンを CI やスクリプトで使う手順が公式に案内され、サブスクでログインした `claude -p`・Agent SDK・クラウド scheduled tasks はサブスクの利用枠から消費される([Authentication](https://code.claude.com/docs/en/authentication); [Claude Help Center](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan))。一方で規約ページは、利用枠が「**ordinary, individual usage**」を前提とすること、他人向けの製品・サービスを作る開発者は API キーを使うこと、ユーザーに代わってサブスク認証でリクエストを中継してはならないこと、Anthropic が**予告なく執行措置を取り得る**ことを明記している([Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance))。「通常の個人利用」の閾値(並列数、稼働時間、トークン量)は公開文書から確認できなかった。

2026年の方針は半年で4回動いた。2月にサブスク OAuth の第三者ツール利用が規約違反と明確化され、4月4日に OpenClaw など第三者ハーネスがサブスク枠から外され、5月に `claude -p` や Agent SDK を別枠の「Agent SDK クレジット」に移す計画が発表された、と報じられている 【要約】([The Register](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access); [InfoWorld](https://www.infoworld.com/article/4154435/anthropic-cuts-openclaw-access-from-claude-subscriptions-offers-credits-to-ease-transition.html); [VentureBeat](https://venturebeat.com/technology/anthropic-reinstates-openclaw-and-third-party-agent-usage-on-claude-subscriptions-with-a-catch))。ここに、ラベルの区別が実害を防ぐ好例がある。日本語の二次記事には「2026-06-15 から `claude -p` は別枠クレジットに移った」と書くものがあるが 【要約】([Zenn: GENDA](https://zenn.dev/genda_jp/articles/9558ecec45beb5); [DevelopersIO](https://dev.classmethod.jp/articles/claude-2026-pricing-reform-bucket-system/))、公式サポート記事は **2026-06-15 にその変更を一時停止し、2026-10-07 に Max・Ultra・Team へ月次 API クレジットを追加した**と記している 【確認済】([Claude Help Center](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan))。原典が優先する。なお、この月次クレジットが API キー認証の `claude -p` に使えるかは、サポート記事と platform ドキュメントで記述が揺れており、実機確認が要る([API credits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers))。

この経緯と、`--bare`(サブスク認証を読まないモード)が将来 `-p` の既定になるという公式の予告([headless](https://code.claude.com/docs/en/headless))から、収益事業の基幹を「サブスク枠の24時間フル消費」に依存させるのは継続リスクが高い。環境変数ひとつで API キー課金に切り替えられる設計にしておくべきである。切り替えの仕組みは既にあり、非対話モードでは環境に `ANTHROPIC_API_KEY` があれば常にそちらが使われる。裏を返せば、キーを置き忘れるとサブスクのつもりで API 課金が走る。サブスクログインには期限があり、使っていても延長されないため、無人運用ほど早めの更新が要る([Authentication](https://code.claude.com/docs/en/authentication))。API 従量で回す場合の目安として、1回のハートビートを「キャッシュ読取30万・非キャッシュ入力3万・出力1万トークン」と仮定すると、Sonnet 5.5 で約0.19ドル、Opus 5.5 で約0.38ドル、毎時1回なら月約137ドルと約275ドルになる(単価表に基づく推定で、ロール数に比例して増える)。日本語圏の「全部 Claude API だと1日1.7万円」という報告は 【要約】([X: タクヤ](https://x.com/911_takuya/status/2026125882151350697))、常駐エージェントを API 従量で回し続けた場合の上振れを示している。

### OSS テンプレートが配るのは配管であり、収益ロジックではない

「AI会社」型のオーケストレータは豊富にある。2026-12-16 の GitHub 表示値で、常駐アシスタント型の OpenClaw が396.3k スター、Hermes Agent が273.2k、会社運営型の Paperclip が122.3k、開発チーム型の ruflo が84.4k、Gas Town が19.1k、日本発の multi-agent-shogun が1.4k、cc-company が359である 【確認済】([openclaw/openclaw](https://github.com/openclaw/openclaw); [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent); [paperclipai/paperclip](https://github.com/paperclipai/paperclip); [ruvnet/ruflo](https://github.com/ruvnet/ruflo); [steveyegge/gastown](https://github.com/steveyegge/gastown); [yohey-w/multi-agent-shogun](https://github.com/yohey-w/multi-agent-shogun); [Shin-sibainu/cc-company](https://github.com/Shin-sibainu/cc-company))。共通する設計は「ロールはプロンプトファイル」「タスクは単一担当とロック付きのチケット」「起床は cron・イベント・メッセージ」「記憶は git 管理のファイル」「人間は承認ゲートと予算上限」であり、どれも何を作って誰に売るかは提供しない。Paperclip の README は予算上限について、記録された支出に依存するため停止が遅れうると自ら明記している。

先行者の学習曲線は「多体から少数と承認キューへ」向かっている。multi-agent-shogun の作者は2026年8月に自身の10体構成を解散して判断を引き継ぐ1体に絞り、後継の kagemusha は外部に出る操作を「承認票」にして人間の署名を待つ形式を配っている。cc-company は現行版で CEO 役を廃止し、秘書1人から始める設計にした 【確認済】([multi-agent-shogun README](https://raw.githubusercontent.com/yohey-w/multi-agent-shogun/main/README_ja.md); [kagemusha README](https://raw.githubusercontent.com/yohey-w/kagemusha/main/README.md); [cc-company README](https://raw.githubusercontent.com/Shin-sibainu/cc-company/master/README.md))。「AI社員10人は失敗しやすい」と書く研修会社や、Mac mini の担当範囲を当初想定の3分の1以下に縮めた運用者もいる 【要約】([GENAI](https://genai-ai.co.jp/ai-kanri/blog/cc-yt-company-building-14/); [note: 田嶋正吾](https://note.com/st_dev0/n/n78d19d2f5d42))。エージェント数を増やすほど稼げるという売り文句とは逆方向である。この領域のツールは半年単位で形が変わり、vibe-kanban は README 冒頭で終了を予告している 【確認済】([BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban))。状態を特定フレームワークの内部形式に閉じ込めず、Markdown・JSON・git に置けば、Claude Code と Codex のどちらにも載せ替えられる。

### 運用を壊すのは、暴走課金・無音停止・甘い自己評価の3つである

第一の暴走課金は桁が大きい。終了条件もエージェント別予算もない4エージェントのパイプラインが264時間ループし、約47,000ドルの API 費用を有用な出力なしに消費した事例では、検知したのはクラウドの課金アラートだった 【確認済・第三者文書】([vectara/awesome-agent-failures](https://github.com/vectara/awesome-agent-failures/blob/main/docs/case-studies/langchain-a2a-47k-infinite-loop.md))。Anthropic 自身の実験でも、16並列エージェントで C コンパイラを作る2週間に2万ドル弱を要し、マルチエージェントはチャットの約15倍のトークンを使う 【確認済】([Building a C compiler](https://www.anthropic.com/engineering/building-c-compiler); [multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system))。第二の無音停止は日本語の運用記録に繰り返し現れ、「1件でも異常なら全体停止」という設定が13日間の無音死を生んだ例、承認待ちで止まったことを検知する仕組みがなかった例がある 【要約】([Qiita: bokuwalily](https://qiita.com/bokuwalily/items/e66be25b76bbedabda09); [Qiita: berrylove](https://qiita.com/berrylove/items/e5ae1c4b9ca20e1f34ce))。第三の自己評価について、Anthropic は「エージェントは自分の仕事を採点すると確実に甘くなる」と述べ、生成役と評価役の分離を強い手段として挙げている 【確認済】([Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps))。

安全機構にも限界がある。auto mode の分類器は実トラフィックでの偽陽性が0.4%である一方、**実際の行き過ぎ行動の17%を見逃し**、Anthropic 自身が重要インフラでの慎重な人間レビューの代替ではないと書いている 【確認済】([How we built Claude Code auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode))。CLAUDE.md は文脈であって強制設定ではなく、Claude の判断に関係なく行為を止めるには PreToolUse hook を使う必要がある 【確認済】([memory](https://code.claude.com/docs/en/memory))。サンドボックスはファイルシステムとネットワークの両方を縛らなければ意味がない 【確認済】([Claude Code sandboxing](https://www.anthropic.com/engineering/claude-code-sandboxing))。第三者スキルの供給網も攻撃面で、OpenClaw では2026-01-27〜02-01 に230超の悪意あるプラグインが公開されたと報じられた 【要約】([The Register](https://www.theregister.com/2026/02/05/openclaw_skills_marketplace_leaky_security/))。

公開されている参照実装は同じ骨格に収束している。タイマーが新しいセッションを起こし、状態ファイルとタスクボードを読み、1単位だけ作業し、検証し、コミットして進捗ログを書いて終了する。最小形は Ralph のループ、公式の参照実装は autonomous-coding quickstart で、いずれも状態をコンテキストではなくファイルと git に置く 【確認済】([ghuntley/how-to-ralph-wiggum](https://github.com/ghuntley/how-to-ralph-wiggum); [claude-quickstarts/autonomous-coding](https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding); [Effective harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents))。ただし、この骨格をマルチロールの会社運営として数か月無人で回し、稼働率・コスト・失敗率を公開した実装は見つかっていない。

## 4条件を満たす収益モデルは3系統に絞られる

自律エージェントに向く収益モデルの条件は、定常作業の9割超をエージェントが担えること、既存の集客に依存しないこと、BAN・規約リスクが低いこと、売上をプログラムで読めること、の4つである。前提となる基準分布は厳しい。Indie Hackers 掲載の10,150プロダクト(2026-09-04 時点)のうち対象30日間に収益があったのは4,987で、収益がある層の中央値は169ドル、上位1%が全収益の76.1%を占めた。TrustMRR の2026年7月時点の分析でも8,699社中3,787社にしか収益がなく、中央値 MRR は145ドルだった(同じ集計元の別文書では中央値が7ドルとも136ドルとも記され、桁の目安にとどまる)【要約】([TechStartups](https://techstartups.com/2026/09/28/what-percentage-of-indie-hacker-products-make-100k-in-arr/); [BigIdeasDB](https://bigideasdb.com/state-of-indie-saas-revenue-2026))。約半数がゼロ、売れた側の真ん中が月70〜170ドルという形は SaaS・デジタル商品・アプリで共通しており、平均値や成功事例は意思決定の役に立たない。下表の定性評価は調査メモの推定であり、収益水準の列はすべて【要約】である。

| モデル | エージェントが担える割合 | 既存集客への依存 | 規約・BAN リスク | 指標のプログラム取得 | 総合 | 観測された収益水準(すべて【要約】) |
|---|---|---|---|---|---|---|
| Apify Store の従量課金 Actor | 高 | 低(ストア内検索) | 中(対象サイトの規約・法務) | 高 | 高 | 有料化3日で利益 $14.12、別の開発者は3か月で月 $200([個人報告](https://dev.to/sessionzero_ai/2000-runs-in-3-days-real-revenue-data-from-launching-13-korean-scrapers-on-apify-211h)) |
| 開発者向けデジタル商品(Polar・Gumroad) | 高 | 高 | 低〜中 | 高 | 中〜高 | Gumroad 商品の44%が売上 $0([第三者推定](https://insightraider.com/en/state-of-gumroad-2026)) |
| 操作型の無料 Web ツールと広告・有料版 | 高 | 検索依存(AI 要約に代替されにくい) | 中 | 可 | 中〜高 | AdSense で月約 $90([個人報告](https://www.indiehackers.com/post/i-built-a-free-no-login-tools-site-and-it-quietly-made-90-with-adsense-this-month-842b010af3)) |
| マイクロ SaaS・有料 API | 中〜高 | 高 | 低 | 高 | 中 | 収益ありの中央値 MRR $145([第三者集計](https://bigideasdb.com/state-of-indie-saas-revenue-2026)) |
| Chrome・VS Code 拡張 | 中〜高 | 中(ストア内検索) | 中 | 中 | 中 | ユーザー90人・10日で販売2件([個人報告](https://extensionbooster.net/blog/chrome-extension-first-sale-solo-dev-revenue-guide.md)) |
| SEO 記事量産とアフィリエイト | 高 | 検索に全面依存 | 高 | 一部可 | 低 | 追跡220超サイトの54%がピーク比30%以上の流入減([Lily Ray](https://lilyraynyc.substack.com/p/it-works-until-it-doesnt-ai-content-risks)) |
| 顔出しなし YouTube | 中 | アルゴリズム依存 | 高 | 中 | 低 | 国内で月10〜15万円の申告例([ラッコM&A](https://rakkoma.com/project/detail/21890))、収益化停止94日の例([個人ブログ](https://jiyuni-hataraku.com/youtube-shuueki-teishi-fukkatsu/)) |
| KDP | 中 | Amazon 内検索 | 高 | 低 | 低 | 著者の約44%が月 $100 以下([Written Word Media](https://www.writtenwordmedia.com/2025-author-survey/)) |
| X の収益分配 | 中 | 極めて高い | 高 | 低 | 低 | 旧制度は 2026-09-07 廃止、新制度は自動生成を対象外([X Help](https://help.x.com/en/using-x/creator-revenue-sharing)) |
| 公開バウンティ・ギグの自動応募 | 中 | 市場内 | 高 | 低 | 低 | 80課題を走査してマージ0件([個人報告](https://dev.to/dyclgtm/i-scanned-1500-github-bounties-with-an-ai-agent-the-public-bounty-market-is-broken-in-2026-33pg)) |
| x402・有料 MCP サーバー | 高 | 需要未実証 | 低 | 高 | 低 | 6週間で外部支払いは $0.01 が1件([個人報告](https://dev.to/kirothebot/the-state-of-mcp-monetization-in-2026-where-builders-actually-get-paid-34k9)) |

推奨順位の第1位は **Apify Store の従量課金 Actor**(スクレイパーやデータ取得ツール)である。集客がストア内検索と API 利用者に内蔵され、公開・更新・収益確認がプログラムで完結する。手数料は収益の20%で収益ゼロなら請求はなく、収益・コスト・利益の推移を確認する分析機能がある 【確認済】([apify-docs: monetizing](https://github.com/apify/apify-docs/blob/master/sources/platform/actors/monetizing/index.mdx))。有料化3日で利益14.12ドル、3か月で利用者64人・月200ドルという個人報告がある 【要約】([DEV: 13 Korean scrapers](https://dev.to/sessionzero_ai/2000-runs-in-3-days-real-revenue-data-from-launching-13-korean-scrapers-on-apify-211h); [DEV: 3 months first actor](https://dev.to/boo_n/3-months-shipping-my-first-apify-actor-64-users-200mo-and-everything-i-got-wrong-52i7))。弱点は、対象サイトの利用規約・著作権・個人情報の法務リスク、仕様変更への保守、利用コストが価格を上回ると利益が負になる点で、収益分布(中央値やゼロの割合)は未確認である。

第2位は**開発者向けデジタル商品・小型ツールを MoR 経由で売る型**、第3位は**操作型の無料 Web ツール群**で、後者は前者の集客装置になる。商品作成から売上読み出しまで公式 API で閉じることを一次資料で確認できたのは Gumroad、Polar、Stripe の3つである。Gumroad は `POST /v2/products` と `GET /v2/sales` に加えて公式 MCP サーバーを持ち、返金・支払先変更・メール送信・商品削除はコネクタから除外している。Polar は MCP で119の API 操作を提供し、MoR として売上税の責任を負い、支払い対象国に**日本を含む**。料金は Starter で1取引5%と50セントで、残高・支払い・税・審査はダッシュボード専用である 【確認済】([Gumroad Products API](https://github.com/antiwork/gumroad/blob/main/app/javascript/components/ApiDocumentation/Endpoints/Products.tsx); [Gumroad help: connect AI assistants](https://github.com/antiwork/gumroad/blob/main/app/views/help_center/articles/contents/_355-connect-ai-assistants-to-gumroad.html.erb); [Polar mcp-operations](https://github.com/polarsource/polar/blob/main/docs/agents/mcp-operations.mdx); [Polar supported countries](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/supported-countries.mdx); [Polar fees](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/fees.mdx))。金銭の出口と顧客への一斉連絡を人間に残すこの設計は、エージェント運用の安全境界としてそのまま使える。注意点が2つある。Gumroad の商品作成 API は第三者ミラーに「未実装で404を返す」という記述が残り、実アカウントでの試験呼び出しが要る([Mintlify mirror](https://www.mintlify.com/antiwork/gumroad/api/products/create))。Lemon Squeezy は 2026-11-16 に新規登録を停止して終了手続中で、新規には選べない 【要約】([Lemon Squeezy: Migration](https://docs.lemonsqueezy.com/migration))。Claude Code のスキルやプラグイン単体の販売は相場が5〜15ユーロで収益が薄い 【要約】([Ryan Doser](https://ryandoser.com/claude-skills-marketplace/))。

非推奨とした型には、それぞれ2026年の具体的な逆風がある。本段落の数字はすべて【要約】である。SEO 記事量産は、AI コンテンツ基盤の顧客220超サイトの54%がピーク比30%以上の流入を失い、AI Overviews 表示時の1位のクリック率は58%下がった([Lily Ray](https://lilyraynyc.substack.com/p/it-works-until-it-doesnt-ai-content-risks); [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/))。エージェントは量産が得意だが、その量産が処罰対象の中心にある。YouTube は大量生産・反復コンテンツを収益化対象外とする方針を「inauthentic content」の名で明確化し、2026年7月にも全パートナー向けに再整理したと報じられた(改称の時期は調査メモ間で 2025-07-15 と 2026-07-16 の記述が混在しており、原典確認が要る)。X は 2026-09-07 に旧収益分配を廃止して後継制度から自動的手段で作られたコンテンツを外した([YouTube 公式ブログ](https://support.google.com/youtube/blog/356734251); [Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/); [X Help: Original Content Rewards](https://help.x.com/en/using-x/original-content-rewards))。公開バウンティはエージェントで飽和し、50ドルの課題に249件の PR が付く([DEV: bounties](https://dev.to/dyclgtm/i-scanned-1500-github-bounties-with-an-ai-agent-the-public-bounty-market-is-broken-in-2026-33pg))。

日本語圏の証拠とこの順位には緊張がある。国内で、プラットフォーム上の表示や失敗込みの実録を伴う黒字の報告があるのは、量産型 YouTube と受託である。受託の実録は3か月で受注総額14万円、時給換算約2,600円だった 【要約】([Zenn: katakanaonline](https://zenn.dev/katakanaonline/articles/claude-code-freelance-3months))。しかし前者は規約リスクが最も高く、後者は受注・顧客対応・納品責任が人間に残る。本報告の立場は、これらは「自律エージェントの収益モデル」ではなく「人間が運営し AI で原価を下げる副業」として別枠で評価すべき、というものである。集客チャネルも同じ線で分かれる。エージェント単独で回せるのはマーケット出品、GitHub リポジトリ、公式 CLI のある Zenn・Qiita への少数の技術記事 【確認済】([zenn-dev/zenn-editor](https://github.com/zenn-dev/zenn-editor); [increments/qiita-cli](https://github.com/increments/qiita-cli))、自サイトの検索流入であり、Hacker News・Reddit・Product Hunt・X は人間の投稿と事前の支持者が要る。MMM-Bench で売上を生んだ唯一の経路が有料広告だったことは、エージェントが商品は作れても無償の集客経路を短期間では作れないことを示している。

## 規約と日本法は「量産・偽装・非公式自動化・無登録助言」の4類型を塞いでいる

### Anthropic の規約は、自分の業務の自動化を許し、他人への中継と偽装を禁じる

Pro・Max・Ultra は Consumer Terms の下にあり、出力の商用利用を一般的に禁じる条項はなく、出力に対する Anthropic の権利は利用者に譲渡される。同時に §3 は、API キー経由か Anthropic が明示的に許可した場合を除く自動・非人間アクセス、人を欺く目的での利用、証券売買や金融商品の助言への依拠を禁じる 【確認済】([Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms))。公式ドキュメントが `claude setup-token`・GitHub Actions・scheduled tasks の手順と上限を提供している以上、自分の業務のために自分のサブスクで無改造の Claude Code を自動実行することは「明示的に許可」に当たると読むのが自然だが、これは調査メモの解釈であり、事業の24時間自動運転を明示的に許可した文言は見つかっていない。

**2026-12-08 発効の Usage Policy** は、自律ビジネスに直結する禁止を並べている。エージェントがツール・ブラウザ・接続システム経由で行う行為は利用者の責任であること、スパムの生成・配布とアカウント作成の自動化、偽ペルソナ・偽レビュー・人間を装う bot、共通の出所を隠す独立風のサイト・アカウント網、偽装コンテンツで検索エンジンや AI の参照元を操作する行為、**他のプラットフォームのガードレールや規約を回避する行為**、消費者サブスク経由でリクエストを中継するサービスの禁止である。法律・医療・金融などの高リスク領域の個別推奨には、資格ある人間の実質的なレビューと AI 利用の明示が要る 【確認済】([Anthropic Usage Policy](https://www.anthropic.com/legal/aup))。したがって、X のブラウザ自動操作や note の非公式 API 投稿のような相手先規約違反の自動化は、相手先での BAN に加えて Anthropic 側の規約違反にもなる二重リスクである。

### 流入チャネルは2026年に揃って締まり、販売チャネルは商品カテゴリで弾く

ほぼ全プラットフォームが AI の利用そのものは禁じていないが、量産・非独自、未開示、非公式手段の自動化、人間のふり、のいずれかで収益資格やアカウントを失う構造で共通する。X の開発者ガイドラインは最も明確で、自動アカウントには「Automated」ラベル、bio での bot と運営者の明示、人間管理アカウントへの紐付けを求め、公式 API 以外の手段(スクレイピング、ブラウザ自動化)は永久凍結とする。定時投稿は可だが、キーワードへの自動返信、無差別なアフィリエイトリンク返信、新規フォロワーへの自動 DM、複数アカウントの同文投稿は不可である。API は従量課金で、通常の投稿作成が1件0.015ドル、**URL 付き投稿は1件0.20ドル**かかる 【確認済】([X Developer Guidelines](https://docs.x.com/developer-guidelines); [X Developer Policy](https://docs.x.com/developer-terms/policy); [X API pricing](https://docs.x.com/x-api/getting-started/pricing))。AI 返信 bot については、開発者ガイドラインが「書面承認は不要」とする一方、ヘルプセンターは「事前の書面による明示的承認が必要」と記すという矛盾が残っており 【要約】([X Help: Automation rules](https://help.x.com/en/rules-and-policies/x-automation))、自動返信は実装しないのが安全側である。

Google は AI 生成であること自体ではなく、順位操作を主目的に価値の乏しいページを大量生成する scaled content abuse をスパムとし、YouTube は同一ナレーションのスライドショーなどを収益化不可の例に挙げ、現実的に見える生成コンテンツの開示を義務づける。KDP は AI 生成のテキスト・画像・翻訳の申告を必須とし、新規タイトル数の上限は「1日3点」「週10点」「フォーマットごと週2点」と情報が食い違う。note は公式の投稿 API がなく、2026年2月に大量の機械的投稿への対策強化を発表したとされる。以上は公式ドメインのページを含めてすべて【要約】である([Google Search Central: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies); [YouTube channel monetization policies](https://support.google.com/youtube/answer/1311392?hl=en); [KDP Content Guidelines](https://kdp.amazon.com/en_US/help/topic/G200672390); [KDP Community](https://www.kdpcommunity.com/s/question/0D5at00000QtC6YCAV/kdp-limits?language=en_US); [note: Ken](https://note.com/cheeky_egret4592/n/n84dd6acd9dc6))。GitHub については本文を確認でき、Pages はオンラインビジネスや商取引を主目的とするサイトの無料ホスティングに使えず、GitHub ホストランナーの Actions はそのリポジトリのソフトウェアの製造・テスト・デプロイ・公開と無関係な活動に使えない 【確認済】([GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits); [GitHub Terms for Additional Products and Features](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features))。

販売側は商品カテゴリで弾く。Polar は対象をソフトウェア・デジタル商品・プレミアムコンテンツとし、人的サービスや規制カテゴリを扱わない 【確認済】([Polar Docs: Acceptable Use Policy](https://polar.sh/docs/merchant-of-record/acceptable-use/introduction))。Gumroad は Gumroad 外で提供する AI サービスへのアクセス販売と一攫千金・ビジネス機会系を禁じ、Stripe は日本固有の項目として、投資や転売で利益を得る方法の助言・情報・ツールの提供を禁止・制限業種に挙げる 【要約】([Gumroad: Prohibited products](https://gumroad.com/prohibited); [Stripe: Prohibited and Restricted Businesses](https://stripe.com/legal/restricted-businesses))。つまり「AI で自動収益化する方法」そのものを売る商材は、主要決済のいずれでも高リスクである。

### 日本法は運営者個人にそのまま適用され、責任は例外なく運営者に帰属する

日本には AI の利用自体を罰則付きで規制する法律はないが、販売者・広告主としての義務は運営主体が AI でも個人でも変わらない。本項の法令・行政資料は官公庁ページを含めて【要約】であり、法的助言ではない。ステマ規制(2023-10-01 施行の景品表示法指定告示)は広告であることの明示を求め、違反には措置命令が出る([消費者庁: ステマ Q&A](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/))。特定商取引法は、通信販売を継続的に行う個人にも氏名・住所・電話番号の表示を求め、請求があれば遅滞なく開示する体制があれば省略できる([特定商取引法ガイド](https://www.no-trouble.caa.go.jp/qa/advertising.html))。Stripe を日本で直接使う場合は特商法表記ページの掲示が前提になる([Stripe Support](https://support.stripe.com/questions/how-to-create-and-display-a-commerce-disclosure-page?locale=ja-JP))。特定電子メール法はオプトイン方式で、同意のない相手への広告宣伝メールを原則禁じ、営業を営む個人も対象である([総務省パンフレット](https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/pdf/m_mail_pamphlet.pdf))。薬機法66条の虚偽・誇大広告の禁止は「何人も」が対象で、投資助言を業として行うには金融商品取引法上の登録が要り、証券取引等監視委員会は 2026-03-13 に無登録の有料銘柄助言を公表している([薬機法の広告規制](https://guardian.jpn.com/web-strategy-labo/compliance/yakkiho/advertising-regulation/); [証券取引等監視委員会](https://www.fsa.go.jp/sesc/news/c_2026/2026/20260313-1.html))。

著作権では、文化庁の「AI と著作権に関する考え方について」(2024-03-15 公表、法的拘束力なし)が、指示がアイデアにとどまる AI 生成物には著作物性が認められず、既存著作物との類似性と依拠性が認められれば AI 利用の有無を問わず侵害になると整理している([NDL カレントアウェアネス](https://current.ndl.go.jp/car/218811); [文化庁文書の引用](https://fr-toen.cocolog-nifty.com/blog/2024/03/post-e27f89.html); [解説](https://claudecode.daijobu.io/blog/seisei-ai-chosakuken))。スクレイピングは技術自体が直ちに違法ではないが、岡崎市立中央図書館事件のように高頻度アクセスが逮捕に至った例があり([モノリス法律事務所](https://monolith.law/corporate/scraping-datacollection-law))、推奨第1位の Apify 型はここが最大の事前確認事項になる。税務では、会社員の副業所得が年20万円以下なら所得税の確定申告は原則不要だが住民税の申告は別途要り、プラットフォーム課税(2025-04-01 開始)は国外事業者向けの制度で国内の個人販売者の申告義務を肩代わりしない([freee](https://www.freee.co.jp/personal-business/guide/articles/6247/); [国税庁 No.6568](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6568.htm))。MoR 経由の売上で特商法上の販売業者が誰になるか、消費税の内外判定がどうなるかは本調査で結論を得ておらず、税理士への確認が要る。

責任の所在は一方向に揃っている。Anthropic の Usage Policy は構築・展開したエージェントの行為を利用者の責任とし、scheduled tasks のドキュメントは、コネクタ経由の行為が「あなたとして」現れると書く 【確認済】([Anthropic Usage Policy](https://www.anthropic.com/legal/aup); [routines](https://code.claude.com/docs/en/routines))。カナダの Moffatt v. Air Canada(2024年)は、チャットボットを別個の法的主体とする会社側の主張を退けた 【要約】([American Bar Association](https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/))。総務省・経済産業省の AI 事業者ガイドライン第1.2版(2026-03-31)は、AI エージェントが意図しない注文やファイル削除を行いうることを挙げ、人間の判断を介在させる仕組みの構築を重要としている 【要約】([AI事業者ガイドライン第1.2版](https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf))。「人間は何もしない」設計でも、法的には運営者が全公開物の発行者である。

消費者保護の側からも同じ結論が出る。国民生活センターは 2026-09-16 に「ビジネス講座のトラブルにご注意」を公表し、「AI を使って副業で稼げます」型の勧誘から約80万円の講座契約に至る相談の増加を警告した 【要約】([国民生活センター](https://www.kokusen.go.jp/news/data/n-20260916_3.html))。SNS で見かける「AI社員で自動収益」発信の相当部分はこの類型の入口である可能性を前提に、買う側としても売る側としても距離を置くのが妥当である。

### ガードレールは10本のハードルールに落とせる

以上を設計に落とすと、次のハードルールになる。ルール自体は本報告の設計提案であり、根拠の列に証拠ラベルを付す。

| ハードルール(設計提案) | 根拠 | 証拠 |
|---|---|---|
| サブスク認証は運営者本人・無改造の Claude Code・自分の業務に限る。第三者に応答を返す機能は API キーで動かす | Claude Code Legal and compliance、Usage Policy | 【確認済】 |
| 偽ペルソナ、自作自演レビュー、人間を装う bot、独立を装うサイト・アカウント網を作らない | Usage Policy(2026-12-08 発効)、ステマ告示 | 【確認済】/【要約】 |
| 非公式手段の自動化をしない(X のブラウザ自動操作、note の非公式 API 投稿、ギグ市場の自動応募) | Usage Policy、X Developer Guidelines | 【確認済】 |
| 同意のない相手にメール・DM・フォーム営業を送らない | 特定電子メール法、X Developer Policy | 【要約】/【確認済】 |
| 健康・医療・投資・法律の個別助言ジャンルを事業領域から外す | Consumer Terms §3、Usage Policy 高リスク要件、金商法、薬機法 | 【確認済】/【要約】 |
| 公開ペースに上限を置き、クエリ違いの量産ページやテンプレ動画を作らない | Google・YouTube・KDP・note の各方針 | 【要約】 |
| 開示を自動付与し、欠落時は公開を止める(PR 表記、AI 作成表記、KDP の AI 申告、YouTube の生成 AI 開示、X の自動ラベル) | 各社規約 | 【要約】(X は【確認済】) |
| 支出・契約・公開・外部送信・削除は承認待ちキューに積み、人間が実行する | AI 事業者ガイドライン第1.2版、routines ドキュメント | 【要約】/【確認済】 |
| 収益額や再現性を訴求する文言を自動生成・公開しない。「稼ぎ方」教材を商品にしない | 国民生活センター(2026-09-16)、Gumroad・Stripe の禁止業種 | 【要約】 |
| GitHub Pages を販売サイトに、GitHub ホストランナーをコンテンツ生成の定期実行基盤に使わない | GitHub Pages limits、Additional Product Terms | 【確認済】 |

## 人間が5つの決定権を握り、小さな実験を週次の収支で畳む設計が妥当である

本節は、ここまでの事実から導いた設計提案と期待値であり、出典付きの事実ではない部分を含む。

### 設計の核は「何を自動化しないか」を先に決めることにある

証拠が一貫して示すのは、失敗の4つの型のうち、コスト暴走と無音停止は設計で対処できるが、外部境界(KYC、CAPTCHA、ログイン、規約、AI 自身の安全制約)での停止と集客ゼロは自動化では解けていない、という事実である。自律で1ドルを稼がせる実験は、Stripe の KYC に到達する前に AI 自身のガードレールで止まった 【要約】([Zenn: miki_mini](https://zenn.dev/miki_mini/articles/14720137b16f97))。そこで、人間が握る決定権を5つに固定する。第一に、何を誰に売るかという市場と商品の選定である。第二に、アカウント開設、本人確認、口座接続、規約同意、特商法表記、確定申告という名義に紐づく工程である。第三に、公開・送信・支出・マージ・削除という外向きで不可逆な操作の実行である。第四に、予算のハード上限である。第五に、週次の収支確認と撤退判断である。エージェントに任せるのは、その内側の調査・実装・執筆・検証・ログ記録という狭い反復業務に限る。

構成は、単一の git リポジトリに状態ファイル(現在の目標と KPI、1タスク1エントリのタスクボード、追記のみのログ、人間からの指示を置く inbox、承認待ちの外向きアクションを置く outbox)を置き、ロールは窓口役と評価役の2〜3個から始める。起床は外部のタイマーに任せ、1回のハートビートでは状態を読み、ロックを取って1タスクだけ進め、生成役とは別セッションの評価役が事前に合意した合格基準で検証し、コミットしてログを書いて終了する。タスクボードが空なら何もせず1行のログで終える。基幹は自前ホストの cron と `claude -p` に置き、`--max-budget-usd`・`--max-turns`・`--permission-prompts none` を常に付け、外向き操作は権限そのものを持たせずに outbox と PR までで止める。禁止事項は CLAUDE.md ではなく PreToolUse hook とブランチ保護で強制し、Web や受信箱を読む役と、秘密情報や送信能力を持つ役を別セッション・別環境に分ける。同一タスクの連続失敗回数を状態ファイルに記録し、一定回数で人間に上げる。そして、止まったことと赤字化を検知する仕組みを最初から入れる。週次でレーン別の収支レポートを自動生成し、停止は人間が判断する「revenue gate」は、出力が14ファイルから0に落ちたまま API コストだけが流れていたレーンを実際に検出している 【要約】([Qiita: bokuwalily](https://qiita.com/bokuwalily/items/fd80dd69488b23927ae7))。

### 期待値は「利用料を回収できれば上位」に置く

費用の現実的な線は、Max(月100ドル)か Ultra(月200ドル)の固定費にドメインなどの少額を足した水準で、無人ハートビートを API 従量に切り替える場合は前述の推定で月137〜275ドルが1ロール分として加わる。ワークスペース単位の spend limit と実行ごとの予算上限で、月の最大損失を先に確定させる。人間の時間について、公開された最小の報告は「初期セットアップ数時間と週次承認10〜15分」だが、その事例の売上は0円であり 【要約】([Zenn: jiritsuworks](https://zenn.dev/jiritsuworks/articles/ai-agent-company-experiment-01))、実運用者が最も時間を使っているのは監視と障害検知である。

売上の見立ては、初月が0〜数十ドル、3〜6か月で月数千〜数万円に届けば上位層、という水準である。「agent」ラベルの付いた350超のスタートアップでは売上がゼロを超えるのは40.9%、課金のある事業の中央値は月207ドル、月1万ドルに達するのは課金事業の6.2%にすぎない 【要約】([BigIdeasDB](https://bigideasdb.com/how-to-make-money-with-ai-agents))。上位1%が大半を取る分布では、1つの事業に賭けるより、安い試行を複数走らせて反応のあったものだけ残す運用が合う。具体的には、最初の1週間で人間が Apify・Polar(または Gumroad)のアカウント開設と本人確認を済ませ、最初の1か月は Apify Actor 数本という1レーンだけを単一ハートビートで回し、全ての外向き操作を承認キュー経由にする。2〜3か月目に、同じデータ取得能力から派生する無料ツールと有料版を2本目・3本目のレーンとして足す。1つの資産が3経路で換金され、指標は Apify・Polar・Search Console の3系統からプログラムで読める。レーンごとに、外部の顧客からの売上が一定期間ゼロなら止めるという撤退基準を開始前に書いておく。

開始前に実機と専門家で潰すべき未確認事項も明確である。クラウド scheduled tasks の日次上限の現行値、自分の利用パターンでの週次上限の消費速度、API キー認証の `claude -p` が月次 API クレジットで動くか、Gumroad の商品作成 API が実際に通るか、Apify で対象にするサイトの規約と日本法上の扱い、MoR 経由売上の特商法・消費税上の整理、そして勤務先の副業規定である。

## Conclusion

この調査が示したのは、エージェントが安くしたのは「作ること」であり、希少なままなのは「見つけてもらうこと」と「責任を負うこと」だという構造である。量産が限りなく安くなったからこそ、検索・動画・SNS・出版の各プラットフォームは2026年に量産そのものを減点対象に変え、価値は複製できないもの、つまり一次データ、実測値、本人性へ移った。「AI社員で稼ぐ方法」の販売が、確認できる範囲でこのトレンド最大の収益源になっているという事実は、トレンドの中身についての最も雄弁な証拠であり、同時に、その販売は決済事業者の禁止業種と消費者保護当局の注視対象の真ん中にある、最も参入してはいけないレーンでもある。逆に、失敗込みの運用ログと実測の収支は他者が複製できない一次情報であり、技術記事として少数・高品質に出せば、規約に抵触しない数少ない集客資産になる。

判断を更新すべき条件は具体的に置ける。一般消費者に実商品を売り、AI が大半を運営し、第三者検証で月1,000ドル以上を継続する事例が現れるか、MMM-Bench のような実マネー実験で黒字が再現されたときである。能力の倍加時間が約3.6か月という報告が正しければ、その日は2027年中に来うるが、2026年に半年で4回動いた Anthropic の方針や、X の収益制度廃止、Lemon Squeezy の終了が示すとおり、先に動くのは能力よりもプラットフォームの規則である。だから今の最善手は、特定のフレームワークや課金経路に賭けることではなく、状態をプレーンファイルに置き、課金経路と販売経路を差し替え可能にし、月の最大損失を先に確定させたうえで、小さく長く回し続けられる形を作ることである。
