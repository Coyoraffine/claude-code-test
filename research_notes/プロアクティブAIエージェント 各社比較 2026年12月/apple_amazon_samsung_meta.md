# Proactive / agentic assistants of Apple, Amazon, Samsung and Meta: capability inventory as of 2026-12-12

> **How these notes were made (read first).** All facts below come from WebSearch result summaries gathered on 2026-12-12. WebFetch of full pages was **blocked by this session's network allowlist** for `thenextweb.com`, `www.aboutamazon.com` and `about.fb.com`. The tool told me to stop trying other hosts after that, so **no page was read in full**. The shared WebSearch budget (200 calls per turn across all agents) then ran out after 14 of my searches. As a result:
> - Every "Cited Findings" bullet comes from a search-result summary of the cited URL, not from reading the full page. Where the source is a low-authority aggregator or SEO blog, I mark it **(secondary)**.
> - Things I know from training data (before about June 2026) but could not re-check this session are kept out of Cited Findings. They are listed in each Gaps section under **"Unverified background"**, so the report writer can tell them apart.
> - Labels: **[shipped]** = released to users (beta counts as shipped and is marked beta); **[announced]** = officially announced but not yet released; **[reported]** = press or aggregator claim with no primary confirmation.

## Q1. Apple: Siri AI (iOS 27) and Apple Intelligence. What can and can't it do, and where is it available?

### Takeaway
Apple announced "Siri AI" at WWDC in June 2026. It is the rebuilt "more personal Siri", delayed since 2025 and reportedly built on custom Google Gemini models. It shipped as a **beta** with iOS 27 on 2026-09-14 (English only), and **Japanese arrived in iOS 27.2 on 2026-10-26 (US time)**. It offers personal context, on-screen awareness and system-wide app actions through App Intents. It is still a reactive assistant: I found no evidence of autonomous background agents, web-task execution or purchases. It is excluded from the EU (iOS/iPadOS/watchOS) and China, is barred for users under 13, and has daily usage limits. Reviews call it a big step up but unreliable.

