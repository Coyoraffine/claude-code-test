# Moneytree以外の家計簿アプリ：AI分析向けデータエクスポート比較（2026年12月16日時点）

> 調査上の注意（全体に適用）
> - 本セッションではネットワーク制限により **ページ本文の直接取得（WebFetch）が全滅**（support.me.moneyforward.com / qiita.com / www.watch.impress.co.jp がいずれも名前解決不可）。以下の事実はすべて **Web検索結果の要約・抜粋** に基づく。公式ページのURLは示すが、本文全体を自分で読んで確認したものではない。
> - 「未検証」と書いた項目は検索でも裏付けが取れなかったもの。料金・無料枠は変動するため契約前に公式ページで再確認が必要。

## 1. Money Forward ME：CSV出力はプレミアム限定か／料金／無料枠の制限／出力手順と列／公式API・MCP・AI連携

### Takeaway
CSVダウンロードは有料（スタンダード月540円〜）限定で、無料会員は連携4件・閲覧過去1年・CSV不可。2026年9月17日に公式の「Apps in ChatGPT」アプリが出たが、ME向けの公式MCPサーバー／個人向け公開APIは確認できず、Claudeに渡すなら「プレミアム加入→CSVダウンロード」が現実的な経路。

### Cited Findings
- 料金：無料会員0円。スタンダードコースは月額540円（App Store／Google Play決済は590円）、年額5,940円（同6,490円）。資産形成アドバンスコースは月額980円、年額10,700円。 — [MF ME公式ヘルプ「プレミアムサービス コース別対応機能一覧」](https://support.me.moneyforward.com/hc/ja/articles/900004382283)（検索抜粋経由。2026年12月時点でこの額のままかはページ本文未取得のため断定不可）
- 値上げ経緯：スタンダードは2025年8月5日から、クレカ決済で月額500円→540円、年額5,300円→5,940円に改定。同時期にPayPay取引履歴のCSV取り込みに対応。 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2027514.html)
- 機能表：CSVダウンロードは 無料「×」／スタンダード「○」／アドバンス「○」。連携可能数は 無料「4件まで」／有料「制限なし」。無料会員のデータ閲覧可能期間は過去1年分。 — [MF ME公式ヘルプ コース別対応機能一覧](https://support.me.moneyforward.com/hc/ja/articles/900004382283)
- 相反情報：ある2026年版比較記事は「登録できる口座数 無料:10個 有料:無制限」と記載（公式の「4件まで」と矛盾。2022年12月の無料枠縮小前の古い数字と思われる）。 — [お名前.com 比較記事](https://www.onamae.com/business/article/305107/)；公式は [コース別対応機能一覧](https://support.me.moneyforward.com/hc/ja/articles/900004382283)
- 出力手順（Web版）：家計簿画面の最下部の「ダウンロード」ボタンから **1か月ごと** の家計簿データを取得。対象月に切り替えてからダウンロード。金融機関別は口座画面→金融機関選択→最下部「ダウンロード」だが、1か月以上をまとめて取得は不可。 — [MF ME公式ヘルプ「家計簿データはダウンロードできますか」](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- 出力手順（アプリ版）：下部メニュー「入出金」→画面右上「ダウンロード」で **年単位** で保存。アプリ版とWeb版でダウンロードできる内容が異なる。ダウンロードはプレミアム会員に限る。 — [MF ME公式ヘルプ 同上](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- CSVの列：計算対象、日付、内容、金額(円)、保有金融機関、大項目、中項目、メモ、振替、ID。 — [MF ME公式ヘルプ 同上](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- 資産推移：資産推移画面の「X月詳細」最下部から取得可。ただし口座ごとの保有資産内訳はダウンロード不可。 — [MF ME公式ヘルプ 同上](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- 分析時の実務的注意（個人記事）：文字化けは文字コード変更で解決することがある。「振替」列が1の行は口座間移動なので支出集計から除外する。Claude Codeで集計スクリプトを書く例あり。 — [Qiita記事](https://qiita.com/Rai_050902/items/9eaec93316516ae62170)（本文未取得、検索要約のみ）
- MF MEのCSVをClaudeに読ませて月次レポート・固定費／サブスク洗い出し・グラフ化を行う個人の手順記事が2026年に複数存在（うち1本は2026年8月付で家計簿CSVと資産推移CSVの取得手順を解説）。 — [リベシティ ノウハウ図書館](https://library.libecity.com/articles/01KZQTD68CJM71RMP14ETFA5KV)（個人投稿、内容未検証）
- 公式AI連携：2026年9月17日（木）から「Apps in ChatGPT」で使えるMF MEアプリを提供開始。ユーザーが接続を許可するとChatGPTの会話内でMEのデータ（銀行・カード・証券・年金・電子マネー・ポイントの入出金、家計簿、資産・負債）を参照でき、支出増減要因の整理、過去比較、将来資金シミュレーション等に使える。利用にはChatGPTログインとMEとの連携が必要。 — [プレスリリース転載（Infoseek/PR TIMES）](https://news.infoseek.co.jp/article/prtimes_000001675_000008962/)；[MF ME公式ヘルプ告知](https://support.me.moneyforward.com/hc/ja/articles/61272522990361)
- 同連携の注意：回答はChatGPTが生成するもので誤り・不完全な情報を含み得ると公式が明記。プライバシーポリシーに「外部の生成AIサービスとの連携」の規定を新設。 — [MF ME公式ヘルプ「ChatGPTはどのようなデータを参照しますか」](https://support.me.moneyforward.com/hc/ja/articles/61486701432729)
- MCPサーバー：公式に存在するのは法人・事業者向け「マネーフォワード クラウド会計」のMCPサーバー（仕訳確認・試算表取得等、クラウド会計／確定申告利用者は追加料金なし）。公式ガイドに「2026年9月24日時点ではClaude DesktopとClaude WebはAPIキー認証に対応していません」との記載。これは家計簿のMEとは別製品。 — [MFクラウド会計 MCPサーバー](https://biz.moneyforward.com/accounting/smb/function/mcp/)；[使い方ガイド](https://biz.moneyforward.com/support/account/guide/ot10.html)

### Inferences
- 12か月分の分析なら、Web版で月次CSVを12回落とすより **アプリ版の年単位ダウンロード** の方が手数が少ない（アプリ／Webで内容が異なる点は要確認）。
- 無料会員は「CSV不可＋閲覧1年＋連携4件」なので、AI分析目的では実質1か月だけ課金（540円）してCSVを取る使い方が最安。ただし新規連携時に過去何か月分が取り込まれるかは金融機関依存で、加入直後に12か月分が揃う保証はない。
- 公式のAI連携はChatGPT向けのみ確認。Claude向けの公式コネクタは見つからず、Claudeで使うならCSV経由。

### Gaps
- ME向けの公式MCPサーバー／個人向け公開APIの有無：検索では「見つからない」止まりで、不存在の確証はない。
- Apps in ChatGPT が無料会員でも使えるか、参照できる期間の上限、明細単位まで渡るか：公式ヘルプ本文を取得できず未確認。
- 2026年12月時点の正確な料金（2025年8月改定以降の再改定の有無）：未確認。
- Excel形式出力の有無：検索結果ではCSVのみ確認。Web版にExcel出力があったという過去の記憶はあるが今回は裏付けなし（未検証）。
- 連携可能な金融機関総数：今回の検索では数字を取得できず。

## 2. Zaim（くふう Zaim）：CSV出力は無料か有料か／料金／個人向けAPI

### Takeaway
Zaimは公式にCSVダウンロード機能があり、プレミアムは月額440円（Web）／480円（アプリ）。無料会員は「制限あり」で、連携で取り込んだ明細が含まれるかどうかが情報源で割れている。開発者向けZaim API（OAuth 1.0a）を使う第三者製MCPサーバーも存在するが、2026年時点の新規利用可否は未確認。

### Cited Findings
- 出力手順：（Web版）画面右上[設定]→[ファイル入出力]→[Zaimの記録データをダウンロード]→範囲指定→[この条件でダウンロード]。形式はCSV。 — [Zaim公式ガイド「CSVのダウンロード」](https://content.zaim.net/manuals/show/37)
- 料金：プレミアムはWeb申込で月額440円、アプリ経由で月額480円。Web申込は30日間無料お試しあり。機能表に「履歴のダウンロード 制限あり」（無料側）の表記。 — [Zaim公式 プレミアム会員のご紹介](https://content.zaim.net/premium)
- 無料版のCSV可否は情報が割れる：(a)「無料会員も前後2年分まで可能（連携データは含まれない）、プレミアムは前後10年分・連携データも含めてダウンロード可」 — [money-leaf.net 比較記事（2026年版）](https://www.money-leaf.net/zaim-premium/)；(b)「連携で記録された履歴を含むCSVダウンロードはプレミアムのみ、無料版では利用不可」 — [rakumani.tokyo（2026年版）](https://rakumani.tokyo/zaim/)。どちらが (a)(b) の記述かの対応は検索要約からは厳密に特定できていない（両URLとも第三者記事）。
- 無料版でも自動連携数は無制限、レシート読み取り搭載。有料で家族共有や分析機能。 — [Appliv記事](https://app-liv.jp/articles/154137/)
- プレミアム機能として広告非表示、銀行・カード連携の任意更新など。 — [App Store](https://apps.apple.com/JP/app/id445850671)
- PayPay取引履歴はCSVアップロードで取り込み可（自動連携ではない）。 — [Appliv記事](https://app-liv.jp/articles/136660/)
- 2025年8月時点で、他社家計簿からCSVで乗り換えるとプレミアム1年無料のキャンペーンを実施（現在の実施状況は不明）。 — [AppBank](https://www.appbank.net/2025/08/04/iphone-application/2795512.php)
- API：第三者製「zaim-api-mcp」（yone-k）が存在。OAuth 1.0aでZaim APIに接続し、家計簿データの取得・作成・更新・削除、カテゴリ／口座マスタ取得など14ツール。Claude Desktopにコンシューマーキー／シークレットとアクセストークンを環境変数で渡して登録。 — [mcpservers.org](https://mcpservers.org/ja/servers/yone-k/zaim-api-mcp)；[Glama](https://glama.ai/mcp/servers/@yone-k/zaim-api-mcp/blob/e054346108945af1340b6f1b3ec4b60167261cf5/README.md)（公開日・最終更新日は不明）

### Inferences
- 2つの第三者記事を総合すると「無料でも手入力分は出せるが、**銀行・カード連携で取り込んだ明細を含むCSVはプレミアム限定**」が最も整合的な解釈。AI分析に必要なのは連携明細なので、実質プレミアム（440円〜）が要る。
- 無料で連携数無制限という点はMF ME（4件）より有利。「無料で集約→1か月だけ課金してCSV」ならZaimがMF MEより100円安い。
- API経由ならCSV手作業なしでClaudeが直接読めるが、非公式MCP＋開発者登録が必要で一般ユーザー向けではない。

### Gaps
- Zaim API（dev.zaim.net）の2026年時点の新規アプリ登録可否・個人利用条件：検索で確認できず。APIが連携（自動取得）明細を返すかも未確認。
- 無料会員のCSV範囲の公式な正確な定義（公式premiumページ本文を取得できず）。
- Zaim公式のAI分析機能の有無：今回の検索では情報なし。
- CSVの列構成・文字コード：未取得。

## 3. その他のアプリ・カード／決済事業者の出力機能

### Takeaway
OsidOri・Dr.WalletはCSV出力の可否自体が検索で裏付けられず（未検証）、集約＋出力用途では候補から外すのが安全。一方カード会社・PayPayは本体サービスが無料で公式CSVを出しており、「アプリに頼らず発行元から直接CSV」も有力な代替経路。

### Cited Findings
- OsidOri：夫婦・カップル向け共有家計簿。個人支出と共有支出を分けて管理できる点が差別化要素。 — [お名前.com 比較記事](https://www.onamae.com/business/article/305107/)
- OsidOri：基本無料＋アプリ内課金。1,200以上の銀行・カード・証券・電子マネーと連携、大項目19／中項目118の分類。 — [App Store](https://apps.apple.com/app/id1473751623)
- Dr.Wallet：レシート撮影→入力代行が特徴、アプリ内課金あり。 — [App Store](https://apps.apple.com/JP/app/id686568005)
- 楽天カード：請求確定分の利用明細をPC版楽天e-NAVIからCSV保存可。ダウンロードは請求月単位。リボ払い分は新規利用時のもののみ表示。 — [楽天カード公式](https://www.rakuten-card.co.jp/e-navi/p/rc/e-navi/statement/popup2.html)
- 三井住友カード（Vpass）：WEB明細の出力・保存はCSV形式のみ対応、と第三者記事が公式記載を引用。 — [vegcale.com（2026年9月）](https://vegcale.com/2026/09/15/credit-card-statement-pdf-download/)；公式の明細案内は [三井住友カード](https://www.smbc-card.com/mem/oshiharai/meisai_about.jsp)（本文未取得）
- 三井住友カード：WEB明細の照会・ダウンロード可能期間を6か月→15か月に延長（2014年の報道。現行期間は未確認）。 — [ペイメントナビ](https://paymentnavi.com/?p=40768)
- PayPay：アプリのホーム[取引履歴]→右上[取引履歴のダウンロード]→期間指定して申請→[申請ステータス]で取得。過去2年分が対象、1回の指定は最大1年（365日）。ファイルの有効期限は24時間。UTF-8のためExcelでは文字化けし得る。「処理中／失敗／期限切れ／取消」は含まれない。 — [PayPay公式お知らせ（2025年2月6日）](https://paypay.ne.jp/notice/20250206/f-transactionhistory/)；[PayPayヘルプ](https://paypay.ne.jp/help/c0447/)
- PayPay CSVをMF MEに読み込む場合、100件超は読み込めないため1〜2か月単位で指定するよう案内（MF側取り込み機能の制約）。 — [MF ME公式ヘルプ](https://support.me.moneyforward.com/hc/ja/articles/47213969326361)
- 家計簿アプリの費用相場は中央値で約500円／月。 — [お名前.com 比較記事](https://www.onamae.com/business/article/305197/)

### Inferences
- カード1〜2枚＋PayPay程度の利用者なら、家計簿アプリに課金せず各社の公式CSV（無料）を直接Claudeに渡す方が安く、明細も一次データで正確。欠点は形式がバラバラで月単位ダウンロードの手間があること、銀行口座引落（家賃・保険・公共料金）は別途銀行CSVが要ること。
- 利用先が多い（銀行複数＋カード複数＋電子マネー）ほど、集約アプリ1本のCSVの価値が上がる。

### Gaps
- OsidOriのCSV出力可否・有料プラン価格：検索で情報なし（未検証）。
- Dr.WalletのCSV出力可否・価格：検索で情報なし（未検証）。
- 三井住友 Olive／Vpassアプリ、楽天カードアプリ内の家計簿・分析機能の詳細と現行のCSV保持期間：未確認（Vpassの15か月は2014年情報）。
- 楽天e-NAVIのCSVで遡れる月数：未確認。
- マネーツリー系列・LINE家計簿（サービス終了済みとの記憶あり、未検証）等その他の競合：今回調査できず。

## 4. 無駄遣い・サブスク検出などの内蔵AI分析機能

### Takeaway
内蔵AIで「無駄遣い」を直接指摘する機能が確認できたのはワンバンク（旧B/43、スマートバンク）とMF MEのChatGPT連携が中心。「サブスク自動検出」を明示する国内主要家計簿アプリの機能は今回の検索では確認できなかった。

### Cited Findings
- ワンバンク：2025年6月、AIアシスタントが支出を分析し無駄遣いの可能性がある支出額を算出する「AI埋蔵金チェッカー」を公開。 — [AppBank（2025年6月14日）](https://www.appbank.net/2025/06/14/iphone-application/2779515.php)
- ワンバンク：2026年3月、支出データをもとにAIがチャット形式で家計改善を支援し一部操作を代行する「ワンバントーク」を無料提供開始。 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2090604.html)（名称表記は検索要約のまま）
- ワンバンクの支出チェッカー分析で「Badな支出」比率が高いカテゴリはゲーム、コンビニ、アプリが上位。調査で82.0%が「無駄遣いをした」と回答。 — [AppBank（2025年12月17日）](https://www.appbank.net/2025/12/17/iphone-news/2887505.php)
- 新興アプリ：Finzoは「AIによる支出パターン分析・異常支出のスマート検知」を掲載。 — [App Store Finzo](https://apps.apple.com/jp/app/finzo-%E5%AE%B6%E8%A8%88%E7%AE%A1%E7%90%86/id6743325607)（自己申告の機能説明）
- 新興アプリ：FinSelfは使いすぎ・記録忘れ・目標からのずれを検知して通知。 — [App Store FinSelf](https://apps.apple.com/jp/app/id6751235248)（同上）
- 新興アプリ：お財布AIは購入前に商品写真でAIに相談し無駄遣いを防ぐ方式。 — [App Store お財布AI](https://apps.apple.com/jp/app/id6747610891)
- ChatGPT公式の「Finances」機能は2026年5月にプレビュー開始と報じられたが、対象は米国のProユーザー。 — [AIsmiley](https://aismiley.co.jp/ai_news/chatgpt-kakeibo/)
- MF ME×ChatGPT（2026年9月17日〜）は支出増減要因の整理や過去比較が可能。 — [プレスリリース転載](https://news.infoseek.co.jp/article/prtimes_000001675_000008962/)

### Inferences
- 内蔵AIは「そのアプリ内のデータ」しか見ない。ワンバンクは自社プリペイドカード中心のため、他カード・口座引落の固定費を含む全体の無駄分析には不向き。全体を見るには集約アプリのCSV（またはMF ME×ChatGPT）の方が網羅的。
- 各機能の精度を第三者が評価した資料は見つからず、「どれくらい優秀か」は公式・ストア説明ベースの自己申告のみ。

### Gaps
- サブスク（定期課金）自動検出を明示する国内アプリ機能：検索で確認できず。MF MEに固定費／定期支出の把握機能があるかも未確認。
- 内蔵AI機能の精度に関する独立した評価・レビュー：見つからず。
- ZaimおよびOsidOriのAI機能：情報なし。

## 5. 「全部集約して1本のCSVで出す」新規ユーザー向けの最適解（Claudeに渡す前提）

### Takeaway
新規ユーザーの第一候補は Money Forward ME スタンダード（月540円、列構成が公式に明示され「振替」「計算対象」フラグ付き、Claude分析の先行事例が多い）。コスト重視の次点は Zaim プレミアム（月440円・30日無料お試し、無料でも連携無制限）。

### Cited Findings
- MF ME：有料で連携数無制限・CSV可、CSV列は 計算対象／日付／内容／金額(円)／保有金融機関／大項目／中項目／メモ／振替／ID。 — [コース別機能一覧](https://support.me.moneyforward.com/hc/ja/articles/900004382283)；[家計簿データのダウンロード](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- MF ME：アプリ版は年単位ダウンロード、Web版は月単位。 — [同上](https://support.me.moneyforward.com/hc/ja/articles/49505374073497)
- MF MEのCSV→Claude分析の実例記事が2026年に複数。 — [Qiita](https://qiita.com/Rai_050902/items/9eaec93316516ae62170)；[リベシティ](https://library.libecity.com/articles/01KZQTD68CJM71RMP14ETFA5KV)
- Zaim：月額440円（Web）／480円（アプリ）、Web申込30日無料、設定→ファイル入出力から範囲指定でCSV。 — [Zaim公式プレミアム](https://content.zaim.net/premium)；[CSVのダウンロード](https://content.zaim.net/manuals/show/37)
- Zaim：無料でも連携数無制限。 — [Appliv](https://app-liv.jp/articles/154137/)
- PayPayはMF ME・ZaimともCSVアップロードでの取り込み（自動連携ではない）。 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2027514.html)；[Appliv](https://app-liv.jp/articles/136660/)

### Inferences
比較表（検索で確認できた範囲。空欄＝未検証）

| アプリ／経路 | CSV出力 | 出力に必要な費用 | 無料枠の連携数 | 出力単位 | AI連携 | 備考 |
|---|---|---|---|---|---|---|
| Money Forward ME | 有料のみ | 月540円（アプリ決済590円） | 4件、閲覧1年 | Web=月別／アプリ=年別 | 公式ChatGPTアプリ（2026/9/17〜） | 列に振替・計算対象フラグ。Claude分析事例多数 |
| Zaim | あり（連携明細込みは有料と推定） | 月440円（Web）／480円（アプリ）、30日無料 | 無制限 | 範囲指定（有料は前後10年との記事） | 非公式MCP（API経由） | 無料版範囲は情報が割れる |
| ワンバンク | 未検証 | — | — | — | 内蔵AI（埋蔵金チェッカー、チャット） | 自社カード中心 |
| OsidOri | 未検証 | 未検証 | — | — | — | 夫婦共有向け |
| Dr.Wallet | 未検証 | 未検証 | — | — | — | レシート入力代行 |
| 楽天e-NAVI | あり（無料） | 0円 | — | 請求月別 | なし | 楽天カード分のみ |
| 三井住友 Vpass | あり（無料、CSVのみ） | 0円 | — | 月別（期間は要確認） | なし | 自社カード分のみ |
| PayPay | あり（無料） | 0円 | — | 最大1年／回、過去2年 | なし | 有効期限24時間、UTF-8 |

- 「範囲指定で一括出力」できるZaimの方が、長期間を1ファイルで得る点ではMF ME Web版（月別）より楽な可能性がある。MF MEはアプリ版の年単位出力で補える。
- 既にMoneytreeを使っているユーザーの場合、乗り換えると過去明細の再取得範囲が金融機関依存になるため、過去12か月分が新アプリで揃うとは限らない。その場合はカード会社／銀行／PayPayの公式CSV（無料）で不足月を補うのが確実。
- ChatGPTでよいならMF ME公式アプリが最も手間が少ないが、依頼はClaudeでの分析なのでCSV経路が前提になる。

### Gaps
- 新規連携時に各アプリが過去何か月分の明細を取り込めるか：未調査（金融機関ごとに異なる）。
- MF MEとZaimの連携金融機関数・分類精度の定量比較：数字を取得できず。
- Zaim CSVに振替フラグ相当の列があるか：未確認。
