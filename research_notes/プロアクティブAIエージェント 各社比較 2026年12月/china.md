# Chinese proactive / agentic consumer AI assistants: capability inventory (as of 2026-12-12)

Scope: ByteDance (Doubao Phone Assistant, Xiaodou, Doubao app/Coze), Alibaba (Qwen/千问, QwenWork, Alipay), Tencent (Yuanbao/元宝, WeChat 小微, QClaw), Zhipu (AutoGLM, AutoClaw), Moonshot (Kimi Agent, Kimi Claw), Baidu (文心 assistant, GenFlow), phone-OS assistants (Huawei 小艺, Honor YOYO, Xiaomi 超级小爱, OPPO 小布, vivo 蓝心小V), DeepSeek, MiniMax.

**Method caveat (important for the report writer):** Full-page fetches were blocked in this session (technode.com and 36kr.com did not resolve through the session's network allowlist), and the shared web-search budget was used up before Alibaba Personal Agent, Coze, Quark, Alipay, Z.ai and some phone-OS follow-up searches could run. Every finding below therefore comes from search-result pages and the summaries the search tool returned for them, not from reading full articles. Each item cites the page it came from. Where a claim rests on a single low-authority or aggregator site, it is flagged "(single/low-authority source)". Status labels: **shipped** = publicly usable, **beta/gray** = limited test, **announced** = stated but not confirmed as shipped, **reported/rumored** = media report without official confirmation.

## Q0. Product landscape: 2026 launches, renames, new entrants

### Takeaway
2026 brought three shifts. First, ByteDance's OS-level Doubao phone agent moved from a Dec-2025 tech preview to a consumer product (Sep 2026) with an opt-out protocol (SAEP) that most big Chinese apps used to refuse access. Second, Alibaba turned Qwen into a transactional "AI 办事" agent built on its own ecosystem (Taobao/Alipay/Fliggy/Amap). Third, an "OpenClaw/龙虾" wave led nearly every vendor to ship a hosted always-on agent with scheduled tasks (Kimi Claw, MaxClaw, QClaw, AutoClaw, ArkClaw, DuClaw). Tencent's WeChat-native agent 小微 was still in gray test as of the latest reports (Oct 2026). Newer items not on the original list: ByteDance **Xiaodou/小豆** (Nov 2026), WeChat **小微** (Jun 2026), Alibaba **Qwen Personal Agent** (Oct 2026) and **QwenWork International** (Aug/Sep 2026), Xiaomi **超级小爱 2.0** (Aug 2026), Honor **YOYO Pro**/Robot Phone (2026), DeepSeek **Harness**/Super-Agent (H2 2026), and the OpenClaw-derived "Claw" products.

### Cited Findings
**ByteDance**
- nubia M153 (Doubao Phone Assistant at system level) launched as a technical preview on 2025-12-01; nubia NaviX Ultra was announced 2026-07-16 — [siliconnoon](https://siliconnoon.com/bytedances-agent-phone-goes-on-sale-sep-16-and-apps-get-a-veto/); [doubao-english.com explainer (unofficial)](https://doubao-english.com/doubao-phone/)
- Doubao Phone Assistant **consumer edition released 2026-09-14** (media variously call it "消费者版"/"正式版"); NaviX Ultra went on sale 2026-09-16 as the first handset to ship it — [腾讯新闻](https://news.qq.com/rain/a/20260914A06IY300); [21财经](https://m.21jingji.com/article/20260914/herald/9a9cd343b0ba8ce2bfde2b5705ee6f18.html); [36氪](https://www.36kr.com/p/3983256972835849); [TechNode 2026-09-07](https://technode.com/2026/09/07/nubia-navix-ultra-ai-agent-phone/)
- SAEP (屏幕自动化操作声明协议, Screen Automation Execution Protocol) 30-day notice ended **2026-10-14**, after which the GUI agent began operating third-party apps that had not opted out — [新浪科技](https://finance.sina.com.cn/tech/discovery/2026-10-14/doc-iniveefr8526990.shtml); [Sohu](https://www.sohu.com/a/1087580140_121850794); [postcutoff (secondary)](https://postcutoff.com/e/2026-10-14-doubao-phone-assistant-saep-third-party-apps-opt-out/)
- TechNode (2026-09-30) reported that Doubao was preparing a personal AI agent **codenamed "Spell"**, in testing since April 2026 (reported, not official) — [TechNode](https://technode.com/2026/09/30/bytedances-doubao-reportedly-preparing-personal-ai-agent-codenamed-spell-and-tested-since-april/)
- **Xiaodou (小豆)**, a standalone personal-assistant app from the Doubao team, opened an **invitation-only public beta on 2026-11-24** — [agentplaybox](https://agentplaybox.com/news/xiaodou-doubao-personal-ai-agent-beta/); [theagentlog](https://theagentlog.com/updates/2026-11-24-xiaodou-personal-assistant-beta/); [AGI Hunt](https://agihunt.info/e/1a20be0c4e4dcbe28c8223ef775)
- The Doubao app has 419 million MAU (36Kr, article about the "Xiaodou" avatar) — [36Kr EU](https://eu.36kr.com/en/p/4091459767794054)
- ByteDance runs an OpenClaw hosting product, **ArkClaw** (Volcano Engine) — [SCMP](https://www.scmp.com/tech/article/3346090/chinese-tech-giants-offer-cheap-easy-access-openclaw-amid-lobster-fever); [Boao Intelligent, Aug 2026](https://www.boaoai.cn/en/news/2026-08-15-openclaw-zh-ecosystem-vendor-matrix/)

**Alibaba**
- Qwen app officially launched in Nov 2025 (public beta); Alibaba said "an international version of the Qwen app will be launched soon" — [Global Times](https://www.globaltimes.cn/page/202511/1348381.shtml); [Manila Times](https://www.manilatimes.net/2025/11/19/business/foreign-business/alibaba-officially-launches-qwen-app-to-challenge-chatgpt-in-ai-to-consumer-market/2226281)
- **2026-01-15**: Qwen app added **任务助理 (Task Assistant)** and "400+ 一句话办事" capabilities connected to Taobao, Alipay, 淘宝闪购, Fliggy and Amap. These were released as an invite-only test, to open free to all users after testing — [腾讯新闻](https://news.qq.com/rain/a/20260115A03PEL00?media_id=&suid=); [齐鲁网](https://news.iqilu.com/china/gedi/2026/0115/5884219.shtml); [新浪财经](https://finance.sina.com.cn/stock/t/2026-01-15/doc-inhhkmpr7617065.shtml?froms=ggmp); [极客公园](https://www.geekpark.net/news/359331)
- **2026-05-10/11**: Qwen app integrated with Taobao/Tmall and their 4B+ product catalogue; checkout runs through Alipay. Sources differ on May 10 vs May 11 — [The Next Web](https://thenextweb.com/news/alibaba-integrates-qwen-ai-with-taobao); [Let's Data Science](https://letsdatascience.com/news/alibaba-integrates-qwen-ai-with-taobao-for-agentic-shopping-b403b3e6); [Novadata](https://novadata.io/resources/news/alibaba-qwen-taobao-agentic-shopping-may-2026)
- **2026-06-03**: the Qwen app opened to third-party agents and skills (Agent & Skill framework); early partners named include KFC and Luckin Coffee — [The Planet Tools](https://theplanettools.ai/blog/alibaba-qwen-app-store-for-agents-third-party-skills-june-2026); [Tokyo Tribune](https://tokyotribune.com/alibaba-opens-qwen-ai-ecosystem-to-external-agents-and-skills/)
- **QwenWork International** (workplace agent) entered global public beta. One source dates it 2026-08-26, others Sep 2026 — [Tech Critter](https://www.tech-critter.com/alibaba-qwenwork-international-launch/); [The Tech Revolutionist](https://thetechrevolutionist.com/2026/08/alibaba-qwenwork.html); [techsabado](https://techsabado.com/2026/09/09/business-tech-alibaba-expands-qwenwork-ai-agent-to-global-markets/)
- **~Sep 2026**: Alibaba Cloud launched **Agent Studio**, an enterprise agent build/host platform (B2B, not consumer) — [The Yangtzeer](https://yangtzeer.com/news/heavy-hitters/alibaba-upgrades-qwen-ai/)
- **2026-10-13**: sign-ups opened for a China-only **Qwen Personal Agent** inside the Qwen app (batch access, not a separate download) — [RuntimeWire](https://runtimewire.com/article/alibaba-qwen-personal-agent-china)

**Tencent**
- WeChat native AI assistant **小微 (Xiaowei)**: gray test expanded on **2026-06-20**. Eligible users see a green robot icon at top-left of WeChat labeled "测试版" — [IT之家](https://www.ithome.com/0/966/534.htm); [新浪科技](https://finance.sina.com.cn/tech/digi/2026-06-20/doc-iniczxrr3855976.shtml); [凤凰网](https://tech.ifeng.com/c/8u71CdDarBQ)
- Bloomberg (2026-06-02, citing FT): Tencent was starting a compliance process for a public launch of a WeChat AI agent, then a small external test, then a phased rollout — [Bloomberg](https://www.bloomberg.com/news/articles/2026-06-02/tencent-gains-after-report-it-s-set-to-launch-wechat-ai-agent)
- On Tencent's Q2 call (2026-08-12) management said there is **no specific timetable** for 小微 and it is advancing gradually — [新浪](https://k.sina.com.cn/article_7879996098_1d5af32c206801lmo8.html?from=tech)
- **QClaw** (OpenClaw-based assistant that connects to WeChat) launched in Mar 2026, along with **WorkBuddy** — [SCMP](https://www.scmp.com/tech/article/3346090/chinese-tech-giants-offer-cheap-easy-access-openclaw-amid-lobster-fever); [China Daily HK](https://www.chinadailyhk.com/hk/article/630187)
- Yuanbao "任务" (recurring scheduled tasks) launched **2025-12-29**; WeChat-based reminders were announced 2025-12-19 — [品玩](https://www.pingwest.com/w/310231); [观察者网 风闻](https://user.guancha.cn/main/content?id=1574179); [新浪](https://k.sina.com.cn/article_7880068201_1d5b04c6901901w5jy.html?from=tech)

**Zhipu**
- AutoGLM 2.0 (cloud virtual phone + computer, GLM-4.5/4.5V) was released **2025-08-20** — [IT之家](https://www.ithome.com/0/876/731.htm); [开源中国](https://www.oschina.net/news/367374)
- Open-AutoGLM (AutoGLM-Phone-9B) phone-agent framework was open-sourced (one analysis says Dec 2025) — [EveryDev](https://www.everydev.ai/tools/open-autoglm); [anti-ai.app (low-authority)](https://www.anti-ai.app/specials/zhipu/)
- **AutoClaw** (deploys a local OpenClaw in about one minute) launched in Mar 2026 — [SCMP](https://www.scmp.com/tech/article/3346090/chinese-tech-giants-offer-cheap-easy-access-openclaw-amid-lobster-fever); [China Daily HK](https://www.chinadailyhk.com/hk/article/630187)
- ZCode coding agent launched 2026-07-02 — [Venture Atlas](https://www.ventureatlas.org/product/zhipu-ai-autoglm-zcode-agents-and-coding). GLM-5.4 released 2026-11-23 — [21财经](https://m.21jingji.com/article/20261124/herald/4598125f521f766073d555164b906692.html)
- I found **no 2026 AutoGLM consumer version release** — [search summary over 2026 Zhipu coverage, e.g. 21财经](https://m.21jingji.com/article/20261124/herald/4598125f521f766073d555164b906692.html)

**Moonshot**
- Kimi Agent mode **OK Computer** launched Sep 2025 — [Wikipedia: Kimi (chatbot)](https://en.wikipedia.org/wiki/Kimi_(chatbot)); [KDnuggets](https://www.kdnuggets.com/i-tried-kimi-agent-and-heres-what-i-found)
- **Kimi Claw** (cloud-hosted OpenClaw on Kimi K2.5) was unveiled **2026-02-15** — [DataCamp](https://www.datacamp.com/tutorial/kimi-claw-tutorial); [Toolworthy](https://www.toolworthy.ai/tool/kimi-claw)
- **Kimi K3** was released 2026-07-16 (2.8T params, 1M context, native vision), with open weights on 2026-07-27 under a custom license — [Kimi Help Center](https://www.kimi.com/en/help/agent/agent-overview); [Wikipedia](https://en.wikipedia.org/wiki/Kimi_(chatbot))
- One July-2026 article says kimi.com was relaunched as **Kimi Work / Kimi Code / Kimi Claw** on K3, with "Plugins" and "Scheduled Tasks" in the main menu (single source) — [El Solitario](https://elsolitario.org/en/2026/07/16/kimi-k3-moonshot-ai-agentic-coding-en/)

**Baidu**
- **Renames**: 文心一言 → 文小言 (2024) → 文心 (Nov 2025) per one source; dates approximate — [Wikipedia: Ernie Bot](https://en.wikipedia.org/wiki/Ernie_Bot); [Baidu Baike: Baidu Wenxin Assistant](https://baike.baidu.com/en/item/Baidu%20Wenxin%20Assistant/978058)
- **June 2026**: the Ernie Bot web, Ernie App web and Baidu Ernie Assistant web versions merged, leaving the Baidu Ernie Assistant web version as Baidu's sole web AI-assistant entry point — [Baidu Baike: WenXin](https://baike.baidu.com/en/item/WenXin/17679)
- Baidu Wenku + Netdisk were reorganized into the **个人超级智能事业群 (PSIG)** in Jan 2026; **GenFlow 4.0** launched **2026-04-27**, merging OpenClaw — [科学网](https://news.sciencenet.cn/htmlnews/2026/4/563901.shtm); [新浪科技](https://finance.sina.com.cn/tech/roll/2026-04-28/doc-inhvzwqh7317538.shtml)
- Baidu also has an OpenClaw product, **DuClaw** — [SCMP](https://www.scmp.com/tech/article/3346090/chinese-tech-giants-offer-cheap-easy-access-openclaw-amid-lobster-fever)

**Phone OEMs**
- Huawei HDC 2026 (June) repositioned HarmonyOS as an "Agent-native" OS with Xiaoyi as the core. Sources conflict on HarmonyOS 7 timing: Pandaily says it was "launched at HDC 2026", Wikipedia says it was released Sep 2026 — [Pandaily](https://pandaily.com/huawei-harmonyos-7-launch-hdc-2026-ai-agent-jun2026); [Wikipedia: HarmonyOS](https://en.wikipedia.org/wiki/HarmonyOS)
- Xiaomi **HyperOS 4** (2026-08-13) upgraded to **超级小爱 2.0** on its in-house MiMo model; "专家模式" followed in early Sep — [快科技](https://news.mydrivers.com/1/1143/1143380.htm); [新浪科技](https://finance.sina.com.cn/tech/mobile/n/n/2026-08-19/doc-ininuvaw8423761.shtml)
- Honor: an Aug-2026 report says **YOYO Pro** arrives on the Magic9 series in September, alongside a "Robot Phone" with an "Agentic OS" — [siliconnoon](https://siliconnoon.com/honor-launches-robot-phone-the-first-smartphone-with-a-robotic-body/)

**DeepSeek / MiniMax**
- DeepSeek V4-Pro reached GA on 2026-08-13 (app, web, API) — [Hugging Face community blog](https://huggingface.co/blog/ResterChed/deepseek-v4-pro-ga-release). DeepSeek also released **Harness**, an open-source coding-agent runtime — [VentureBeat](https://venturebeat.com/technology/deepseek-harness-launches-as-open-source-rival-to-claude-code-alongside-v4-pro-on-api-with-higher-prices). Bloomberg reported (2026-11-01) an enhanced coding agent, and separately a "Creator mode" — [Bloomberg](https://www.bloomberg.com/news/articles/2026-11-01/deepseek-drops-enhanced-coding-agent-with-aim-to-rival-anthropic); [Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/deepseek-boosts-ai-agent-offering-171629585.html)
- MiniMax's desktop agent was **renamed MiniMax Code on 2026-05-29**; the web product keeps the "MiniMax Agent" name — [agentgid](https://agentgid.com/agents/minimax-agent/). **MaxClaw** is MiniMax's OpenClaw derivative — [SCMP](https://www.scmp.com/tech/article/3346090/chinese-tech-giants-offer-cheap-easy-access-openclaw-amid-lobster-fever); [MiniMax MaxClaw page](https://agent.minimax.io/max-claw?amp=&amp=)

### Inferences
- The "Claw" wave means scheduled/recurring execution (P2) and always-on cloud execution (P4) are now common in Chinese agent products. They mostly sit in hosted developer/prosumer agents (Kimi Claw, MaxClaw, MiniMax Code), not in the mass-market chat apps.
- Two architectures compete. (a) GUI agents that operate any app (Doubao Phone, AutoGLM, Honor YOYO GUI mode) face platform pushback. (b) Ecosystem/API agents act only inside their own commerce stack (Qwen ↔ Taobao/Alipay; 小微 ↔ WeChat mini programs; Xiaoyi ↔ HarmonyOS Skills). The SAEP refusal list shows (b) winning access in practice as of Q4 2026.

### Gaps
- 心响 (Baidu's 2025 multi-agent app): no 2026 coverage surfaced; its current status (merged, renamed, discontinued?) is unverified.
- Coze/扣子, Cici (ByteDance international), Quark and Alipay's own agents (e.g., AI付) were not covered by successful searches in this session.
- Qwen "千问小酒窝" digital-human assistant (said to be announced 2026-04-22 and able to order food, buy tickets and hail taxis) appeared only in a search summary without a citable URL.
- Doubao Phone Dec-2025 details (M153 price, production volume) not re-verified.

## Q1. Proactive triggers (P1 unprompted suggestions, P2 scheduled/recurring, P3 event/condition, P4 background/long-running, P5 push)

### Takeaway
User-defined recurring tasks (P2) are **shipped** in Tencent Yuanbao (since Dec 2025), Kimi Claw, MiniMax Agent/Code and Xiaomi 超级小爱 2.0's expert mode. Truly unprompted proactive behavior (P1) is mostly marketing language ("proactive personal assistant" for Xiaodou; DeepSeek's Super-Agent prototype). Background/long-running execution (P4) is strongest in cloud-phone/cloud-agent designs (AutoGLM cloud phone, Kimi Claw, MiniMax cloud handoff) and in the Doubao phone's virtual-screen execution. Event/condition triggers (P3) are thin: the main sourced example is Qwen/Taobao's 30-day price tracking.

### Cited Findings
**Doubao Phone Assistant**
- P4: In a Dec-2025 hands-on (tech-preview phone), price comparison, food ordering and sharing to WeChat ran with AI acting "in the background"; only payment needed a human — [腾讯新闻 实测 2025-12-01](https://news.qq.com/rain/a/20251201A04MQI00); [aitntnews mirror](https://m.aitntnews.com/newDetail.html?newId=20288)
- P4 mechanism: the system creates a **virtual screen**, launches the app there and sends screenshots to a cloud GUI agent (technical teardown) — [知乎 豆包手机技术分析](https://zhuanlan.zhihu.com/p/1990899214201418306)
- P1/P2/P3/P5: no sourced information found for the phone assistant.

**Xiaodou (ByteDance)**
- Billed as a **"proactive personal assistant app"** (beta) — [theagentlog](https://theagentlog.com/updates/2026-11-24-xiaodou-personal-assistant-beta/). What triggers its proactive behavior is not documented in my sources.

**Qwen app**
- P3: Taobao integration includes a **30-day price track**, virtual try-on and seller comparison (reported) — [The Next Web](https://thenextweb.com/news/alibaba-integrates-qwen-ai-with-taobao); [abit.ee](https://abit.ee/en/artificial-intelligence/alibaba-qwen-ai-taobao-tmall-alipay-agentic-shopping-ai-commerce-e-commerce-china-ai-agent-2026-en)
- P4: the Personal Agent (Oct 2026) is positioned to pursue refunds, file flight-delay compensation claims and book services, i.e., multi-step after-sales tasks — [RuntimeWire](https://runtimewire.com/article/alibaba-qwen-personal-agent-china)
- 任务助理 has "multi-step planning" — [腾讯新闻](https://news.qq.com/rain/a/20260115A03PEL00?media_id=&suid=)

**Tencent Yuanbao**
- P2: "任务" (since 2025-12-29) lets users set **daily/weekly/monthly recurring tasks in one sentence**, with task preview/test runs, manual editing and personalized reminder settings, on app and PC — [品玩](https://www.pingwest.com/w/310231); [中关村在线](https://ai.zol.com.cn/1108/11086354.html)
- P2/P4 examples: "every Friday 16:00 remind me to write the weekly report"; "every day 09:00 **push** the previous day's AI-industry news" — [搜狐](https://m.sohu.com/a/970447602_362225?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334)
- P5: sending Yuanbao a message with an item and time inside WeChat sets a reminder delivered via **WeChat 服务通知**, with no extra app or mini program needed (announced 2025-12-19) — [新浪](https://k.sina.com.cn/article_7880068201_1d5b04c6901901w5jy.html?from=tech)

**WeChat 小微**
- P5: includes **reminder setting**, file summarization and music recommendation — [IT之家](https://www.ithome.com/0/966/534.htm); [ITBear](https://www.itbear.com.cn/html/2026-06/1404311.html)
- "聊天总结提醒" (chat summaries and reminders) in headline coverage — [ITBear](https://www.itbear.com.cn/html/2026-06/1404311.html)

**Zhipu AutoGLM**
- P4: the AutoGLM 2.0 cloud virtual phone runs 7x24 and keeps working while the user uses other apps on their real phone — [开源中国](https://www.oschina.net/news/367374); [品玩](https://www.pingwest.com/w/306999)
- P2: Zhipu said (2025-08-20) that "定时任务" (scheduled tasks) would launch "soon" ("AI 每天主动替你干活") — **announced; shipping not confirmed in my sources** — [同花顺](https://m.10jqka.com.cn/20250820/c670504346.shtml)

**Kimi Claw**
- P2: users define recurring tasks (time + instruction), e.g., a weekly report every Friday 5 PM. The agent can turn an instruction into a cron-style daily task — [Toolworthy](https://www.toolworthy.ai/tool/kimi-claw); [DataCamp](https://www.datacamp.com/tutorial/kimi-claw-tutorial)
- P4: runs continuously in Kimi's cloud even when the user's laptop is closed — [aitrendytools](https://aitrendytools.com/blog/kimi-claw-review); [DataCamp](https://www.datacamp.com/tutorial/kimi-claw-tutorial)
- P5: outputs are delivered via configured channels such as **Telegram** — [Toolworthy](https://www.toolworthy.ai/tool/kimi-claw)

**MiniMax Agent / MiniMax Code / MaxClaw**
- P2: changelog lists flexible scheduling (a task can continue in an existing conversation), an **hourly** frequency option and a **/watch** shortcut. Recurring tasks are created from the desktop query bar or a Schedules page. MaxClaw has a "Does not repeat" one-time option — [MiniMax changelog](https://agent.minimax.io/docs/changelog); [MaxClaw page](https://agent.minimax.io/max-claw?amp=&amp=)
- P4: a scheduled task can be handed off from local to cloud and finish there (dated Sep 2026 by a third party) — [dsebastien.net](https://www.dsebastien.net/minimax-agent/)

**Xiaomi 超级小爱 2.0 (HyperOS 4)**
- P2: expert mode can "按周期执行重复任务" (run repeated tasks on a cycle) — [新浪科技](https://finance.sina.com.cn/tech/mobile/n/n/2026-08-19/doc-ininuvaw8423761.shtml); [AI中文社区](https://aizws.net/news/detail/12149)

**Honor YOYO**
- "Proactively break down tasks" and coordinate across devices (Agentic OS description, encyclopedia-style) — [Baidu Baike: YOYO Agent](https://baike.baidu.com/en/item/YOYO%20Agent/4715763)

**DeepSeek**
- P1: Bloomberg reported a **prototype** open-source coding agent ("Super-Agent") that can proactively monitor developer group chats for coding-issue feedback and suggest fixes "without being summoned" — prototype, developer-facing — [Bloomberg](https://www.bloomberg.com/news/articles/2026-11-01/deepseek-drops-enhanced-coding-agent-with-aim-to-rival-anthropic)

### Inferences
- Among mass-market chat apps, Tencent Yuanbao has the most concrete consumer P2+P5 combination (recurring tasks + WeChat service-notification push). It is likely the best Chinese analogue to "scheduled actions" in Western assistants.
- OpenClaw-derived products (QClaw, ArkClaw, AutoClaw, DuClaw, MaxClaw, Kimi Claw) inherit OpenClaw's always-on and scheduling model. Only Kimi Claw and MaxClaw/MiniMax have sourced scheduling details here; for the others it is likely but unverified.

### Gaps
- No sourced evidence for P1 (unprompted briefings) in Doubao Phone, Qwen, Yuanbao, Huawei Xiaoyi or Baidu.
- Whether Xiaodou's "proactive" mode means notifications, schedules or event triggers is undocumented.
- AutoGLM scheduled-task shipping status in 2026 is unknown.

## Q2. Autonomous actions (A1 web, A2 cross-app GUI control, A3 messaging, A4 calendar, A5 purchases/payments/reservations, A6 files/slides/code)

### Takeaway
Cross-third-party-app GUI control (A2) is technically shipped by Doubao Phone Assistant (Beta), Zhipu AutoGLM (cloud phone / open-source) and Honor YOYO (GUI mode). In practice, though, Doubao is barred from WeChat, Taobao, Alipay, Meituan and other Tencent/Alibaba/Kuaishou/Meituan apps (155 refusals as of Oct 2026). Purchases (A5) are most complete in Qwen (Taobao/Tmall/淘宝闪购/Fliggy, Alipay checkout with final user confirmation). WeChat messaging on the user's behalf (A3) is offered natively only by WeChat's own 小微 (gray test); Honor YOYO has an A2A tie-up with WeChat. Slides/files/code (A6) are strong in Kimi (OK Computer), Baidu GenFlow 4.0, Qwen 任务助理, MiniMax and DeepSeek Harness.

### Cited Findings
**Doubao Phone Assistant (ByteDance / nubia)**
- A2: with authorization it simulates taps, swipes and typing even when apps expose no API — [腾讯新闻 2026-09-15](https://news.qq.com/rain/a/20260915A0D6E600?id=20260915A0D6E600&path=a&app=news&suid=&redirect_pc=1)
- A2: the agent is "MCP/A2A-first", falling back to GUI screen control — [Pandaily](https://pandaily.com/bytedance-doubao-phone-agent-mcp-a2a-gui-fallback)
- A2 scope at consumer launch: "操作手机" (phone operation) is **Beta** and supports system & ZTE apps, ByteDance apps, and some opted-in third-party apps — [腾讯新闻 2026-09-17](https://news.qq.com/rain/a/20260917A0B96C00?id=20260917A0B96C00&path=a&app=news&suid=&redirect_pc=1); [什么值得买](https://post.smzdm.com/p/a950x5g0/)
- A2/A3/A5: after 2026-10-14, Taobao, Alipay (Alibaba) and WeChat, Honor of Kings (Tencent) are on the **refusal list** — [新浪科技](https://finance.sina.com.cn/tech/discovery/2026-10-14/doc-iniveefr8526990.shtml). Refusals cover Tencent, Alibaba, Kuaishou and Meituan ecosystems — [澎湃新闻](https://www.thepaper.cn/newsDetail_forward_34250739)
- A3 (historical, Dec 2025 preview): reviewers had it "自动回微信" (auto-reply on WeChat) — [腾讯新闻 实测](https://news.qq.com/rain/a/20251201A04MQI00). This is no longer possible under SAEP since WeChat refused — [新浪科技](https://finance.sina.com.cn/tech/discovery/2026-10-14/doc-iniveefr8526990.shtml)
- A5: the Dec-2025 test did price comparison + takeout ordering, with only the payment step manual — [腾讯新闻 实测](https://news.qq.com/rain/a/20251201A04MQI00)
- Related: a 2026 how-to says the Doubao Agent can remote-control a PC from the phone to make spreadsheets and edit videos (single blog; unverified) — [tanqingbo.cn](https://tanqingbo.cn/doubao-agent-guide/)

**Xiaodou**
- A3/A5 (voice): can **phone businesses** (restaurants, hotels, shops) for tables/prices; overseas and private numbers not supported — [agentplaybox](https://agentplaybox.com/news/xiaodou-doubao-personal-ai-agent-beta/); [AGI Hunt](https://agihunt.info/en/p/1a22aa5b96941559b8220939469)
- A5: Xinhua Finance demos showed restaurant enquiries and **ordering cat food after user confirmation** — [sandbase blog](https://blog.sandbase.ai/what-is-doubao-xiaodou-2026/); [agentplaybox](https://agentplaybox.com/agents/xiaodou/)

**Qwen app (Alibaba)**
- A5: one-sentence bubble-tea order via 淘宝闪购 with **in-app AI payment, no app jump** (Jan 2026 demo) — [腾讯新闻](https://news.qq.com/rain/a/20260115A03PEL00?media_id=&suid=); hands-on takeout order succeeded — [知乎](https://zhuanlan.zhihu.com/p/1995500689468715745)
- A5: since May 2026 it can buy across Taobao/Tmall's 4B+ products; the transaction completes via Alipay with the agent "stepping back only for the final user confirmation". In one live demo it ordered **40 cups of bubble tea**, applying loyalty discounts — [The Next Web](https://thenextweb.com/news/alibaba-integrates-qwen-ai-with-taobao); [Crypto Briefing](https://cryptobriefing.com/alibaba-qwen-ai-taobao-agentic-shopping/)
- A5: can order food, pay in-chat, book travel (Fliggy) and **call restaurants** — [Investing.com](https://m.investing.com/news/stock-market-news/alibaba-upgrades-qwen-ai-app-with-inchat-shopping-payments-4448568?ampMode=1); [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2026/alibaba-adds-agentic-and-payments-capabilities-to-consumer-ai-app/)
- A5 (after-sales): the Personal Agent handles refunds, flight-delay compensation claims and service bookings — [RuntimeWire](https://runtimewire.com/article/alibaba-qwen-personal-agent-china)
- A6/A1: 任务助理 handles spreadsheets, charts, consulting/research (咨询调研) and travel plans, covering app development, Office work and life errands — [腾讯新闻](https://news.qq.com/rain/a/20260115A03PEL00?media_id=&suid=); [bianews](https://www.bianews.com/news/details?id=229939)
- A2: I found no report of Qwen controlling third-party app GUIs. Actions run through Alibaba-ecosystem services and third-party Agents/Skills — [The Planet Tools](https://theplanettools.ai/blog/alibaba-qwen-app-store-for-agents-third-party-skills-june-2026)

**WeChat 小微 (Tencent)**
- A3: operates WeChat native functions by text/voice: adjust settings, **send messages, make calls**; invokes mini programs — [IT之家](https://www.ithome.com/0/966/534.htm); [新浪科技](https://finance.sina.com.cn/tech/digi/2026-06-20/doc-iniczxrr3855976.shtml)
- A6: "一句话生成小程序" (generate a mini program in one sentence); generated mini programs are for self-use only and cannot be shared yet — [凤凰网](https://tech.ifeng.com/c/8u77KiIOoS6); [IT之家](https://www.ithome.com/0/966/534.htm)
- A5 direction: Huxiu frames 小微 as shifting "from chat Q&A to **service and transaction execution**" — [虎嗅](https://www.huxiu.com/article/4898417.html)

**Tencent Yuanbao**
- A3-adjacent: since May 2026 Yuanbao can **summarize WeChat chat records**. Sending messages is not documented — [HTX news (secondary)](https://www.htx.com/news/Industry%20News-vHemFiAW/); [36Kr EU](https://eu.36kr.com/en/p/3837015831591817)

**Zhipu AutoGLM**
- A2: AutoGLM 2.0 autonomously operates dozens of high-frequency apps such as **Meituan and JD** on a cloud phone, plus a cloud computer — [IT之家](https://www.ithome.com/0/876/731.htm); [证券时报](https://www.stcn.com/article/detail/3202109.html)
- A2 (open source): Open-AutoGLM reads the screen with a VLM and acts via **ADB, HDC (HarmonyOS) or WebDriverAgent (iOS)** — [EveryDev](https://www.everydev.ai/tools/open-autoglm)
- A1/A6: a toolkit with browser automation, deep research and web search (third-party listing, May 2026); "AutoGLM Rumination" is a research/report agent — [Termo](https://termo.ai/skills/autoglm-toolkit); [AI Agent Store](https://aiagentstore.ai/ai-agent/autoglm-rumination)

**Kimi (Moonshot)**
- A6: OK Computer builds multi-page websites and slide decks from one prompt — [KDnuggets](https://www.kdnuggets.com/i-tried-kimi-agent-and-heres-what-i-found)
- A1: Agent Swarm (now on K3) does large-scale parallel search — [aiforeverytask (secondary)](https://aiforeverytask.com/kimi-k3-benchmarks-how-to-use/); feature entry points — [Kimi Help Center](https://www.kimi.com/en/help/agent/agent-overview)

**Baidu**
- A6: GenFlow 4.0 Office Agent runs PPT, Excel and Word agents **in parallel from one instruction**, inside a personal cloud workspace/team space; claimed 100M MAU and 200M task deliveries/month — [科学网](https://news.sciencenet.cn/htmlnews/2026/4/563901.shtm); [新浪科技](https://finance.sina.com.cn/tech/roll/2026-04-28/doc-inhvzwqh7317538.shtml)
- A6/P4: "文心 Tasks" (2026-06-01) offers one-click hosting ("托管") and automatically produces professional deliverables; Task Engine 2.0 became free on 2026-08-20 — [Baidu Baike: WenXin](https://baike.baidu.com/en/item/WenXin/17679)

**Honor YOYO**
- A2: at WAIC 2026, a reporter's command "buy a sun umbrella on Xiaohongshu" ran visibly in **GUI mode**. An Honor-side caveat says app coverage depends on cooperation agreements with app developers — [moomoo / Wall Street CN](https://www.moomoo.com/news/post/73172697/waic-agent-smartphone-surge-survey-what-are-honor-stepfun-and)
- A2/A5: cross-app tasks like ordering coffee or hailing a ride — [Baidu Baike: YOYO Agent](https://baike.baidu.com/en/item/YOYO%20Agent/4715763)
- A3: June 2026, **first A2A collaboration with WeChat**, letting users control some WeChat functions without opening WeChat — [Huawei Central](https://www.huaweicentral.com/honor-improves-messaging-experience-with-new-yoyo-features/)

**Xiaomi 超级小爱 2.0**
- A2/A4: expert mode acts across Xiaomi's own apps (gallery, notes, recorder, **calendar**) — self-plans, self-invokes, self-executes — [新浪科技](https://finance.sina.com.cn/tech/mobile/n/n/2026-08-19/doc-ininuvaw8423761.shtml)
- I1/A5: system apps fully connected, plus 10+ third-party developer services including **Alipay and Amap** — [快科技](https://news.mydrivers.com/1/1143/1143380.htm)

**OPPO 小布 / vivo 蓝心小V** (low reliability: marketing-style Weibo "横评" posts)
- vivo 蓝心小V reportedly chains three apps in one sentence: extract meeting info from WeChat → create a calendar event → generate minutes; another post says 小布 handled multi-step tasks — [Weibo post](https://weibo.com/2/detail/comos:nkcuspa5876890); [Weibo post](https://weibo.com/2/detail/comos:nixiiqx2336409)

**DeepSeek**
- A6: Harness Standard mode is a full coding agent with file editing, shell access, search, planning, subagents and workflows; v0.2 added macOS/Windows desktop installers (2026-10-03, secondary) — [VentureBeat](https://venturebeat.com/technology/deepseek-harness-launches-as-open-source-rival-to-claude-code-alongside-v4-pro-on-api-with-higher-prices); [encorp.ai](https://encorp.ai/en/blog/ai-automation-agents-deepseek-harness-v0-2-desktop-apps-2026-10-04)
- A6: "Creator mode" builds custom plugins (e.g., 3D rendering, video-editing workbench) from plain-English descriptions — [Yahoo Finance/Bloomberg](https://finance.yahoo.com/technology/ai/articles/deepseek-boosts-ai-agent-offering-171629585.html)
- No consumer-app agent (A2–A5) found — [Releasebot DeepSeek notes](https://releasebot.io/updates/deepseek)

**MiniMax**
- A6: MiniMax Code / MaxClaw build agents with skills and subagents — [MaxClaw page](https://agent.minimax.io/max-claw?amp=&amp=); [MiniMax changelog](https://agent.minimax.io/docs/changelog)

### Inferences
- For a "can order Meituan food / hail Didi" row: Doubao Phone (Meituan-family apps refused; Didi status not found) and Qwen (淘宝闪购 food, Amap ride-hailing through Alibaba's own stack) are the realistic candidates. Neither does it across rival ecosystems.
- Western-style "send a WeChat message for me" is effectively reserved to Tencent (小微) and partners Tencent chooses (Honor A2A).

### Gaps
- Didi/Meituan specific status for each agent; whether Amap ride-hailing via Qwen executes end-to-end.
- Huawei Xiaoyi GUI-control capability vs. Skill/Intent-only execution.
- Yuanbao's A1/A6 (deep research, file generation) features in 2026 were not captured.

## Q3. Integrations (I1) and memory/personalization (M1)

### Takeaway
Integration strategies mirror corporate ecosystems: Alibaba (Taobao/Tmall/Alipay/淘宝闪购/Fliggy/Amap + third-party Skills), Tencent (WeChat functions, mini programs, MCP/SKILL), Huawei (2,100 system functions, A2A, 500+ partner Skills), Xiaomi (person-car-home + Alipay/Amap), ByteDance (own apps + SAEP-opted apps + MCP/A2A). Memory/personalization details were scarcely documented in available sources.

### Cited Findings
- Qwen: Taobao, Alipay, 淘宝闪购, Fliggy, Amap integrated (Jan 2026) — [齐鲁网](https://news.iqilu.com/china/gedi/2026/0115/5884219.shtml). Alibaba-built skills handle logistics, customer service and after-sales — [Let's Data Science](https://letsdatascience.com/news/alibaba-integrates-qwen-ai-with-taobao-for-agentic-shopping-b403b3e6). Third-party Agent & Skill framework since Jun 2026 (KFC, Luckin) — [The Planet Tools](https://theplanettools.ai/blog/alibaba-qwen-app-store-for-agents-third-party-skills-june-2026)
- Qwen usage: about 300M MAU across Taobao, Tmall, Alipay and other surfaces; ~140M first-time AI shopping experiences in the CNY campaign; Alipay AI Pay reportedly passed **120M AI-agent transactions in one week (Feb 2026)** (secondary; figures unverified against Alibaba) — [The Next Web](https://thenextweb.com/news/chinas-tech-giants-are-replacing-the-search-bar-with-ai-agents-that-shop-for-you); [Let's Data Science](https://letsdatascience.com/news/chinas-e-commerce-giants-deploy-agentic-shopping-agents-b3f74d19)
- Qwen app MAU passed 100M by Jan 2026 — [新浪财经](https://finance.sina.com.cn/stock/t/2026-01-15/doc-inhhkmpr7617065.shtml?froms=ggmp)
- WeChat 小微: developers can connect to the WeChat AI ecosystem; SF Express and 丰巢 have connected — [凤凰网](https://tech.ifeng.com/c/8u77KiIOoS6). Capabilities are exposed through the "小程序AI开发模式" via SKILL and mini-program MCP (personal blog, limited reliability) — [CSDN](https://blog.csdn.net/chunmiao3032/article/details/167492014). Reportedly built on WeChat's in-house WeLM model — [企数智](https://www.qishuzhi.com/article/4ldqpz5)
- WeChat 小微 memory: Sina coverage tags "记忆" (memory) among new features; details not captured — [新浪](https://k.sina.com.cn/article_7879848900_1d5acf3c406802zlfo.html?from=tech)
- Yuanbao: entered WeChat chats via the "元宝红包封面助手" carrier; summarizes WeChat chats (May 2026); runs on Hunyuan and can switch to DeepSeek models — [HTX (secondary)](https://www.htx.com/news/Industry%20News-vHemFiAW/); [品玩](https://www.pingwest.com/w/310231)
- Huawei Xiaoyi: access to **2,100+ system-level functions and 200 data sources**; supports **A2A** handoff to third-party agents; developer access via Agent, Skill, MCP and Intent Framework; 500+ curated partner Skills, 2,000+ HarmonyOS Agents — [Pandaily](https://pandaily.com/harmonyos-agent-os-hdc-2026-xiaoyi-celina-jun2026). Xiaoyi Open Platform added VibeCoding and a "Generative A2UI" protocol at HDC 2026 — [Baidu Baike](https://baike.baidu.com/en/item/Xiaoyi%20Agent%20Open%20Platform/3056065)
- Xiaomi: system apps fully connected + 10+ third-party services (Alipay, Amap); "人车家" ecosystem linkage; conversations sync across phone and PC — [快科技](https://news.mydrivers.com/1/1143/1143380.htm); [IT之家](https://www.ithome.com/0/997/970.htm); [AI中文社区](https://aizws.net/news/detail/12149)
- Honor: A2A with WeChat (Jun 2026) — [Huawei Central](https://www.huaweicentral.com/honor-improves-messaging-experience-with-new-yoyo-features/)
- Doubao Phone: MCP/A2A-first, GUI fallback — [Pandaily](https://pandaily.com/bytedance-doubao-phone-agent-mcp-a2a-gui-fallback)
- Baidu GenFlow 4.0: connects to personal cloud workspace (Netdisk/Wenku) and team space — [科学网](https://news.sciencenet.cn/htmlnews/2026/4/563901.shtm)
- Kimi: "Plugins" section in relaunched kimi.com (single source) — [El Solitario](https://elsolitario.org/en/2026/07/16/kimi-k3-moonshot-ai-agentic-coding-en/)

### Inferences
- Agents with the deepest integrations (Qwen, 小微, Xiaoyi) achieve them by owning the platform; independent agents (Kimi, MiniMax, Zhipu) compensate with general web/computer use and developer channels (Telegram, MCP).

### Gaps
- M1 (long-term memory/personalization) for nearly all products: no sourced detail captured on memory controls, deletion or opt-outs.
- Quark (Alibaba) and Alipay's standalone agents were not searched successfully.

## Q4. Human-in-the-loop, hard limits, regulation and platform conflicts (S1)

### Takeaway
Payment is the universal human checkpoint. Doubao hands back on password/face-ID/payment, Qwen/Alipay requires final user confirmation, Honor YOYO stops before payment, and Xiaodou orders "after confirmation". The defining 2026 platform conflict is SAEP: about 151–155 apps (Tencent 66 entries, Alibaba 23) refused Doubao's GUI agent. Regulation: CAC/NDRC/MIIT issued dedicated **AI-agent Implementation Opinions** (2026-05-08, effective 2026-07-15), and MIIT's NVDB issued OpenClaw security warnings (Feb–Mar 2026). The warnings advised safe use; none of my sources describes a ban.

### Cited Findings
**Platform conflicts (Doubao Phone Assistant)**
- SAEP lets third-party apps declare whether to allow the GUI agent and which operations are forbidden, before it acts; apps can further restrict scope or revoke authorization — [21财经](https://m.21jingji.com/article/20260915/herald/b777fd804dd1d9d19f4aac8c0b58a61e.html); [凤凰网](https://i.ifeng.com/c/8wPTVHrHGD0)
- During the 30-day notice period, only opted-in apps were operated; for the first 30 days after sale it would not touch WeChat ("开卖后头30天微信它都不碰") — [什么值得买](https://post.smzdm.com/p/a950x5g0/)
- Refusal counts differ: **155 entries (Tencent ecosystem 66, Alibaba 23)** — [投资界](https://news.pedaily.cn/202610/571122.shtml); "first batch 151, updated to 155" — [钛媒体](https://www.tmtpost.com/8169599.html); "153" — [21财经](https://m.21jingji.com/article/20261014/herald/162823a6eea67a23a8fbd90be5ecf8be.html); covers Tencent, Alibaba, Kuaishou, Meituan — [澎湃新闻](https://www.thepaper.cn/newsDetail_forward_34250739)
- The refusal list updates **every Wednesday**; developers can refuse at any time and ByteDance responds within 3 working days — [21财经](https://m.21jingji.com/article/20261014/herald/162823a6eea67a23a8fbd90be5ecf8be.html). Non-refusing apps are opened gradually by risk tier — [澎湃新闻](https://www.thepaper.cn/newsDetail_forward_34250739)
- Earlier (late 2025): users reported abnormal exits or inability to log in when the assistant operated WeChat/Taobao; the vendor said this may have triggered security risk control and took some app operation capabilities offline — [Xinstall summary](https://www.xinstall.com/article/11958); [什么值得买](https://post.smzdm.com/p/a950x5g0/)
- Secondary coverage: banks objected that they cannot distinguish an agent's actions from the user's (fraud exposure); WeChat said the phone triggered its high-risk security controls; as of 2026-03-06 regulators had taken no formal action against the Doubao phone (unofficial explainer; treat cautiously) — [doubao-english.com](https://doubao-english.com/doubao-phone/); [siliconnoon](https://siliconnoon.com/bytedances-agent-phone-goes-on-sale-sep-16-and-apps-get-a-veto/)
- Tencent vs. its own Yuanbao: **WeChat blocked Yuanbao's promotional links in Feb 2026** for violating inducement-sharing rules — [HTX (secondary)](https://www.htx.com/news/Industry%20News-vHemFiAW/); [36Kr EU](https://eu.36kr.com/en/p/3837015831591817)

**Human-in-the-loop by product**
- Doubao Phone: at sensitive steps such as passwords and face recognition it hands the phone back to the user — [腾讯新闻](https://news.qq.com/rain/a/20260915A0D6E600?id=20260915A0D6E600&path=a&app=news&suid=&redirect_pc=1). Payment was the only manual step in the Dec-2025 test — [腾讯新闻](https://news.qq.com/rain/a/20251201A04MQI00)
- Qwen/Taobao: the agent steps back for the **final user confirmation** at Alipay checkout — [The Next Web](https://thenextweb.com/news/alibaba-integrates-qwen-ai-with-taobao)
- Honor YOYO: stops before payment and hands control back — [TechBullion](https://techbullion.com/the-best-ai-agents-for-android-in-2026/)
- Xiaodou: orders after user confirms; calls limited to businesses (no private/overseas numbers) — [agentplaybox](https://agentplaybox.com/news/xiaodou-doubao-personal-ai-agent-beta/)
- WeChat 小微: generated mini programs are self-use only — [IT之家](https://www.ithome.com/0/966/534.htm). The public launch was subject to a compliance process — [Bloomberg](https://www.bloomberg.com/news/articles/2026-06-02/tencent-gains-after-report-it-s-set-to-launch-wechat-ai-agent)

**Regulation**
- CAC, NDRC and MIIT jointly issued **Implementation Opinions on AI agents (智能体)** on **2026-05-08, effective 2026-07-15**. They define agents as systems with autonomous perception, memory, decision-making, interaction and execution — [China Briefing](https://www.china-briefing.com/news/china-ai-regulation-2026-new-laws-rules/); [MMLC](https://mmlcgroup.com/china-ai-news-1105/); [nhimg guide](https://nhimg.org/china-intelligent-agents-implementation-opinions-guide)
- One source describes a 3-tier risk scheme: routine tasks run autonomously; significant reversible decisions need human approval; high-stakes, hard-to-reverse actions such as financial trading get the strictest handling (**not confirmed against the primary text**) — [nerdleveltech](https://nerdleveltech.com/china-ai-agent-regulations); [CSA research note, 2026-08-26](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/08/CSA_research_note_china-ai-agent-regulation-enforcement_20260826-csa-styled.pdf)
- Agents in sensitive sectors (healthcare, transportation, media, public safety) face mandatory filing, compliance testing and recall provisions — [China Briefing](https://www.china-briefing.com/news/china-ai-regulation-2026-new-laws-rules/)
- Related: AI Safety Governance Framework 3.0 (2026-09-14) adds an agent-risk annex; the amended Cybersecurity Law (effective 2026-01-01) references AI; Interim Measures on anthropomorphic AI interaction services took effect 2026-07-15; guiding standards GB/Z 185.1—2026 (agent interconnection) and GB/Z 242—2026 (agent technical requirements); a MIIT notice on agent-enabled terminal network access was mentioned but not verified — [China Briefing](https://www.china-briefing.com/news/china-ai-regulation-2026-new-laws-rules/); [Rimon Law](https://www.rimonlaw.com/china-ai-law-brief/); [gaeedu](https://gaeedu.org/ai-governance-profiles/china)
- MIIT NVDB OpenClaw warnings: **2026-02-05** (instances with default/improper configs at high risk of attack and data leakage); re-issued around 2026-03-08; **2026-03-11 "六要六不要"** guidance (official builds, limit internet exposure, least privilege). Four core risks were confirmed, including prompt injection, mis-operation and plugin poisoning. CNCERT issued a parallel alert. These are risk alerts, not bans — [安全内参](https://www.secrss.com/articles/87654); [科技日报](https://www.stdaily.com/web/gdxw/2026-03/08/content_482508.html); [央视网](https://news.cctv.com/2026/03/11/ARTIU9NPnXcPCDiU9cOfqTlD260311.shtml); [IT之家](https://www.ithome.com/0/928/137.htm)
- Meanwhile, several local governments drafted supportive OpenClaw policies (subsidies/resources) — [SCMP](https://www.scmp.com/tech/article/3346090/chinese-tech-giants-offer-cheap-easy-access-openclaw-amid-lobster-fever)
- The NaviX Ultra cleared network-access (入网) approval before launch — [insideai.news](https://insideai.news/news/agentic-ai/nubia-navix-ultra-doubao-ai-agent-phone/9578/)

### Inferences
- SAEP effectively turns the GUI agent into an opt-out system that big platforms have opted out of. The practical whitelist is ByteDance's own apps, system apps and long-tail apps.
- The July-2026 agent Opinions plus the risk-tier framing (if accurate) give legal backing to "confirm before pay" designs. Expect every consumer agent to keep payments and identity verification as hard human checkpoints.

### Gaps
- Primary text of the Implementation Opinions (article-level HITL requirements) not read.
- No sourced CAC enforcement action against any specific consumer agent product in 2026.
- Didi, Meituan (individual), JD and bank-app positions on SAEP not individually confirmed (Meituan "系" is covered collectively per 澎湃).

## Q5. Availability: price, platforms, GA vs beta, launch/latest update, Japan availability & Japanese support

### Takeaway
Almost all consumer agent features are **free and China-only** (Chinese UI, Chinese accounts/payments). Exceptions with some Japan relevance: Kimi (globally accessible web app, Japanese X account since 2026-08-21, Japanese "partially" supported, no Japan entity), MiniMax Agent (international site agent.minimax.io; Japanese support unverified), Zhipu open-source Open-AutoGLM (usable anywhere technically), and Alibaba **QwenWork International** (global beta; Japanese listed as "to follow"). The consumer Qwen app's promised international version has not been confirmed for Japan. Doubao Phone/NaviX Ultra: availability outside China not announced.

### Cited Findings
- **Doubao Phone / NaviX Ultra**: 12GB+512GB at RMB 5,999 (subsidized from RMB 5,499); higher tiers RMB 6,499 / 7,499; Snapdragon 8 Elite Gen 5; dedicated AI key. Nubia claims core AI processing on-device — [TechNode 2026-09-17](https://technode.com/2026/09/17/nubia-navix-ultra-second-generation-doubao-phone-launches/); [Gizmochina](https://www.gizmochina.com/2026/09/07/nubia-navix-ultra-launch-date-confirmed/). Battery figures conflict (7,100mAh vs unconfirmed) — [ZoomBangla](https://inews.zoombangla.com/nubia-navix-ultra-launches-with-doubao-assistant-and-a-7100mah-battery/). **Availability outside China not announced** — [bulletnews](https://bulletnews.org/article/nubia-builds-doubao-into-the-navix-ultra-but-reliability-remains-unproven-mu43jb4x)
- **Xiaodou**: invite code required; limited free credits. One source lists 68/200/500 RMB/month tiers; others mention only a free quota. Sources conflict on platforms (iOS-only separate app vs iOS+Android); Chinese-language — [agentplaybox](https://agentplaybox.com/agents/xiaodou/); [AGI Hunt](https://agihunt.info/e/1a20be0c4e4dcbe28c8223ef775); [sandbase](https://blog.sandbase.ai/what-is-doubao-xiaodou-2026/)
- **Qwen**: Task Assistant to be free after testing; available on mobile and web — [腾讯新闻](https://news.qq.com/rain/a/20260115A03PEL00?media_id=&suid=); [bianews](https://www.bianews.com/news/details?id=229939). The Personal Agent is China-only, batch access — [RuntimeWire](https://runtimewire.com/article/alibaba-qwen-personal-agent-china). The international consumer version was promised "soon" (Nov 2025) with no follow-up found — [Global Times](https://www.globaltimes.cn/page/202511/1348381.shtml)
- **QwenWork International**: public beta, web + desktop, targeting Asia, Middle East and Latin America; English & Simplified Chinese first; **Traditional Chinese, Spanish, Portuguese, Japanese and Korean expected to follow** — [Tech Critter](https://www.tech-critter.com/alibaba-qwenwork-international-launch/); [BigGo Finance](https://finance.biggo.com/news/b663ca1e-d77a-4f3b-a598-d727059a115c). Alibaba Cloud Model Studio has a **Japan (Tokyo)** region for selected services (API, not consumer) — [aiscopehub (secondary)](http://aiscopehub.com/insights/qwen-not-available-in-your-region-official-access-guide-2026)
- **Yuanbao**: free; one low-authority blog says Agent capabilities have been free to every user since July 2026 (Hy3 model) — [NeurAITool](https://www.neuraitool.com/2026/11/tencent-yuanbao-explained-free-ai.html). MAU was 114M in Feb 2026 and fell to just over 40M after the CNY red-envelope campaign — [36Kr EU](https://eu.36kr.com/en/p/3837015831591817)
- **WeChat 小微**: gray test only, no timetable (Aug 2026). One site claiming full rollout from Jul 4 contradicts Tencent and is not credible. Some analysts expected Q4 2026 at the earliest — [新浪 Q&A](https://cj.sina.com.cn/articles/view/7879848900/1d5acf3c406802z7ag?froms=ggmp); [aiproducthub (not credible)](https://aiproducthub.cn/sites/wechat-xiaowei.html); [新浪 2026-10-19](https://finance.sina.com.cn/jjxw/2026-10-19/doc-inivtpwr7603734.shtml)
- **AutoGLM**: first iOS support with AutoGLM 2.0 (Aug 2025) — [开源中国](https://www.oschina.net/news/367374). The phone API is listed as free for a limited time as of Sep 2026, with post-promotion pricing undisclosed (aggregator) — [SinoAIHub](https://www.sinoaihub.com/agents/autoglm/)
- **Kimi Claw**: reviews cite about **$39/month**, with no confirmed permanent free tier as of early Mar 2026 — [LinkStartAI](https://www.linkstartai.com/en/agents/kimi-claw); [Toolworthy](https://www.toolworthy.ai/tool/kimi-claw)
- **Kimi Japan**: Moonshot launched a Japanese official X account (@KimiAI_Japan) on 2026-08-21 announcing a Japan push, but there is no Japan entity, domestic data storage, Japan pricing or local support — [Ledge.ai](https://ledge.ai/articles/moonshot_ai_kimi_japan_expansion); [AI Revolution (2026-11)](https://ai-revolution.co.jp/media/kimi-japan-launch/). Japanese support is contested: Japanese input/output works and summaries/translation are practical — [data-engineering.jp](https://data-engineering.jp/kimi/); vs "K3 only partly usable for Japanese work; UI and support English-only" — [aipicks.jp](https://aipicks.jp/tool/kimi-moonshot-cn/japanese)
- **MaxClaw**: from about ¥39/month, 18-second deployment (review site) — [besttools.world](https://besttools.world/en/cs/openclaw-china-agents/)
- **Baidu**: Task Engine 2.0 free since 2026-08-20 — [Baidu Baike: WenXin](https://baike.baidu.com/en/item/WenXin/17679)
- **Honor YOYO**: Honor-devices only; app support outside China is narrower (review) — [TechBullion](https://techbullion.com/the-best-ai-agents-for-android-in-2026/)
- **Xiaomi**: no independent review; task completion rate unknown — [IT之家](https://www.ithome.com/0/997/970.htm)

### Inferences
- For a Japanese audience, the consumer agents in this set (Doubao Phone, Xiaodou, Qwen 办事, Yuanbao 任务, 小微, Xiaoyi, 超级小爱, YOYO GUI agent) should be treated as "日本未提供・日本語非対応" unless explicitly noted. Their actions depend on Chinese platforms (Taobao, Alipay, WeChat Pay, Meituan, Amap) that are unusable or meaningless from Japan.
- Kimi and MiniMax are the most realistic "usable from Japan" Chinese agents, but with English UI/support and data-residency concerns.

### Gaps
- Official Japan availability statements for Doubao/Cici, Qwen consumer, Yuanbao, Z.ai and MiniMax were not found.
- Exact pricing tiers for Kimi (Allegretto → "Pro" rename mentioned in one Japanese article headline — [AI Revolution](https://ai-revolution.co.jp/media/kimi-japan-launch/)) and MiniMax Agent credits not captured.
- No ITmedia or Nikkei coverage surfaced in results (Japanese-language searches returned Chinese sources).

## Q6. Known limitations, reliability, independent reviews, privacy/security

### Takeaway
Independent reliability data is scarce across the board. Doubao Phone's cross-app operation is still Beta, coverage is limited, and no independent completion-rate tests exist. AutoGLM/OpenClaw-style agents carry official security warnings (prompt injection, mis-operation, plugin poisoning). Banks and WeChat flagged GUI agents as fraud/risk vectors. Usage figures (Qwen, Yuanbao, Baidu) are self-reported or volatile.

### Cited Findings
- Doubao Phone "操作手机" is Beta; stability, coverage and third-party support still need work — [腾讯新闻 2026-09-17](https://news.qq.com/rain/a/20260917A0B96C00?id=20260917A0B96C00&path=a&app=news&suid=&redirect_pc=1). No independent test shows how often Doubao completes difficult cross-app tasks on NaviX Ultra — [bulletnews](https://bulletnews.org/article/nubia-builds-doubao-into-the-navix-ultra-but-reliability-remains-unproven-mu43jb4x)
- Doubao Phone privacy design: screenshots of a virtual screen are sent to a cloud GUI agent — [知乎](https://zhuanlan.zhihu.com/p/1990899214201418306). Nubia says core AI processing runs on-device to limit data upload — [TechNode 2026-09-17](https://technode.com/2026/09/17/nubia-navix-ultra-second-generation-doubao-phone-launches/). These two claims are in tension and may reflect different generations/modes.
- Earlier WeChat/Taobao login failures and risk control when the agent operated them — [Xinstall](https://www.xinstall.com/article/11958). Banks' fraud concerns — [doubao-english.com](https://doubao-english.com/doubao-phone/)
- Qwen-Taobao integration criticized as "shopping without tapping buttons — but with your data" (privacy framing) — [abit.ee](https://abit.ee/en/artificial-intelligence/alibaba-qwen-ai-taobao-tmall-alipay-agentic-shopping-ai-commerce-e-commerce-china-ai-agent-2026-en)
- OpenClaw-type agents: MIIT NVDB confirmed four core risks, including prompt injection, mis-operation and plugin poisoning; default/improper configs risk attack and data leakage — [新浪财经](https://finance.sina.com.cn/stock/t/2026-03-12/doc-inhqrvzi5361364.shtml); [安全内参](https://www.secrss.com/articles/87654)
- Kimi: Moonshot's own launch materials put K3 behind leading US frontier models on internal comparisons (per KDnuggets) — [KDnuggets](https://www.kdnuggets.com/i-tried-kimi-agent-and-heres-what-i-found). Japanese reviewers raise safety/data concerns and say Japanese is weaker than Chinese/English — [data-engineering.jp](https://data-engineering.jp/kimi/); [aipicks.jp](https://aipicks.jp/tool/kimi/japanese)
- Yuanbao: engagement volatile (114M → ~40M MAU after a red-envelope campaign) — [36Kr EU](https://eu.36kr.com/en/p/3837015831591817)
- WeChat 小微 Moments "AI帮写/AI点评": Tencent customer service said these are still in small internal tests — [新浪](https://k.sina.com.cn/article_7879996098_1d5af32c206801lmo8.html?from=tech)
- OPPO/vivo comparisons online are marketing-style, with contradictory metrics (e.g., 小布 1.7 s vs 蓝心小V 2.2 s response) — [Weibo](https://weibo.com/2/detail/comos:nkanwzh7969004)
- Huawei: HarmonyOS 7 timing conflicts across sources — [Pandaily](https://pandaily.com/huawei-harmonyos-7-launch-hdc-2026-ai-agent-jun2026); [Wikipedia](https://en.wikipedia.org/wiki/HarmonyOS)

### Inferences
- Without independent benchmarks, the table should mark GUI-agent capabilities as ⚠️ (beta/limited) rather than ✅, even where demos exist.

### Gaps
- No independent task-success benchmarks (e.g., AndroidWorld-style) for consumer builds of Doubao Phone, YOYO, 超级小爱 or Xiaoyi were found.
- No Rest of World / Caixin / Reuters investigative pieces captured (search budget exhausted).

## Q7. Summary comparison table (as of 2026-12-12)

### Takeaway
Legend: ✅ available | ⚠️ limited / beta / plan- or region-restricted (reason in cell) | ❌ not possible | ? unknown (not found in sources). All entries are China-market unless noted. Sources are in Q0–Q6.

### Cited Findings

| Product (company) | P1 | P2 | P3 | P4 | P5 | A1 | A2 | A3 | A4 | A5 | A6 | I1 | M1 | 要確認操作・禁止事項 (S1) | 対象プラン/価格 | 日本提供・日本語 | ステータス/開始日 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 豆包手机助手 Doubao Phone Assistant (ByteDance × ZTE nubia) | ? | ? | ? | ✅ 仮想画面でバックグラウンド実行 | ? | ? | ⚠️ Beta。システム/ZTE/ByteDance系+SAEPで拒否していない第三者アプリのみ | ❌ WeChatはSAEP拒否リスト入り（2025/12プレビューでは自動返信可） | ? | ⚠️ 支払い直前まで。淘宝/支付宝/美团系は拒否 | ? | ⚠️ MCP/A2A優先、GUIはフォールバック | ? | パスワード・顔認証・支払いはユーザーに返却。アプリはSAEPで許可/禁止操作を宣言・撤回可。拒否155件（腾讯66/阿里23）、毎週水曜更新。過去にWeChat/淘宝で風控・ログイン異常 | 端末同梱（NaviX Ultra 5,999元〜、補助金後5,499元） | 中国国外の提供発表なし／中国語 | M153技術プレビュー2025-12-01 → 消費者版2026-09-14（操作機能はBeta）→ 発売09-16 → 第三者アプリ順次開放10-14 |
| 小豆 Xiaodou（ByteDance豆包チーム、コードネームSpell報道） | ⚠️ 「proactive」を標榜（詳細不明、Beta） | ? | ? | ? | ? | ? | ? | ⚠️ 店舗（飲食店・ホテル・小売）へ代理電話。私人・海外番号は不可 | ? | ⚠️ ユーザー確認後に注文 | ? | ? | ? | 注文前にユーザー確認。電話は事業者のみ | 招待コード＋無料クレジット。月68/200/500元の3プランとする報道1件（未確認） | 中国語のみ、海外番号不可／日本提供なし | 2026-04〜テスト（報道）、2026-11-24 招待制公開Beta |
| 豆包 App / 扣子 Coze / ArkClaw (ByteDance) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | 未調査（ArkClawはOpenClawホスティング） | ? | ?（国際版Ciciは未調査） | 豆包App MAU 4.19億。詳細未確認 |
| 千问 Qwen App（任务助理/一句话办事/Personal Agent）(Alibaba) | ? | ? | ⚠️ 淘宝商品の30日価格追跡（報道） | ⚠️ Personal Agentが返金・遅延補償請求を代行（中国限定・順次招待） | ? | ✅ 調査・咨询调研 | ⚠️ 他社アプリGUI操作は確認できず。阿里系API＋第三者Agent/Skill | ? | ? | ✅ 淘宝/天猫購入、淘宝闪购の出前、飞猪予約、レストランへの電話。支付宝決済は最終確認あり | ✅ 表・グラフ・アプリ開発・Office | ✅ 淘宝/天猫/支付宝/淘宝闪购/飞猪/高德＋KFC・瑞幸など | ? | 支付宝の最終支払い確認はユーザー。WeChat等の腾讯系は対象外 | 無料（任务助理はテスト後無料開放と発表） | 国際版は2025-11に「近日」と発表、日本は未確認／中国語 | App公開Beta 2025-11 → 400+办事 2026-01-15（招待テスト）→ 淘宝全面統合 05-10/11 → 第三者開放 06-03 → Personal Agent 10-13 |
| QwenWork International (Alibaba) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️ 業務エージェント（詳細未確認） | ? | ? | ? | ? | ⚠️ 世界公開Beta（アジア向け）。英語/簡体字のみ、日本語は「今後対応予定」 | 公開Beta 2026-08-26 or 09（日付に齟齬） |
| 元宝 Yuanbao (Tencent) | ? | ✅ 「任务」で毎日/毎週/毎月の繰り返しタスク | ? | ⚠️ 定時実行（例: 毎朝9時にAIニュース配信） | ✅ アプリ通知＋WeChat「服务通知」でリマインド | ? | ? | ❌/? WeChatチャット要約は可（2026-05）、送信は未確認 | ⚠️ リマインダー/予定管理（カレンダー連携は未確認） | ? | ? | ⚠️ WeChat（リマインダー、紅包カバー助手、チャット要約）、混元＋DeepSeek | ? | WeChatが2026-02に元宝の誘導リンクを遮断 | 無料（2026-07から全員無料のAgent機能とする低信頼ソース1件） | ? | GA。任务 2025-12-29。MAU 1.14億（2026-02）→約4,000万 |
| 微信 小微 Xiaowei（WeChatネイティブAI, Tencent） | ? | ? | ? | ? | ⚠️ リマインダー設定 | ? | ⚠️ WeChat内機能・ミニプログラムの呼び出しのみ | ✅(グレー) 音声/テキストでメッセージ送信・通話 | ⚠️ リマインダー | ⚠️ ミニプログラム経由のサービス/取引（方向性） | ⚠️ 一言でミニプログラム生成（自分専用）、ファイル要約 | ✅ ミニプログラム、顺丰・丰巢、SKILL/MCP | ?（「记忆」に言及する報道あり） | 公開前にコンプライアンス手続き。生成ミニプログラムは共有不可 | ?（無料と推定） | ? | グレーテスト（2026-06-20拡大）。全面公開の時期は未定（08-12時点）、10月時点もグレー |
| QClaw / WorkBuddy (Tencent, OpenClaw系) | ? | ⚠️ OpenClaw系のため推定（未確認） | ? | ⚠️ 推定 | ? | ? | ⚠️ ローカルPCのリモート操作 | ⚠️ WeChatと接続 | ? | ? | ? | ⚠️ WeChat | ? | MIITのOpenClawリスク警告対象（設定・権限管理） | ? | ? | 2026-03ローンチ |
| AutoGLM / Open-AutoGLM / AutoClaw (Zhipu) | ? | ⚠️ 「定时任务」は2025-08に「近日」と発表、提供は未確認 | ? | ✅ クラウド仮想スマホ/PCで24時間実行 | ? | ✅ クラウドPC/ブラウザ自動化 | ✅/⚠️ クラウドスマホで美团・京东など数十アプリ。OSS版はADB/HDC/WDA経由 | ? | ? | ⚠️ 美团/京东で注文（支払いの人間介在は未確認） | ⚠️ 調査レポート（Rumination） | ⚠️ | ? | OpenClaw系（AutoClaw）はMIIT警告対象 | アプリ無料?、スマホAPIは期間限定無料（2026-09、集約サイト） | OSSは国外でも技術的に利用可。日本語は? | AutoGLM 2.0 2025-08-20、OSS 2025-12、AutoClaw 2026-03。2026年のAutoGLM新版は見つからず |
| Kimi Agent / OK Computer / Kimi Claw (Moonshot) | ? | ✅ Kimi Clawのスケジュールタスク（cron型） | ? | ✅ クラウドで24時間稼働 | ⚠️ Telegramなど設定チャネルへ配信 | ✅ Agent/Agent Swarmで並列検索 | ? | ⚠️ Claw経由のチャネル送信（推定） | ? | ? | ✅ Webサイト・スライド・コード | ⚠️ Plugins（ソース1件） | ? | ? | Kimi Claw 約$39/月（第三者情報）、恒久無料枠は未確認（2026-03） | ✅/⚠️ kimi.comはグローバル。日本語公式X 2026-08-21開設、日本法人なし、日本語は一部対応（UI英語との指摘あり） | OK Computer 2025-09、Kimi Claw 2026-02-15、K3 2026-07-16 |
| 文心 Assistant / GenFlow 4.0 / DuClaw (Baidu) | ? | ? | ? | ⚠️ 文心Tasksで一括「托管」 | ? | ✅ AI検索（旧「百度AI搜」） | ? | ? | ? | ? | ✅ PPT/Excel/Wordエージェントを並列実行 | ⚠️ 文庫/網盤のクラウドワークスペース | ? | ? | Task Engine 2.0は2026-08-20から無料 | ? | 名称変更 文心一言→文小言→文心（2025-11）、Web版統合2026-06、GenFlow 4.0 2026-04-27、Tasks 2026-06-01。心响の状況は不明 |
| 小艺 Xiaoyi (Huawei HarmonyOS) | ? | ? | ? | ? | ? | ? | ⚠️ Skill/Intent/A2A経由（GUI操作は未確認） | ? | ? | ? | ? | ✅ システム機能2,100、データソース200、A2A、提携Skill 500、Agent 2,000 | ? | ? | 端末同梱 | ? | HDC 2026（6月）でAgentネイティブOS化。HarmonyOS 7の時期は情報に齟齬（6月 vs 9月） |
| YOYO / YOYO Pro (Honor) | ? | ? | ? | ? | ? | ? | ⚠️ GUIモード（WAIC 2026デモ）、対応アプリは提携次第 | ⚠️ WeChatとA2A連携（一部機能、2026-06） | ? | ⚠️ 支払い前で停止 | ? | ⚠️ | ? | 支払い前にユーザーへ返却 | 端末同梱 | ⚠️ Honor端末のみ、中国外の対応アプリは限定的 | YOYO Pro 2026-09 Magic9（報道） |
| 超级小爱 2.0 (Xiaomi HyperOS 4) | ? | ✅ 周期的な繰り返しタスク（专家模式） | ? | ? | ? | ? | ⚠️ 自社アプリ＋支付宝・高德など10余の第三者サービス | ? | ✅ 自社カレンダーアプリ | ? | ? | ✅ 人・車・家のエコシステム、端末間で会話同期 | ? | ? | 端末同梱 | ? | HyperOS 4 2026-08-13、专家模式 2026-09初。独立評価なし |
| 小布 (OPPO) / 蓝心小V (vivo) | ? | ? | ? | ? | ? | ? | ⚠️ マーケ系記事のみ（WeChat→カレンダー→議事録の連携例） | ? | ⚠️ 同上 | ? | ? | ? | ? | ? | 端末同梱 | ? | 2026年の公式情報は未確認 |
| DeepSeek（App / Harness / Super-Agent） | ⚠️ 開発者向け試作のSuper-Agentがグループチャットを自律監視（報道） | ? | ? | ? | ? | ⚠️ Appに検索あり（API経由でツール提供） | ❌ 消費者向けGUIエージェントなし | ? | ? | ❌ 見つからず | ✅ Harness（OSSコーディングエージェント）、Creator mode | ? | ? | ? | 無料App、APIは有料 | ? | V4-Pro GA 2026-08-13、Harness v0.2 2026-10-03、Creator mode 2026-11 |
| MiniMax Agent / MiniMax Code / MaxClaw | ? | ✅ 定期・毎時・単発タスク | ⚠️ /watchショートカット（意味は不明） | ✅ ローカル→クラウドへ引き継ぎ（2026-09、第三者情報） | ? | ? | ? | ? | ? | ? | ✅ コード、Skill/サブエージェント | ? | ? | OpenClaw系はMIIT警告対象 | MaxClaw 約39元/月〜 | 国際サイトagent.minimax.ioあり。日本語は? | デスクトップ版を2026-05-29にMiniMax Codeへ改名 |

### Inferences
- Shipped and clearly usable today: Yuanbao recurring tasks + push; Qwen purchases/bookings via the Alibaba ecosystem; Kimi Claw / MiniMax scheduled cloud agents; Baidu GenFlow document agents. Doubao Phone GUI control is shipped but Beta and blocked by the two largest ecosystems. WeChat 小微 is the biggest pending item (gray test).

### Gaps
- Many "?" cells reflect absence of evidence in accessible sources, not confirmed absence of the feature. Priority follow-ups: Doubao app/Coze agent features; Qwen Personal Agent details; 小微 rollout status in Nov–Dec 2026; Huawei/OPPO/vivo official agent specs; Japan availability statements for Doubao/Cici, Qwen, MiniMax and Z.ai.