### Cited Findings
**Timeline: renamed, delayed, shipped**
- **[shipped in 2026-03, without new Siri]** The iOS 26.4 beta launched without the promised Apple Intelligence Siri features — [MacRumors, 2026-02-17](https://www.macrumors.com/2026/02/17/ios-26-4-no-new-siri-features/). The iOS 26.4 release-candidate notes listed Music Playlist Playground, emoji and accessibility changes, with no Siri changes — [aiforautomation (secondary)](https://aiforautomation.io/news/2026-03-22-apple-ios-26-4-no-ai-siri-two-year-promise-broken).
- **[reported 2026-02]** Bloomberg reported that Siri testing was going poorly: Siri "doesn't always properly process queries or can take too long". Personal-data features were expected to slip to iOS 26.5 or iOS 27 — [iGeeksBlog](https://www.igeeksblog.com/apple-delays-gemini-powered-siri-features-ios-26-4-ios-27/); [PhoneArena](https://www.phonearena.com/news/apple-delays-siri-2.0_id178140). Features were reportedly working only "two-thirds to 80% of the time" — [Tom's Guide](https://www.tomsguide.com/ai/siri-2-0-features-reportedly-only-working-two-thirds-to-80-percent-of-the-time).
- **[announced 2026-06, WWDC26]** Apple introduced "Siri AI, a profoundly more capable and personal assistant" alongside the "next generation of Apple Intelligence" — [Apple Newsroom 2026-06 (Siri AI)](https://www.apple.com/newsroom/2026/06/apple-introduces-siri-ai-a-profoundly-more-capable-and-personal-assistant/); [Apple Newsroom 2026-06 (next-gen Apple Intelligence)](https://www.apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/); [Apple Newsroom 2026-06 (Apple Intelligence everyday experiences)](https://www.apple.com/newsroom/2026/06/apple-intelligence-brings-powerful-ai-capabilities-into-everyday-experiences/); [WWDC26 session "Announcing Apple's next big step for Siri and iPhone"](https://developer.apple.com/videos/play/wwdc2026/121/).
- **[shipped 2026-09, beta]** Siri AI launched in beta with the iOS 27 releases in September 2026, in English only — [Apple Newsroom 2026-09 "Siri AI … is here"](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/); [Apple Newsroom 2026-09 software updates available](https://www.apple.com/newsroom/2026/09/major-updates-for-apples-software-platforms-are-now-available/). Japanese press date the iOS 27 release to 2026-09-14 US (09-15 JST) — [skeg.jp (secondary)](https://blog.skeg.jp/archives/2026/09/ios-27-new-features-summary.html).
- **[reported]** TNW reported that access to the Siri AI beta was gated by a **waitlist**, English-only, and that EU iPhones were skipped — [The Next Web](https://thenextweb.com/news/apple-ios-27-siri-ai-release-icloud-plus-child-safety). I could not open the page to see whether "iCloud+" in its URL means a paid requirement (see Gaps).
- **[shipped 2026-10, beta]** The 27.2 releases (iOS, iPadOS, macOS, watchOS, visionOS) added French, **Japanese**, Korean, Portuguese and Spanish. Apple said Chinese (Traditional), Norwegian, Turkish and Vietnamese would follow "by the end of the year" — [Apple Newsroom 2026-10](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/).
- **Japan:** Siri AI in Japanese started with iOS 27.2, released 2026-10-26 US (2026-10-27 JST). It is still a beta, has daily usage caps, needs iPhone 15 Pro or later, and requires both the device and Siri language set to Japanese — [gori.me](https://gori.me/ios/171770); [Gizmodo Japan](https://www.gizmodo.jp/article/2610-siri-ai-japanese-support/); [tonbos55 (secondary)](https://tonbos55.hatenablog.com/entry/2026/10/28/210700).

**Model / Gemini**
- **[reported]** Secondary sources describe Siri AI as built on custom Google Gemini models running through Apple's Private Cloud Compute (PCC). Some say long-context, real-time-knowledge and multimodal queries are routed to Gemini — [AI Bacon (secondary)](https://aibacon.net/posts/apple-ios-27-siri-ai-gemini-app-intents-public-beta.html); [AI Chat Daily (secondary)](https://www.aichatdaily.com/ai-models/apple-ships-working-siri-ai-ios-27-beta); [Vertu (secondary)](https://vertu.com/ai-tools/apple-ios-27-siri-gemini-claude-router). I found no Apple primary source in this session that names Gemini.
- Apple's Newsroom mentions "AFM 3 Cloud models in Shortcuts", which implies a third-generation Apple Foundation Model (server version) — [Apple Newsroom 2026-10](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/).

**Capabilities (A2 / M1 / I1)**
- **M1 + on-screen awareness + A2:** Apple describes Siri AI as combining "personal context understanding, broad world knowledge, onscreen awareness, and even more systemwide app actions" — [Apple Developer: Apple Intelligence and Siri AI](https://developer.apple.com/documentation/appintents/siri); [Apple Newsroom 2026-09](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/).
- Third-party content feeds personal context through App Intents **entity schemas**, which add app content to the **Spotlight semantic index** — [WWDC26 "Build intelligent Siri experiences with App Schemas"](https://developer.apple.com/videos/play/wwdc2026/240/); [WWDC26 "Explore advanced App Intents features"](https://developer.apple.com/videos/play/wwdc2026/343/).
- For on-screen references ("this photo", "the second message"), developers annotate views with NSUserActivity or View Entity annotations. Apps expose actions with the `@AppIntent(.tool)` macro so that Siri can call them "as a tool". Intents also declare "when they're safe to run" — [WWDC26 session 343](https://developer.apple.com/videos/play/wwdc2026/343/); [Apple Developer: Bringing custom actions and content to Siri](https://developer.apple.com/documentation/appintents/bringing-custom-actions-and-content-to-siri).
- **I1:** "Siri AI is now open to all developers" — [Apple Developer News](https://developer.apple.com/news/?id=gdk2umrf).
- One secondary source lists messages, mail, photos, calendar and files as personal-context sources, with more private processing done on device — [Budgy (secondary)](https://budgyapp.com/siri-ios-27-new-features-gemini-changes/); [keepingupwith.ai (secondary)](https://keepingupwith.ai/articles/apples-redesigned-siri-ai-shifts-focus-to-personalization-and-context/).

**S1: human in the loop and hard limits**
- In an Apple WWDC demo, Siri, seeing an alarm schedule on screen, "will confirm and delete it". That shows confirmation before destructive actions, but I found no general documented confirmation policy — [WWDC26 session 343](https://developer.apple.com/videos/play/wwdc2026/343/).
- Siri AI is **not available initially in the EU on iOS, iPadOS and watchOS**, is **not available in China** while Apple works through regulatory requirements, and is **not available to users under 13** — [Apple Newsroom 2026-10](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/); [Apple Newsroom 2026-09](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/).
- Server-model features have **daily usage limits**, including Siri AI, Intelligent Photo Editing Tools, Image Playground and AFM 3 Cloud models in Shortcuts — [Apple Newsroom 2026-10](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/).
- **Supported devices** in the search summary of Apple's Newsroom: "iPhone Duo", iPhone Air, iPhone 16 or later, iPhone 15 Pro/Pro Max, iPad mini (A17 Pro), iPads with M1 or later, plus Macs and Apple Watch — [Apple Newsroom 2026-10](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/). ("iPhone Duo" appears only in the search summary; I could not confirm the product name.)

**Reliability and criticism** (all secondary roundups; the original WSJ and Macworld articles were not seen)
- WSJ reportedly found Siri AI useful for finding personal details but slower and less reliable than leading standalone AI tools. Macworld reportedly called the improvement significant but noted remaining reliability problems — [Cryovex (secondary)](https://www.cryovex.com/siri-ai-ios-27-faces-user-backlash-over/); [tl;dr daily (secondary)](https://tldrdailynews.com/news/technology/technology/siri-ais-tool-first-design-divides-reviewers-amid-performance-gaps-aus8ha8kuo).
- Reported user problems:
  - many requests fail unless the device is unlocked, even with "Allow Siri When Locked" on;
  - multi-second lag on Apple Watch;
  - server disconnections;
  - failed multi-step smart-home commands;
  - no Health-app queries;
  - iOS 27.0.1 lists no Siri fix.

  A "Siri Classic" fallback toggle exists — [Apple Headlines (secondary)](https://www.appleheadlines.com/siri-ai-problems/); [TPS Report (secondary)](https://tpsreport.news/news/siri-ai-ios-27-user-complaints); [ParsaDev review 2026-10-06 (secondary)](https://parsadev.com/2026/10/06/ios-27-review-siri-finally-grows-up-and-liquid-glass-gets-fixed/).

### Inferences
- Siri AI is an **on-device-anchored, reactive agent**. It acts across apps when asked, through developer-declared App Intents, but nothing I found shows Muse-style unprompted background tasks, web-form filling or autonomous purchasing. Apple's proactive layer is still mostly the older Apple Intelligence features (summaries, Priority Notifications, Shortcuts automations); see Gaps.
- For Japan, Apple is the only one of the four with a **shipped (beta) Japanese** next-gen assistant built into the OS, from 2026-10-27 JST.
- The EU exclusion plus "Siri Classic" fallback, beta label, waitlist and daily caps mean Siri AI should be shown as ⚠️ (beta / limited), not ✅, in a comparison table.

### Gaps
- Whether Siri AI took any **proactive or background** actions in iOS 27 (e.g., unprompted suggestions, monitoring) is unverified. I found no source.
- Whether Siri AI needs **iCloud+** or any paid tier: the TNW URL mentions "icloud-plus", but I could not open the page. The waitlist status as of December 2026 is also unknown.
- Whether iOS 27.2 or a later 27.x lifted the EU restriction or the beta label by 2026-12-12: no source found.
- The exact list of first-party apps that support Siri AI actions, and any purchase or payment intents: not found.
- **Unverified background** (pre-June-2026 knowledge, not re-checked):
  - Apple Intelligence gained Japanese with iOS 18.4 (around 2025-03-31/04-01).
  - Apple said on 2025-03-07 that the personal Siri features would "take longer than we thought".
  - Apple and Google issued a joint statement around 2026-01-12 that next-gen Apple Foundation Models would be based on Gemini, while keeping on-device + PCC privacy.
  - Notification summaries for news and entertainment apps were paused in iOS 18.3 (January 2025) after the BBC complained of false summaries, then returned with italic and disclaimer styling.
  - iOS 18.4 added Priority Notifications (P1/P5).
  - iOS 26 (2025-09) added:
    - Visual Intelligence on screenshots;
    - Shortcuts "Use Model" actions with Apple Intelligence (P2/P3 via personal automations such as time, location and email arrival);
    - Reminders suggestions drawn from Mail and web;
    - Wallet order tracking from Mail;
    - Live Translation;
    - Workout Buddy on watchOS 26 (English only at launch).
  - Apple Intelligence reached the EU with iOS 18.4, but iPhone Mirroring and some AirPods Live Translation features were withheld there.
  - Siri has long sent messages and created events after confirmation (A3/A4).

## Q2. Amazon: Alexa+, Alexa for Shopping (formerly Rufus), Buy for Me. What can and can't it do, and where is it available?

### Takeaway
Alexa+ is Amazon's most agentic consumer assistant. It runs in the cloud on Echo devices, Fire TV, the Alexa app and the web, and covers natural-language routines, calendar, email, smart home and partner integrations such as Expedia, Yelp, Angi and Square. In **May 2026 Amazon retired Rufus as a standalone product** and merged it into "**Alexa for Shopping**", which is free for all signed-in US Amazon customers and includes price-drop monitoring for up to a year. **Alexa+ early access in Japan began on 2026-10-29**, Japanese only. It is free during early access, then included with Prime or ¥3,000/month without Prime, and most Japanese partner actions (Tabelog reservations, Uber Eats, Demae-can, Ticket Pia) are still "coming". The US build is on "Update 12", which adds running multiple tasks at once.

### Cited Findings
**Alexa+ (US)**
- **[shipped, rolling]** Amazon's Alexa+ product page says **"Alexa+ Update 12"** is rolling out. It debuts on new 2026 devices before existing hardware, is English-only for US accounts at launch, and its headline new capability is **running multiple tasks at once (P4)**. Broader rollout is planned for "early next year" (early 2027) — [Amazon.com Alexa+ page](https://www.amazon.com/alexaplus/dp/B0CXRRF584). Exact dates were not on the page.
- **I1 [announced/rolling 2026]:** Alexa+ integrations with **Expedia, Yelp, Angi and Square** were set to start in 2026 — [AIBase (secondary)](https://news.aibase.com/news/23974).
- Consumer Reports' review headline: "Alexa+ Is the Upgrade Amazon's Assistant Desperately Needed, but Its App Is Still a Mess" — [Consumer Reports](https://www.consumerreports.org/electronics/digital-assistants/amazon-alexa-plus-ai-assistant-review-a1667486499/).
- Amazon's Alexa+ news hub lists ongoing updates — [About Amazon: Alexa+](https://www.aboutamazon.com/what-we-do/devices-services/alexa-plus). Fetch was blocked, so I could not read its contents.
- **[reported 2026-12-10]** Amazon is planning phones or other personal mobile devices powered by Alexa for 2027 and beyond (Panos Panay to Bloomberg) — [MacRumors, 2026-12-10](https://www.macrumors.com/2026/12/10/amazon-planning-devices-powered-by-alexa/).
- **[reported]** An Echo Show 16 at $499.99 is listed for release on 2026-12-16 — [shattered.io (secondary)](https://shattered.io/amazon-five-alexa-devices-echo-show-16-499-99-2026/).

**Alexa for Shopping (Rufus deprecated as a brand)**
- **[shipped 2026-05-13]** Amazon merged Rufus and Alexa+ into a single shopping agent, "**Alexa for Shopping**". It runs in the Amazon Shopping app, on the website and on Echo Show. Rufus is retired as a standalone product, although its recommendation engine still feeds queries — [Axios, 2026-05-13](https://www.axios.com/2026/05/13/amazon-alexa-ai-shopping-assistant); [About Amazon: "Meet Alexa for Shopping, your personalized, agentic AI assistant on Amazon"](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant); [Quartz](https://qz.com/amazon-rufus-alexa-for-shopping-ai-chatbot-051326); [PPC Land](https://ppc.land/amazon-merges-rufus-and-alexa-into-one-shopping-assistant/); [AI News](https://www.artificialintelligence-news.com/news/amazon-alexa-for-shopping-rufus-ai-assistant/).
- **Features:**
  - buying guides;
  - side-by-side comparisons;
  - AI summaries on search and product pages;
  - **monitoring price drops on selected items for up to one year (P3/P4)**.

  It is **free for all Amazon customers when signed in**, with no Echo, Alexa app or Prime needed. It is US-only — [same sources: Axios](https://www.axios.com/2026/05/13/amazon-alexa-ai-shopping-assistant); [About Amazon](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant).
- **M1 / privacy:** it uses shopping history, browsing, purchases and Alexa conversations. Users manage this through the Alexa Privacy Dashboard — [Retail Customer Experience](https://www.retailcustomerexperience.com/news/amazon-melds-rufus-alexa-for-alexa-for-shopping-feature/); [Stellagent (secondary)](https://stellagent.ai/insights/amazon-alexa-shopping-rufus-integration).
- **Date conflict:** one search-engine summary called this "Amazon's December 11, 2026 announcement". The dated URLs from Axios (2026-05-13) and Quartz ("051326") put the launch in **May 2026**. I treat May 2026 as correct.

**Alexa+ Japan**
- **[shipped 2026-10-29, early access]** Amazon launched Alexa+ early access in Japan on 2026-10-29 — [About Amazon Japan](https://www.aboutamazon.jp/news/devices/amazon-launches-alexa-plus-in-japan); [Impress AI Watch](https://ai.watch.impress.co.jp/docs/news/2152052.html); [innovatopia](https://innovatopia.jp/ai/ai-news/119640/).
- **Price:** free during early access. Afterwards it is **included with Prime**, or **¥3,000/month** without Prime — [AI Best Search (secondary)](https://ai-best-search.com/articles/alexa-plus-japan); [innovatopia](https://innovatopia.jp/ai/ai-news/119640/). No early-access end date had been announced as of 2026-11-16 — [aiteller (secondary)](https://aiteller.jp/blog/alexa-plus-nihon-itsu).
- **Language and access:** Japanese only in Japan; Amazon says a local team tuned honorifics (keigo) and nuance. Invitations go out in waves to owners of supported Echo, Fire TV and Fire TV smart TVs, and to new buyers. It is also available in the Alexa app and in the browser (sign in at amazon.co.jp/newalexa) — [Uravation (secondary)](https://uravation.com/media/alexa-plus-japan-launch-2026-10/); [liber-craft (secondary)](https://liber-craft.co.jp/column/alexa-plus-japan); [About Amazon Japan](https://www.aboutamazon.jp/news/devices/amazon-launches-alexa-plus-in-japan).
- **What it can do now in Japan:** Amazon describes Alexa+ handling restaurant reservations ("**coming soon**"), shopping, music discovery and schedule management through conversation — [About Amazon Japan](https://www.aboutamazon.jp/news/devices/amazon-launches-alexa-plus-in-japan). Secondary guides list conversational calendar entry (A4), **sending email (A3)**, smart-home control (I1) and **creating routines (P2)** — [aiteller (secondary)](https://aiteller.jp/blog/alexa-plus-nihon-itsu).
- **Not yet in Japan:** **Tabelog, Uber Eats, Demae-can and Ticket Pia** integrations are "planned". I found no source saying they were live by mid-November 2026 — [aiteller (secondary)](https://aiteller.jp/blog/alexa-plus-nihon-itsu); [AI Best Search (secondary)](https://ai-best-search.com/articles/alexa-plus-japan).

### Inferences
- The "Alexa for Shopping" name is the 2026 rebrand to flag: **Rufus is deprecated as a product name**. Any comparison that lists "Rufus" separately should list "Alexa for Shopping (ex-Rufus)" instead.
- Alexa+ supports more P3 (condition/event) triggers than the phone assistants, because Alexa routines cover sensors, time and devices. But it **cannot control phone apps (A2)**: it works through cloud partner APIs and its own web agents, not the phone UI.
- In Japan, Alexa+ is functionally a **conversational upgrade with routines, calendar, email and shopping**. Agentic third-party bookings and orders are mostly not live yet, so A5 for Japan should be ⚠️.

### Gaps
- I could not verify US Alexa+ GA status, current US pricing or any countries beyond the US and Japan (e.g., UK, Canada) in 2026. aboutamazon.com could not be fetched.
- Whether Alexa+ **web-browsing agent tasks** (built on Nova Act) are live for consumers, and their scope, were not verified this session.
- Whether **Buy for Me** and Rufus "auto-buy" survived the Alexa for Shopping merger: no 2026 source found.
- Whether "price-drop monitoring" in Alexa for Shopping includes an automatic purchase or only alerts: not specified in the summaries.
- **Unverified background** (pre-June-2026 knowledge):
  - Alexa+ was announced on 2025-02-26 at $19.99/month or free with Prime. US early access started around 2025-03-31.
  - The launch materials named OpenTable, Uber, Ticketmaster, Vagaro, Thumbtack and Grubhub as partners.
  - They also described proactive alerts (e.g., ticket on-sale alerts) and agentic web navigation to finish tasks on third-party sites.
  - Alexa+ uses Amazon Nova and Anthropic Claude models.
  - The Alexa.com web experience arrived around January 2026 (CES).
  - In March 2025 Amazon removed the "Do Not Send Voice Recordings" local-processing option on some Echo models ahead of Alexa+, a privacy controversy.
  - "Buy for Me" (beta, 2025-04, US) let the Amazon Shopping app buy from third-party brand sites after user confirmation.
  - Rufus gained price alerts and an "auto-buy" option in late 2025.
  - Nova Act became generally available to developers on AWS in December 2025, as a developer product, not a consumer one.

## Q3. Samsung: Galaxy AI on Galaxy S26 (Now Nudge, Now Brief, Bixby), Gemini agentic automation, Perplexity, SmartThings. What can and can't it do?

### Takeaway
At Galaxy Unpacked on 2026-02-25, Samsung positioned the Galaxy S26 (One UI 8.5) around "agentic AI" with three assistants:
- **Gemini**, for cross-app agentic actions. A beta "task automation" can place orders in apps such as Uber and Baemin, with **user confirmation before completion**.
- **Perplexity**, for search; it may not be preinstalled.
- A rebuilt **Bixby**, for device control.

On top sits the new proactive layer **Now Nudge**, contextual suggestions similar to Pixel's Magic Cue. Samsung Japan publishes a Now Nudge support page for the S26, but I could not confirm Japanese availability of Gemini task automation.

### Cited Findings
- **[shipped 2026-02/03]** Samsung's Unpacked 2026 recap puts "agentic AI" at the core of the S26. **Now Nudge** "understands conversational context and surfaces relevant suggestions, keeping users in the flow without switching between apps" (P1). Samsung and Google also previewed "a more intelligent, agentic platform powered by Google's Gemini 3" — [Samsung Newsroom: Galaxy Unpacked 2026 highlights](https://news.samsung.com/global/galaxy-unpacked-2026-highlights).
- **A2/A5:** Samsung says Google Gemini "can search and complete complex actions seamlessly across apps" — [Samsung Mobile Press: Everyday Moments, Made Easier with Galaxy AI](https://samsungmobilepress.com/articles/galaxy-ai-enhanced-convenience-galaxy-s26). Samsung's buying guide calls Now Nudge the S26's headline AI feature — [Samsung SG buying guide](https://www.samsung.com/sg/mobile/mobile-phone-buying-guide/galaxy-s26-ai-innovations/).
- **A5 + S1:** a hands-on review says Gemini's **task automation beta** can place orders in third-party apps such as **Uber and Baemin**. The result is shown for **user confirmation before the order or ride is completed** — [The Asia Business Daily review, 2026-03-18](https://www.asiae.co.kr/en/article/2026031816193468882); [Android Faithful](https://www.androidfaithful.com/how-useful-are-the-galaxy-s26-ultras-ai-features/). Another source frames this as "Gemini 3 powers S26 autonomous app control" — [AI Business Weekly (secondary)](https://aibusinessweekly.net/p/google-gemini-3-samsung-s26-autonomous-app-control-apple-siri-delays).
- **Now Nudge examples:** it surfaces your calendar availability inside a conversation without opening the calendar app — [The Asia Business Daily](https://www.asiae.co.kr/en/article/2026031816193468882). It works like Pixel's Magic Cue — [9to5Google, 2026-02-25](https://9to5google.com/2026/02/25/samsung-galaxy-now-nudge-works-like-magic-cue/). It ships with One UI 8.5 on the S26 and may reach other One UI 8.5 devices after beta — [SamMobile](https://www.sammobile.com/news/galaxy-s26-now-nudge-explained-what-can-this-new-ai-tool-do). Android Authority, however, had heard of no plans for older devices — [Android Authority](https://www.androidauthority.com/galaxy-s26-now-nudge-3643684/). One reviewer says Now Nudge is not a "killer" reason to buy — [Android Faithful](https://www.androidfaithful.com/how-useful-are-the-galaxy-s26-ultras-ai-features/).
- **Japan:** Samsung Japan publishes "How to use the Now Nudge feature on the Galaxy S26 series" (Samsung Galaxy S26シリーズでNow nudge機能を使用する方法) — [Samsung Japan support](https://www.samsung.com/jp/support/mobile-devices/how-to-use-the-now-nudge-feature-on-the-samsung-galaxy-s26-series/). This implies Now Nudge is offered on Japanese S26 models; the Japanese-language scope was not verified.
- **Perplexity:** Samsung added Perplexity as an AI assistant option on the S26 — [9to5Google, 2026-02-25](https://9to5google.com/2026/02/25/samsung-galaxy-s26-galaxy-ai-simplify-your-day-changes/). Sources conflict on whether it is preloaded with system-level access and a "Hey Plex" wake word, or must be downloaded from Galaxy Store — [AIinASIA (secondary)](https://aiinasia.com/news/samsung-galaxy-s26-agentic-ai-phones); [AI Tool Briefing (secondary)](https://aitoolbriefing.com/reviews/samsung-galaxy-s26-ai-review-2026/).
- **Bixby:** it was rebuilt as a conversational **device agent** that can open apps and change settings by voice without invoking Gemini — [PhoneArena](https://www.phonearena.com/news/bixby-is-finally-growing-up-with-its-new-role-on-the-samsung-galaxy-s26-series_id178521).

### Inferences
- Samsung's agentic stack is **mostly Google's**: Gemini does the cross-app actions. Samsung's own pieces are proactive surfaces (Now Nudge, Now Brief/Now Bar) and on-device control (Bixby). Purchases and ride-hailing are **beta, confirmation-gated and app-limited**, so A2 and A5 should be ⚠️.
- Gemini task automation on Galaxy was described as a beta tied to specific partner apps (Uber, Baemin; Baemin is Korean). Availability probably varies by region and language. Japan is unconfirmed, so mark it "?" for Japan.

### Gaps
- Samsung's **Galaxy AI pricing after 2025** (whether features stayed free) was not found this session.
- I found nothing on **Galaxy Unpacked July 2026** (Z Fold8/Flip8) or any later One UI 9 agent features.
- Nothing found on **SmartThings 2026** proactive automations (P3 sensor triggers, Home Insight, AI Energy Mode) or on Now Brief changes in One UI 8.5.
- Japanese-language support for Gemini task automation and Perplexity on Japanese Galaxy S26 models: not verified.
- **Unverified background** (pre-June-2026 knowledge):
  - The Galaxy S25 (launched 2025-01-22, One UI 7) introduced Now Brief (P1: personalized daily briefings), the Now Bar, and Gemini cross-app actions with Samsung Calendar, Notes and Reminder (A4). It ran on an on-device "Personal Data Engine" protected by Knox Vault.
  - Samsung's footnotes said core Galaxy AI features would be "free until the end of 2025".
  - Galaxy AI has supported Japanese since the Galaxy S24 (2024).
  - Modes & Routines (formerly Bixby Routines) provide time, location, Wi-Fi and app triggers (P2/P3).
  - SmartThings offers routines triggered by sensors and devices (P3) and features such as AI Energy Mode.
  - The Ballie home robot was repeatedly delayed.

## Q4. Meta: Muse (new 2026 agent), Meta AI in apps, AI glasses, Manus. What can and can't they do?

### Takeaway
Meta's big 2026 launch is **Muse** (2026-09-08), a **proactive, background, cloud-computer agent**. It messages users first (with frequency controls), runs on schedules and events while its app is closed, browses, fills forms, completes transactions, writes code and creates documents and dashboards. A separate permission system ("Sentinel") gates actions and requires approval for sensitive ones. Muse is available through a Muse app, WhatsApp and muse.ai, with a free tier plus $20 and $100/month plans. Aggregators say it reached **Japan on 2026-10-23**; I could not confirm this from Meta. At Connect 2026 (September), Meta said Muse is coming to its AI glasses (voice activation by name) and launched new glasses, including camera-free Ray-Ban Meta audio glasses and Ray-Ban Meta Gen 3.

### Cited Findings
**Muse**
- **[shipped 2026-09-08]** Meta debuted Muse, "its long-planned personal AI agent" — [Axios, 2026-09-08](https://www.axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent); [Meta: Muse page](https://ai.meta.com/muse/).
- **P1/P5:** Muse can start conversations without a prompt. Users can lower, raise or disable proactive outreach, and Meta says it messages only when the content is worth interrupting — [TestingCatalog](https://www.testingcatalog.com/meta-introduces-muse-as-a-proactive-personal-agent/); [Built In](https://builtin.com/articles/meta-muse).
- **P2/P3/P4:** it keeps working while the app is closed, responds to **schedules and relevant events**, and decides whether new results deserve a notification — [Built In](https://builtin.com/articles/meta-muse); [KDnuggets](https://www.kdnuggets.com/meta-muse-explained-what-it-is-how-it-works-and-what-it-can-do).
- **A1/A5/A6:** Muse runs on its own computer with a file system, terminal and web browser. It can write code, build tools, navigate sites, fill forms, **complete transactions**, and create documents and dashboards. In Meta's example it monitored school emails and a district website, added dates to a calendar (A4), warned about a tryout deadline, prepared a supply cart and booked dinner — [Built In](https://builtin.com/articles/meta-muse); [MindStudio (secondary)](https://www.mindstudio.ai/blog/meta-muse-ai-agent); [ALM Corp (secondary)](https://almcorp.com/meta-muse-complete-guide-personal-ai-agent/).
- **S1:** a separate system, **Sentinel**, controls Muse's access to the internet and connected services and decides whether each action is allowed, blocked or sent to the user for approval. Muse checks with the user before sensitive actions and keeps a log of what it has done and plans to do. Meta targeted a **"confidential" version**, where Meta cannot see activity in the user's virtual workspace, for release before the end of 2026 — [TestingCatalog](https://www.testingcatalog.com/meta-introduces-muse-as-a-proactive-personal-agent/); [Built In](https://builtin.com/articles/meta-muse); [NordVPN blog](https://nordvpn.com/blog/meta-muse-ai-agent/).
- **Access and price:** the Muse app (iOS and Android), **WhatsApp** and **muse.ai**. There is a **free tier plus $20/month and $100/month** plans — [Built In](https://builtin.com/articles/meta-muse); [Layer3 Labs (secondary)](https://www.layer3labs.io/guides/meta-muse-explained); [javiersaezhurtado.com (secondary)](https://javiersaezhurtado.com/en/articles/meta-muse-personal-ai-agent/).
- **I1 limitation:** a hands-on review found Muse supports fewer app integrations than more technical agent platforms — [eesel.ai review](https://www.eesel.ai/blog/meta-muse-agent-review).
- **Japan and region [reported]:** aggregators say Japan was the first market outside North America, launched on **2026-10-23** (iOS, Android, muse.ai), with many basic features free — [Carly (secondary)](https://www.usecarly.com/blog/meta-muse-availability/); [California Today (secondary)](https://californiatoday.com/guides/science/meta-muse-available-by-country/); [Zentor (secondary)](https://zentor.ai/blog/meta-muse-availability). A tracker dated 2026-11-26 lists the US, Canada, Japan, Singapore, Mexico, Australia and the UK; Mexico and the UK were not confirmed by Meta. The **EU and India have no announced dates** — [metaamuse.com tracker (secondary)](https://metaamuse.com/rollout-tracker/); [OpenTeam (secondary)](https://openteam.so/blog/meta-muse-not-available-in-your-country).

**Meta Connect 2026 (September 2026) and glasses**
- Meta is bringing **Muse to its AI glasses**: users will activate it on supported Meta AI glasses by saying the agent's name. Meta's own post describes this as coming, while one outlet describes it as shipping — [About Meta: The Biggest News From Connect 2026](https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/); [Engadget](https://www.engadget.com/2267230/everything-announced-at-meta-connect-2026/).
- **New hardware:**
  - camera-free **Ray-Ban Meta audio glasses**, reported base price $249;
  - **Ray-Ban Meta Gen 3**, from $449, on sale;
  - lightweight **VR glasses**, $1,299, launching spring 2027;
  - over 100 AI-glasses styles across Ray-Ban, Oakley and Meta Glasses by year-end.

  Sources: [Forbes, 2026-09-25](https://www.forbes.com/sites/forbes-personal-shopper/2026/09/25/meta-connect-2026/); [Engadget](https://www.engadget.com/2267230/everything-announced-at-meta-connect-2026/); [About Meta](https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/).
- **New features:** an FDA-cleared **hearing-enhancement** software feature is coming to supported AI glasses, and camera glasses will soon record video with Dolby Atmos spatial audio — [About Meta](https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/).
- **[reported]** "Muse Charm" is a pocket-sized Muse device slated for December 2026, price unconfirmed — [CompoundVR (secondary)](https://compoundvr.com/articles/meta-connect-2026/); [Convergence Now (secondary)](https://www.convergence-now.com/technology/meta-connect-2026-muse-ai-new-ai-glasses-and-meta-vr-glasses-announced/).

**Manus (brief; another researcher covers it in depth)**
- Meta announced it would acquire Manus. Per Wikipedia, "On August 11, Manus announced it will operate as an independent company" (year not visible in the snippet; likely 2026) — [Wikipedia: Manus (AI agent)](https://en.wikipedia.org/wiki/Manus_(AI_agent)). I found no source linking Manus technology to Muse.

### Inferences
- Of all products in scope, Muse is the only one with ✅ across P1–P5 and A1/A5/A6. It behaves like a cloud "computer-use" agent (similar in architecture to Manus) rather than a phone OS assistant, so **A2 (controlling phone apps) is ❌/not documented**.
- Meta's 2026 strategy splits "Meta AI" (chat assistant inside Facebook, Instagram, WhatsApp, Messenger and the glasses) from "Muse" (the agent). A comparison table should list them as separate rows.

### Gaps
- Meta's Japanese newsroom announcement of Muse in Japan, and the **Japanese-language** scope, could not be verified; the Japan claims rest on aggregators.
- Muse's **memory (M1)** design, data retention and whether Muse data feeds ad targeting: not found.
- 2026 status of the **Meta AI app** (memory, Discover feed), of **AI Studio proactive follow-ups** and of **Live AI**, plus Ray-Ban Display's international expansion: not found this session.
- Whether Ray-Ban Meta glasses and Meta AI are officially sold or offered in **Japan** as of December 2026: not found.
- **Unverified background** (pre-June-2026 knowledge):
  - The standalone Meta AI app launched around 2025-04-29, replacing Meta View. It has memory and personalization, and its "Discover" feed drew criticism in June 2025 after users unknowingly posted private chats publicly.
  - Business Insider reported in July 2025 that Meta was training AI Studio custom bots to send **proactive follow-up messages**, only after a user had started a chat and only within a 14-day window.
  - From 2025-12-16, Meta began using Meta AI chat interactions to personalize ads and content, excluding the EU, UK and South Korea.
  - Meta Ray-Ban Display ($799, with the Neural Band) launched in the US around 2025-09-30. Meta paused its planned 2026 UK, France, Italy and Canada expansion in January 2026, citing demand.
  - Other 2025 glasses: Oakley Meta HSTN (2025-06), Oakley Meta Vanguard (2025-09) and Ray-Ban Meta Gen 2 (2025-09).
  - "Live AI" offers a continuous camera-and-voice session on Ray-Ban Meta.
  - Meta announced the Manus acquisition around late December 2025, and China's commerce ministry said it would review the deal in January 2026.

## Q5. What changed in 2026 (renamed / delayed / deprecated / new), and where do Japan and the EU stand?

### Takeaway
2026 brought four headline changes:
- Apple's long-delayed personal Siri finally shipped as the **"Siri AI" beta** (September; Japanese in October).
- Amazon **retired Rufus into "Alexa for Shopping"** (May) and **opened Alexa+ early access in Japan** (October 29).
- Samsung made Galaxy S26 the first "agentic" Galaxy, with Gemini app automation and the new **Now Nudge** (February).
- Meta launched **Muse** (September), its first true background agent.

Japan now has at least a beta or early-access version of something from each company except where noted. The EU is excluded or unannounced for Siri AI and Muse.

### Cited Findings
- **Delayed → shipped:** personal Siri missed iOS 26.4 (March 2026) — [MacRumors](https://www.macrumors.com/2026/02/17/ios-26-4-no-new-siri-features/). It was announced as Siri AI at WWDC in June 2026 — [Apple Newsroom](https://www.apple.com/newsroom/2026/06/apple-introduces-siri-ai-a-profoundly-more-capable-and-personal-assistant/). The beta shipped in September 2026 — [Apple Newsroom](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/). Japanese arrived in 27.2 in October 2026 — [Apple Newsroom](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/).
- **Renamed or deprecated:** Rufus was retired as a standalone product and folded into Alexa for Shopping (2026-05-13) — [Axios](https://www.axios.com/2026/05/13/amazon-alexa-ai-shopping-assistant); [Quartz](https://qz.com/amazon-rufus-alexa-for-shopping-ai-chatbot-051326).
- **New:**
  - Alexa+ in Japan (2026-10-29) — [About Amazon Japan](https://www.aboutamazon.jp/news/devices/amazon-launches-alexa-plus-in-japan);
  - Now Nudge and Gemini agentic actions on the S26 (2026-02-25) — [Samsung Newsroom](https://news.samsung.com/global/galaxy-unpacked-2026-highlights);
  - Muse (2026-09-08) — [Axios](https://www.axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent);
  - Muse on glasses (announced at Connect 2026) — [About Meta](https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/);
  - Alexa+ Update 12, which runs multiple tasks at once — [Amazon](https://www.amazon.com/alexaplus/dp/B0CXRRF584).
- **EU:** Siri AI is not initially available in the EU on iOS, iPadOS and watchOS — [Apple Newsroom 2026-10](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/). Muse has no EU date — [OpenTeam (secondary)](https://openteam.so/blog/meta-muse-not-available-in-your-country).
- **Japan:**
  - Siri AI Japanese beta from 2026-10-27 JST — [gori.me](https://gori.me/ios/171770);
  - Alexa+ Japanese early access from 2026-10-29 — [About Amazon Japan](https://www.aboutamazon.jp/news/devices/amazon-launches-alexa-plus-in-japan);
  - Now Nudge documented by Samsung Japan for the S26 — [Samsung JP](https://www.samsung.com/jp/support/mobile-devices/how-to-use-the-now-nudge-feature-on-the-samsung-galaxy-s26-series/);
  - Muse reportedly in Japan from 2026-10-23 — [Carly (secondary)](https://www.usecarly.com/blog/meta-muse-availability/).

### Inferences
- Late October 2026 was a cluster of Japan launches (Muse 10-23 reported, Siri AI 10-27, Alexa+ 10-29). All three are labelled beta or early access, so the Japan column should mostly be ⚠️.

### Gaps
- Whether any of these left beta or early access before 2026-12-12 was not verified; no December 2026 primary sources were readable.

## Q6. Summary table (できること / できないこと)

### Takeaway
Legend: ✅ available · ⚠️ limited, beta, or plan- or region-restricted (reason in brackets) · ❌ not possible or not offered · ? unknown or not verified this session. Cells marked "(bg)" rest on **unverified pre-2026-06 background knowledge** listed in the Gaps above, not on sources cited this session.

Column key: P1 unprompted suggestions · P2 user-scheduled tasks/routines · P3 event/condition triggers · P4 background/long-running work · P5 push notifications · A1 web browsing · A2 cross-app phone actions · A3 send messages/email · A4 calendar · A5 purchases/payments/reservations · A6 create files/content/code · I1 integrations · M1 memory/personal context.

### Cited Findings

| Product | P1 | P2 | P3 | P4 | P5 | A1 | A2 | A3 | A4 | A5 | A6 | I1 | M1 | 要確認操作・禁止事項 (S1) | 対象プラン/価格 | 日本提供・日本語 | ステータス/開始日 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Apple Siri AI** (iOS/iPadOS/macOS/watchOS/visionOS 27) | ? (no source) | ⚠️ (via Shortcuts automations; cloud-model use capped daily) | ⚠️ (Shortcuts personal automations, bg) | ? | ⚠️ (system notifications only; bg) | ⚠️ (answers with world knowledge; no evidence of autonomous browsing) | ⚠️ beta (system-wide App Intents actions; apps must adopt) | ⚠️ (Siri sends after confirmation, bg) | ⚠️ (bg) | ? (only if third-party app exposes intent) | ⚠️ (Writing Tools / Image Playground, capped; no code execution) | ✅ (App Intents open to all developers) | ✅ (messages, mail, photos, calendar, files via semantic index) | Confirms destructive actions (demo); on-device + Private Cloud Compute; daily server-usage caps; no users under 13; many requests fail while locked (reported) | Free on supported devices (iPhone 15 Pro and later, M1+ iPad/Mac); possible waitlist; iCloud+ link unclear | ✅ Japanese beta from iOS 27.2 (2026-10-26 US / 10-27 JST) | Announced WWDC 2026-06; beta 2026-09-14 (EN); not in EU (iOS/iPadOS/watchOS) or China |
| **Apple Intelligence proactive features** (summaries, Priority Notifications, Visual Intelligence, Shortcuts "Use Model", Reminders suggestions, Workout Buddy) | ⚠️ (notification summaries, Priority Notifications, suggested reminders; bg) | ✅ (Shortcuts time automations; bg) | ✅ (Shortcuts: location, arrival, email etc.; bg) | ❌ (no long-running agent found) | ✅ (bg) | ❌ | ⚠️ (Shortcuts chains) | ⚠️ (Shortcuts; bg) | ⚠️ (bg) | ❌ | ⚠️ (text/image generation; bg) | ⚠️ | ⚠️ (on-device) | News summaries were paused in 2025 after accuracy complaints (bg); PCC cloud | Free | ✅ Japanese since 2025-04 (bg); Workout Buddy EN-first (bg) | Shipped 2024–2025 (iOS 18/26) (bg) |
| **Amazon Alexa+ (US)** | ⚠️ (proactive alerts per 2025 launch; bg) | ✅ (natural-language routines) | ✅ (routines: time, sensors, devices; bg) | ⚠️ (Update 12 "multiple tasks at once"; monitoring) | ✅ | ⚠️ (Nova Act web agent per 2025 launch; bg, not verified) | ❌ (does not control phone apps) | ⚠️ (email/Alexa contacts) | ✅ | ✅ (Amazon purchases; partner bookings, bg) | ⚠️ | ✅ (smart home; Expedia, Yelp, Angi, Square 2026) | ✅ (conversations + shopping history) | Cloud processing; Alexa Privacy Dashboard; purchase confirmation settings (bg) | Prime included; non-Prime $19.99/mo (bg, 2025 pricing) | n/a (see next row) | Shipped; "Update 12" rolling out, EN-US only, wider early 2027 |
| **Amazon Alexa+ (Japan)** | ? | ✅ (create routines by conversation) | ✅ (routines; bg) | ? | ✅ | ? | ❌ | ✅ (sending email) | ✅ (schedule management) | ⚠️ (shopping yes; restaurant booking, Tabelog/Uber Eats/Demae-can/Ticket Pia "coming") | ? | ⚠️ (smart home yes; JP partners pending) | ? | Same as US (bg) | Free in early access; then Prime included / non-Prime ¥3,000/mo | ⚠️ Early access, Japanese only, invite waves (Echo/Fire TV, Alexa app, browser) | Early access since 2026-10-29; end date TBA |
| **Amazon Alexa for Shopping** (ex-Rufus) [+ Buy for Me] | ⚠️ (personalized guides and summaries on pages) | ? | ✅ (price-drop monitoring) | ✅ (monitoring up to 1 year) | ⚠️ (alerts implied, not confirmed) | ? (Buy for Me third-party sites, bg) | ❌ | ❌ | ❌ | ⚠️ (auto-buy / Buy for Me status after merger unknown) | ⚠️ (buying guides, comparisons) | ⚠️ (Amazon catalog; Echo Show) | ✅ (shopping history + Alexa chats) | Privacy Dashboard; purchase-confirmation design not verified | Free for all signed-in US Amazon customers (no Prime needed) | ❌/? (US only; no JP source) | Shipped 2026-05-13; **Rufus retired as standalone** |
| **Samsung Galaxy AI on S26** (Now Nudge, Now Brief, Bixby) | ✅ (Now Nudge contextual suggestions; Now Brief, bg) | ⚠️ (Modes & Routines, bg) | ⚠️ (Modes & Routines triggers, bg) | ? | ✅ (Now Bar/Brief, bg) | ⚠️ (via Gemini/Perplexity search) | ⚠️ (Bixby opens apps and changes settings) | ? | ⚠️ (Now Nudge surfaces availability) | ❌ (handled by Gemini) | ⚠️ (Galaxy AI generation, bg) | ⚠️ (SmartThings, bg) | ⚠️ (on-device Personal Data Engine, bg) | On-device/Knox options (bg) | Galaxy AI price after 2025 unverified | ⚠️ Now Nudge documented by Samsung JP; JP language scope unverified | S26 announced 2026-02-25 (One UI 8.5); older-device rollout unclear |
| **Gemini on Galaxy** (task automation; + Perplexity option) | ? | ? | ? | ? | ? | ✅ (search) | ⚠️ beta ("complete complex actions across apps") | ? | ⚠️ (cross-app actions, bg) | ⚠️ beta (Uber, Baemin orders; user confirms before completion) | ? | ⚠️ (limited partner apps) | ? | Shows result for confirmation before order or ride completes | Included with device (Gemini plans not verified) | ? (Baemin = Korea; JP availability unverified) | Beta at S26 launch (2026-02/03); Perplexity preload conflicting |
| **Samsung SmartThings** | ? | ✅ (routines, bg) | ✅ (sensor/device triggers, bg) | ? | ✅ (bg) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (bg) | ? | ? | Free app (bg) | ? | No 2026 update found |
| **Meta Muse** | ✅ (initiates conversations; frequency control) | ✅ (schedules) | ✅ (events, e.g., email/website monitoring) | ✅ (runs while app closed) | ✅ | ✅ (own browser) | ❌ (cloud computer, not phone UI) | ? | ✅ (adds calendar dates) | ✅ (completes transactions, booking; approval for sensitive actions) | ✅ (code, tools, docs, dashboards) | ⚠️ (fewer integrations than technical agents) | ? | **Sentinel** allows, blocks or asks the user per action; approval before sensitive actions; activity log; "confidential" mode targeted by end of 2026 | Free tier; $20/mo; $100/mo | ⚠️ Reported JP launch 2026-10-23 (aggregators; Meta JP source not seen); no EU/India date | Shipped 2026-09-08 (app, WhatsApp, muse.ai); glasses "coming" |
| **Meta AI** (app + WhatsApp/Messenger/Instagram) | ⚠️ (AI Studio bots follow up only after user chats, 14-day window; bg) | ? | ? | ? | ⚠️ (bg) | ⚠️ (search answers, bg) | ❌ | ❌ | ? | ? | ⚠️ (text/image generation, bg) | ⚠️ | ✅ (memory; AI chats used for ad personalization outside EU/UK/KR from 2025-12-16, bg) | Ad-personalization and Discover-feed privacy controversies (bg) | Free (bg) | ? (JP availability not verified) | Ongoing; no 2026 update verified |
| **Meta AI glasses** (Ray-Ban Meta Gen 3, Ray-Ban Display, Oakley, new audio glasses) | ? (Live AI proactive tips, bg) | ? | ? | ⚠️ (Live AI continuous session, bg) | ✅ (Display shows notifications, bg) | ❌ | ❌ | ⚠️ (WhatsApp/Messenger by voice, bg) | ? | ❌ | ⚠️ (photo/video capture; Dolby Atmos video coming) | ⚠️ (Meta apps, Spotify etc., bg) | ? | Capture LED / privacy concerns (bg); hearing enhancement FDA-cleared, coming | Gen 3 from $449; audio glasses ~$249; Display $799 (bg); VR glasses $1,299 (spring 2027) | ? (JP sales not verified) | Connect 2026 (Sept): Muse on glasses announced ("coming"); >100 styles by year-end |
| **Manus** (brief) | ? | ? | ? | ✅ (cloud agent, bg) | ? | ✅ (bg) | ❌ | ? | ? | ? | ✅ (bg) | ? | ? | ? | ? | ? | Meta announced the acquisition; Wikipedia: Manus "will operate as an independent company" (Aug 11); another researcher covers this |

Sources for each row are the URLs cited in Q1–Q5 above.

### Inferences
- **Most autonomous:** Meta Muse, the only row with ✅ across all proactive triggers plus web, transactions and code, gated by Sentinel approvals.
- **Next tier:** Alexa+, strong on P2/P3 routines, smart home and commerce. Gemini on Galaxy, which can actually operate phone apps (A2) but is beta and confirmation-gated.
- **Most constrained:** Apple Siri AI. It is rich in personal context (M1) and app actions (A2) but has no verified proactive or background agent behaviour, plus caps, beta status and EU/China exclusion.
- **Japan:** Apple (✅ beta, in OS) > Amazon (⚠️ early access, partners pending) ≈ Meta Muse (⚠️ reported) > Samsung (⚠️ Now Nudge documented; Gemini automation unverified).

### Gaps
- Many cells are "?" or "(bg)" because primary pages could not be fetched and the search budget ran out. Highest-priority checks for a follow-up pass:
  1. Alexa+ US pricing and GA, plus Buy for Me / auto-buy status after the Alexa for Shopping merger;
  2. Gemini task automation in Japan and its partner-app list;
  3. Siri AI proactive features and the iCloud+/waitlist question;
  4. Meta Japan newsroom confirmation of Muse in Japan, and Muse memory;
  5. Galaxy AI pricing after 2025 and SmartThings 2026;
  6. Meta AI app and Ray-Ban Display status in 2026.
- Fetch was blocked for `thenextweb.com`, `www.aboutamazon.com` and `about.fb.com`. These must be allowed in the session's network settings before those primary pages can be read.
