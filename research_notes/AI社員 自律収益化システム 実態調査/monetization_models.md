# 自律AIエージェントで運用可能な収益化モデルの比較調査（日本在住の個人、2026-12-16時点）

> 調査メモの前提（読み手向け）
> - 証拠グレード: **[A]** = 一次資料を直接確認（主にGitHub上の公式ドキュメント原文）、**[B]** = 一次調査・公式ページ・大手メディアだが検索結果の要約経由でしか確認できていない、**[C]** = 個人の自己申告・ベンダーブログ・宣伝色の強い二次情報。
> - この環境ではWebFetchがほぼ全ホストで名前解決に失敗し（gsqi.com, searchengineland.com, substack, indiehackers.com, dev.to, gumroad.com など）、本文を開けたのは raw.githubusercontent.com 上の公式ドキュメントのみ。さらにWeb検索の予算が途中で尽きた。したがって [B][C] の数値は「検索結果の要約に出てきた値」であり、原文での再確認が必要。
> - 日付は各項目に付記。今日は2026-12-16。

## 1. 候補モデル (a)〜(n) の評価: 稼ぎ方・自動化可能範囲・収益レンジ・初収益までの時間・コスト・API・飽和・失敗リスク

### Takeaway
どのモデルでも「中央値はほぼゼロ、上位1%が大半を取る」分布が共通しており、エージェントが作業の90%超をこなせるかどうかと、買い手が来るかどうかは別問題である。2026年はコンテンツ量産型（SEO記事、KDP、YouTube、note、X）に対するプラットフォーム側の締め付けが軒並み強まり、相対的に残るのは「API完備の販売基盤（Polar / Gumroad / Stripe）で売るツール・デジタル商品」「集客を内蔵する従量課金マーケット（Apify Store）」「操作型の無料Webツール」の3系統。

### Cited Findings

