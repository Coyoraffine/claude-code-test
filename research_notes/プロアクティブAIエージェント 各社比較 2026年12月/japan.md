# 日本企業のプロアクティブ／エージェント型AIアシスタント：できること・できないこと（2026-12-12時点）

> 調査方法の注意：このセッションでは一次ソースのページ本文を取得（WebFetch）できなかった（www.lycorp.co.jp、www.watch.impress.co.jp、prtimes.jp、webtan.impress.co.jp がネットワーク許可外で名前解決エラー）。そのため、以下の記載はすべて、引用URLのページに対する Web 検索結果の抜粋・要約に基づく。公式リリースの文言との一字一句の照合はできていない。数値・日付は可能な範囲で複数ソースを突き合わせたが、食い違いは本文に明記した。Web 検索の上限にも達したため、KDDI の個人向けエージェント、tsuzumi、Sakana AI、海外製エージェントの日本提供状況は深掘りできていない（各 Gaps に記載）。
> ステータス表記：【提供中】＝一般ユーザーが使える／【ベータ】／【パイロット】＝限定モニター／【発表のみ】＝発表済みで未提供／【報道・未確認】＝二次情報のみ。

## 1. LINEヤフー「Agent i」（旧 LINE AI＋Yahoo! JAPAN AIアシスタント）※2026年の名称変更・新ブランド

### Takeaway
2026年4月、LINEヤフーは「LINE AI」と Yahoo! JAPAN「AIアシスタント」を統合して新ブランド「Agent i」を始めた。日本企業の消費者向けエージェントの中では、プロアクティブ機能が最も進んでいる。9月11日に始まった「タスク機能」で、定期実行・条件トリガー（値下がり）・バックグラウンドでの情報収集・LINE／Yahoo! JAPANアプリへのプッシュ通知が実際に使える。一方、一般ユーザー向けの予約・購入・決済の代行は2026年11月時点でまだ提供されていない（予定として発表済み）。

