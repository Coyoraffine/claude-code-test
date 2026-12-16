# Moneytree のデータ出力手段（2026年12月16日時点の調査ノート）

> 調査上の注意（重要）: この調査環境ではネットワーク制限により、`help.getmoneytree.com` / `getmoneytree.com` / `mcp.getmoneytree.com` / `docs.link.getmoneytree.com` / `prtimes.jp` / `apps.apple.com` / `watch.impress.co.jp` / `note.com` などの本文を直接取得できなかった。本文を直接読めたのは `claude.com` のコネクタページ（英語版・日本語版）のみ。それ以外は「検索エンジンが返した要約・スニペット」に基づく二次確認であり、各項目に【本文確認済】【検索要約のみ】のラベルを付けた。数値（特に料金・期間制限）は利用前にアプリ内/公式ページで再確認すること。

## 1. 無料版でCSV/Excel出力はできるか。必要プランと料金

### Takeaway
取引明細のCSV/Excel出力は無料プランでは不可で、有料の「Moneytree Grow」（Web決済 月390円/年3,900円、アプリ決済 月430円/年4,300円。2026年11月時点の二次情報）が必要。ただし2026年7月以降は公式の「Moneytree MCP」コネクタにより、無料プランでもCSVを経由せずClaudeが取引明細を直接読める（後述4章）ため、「Claudeに読ませる」目的ではCSV出力は必須ではなくなった。