#### 全モデル共通の基準値（自律エージェント事業の実測）
- Andon Labs の MMM-Bench（2026年12月報道）: Claude Fable 5.2 / GPT-6.2 Astra / Gemini 4 Neon が各5社、計15事業を各$1,000の元手で77時間運営。合計12件の販売、売上$825.91、**15事業すべて赤字**。12件の販売はすべてGoogle広告経由、うち11件がFable 5.2。Andon Labs自身が「サンプルが小さくモデルの順位付けはできない」「77時間ではリピートやブランド構築は測れない」と注記 [B] — [IEEE Spectrum](https://spectrum.ieee.org/andon-labs-agentic-ai-businesses); [Dealroom](https://dealroom.co/news/179175-ai-agents-ran-15-real-businesses-for-77-hours-all-15-lost-money); [Crypto Briefing](https://cryptobriefing.com/andon-labs-ai-startups-no-profit/)
- Anthropic Project Vend: 第1フェーズ（2025年、Claude Sonnet 3.7）は約1か月で事業価値が減少。第2フェーズ（2025年12月公表、Sonnet 4/4.5 + 「CEO」エージェント）で値引きは約80%減、赤字週は「ほぼ解消」 [B] — [Anthropic Project Vend 1](https://www.anthropic.com/research/project-vend-1); [Anthropic Project Vend 2](https://www.anthropic.com/research/project-vend-2)

#### (a) ニッチSEOコンテンツサイト + アフィリエイト/広告
- 稼ぎ方は検索流入→ASPリンク/AdSense。Googleの扱いと流入の実測は「2.」に集約。
- AIコンテンツ基盤の顧客と公表された220超のサイトを追跡した Lily Ray の調査（2026年5月）: 54%がピーク比30%以上、39%が50%以上、22%が75%以上のオーガニック流入を失った。相関であり因果の証明ではない [B] — [Lily Ray Substack](https://lilyraynyc.substack.com/p/it-works-until-it-doesnt-ai-content-risks); [Neil Patel による要約](https://neilpatel.com/marketing-stats/how-does-google-treat-ai-generated-content/)
- 日本の個人実験: AIブログ開設1か月でGA4計197イベント・31ユーザー、収益記載なし [C] — [The AI Venture](https://www.theaiventure.com/ai-blog-1month-report/)
- 日本語の解説でも「記事量産だけでは不十分、独自情報と収益導線が必要」「成果が出ない原因は案件選びとAI検索による流入構造の変化」とされる（2026年）[C] — [マネーフォワード](https://biz.moneyforward.com/ai/basic/6109/); [SHIFT AI](https://shift-ai.co.jp/blog/67801)
- Amazonアソシエイト（日本）は2026-04-20に運営規約を改定。有料広告経由の購入は紹介料対象外、適格販売は購入後180日以内の出荷と支払完了が必要、第三者コンテンツの引用・紹介だけで稼ぐ形は不可 [B] — [ネットショップ担当者フォーラム 2026-04-16](https://netshop.impress.co.jp/n/2026/04/16/15928)
- AdSense審査: 新規サイトでは「有用性の低いコンテンツ」が事実上の包括的な却下理由になっているという開発者の報告。AI利用自体とAdSense可否は別で、Googleは許容されるAI比率の閾値を公表していない [C] — [DEV: AdSense rejected for low value content](https://dev.to/bdubs/i-applied-for-adsense-and-got-rejected-for-low-value-content-hog); [Perplexity AI Magazine](https://perplexityaimagazine.com/ai-tools/does-google-adsense-allow-ai-generated-content-2026/)

#### (b) プログラマティックSEO / 無料Webツール（計算機・変換・生成）
- Ahrefsは2026年7月のガイドで無料ツール戦略を解説。例のPDF→Word変換ツールは米国で月約385,000訪問だが、大手ブランドの事例 [B] — [Ahrefs: The Free Tools SEO Strategy](https://ahrefs.com/blog/the-free-tools-seo-strategy/)
- 個人の実績: ログイン不要の無料ツールサイトがAdSenseで月約$90 [C] — [Indie Hackers](https://www.indiehackers.com/post/i-built-a-free-no-login-tools-site-and-it-quietly-made-90-with-adsense-this-month-842b010af3)
- ベンダー事例: 512ページ、月11,840クリック、「帰属」売上$48k（2026年5月）。同記事はプログラマティックページの流入が急峻なべき乗則で、少数のページが大半を稼ぐと注記 [C] — [The Stacc](https://thestacc.com/blog/programmatic-seo-case-study/)
- AdSenseで月$8,000〜10,000という「OnlineCalcAI」の主張は検証可能な出典なし [C] — [DEV: calculator content economics](https://dev.to/julien786534/the-economics-of-calculator-content-how-free-tools-drive-organic-traffic-1p01)

#### (c) マイクロSaaS / 有料API（Stripe等）
- TrustMRR（Stripe検証済み収益）を分析したBigIdeasDBの2026年7月レポート: 追跡8,699社のうち収益があるのは3,787社、その中央値MRRは$145。カテゴリ別中央値はProductivityの約$45からSalesの約$640 [B/C] — [BigIdeasDB: State of Indie SaaS Revenue 2026](https://bigideasdb.com/state-of-indie-saas-revenue-2026)
- 同じBigIdeasDBの別文書は、収益ありの3,478社について中央値を約$7とも約$136とも記しており、内部で数値が食い違う [C] — [BigIdeasDB docs](https://bigideasdb.com/docs/revenue-benchmarks); [BigIdeasDB benchmarks](https://bigideasdb.com/trustmrr-saas-revenue-benchmarks-2026)
- 「vibe coding」基盤のサブドメインに残ったままStripe決済を受ける540超の事業のうち、MRRを報告しているのは7.6%、「確立」段階は1.1%。独自ドメインへ移行した事業は観測外という選択バイアスあり [C] — [BigIdeasDB: vibe coding statistics](https://bigideasdb.com/vibe-coding-statistics-2026); [BigIdeasDB: do vibe-coded apps make money](https://bigideasdb.com/do-vibe-coded-apps-make-money)
- Stripe APIは商品・価格・Payment Link・Checkout Sessionの作成（POST）と、charge・balance transactionの読み出し（GET）を備える（OpenAPI仕様 2026-09-30版で確認）[A] — [stripe/openapi](https://github.com/stripe/openapi)

#### (d) デジタル商品（テンプレート、プロンプト集、Claude Codeスキル/プラグイン、Notionテンプレ、電子書籍）
- Gumroad: InsightRaiderが2026年1〜4月の146,271商品を分析し、44%が売上ちょうど$0、クリエイター月収の中央値$72、月$1,000超は5%未満、上位1%は月$10,000以上と報告。ただし同社のデータセットページ自身が「販売の代理指標を持つのは12,952商品（8.9%）のみ」「このアーカイブはクリエイター月収の中央値を測定するものではない」と明記しており、$72はモデル推定値 [C] — [InsightRaider: State of Gumroad 2026](https://insightraider.com/en/state-of-gumroad-2026); [InsightRaider dataset](https://insightraider.com/en/data/gumroad-statistics-2026)
- Gumroad全体では商品380万点、販売者120万、有料商品の価格中央値$7.00 [C] — [profitable.app](https://profitable.app/gumroad/stats)
- note（日本）: 2026年11月期第3四半期の売上高は40億5,800万円（前年同期比+33.2%）、有料記事売上は前年同月比+26.8%、実用ノウハウ系の平均販売価格は1,842円で読み物系983円の約1.9倍 [B/C] — [hashout: note 3Q決算](https://hashout.jp/sns/12184/)
- noteは2026年2月に迷惑行為への対応強化を発表し、AIが自動生成した内容をそのまま大量投稿する行為はスパムと判断されうるとされる。制裁（事前通知なしの停止・売上金没収の有無）は記事間で食い違い、公式原文は未確認 [C] — [atsoho](https://atsoho.com/blog/note-ai-efficiency-sell); [hashout](https://hashout.jp/sns/1315/)
- Claudeスキル/プラグイン販売: 有料専用マーケットとして始まったSkillHQは2026年5月にKYC要件を廃止し無料スキルを解禁。有料スキルの相場は5〜15ユーロ、「収益は薄い」「2026年に実在するのはClaude Codeのプラグインシステムと無料ディレクトリ数個、それに形成途上の有料層」との評価。月€600〜€20kという主張は「reportedly」付きの未検証情報 [C] — [Ryan Doser](https://ryandoser.com/claude-skills-marketplace/); [Indie Hackers: SkillHQ](https://www.indiehackers.com/product/skillhq); [BigIdeasDB](https://bigideasdb.com/how-to-sell-claude-skills)

#### (e) Kindle Direct Publishing
- KDPはAI生成のテキスト・画像・翻訳の申告を要求し、AIアシストは申告不要。1日あたりの新規タイトル数に上限があり、Authors Guildが確認した値は1日3点（調整されうる）[B] — [Authors Guild](https://authorsguild.org/news/amazon-adds-to-kdp-generative-ai-policy-caps-daily-self-publishing-uploads/); [KDPヘルプ（日本語）](https://kdp.amazon.com/ja_JP/help/topic/G200672390)
- Written Word Mediaの2025年調査（回答1,346人）では約44%が月$100以下、約13%が月$5,000超（二次情報経由）[B/C] — [Written Word Media](https://www.writtenwordmedia.com/2025-author-survey/); [Vappingo による要約](https://www.vappingo.com/word-blog/how-much-do-kdp-authors-earn/)
- ALLiの2025年調査の中央値は$13,500だが、執筆・出版に労働時間か収入の半分以上を割く著者が対象 [B] — [ALLi](https://selfpublishingadvice.org/2025-author-income-survey/)
- 2025年11月末にKDPアカウントが停止され、Amazonが後に誤BANと回答した事例 [B] — [GIGAZINE 2025-12-13](https://gigazine.net/news/20251213-amazon-suspension/)
- 日本語解説（2026年）はAI Kindle出版の主リスクとしてアカウント停止・著作権・申告漏れを挙げる [C] — [aipicks](https://aipicks.jp/mag/ai-kindle-publishing-pitfalls-2026)

#### (f) YouTube / Shorts / TikTok の顔出しなしチャンネル
- YouTubeは2026-07-16にパートナープログラム全員を対象とする方針明確化を実施し、「repetitious content」を「inauthentic content」に改称。収益化対象外は「汎用的・反復的コンテンツ」「不満足・不快なコンテンツ」「センシティブな話題のAIペルソナ」。既に広く出回る内容を独自分析なしに再現するチュートリアルも対象になりうる。AI利用自体は失格理由ではない [B] — [Tubefilter 2026-07-13](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/); [TechCrunch 2026-07-20](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- AIを使っていない顔出しなしクリエイターまで巻き添えになっているという論評（公式データの裏付けなし）[C] — [The Next Web](https://thenextweb.com/news/youtube-ai-slop-crackdown-faceless-creators-collateral-damage)
- 「成功率3%」「失敗率97%」という数字はマーケティングブログ発で方法論不明 [C] — [bswen](https://docs.bswen.com/blog/2026-03-11-youtube-faceless-success-statistics); [AutoFaceless](https://autofaceless.ai/blog/youtube-automation-statistics-2026)

#### (g) ニュースレター（Substack / beehiiv）
- beehiivの2026年6月レポート: 無料→有料の転換率の中央値は0.62%（1,000購読者あたり約6人）。投資カテゴリは中央値0.84%に対し上位10%は18.69%。2025年の有料購読収益は$19M（前年比+138%）[B] — [beehiiv: State of Paid Newsletters 2026](https://www.beehiiv.com/blog/the-state-of-paid-newsletters-2026); [Press Gazette](https://pressgazette.co.uk/newsletters/newsletters-2026-prices-retention-churn/)
- Substackの典型的なニュースレターは有料購読が年約50%解約するという第三者推計 [C] — [Sacra](https://sacra.com/c/beehiiv/)

#### (h) X のクリエイター収益分配
- Xは2026-08-07にCreator Revenue Sharingの新規受付を停止し、2026-09-07に廃止。既存メンバーは2026-09-08から後継の Original Content Rewards Program に申請できる。要件を満たしても参加は保証されず、収益化が過去の違反で停止中なら対象外 [B] — [X Help: Creator Revenue Sharing](https://help.x.com/en/using-x/creator-revenue-sharing); [X Help: Original Content Rewards](https://help.x.com/en/using-x/original-content-rewards); [TechCrunch 2026-08-08](https://techcrunch.com/2026/08/08/x-replaces-misaligned-revenue-sharing-program-with-original-content-rewards/)
- 新プログラムの閾値は「認証済みフォロワー500人以上」かつ「直近90日で認証済みユーザーからのホームタイムライン表示50万回」。支払いは独自コンテンツの「qualified impressions」基準。Premium加入要件は報道間で不一致 [B] — [Digital Trends](https://www.digitaltrends.com/social-media/xs-creator-payouts-are-changing-and-original-content-is-the-new-currency/); [The Next Web](https://thenextweb.com/news/x-original-content-rewards-program-revenue-sharing-ends)

#### (i) モバイルアプリ / Chrome拡張 / VS Code拡張
- RevenueCat「State of Subscription Apps 2026」: ローンチ1年後の月間収益は全カテゴリ横断の代表値で約$72（検索要約では「average」と表記、中央値か平均かは原文未確認）、中央50%は$16〜$429、上位10%は$2,500以上。月$1,000の経常収益に達した新規アプリは2024年の19%から2025年は17%へ低下 [B] — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/); [RevenueCat insights](https://www.revenuecat.com/sosa-26-insights); [PPC Land](https://ppc.land/the-app-middle-class-is-dying-and-revenuecats-data-shows-exactly-how-fast/)
- Chrome Web Storeの拡張は2026年3月末で178,299本（2026年Q1の市場レポート、検索要約経由で出典はKonabayevかExStatsのいずれか）。ストア内決済は2020年9月に廃止済みで自前のチェックアウトが必要 [C] — [Konabayev](https://konabayev.com/blog/extension-monetization-statistics-2026/); [ExStats](https://www.linkedin.com/company/exstats); [BigIdeasDB](https://bigideasdb.com/how-to-monetize-a-chrome-extension)
- 有料拡張のローンチ例: ユーザー90人、10日で販売2件 [C] — [ExtensionBooster](https://extensionbooster.net/blog/chrome-extension-first-sale-solo-dev-revenue-guide.md)

#### (j) オープンソース + GitHub Sponsors
- GitHub Sponsorsの累計支援額は2026年7月に$100Mを突破。7万超のメンテナー・組織を28万超のスポンサーが支援（2019年からの累計）[B] — [GitHub Blog](https://github.blog/open-source/maintainers/100-million-for-open-source-a-milestone-built-by-the-community/); [GitHub Blog 日本語](https://github.blog/jp/2026-07-21-100-million-for-open-source-a-milestone-built-by-the-community/); [Help Net Security](https://www.helpnetsecurity.com/2026/07/21/open-source-github-sponsors-100-million/)
- 「中央値月$450」という調査値は商用ブログの自己選択サンプル517人で方法論非開示 [C] — [earnifyhub](https://earnifyhub.com/blog/github-sponsors-vs-patreon-developers)

#### (k) フリーランス/ギグ市場、バグバウンティ、OSSバウンティ
- クラウドワークスのAI活用ポリシーはAI利用自体を禁止せず透明性を条件とする。案件ごとに「AI使用禁止」「要申告」などの条件が付く [C] — [hashout](https://hashout.jp/ai/11938/); [atsoho](https://atsoho.com/blog/business-ai-side-job)
- ココナラは2023年12月に出品における生成AIガイドラインに言及、2026年7月にAI関連カテゴリを新設 [B] — [ココナラ news/919](https://coconala.com/news/919); [ココナラ news/1354](https://coconala.com/news/1354)
- Upworkは完全自動のボットや、人間が「送信」を押さない提案ツールを禁止しているという第三者ベンダーの記述（公式規約は未確認）[C] — [GigRadar](https://gigradar.io/blog/upwork-auto-bidding-bot)
- FiverrはAI利用者に「AI生成コンテンツに関するコミュニティ基準」の遵守を求める [B] — [Fiverr Help](https://help.fiverr.com/hc/en-us/articles/34998793899665)
- Algoraの公開バウンティはエージェントで飽和: 新規バウンティに数時間で8〜158件の競合PR、$50の課題に98コメント・249PR。約$20分のClaudeトークンで48時間・80課題を走査してマージ成功ゼロという報告（2026年5月）[C] — [DEV: 1,500 GitHub bounties scanned](https://dev.to/dyclgtm/i-scanned-1500-github-bounties-with-an-ai-agent-the-public-bounty-market-is-broken-in-2026-33pg); [clawdbytes 2026-05-17](https://clawdbytes.pages.dev/article/2026-05-17-i-tried-to-make-claude-make-me-money-on-open-source-bounties.html)

#### (l) エージェント間コマース / 有料MCPサーバー / x402 / エージェントマーケット
- x402はCoinbaseの2026年4月開示で約1億6,500万トランザクション・約6万9,000のアクティブエージェント、累計約$50M。ただし自己申告の集計値で、取引量は少数の高トラフィックサービスに集中 [C] — [DEV: paid MCP server wave](https://dev.to/kirothebot/the-paid-mcp-server-wave-why-x402-is-the-missing-money-layer-ja4)
- 個別ビルダーの実績: 一律$0.005で公開した金融MCPサーバーは6週間売上$0、外部からの支払いは2026-06-03の$0.01が1件。MCPサーバー全体で収益化されているのは5%未満。Coinbaseのx402 Bazaarは30日間有料コールがないと掲載を外す [C] — [DEV: state of MCP monetization 2026](https://dev.to/kirothebot/the-state-of-mcp-monetization-in-2026-where-builders-actually-get-paid-34k9); [DEV: x402 production](https://dev.to/marketoracle/i-tried-monetizing-my-mcp-server-with-x402-production-needs-more-than-npm-install-210d)
- **Apify Store（追加候補）**: Apifyの手数料は収益の20%で、収益ゼロなら請求なし。支払いは「収益 − 手数料 − プラットフォーム利用コスト」。pay-per-eventは利用コストが価格を上回るとそのActorの利益が負になりうる [A] — [apify-docs: monetizing](https://github.com/apify/apify-docs/blob/master/sources/platform/actors/monetizing/index.mdx)
- Apifyの支払いは毎月11日に請求書を自動生成、最低額はPayPal/Wiseで$20・その他$100。レンタル型は2026-04-01に新規不可、2026-10-01に完全廃止 [B] — [Apify Help: developer payouts](https://help.apify.com/en/articles/10057167-how-developer-payouts-work); [Apify Blog](https://blog.apify.com/migrating-to-pay-per-event-pricing/)
- Apifyの個人実績: 韓国サイト向けスクレイパー13本でpay-per-event有効化3日後（2026-03-16）に利益$14.12・マージン70.2%、初日約$10の後は1日$1〜2。別の開発者は2週間で10本公開し利用者約38人・実行約400回。別の開発者は初Actor公開3か月で利用者64人・月$200 [C] — [DEV: 13 Korean scrapers](https://dev.to/sessionzero_ai/2000-runs-in-3-days-real-revenue-data-from-launching-13-korean-scrapers-on-apify-211h); [DEV: 10 scrapers in 2 weeks](https://dev.to/agenthustler/i-published-10-web-scrapers-on-apify-in-2-weeks-heres-what-actually-happened-540h); [DEV: 3 months first actor](https://dev.to/boo_n/3-months-shipping-my-first-apify-actor-64-users-200mo-and-everything-i-got-wrong-52i7)
- Apify自身は「最も成功した独立クリエイターはMRR $10,000超」と述べるが氏名・数値は非公開。独立開発者への累計支払いは$4M超（いずれも古い資料）[B/C] — [Apify Help: actor monetization](https://help.apify.com/en/articles/8684010-how-does-actor-monetization-work); [Apify partners](https://apify.com/partners/actor-developers)

#### (m) プリントオンデマンド / ストック素材
- Adobe Stockは生成AI素材を受け付けるが、提出時にAI生成の申告が必須で、埋め込み文字・透かし・モデルの不整合は不可。報道的な出来事を示唆するタイトルは禁止 [B] — [Adobe Stock: generative AI guidelines](https://helpx.adobe.com/stock/contributor/submit-your-content/submit-generative-ai-content/generative-ai-photo-submission-guidelines.html)

#### (n) データ商品・有料データセット/レポート
- 本調査で信頼できる収益データは得られなかった（Gaps参照）。最も近い実測は上記Apify Storeの数値。

### Inferences
以下は上の事実と一般的な仕様知識にもとづく評価であり、出典付きの事実ではない。「人間必須」は本人確認・口座・規約同意・審査申請など、エージェントに委ねられない、または委ねるべきでない工程。

| モデル | 定常作業のうちエージェントが担える割合 | 人間必須の工程 | 既存の集客への依存 | 規約/BANリスク | 数値フィードバックの取得 | 総合 |
|---|---|---|---|---|---|---|
| (a) SEO記事+アフィリ | 高（執筆・デプロイ） | ASP/AdSense登録と審査、特商法不要だが広告表記 | 検索に全面依存 | 高（scaled content abuse、ASP規約） | Search Consoleは可、ASP成果は管理画面中心 | 低 |
| (b) 無料ツール/pSEO | 高 | AdSense審査、ドメイン取得 | 検索依存だが操作型はAI要約で代替されにくい | 中（薄い量産ページは(a)と同じ扱い） | 可 | 中〜高 |
| (c) マイクロSaaS/有料API | 中〜高（開発は可、サポートが残る） | Stripe/MoRのKYC、特商法ページ、障害・返金対応 | 高い | 低 | 高（Stripe/Polar API） | 中 |
| (d) デジタル商品（MoR経由） | 高（作成・出品・価格変更までAPI可） | アカウント開設、本人確認、支払先設定 | 高い（マーケット内流入は弱い） | 低〜中 | 高（Gumroad/Polar API） | 中〜高 |
| (e) KDP | 中（原稿は可、入稿は手動UI） | アカウント、税務情報、入稿、AI申告 | Amazon内検索に依存 | 高（停止事例、1日上限） | 低（公開APIなしと推定） | 低 |
| (f) YouTube/TikTok | 中 | チャンネル、収益化審査 | アルゴリズム依存 | 高（inauthentic content） | 中（YouTube APIは可と推定） | 低 |
| (g) ニュースレター | 高（執筆・配信） | アカウント、決済設定 | 極めて高い（購読者ゼロから） | 低 | 中 | 低 |
| (h) X収益分配 | 中 | アカウント、参加申請 | 極めて高い（認証フォロワー500人） | 高（独自性審査、自動投稿） | 低 | 低 |
| (i) アプリ/拡張 | 中〜高 | 開発者登録、ストア審査、決済の自前実装 | ストア内検索あり | 中 | 中 | 中 |
| (j) OSS+Sponsors | 高（開発） | Sponsors登録・税務情報 | 極めて高い | 低 | 中 | 低 |
| (k) ギグ/バウンティ | 中 | 本人確認、受発注のやり取り、納品責任 | 市場内にあり | 高（自動応募禁止、AI申告） | 低 | 低 |
| (l) x402/有料MCP | 高 | ウォレット、KYC | 需要が実証されていない | 低 | 高 | 低（現状） |
| (l') Apify Store | 高 | アカウント、支払先設定 | 低（ストア内検索・API利用者） | 中（対象サイトの規約・法務） | 高（収益分析あり） | 高 |
| (m) POD/ストック | 中 | アカウント、税務情報、審査 | 市場内にあり | 中 | 低 | 低 |
| (n) データ商品 | 高 | アカウント | 高い | 中（データの権利） | 中 | 不明 |

- 初収益までの時間の実測は少ない。観測できたのはApify（有料化から数日で$10前後、3か月で月$200）、無料ツールサイト（月$90）、AIブログ（1か月で31ユーザー・収益なし）、Andon Labs（77時間で15社合計12件）。数日〜数週間で最初の数ドル、数か月で月数千〜数万円がせいぜいの現実的レンジと読める。
- 「エージェントが自律的にやれること」と「売れること」は独立している。Andon Labsの実験で売上を生んだ唯一の経路が有料広告だったことは、エージェントが商品を作れても無償の集客経路を短期間で作れないことを示唆する。
- 起業コストは多くのモデルで小さい（ドメイン年額、MoR手数料、Claude利用料）と考えられるが、本調査で料金を一次確認できたのはPolar（Starter 5% + 50¢）とApify（20%）のみ。

### Gaps
- (n) データ商品、TikTok Creator Rewards Program（日本での要件）、Etsy/SUZURI等のPOD、Kaggle/Hugging Face等のデータ販売は、検索予算切れで未調査。
- curlのバグバウンティ終了やHackerOneでのAI生成レポート問題は検索できず、バウンティ系の締め付けは Algora の個人報告のみ。
- Brain / Tips / STORES / BASE / BOOTH の収益分布、手数料、AI生成物の扱いは未確認。
- 日本の個人による「AI全自動Kindle」「AI全自動note」の検証可能な収益実績は見つからなかった。見つかるのは規約・リスク解説か、宣伝色の強い有料記事。
- Gumroadの手数料率、Stripe Japanの決済手数料、X Premiumの料金は本調査で一次確認していない。
- Indie Hackersの「5,079社のStripe検証済みスタートアップ分析」は本文を開けず未反映 — [該当投稿](https://www.indiehackers.com/post/i-analyzed-5-079-stripe-verified-startups-f0f6bd053f)

## 2. GoogleはAI生成コンテンツサイトを2025〜2026年にどう扱ったか。新規ドメインのSEOアフィリエイトはまだ成立するか

### Takeaway
GoogleはAI利用そのものではなく「大量生産で順位操作を狙う」行為を処罰対象とし、2026年は3月・8月・9月と立て続けにスパムアップデートを実施した。AI量産サイトは「数か月伸びてから崩れる」パターンが繰り返し観測され、さらにAI Overviewsが1位のクリック率を58%削っているため、新規ドメインの記事量産型アフィリエイトは期待値が低い。

### Cited Findings
- 「scaled content abuse（大量生成コンテンツの不正使用）」は順位操作を主目的に大量のページを作る行為を対象とし、AIでの執筆自体は禁じない。ポリシーは2024年3月に明文化、2026-09-24開始の9月スパムアップデートも対象ポリシーに含む [B] — [PPC Land](https://ppc.land/scaled-content-abuse/); [CMSWire](https://www.cmswire.com/digital-experience/googles-new-ai-spam-detector-judges-networks-not-pages-high-ai-sites-are-already-slipping/)
- 2026年3月にはスパムアップデートとコアアップデートが24時間以内に連続して展開された [C] — [ThePubLive](https://www.thepublive.com/blog/google/google-fired-twice-in-24-hours-what-the-march-2026-spam-core-update-means-for-seo-aeo-and-llmo-11264463-11435131)
- 2026年8月のスパムアップデートはSE Rankingのデータで20業種にわたる大幅な順位変動。被害サイトは大量生産ページへの依存が共通点という分析（検索要約経由で、論者がGSQiか別の解説者かは未特定）[B] — [Search Engine Land](https://searchengineland.com/google-august-2026-spam-update-ranking-impact-485980); [GSQi case studies](https://gsqi.com/marketing-blog/august-2026-google-spam-update-case-studies/)
- Ahrefsの331,000ページ調査: AI比率が低〜中程度のページは、高い・非常に高いページの2〜3倍のオーガニック表示回数。一方でAI比率が高いコンテンツに急激な表示減は観測されなかった。Ahrefsは「AI依存の強いサイトはもともと新しいか権威が低い傾向がある可能性」を注記 [B] — [Ahrefs: Google Doesn't Punish AI Content](https://ahrefs.com/blog/google-doesnt-punish-ai-content/)
- Lily Rayの220超サイト調査（2026年5月）は、新規ページ急増→短期の流入急増→急落というブーム・バスト型を報告。下落はAI支援コンテンツを公開した領域から始まる [B] — [Lily Ray Substack](https://lilyraynyc.substack.com/p/it-works-until-it-doesnt-ai-content-risks)
- Search Engine Land（Tim Kraft）の実験: AI生成コンテンツ・公開データ・攻撃的SEOで作った低品質アフィリエイトサイト3つは当初流入を獲得。記事題は「Googleのスパムアップデート対AIアフィリエイトサイト」 [B] — [Search Engine Land](https://searchengineland.com/google-spam-update-ai-affiliate-sites-seo-experiment-470168)
- Search Engine Land / SE Rankingの長期実験: 新規ドメイン20個に各100本の完全AI生成記事（ロングテール狙い）を載せ16か月追跡、2026年3月に追試 [B] — [Search Engine Land](https://searchengineland.com/ai-generated-content-google-search-experiment-437743)
- AI Overviews: Ahrefsが30万キーワードで2023年12月と2025年12月を比較し、AI Overviews表示時の1位のCTRは58%低下（2025年4月版の分析では34.5%）。2位は約半減、10位でも約20%減。Seer Interactive（49.4〜65.2%減）、Authoritas（47.5%減）など他調査も同傾向 [B] — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/); [Business Wire 2026-05-18](https://www.businesswire.com/news/home/20260518322756/en/)
- フランスでのAI Overviews展開3か月後、対照群の増加を差し引いた純効果はCTR −24.4% [B] — [Ahrefs](https://ahrefs.com/blog/ai-overviews-ctr-france/)
- Semrushの集計では、2022年から2026年にかけて100のブログの流入中央値は85%減（AI特化ではなくブログ全般）[B] — [GIGAZINE 2026-07-06](https://gigazine.net/gsc_news/en/20260706-great-blog-collapse-google-ai)
- Google自身が2024年に主張した「低品質コンテンツ45%削減」は自社評価で、方法論の公開も外部監査もない [C] — [Neil Patel](https://neilpatel.com/marketing-stats/how-does-google-treat-ai-generated-content/)

### Inferences
- 新規ドメインで情報記事を量産するアフィリエイトは、(1) インデックスと初期流入が遅い、(2) 伸びても数か月でスパム判定のリスクがある、(3) 上位を取ってもAI Overviewsでクリックが半減以下、の三重苦。エージェントは量産が得意だが、まさにその量産が処罰対象の中心にある。
- 相対的に残る余地は、AI要約で代替しにくい「操作して結果を得るページ」（計算機、変換、ジェネレーター、独自データの検索UI）と、購入直前のクエリ。ただし薄いテンプレートページを大量に生成すれば同じポリシーに抵触する。
- Ahrefsの「急落は観測されず」とLily Rayの「22%が75%以上喪失」は一見矛盾するが、前者はページ単位の表示回数、後者はAI量産ツールの顧客と公表されたサイト単位の推移であり、サンプルと指標が違う。量産を事業の中核に据えたサイトほど危険、と読むのが整合的。

### Gaps
- SE Rankingの20ドメイン16か月実験と、Tim Kraftの3サイト実験の最終的な流入・収益の数値は本文を開けず未取得。
- 「2026年5月にスパムポリシーがAI回答まで拡張され、6月アップデートが最初の執行」という記述が検索要約に出たが、出典を特定できなかった。
- Google AI Modeの流入影響、日本語検索でのAI OverviewsのCTR影響に関する定量データは得られなかった。
- 「2026年1月に60記事公開、2月時点でインデックス6件」という日本の公開実験が検索要約に出たが、どの記事か特定できなかった。

## 3. 販売プラットフォームの公式API（商品作成・出品・売上読み出し）と Merchant of Record の対応状況

### Takeaway
商品作成から売上読み出しまで公式APIで完結することを一次資料で確認できたのは Gumroad、Polar、Stripe の3つ。Lemon Squeezyは商品作成がダッシュボード必須。日本の個人が消費税処理ごと任せられるMoRとして確認できたのは Gumroad と Polar（日本への支払い可）で、Stripe Managed Paymentsは日本の販売者も対象だが日本国内向けデジタル販売の間接税は対象外。

### Cited Findings
- **Gumroad**: `POST /v2/products` で商品を作成でき、`draft=true` を渡さなければ即公開。メール未確認や支払方法未設定で公開が阻まれると下書き保存され、後で `PUT /v2/products/:id/enable` で公開。`edit_products` か `account` スコープが必要。種別は digital / course / ebook / membership / bundle など。ファイル添付、カバー画像（`POST /v2/products/:id/covers`）、カスタムHTML（PUTは1トークンあたり毎分30回）もAPI対応 [A] — [antiwork/gumroad Products.tsx](https://github.com/antiwork/gumroad/blob/main/app/javascript/components/ApiDocumentation/Endpoints/Products.tsx)
- Gumroadの売上読み出しは `GET /v2/sales`（`view_sales` スコープ、日付・商品・メールで絞り込み、1ページ100件）[A] — [antiwork/gumroad Sales.tsx](https://github.com/antiwork/gumroad/blob/main/app/javascript/components/ApiDocumentation/Endpoints/Sales.tsx)
- Gumroadは公式MCPサーバー（`https://gumroad.com/claude/v1/mcp`）を運営し、Claudeのコネクタディレクトリに掲載。商品一覧・下書き作成・編集・ファイル追加（公開リンク経由、1ファイル250MBまで）・公開/非公開・売上と支払いの読み出しが可能。返金、支払先の変更、メールの送信・予約、商品の削除は不可。公開にはメール確認と支払設定が必要 [A] — [Gumroad help: connect AI assistants](https://github.com/antiwork/gumroad/blob/main/app/views/help_center/articles/contents/_355-connect-ai-assistants-to-gumroad.html.erb)
- Gumroadは全販売でMerchant of Recordとして世界中の売上税の徴収と納付を自動処理する [A] — [Gumroad help: sales tax](https://github.com/antiwork/gumroad/blob/main/app/views/help_center/articles/contents/_121-sales-tax-on-gumroad.html.erb)
- 注意: Gumroadドキュメントの第三者ミラーには「商品作成エンドポイントは未実装で404を返す」という記述が残り、2026年の第三者記事にも「全機能を公開する POST はない」とある。上記リポジトリの現行ドキュメントと食い違う — [Mintlify mirror](https://www.mintlify.com/antiwork/gumroad/api/products/create); [DEV: SKU creation via CDP](https://dev.to/snake_sun/gumroad-sku-creation-via-cdp-from-markdown-to-live-in-90-seconds-47nc)
- **Polar**: MCPサーバーが119のAPI操作を呼べる。`products_create`（`POST /v1/products/`）、`checkout_links_create`、`benefits_create`（ライセンスキー、ファイルDL等）、`orders_list`（`GET /v1/orders/`）を含む。同名のCLIコマンドもある。読み取り専用モードあり。ファイルのアップロードはMCP不可でAPI/SDK経由、残高・支払い・税・審査はダッシュボード専用 [A] — [polarsource/polar mcp-operations](https://github.com/polarsource/polar/blob/main/docs/agents/mcp-operations.mdx)
- PolarはMoRとして全販売国の売上税の責任を負う。支払いはStripe Connect Express経由で、対象国に**日本を含む**。自国でStripe Paymentsが使える必要はない [A] — [Polar supported countries](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/supported-countries.mdx)
- Polarの料金: Starterは月額無料で1取引5% + 50¢、Proは月$20で3.8% + 40¢（月間売上約$1,379で損益分岐）。米国外発行カードには国際決済手数料、支払いごとの手数料、越境送金手数料が別途 [A] — [Polar fees](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/fees.mdx); [Polar payouts](https://github.com/polarsource/polar/blob/main/docs/features/finance/payouts.mdx)
- Polarの販売開始条件: 商品1つ、チェックアウト設定、所有者のStripe Identityによる本人確認、支払口座、30文字以上の商品説明、到達可能なWebサイト、確認済みサポートメール。提出後に自動審査（1〜2分）、不通過なら異議申立て。2026-05-12以降に作成した組織は入金に7日間の保留 [A] — [Polar review checklist](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/review-checklist.mdx); [Polar account reviews](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/account-reviews.mdx)
- **Lemon Squeezy**: 公式JS SDKの関数一覧に商品は `listProducts` / `getProduct` のみで作成関数がない。`createCheckout`、`listOrders`、`createWebhook` はある [A] — [lmsqueezy/lemonsqueezy.js](https://github.com/lmsqueezy/lemonsqueezy.js)
- 第三者のMCPサーバー文書は「Lemon SqueezyはREST APIでの商品・バリアント作成を認めず、ダッシュボードで作成が必要」と明記 [C] — [Glama](https://glama.ai/mcp/servers/q72ui4asdw)
- **Stripe**: `/v1/products`、`/v1/prices`、`/v1/payment_links`、`/v1/checkout/sessions` にPOSTがあり商品からリンクまで作成可能。`/v1/balance_transactions` はGETで読み出し [A] — [stripe/openapi](https://github.com/stripe/openapi)
- Stripe Managed Payments（StripeのMoR）は販売者所在地37か国が対象で日本を含むと第三者資料が記す。対象はデジタル商品、対応はCheckoutとPayment Linksのみ [B/C] — [Stripe docs: eligibility](https://docs.stripe.com/payments/managed-payments/eligibility); [Freemius](https://freemius.com/blog/stripe-merchant-of-record/)
- Stripeの税務対応ページによると、Managed Paymentsは対応国での国内デジタル販売の間接税を扱うが、**日本・メキシコ・シンガポールは例外**。その場合もStripeは決済・不正防止・紛争・顧客サポートのMoRとして機能する [B] — [Stripe docs: tax coverage](https://docs.stripe.com/payments/managed-payments/tax-coverage)
- **KDP**: ヘルプは本棚からの手動アップロード手順のみを示し、公開アップロードAPIへの言及はない [B] — [KDP help](https://kdp.amazon.com/help/topic/G200641240)
- **BOOTH**: 見つかったのは非公式SDK（商品の一覧・詳細取得の例）のみ。2026-06-22にピクシブのサービス共通利用規約が改定され、禁止行為の条項の文言が変わった [B/C] — [BOOTH announcements/949](https://booth.pm/announcements/949); [非公式SDK](https://github.com/thisoverride/Booth.pm)
- **note**: エイベックス松浦会長がAIにnoteのアカウント作成と記事投稿を任せ1週間で4本投稿したと報じられた（自動投稿が技術的に可能な例）[B] — [ASCII](https://weekly.ascii.jp/elem/000/004/428/4428230/)
- **Zenn / Qiita**（集客用）: Zenn CLIとQiita CLIはいずれも公式提供で、ローカル環境から記事の執筆・プレビュー・投稿ができる。Qiita CLIの利用は利用規約とコミュニティガイドラインへの同意が前提 [A] — [zenn-dev/zenn-editor](https://github.com/zenn-dev/zenn-editor); [increments/qiita-cli](https://github.com/increments/qiita-cli)
- **Apify**: 収益・コスト・利益の推移を確認できる分析機能がある [A] — [apify-docs: monetizing](https://github.com/apify/apify-docs/blob/master/sources/platform/actors/monetizing/index.mdx)

### Inferences
- 「商品作成→公開→売上読み出し」をエージェントが閉ループで回せるのは Gumroad（API + 公式MCP）と Polar（API + MCP + CLI）。どちらも人間が一度だけ行う工程は、アカウント開設、本人確認、支払口座の接続、（Polarは）審査提出。
- Polarは返金・残高・支払い・税の操作をダッシュボード専用にしており、Gumroadのコネクタも返金・支払先変更・メール送信を除外している。金銭の出口と顧客への一斉連絡は人間に残す設計で、エージェント運用の安全境界として都合がよい。
- 日本国内の買い手を主対象にする場合、Stripe Managed Paymentsでは消費税処理が販売者に残る。海外の買い手が中心ならMoR（Gumroad / Polar）で税務の手間を最小化できる。
- note / BOOTH / Brain / Tips / KDP は公式の出品APIが確認できず、ブラウザ自動操作に頼ることになる。規約違反とアカウント停止のリスクを負う構成になる。

### Gaps
- note、Brain、Tips、STORES、BASE、Shopify、Etsyの公式APIの有無と、各社がMoRか（販売者が売主か）は本調査で一次確認できなかった。Shopify Admin APIやEtsy Open APIに出品系エンドポイントがあるというのは一般知識であり未検証。
- Stripe Managed Paymentsの対象国リスト（日本を含むか）はStripe公式ページの本文で確認できていない。
- 海外MoR経由の売上が、日本の個人の消費税上どう扱われるか（MoRへの役務提供として国外取引になるか等）は税理士確認が必要。本調査では出典を得ていない。
- Gumroadの商品作成APIは、現行リポジトリのドキュメントと第三者ミラーで記述が食い違うため、実アカウントでの試験呼び出しが必要。

## 4. インディーハッカーの中央値データ（$0の割合、中央値MRR、各プラットフォームの収益分布）

### Takeaway
データ源によらず「約半数が収益ゼロ、収益がある層の中央値は月$70〜$170、上位1%が売上の大半」という形が一致する。ただし数値の多くは第三者のスクレイピングやモデル推定で、同一ベンダー内でも中央値が$7〜$145と食い違うため、桁の目安としてのみ使える。

### Cited Findings
- Indie Hackers掲載の全10,150プロダクト（2026-09-04時点）のうち、対象30日間に収益があったのは4,987。収益があった層の中央値は$169、上位1%が全収益の76.1%を占めた [B/C] — [TechStartups 2026-09-28](https://techstartups.com/2026/09/28/what-percentage-of-indie-hacker-products-make-100k-in-arr/)
- 以前のIndie Hackersスクレイピング分析では54%超が収益ゼロ（2026年より前）[C] — [Changelog](https://changelog.com/news/9llJ)
- コミュニティ調査の概算: 活動中のインディーハッカーの50%が月$1K未満、20%が$1K〜$10K、10%が$10K〜$100K、5%未満が$100K超 [C] — [BetterLaunch](https://www.betterlaunch.co/blog/indie-hacker)
- TrustMRR: 15,000超のスタートアップのうち収益$0超は6,000超、収益がある層の中央値MRRは$139 [C] — [BigIdeasDB](https://bigideasdb.com/indie-hackers-alternative)
- TrustMRRの2026年7月時点分析: 8,699社中3,787社に収益、中央値MRR $145、平均は$4,298 [C] — [BigIdeasDB](https://bigideasdb.com/state-of-indie-saas-revenue-2026); [MEAN CEO](https://blog.mean.ceo/micro-saas-revenue-statistics/)
- Gumroad: 44%の商品が売上$0、モデル推定の中央値月$72、月$1,000超は5%未満（推定値である旨の注記付き）[C] — [InsightRaider](https://insightraider.com/en/state-of-gumroad-2026); [InsightRaider dataset](https://insightraider.com/en/data/gumroad-statistics-2026)
- サブスクアプリ: 1年後の月間収益は約$72、中央50%が$16〜$429、月$1,000到達は新規アプリの17%（2025年）[B] — [RevenueCat](https://www.revenuecat.com/sosa-26-insights)
- 自費出版: 約44%が月$100以下（Written Word Media 2025、n=1,346）[B/C] — [Written Word Media](https://www.writtenwordmedia.com/2025-author-survey/)
- ニュースレター: 無料→有料転換の中央値0.62% [B] — [beehiiv](https://www.beehiiv.com/blog/the-state-of-paid-newsletters-2026)
- vibe coding基盤上の決済導入済み事業でMRRがあるのは7.6% [C] — [BigIdeasDB](https://bigideasdb.com/vibe-coding-statistics-2026)
- 自律エージェント運営: 15事業すべて赤字、合計売上$825.91 [B] — [IEEE Spectrum](https://spectrum.ieee.org/andon-labs-agentic-ai-businesses)

### Inferences
- Indie Hackersは10,150中4,987に収益なので約51%が対象期間に$0、TrustMRRの7月分析は8,699中3,787に収益なので約56%が$0（いずれも当方の計算）。全体の中央値はどちらも実質$0。
- 「収益がある層の中央値」が月$70〜$170に収まるのは、SaaS・デジタル商品・アプリで共通。日本円で月1万〜2.5万円程度が「売れた側の真ん中」であり、Claudeの利用料を引くと損益分岐付近になる。
- GitHub Sponsorsは累計$100Mを7万超の受け手で割ると1受け手あたり累計約$1,400（当方の計算、2019年からの合計）で、大半は生活費の足しにもならない水準と推定される。
- 上位1%が76%を取る分布では、平均値や成功事例は意思決定の役に立たない。複数の小さな試行を安く回し、反応があったものだけ残す運用が分布に合う。

### Gaps
- TrustMRR自身が公表した集計値は見つからず、すべて第三者（BigIdeasDB）の再集計。
- Gumroad公式のクリエイター収益分布、KDP公式の印税分布、YouTubeの顔出しなしチャンネルの収益化到達率は、公式・監査済みデータが存在しない、または見つからなかった。
- BigIdeasDBの中央値が文書によって$7、$136、$145と異なる理由は確認できていない。

## 5. 日本在住の個人が入金を受けるための「人間にしかできない」前提条件

### Takeaway
アカウント開設・本人確認・口座接続・税務申告・特商法表示の責任は名義人本人に残り、エージェントに委ねられない。会社員の副業所得20万円以下は所得税の確定申告が原則不要だが住民税の申告は必要で、Stripeを直接使うなら特商法ページが必須、インボイスの2割特例は個人では2026年分の申告が最後になる。

### Cited Findings
- 会社員の副業所得（収入 − 必要経費）が年20万円以下なら所得税の確定申告は原則不要。ただし住民税の申告は必要で、医療費控除や還付を受ける場合は確定申告が要る。継続的な受注は雑所得か事業所得かの区分が問題になり、事業所得なら青色申告を選べる可能性がある [B] — [freee](https://www.freee.co.jp/personal-business/guide/articles/6247/); [freee](https://www.freee.co.jp/personal-business/guide/articles/8924/)
- Stripe（日本）: 特定商取引法に基づく表記ページの表示が必要。消費者向けでなく同法の適用外でも、割賦販売法上の制約からStripeで決済を受ける事業者は同じ情報の掲示が求められる。担当者の氏名・生年月日・住所・電話番号を提出し、自動確認できない場合は政府発行の写真付き身分証や住所証明の追加提出がある [B] — [Stripe Support: 特商法表記](https://support.stripe.com/questions/how-to-create-and-display-a-commerce-disclosure-page?locale=ja-JP); [Stripe Support: 日本のユーザー向けガイド](https://support.stripe.com/questions/getting-started-with-stripe-a-guide-for-users-in-japan?locale=ja-JP)
- 特商法の表示義務は個人事業主でも通信販売を継続的に行えば免れない。通販規制の対象は法人・個人を問わず「営利目的で反復継続して取引する者」[B] — [マネーフォワード](https://biz.moneyforward.com/tax_return/basic/79606/); [内閣府 消費者委員会資料](https://www.cao.go.jp/consumer/kabusoshiki/digital/doc/007_220620_siryou1.pdf)
- noteのヘルプは、特商法上の「販売業者」に該当する場合以外は住所・電話番号を掲載する必要はないとする [B] — [noteヘルプ](https://www.help-note.com/hc/ja/articles/360008947533-特商法の表示について)
- インボイス制度の2割特例は2026年9月30日を含む課税期間で終了し、令和8年度税制改正大綱で延長されず3割特例に移行。個人事業主は2026年分の確定申告（期限2027年3月）まで2割特例を使える [B] — [マネーフォワード](https://biz.moneyforward.com/blog/56228/); [創業手帳](https://sogyotecho.jp/invoice-2wari-itumade/)
- 消費税のプラットフォーム課税（2025-04-01開始）は、国外事業者がデジタルプラットフォームを介して行う消費者向け電気通信利用役務の提供が対象で、国内事業者の提供は対象外。2024-12-06時点の指定はApp Store、AWS Marketplace、Google Play、ニンテンドーeショップの4事業者 [B] — [国税庁タックスアンサー No.6568](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6568.htm); [国税庁タックスアンサー No.6118](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6118.htm); [税務通信](https://www.zeiken.co.jp/zeimutusin/article/no3835/TA00038351601.html)
- Polarで販売を始めるには、組織所有者がStripe Identityの本人確認を通し、Stripe Connect Expressの支払口座を接続する必要がある。日本は支払対象国 [A] — [Polar review checklist](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/review-checklist.mdx); [Polar supported countries](https://github.com/polarsource/polar/blob/main/docs/merchant-of-record/supported-countries.mdx)
- Gumroadで商品を公開するには、確認済みメールアドレスと支払い設定が必要 [A] — [Gumroad help](https://github.com/antiwork/gumroad/blob/main/app/views/help_center/articles/contents/_355-connect-ai-assistants-to-gumroad.html.erb)
- Apifyの支払い受取はPayPal / Wiseで最低$20、その他の方法で最低$100 [B] — [Apify Help](https://help.apify.com/en/articles/10057167-how-developer-payouts-work)
- A8.netは累計広告主数約26,000社以上の国内最大級ASP（2025年6月時点）[C] — [お名前.com](https://www.onamae.com/business/article/305190/)

### Inferences
- 人間が一度だけ行う工程: (1) 販売基盤のアカウント開設と規約同意、(2) 本人確認書類の提出、(3) 銀行口座/PayPal/Wiseの接続、(4) ドメイン取得とサポート用メールの用意、(5) Stripe直販なら特商法ページの内容確定。人間が継続的に行う工程: (6) 年次の確定申告と住民税申告、(7) 返金・紛争・規約違反通知への最終判断、(8) AI生成物の申告が要る場面での申告内容の責任。
- MoR（Gumroad / Polar）経由なら買い手に対する売主はMoRになるため、自前の特商法ページの負担が軽くなる可能性が高い。ただし日本法上の整理は確認できておらず、国内の買い手に継続販売するなら確認が要る。
- 免税事業者（課税売上1,000万円以下）のままであれば消費税の申告は不要という一般則を前提にすると、副業規模ではインボイス登録を急ぐ理由は薄い。BtoB販売で買い手からインボイスを求められる場合だけ論点になる（一般知識にもとづく推定）。

### Gaps
- 国税庁の一次ページでの20万円ルール、開業届の提出期限、雑所得と事業所得の区分基準（帳簿保存と300万円の目安）は検索予算切れで直接確認できなかった。上記はfreee等の解説経由。
- A8.net・もしもアフィリエイトの審査基準とAI生成記事の扱い、Amazonアソシエイトの「180日以内に3件の販売」という審査条件は出典を得られなかった。
- 特商法で個人が住所・電話番号を「請求があれば遅滞なく開示」の形で省略できる条件（消費者庁の運用）は一次資料で確認できていない。
- 勤務先の副業規定、Claude等のAIサービス利用規約上の商用利用条件は本調査の範囲外。

## 6. (1) 定常作業の90%超をエージェントが担える (2) 既存の集客に依存しない (3) BAN/規約リスクが低い (4) プログラムで読める指標がある — を最もよく満たすモデルの順位

### Takeaway
4条件を同時に満たすのは「Apify Storeの従量課金ツール」「Polar / Gumroad で売る開発者向けデジタル商品・小型ツール」「操作型の無料Webツール＋有料版への導線」の3つで、互いに組み合わせられる。ただし15の自律エージェント事業が全滅した実測があり、どれも期待値は小さい前提で、安く複数を試す設計が妥当。

### Cited Findings
- 条件(2)の実測: Apify Storeは公開直後から利用が発生（3日で実行2,000回超という題の報告、有料化3日で利益$14.12、3か月で利用者64人・月$200）[C] — [DEV: 13 Korean scrapers](https://dev.to/sessionzero_ai/2000-runs-in-3-days-real-revenue-data-from-launching-13-korean-scrapers-on-apify-211h); [DEV: 3 months first actor](https://dev.to/boo_n/3-months-shipping-my-first-apify-actor-64-users-200mo-and-everything-i-got-wrong-52i7)
- 条件(4)の実測: Apifyは収益・コスト・利益の推移を提供し、手数料20%・収益ゼロなら請求なし [A] — [apify-docs](https://github.com/apify/apify-docs/blob/master/sources/platform/actors/monetizing/index.mdx)
- 条件(1)(4): Polarは商品作成・チェックアウトリンク・注文読み出しをAPI/MCP/CLIで提供、Gumroadは商品作成・公開・売上読み出しをAPIと公式MCPで提供 [A] — [Polar mcp-operations](https://github.com/polarsource/polar/blob/main/docs/agents/mcp-operations.mdx); [Gumroad Products API](https://github.com/antiwork/gumroad/blob/main/app/javascript/components/ApiDocumentation/Endpoints/Products.tsx)
- 条件(3)の逆風: YouTubeのinauthentic content方針（2026-07-16）、Xの独自性審査付き新プログラム（2026-09-08）、noteのAI大量投稿スパム扱い（2026年2月）、Googleのscaled content abuse（2026年3月・8月・9月のアップデート）、KDPの1日上限と停止事例 [B] — [Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/); [X Help](https://help.x.com/en/using-x/original-content-rewards); [atsoho](https://atsoho.com/blog/note-ai-efficiency-sell); [Search Engine Land](https://searchengineland.com/google-august-2026-spam-update-ranking-impact-485980); [Authors Guild](https://authorsguild.org/news/amazon-adds-to-kdp-generative-ai-policy-caps-daily-self-publishing-uploads/)
- 条件(2)の逆風: X新プログラムは認証フォロワー500人と90日50万表示、ニュースレターは有料転換中央値0.62%、Product Huntは事前の支持者なしでは成果が乏しい [B/C] — [Digital Trends](https://www.digitaltrends.com/social-media/xs-creator-payouts-are-changing-and-original-content-is-the-new-currency/); [beehiiv](https://www.beehiiv.com/blog/the-state-of-paid-newsletters-2026); [Indie Hackers](https://www.indiehackers.com/post/what-i-learned-getting-my-first-50-users-from-product-hunt-and-why-the-next-500-feel-impossible-73eac1a6b8)
- エージェント飽和の実測: Algoraの公開バウンティは数時間で8〜158件の競合PR、x402の個別サーバーは6週間で$0.01 [C] — [DEV: bounties](https://dev.to/dyclgtm/i-scanned-1500-github-bounties-with-an-ai-agent-the-public-bounty-market-is-broken-in-2026-33pg); [DEV: MCP monetization](https://dev.to/kirothebot/the-state-of-mcp-monetization-in-2026-where-builders-actually-get-paid-34k9)
- 全体の基準値: 自律エージェントの15事業は77時間で全て赤字 [B] — [IEEE Spectrum](https://spectrum.ieee.org/andon-labs-agentic-ai-businesses)

### Inferences
順位は当方の評価であり、上の事実から導いた推定。

1. **Apify Store の従量課金Actor（スクレイパー/データ取得ツール、(l)と(n)の交点）** — 4条件を最もよく満たす。集客がストア内検索とAPI利用者に内蔵され、公開・更新・収益確認がプログラムで完結し、AIが作ったこと自体は規約上の問題にならない。実測でも数日で最初の収益、3か月で月$200の報告がある。弱点は、対象サイトの利用規約・著作権・個人情報の法務リスク、対象サイトの仕様変更による保守、人気対象の競合、利用コストが価格を上回ると利益が負になる点。日本語・日本のサイト向けは韓国語スクレイパーの例と同じく空白が残っている可能性がある。
2. **開発者向けデジタル商品・小型ツールを Polar か Gumroad で販売（(d)＋(c)の軽量版）** — 条件(1)(3)(4)は満点に近い。条件(2)が弱く、単体では中央値$0。GitHub公開リポジトリ、Zenn/Qiita記事、無料版ツールを入口にして有料版へ誘導する構成が前提になる。Claude Codeスキル/プラグイン単体の販売は相場5〜15ユーロで収益が薄く、単品ではなく成果物込みのパッケージかホスト型アクセスにしないと成立しにくい。
3. **操作型の無料Webツール群（(b)）＋広告/アフィリエイト＋有料版** — 条件(1)(4)を満たし、AI Overviewsに置き換えられにくい。弱点は初収益まで数か月かかること、AdSense審査、薄い量産ページにするとscaled content abuseに該当すること。2の商品の集客装置として使うと相性がよい。
4. **マイクロSaaS / 有料API（(c)）** — 上限は高いが、サポートと障害対応が残り条件(1)を割り込みやすい。1〜3で反応が出た領域に限って拡張する位置づけ。
5. **Chrome拡張 / VS Code拡張（(i)）** — ストア内検索があり条件(2)は中程度。決済は自前実装（Polar/Stripeのライセンスキー）で条件(4)を満たせる。ストア審査が人間工程。
6. **下位（非推奨）**: SEO記事量産アフィリエイト(a)、KDP(e)、顔出しなし動画(f)、X収益分配(h)、note有料記事の量産、公開バウンティ(k)、x402単体(l)、ニュースレター(g)、GitHub Sponsors(j)。理由は順に、スパム処罰とAI Overviews、API不在と停止リスク、inauthentic content、認証フォロワー要件と独自性審査、AIスパム扱い、エージェント飽和、需要不在、購読者ゼロからの出発、同左。

- 組み合わせ案: 1を主軸に、同じデータ取得能力から派生する無料ツール(3)と有料版(2)を束ねると、1つの資産が3経路で換金され、指標もApify・Polar/Gumroad・Search Consoleの3系統でプログラムから読める。
- 期待値の現実的な見立て: 初月は$0〜数十ドル、3〜6か月で月数千〜数万円に届けば上位層、という水準。月額のClaude利用料を回収できない確率のほうが高い。

### Gaps
- Apify Storeの収益分布（中央値、$0の割合）と、日本語圏向けActorの需要は未確認。上位の「MRR $10,000超」はApify自身の匿名の言及のみ。
- 各モデルの月次運用コスト（Claude利用料を含む）に対する損益分岐の実測は見つからなかった。
- スクレイピング型Actorの日本法上のリスク（著作権法、不正競争防止法、個人情報保護法、対象サイト規約）は本調査の範囲外で、事前確認が必要。
- 順位は定量モデルではなく定性的な評価。条件ごとの重み付けを変えると2と3は入れ替わりうる。

## 7. スパムにならずにエージェントが使える集客・流通チャネル

### Takeaway
エージェントが単独で安全に回せるのは「集客を内蔵するマーケット（Apify Store、Chrome Web Store、Gumroad）への出品」「GitHub公開リポジトリ」「公式CLIのあるZenn/Qiitaへの技術記事」「自サイトの検索流入」。Product Hunt、Hacker News、Redditは人間の投稿と事前の支持者が要り、量産投稿はどの場でも締め付けが強まっている。

### Cited Findings
- Product Huntの個人ローンチ報告（2026年）: フォロワーなしで2票・販売0件という例、最初の50ユーザーは得たが次の500が困難という例、事前の支持者ゼロで8位に入れたのは「純粋にアルゴリズムの運」だったという例。複数の投稿が、成功するローンチは事前に支持者（X、メールリスト、コミュニティ）を用意していると指摘する [C] — [Indie Hackers: 2 upvotes, 0 sales](https://www.indiehackers.com/post/launched-on-product-hunt-yesterday-2-upvotes-0-sales-what-the-data-actually-said-259e99ca68); [Indie Hackers: first 50 users](https://www.indiehackers.com/post/what-i-learned-getting-my-first-50-users-from-product-hunt-and-why-the-next-500-feel-impossible-73eac1a6b8); [Indie Hackers: pure algorithmic luck](https://www.indiehackers.com/post/i-hit-8-on-product-hunt-with-zero-pre-audience-the-honest-truth-it-was-pure-algorithmic-luck-a2292bf27b)
- Zenn CLIとQiita CLIは公式ツールで、ローカルから記事を投稿できる。Qiita CLIは利用規約・コミュニティガイドラインへの同意が前提 [A] — [zenn-dev/zenn-editor](https://github.com/zenn-dev/zenn-editor); [increments/qiita-cli](https://github.com/increments/qiita-cli)
- 英語版Wikipediaは2026年3月、記事の作成・書き換えでの生成AI利用を原則禁止 [B] — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2097049.html)
- 有料広告: Andon Labsの実験で成立した12件の販売はすべてGoogle広告経由 [B] — [IEEE Spectrum](https://spectrum.ieee.org/andon-labs-agentic-ai-businesses)
- Anthropicは公開GitHubリポジトリのプラグインを載せるディレクトリを運営しており、無料スキルから有料パックへ誘導する用途に合うという指摘 [C] — [Ryan Doser](https://ryandoser.com/claude-skills-marketplace/)
- Apify Storeは公開から短期間で利用者と実行が付く（2週間で10本公開し利用者約38人・実行約400回）[C] — [DEV: 10 scrapers in 2 weeks](https://dev.to/agenthustler/i-published-10-web-scrapers-on-apify-in-2-weeks-heres-what-actually-happened-540h)
- MCP関連: x402 Bazaarは30日間有料コールがないと掲載解除、「集客のない新規サーバーは自動的には見つけてもらえない」 [C] — [DEV: x402 production](https://dev.to/marketoracle/i-tried-monetizing-my-mcp-server-with-x402-production-needs-more-than-npm-install-210d)
- noteは大量のAI自動生成投稿をスパムと判断しうる（2026年2月）[C] — [atsoho](https://atsoho.com/blog/note-ai-efficiency-sell)

### Inferences
- チャネルを「エージェント単独で可」「人間の投稿が必要」「避ける」に分けると次のとおり（当方の評価）。
  - 単独で可: マーケット出品（Apify Store、Gumroad、Chrome Web Store、VS Code Marketplace）、GitHubリポジトリとREADME、自サイトのSEO（操作型ツール、独自データ）、Zenn/Qiitaへの実測ベースの技術記事（少数・高品質に限る）、MCP/プラグインの各種ディレクトリ登録。
  - 人間の投稿か承認が必要: Hacker News（Show HN）、Reddit、Product Hunt、X。いずれも本人の文脈と応答が評価され、自動投稿はBANと評判毀損のリスクが高い。
  - 避ける: note・Qiita・Zennへの量産投稿、ギグ市場への自動応募、公開バウンティへの機械的PR、コメント欄やDMでの宣伝。
- 無償チャネルは立ち上がりが遅く、Andon Labsの結果が示すとおり短期で売上を作れたのは有料広告だけだった。少額の広告予算を「需要検証の計測費」として人間が上限を決めて許可する設計は検討に値するが、赤字化しやすい。
- 技術記事は「エージェントが実際に作って測った数値」を載せると独自性が出る。運用ログや売上の実測値は他者が複製できない一次情報になる。

### Gaps
- Show HNのAI生成投稿に関するルール、Redditの自己宣伝・AIコンテンツ規約の現行内容は検索できなかった。
- Zenn・Qiitaの生成AI記事に関する公式ガイドライン（2026年版）は確認できなかった。Zennではコミュニティ内でAI記事の質への懸念が出ているという間接情報のみ。
- 各種ディレクトリ（MCPレジストリ、プラグインディレクトリ、AIツール一覧サイト）からの流入・転換の定量データは得られなかった。
- Gumroad Discoverなどマーケット内検索が売上に占める割合は未確認。
