# 家計データをClaudeに取り込む方法・セキュリティ・無駄な出費の分析手法（2026年12月16日時点）

> 調査上の注意: このセッションはネットワーク制限があり、stat.go.jp / qiita.com / sbbit.jp / mcp.getmoneytree.com は直接取得できなかった。「【検索要約】」と付けた項目は検索結果の要約のみで確認したもので、原文ページは未読。「【原文確認】」は該当ページ本文を取得して確認したもの。

## 1. Claudeへ家計データを入れる技術ルートは何があるか

### Takeaway
2026年10月29日にマネーツリー公式の「Moneytree MCP」がClaudeに対応し、無料プランでも読み取り専用で口座・残高・明細をClaudeから直接参照できるようになったため、Moneytree利用者にとってはこれが最有力ルート。次点は「CSV/Excelをチャットにアップロード」、それ以外（Gmail通知メール、Google Drive、自前MCP、ブラウザ操作）は補助的またはリスクが高い。

### Cited Findings

**(A) 公式 Moneytree コネクタ（MCP）**
- 【原文確認】Claudeのコネクタ一覧に「Moneytree」が掲載。開発元は Moneytree K.K.、「Anthropic verified」表示、カテゴリは Financial services、掲載は「Added July 2026」。コネクタURLは `https://mcp.getmoneytree.com/mcp`。「Add to Claude」→サインインで接続。 — [Claude connectors: Moneytree](https://claude.com/connectors/moneytree)
- 【原文確認】提供ツールは8つ: list-accounts / list-balances / list-categories / list-institutions / list-investments / list-transactions / list-unusual-transactions / list-utilities-insights。用途として「口座横断の支出追跡」「値上がりしていく定期課金の発見」等が挙げられている。 — [Claude connectors: Moneytree](https://claude.com/connectors/moneytree)
- 【原文確認】同ページにはAnthropicの注意書きがあり、Anthropicは開発者が提供するツールを管理しておらず、意図通り動作することや変更されないことを検証できないため、信頼できる開発者のコネクタのみ使うよう促している。 — [Claude connectors: Moneytree](https://claude.com/connectors/moneytree)
- 【検索要約】マネーツリーは2026年10月29日に「Moneytree MCP」のClaude対応を発表。Web/Desktop/Mobile いずれでも利用可、無料プランと有料「Moneytree Grow」の両方が対象。ChatGPT連携は2026年5月末から提供済み。同時に、ドコモSMTBネット銀行（旧住信SBIネット銀行）と楽天銀行との連携を無料プランにも拡大。 — [ビジネス+IT (sbbit)](https://www.sbbit.jp/article/fj/187923); [voix.jp](https://voix.jp/?p=148685)
- 【検索要約・第三者サイト経由】Moneytree側は「送金・支払い・設定変更はできず、要求するOAuthスコープはすべて読み取り専用」と説明しているとされる。 — [agentman.ai](https://agentman.ai/agentskills/connections/mcp-server/moneytree)（一次情報は [mcp.getmoneytree.com/docs](https://mcp.getmoneytree.com/docs) だが本セッションから取得不可）

**(B) CSV / Excel / PDF をチャットに直接アップロード**
- 【検索要約】マネーフォワードMEのCSVをClaude / Claude Code / Claude Coworkに読ませて分析する個人事例が複数ある（固定費・サブスクの洗い出し、サブスク管理表の作成、月次集計・前月比・グラフ化の自動化）。 — [Qiita記事](https://qiita.com/Rai_050902/items/9eaec93316516ae62170); [リベシティ記事群の例](https://library.libecity.com/articles/01KR41CJV43RKDJ6JGWBG80KKB)
- 【検索要約】実務上の落とし穴: (1) Windowsで文字化けする場合は文字コードを cp932（Shift_JIS系）にすると解決、(2) 「振替」列が1の行は口座間移動なので支出集計から除外しないと金額が膨らむ。 — [Qiita記事](https://qiita.com/Rai_050902/items/9eaec93316516ae62170)
- 【検索要約】マネーフォワードMEの家計簿データはWeb版で1か月ごとのダウンロードで、1か月超をまとめてダウンロードできない。アプリ版はプレミアム会員のみダウンロード可。 — [マネーフォワードME公式サポート](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)

**(C) Google Drive コネクタ**
- 【検索要約】Google DriveコネクタはDriveの検索・ファイル読み取りに加え、作成・共有・ゴミ箱移動も可能。Free / Pro / Max / Ultra / Team / Enterprise の全プランで利用可。Driveファイルはテキストのみ抽出で埋め込み画像は処理されない。複数ファイル追加可だが会話のコンテキストウィンドウに収まる必要がある。 — [Claude Docs: Google Drive](https://claude.com/docs/connectors/google/drive); [Help Center: Use Google Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)

**(D) Gmail コネクタ（カード利用通知メールの読み取り）**
- 【原文確認】GmailコネクタはGmailの検索・質問応答に加え、下書き・送信・返信・転送・ラベル付け・ゴミ箱移動・迷惑メール指定が可能。全プラン（Free含む）で利用可。接続後、検索と閲覧は既定で確認なしに実行される。変更系ツールは既定で「Needs approval」。「Auto」モードではClaudeが確認なしにメール送信・変更を行える場合があり、自動チェックは危険な操作を見逃すことがあると明記。 — [Claude Docs: Gmail](https://claude.com/docs/connectors/google/gmail.md)
- 【原文確認】コード実行・ファイル作成を有効にしたチャットでは、メール添付ファイル（1件12MBまで）も読める。プライバシー面は「接続したGoogleアカウントのデータのみ」「依頼が必要とするときだけ検索」「必要最小限の情報を取得」と説明。 — [Claude Docs: Gmail](https://claude.com/docs/connectors/google/gmail.md)

**(E) その他のMCPサーバー**
- 【検索要約】Zaim: 公式コネクタは見当たらず、コミュニティ製「Zaim API MCP Server」(yone-k) が存在。OAuth 1.0a、家計簿データのCRUD 14ツール、claude_desktop_config.json で設定（Docker推奨）。 — [Glama: zaim-api-mcp](https://glama.ai/mcp/servers/@yone-k/zaim-api-mcp)
- 【検索要約】YNAB: 公式MCPサーバーあり。リモートURL `https://api.ynab.com/mcp` をカスタムコネクタとして追加しOAuthで認可。無料Claudeアカウントはカスタムコネクタ1つまで。 — [YNAB Support: MCP Server](https://support.ynab.com/en_us/mcp-S1wvNaXAMe.md)
- 【検索要約】Actual Budget: 公式MCPはなくコミュニティ製が複数（例: actual-mcp-server は stdio/HTTP 両対応、書き込みは `--enable-write` でオプトイン。サーバーURL・パスワード・Sync IDが必要）。 — [mcpservers.org: actual-mcp-server](https://mcpservers.org/servers/agigante80/actual-mcp-server); [GitHub: actual-mcp](https://github.com/giorgiobrullo/actual-mcp)
- 【検索要約】Firefly III: コミュニティ製MCPが複数（personal access token 認証のもの、OAuth付きリモートサーバーとして Claude Web/モバイルから使えるもの等）。 — [GitHub: firefly-iii-mcp-server](https://github.com/horsfallnathan/firefly-iii-mcp-server); [Firefly III discussion #10396](https://github.com/orgs/firefly-iii/discussions/10396)

**(F) ブラウザ操作（Claude in Chrome）で金融アプリにログインさせる**
- 【原文確認】Anthropicのヘルプは「金融口座や投資の管理」をClaude in Chromeで避けるべき用途に挙げ、規制対象データのあるページでの利用を一般に推奨しない。金融サイトへのアクセス前にはClaudeが許可を求める。株取引・投資取引は禁止。銀行・医療・行政アカウントについては銀行アクセスのない別ブラウザプロファイルを推奨。 — [Help Center: Use Claude in Chrome safely](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
- 【原文確認】主要リスクはプロンプトインジェクション（Webコンテンツ内の隠し指示）。現行構成では社内テストでの攻撃成功率を0.08%未満に下げたとするが「リスクはゼロではない」「成功すればデータ流出につながり得る」と明記。 — [Help Center: Use Claude in Chrome safely](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
- 【検索要約】2025年8月の試験公開時、対策なしではプロンプトインジェクションが23.6%成功したと報告され、当時は金融サービス系サイトをブロック対象にしていた。 — [The Register 2025-08-26](https://www.theregister.com/2025/08/26/anthropic_claude_chrome_warnings/); [Anthropic: Claude for Chrome](https://www.anthropic.com/news/claude-for-chrome)

### Inferences
- ルートの優先順位（安全性×手間×データ品質）の私見: ①Moneytree公式MCPコネクタ（読み取り専用・認証情報をClaudeに渡さない・既にカテゴリ付き）＞ ②家計簿アプリ/カード会社のCSVをアップロード（最も枯れた方法、マスキング可能）＞ ③Google Driveに置いたCSV/スプレッドシートを読む（継続運用向き、ただしDrive全体への権限を渡す）＞ ④Gmailの利用通知メール（カテゴリなし・速報値・抜けあり、Gmail全体を読ませる過剰権限）＞ ⑤コミュニティ製MCP（コード監査が必要）＞ ⑥ブラウザ操作（Anthropic自身が非推奨）。
- Gmailルートはカード利用通知が「速報」であり確定額・店舗名が不完全なことが多いため、主データではなく「CSVに出ない課金の補完（App Store領収書、サブスク更新通知、年会費請求の検出）」に向く（一般知識に基づく推論、出典なし）。
- Moneytreeコネクタの list-unusual-transactions / list-utilities-insights は「異常な取引」「公共料金のインサイト」を返すと思われ、無駄発見に直接使える可能性があるが、返却内容は未確認。
- PDF明細はClaudeで読めるが、表抽出の誤読リスクがあるためCSVが取れる場合はCSV優先が妥当（一般知識）。

### Gaps
- Moneytree MCP の公式ドキュメント（取得できる履歴の期間、レート制限、無料/Growでの差、データの保持・Anthropic側への送信範囲）は mcp.getmoneytree.com が到達不能で未確認。Claudeコネクタページが「2026年7月追加」、報道が「10月29日発表」と時期がずれており、正式提供開始日は要確認。
- MoneytreeアプリからCSVエクスポートできるか（プラン条件・期間）は今回の検索で情報が得られなかった。
- Claudeチャットへのファイルアップロード上限（サイズ・件数）の現行値は未確認。
- 本セッションから Moneytree コネクタが実際に利用可能かは未検証（このエージェントの環境には Gmail / Google Drive / Google Calendar コネクタは存在するが Moneytree は見当たらない）。

## 2. 日本の家計・会計アプリによる公式AI/MCP連携（2025〜2026年）

### Takeaway
個人家計向けで公式にClaude対応したのは Moneytree（2026年）のみ確認できた。マネーフォワードとfreeeの公式MCPはいずれも法人・個人事業主向けの会計プロダクトが対象で、家計簿「マネーフォワード ME」やZaimの公式MCPは確認できなかった。

### Cited Findings
- 【検索要約】マネーフォワード: 「マネーフォワード クラウド会計 MCPサーバー」が公式提供。残高試算表・仕訳の取得/作成/更新、マスタ取得に対応。Claude Desktop / Claude Code / Claude Cowork / Cursor / Gemini CLI 等で利用可。アプリポータル利用と権限付与が前提。技術問い合わせ窓口は原則なし。 — [マネーフォワード クラウド会計 MCPサーバー](https://biz.moneyforward.com/accounting/smb/function/mcp/); [使い方ガイド](https://biz.moneyforward.com/support/account/guide/others/ot10.html)
- 【検索要約】個人向け「マネーフォワード ME」の公式MCP/AI連携は検索では確認できず。 — [同上検索結果・MEサポート](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- 【検索要約】freee: 2026年3月2日、MCPサーバー「freee-mcp」をOSS（Apache 2.0、GitHub/npm）として公開。元は社員個人のOSSを公式に引き継ぎ。freeeがホストするリモート版もあり。2026年10月に「freee業務委託管理」等へ対応拡大。 — [gihyo.jp](https://gihyo.jp/article/2026/03/freee-mcp); [クラウドWatch](https://cloud.watch.impress.co.jp/docs/news/2089813.html); [freeeヘルプ（リモート版）](https://support.freee.co.jp/hc/ja/articles/56390747520537)
- 【検索要約】Moneytree: 上記1(A)の通り。ChatGPT対応が2026年5月末、Claude対応が2026年10月29日発表。 — [sbbit](https://www.sbbit.jp/article/fj/187923)
- 【検索要約】Zaim: コミュニティ製のみ（公式コネクタは検索結果になし）。 — [Glama: zaim-api-mcp](https://glama.ai/mcp/servers/@yone-k/zaim-api-mcp)

### Inferences
- freee / マネーフォワード クラウドのMCPは事業用帳簿向けで、個人の家計の無駄分析には基本的に不向き（個人事業主で事業と家計が混在している場合を除く）。
- Moneytreeに既にデータがある利用者は、アプリを乗り換えずに公式コネクタを使うのが最短。

### Gaps
- マネーフォワード MEに搭載されたアプリ内AI機能（AIによる家計アドバイス等）の有無・内容は未調査。
- Zaim公式のAI機能/API提供状況（個人向けAPIの現行可否）は未確認。

## 3. セキュリティとプライバシー: 何がリスクで、どう守るか

### Takeaway
最大のリスクは「認証情報をAIやスクレイピング経由で渡すこと」と「AIがWeb/メール中の隠し指示に操られること」で、読み取り専用のOAuth/API連携かマスキング済みファイルを使えば大半は回避できる。Claudeの個人プラン（Free/Pro/Max）は設定で学習利用をオフにでき、オフなら保持は30日、オンだと5年になる。

### Cited Findings

**Anthropicのデータ利用・保持（個人プラン）**
- 【原文確認】2025年8月28日公表の消費者規約改定: 対象は Claude Free / Pro / Max（これらのアカウントでのClaude Code含む）。Team / Enterprise / API / Bedrock / Vertex AI など商用規約下のサービスは対象外。 — [Anthropic: Updates to our consumer terms](https://www.anthropic.com/news/updates-to-our-consumer-terms)
- 【原文確認】学習利用を許可すると保持期間は5年（フィードバックにも適用）。許可しない場合は従来の30日保持が継続。設定は claude.ai/settings/data-privacy-controls でいつでも変更可。オフにすると以後の新規チャットは使われず、保存済みチャットも将来の学習から除外。ただし既に開始した学習・学習済みモデルからは除去されない。削除した会話は将来の学習に使われない。既存ユーザーの選択期限は2025年10月8日だった。 — [Anthropic: Updates to our consumer terms](https://www.anthropic.com/news/updates-to-our-consumer-terms)
- 【検索要約】報道によれば、既存ユーザー向けポップアップでは学習トグルが既定で「オン」だった。 — [The Register 2025-08-28](https://www.theregister.com/2025/08/28/anthropic_five_year_data_retention/); [TechCrunch 2025-08-28](https://www.techcrunch.com/2025/08/28/anthropic-users-face-a-new-choice-opt-out-or-share-your-data-for-ai-training/)
- 【検索要約】信頼・安全分類器でフラグされた入出力は最長2年保持されるとの記載がある。 — [Anthropic: Data input controls and audit](https://www.anthropic.com/uk-government-internal-ai-safety-policy-response/data-input-controls-and-audit)

**認証情報・スクレイピング・電子決済等代行業**
- 【検索要約】経産省資料: API方式がスクレイピングに優る点は「セキュリティの高さ（ID/パスワードを預からない）」。 — [経産省 クレジットカードAPI検討会資料](https://www.meti.go.jp/shingikai/mono_info_service/credit_card_api/pdf/001_04_00.pdf)
- 【検索要約】金融庁: 電子決済等代行業制度とオープンAPIにより、ID・パスワードを預ける必要のない安心・安全なサービスが期待される。 — [金融庁パンフレット](https://www.fsa.go.jp/common/about/pamphlet/dendaigyo_start.pdf)
- 【検索要約】銀行法上の電子決済等代行業は登録制で、APIを前提としないサービスも広く対象に含まれ得る。 — [BUSINESS LAWYERS](https://www.businesslawyers.jp/practices/876)
- 【検索要約】銀行はおおむねAPIへ移行しつつあるが、クレジットカード・電子マネーは大手のほとんどがスクレイピング接続（電子決済等代行事業者協会資料、2025年2月）。 — [内閣官房資料](https://www.cas.go.jp/jp/seisaku/digital_gyozaikaikaku/data4/data4_siryou7.pdf)
- 【検索要約】実例: 2026年5月1日、マネーフォワードはGitHub認証情報の漏えいと不正アクセスによるリポジトリのコピーを公表し、銀行口座連携を一時停止。2026年6月5日時点で全金融機関との連携を再開。 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2107604.html); [マネーフォワード公式お知らせ](https://biz.moneyforward.com/support/news/20260511.html)
- 【検索要約】同件の報道では、スクレイピングで預かるのは残高・明細取得用のログイン情報で、資金移動に必要な追加認証情報は保管していないとの説明（1社の説明）。 — [ITmedia 2026-06-02](https://www.itmedia.co.jp/news/article/2606/02/1260602097/2)

**AIエージェント固有のリスク**
- 【原文確認】ブラウザ操作AIはプロンプトインジェクションによるデータ流出・意図しない購入/取引・金融情報の露出リスクがあり、Anthropicは金融口座管理に使わないよう案内。「Claudeに見せたくない情報はブラウザに入力しない」「機微情報の表示中は拡張を開かない」。 — [Help Center: Use Claude in Chrome safely](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
- 【原文確認】Gmailコネクタは送信・削除もできるため、変更系は「Manual / Needs approval」にしておくことが案内されている。 — [Claude Docs: Gmail](https://claude.com/docs/connectors/google/gmail.md)

### Inferences
- 推奨マスキング（一般的なデータ最小化の原則に基づく私見。出典なし）: 分析に必要なのは「日付・金額・店舗/摘要・カテゴリ・支払手段の別名」だけ。削除/置換すべきは、口座番号・支店番号、カード番号（下4桁も不要なら削除）、氏名・住所・電話、振込先の個人名、ログインID、給与明細の勤務先名、医療機関名など機微な摘要。口座名は「銀行A」「カード1」のように仮名化すれば分析精度は落ちない。
- ClaudeにID・パスワード・ワンタイムパスワード・暗証番号を渡してログインさせる行為は、(1) Anthropicのヘルプが非推奨とする用途であり、(2) 一般に日本の銀行のインターネットバンキング規約は認証情報の第三者開示を禁じ、開示が原因の不正送金は補償対象外になり得るため避けるべき（(2)は一般知識で、個別規約の条文は今回未確認）。
- Moneytree公式コネクタは、ユーザー→Moneytree（電子決済等代行業者としてAPI/契約に基づき接続）→読み取り専用OAuth→Claude という構造で、Claudeに銀行の認証情報は渡らない。ただし明細そのものはAnthropicに送られチャット履歴として保持されるので、学習オフ設定と不要チャットの削除は依然として有効な対策。
- 実施前チェックリスト案: ①claude.ai の Privacy 設定で「モデル改善への利用」をオフ → ②コネクタは必要なものだけ会話単位でオン → ③書き込み可能なコネクタ（Gmail/Drive）は Manual 承認 → ④分析後に会話を削除 → ⑤コミュニティ製MCPはソースを確認しローカル実行・読み取り専用トークンで。

### Gaps
- マネーツリーが電子決済等代行業者として登録済みであること、およびMoneytreeのプライバシーポリシー上のMCP経由データの扱いは、今回一次情報で確認できていない（広く知られた事実だが出典未取得）。
- 2025年8月以降にAnthropicの消費者向けデータポリシーが再改定されたかは未確認（上記ページには後続の変更記載なし）。シークレット（Incognito）チャットの扱いも同ページでは言及なし。
- 個別銀行・カード会社の規約におけるAIエージェント/スクレイピング利用の明文規定は未調査。
- 日本の個人情報保護法上、本人が自分の金融データを海外事業者のAIに入力することについての公的ガイダンスは未調査。

## 4. 無駄な出費を見つける分析手法（必要データ・手順・ベンチマーク・典型的な節約額）

### Takeaway
「固定費（通信・保険・サブスク）→手数料漏れ→少額高頻度の変動費→平均との比較」の順で見るのが定石で、効果が持続する固定費から着手するのがFP記事の共通見解。ベンチマークは総務省家計調査（2025年平均: 二人以上世帯の消費支出は月314,001円）を使う。

### Cited Findings

**ベンチマーク（総務省 家計調査 2025年平均、2026年2月6日公表）**
- 【検索要約】二人以上の世帯の消費支出は1世帯あたり月平均314,001円（前年比 名目+4.6%、実質+0.9%、3年ぶりの実質増）。推移: 2023年 293,997円 → 2024年 300,243円 → 2025年 314,001円。 — [総務省統計局 家計調査 2025年平均概況](https://www.stat.go.jp/data/kakei/sokuhou/tsuki/pdf/fies_gaikyo2025.pdf); [同 年報概要](https://www.stat.go.jp/data/kakei/2025np/pdf/summary.pdf)
- 【検索要約】費目別（二人以上世帯、2025年平均）: 食料 月89,754円（消費支出の28.6%）、その他の消費支出 54,387円、交通・通信 45,562円（14.5%）。 — [総務省統計局 家計調査 2025年平均概況](https://www.stat.go.jp/data/kakei/sokuhou/tsuki/pdf/fies_gaikyo2025.pdf)
- 【検索要約】二人以上世帯のうち勤労者世帯の消費支出は2025年 346,297円。 — [JILPT 主要統計](https://www.jil.go.jp/kokunai/statistics/shuyo/0602.html)
- 【検索要約】世帯人員別（家計調査年報2025年版に基づく解説）: 1人世帯 約17.3万円、2人世帯 約28.1万円、4人世帯 約36.3万円。 — [生命保険文化センター](https://www.jili.or.jp/lifeplan/houseeconomy/845.html)

**サブスクの無駄（アンケート調査）**
- 【検索要約】NilCraft調べ（2026年4月実施、n=300）: 「使っていないのに課金を放置」した経験者が53.0%、平均放置額は月約3,600円。 — [Web担当者Forum 2026-05-27](https://webtan.impress.co.jp/n/2026/05/27/52684)
- 【検索要約】AZWAY調べ（2026年6月実施、20〜60代 n=300）: 解約し忘れで無駄な料金を払った経験者が半数超。 — [マイナビニュース 2026-09-29](https://news.mynavi.jp/article/20260929-5046312/)
- 【検索要約】LINEリサーチ（2025年11月公表）: 月のサブスク代合計は「3,000円未満」が6割超。 — [Web担当者Forum 2025-11-25](https://webtan.impress.co.jp/n/2025/11/25/51719)

**固定費見直しの効果（FP/マネー記事の試算例）**
- 【検索要約】通信費: 大手キャリア約6,800円 → 格安SIM約2,000円で月▲4,800円（年約57,600円）、大手の新プラン約2,800円で月▲4,000円（年約48,000円）。 — [livedoorニュース（マネー誌記事）](https://news.livedoor.com/article/detail/21066318/)
- 【検索要約】保険: 2018年の標準生命表改定で掛け捨て死亡保険が値下がり。例として定期保険（男性30歳）月▲630円、収入保障保険（同）月▲1,020円。 — [livedoorニュース（マネー誌記事）](https://news.livedoor.com/article/detail/21066318/)
- 【検索要約】固定費は一度見直すと効果が長く続き、年間数万円〜数十万円の節約につながり得る。住宅ローン借り換えは残り10年未満だとメリットがほぼないとの専門家見解。 — [おかねの健康（FP監修メディア）](https://okane-kenko.jp/media/household-budget-review/); [All About](https://allabout.co.jp/gm/gc/509386/)

**手数料漏れ（リボ払い）**
- 【検索要約】リボ手数料 = 未払い残高 × 手数料率（多くは15%）÷ 365 × 利用日数。手数料率は概ね実質年率15.00〜18.00%。 — [楽天カード](https://www.rakuten-card.co.jp/minna-money/credit-card/knowledge/article_2206_90196/); [三井住友カード](https://www.smbc-card.com/nyukai/magazine/knowledge/revo_lump_sum_payment.jsp)

**AI分析の実務ノウハウ（個人事例）**
- 【検索要約】振替（口座間移動）を除外する／カテゴリの大項目に「毎月の固定費」等の意味を割り当て直すと無駄が見つけやすい／契約中サブスクの一覧と家計簿データを突き合わせて「続ける・やめる・満了待ち」に仕分ける、といった手順が紹介されている。 — [Qiita記事](https://qiita.com/Rai_050902/items/9eaec93316516ae62170); [リベシティ記事](https://library.libecity.com/articles/01KR41CJV43RKDJ6JGWBG80KKB)

### Inferences
（以下は一般的な家計分析の実務知識に基づく提案で、個別の出典はない）
- **必要なデータ項目**: 日付／金額／支払先（店舗名・摘要）／カテゴリ（大・中）／支払手段（口座・カード名）／収支区分／振替フラグ。あれば手取り月収と世帯人数・居住地域（ベンチマーク比較用）。
- **期間**: 最低3か月（毎月課金の検出）、推奨12〜13か月（年払いサブスク、カード年会費、NHK・保険年払い、固定資産税・自動車税、季節性のある光熱費を捕捉できる）。6か月は妥協点。年1回課金は12か月未満では原理的に検出できない。
- **検出テクニック**:
  1. 定期課金検出: 支払先名を正規化（全角半角・「ｱﾏｿﾞﾝ」「AMAZON」等の表記ゆれ、決済代行名 "APPLE.COM/BILL"、"GOOGLE*"、"PAYPAL*"）し、同一支払先×近似金額（±5%程度）×周期（約30日/約365日）でグルーピング。
  2. 重複サービス: 動画配信・音楽・クラウドストレージ・ニュースなど同一機能カテゴリに2つ以上の契約がないか。家族間の二重契約も。
  3. 値上がり検出: 同一定期課金の金額が期間内に上昇していないか（Moneytreeコネクタの説明文にもこの用途が明記）。
  4. 手数料漏れ: 摘要に「手数料」「ATM」「振込手数料」「年会費」「リボ」「分割手数料」「遅延損害金」「時間外」を含む行を合算。リボ残高×年15%で年間コストを試算。
  5. ラテ・ファクター: 1回あたり少額（例: 1,500円未満）×高頻度の支払先（コンビニ、カフェ、自販機、フードデリバリー、タクシー、アプリ内課金）を「支払先別の件数×月額×年額換算」でランキング。
  6. 統計的外れ値: カテゴリ別の月次平均からの乖離、前年同月比。
  7. ベンチマーク比較: 家計調査の世帯人員別・費目別平均との比率（費目定義がアプリのカテゴリと異なる点、住居費は持ち家世帯を含む平均のため賃貸世帯では低く出る点に注意）。
  8. 固定費の市場価格比較: 通信（格安SIM/サブブランド）、電気・ガス、保険、住宅ローン金利。
- **出力形式**: 「年間節約見込み額×実行の容易さ」でランク付けしたベスト10表にすると行動に移しやすい。金額は月額ではなく年額換算で示す。
- **判断の限界**: 明細からは「使っているか」は分からない。AIは「無駄候補」を挙げるところまでで、利用実態は本人確認が必要。現金支出・PayPay等のチャージは中身が不明になりやすい（チャージを支出に二重計上しない）。

### Gaps
- 家計調査2025年平均の全10大費目の金額（住居、光熱・水道、教養娯楽、通信単独の金額など）と単身世帯の費目別内訳は stat.go.jp が到達不能のため取得できず。e-Stat / [年報ページ](https://www.stat.go.jp/data/kakei/2025np/index.htm) で要確認。
- 北海道庁ページの「294,154円」は北海道の数値とみられるが、検索要約の一方が全国値のように記述しており混乱がある。全国値は総務省の314,001円を採用すべき。 — [北海道庁](https://www.pref.hokkaido.lg.jp/ss/tuk/056fes/246009.html)
- ATM手数料・カード年会費の平均的な年間負担額に関する統計は見つからなかった。
- 「AIで家計分析した結果いくら節約できたか」の信頼できる定量調査は見つからず、個人の体験談のみ。上記サブスク調査もn=300前後のネットアンケートで代表性は限定的。
- 通信費・保険の試算例の元記事は2021年頃のマネー誌記事とみられ、2026年の料金水準とは異なる可能性がある。

## 5. オープンソース／セルフホスト型（Actual Budget・Firefly III・beancount・スプレッドシート）は日本在住者に向くか

### Takeaway
いずれもコミュニティ製MCPでClaudeと接続できるが、日本の金融機関との自動連携がなくCSV手動取り込みが前提になるため、既にMoneytree等にデータがある人が無駄分析のためだけに導入する合理性は低い。データを手元に置きたい技術者向けの選択肢。

### Cited Findings
- 【検索要約】Actual Budget用コミュニティMCP（actual-mcp-server等）はstdio/HTTP対応、書き込みはオプトイン。接続にサーバーURL・パスワード・Sync IDが必要。 — [mcpservers.org](https://mcpservers.org/servers/agigante80/actual-mcp-server)
- 【検索要約】Firefly III用コミュニティMCPは複数あり、全152操作をカバーしOAuth付きリモートサーバーとしてClaude Web/モバイルから使えるものもある。 — [mcpservers.org: mcp-firefly-iii](https://mcpservers.org/servers/yakupemreyerli/mcp-firefly-iii); [Firefly III discussion](https://github.com/orgs/firefly-iii/discussions/10396)
- 【検索要約】YNAB（商用・非OSS）は公式MCPあり。 — [YNAB Support](https://support.ynab.com/en_us/mcp-S1wvNaXAMe.md)
- 【検索要約】Google Driveコネクタは全プランで利用でき、Drive上のファイルを検索・読み取りできる（スプレッドシート運用の接続口になる）。 — [Claude Docs: Google Drive](https://claude.com/docs/connectors/google/drive)

### Inferences
- Actual Budget / Firefly III の銀行自動同期は欧米のアグリゲーター（GoCardless、SimpleFIN、Plaid等）前提で、日本の銀行・カードは対象外のため、日本ではCSVインポートが唯一の現実的手段（一般知識、今回出典未取得）。Plaidも日本の金融機関は非対応（同）。
- YNABも日本の金融機関の自動連携がなく、円対応はあるが日本向けではない（一般知識）。
- beancount / hledger などプレーンテキスト会計はClaude Code等がファイルを直接読めるためAI親和性は高いが、複式簿記の学習コストが高く一般向けではない。
- 最も手軽な「セルフ管理」は Googleスプレッドシート＋Driveコネクタ（またはCSVアップロード）。月次でCSVを追記していけば、Claudeに前月比・定期課金の差分を継続的に見てもらえる。
- コミュニティ製MCPは個人メンテナンスであり、金融データを扱う前にコード・権限・更新状況の確認が必要。

### Gaps
- Actual Budget / Firefly III の日本語UI対応状況、日本のCSV（Shift_JIS、和暦、全角）取り込みの実績は未調査。
- Google Sheets専用の公式コネクタ/MCPの現行機能（セル範囲の読み書き等）は未確認。
- Plaid・Actual Budget・Firefly IIIの日本の金融機関対応状況は今回一次情報で確認していない。