### Cited Findings
**名称変更・提供状況・時系列**
- 【提供中】2026年4月20日（記事によっては21日）、Yahoo! JAPAN の「AIアシスタント」と LINE の「LINE AI」を統合した新ブランド「Agent i」の提供が始まった。LINE と Yahoo! JAPAN の両アプリから使え、専用アプリは不要、基本料金は無料。開始時の領域エージェントは「お買い物」「おでかけ」「天気」など7種類で、一部はβ版 — [ネットショップ担当者フォーラム（Yahoo!ニュース）](https://news.yahoo.co.jp/articles/b9ab96ec15dccba4ff3ac169714dbe9ca3f92666); [CodeCamp](https://trends.codecamp.jp/blogs/media/news3245); [AIsmiley：LINE AIからの変更点](https://aismiley.co.jp/ai_news/line-ai-agent-i-function/)
- 公式ストーリーの見出しは「『AIが代わりに動く』時代へ 新エージェント『Agent i』発表」（2026-04-21） — [LINEヤフー](https://www.lycorp.co.jp/ja/story/20260421/aiagent.html)
- 開始時の解説記事は「2026年6月までにメモリ機能やタスク代行機能を実装予定」としていた。実際にはメモリが6月5日、タスク機能が9月11日に提供された（タスクは予定より遅れた） — [growthseed](https://growthseed.jp/experts/ai/line-agent-i/)
- 領域エージェントは開始時の7から、2026年8月28日時点で累計27へ増えた（約4倍）。2026年10月までに累計40へ広げる計画 — [ECのミカタ](https://ecnomikata.com/ecnews/ec_site_operation/51506/)
- 【提供中】2026年11月10日に独立アプリ（iOS）を公開した。対応は iPhone（iOS 18.0以降）と iPad（iPadOS 18.0以降）で、ウィジェットからも起動できる。Android 版は「順次提供予定」。App Store 上は無料。「推し活」などが加わり、領域エージェントは累計40領域（β版を含む） — [ITmedia Mobile](https://www.itmedia.co.jp/mobile/articles/2611/10/news078.html); [Web担当者Forum](https://webtan.impress.co.jp/n/2026/11/11/53586); [LINEヤフー リリース](https://www.lycorp.co.jp/ja/news/release/020972/)
- 利用規模は「1200万DAU」と報じられている（2026年8月のプロトタイプ発表時の記事） — [aifriends](https://aifriends.jp/line-yahoo-agent-i-8-prototypes/)

**P1 自発的な提案**
- チャット中に Agent i がタスクを提案し、ユーザーはワンタップで登録できる — [Web担当者Forum](https://webtan.impress.co.jp/n/2026/09/14/53289); [INTERNET Watch](https://internet.watch.impress.co.jp/docs/news/2140184.html)
- 【発表のみ／プロトタイプ】2026年8月28日に報道機関向けに公開したプロトタイプ8種：カレンダー、トーク／アルバム動画、WEB操作ガイド、スクショ管理、目覚まし、ショート動画作成、情報自動追跡、ペットライフ。カレンダーは、ポスターや予約画面のスクリーンショットを AI が解析して未登録の予定を見つけ、登録を提案する。登録するかどうかはユーザーが決める。8種とも開発中で、「26年度中より順次提供予定」 — [LINEヤフー リリース 020773](https://www.lycorp.co.jp/ja/news/release/020773/); [ECのミカタ](https://ecnomikata.com/ecnews/ec_site_operation/51506/); [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2136578.html); [INTERNET Watch](https://internet.watch.impress.co.jp/docs/news/2136699.html); [トラベルボイス](https://www.travelvoice.jp/20260831-160423)

**P2〜P5 タスク機能（2026-09-11 提供開始）**
- 【提供中】「情報収集など日常の作業を自律的・継続的に代行し、通知する『タスク機能』」。知りたい情報をタスクとして登録すると、Agent i が情報を集めて指定のタイミングで知らせる — [LINEヤフー リリース 020805](https://www.lycorp.co.jp/ja/news/release/020805/); [日経](https://www.nikkei.com/article/DGXZRSP712479_R10C26A9000000/); [AI Watch](https://ai.watch.impress.co.jp/docs/news/2140121.html)
- P2：キーワードのタスクは、毎日・毎週などの実行頻度に加えて曜日と時刻も指定できる — [Web担当者Forum](https://webtan.impress.co.jp/n/2026/09/14/53289); [INTERNET Watch](https://internet.watch.impress.co.jp/docs/news/2140184.html)
- P3：「お買い物」エージェントに商品を登録すると、ユーザーが指定したタイミングで複数のECサイトの価格を確認し、指定額以上値下がりしたら通知する。通知は条件を満たしたときの1回だけで、その後は追跡を終える — [Impress Watch（Yahoo!ニュース）](https://news.yahoo.co.jp/articles/6a077be47b1385f3ed8649f5e43f50c9c55e3435); [AIレビュー](https://ai-review.jp/news/216/)
- P5：結果は Agent i のトップ画面に表示されるほか、Yahoo! JAPAN アプリや LINE アプリのプッシュ通知でも届く — [Web担当者Forum](https://webtan.impress.co.jp/n/2026/09/14/53289); [AppBank](https://www.appbank.net/2026/09/13/iphone-news/3103068.php)
- 登録したタスクの変更・削除はマイページから行う。通知の内容は AI がまとめたものなので、価格は元のページで確認するよう案内されている — [Web担当者Forum](https://webtan.impress.co.jp/n/2026/09/14/53289)
- 公式発表は、今後「店舗の予約や商品の購入など」へ代行範囲を広げる予定としている（＝現時点では情報収集と通知が中心） — [LINEヤフー リリース 020805](https://www.lycorp.co.jp/ja/news/release/020805/); [ECのミカタ](https://ecnomikata.com/ecnews/ec_site_operation/51643/)

**A3／A4 トークルームでの動作（Agent i in chat → 「お願い」機能）**
- 【発表】2026年7月2日（LINE 15周年）に「Agent i in chat」を発表した。1:1 とグループのトークで呼び出し、会話の文脈から質問への回答やタスク実行を支援する。予定している機能はタスク整理、カレンダー登録、アルバム作成、メッセージ要約、割り勘計算。2026年内にリリースし、大半の機能は2026年度内に提供する計画 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2121879.html); [AI Watch](https://ai.watch.impress.co.jp/docs/news/2121849.html); [ネットショップ担当者フォーラム](https://netshop.impress.co.jp/n/2026/07/03/16352)
- 【提供中】2026年12月7日に「お願い」機能の提供が始まった。メッセージ入力欄の下の「お願い」ボタンか「@Agent i」で呼び出す。直近300件までのテキストメッセージを参照し、回答はトークの参加者全員に表示される — [TechnoEdge](https://www.techno-edge.net/article/2026/12/07/5924.html); [Web担当者Forum](https://webtan.impress.co.jp/n/2026/12/08/53731); [Yahoo!ニュース](https://news.yahoo.co.jp/articles/45e42c8271fc5ca789901e4d5960c3c2c156e734); [@DIME](https://dime.jp/genre/2179207/)
- 7月の「Agent i in chat」の機能（カレンダー登録・アルバム作成など）が12月の「お願い」にどこまで含まれるかは、検索結果からは確認できなかった。
- AIsmiley は、2026年6月22日に LINE のトークリストへ Agent i の入口が設けられたと報じている — [AIsmiley](https://aismiley.co.jp/ai_news/line-yahoo-agent-in-chat/)

**A5 予約・購入・決済（PayPay／Yahoo!ショッピング／ミニアプリ）**
- 【発表のみ】LINE 15周年では、LINE 公式アカウントの新商品案内から購入予約までを Agent i が行うデモが披露された。ミニアプリタブとエージェントの連携（近くのすぐ入れる飲食店を探して順番待ち・予約する等）も構想として示された。LINEギフトの対象をグループのEC商品全体に広げ、PayPay とつなぐことで、LINE 上で提案から決済までを完結させる方針 — [AI Watch](https://ai.watch.impress.co.jp/docs/news/2121985.html)
- ❌ 2026年11月17日時点では、一般ユーザー向けに店舗予約や商品購入を Agent i が代わりに済ませる機能は提供されていない（二次情報） — [ai-revolution](https://ai-revolution.co.jp/media/what-is-lineyahoo-agent-i/)
- 食い違い：法人向け開発者支援サイトは「ミニアプリ統合でAI提案から予約・決済までLINE内で完結」「法人向けは2026年夏予定」と書いている — [line-dev-support](https://line-dev-support.com/news/line-yahoo-agent-i-mini-app-integration/)。通販新聞の見出しは「買い物代行も頼めるAIエージェントを提供」（記事日付は未確認） — [通販新聞](https://www.tsuhannews.jp/news/detail/75471)。いずれも、一般ユーザー向けの決済代行が提供済みだと裏付けるものではない。
- 「日程調整」エージェントは友だちとの候補日決めを手伝う機能で、店舗の予約代行ではない — [ai-revolution](https://ai-revolution.co.jp/media/what-is-lineyahoo-agent-i/)
- Yahoo!ショッピングでは、Agent i が商品選びを手伝う（2026-10-05、ソフトバンクニュース） — [ソフトバンクニュース](https://www.softbank.jp/sbnews/entry/20261005_02)
- Yahoo!ショッピングでは、AI機能利用者のCVRが未利用者の1.7倍、AI経由の取扱高比率は22%。エージェント経由の手数料は「AI購買サポート」でテスト中で、収益化はユーザー課金／Agent型広告／手数料／企業向け課金を検討中。Agent型広告はディスプレイ広告が7月、検索連動型ショッピング広告が8月末から課金対象（2026-11-17） — [ネットショップ担当者フォーラム](https://netshop.impress.co.jp/e/2026/11/17/17052)
- Agent i 内での広告テスト配信の告知（2026-07-24） — [LINEヤフー for Business](https://www.lycbiz.com/jp/news/ly-ads/20260724-01/)
- 2026年11月の発表として「Agent i」「AIモード」「新広告面」がまとめて報じられている — [Web担当者Forum](https://webtan.impress.co.jp/e/2026/11/17/53552)

**A6 生成・ファイル**
- 【提供中】2026年6月5日に画像生成機能を追加した。テキストからの生成と、アップロード画像の加工・修正に対応し、1日あたりの回数上限がある。OpenAI の API を使用 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2114822.html); [INTERNET Watch](https://internet.watch.impress.co.jp/docs/news/2114878.html); [BigGo](https://finance.biggo.jp/news/B8Nqq54B6tLPsnrZzjXm)
- コード実行や文書ファイル生成についての記述は見つからなかった。

**M1 メモリ・パーソナライズ**
- 【提供中】2026年6月5日にパーソナライズ／メモリ機能を追加した。会話中の有用な情報を自動で保存し、回答に生かす。メモリは4月から段階的に生成されている。設定画面からメモリの削除や機能のオフができる。今後は「お買い物」「おでかけ」などの領域エージェントでもメモリを使う予定 — [Impress Watch](https://www.watch.impress.co.jp/docs/news/2114822.html); [ECのミカタ](https://ecnomikata.com/ecnews/ec_site_operation/50764/); [innovatopia](https://innovatopia.jp/ai/ai-news/107544/)
- 口調（ツンデレ、執事など）も変えられる — [ITmedia NEWS](https://www.itmedia.co.jp/news/article/2606/08/1260608100/)
- 開発者イベント「Tech-Verse 2026」の基調講演で、「記憶をリアルタイム集約する新構想」が示された — [ケータイWatch（Yahoo!ニュース）](https://news.yahoo.co.jp/articles/d9b218b133487df099bf17faf1df91e66467373e)

**基盤モデル**
- OpenAI や Google など複数の LLM を、機能に応じて使い分けている（Tech-Verse 2026） — [ケータイWatch（Yahoo!ニュース）](https://news.yahoo.co.jp/articles/d9b218b133487df099bf17faf1df91e66467373e)。具体的なモデル名は非公開と整理する記事もある — [ai-career-japan](https://ai-career-japan.jp/posts/line%E3%83%A4%E3%83%95%E3%83%BC-agent-i-%E5%85%A5%E9%96%802026/)

**法人向け**
- 【提供中（二次情報）】広告・販促の日常運用を支援する法人向け「Agent i Biz」が2026年10月27日に提供された — [ai-revolution](https://ai-revolution.co.jp/media/what-is-lineyahoo-agent-i/)

**S1／プライバシー・批判**
- ITmedia Mobile が「私のデータ、AIの学習に使われる？」について LINEヤフーに取材した。過去の個人情報漏えい問題への懸念について、広報はデータを主に国内サーバで保管すると回答した（2026-05-25） — [ITmedia Mobile](https://www.itmedia.co.jp/mobile/spv/2605/25/news011.html)
- 公式の説明では、入力データが LLM ベンダー側の学習に使われることはない。LINE の設定からオプトアウトでき、オプトアウトしても基本機能は使える（パーソナライズ精度は下がる） — [ITmedia Mobile](https://www.itmedia.co.jp/mobile/spv/2605/25/news011.html)
- 批判的なブログ記事の指摘：同意画面に「直近の LINE メッセージ最大300件を利用する可能性」とあり、データが海外の推論基盤（OpenAI／Google）へ送られる。求められる個人情報が多い。予約・購入の代行には行動履歴・位置情報・決済情報が必要になる。いずれも個人の見解を含み、一次資料では未確認 — [corecon（いろは）](https://iroha.corecon.co.jp/post-35499/); [note 黒猫さん](https://note.com/no_gimmick/n/ne3df6dfacaa1); [はてなブログ プライバシー設定比較](https://citywalk2020.hatenablog.com/entry/2026/11/29/200000)
- 確認ステップの例：カレンダーのプロトタイプは「登録の提案」までで、登録するかどうかはユーザーが判断する — [ECのミカタ](https://ecnomikata.com/ecnews/ec_site_operation/51506/)。値下がり通知は、元ページで価格を確認するよう案内している — [Web担当者Forum](https://webtan.impress.co.jp/n/2026/09/14/53289)

### Inferences
- 日本企業の消費者向けで「ユーザー定義のスケジュール／条件トリガー＋バックグラウンド実行＋プッシュ通知」を一般提供と確認できたのは、Agent i のタスク機能だけだった（ChatGPT の Tasks や Pulse に相当する位置づけ）。
- 「エージェント化」の到達点は、2026年12月時点では情報収集・通知・会話内支援（要約・回答）まで。予約・購入・決済の実行は、PayPay やミニアプリとの連携も含めて発表・テストの段階にある。
- 「お願い」機能はトークで AI の回答を参加者全員に表示するもので、ユーザー本人として第三者にメッセージを送る代理送信ではないとみられる（A3 は限定的）。

### Gaps
- タスク機能の上限（登録数、頻度の下限）、対象ECサイトの範囲、無料と LYPプレミアムの差は確認できなかった。料金に「無料／LYPプレミアム／月750円の使い放題」と書く記事があるが、裏付けは取れていない — [ai-revolution](https://ai-revolution.co.jp/media/what-is-lineyahoo-agent-i/)
- 「お願い」機能でカレンダー登録・アルバム作成が実際に動くかどうか。
- Agent i Biz の自律実行（広告運用の自動変更など）の範囲。
- Android 版独立アプリの提供日。

## 2. NTTドコモ「SyncMe（シンクミー）」とドコモ／NTTのエージェント

### Takeaway
SyncMe は、dアカウントのデータで「先回りして提案する」ことを中心に据えたパーソナルAIエージェント。2026年3月2日に発表され、パイロット版（モニター限定）が始まった。全ユーザー向けの提供は「2026年夏ごろ」から秋に延期され、12月1日時点でも開始日は発表されていない（二次情報）。予約・購入などの実行機能は確認できなかった。

### Cited Findings
- 【発表／パイロット】2026年3月2日、ドコモがパーソナルAIエージェント「SyncMe」を発表し、パイロット版のモニター募集を始めた — [ドコモ公式PDF](https://www.docomo.ne.jp/binary/pdf/info/news_release/topics_260302_h1.pdf); [ITmedia Mobile](https://www.itmedia.co.jp/mobile/articles/2603/02/news114.html); [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2088259.html)
- 公式は「2026年夏ごろにすべてのお客さまにサービス提供を開始」としていた — [すまほん!!](https://smhn.info/202603-postpet); [ドコモ公式PDF](https://www.docomo.ne.jp/binary/pdf/info/news_release/topics_260302_h1.pdf)
- P1：ユーザーの意図や背景を理解し、AI が先回りして提案する。文脈を明示しなくても意図をくんで答える点が最大の特徴とされる — [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2088259.html)
- P4／A1【発表のみ】：「先回り情報収集機能」を夏ごろに提供する予定だった。ニュース記事や過去の相談に関連する旅行先の情報などをネット上から幅広く集める — [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2088259.html)
- M1：「ワタシ診断」では、好みの写真をアップロードし、dアカウント情報と組み合わせて性格や特徴を学習させる。対話履歴に基づくメモリー機能があり、使うほど個別に最適化される「成長モデル」 — [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2088259.html); [ASCII.jp](https://ascii.jp/elem/000/004/381/4381321/)
- 前田社長は MWC で独自AIエージェントを発表し、「蓄積されたデータを価値に」と述べた — [日経ビジネス](https://business.nikkei.com/atcl/gen/19/00550/030600112/)
- 料金：まずは無料で提供し、今後は市場の状況を見て検討する。アイテム課金やサブスクも検討中で、使い放題への歯止めが課題 — [ケータイWatch インタビュー](https://k-tai.watch.impress.co.jp/docs/interview/2091188.html); [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2088259.html)
- 延期：2026年8月6日の決算会見で、前田社長がリリースを夏から秋に延ばすと明らかにした。理由は機能強化 — [ケータイWatch](https://k-tai.watch.impress.co.jp/docs/news/2131151.html)
- 12月1日時点の状況（二次情報）：開始日は発表されておらず、サービスページは「COMING SOON」のまま。使えるのは当選した先行モニターだけ。11月4日の決算会見で詳細発表の予定が示されたが、その発表は確認できていない。提供開始時の対象は18歳以上 — [issoh](https://www.issoh.co.jp/tech/details/11384/)
- 「AIの身分証」のプロトタイプにも触れたまとめ記事がある（2026年5月、二次情報） — [katsublo](https://biz.katsublo.com/docomo-syncme-ai-agent-mwc2026/)
- モニターの体験記がある（個人 note） — [note Kazuhiko](https://note.com/kazuhiko0317/n/n1d6a29f2cc73)
- 背景：日経は、ドコモが1億超のIDを使った個人向けAIエージェントを始めると報じていた — [日経](https://www.nikkei.com/article/DGXZQOUC022I40S5A300C2000000/)。なお、ドコモは2017年にも「先読み、ご提案が可能な『AIエージェントサービス』」（2018年春提供）を発表している（歴史的な経緯） — [ドコモ 2017](https://www.docomo.ne.jp/info/news_release/2017/10/18_05.html)

**ドコモ／NTTの法人向け（簡潔に）**
- 【提供中】ネットワーク保守業務向けのAIエージェントシステムを2026年2月4日から商用利用している — [ドコモ](https://www.docomo.ne.jp/info/news_release/2026/02/25_01.html)
- 【提供中】NTTドコモビジネスとエクサウィザーズが、専用環境で使える「クローズドAIエージェント」を2026年8月17日に始めた — [NTTドコモビジネス](https://www.ntt.com/about-us/press-releases/news/article/2026/0817.html)
- 【発表】「docomo business ANCAR」に AIエージェントとマーケティングの新機能を追加。マーケティング機能は2026年12月に提供開始予定（2026-10-28発表） — [NTTドコモビジネス](https://www.ntt.com/about-us/press-releases/news/article/2026/1028.html)
- 20種のAIエージェントを使った業界別ソリューション（2025-06-19） — [NTTドコモビジネス](https://www.ntt.com/about-us/press-releases/news/article/2025/0619.html)

### Inferences
- SyncMe は「先回り（P1）」と「パーソナライズ（M1）」を前面に出しているが、確認できた実装はパイロット段階の対話・診断・メモリまで。スケジュール実行・通知・外部アクションの具体的な仕様は公表情報からは見えない。比較表では大半を「?」または「⚠️（パイロット）」とするのが妥当。

### Gaps
- SyncMe の基盤モデル（自社の tsuzumi か、他社LLMか）、対応OS、プッシュ通知の有無、ドコモの各サービス（d払い、dポイント等）での実行（決済・予約）の可否は見つからなかった。
- tsuzumi を使った消費者向けエージェントの情報は、検索上限のため調べられなかった。
- 12月12日時点で正式版の提供日が発表されたかどうか（最新の情報は12月1日付の二次情報のみ）。

## 3. SoftBank / SB OAI Japan「クリスタル・インテリジェンス（Cristal intelligence）」とソフトバンクの消費者向け

### Takeaway
クリスタル・インテリジェンスは大企業向けの経営変革ソリューションで、2026年中に提供を始めるとされてきた。2026年2月に OpenAI の法人基盤「Frontier」をベースにする方針へ変わったが、11月初旬時点で外部企業向けの正式な一般提供と価格は確認できなかった。ソフトバンクが自社ブランドで出す消費者向けの自律エージェントは見つからず、個人向けは Perplexity Pro の提供と、グループ会社 LINEヤフーの Agent i が担っている。

### Cited Findings
- 【発表】2025年11月5日に合弁会社「SB OAI Japan」が発足した。持分はCホールディングス（ソフトバンク側）50%、OpenAI 50%。OpenAI の法人向け製品に日本向けの導入・運用支援を組み合わせ、「クリスタル・インテリジェンス」として2026年に国内で独占展開する — [ソフトバンク プレスリリース](https://www.softbank.jp/corp/news/press/sbkk/2025/20251105_02/); [マイナビ TECH+](https://news.mynavi.jp/techplus/article/20251105-3629058/); [Impress Watch](https://www.watch.impress.co.jp/docs/news/2060747.html)
- ソフトバンク自身が最初のユーザーとして導入し、導入・運用のノウハウをためる — [ソフトバンク プレスリリース](https://www.softbank.jp/corp/news/press/sbkk/2025/20251105_02/)
- 宮川社長は合弁会社の本格始動にあたり「Crystalは異次元」と述べた — [BUSINESS NETWORK](https://businessnetwork.jp/article/31194/)
- 【2026年の変更】2026年2月、OpenAI の法人向けAIプラットフォーム「Frontier」を基盤に展開を加速すると発表した — [AIsmiley](https://aismiley.co.jp/ai_news/softbank-openai-frontier/)
- 新中期経営計画「Activate AI for Society」（2026-05-29）の関連記事では、2026年中に提供を始め、まず大企業への導入を進めるとしている — [ソフトバンクニュース](https://www.softbank.jp/sbnews/entry/20260529_01)
- 2026年11月6日時点で、企業向けの正式な提供開始は発表されておらず、価格も未公表（第三者まとめサイト） — [postation](https://www.postation.jp/ai/softbank-corp/products/crystal-intelligence)
- SB OAI Japan の会社情報 — [SB OAI Japan About](https://www.sb-oai.co.jp/about/)。ソフトバンクのクリスタル・インテリジェンス解説 — [ai.softbank](https://ai.softbank/insights/005/)
- 消費者向け：「Perplexity Pro for SoftBank」をソフトバンク・ワイモバイル・LINEMO の利用者に提供している。2025年6月からオプションサービスとなり、キャンペーンは6カ月無料、7カ月目以降は月額2,950円。提供元は Perplexity AI, Inc. で、ソフトバンクのサービスではない — [ソフトバンク](https://www.softbank.jp/mobile/info/personal/news/service/20250528a/); [Y!mobile](https://www.ymobile.jp/service/perplexity-ai/)
- ソフトバンクの自社メディアも LINEヤフー Agent i の Yahoo!ショッピングでの使い方を紹介している（グループとしての消費者向けエージェントは Agent i） — [ソフトバンクニュース](https://www.softbank.jp/sbnews/entry/20261005_02)

### Inferences
- クリスタル・インテリジェンスの「プロアクティブ性」（社内データを常時監視して提案するなど）は、Frontier ベースのエンタープライズエージェントとして想定されているとみられる。ただし、トリガー・実行範囲・承認フローの具体的な仕様は公表情報から確認できず、比較表ではほぼ「?」となる。

### Gaps
- クリスタル・インテリジェンスの導入企業（ソフトバンクグループ外）、価格、機能仕様（自律実行の範囲、人の承認ポイント）は見つからなかった。
- ソフトバンク利用者向けの独自の消費者エージェント（例：Gemini や ChatGPT のバンドル）が2026年に出たかどうかは、検索上限のため確認できなかった。

## 4. KDDI / au

### Takeaway
2026年に確認できた KDDI のエージェントは、問い合わせ対応（au PAY 等）の自律型AIエージェントが中心。個人向けAIエージェントは「2026年6月にも発表へ」と報じられたが、その後の発表・提供は確認できなかった。

### Cited Findings
- 2025年6月24日、RCS 公式アカウント「PontaパスPonta（見習い）」を始めた。Pontaパスの特典案内や日常の相談に応じる AI アシスタント（2025年の情報） — [NFT-TIMES](https://nft-times.jp/ai/120375/)
- 2025年11月26日、人間の応対を学習し、自律的にファクトチェックするAIエージェントを au のチャットサポート窓口に導入した。応対時間を7割削減 — [ITmedia NEWS](https://www.itmedia.co.jp/news/articles/2511/26/news110.html); [Impress Watch](https://www.watch.impress.co.jp/docs/news/2066460.html); [日経](https://www.nikkei.com/article/DGXZQOUC264AW0W5A121C2000000/)
- 【提供中】2026年3月10日から、お客さまセンターの応対実績をもとに独自開発した自律型AIエージェントで問い合わせに対応している。音声の「auサポート AIアドバイザー」とテキストの「チャットサポート」の2チャネルで、対象は au PAY（一部除く）、au PAY カード、Pontaポイント。2026年度内にauサービスの全問い合わせへ広げる予定 — [KDDI広報 X](https://x.com/kddipr/status/2031173189250986297); [電波新聞デジタル](https://dempa-digital.com/article/710233); [IoT NEWS](https://iotnews.jp/ai/272228/)
- 【報道・予定】KDDI がコンシューマー向けAIエージェントを6月にも発表する、と報じられた（2026-05-13） — [au Webポータル](https://article.auone.jp/detail/1/3/7/369_7_r_20260513_1778652057091007)

### Inferences
- 6月の発表予定以降の続報が検索で出てこなかったことから、12月時点でも au の個人向けエージェントは大々的に一般提供されていない可能性がある。ただし、検索上限のため断定できない。

### Gaps
- KDDI の個人向けAIエージェントの名称・機能・提供状況（6月以降）。Google Gemini や Perplexity との提携内容の2026年の更新。いずれも検索上限のため未確認。

## 5. 楽天グループ「Rakuten AI」

### Takeaway
Rakuten AI は、2025年7月に Rakuten Link で本格提供を始めた後、2026年に楽天市場アプリ（1月）、楽天カード（2月）、楽天ミュージック（9月）、楽天トラベルのレンタカー（11月）と、エコシステム全体へ広がった。中身は対話による提案・検索と、利用データを使ったパーソナライズ。定期実行・条件トリガー・プッシュ通知の機能は確認できなかった。

### Cited Findings
- 【提供中】2025年7月30日、エージェント型AIツール「Rakuten AI」の本格提供を始め、楽天モバイルの「Rakuten Link」に搭載した（2025年の情報） — [楽天グループ](https://corp.rakuten.co.jp/news/press/2025/0730_01.html); [楽天モバイル](https://corp.mobile.rakuten.co.jp/news/press/2025/0730_01/)
- 【提供中】2026年1月5日、楽天市場のスマホアプリに搭載した。ホーム画面右下のアイコンから起動し、予算・目的・利用シーンをテキスト・音声・画像で入力して商品を探す。気候・流行・社会情勢などのトレンドも Web の自然検索結果から反映する。今後は楽天のマーケティングデータを使った提案を予定 — [ネットショップ担当者フォーラム](https://netshop.impress.co.jp/n/2026/01/07/15383); [Web担当者Forum](https://webtan.impress.co.jp/n/2026/01/06/51959); [PR TIMES](https://prtimes.jp/main/html/rd/p/000002566.000005889.html); [ビジネス相談（全ユーザー実装・5億点）](https://b-soudan.impress.co.jp/article/detail/1525)
- 効果：AIコンシェルジュの利用で購入決定までの時間が約41%短縮し、平均注文額が約17%増えた（2026-08-05） — [ネットショップ担当者フォーラム](https://netshop.impress.co.jp/e/2026/08/05/16435)
- 構想：楽天市場に「AI店長」を置く。三木谷氏が「スーパーエージェント」構想を語った（2026-08-05） — [ITmedia Mobile](https://www.itmedia.co.jp/mobile/articles/2608/05/news099.html)
- 【提供中】2026年2月、楽天カード Lite アプリにAIエージェントを搭載した。カード明細データをもとに個人に合わせた情報を出し、会員は無料。日本語版の楽天カードアプリにも年内に展開予定（発表日は2月18日・19日の両方の表記がある） — [Rakuten（英文リリース）](https://global.rakuten.com/corp/news/press/2026/0219_02.html); [PYMNTS](https://www.pymnts.com/credit-cards/2026/rakuten-ai-agent-offers-card-users-spending-insights/)
- 【提供中】2026年9月16日、楽天ミュージックのアプリに「Rakuten AI for Music」を搭載した。有料プラン会員向け — [Rakuten（英文リリース）](https://global.rakuten.com/corp/news/press/2026/0916_02.html)
- 【提供中】A5関連：2026年11月17日、楽天トラベルの Rakuten AI にレンタカー検索と予約を加えた。チャットで細かいニーズを聞き取り、レンタカーの推薦から予約までを支援する — [Rakuten（英文リリース）](https://global.rakuten.com/corp/news/press/2026/1117_01.html)
- 楽天の各リリースは、AIエージェントを「楽天エコシステムへの入口」と位置づけている — [Rakuten（英文リリース）](https://global.rakuten.com/corp/news/press/2026/0219_02.html)
- 未確認：法人向け「Rakuten AI for Business」が GPT-5 を搭載し月額1,100円（税込）、2026年8月6日に Anthropic の Claude を使った機能を追加したとする調査資料がある。資料自体が AI 生成と明記しており、一次情報では確認できていない — [yorozuipsc PDF](https://yorozuipsc.com/uploads/1/3/2/5/132566344/060ad9e6c145cf1e248e.pdf)

### Inferences
- 楽天トラベルのレンタカーは「予約まで支援」と書かれているが、AI が決済まで自律的に完了するのか、予約画面へ誘導してユーザーが確定するのかは抜粋からは読み取れない（比較表では ⚠️）。
- 楽天のプロアクティブ性は、楽天カードの明細に基づく提案などパーソナライズ型に限られる。ユーザーが定義するスケジュール型タスクは見つからなかった。

### Gaps
- Rakuten AI の基盤モデル（2025年の発表では OpenAI 等との組み合わせとされたが、2026年の確認はできていない）、プッシュ通知の有無、楽天ペイでの決済代行の有無、メモリ機能の仕様。

## 6. メルカリ／リクルート／PayPay（エージェント型ショッピング・予約）

### Takeaway
2026年12月時点で、メルカリ・リクルート（ホットペッパー、じゃらん）・PayPay が、一般ユーザーの代わりに自律的に購入・予約・決済を行うエージェントを提供したことは確認できなかった。確認できたのは、生成AIによる出品補助（メルカリ）、観光の実証（じゃらん）、エージェンティックコマースへの言及（Stripe と PayPay）にとどまる。

### Cited Findings
- メルカリ「AI出品サポート」：写真を撮ってカテゴリーを選ぶと、商品名と説明文が自動生成される。iOS・Android・Web で使え、初期設定で順次「オン」になる — [メルカリ PR TIMES](https://prtimes.jp/main/html/rd/p/000000366.000026386.html); [メルカリ ヘルプ](https://help.jp.mercari.com/guide/articles/1867/)
- メルカリは、AIロボットで出品・検品を自動化する研究開発が GENIAC に採択された（研究・実証段階） — [NOVAIST](https://novaist.jp/articles/mercari-geniac-ai-robots/); [日本ネット経済新聞（Yahoo!ニュース）](https://news.yahoo.co.jp/articles/b4e7569452b93f4f7805c770d735b510e02df70f)
- リクルート：じゃらんリサーチセンターが静岡県熱海市で「AIエージェント」による観光DXを実証する（2026年2月） — [日経](https://www.nikkei.com/article/DGXZRSP703577_W6A220C2000000/)
- PayPay：PayPay 自身のエージェント決済の発表は見つからなかった。Stripe は国内で PayPay 対応の決済を提供し、次の大きなテーマを「エージェンティックコマース」としている — [ECのミカタ](https://ecnomikata.com/original_news/49409/)
- PayPay と LINE の連携による「提案から決済まで LINE 上で完結」は、LINEヤフーの構想として発表されている（第1章参照） — [AI Watch](https://ai.watch.impress.co.jp/docs/news/2121985.html)
- OpenAI×Stripe の Instant Checkout は日本未対応と整理する記事がある（二次情報） — [Yoii](https://yoii.jp/posts/agentic-commerce-payment-guide)

### Inferences
- 日本の「AIが決済まで実行する」消費者向けサービスは、12月時点でまだ空白に近い。最も近いのは楽天トラベルのレンタカー予約支援と、LINEヤフーが発表・テスト中の機能。

### Gaps
- ホットペッパー（グルメ・ビューティー）の AI 予約、PayPay の AI 機能（家計簿・提案など）の2026年の状況は、検索上限のため確認できなかった。

## 7. 法人向け日本企業エージェント（簡潔）

### Takeaway
NEC・富士通・日立・NTTドコモビジネスは、業務自動化の自律エージェントを2026年に提供・強化した。2026年には国内IT大手が相次いで Anthropic と提携したとも報じられている。プロアクティブなトリガー（イベント駆動など）の詳細は、確認できた範囲では限られる。

### Cited Findings
- NEC：Web ブラウザ上の業務を自動化するAIエージェントを開発した。社員の操作ログや社内規定から業務ノウハウを取り出し、エージェントの知識として実行する。2026年1月から提供 — [日経クロステック](https://xtech.nikkei.com/atcl/nxt/news/24/02781/); [MONOist](https://monoist.itmedia.co.jp/mn/articles/2512/25/news034.html); [DIGITAL X](https://dcross.impress.co.jp/docs/news/004429.html)
- NEC が AIエージェントだけで構成する部門を新設したという記事がある（二次情報、要確認） — [日経ギャルズ（emmary）](https://www.emmary.jp/ngals/20260810-134675/)
- 富士通・日立・NEC が相次いで Anthropic と提携したとまとめる記事がある。富士通は Takane・Kozuchi とのマルチモデル戦略（2026年5月）、日立は Lumada 3.0 の強化 — [BigGo ファイナンス](https://finance.biggo.jp/news/tqgDaZ4BaoGGrU-IWWD5)（アグリゲーター。一次情報未確認）
- NTTドコモ／NTTドコモビジネスの法人向けエージェントは第2章を参照（ネットワーク保守エージェントは2026年2月から商用、クローズドAIエージェントは8月提供）。
- KDDI の自律型問い合わせ対応エージェントは第4章を参照。

### Inferences
- 法人向けは、ブラウザ操作の代行（NEC）や閉域で動くエージェント（ドコモビジネス）など、消費者向けより実行系（A1/A2）が先に進んでいる。

### Gaps
- 富士通 Kozuchi AI Agent の会議参加などのプロアクティブ機能の2026年の更新、日立のエージェントの仕様、Sakana AI の2026年のエージェント製品は、検索上限のため未確認。

## 8. 海外製プロアクティブエージェントの日本提供状況（簡潔・参考）

### Takeaway
他の調査者が担当する範囲のため参考程度。検索の途中で、海外製の個人向けエージェントの日本展開を伝える日本語記事が出てきたが、二次情報が多く、記述が食い違っている。

### Cited Findings
- Meta の個人向けAIエージェント「Muse」は米国で提供が始まった（2026年9月）。WhatsApp や専用アプリで予定・買い物・旅行の手配まで代行する — [gihyo.jp](https://gihyo.jp/article/2026/09/meta-muse); [AINavigator](https://www.ainavigator.jp/news/2026-09-09-meta-muse-personal-ai-agent/)。日本で2026年10月23日に始まったとする検索要約もあったが、出典を特定できず未確認。
- Google の個人向けエージェントについて「Gemini agent」「Gemini Tasks」「Gemini Spark の日本語展開」と書く解説ブログがある（2026-12-10、二次情報） — [暮らしNAVI](https://kurashinavi.hatenablog.com/entry/2026/12/10/095242)
- OpenAI×Stripe の Instant Checkout は日本未対応とする記事がある — [Yoii](https://yoii.jp/posts/agentic-commerce-payment-guide)

### Inferences
- 日本企業の消費者向けエージェントは、日本の生活インフラ（LINE、Yahoo!ショッピング、楽天市場、dアカウント）との統合で差をつけようとしている。

### Gaps
- ChatGPT Pulse、Gemini Agent、Alexa+、Copilot Actions の日本での提供状況や「日本では使えない」報道は、検索上限のため確認できなかった（他の担当者の調査に委ねる）。

## 9. 各社比較サマリー表（2026-12-12時点）

### Takeaway
日本企業の消費者向けで、プロアクティブなトリガー（P2〜P5）を一般提供と確認できたのは LINEヤフー Agent i だけ。予約・購入・決済の実行（A5）は全社とも未提供か限定的（楽天トラベルのレンタカー予約支援が最も近い）。ドコモ SyncMe はパイロット止まり。ソフトバンクのクリスタル・インテリジェンスと KDDI の個人向けエージェントは仕様が公表されていない。

### Cited Findings
凡例：✅ 提供中／⚠️ 制限あり・ベータ・プラン限定・発表のみ（括弧内に説明）／❌ 提供されていないことを確認／? 情報なし。根拠は上の各章の引用を参照。

| 製品（会社） | P1 自発提案 | P2 定期タスク | P3 条件トリガー | P4 バックグラウンド | P5 プッシュ通知 | A1 Web閲覧 | A2 アプリ操作 | A3 代理送信 | A4 カレンダー | A5 購入・予約・決済 | A6 ファイル・コード | I1 連携 | M1 記憶 | 要確認操作・禁止事項（S1） | 対象プラン/価格 | 日本提供・日本語 | ステータス/開始日 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Agent i（LINEヤフー） | ⚠️（チャット中のタスク提案のみ。画像から予定を提案するカレンダー機能は試作で、26年度中に順次） | ✅（タスク機能：毎日・毎週、曜日・時刻を指定。2026-09-11〜） | ✅（指定額以上の値下がりで1回通知し、追跡を終える） | ✅（情報収集・価格確認を自律的・継続的に実行。実行系は不可） | ✅（LINE／Yahoo! JAPANアプリのプッシュ、Agent iトップに表示） | ⚠️（複数ECの価格確認・情報収集のみ。「WEB操作ガイド」は試作） | ?（確認できず） | ⚠️（「お願い」：@Agent i の回答をトーク全員に表示。本人名義の送信ではない） | ⚠️（トークからのカレンダー登録は7月に発表。提供範囲は未確認。画像からの予定提案は試作でユーザーが判断） | ❌（11/17時点で一般向けの予約・購入代行は未提供。PayPay・ミニアプリ連携は発表のみ。AI購買サポートの手数料はテスト中） | ⚠️（画像生成・編集のみ、1日の回数上限あり。コード実行は情報なし） | ✅（LINE、Yahoo! JAPAN、Yahoo!ショッピング等。領域エージェント40（β含む）） | ✅（メモリ：自動保存、削除・オフ可。口調も変更可） | 値下がり通知は元ページで価格を確認するよう案内。カレンダー試作は「提案」までで登録はユーザー判断。メモリはオフ・削除可、パーソナライズはオプトアウト可。トークでは直近300件を参照し回答は全員に表示 | 基本無料（iOSアプリも無料）。LYPプレミアムとの差は未確認 | 日本向け・日本語。LINE／Yahoo! JAPANアプリ内、iOS独立アプリ（iOS 18+）。Androidアプリは順次 | 2026-04-20 開始（LINE AI と Yahoo! AIアシスタントを統合・改名）。06-05 メモリ・画像、09-11 タスク、11-10 iOSアプリ、12-07 トークで「お願い」 |
| SyncMe（NTTドコモ） | ⚠️（「先回り提案」が中心コンセプト。パイロットのみ） | ? | ? | ⚠️（「先回り情報収集機能」を夏に予定と発表。提供は未確認） | ? | ⚠️（ネット上の情報収集は発表のみ） | ? | ? | ? | ? | ? | ⚠️（dアカウント情報を利用） | ⚠️（対話メモリ＋「ワタシ診断」。パイロット） | 情報なし | 当面無料の方針（アイテム課金・サブスクを検討） | 日本向け・日本語。提供開始時は18歳以上（二次情報） | 2026-03-02 発表・パイロット（モニター限定）。全ユーザー向けは夏→秋に延期、12/1時点で開始日未発表 |
| クリスタル・インテリジェンス（SoftBank／SB OAI Japan） | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️（企業システム連携が前提とみられる。仕様は非公表） | ? | 情報なし | 大企業向け。価格未公表 | 日本国内で独占展開（OpenAI の Frontier が基盤） | 2025-11-05 合弁発足、2026年中の提供予定。11月初旬時点で外部向けの正式提供は未確認（ソフトバンク社内では利用） |
| KDDI（au）の問い合わせ対応エージェント／個人向け構想 | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️（au PAY・au PAY カード・Pontaポイントの問い合わせに対応） | ? | 情報なし | 問い合わせ対応は無料のサポート窓口 | 日本・日本語 | 問い合わせ対応は2026-03-10開始。個人向けエージェントは「6月にも発表」と報道（5/13）、以降は未確認 |
| Rakuten AI（楽天グループ） | ⚠️（楽天カードは明細に基づく個別提案。自発的に通知するかは未確認） | ? | ? | ? | ? | ⚠️（市場AIは Web 検索のトレンドを反映） | ? | ? | ? | ⚠️（楽天トラベルでレンタカーの推薦から予約までを支援（11/17）。自律決済かは不明。市場は商品提案のみ） | ? | ✅（Rakuten Link、楽天市場、楽天カード、楽天ミュージック、楽天トラベル） | ⚠️（カード明細データを利用。市場はマーケティングデータ活用を予定） | 情報なし | 会員は基本無料。ミュージックは有料プラン会員のみ | 日本・日本語（市場はアプリのみ、PC非対応との記載あり） | 2025-07-30 Link で本格提供。2026-01-05 市場、02月 カード、09-16 ミュージック、11-17 トラベル（レンタカー） |
| メルカリ AI出品サポート | ❌（ユーザー操作が起点） | ❌ | ❌ | ❌ | ? | ❌ | ❌ | ❌ | ❌ | ❌ | ⚠️（商品名・説明文を生成） | ⚠️（メルカリ内） | ? | 出品はユーザーが確定 | 無料（アプリ機能） | 日本・日本語 | 提供中（初期設定で順次オン）。ロボットによる自動化は研究段階 |
| リクルート（じゃらん等） | ? | ? | ? | ? | ? | ? | ? | ? | ? | ?（予約代行は確認できず） | ? | ? | ? | 情報なし | — | 日本 | 熱海での観光AIエージェント実証（2026年2月）のみ確認 |
| PayPay | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️（LINE との「提案から決済まで」は LINEヤフーの構想として発表のみ） | ? | ? | ? | 情報なし | — | 日本 | 独自のエージェント発表は見つからず |
| NEC（Web業務自動化エージェント） | ? | ? | ? | ? | ? | ✅（ブラウザ上の業務を自動化） | ⚠️（Web業務に限る） | ? | ? | ? | ? | ⚠️（社内規定・操作ログから知識化） | ⚠️（業務ノウハウを蓄積） | 情報なし | 法人向け（価格未確認） | 日本 | 2026年1月から提供 |
| NTTドコモ／ドコモビジネス 法人向け | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️（専用環境・ANCAR 連携） | ? | 情報なし | 法人向け | 日本 | ネットワーク保守エージェントは2026-02-04商用、クローズドAIエージェントは08-17、ANCAR のマーケティング機能は12月予定 |

### Inferences
- 「できること」の広さ（I1）は楽天とLINEヤフーが突出している。一方、「代わりに動く」実行系（A2〜A5）は日本企業の消費者向けではほぼ空白で、各社とも「発表→2026年度内」に集中している。
- プロアクティブ性の型は会社によって違う。LINEヤフーはユーザーが定義するタスク型（P2/P3/P5）、ドコモはデータ起点の先回り型（P1/M1、ただし未提供）、楽天は利用データによるパーソナライズ提案型。

### Gaps
- 一次リリースの本文を確認できなかったため、表の ✅／⚠️ は検索抜粋の範囲での判定。特に Agent i「お願い」機能のカレンダー登録の可否、楽天トラベルのレンタカー予約が自律決済かどうか、SyncMe の正式版の機能は要確認。
- KDDI の個人向けエージェント、SoftBank の消費者向け新サービス、ホットペッパー／PayPay の AI 機能、海外製エージェントの日本提供は、検索上限のため未調査。