### Cited Findings
- 【検索要約のみ】CSV・Excel出力、カテゴリ別予算、月次レポートなどは有料「Moneytree Grow」の機能と複数の2025〜2026年記事が記載。無料プランは書き出し非対応。 — [KAKEIBO.](https://kakeibo.jp/articles/kakeibo-app-moneytree); [マネトナリ 2026年 乗り換え記事](https://www.mnt-inc.co.jp/media/kakeibo-app-norikae/)
- 【検索要約のみ】Grow料金: Web決済は月390円または年3,900円、アプリ決済は月430円または年4,300円（「2026年11月15日、公式サイトで確認」と記載する記事あり）。 — [KAKEIBO.](https://kakeibo.jp/articles/kakeibo-app-moneytree); [subkeeper 2026年比較](https://subkeeper.net/blog/money-management-apps-comparison)
- 【検索要約のみ】2019年のGrow開始時は月額360円・年額3,600円。古い記事には360円や500円の記載が残っており現行価格ではない可能性が高い。 — [Impress Watch 2019](https://www.watch.impress.co.jp/docs/news/1204175.html)
- 【検索要約のみ】Grow開始時の「データ出力」仕様: 「前年の年初から出力日当日まで」の取引明細をCSV・Excel形式でダウンロード可能。それ以前は Moneytree Work 経費精算（有料）/ Moneytree Corporate 法人口座（有料）のみの機能だった。 — [Impress Watch 2019](https://www.watch.impress.co.jp/docs/news/1204175.html)
- 【検索要約のみ】App Storeの説明文: 「前年の利用明細をCSV・Excel形式で出力し、ダウンロードまたは共有できます」。 — [App Store](https://apps.apple.com/jp/app/id586847189)
- 【検索要約のみ】無料・Growとも連携できる金融サービスは1アカウント50件まで。広告なし。 — [KAKEIBO.](https://kakeibo.jp/articles/kakeibo-app-moneytree); [ことはの暮らしガイド](https://kotoha-kurashi.com/moneytree/)
- 【検索要約のみ】「無料版でもCSVが月50件まで出力できる」とする記事が1件あったが、他の複数ソースと矛盾（「50件」は連携数上限との混同の可能性）。信頼度低。 — [検索結果内の矛盾: money-knowledge.com](https://money-knowledge.com/moneytree-free-vs-paid/) ほか

### Inferences
- 「Web決済のほうがアプリ内課金より約10%安い」ため、Grow契約するなら Web（myaccount/app.getmoneytree.com 経由）で年額3,900円が最安と推測される。
- 1か月だけGrow（390〜430円）に加入してCSVを出力し解約する、という使い方が最低コストのCSV入手法と考えられる（ただし出力範囲は「前年年初〜当日」に限られる可能性）。

### Gaps
- 公式料金ページ本文を取得できず、2026年12月時点の正確な価格・無料トライアルの有無は未検証。
- Moneytree Work（経費精算）の現行料金と、個人向け現行ラインアップに残っているかは未確認（[公式Work & Corporateページ](https://getmoneytree.com/jp/app/work-and-corporate) は存在するが本文未取得）。
- Moneytree Business（法人向け）の料金は [公式プランページ](https://getmoneytree.com/jp/link/moneytree-business-plans-and-pricing) にあるが本文未取得。家計用途には対象外と思われる。

## 2. 出力手順（iOS / Android / Web）、列、文字コード、期間制限、遡及範囲

### Takeaway
個人向けGrowのCSV/Excel出力は「前年1月1日〜出力日」が基本範囲で、iOSとWebが主な出力経路、Android版には書き出し機能がないとする二次情報がある。列名・文字コードの公式仕様は今回確認できなかった。

### Cited Findings
- 【検索要約のみ】出力範囲は「前年の年初から出力日当日まで」。形式はCSVとExcel。 — [Impress Watch 2019](https://www.watch.impress.co.jp/docs/news/1204175.html); [App Store説明](https://apps.apple.com/jp/app/id586847189)
- 【検索要約のみ】プラットフォーム差: 「GrowのAndroid版には書き出し機能がない」（マネトナリの比較表）、「CSV出力はiOSのみ」とする別記事もあり。 — [マネトナリ](https://www.mnt-inc.co.jp/media/kakeibo-app-norikae/)
- 【検索要約のみ】公式ヘルプに「複数口座・カードの取引データをCSV/Excelでまとめて出力するには」という記事が存在（口座単位または全口座横断で出力可能と推測される。本文未取得）。 — [公式ヘルプ 8668805](https://help.getmoneytree.com/ja/articles/8668805)
- 【検索要約のみ】豪州版Growの説明では「口座別または全口座まとめて取引をExcel/CSVにダウンロード可能」。 — [savings.com.au](https://savings.com.au/news/popular-savings-app-moneytree-launches-new-budgeting-tool)
- 【検索要約のみ】Moneytree Work の経費精算書は、CSVかExcelを選んで作成し、共有画面から「メールで送信」で送れる。 — [公式ヘルプ 3694870](https://help.getmoneytree.com/ja/articles/3694870)
- 【検索要約のみ】（参考: 法人向け Moneytree Business）ホーム以外のページ右上「取引データを出力」ボタン → 日付期間、CSV/Excel形式、入出金の絞り込み、対象口座、カテゴリ等を指定。取引タグも一緒に出力可能。 — [Moneytree Business ヘルプ](https://intercom.help/moneytree-business/ja/articles/13157822); [Business Blog](https://getmoneytree.com/moneytree-business-blog/new-tag-export)
- 【検索要約のみ】無料プランの閲覧可能期間は2024年5月13日10時頃から「全期間」→「直近12か月」に変更。過去データ自体は保管されており、有料プランにすれば以前のデータも閲覧可能。 — [公式ヘルプ(英語) 9087796](https://help.getmoneytree.com/en/articles/9087796-notice-of-partial-change-in-service-content-for-moneytree-free-plan-change-in-accessible-period-of-historical-data); [Impress Watch 2024](https://www.watch.impress.co.jp/docs/news/1583630.html)
- 【検索要約のみ】Moneytreeで出力したCSVをPython(pandas)で集計している個人のnote記事が複数存在（＝CSVは一般的な表形式でpandasで読める）。 — [note: あべ](https://note.com/abay_ksg/n/nfcef5fb806a8); [note: Tsuyoshi Asano](https://note.com/khitdiidii/n/ned70d2ac6bf4)

### Inferences
- 取得可能な最長履歴は「Moneytreeに口座を連携した時点で金融機関側から取れた範囲＋以降の蓄積」であり、Grow契約で全期間閲覧できてもCSV出力は「前年年初〜当日」（最大約2年分）に限られる可能性が高い。2026年12月に出力すれば2025年1月〜2026年12月の約24か月分で、月次支出分析には十分。
- AndroidユーザーはWeb版（app.getmoneytree.com）での出力が必要になる可能性がある。

### Gaps
- 個人向けGrowの正確な操作手順（どのメニューから出力するか）、CSVの列名、文字コード（UTF-8かShift_JISか）、Web版での対応有無は公式ヘルプ本文が取得できず未検証。ユーザー本人に実ファイルを1つ出力してもらい確認するのが確実。
- 「前年年初〜当日」の範囲制限が2026年時点でも維持されているかは未検証（App Store説明は「前年の利用明細」と表現）。

## 3. Moneytree LINK API は個人が使えるか

### Takeaway
Moneytree LINK API は法人パートナー（約120社の金融機関・会計/ERP・フィンテック企業）との契約前提のB2B APIであり、個人向けのパーソナルAPIトークンは確認できなかった。個人がプログラム的に自分のデータへアクセスする公式手段は、実質的に Moneytree MCP（4章）のみ。

### Cited Findings
- 【検索要約のみ】マネーツリーは約120社の金融機関、ERP・会計ソフトウェア会社、フィンテック企業などに「Moneytree LINK」のAPIサービスでデータ提供。 — [三菱UFJ銀行 ニュースリリース 2025/8/29](https://www.bk.mufg.jp/news/news2025/pdf/news0829_2.pdf)
- 【検索要約のみ】LINK API は OAuth 2.0 (RFC6749) を採用し、`transactions_read` などのスコープで取引明細を取得。ドメインは `*.getmoneytree.com`（moneytree.jp ドメイン対応は終了）。 — [LINK API ドキュメント](https://docs.link.getmoneytree.com/docs/getting-started); [スコープ](https://docs.link.getmoneytree.com/docs/api-scopes)
- 【検索要約のみ】公式SDK（Android）のREADMEに「All libraries are subjected to certain contracts with Moneytree」とあり、利用にはMoneytreeとの契約が前提。 — [GitHub moneytree/moneytree-link-android-sdk](https://github.com/moneytree/moneytree-link-android-sdk/)
- 【検索要約のみ】「LINK API Private」という製品ページが存在（自社内利用向けプランと推測されるが本文未取得）。 — [LINK API Private](https://getmoneytree.com/jp/link/link-api-private)

### Inferences
- 個人が client_id を取得する公開セルフサービス窓口は見当たらず、LINK API は家計分析の個人用途には現実的でない。

### Gaps
- LINK API の料金、個人事業主が契約可能か、LINK API Private の条件は本文未取得で未検証。

## 4. 2025〜2026年の変化（MUFG買収、Moneytree MCP、プラン変更）

### Takeaway
最大の変化は (a) 2025年に三菱UFJ銀行がマネーツリーを買収し連結子会社化、(b) 2026年に公式「Moneytree MCP」を公開し ChatGPT に続き 2026年10月29日に Claude に正式対応したこと。Claude のコネクタディレクトリに Anthropic認定済みコネクタ（2026年7月追加）として掲載され、無料プランでも利用可能とされる。サービス終了の情報は見つからなかった。

### Cited Findings
- 【本文確認済】Claude 公式コネクタディレクトリに「Moneytree」コネクタが掲載。開発元 Moneytree K.K.、Anthropic認定済み、カテゴリ金融サービス、追加時期 2026年7月、サインイン必須。MCPサーバーURLは `https://mcp.getmoneytree.com/mcp`。 — [claude.com/connectors/moneytree](https://claude.com/connectors/moneytree); [日本語版](https://claude.com/ja/marketplace/connectors/moneytree)
- 【本文確認済】提供ツール8種: `list-accounts`, `list-balances`, `list-categories`, `list-institutions`, `list-investments`, `list-transactions`, `list-unusual-transactions`, `list-utilities-insights`（いずれも読み取り系）。 — [claude.com/connectors/moneytree](https://claude.com/connectors/moneytree)
- 【本文確認済】公式説明: 「支出を把握して節約する：すべての口座にわたってお金の流れを正確に把握し、不要な支出を削減」「いつの間にか値上がりしているサブスクリプションなど、見落としがちな小さな変化も見逃しません」。 — [claude.com 日本語版](https://claude.com/ja/marketplace/connectors/moneytree)
- 【本文確認済】関連リンク: ドキュメント `https://mcp.getmoneytree.com/docs`、公式FAQ「Moneytree MCP よくある質問」。Anthropicは開発者提供ツールを管理・保証しない旨の注意書きあり。 — [claude.com 日本語版](https://claude.com/ja/marketplace/connectors/moneytree); [公式FAQ](https://help.getmoneytree.com/ja/articles/16010554-moneytree-mcp-%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E8%B3%AA%E5%95%8F-faq)
- 【検索要約のみ】マネーツリーは2026年10月29日に Moneytree MCP の Claude 対応を発表。対象は Claude の Web / Desktop / Mobile、無料プランと Moneytree Grow の両方で利用可能。ChatGPT 対応が先行。 — [公式プレスリリース](https://getmoneytree.com/press-release-jp/moneytree-mcp-claude); [PR TIMES](https://prtimes.jp/main/html/rd/p/000000157.000007202.html); [AppBank 2026/10/30](https://www.appbank.net/2026/10/30/iphone-news/3148653.php)
- 【検索要約のみ】公式FAQによれば、AIから参照できるのは口座情報・残高・取引明細・投資情報・連携金融機関・光熱費インサイト等。読み取り専用で、振込・資金移動やアプリ設定変更はAIからは不可。接続・解除はいつでも可能。 — [公式MCPページ](https://getmoneytree.com/jp/app/mcp); [money-leaf.net](https://www.money-leaf.net/moneytree-chatgpt-ai/)
- 【検索要約のみ・要確認】データ期間: ChatGPT版は「過去30日間のデータのみ」とFAQに記載とする記事あり。Claude版は「プランによって接続可能なデータが異なる」とFAQにある、との記述（2026年9月時点記事）。 — [money-leaf.net 比較記事](https://www.money-leaf.net/ai-renke-hikaku-mf-moneytree-zaim/)
- 【検索要約のみ・矛盾あり】ある検索要約は公式MCPページに「2027年1月28日までは、すべての過去データにアクセスいただけます」（以降は無料プランは12か月分）との記載があるとしたが、再検索では同記載を確認できなかった。Yahoo!ニュース（ビジネス+IT）記事の見出し「無料で使えるが気になる『期限』とは？」はこの期限を指す可能性がある。 — [公式MCPページ](https://getmoneytree.com/jp/app/mcp); [Yahoo!ニュース/ビジネス+IT](https://news.yahoo.co.jp/articles/96abe57c554e9a7c243606a62dfffd781bae8dd7)
- 【検索要約のみ】MUFG買収の経緯: 2025年5月27日に基本合意書締結（MUFG・三菱UFJ銀行・ウェルスナビ・マネーツリー経営株主）、2025年8月29日に株式譲渡を公表。2026年11月5日のリリースでは「三菱UFJ銀行の連結子会社であるマネーツリー株式会社」と紹介され、MUFGの総合金融サービス「エムット」と連携開始。 — [MUFG 2025/5/27](https://www.mufg.jp/dam/pressrelease/2025/pdf/news-20250527-001_ja.pdf); [三菱UFJ銀行 2025/8/29](https://www.bk.mufg.jp/news/news2025/pdf/news0829_2.pdf); [三菱UFJ銀行 2026/11/5](https://www.bk.mufg.jp/news/news2026/pdf/news1105.pdf); [THE BRIDGE 2025/12](https://thebridge.jp/2025/12/mufg-moneytree-acquisition-fintech-dx-strategy)
- 【検索要約のみ】有料プラン限定だったドコモSMTBネット銀行（旧住信SBIネット銀行）・楽天銀行との連携を「10月から」無料プランにも拡大（年は2026年と推測、記事日付未確認）。 — [voix.jp](https://voix.jp/?p=148685)
- 【検索要約のみ】AIが普段と異なる購買取引を検知する「通常と異なるご利用検知」機能を公開（MCPの `list-unusual-transactions` に対応すると思われる）。 — [PR TIMES](https://prtimes.jp/main/html/rd/p/000000155.000007202.html)
- 【検索要約のみ】無料プランの閲覧期間が2024年5月13日から直近12か月に制限（「改悪」と評する利用者ブログあり）。 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/1583630.html); [workcircle.jp](https://workcircle.jp/p/7198)

### Inferences
- 「MoneytreeのデータをClaudeが読み込んで無駄な支出を分析する」という目的に対し、2026年12月時点で最も直接的な公式ルートは、CSV出力ではなく Claude の Moneytree コネクタ（設定 → コネクタ → Moneytree を追加 → Moneytree IDでサインイン）である。追加費用なし（無料プラン可）で、取引明細・カテゴリ・サブスク値上がり検知・光熱費インサイトまで取得できる。
- ただしコネクタは Claude（claude.ai の Web/Desktop/Mobile）アカウントに紐づくため、Claude Code のクラウドセッション等からは当該コネクタが接続されていない限り使えない。その場合は Grow のCSV出力ファイルをアップロードする方法が代替になる。
- 無料プラン＋MCPで取得できる期間が12か月（または期限付きで全期間）であれば、月次の無駄遣い分析には十分。

### Gaps
- Claude版MCPの無料/Grow別の取得可能期間（30日・12か月・全期間のどれか）、「2027年1月28日」期限の真偽、レート制限は公式FAQ本文未取得のため未検証。接続後に `list-transactions` を実際に呼んで確認するのが最も確実。
- 買収後の料金改定・サービス統合（エムットへの統合など）による個人向けアプリの将来的な変更予定は情報なし。サービス終了の告知は検索では見つからなかった（「見つからなかった」であり「ないことの確認」ではない）。

## 5. 非公式ツール・スクリプト・MCPサーバーとリスク

### Takeaway
日本版Moneytreeの取引明細を出力する有力な非公式ツール/非公式MCPサーバーは見つからなかった。公式MCPが存在する現在、ログイン情報を扱う非公式スクレイピングを使う合理性は低い。

### Cited Findings
- 【検索要約のみ】GitHubに `francescoferraioli/moneytree-parser` があり、Moneytreeアカウントにログインして全口座の残高をCSV化するスクリプト（残高のみで取引明細ではない。MCPサーバーではない）。 — [moneytree-parser](https://github-redirect.dependabot.com/francescoferraioli/moneytree-parser)
- 【検索要約のみ】MCPサーバー検索では Monarch Money、MoneyWiz、Quicken、Lunch Money など他サービス向けは多数あるが、Moneytree向けは公式コネクタ以外ヒットせず。 — [claude.com/connectors/moneytree](https://claude.com/connectors/moneytree)
- 【検索要約のみ】Moneytreeの利用規約・LINK APIドキュメント内に、非公式APIアクセスや自作スクリプトによるデータ取得を許可する記載は見当たらない。規約全文は公開されている。 — [利用規約](https://assets.moneytree.jp/legal/jp/tos-and-pp-ja-nf.html)
- 【本文確認済】公式コネクタについても、Anthropicは「開発者が提供するツールを管理しておらず、意図どおりの動作や不変を保証できない。信頼できる開発者のコネクタのみ使用を」と注意喚起。 — [claude.com 日本語版](https://claude.com/ja/marketplace/connectors/moneytree)

### Inferences
- 非公式スクレイピングは (1) Moneytree IDの認証情報をスクリプトに渡すリスク、(2) 規約違反・アカウント停止リスク、(3) 画面/内部API変更で壊れる保守リスクがあり、推奨できない。
- moneytree-parser は作者名・機能から豪州版Moneytree向けの古い個人スクリプトの可能性があり、日本版での動作は期待しにくい。

### Gaps
- GitHub/Qiita/Zenn を直接検索できておらず（検索エンジン経由のみ）、小規模な非公式ツールの見落としはあり得る。
- 利用規約の該当条項（自動化アクセス禁止の明文）の本文は未取得。

## 6. 集約できるデータとカテゴリ品質

### Takeaway
Moneytreeは銀行・クレジットカード・電子マネー・ポイント/マイル・証券を国内2,600社以上から自動集約し、取引を自動カテゴリ分けする。カテゴリ精度に関する定量的な評価は見つからなかった。

### Cited Findings
- 【検索要約のみ】MT LINK は国内2,600社以上の銀行口座（個人・法人）、クレジットカード、電子マネー、マイル・ポイントカード、証券口座の金融データを標準化して提供。 — [@Press](https://www.atpress.ne.jp/news/125163)
- 【検索要約のみ】データ取得方式は、利用者の認証情報でログインして取得する方式（スクレイピング）と、金融機関APIを利用する方式の併用。みずほ銀行などとは銀行API連携。 — [利用規約](https://assets.moneytree.jp/legal/jp/tos-and-pp-ja-nf.html); [paymentnavi](https://paymentnavi.com/paymentnews/65541.html); [LINK Blog](https://getmoneytree.com/link-blog-article-jp/what-is-api-and-scraping)
- 【本文確認済】MCPに `list-categories`（カテゴリ一覧）、`list-unusual-transactions`（通常と異なる取引）、`list-utilities-insights`（光熱費インサイト）、`list-investments` があり、取引にカテゴリが付与された状態でAIに渡る設計。 — [claude.com/connectors/moneytree](https://claude.com/connectors/moneytree)
- 【検索要約のみ】1アカウントの連携上限は50件（無料・Grow共通）。 — [KAKEIBO.](https://kakeibo.jp/articles/kakeibo-app-moneytree)

### Inferences
- 無駄遣い分析では、Moneytreeの自動カテゴリをそのまま信用せず、Claude側で摘要（店舗名）から再分類・サブスク抽出・重複課金検出を行うのが安全。Amazon・コンビニ・QR決済（PayPay等）経由の支出は内訳が摘要に出ないため、カテゴリが「未分類」や大括りになりやすいと考えられる（一般論であり、Moneytree固有の検証ソースはなし）。
- クレジットカード引き落とし（銀行側）とカード明細（カード側）の二重計上に注意が必要（振替として扱われるかはCSV/MCPの実データで要確認）。

### Gaps
- 自動カテゴリの精度、カテゴリ数、ユーザー編集カテゴリがCSV/MCPに反映されるかの検証ソースは見つからなかった。
- PayPay・楽天ペイ等のコード決済や各種ポイントの2026年時点の対応状況は未確認。
