# 湿度に頼らないオフィスの静電気（ドアノブ・ノートPC）対策：物理・製品・行動（日本、2025〜2026年時点）

> Research method note: In this session WebFetch could not reach external hosts (orist.jp, 360life.shinyusha.co.jp and my-best.com all failed DNS resolution — they would have to be allowed in the session's network settings). So every finding below comes from search-engine result summaries/snippets, not from full-page reads. Figure-level numbers (e.g., ORIST Fig. 2) and full test methodologies (MONOQLO/360life, mybest) could therefore not be checked directly. Treat product rankings as "reported by the outlet" and check them against the originals before quoting.

## Q1. 物理：なぜ帯電するのか、湿度と人体電圧、感じる閾値、ドアノブとノートPCで放電する理由

### Takeaway
Walking and getting up from a chair charge the body by friction. How much depends on humidity: a widely cited ESD reference table gives about 35,000 V for walking on carpet at 10–20(25)% RH versus about 1,500 V at 65–90% RH. People start to feel a discharge at about 3 kV, and it becomes clearly painful from about 3–5 kV. So in a dry winter office, ordinary movement easily takes the body far above the pain threshold. The fix is either to stop the charge building up (shoes, clothing, sprays) or to let it off slowly before touching metal (keychains, behaviour).

### Cited Findings
- **Humidity vs body voltage (classic ESD table):** walking across carpet → about 35,000 V at 10–20% RH and about 1,500 V at 65–90% RH ("Typical Measured Static Charges", Table 2-1) — [tpub (US Navy training manual)](https://electriciantraining.tpub.com/14193/css/Table-2-1-Typical-Measured-Static-Charges-In-Volts-53.htm). The ESD Association gives the same carpet values but labels the dry range 10–25% RH — [ESDA Fundamentals Part 1](https://www.esda.org/esd-fundamentals/part-1-an-introduction-to-esd/) / [PDF](https://www.esda.org/assets/Documents/FundamentalsPart1.pdf).
- One humidification company page puts the 35,000 V figure down to walking on **nylon carpet in man-made-soled shoes** in dry air, and says humidifying cuts it to about 1,500 V — [Bricksite / static electricity](https://bricksite.com/storytelling/static-electricity). (Note: this page sells humidification, so it has a commercial interest.)
- The US carpet industry body (CRI) says static generally does not bother most people until **RH drops below 40%** — [CRI Technical Bulletin](https://carpet-rug.org/downloads/static-control/).
- Osaka Research Institute of Industrial Science and Technology (ORIST) technical sheet: body voltage when walking on carpet **rises sharply as RH falls, and can exceed 10 kV at 20% RH**. Floor-covering charging is normally tested with the "人体帯電圧測定法（ストロール法）", in which a person actually walks on the sample (from the search snippet; Fig. 2 could not be fetched) — [ORIST テクニカルシート 98006](https://www.orist.jp/technicalsheet/98006.pdf)
- A paper in IEEJ Transactions D reports that **a person moving about in an office can charge to 10 kV or more** (search-snippet level) — [電気学会論文誌D 140(10) 724](https://www.jstage.jst.go.jp/article/ieejias/140/10/140_724/_article/-char/ja)
- Japan's National Institute of Occupational Safety and Health (JNIOSH) technical note: **while wearing footwear, simple movements can charge the body to several kV**. Discharge from the body can cause electric shock and act as an ignition source — [JNIOSH TN-71-2](https://www.jniosh.johas.go.jp/publication/doc/tn/TN-71-2.pdf)
- A study titled "Measurement of Electrical Properties of Shoes Determining Charged Human Body Potential" treats the electrical properties of shoes as the factor that sets body voltage (title-level only) — [CiNii](https://cir.nii.ac.jp/crid/1390282679576210816?lang=en)
- **Perception and pain thresholds:** below 1 kV is barely felt, about 3 kV starts to be painful, and 5 kV is strongly painful — [KEYENCE "Static Discharge to People"](https://www.keyence.co.uk/ss/products/static/static-electricity/trouble/discharge.jsp). An ESD equipment maker's Q&A gives similar thresholds: feel above about 3,000 V, see above about 5,000 V, hear above about 6,000 V — [Desco EMIT Q&A](https://emit.descoindustries.com/QuestionsAndAnswers/ShowQuestion.aspx?i=91)
- The triboelectric series is "a ranking from materials that tend to charge positive to materials that tend to charge negative", but measured results change with yarn type and rubbing partner. Lower humidity means more static (Gunma Industrial Technology Center) — [群馬県産業技術センター R6_006](https://www.tec-lab.pref.gunma.jp/wp-content/uploads/R6_006.pdf)
- Japanese weather media say static becomes likely **below about 40% RH** — [tenki.jp](https://tenki.jp/suppl/sumiyo/2018/01/14/27786.html) ; [Kuruma News](https://kuruma-news.jp/post/328984/2)

### Inferences
- The figures above are consistent: a 10–20% RH winter office gives about 10 kV (ORIST) to tens of kV (ESDA table), while the pain threshold is about 3 kV. Ordinary movement — walking, standing up from a chair, shifting in a seat — can therefore produce a painful shock.
- **Why door knobs (inference from general physics, not directly sourced in this session):** a door knob is metal joined to the door frame and building steel, so it can take in a lot of charge. When a charged body touches it, the charge flows all at once through a tiny contact point at the fingertip, which concentrates the current and makes it hurt. Insulating surfaces such as wood, wallpaper or plastic barely take any charge, so touching them does not discharge you.
- **Why a laptop shocks you when you pick it up (inference):** a metal chassis (aluminium etc.) is a good conductor. If it is also connected to a large conductor or earth through an AC adapter, monitor or docking station cable, your fingertip hits a conductor the moment you grab it. Standing up from the chair just before reaching for it adds charge from the seat (see Q6).
- High-rise offices typically use OA (raised) floors with carpet tiles plus central air-conditioning, which dries the air. That matches the "carpet × dry air × insulating soles" conditions that give high body voltages. This is inference; no source on Japanese office flooring was checked.
- **Standard physics (unsourced here):** the body acts as a capacitor of roughly 100–200 pF. The energy released (½CV²) grows with the square of the voltage, so halving body voltage cuts the shock energy to a quarter. This is why stopping charge from building up (shoes and clothing) pays off so well.

### Gaps
- The numerical curve in ORIST Fig. 2 (body voltage at each RH level) could not be read (fetch blocked).
- No data from the Institute of Electrostatics Japan (静電気学会) on body voltage in Japanese offices by RH was found.
- No measured data was found on how much body voltage rises from standing up from an office chair, broken down by seat fabric.

## Q2. 身につける・持ち歩く製品：キーホルダー、ブレスレット、リング、シート、手袋 — 効くもの・怪しいもの

### Takeaway
Discharge keychains work by design. You touch metal with the keychain tip instead of your finger, and a current-limiting (resistive) conductive material lets the charge out gradually, so you feel nothing. A neon lamp only shows that a discharge happened. Bracelets are not connected to earth, so they cannot drain charge in principle, and no voltage-measured test supporting them was found. In the one comparison test whose ranking was visible (MONOQLO/360life), the No. 1 product was a pair of static-dissipative (制電) sandals, not a discharge gadget.

### Cited Findings
- **MONOQLO test (360life):** "【結論】静電気除去グッズのおすすめは制電サンダル". **No. 1 Best Buy: TRUSCO (トラスコ中山) 制電サンダル LL. Keychain category: ラウダ 静電気除去キーホルダー アンチショック, A rating, 2nd overall** (search-snippet level; methodology and figures not seen) — [360life（MONOQLO）](https://360life.shinyusha.co.jp/articles/-/2163)
- **How keychains work:** made of conductive rubber or metal; you discharge by touching metal with them. Products are described as using special materials that limit current so the body's charge drains gradually and the snap is softened. Neon/lamp types light up when they discharge, showing you when it happened. They need no battery — [くらしのマーケット比較（kurashiru）](https://hikaku.kurashiru.com/articles/01JJQYDN8EFZ645CJQY3CQ4CFG) ; [ランク王](https://rank-king.jp/article/9637) ; [mybest キーホルダー](https://my-best.com/4959)
- Effect figures such as "約98%カット" are **manufacturer claims, not independent tests** (as the search summary itself notes) — [ランク王](https://rank-king.jp/article/9637) ; [kurashiru](https://hikaku.kurashiru.com/articles/01JJQYDN8EFZ645CJQY3CQ4CFG)
- mybest keychain ranking (16 products, as of Nov 2026). Only 6th place onward could be seen: 6th is benkyue, introduced as withstanding 120,000 V and showing the discharge visibly. No. 1 and the measurement method could not be seen — [mybest 静電気除去キーホルダー](https://my-best.com/4959)
- **Carmate Resitec (レジテック) series:** Resitec Mini is 40 × 7 × 7 mm, 6 g, with a lamp to confirm discharge. The black-plated DZ462 blinks orange. NZ988 is a carabiner type. No current price was given (Amazon referred to) — [Lifehacker（レジテック ミニ）](https://www.lifehacker.jp/article/247371lht_carmate_resitec_mini/) ; [くるまのニュース](https://kuruma-news.jp/publicity/item-973237)
- Pentel's discharge keychain, once a well-known product, may have been discontinued (raised as a question in the article title) — [ランク王](https://rank-king.jp/article/9637)
- **100-yen shop (Daiso) items:** about 110 yen. DIME's trial found some gave a clear effect and others were "効いてる…かな?", i.e. mixed — [DIME](https://dime.jp/genre/1732980/2). Another trial of Daiso bracelets and keychains — [iemone](https://iemone.jp/article/zakka/jun_inaba_271523/)
- **Bracelets:** "ブレスレットは強制的に放電するものではない。キーホルダーは金属部に当てて放電させるため仕組みが異なる" — [kurashiru比較](https://hikaku.kurashiru.com/articles/01JJQYDN8EFZ645CJQY3CQ4CFG). コランコラン「エスガード・フィタ」 uses Japanese-made special fibre containing copper. The maker claims the wider the skin contact, the higher the removal rate, and that wearing 2–3 increases the effect (manufacturer claim) — [マイナビおすすめナビ](https://osusume.mynavi.jp/articles/5966/). Loose bracelets, or ones worn over clothing, may not work well, so choose one that fits snugly against the skin — [Smartlog](https://smartlog.jp/157242)
- Bracelet "verification" articles had knit-wearing volunteers rub against each other to charge up, then judged the effect **by feel, without measuring voltage or charge**. No scientific measurement was found showing why bracelets fail or how well they work. Reviews note individual variation and possible loss of effect with long use — [マイナビおすすめナビ ブレスレット](https://osusume.mynavi.jp/articles/5847/) ; [ランク王 ブレスレット](https://rank-king.jp/article/14528) ; [mybest ブレスレット](https://my-best.com/2962) ; [Smartlog](https://smartlog.jp/153885)
- **Desk-work products (Sanwa Supply etc.):**
  - サンワサプライ 静電気防止リストバンド（コードレスタイプ）TK-SE11 — web price ¥2,508 incl. tax. Rubber band with conductive fibre, **no ground cord**; resistance value not stated — [ケーズデンキ](https://www.ksdenki.com/shop/g/g4969887867525/) ; [サンワサプライ製品ページ](https://www.sanwa.co.jp/product/syohin?code=TK-SE11&print=1)
  - サンワダイレクト 導電性マット 100-MAT013 — direct price ¥13,704 excl. tax at its 2018 launch; conductivity 1×10^8 ±1 Ω (current price unconfirmed) — [GDM（2018年発表）](https://www.gdm.or.jp/pressrelease/2018/0718/269878)
  - Corded wrist strap with built-in **1 MΩ resistor** (HOZAN, banana plug / alligator clip type): 10 pieces ¥5,938 incl. tax (MonotaRO) — [モノタロウ](https://www.monotaro.com/s/c-86839/b-4147/?fpu=0)

### Inferences
- **What is backed by mechanism (inference):** keychain and pen-type dischargers and corded wrist straps (1 MΩ to earth) all put a deliberate resistance in the discharge path to keep peak current low. That is the same principle as the 1 MΩ resistor in a standard ESD wrist strap, so the physics is sound. The device makes contact with the metal, not your skin, and the current is limited, so you feel nothing.
- **The neon lamp is only an indicator (inference):** neon glows from roughly several tens to around 100 V upward. Its light shows "you were charged and it has been released", but how well a product works depends on its resistive material and build, not on the lamp.
- **What is doubtful (inference):** a bracelet is connected to nothing (no earth), so charge cannot leave through it. Its effect would have to rely on weak corona or air discharge from conductive fibres, and no voltage-measured test supporting this was found. "Magnetic" and "germanium" bracelets make claims unrelated to static physics. A cordless wrist strap (TK-SE11 type) has the same problem: with no path to earth, its effect is doubtful. This is a general view in ESD practice but was not sourced here.
- **Ring and glove types:** no reliable tests were found (see Gaps). In principle a ring works like a bracelet. If it has a protruding metal part that touches the door knob first, it might work like a keychain, since the shock then happens at the ring instead of the fingertip skin — inference.
- The fact that sandals came first in the MONOQLO ranking supports the idea that **not charging at all** (stopping it at the source) beats discharging every time. But how well they work depends on whether the floor is conductive (see Q4).

### Gaps
- MONOQLO/360life: full list (about 7 items), method (surface voltmeter? perceived pain?), each product's price and score — fetch blocked.
- mybest No. 1–5 and its measurement method — fetch blocked.
- Current Amazon/Rakuten prices for ラウダ アンチショック, Carmate Resitec, ストラップヤ products and others were not found.
- No test reports from 国民生活センター, NITE or JAF evaluating static-discharge products were found (searched, none hit).
- No reliable tests of static-discharge rings, anti-static gloves (帯電防止手袋) or static-discharge sheets were found.

## Q3. 静電気防止スプレー（衣類・椅子・カーペット）

### Takeaway
Lion's エレガード is the standard product. Spraying it in advance suppresses crackling and cling on clothes and fabric items. It is quick-drying and can be sprayed while you are wearing the clothes. No official figure for how long the effect lasts was found.

### Cited Findings
- ライオン「エレガード」: "スプレーするだけで衣類・布製品のパチパチ・まつわりつき、ホコリ・花粉の付着を抑える衣類の静電気防止剤". It can remove static at undressing time, and **spraying in advance prevents static** — [ライオン公式 製品情報](https://www.lion.co.jp/ja/products/271)
- Quick-drying so it can be sprayed while worn; apply evenly from about 20 cm. Retailer listings give spray times and the number of garments per can (e.g. 小 75 mL / 大 160 mL) — [ツルハ](https://shop.tsuruha.co.jp/10007320.html) ; [ビックカメラ](https://www.biccamera.com/bc/item/1529833/) ; [マツキヨココカラ](https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4903301370277)

### Inferences
- These sprays generally work through surfactants. They pull in moisture from the air to make the fibre surface slightly more conductive, which keeps charge from building up. In very dry air they may work less well, and their effect drops with rubbing and washing — inference, unsourced.
- In an office, spraying the **outer layer (jacket or knit) and your own chair seat** cuts down on charging at its source. The label scope for chair upholstery and carpet must be checked on the official page.

### Gaps
- How long エレガード lasts (hours, until washing, etc.) was not found in official information. A note suggested asking Lion's customer centre.
- No reliable comparison of other companies' sprays (Kao and others) or of their effect at low RH was found.

## Q4. 服装・靴・椅子：帯電列、避けるべき組み合わせ、制電インナー、静電靴

### Takeaway
Avoid combining materials far apart in the triboelectric series, such as **wool × polyester** or **acrylic × natural fibres**, and use cotton or silk as a buffer layer. On footwear, JNIOSH says to ground the body through low-resistance footwear. Static work shoes (JIS T8103, 0.1–100 MΩ) and static-dissipative sandals are effective in principle. The MONOQLO test also put sandals first.

### Cited Findings
- Polyester tends to charge negative, and acrylic and acetate are on the same side. A polyester coat over a wool knit is prone to static — [Oggi](https://oggi.jp/7697735) ; [Oggi](https://oggi.jp/7695123)
- Wear wool with wool or rayon, which tends to charge positive. Cotton and silk charge less and pair easily with anything — [サライ](https://serai.jp/?p=1053380)
- Expert comment: watch out for **wool × polyester** and **acrylic × natural fibres**. A wool knit with an acrylic stole is prone to static, while a wool muffler or stole of the same material is fine — [美的](https://www.biteki.com/452193/) ; [Oggi](https://oggi.jp/6152600)
- The triboelectric series is a ranking, but results vary with yarn type and rubbing partner (a public research institute) — [群馬県産業技術センター R6_006](https://www.tec-lab.pref.gunma.jp/wp-content/uploads/R6_006.pdf)
- **Footwear:** to release charge safely, ground the body through low-resistance footwear. If the floor is insulating, combine this with a conductive floor (JNIOSH) — [JNIOSH TN-71-2](https://www.jniosh.johas.go.jp/publication/doc/tn/TN-71-2.pdf)
- **Static work shoes:** generally compliant with JIS T8103. One ASICS inspection sheet gives electrical resistance of **0.1 ≤ R ≤ 100 (MΩ)** — [ASICS 検査票](https://cms-static.asics.com/system/qor_micro_sites/127/20240311023720128273/templates/img/w3.pdf). Product listings say "靴底から静電気を素早く逃してスパークを防ぐ", with the caution that **using an insole may drop static performance below the standard** — [MISUMI 静電靴](https://jp.misumi-ec.com/vona2/detail/223005118248/)
- MONOQLO's No. 1: TRUSCO 制電サンダル LL (see Q2) — [360life](https://360life.shinyusha.co.jp/articles/-/2163)

### Inferences
- **Ideal office set-up (inference):** a cotton inner layer (a buffer next to skin), outerwear avoiding wool × polyester (and wearing to the office the same materials as the coat you take off), plus a change into static-dissipative sandals or static work shoes in the office. The shoe change acts at the source and is the most "always on" measure.
- Static shoes work by leaking the body's charge into the floor. On an insulating carpet floor the leak is slow, and the effect falls short of what is achieved in factories with conductive floors (JNIOSH also says to combine them with a conductive floor). Even so, they avoid the extreme highly insulating rubber/synthetic soles, so they should lower peak voltage to some extent — inference.
- Ordinary rubber or synthetic soles and thick insoles are highly insulating and help charge build up.

### Gaps
- No measured data was found comparing office (carpet) body voltage with and without static shoes or sandals.
- No reliable source was found on the effect of anti-static innerwear (conductive-fibre underwear etc.) or the charging tendency of office chair fabrics (mesh, polyester, leather-look).

## Q5. 行動による対策：先に壁・木に触る、鍵や硬貨で触る、手のひら全体、ハンドクリーム

### Takeaway
Whatever product you use, the best free measure is not to touch metal first with a fingertip. Touch the metal with a key, coin or discharge keychain first, then grab it. Touching a wall or wood first, or touching the ground with your palm, is also recommended. Hand cream or moisturising may lower charging and the shock felt, but no measured data was found.

### Cited Findings
- Touching a wall, wood or similar before touching metal is said to head off a static shock beforehand — [tenki.jp（2018年）](https://tenki.jp/suppl/sumiyo/2018/01/14/27786.html)
- "手のひらをペタッと地面に触れるだけで放電が完了" ("ground touch") — [くるまのニュース](https://kuruma-news.jp/post/328984/2)
- Keeping the hands' oil and moisture, which alcohol disinfectant strips away, is said to suppress static. Having fingertips not dry at the moment you touch the car body is also said to help, and wetting fingertips with a little water is suggested as an alternative to hand cream — [くるまのニュース](https://kuruma-news.jp/post/328984/2)
- Car tip: when getting out, keep a hand firmly on the metal part of the door until both feet are on the ground (charge does not build up) — [cobby](https://cobby.jp/electricity-car.html) ; [car-me](https://car-me.jp/articles/11575)
- A general explanation of how static occurs and who is prone to it — [HugKum（小学館）](https://hugkum.sho.jp/435247) ; [Northeastern Univ. News 2025](https://news.northeastern.edu/2025/01/24/get-rid-of-static-tips/)

### Inferences
- **Key or coin method (inference from physics):** the spark jumps between the key tip and the metal, so the nerve-rich fingertip skin is not the discharge point. The total energy is the same, but you feel hardly any pain. A discharge keychain adds a resistor, so it can feel even gentler.
- **Whole palm (inference):** touching with a wider area spreads the current over a larger area of skin, which may reduce the pain. But a spark still jumps from the point that gets closest first, so it is less reliable than a key.
- **Touching a wall or wood first:** concrete walls and wood are higher-resistance conductors, so they may let charge out slowly ("slow discharge" by a natural material). But wallpaper, painted surfaces and dry wood can be close to insulators, so it is uncertain. Concrete pillars, unpainted masonry and earthed metal frames (via a key) are more reliable — inference.
- **Hand cream:** skin moisture lowers skin surface resistance and may make the discharge at contact milder. But the body's charge itself mainly comes from friction between clothing/shoes and the floor/chair, so moisturising hands alone cannot be expected to prevent body charging — inference.
- **Car tip applied indoors:** standing up from the chair is when you charge most. Touching a conductive part of the desk (a metal frame etc.) with your palm while standing up should limit how much you build up — inference.

### Gaps
- No measured data was found on whether hand cream lowers body voltage or the pain felt.
- No experimental source quantifying the effect of touching wood or a wall first was found.

## Q6. ノートPC特有の問題：持ち上げ時のショック、アース、ESDリスク、デスク用マット・リストストラップ

### Takeaway
There are two different "shocks" from a laptop. (1) **A snap when you pick it up** — this is the body's own static charge (several kV and up) jumping to the metal chassis. (2) **A tingle (ビリビリ) when you stroke it while charging** — with an unearthed AC adapter, the chassis floats to about half the mains voltage (about 50 V in Japan) through leakage current that is within safety standards. Fix (1) on the body side (shoes, clothing, discharging first). Fix (2) by grounding through an earthed outlet or extension lead, but outlets with an earth terminal are often scarce in offices and homes.

### Cited Findings
- **Charging tingle:** caused by leakage current in an unearthed power adapter; **within safety standards** (not a fault or electrical leak). The chassis potential rises to **about half the mains voltage, around 50 V on Japan's 100 V supply**. Very little current flows, and the voltage drops when a person touches it. Earth terminals in Japanese homes tend to be at outlets near water areas, so they are hard to reach from a desk — [スマートウォッチライフ（MacBookの充電中ビリビリ）](https://www.smartwatchlife.jp/88356/)
- **Shock when picking it up:** answers on Yahoo! Chiebukuro and forums say the cause is not the laptop but the body's charge, e.g. charge picked up when standing up from a chair discharging the moment you touch the device. Releasing charge to earth is the countermeasure (individual answers, low reliability) — [Yahoo!知恵袋](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14326747059) ; [OKWAVE](https://okwave.jp/qa/q8894866.html)
- Some say worn-off paint on metal parts or poor adapter insulation may be involved (personal speculation) — [OKWAVE](https://okwave.jp/qa/q8894866.html)
- Some PC power cables say "アース線に必ず接続してください" — [Yahoo!知恵袋](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13311765723) ; [価格.com 掲示板](https://bbs.kakaku.com/bbs/J0000003038/SortID=15047986/)
- In ESD (device damage) terms, about 60% of device failures are said to be due to electrostatic discharge damage (citing Semiconductor Reliability News; this is about manufacturing and repair, not finished laptops) — [Teledyne manual (ManualsLib)](https://www.manualslib.com/manual/1236010/Teledyne-T100.html?page=304)
- Desk-side products: サンワ TK-SE11 cordless wristband ¥2,508; サンワダイレクト 導電性マット 100-MAT013 (1×10^8 Ω, ¥13,704 excl. tax in 2018); HOZAN 1 MΩ corded wrist strap (see Q2) — [ケーズデンキ](https://www.ksdenki.com/shop/g/g4969887867525/) ; [GDM](https://www.gdm.or.jp/pressrelease/2018/0718/269878) ; [モノタロウ](https://www.monotaro.com/s/c-86839/b-4147/?fpu=0)

### Inferences
- **What to do in practice (inference):**
  1. Before standing up and reaching for the laptop, **touch the laptop's metal (or the desk's metal frame) with a keychain**. Or keep one hand on the laptop chassis while you stand up (the laptop version of the car tip).
  2. Lower your own charge with sandals or shoes and clothing (Q4).
  3. If there is an earthed (3-pin) outlet, connect an earthed adapter or a conductive mat through 1 MΩ. The mat then acts as a "slow discharge spot" on the desk, and laying your palm on it releases charge. **Without an earth connection a conductive mat cannot drain charge**, so it is pointless on its own.
- Products sold as "USB-connected earth" mats rely on the USB shield/GND being connected to the PC side (which floats if the PC is not earthed). Whether they truly reach earth depends on the set-up — inference, not verified.
- **Risk of damaging the laptop:** finished laptops are designed for ESD resistance on their outer casing and connectors (e.g. IEC 61000-4-2 testing), so a single shock when picking it up rarely breaks one. But repeated discharges into exposed connectors (USB etc.) are not desirable — inference from general knowledge, unsourced.
- The ~50 V charging tingle is a separate phenomenon from static (kV-level), so discharge keychains and bracelets do nothing for it.

### Gaps
- No source quantifying the frequency or damage of laptop failures caused by user ESD was found.
- Current product names, prices and earthing methods of "USB-connected anti-static mats" were not found.
- The company's outlet set-up (whether earthed outlets exist) is unknown and needs checking on site.

## Q7. 効果のランキング：根拠と費用対効果

### Takeaway
In terms of evidence and cost-effectiveness: (1) touching metal with a key, coin or discharge keychain (cheap, sound mechanism); (2) changing into static-dissipative sandals or static shoes in the office (stops charge at the source; MONOQLO No. 1); (3) choosing clothing materials and spraying (エレガード) to suppress charging; (4) for the laptop, discharging before touching it, and an earthed mat or strap if an earth outlet is available; (5) hand cream (supporting role). Bracelets, cordless wristbands and magnetic/germanium types have the weakest evidence.

### Cited Findings
- MONOQLO's verdict: "静電気除去グッズのおすすめは制電サンダル" (TRUSCO 制電サンダル LL first; ラウダ アンチショック keychain second, A rating) — [360life](https://360life.shinyusha.co.jp/articles/-/2163)
- Keychains discharge by touching metal; bracelets do not forcibly discharge (the mechanisms differ) — [kurashiru比較](https://hikaku.kurashiru.com/articles/01JJQYDN8EFZ645CJQY3CQ4CFG)
- Grounding the body through low-resistance footwear is a basic measure (JNIOSH) — [JNIOSH TN-71-2](https://www.jniosh.johas.go.jp/publication/doc/tn/TN-71-2.pdf)
- 100-yen shop items are about ¥110 with mixed results — [DIME](https://dime.jp/genre/1732980/2)
- Pain starts at about 3 kV; dry conditions can reach 10 kV to tens of kV — [KEYENCE](https://www.keyence.co.uk/ss/products/static/static-electricity/trouble/discharge.jsp) ; [ORIST](https://www.orist.jp/technicalsheet/98006.pdf) ; [ESDA](https://www.esda.org/esd-fundamentals/part-1-an-introduction-to-esd/)

### Inferences (recommendation draft for the report writer — combines the evidence above with physics-based reasoning)
| Rank | Measure | Example product / price | Mechanism | Strength of evidence | Notes |
|---|---|---|---|---|---|
| 1 | Touch metal with a discharge keychain or pen-type device | ラウダ アンチショック (MONOQLO A rating), カーメイト レジテック ミニ (6 g), Daiso ¥110 | Current-limiting conductive material releases charge slowly | Medium–high (sound mechanism + magazine test) | Most immediate fix for door knobs. Neon lamp is an indicator only |
| 2 | Change into static-dissipative sandals or static work shoes (JIS T8103) in the office | TRUSCO 制電サンダル LL (MONOQLO No. 1). Price not confirmed | Body charge leaks to the floor; stops charge at the source | Medium–high (JNIOSH principle + MONOQLO No. 1) | Less effective on insulating carpet. Avoid insoles |
| 3 | Touch metal with a key or coin first (free) | — | Spark goes to the key tip, not the fingertip | Medium (physics; common tip) | No source with measurements found |
| 4 | Choose clothing materials (cotton/silk inner, avoid wool × polyester and acrylic × natural fibres) | — | Smaller triboelectric difference | Medium (triboelectric series; lifestyle-media explanations) | Results depend on conditions |
| 5 | Anti-static spray (clothes, chair seat) | ライオン エレガード 75 mL / 160 mL | Surfactants raise surface conductivity | Medium (official claim) | How long it lasts is unknown; may be weaker in very dry air |
| 6 | Laptop: keep a hand on the chassis while standing; discharge before touching | — | Stops charge building up | Medium (physics) | Free |
| 7 | Earthed desk mat or 1 MΩ wrist strap (earthed outlet required) | サンワダイレクト 100-MAT013 (¥13,704 excl. tax in 2018), HOZAN 1 MΩ strap | Slow discharge to earth | High physically (ESD standard), but depends on set-up | Pointless without earth |
| 8 | Hand cream / moisturising | Any | Skin moisture lowers skin resistance | Low–medium | Does not stop body charging |
| 9 | Touch a wall, wood or concrete first | — | Slow discharge through a high-resistance conductor | Low–medium | Wallpaper and painted surfaces are close to insulators |
| 10 | Bracelets (conductive fibre / silicone), cordless wristbands | エスガード・フィタ, サンワ TK-SE11 ¥2,508 | No earth, so in principle cannot drain charge | Low (no measured tests; user reviews mixed) | Magnetic/germanium types are not recommended |

### Gaps
- MONOQLO and mybest measurement data could not be read directly, so the ranking above is evidence plus reasoning, not a ranking based on measured values.
- No current prices of the main products in 2026 (TRUSCO sandals, ラウダ, Carmate, エレガード) could be confirmed from primary sources.
- No public-body test (国民生活センター, NITE, JAF) of static-discharge products was found.
