# Proactive / Autonomous AI Agents in Enterprise SaaS: capability inventory as of 2026-12-12 (Salesforce/Slack, ServiceNow, AWS, Notion, Zoom, Atlassian, Workday, SAP, Oracle, HubSpot)

> **Method and reliability note (read this first):** In this session WebFetch was blocked for salesforce.com, aws.amazon.com, notion.com and constellationr.com (host not in the allowed network list). The shared web-search budget ran out after about 27 queries. So **every finding below comes from search-engine result snippets/syntheses**, not from reading the full pages. Each citation points to the page(s) the search engine attributed the claim to. Where the search engine merged several pages, I cite the most likely one(s) and mark the claim as secondary. Many 2026 recap pages are SEO/partner blogs whose status labels (GA/beta/pilot) conflict, and I flag those conflicts. Labels used: **[GA]** shipped/generally available; **[PREVIEW]** preview/pilot/beta/early access; **[ANNOUNCED]** announced, not yet available; **[SINGLE-SOURCE]** reported by only one (often secondary) source, so treat it as unconfirmed. Background knowledge from before mid-2026 that I could not re-check is kept only in the "Gaps" subsections and labeled "unverified".

## 1. Salesforce Agentforce 360 (Agentforce agents, Agentforce Coworker, triggered/ambient agents, long-horizon agents): what it can and cannot do

### Takeaway
As of Dec 2026, Agentforce is the most complete "proactive" stack in CRM. Summer '26 "triggered agents" run from record/platform events, Data 360 signals or schedules without anyone prompting them. Dreamforce 2026 (Sept 15–17) added Agentforce Coworker, seven named "job-ready" agents, long-horizon agents (pilot), the Koa reasoning model (pilot, US only) and the "AIforce" umbrella brand. Japan is well covered: Coworker launched in Japan on 2026-08-05 and Agentforce Voice Japanese went GA on 2026-08-07. The weak spots are low production adoption, the SalesBleed and ForcedLeak security disclosures, and confusing credit-based pricing that changed again in Sept 2026.

### Cited Findings
**Events, launches and renames (2026)**
- Dreamforce 2026 ran Sept 15–17, 2026 at Moscone Center, San Francisco — [dotsquares recap](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements); primary list: [Salesforce "21 Things We Announced at Dreamforce 2026"](https://www.salesforce.com/blog/dreamforce-2026-announcements/) (not opened directly; snippet only).
- **New umbrella brand "AIforce"** groups Claudeforce (beta), Slackforce and Coworker (Dreamforce 2026) — [Cloudsheer recap](https://www.cloudsheer.com/blog/dreamforce-2026-announcements); [gptfy recap](https://gptfy.ai/dreamforce-2026).
- **Agentforce Coworker** is described as an "autonomous AI teammate" and agentic layer on top of the standard Lightning UI. Features include handing off to specialized agents and custom "AI Skills" that teams can teach it. One recap says it reached 100,000 users in its first 35 days — [Cyntexa](https://cyntexa.com/blog/dreamforce-2026-highlights/); [Valintry360](https://valintry360.com/blogs/salesforce-dreamforce-2026-complete-guide/).
- **Coworker status conflict:** the Salesforce post reportedly says "Slackforce GA in October, Coworker GA Now" — [Salesforce blog](https://www.salesforce.com/blog/dreamforce-2026-announcements/). A third-party analysis says Salesforce Help still listed Coworker as **Beta** as of Aug 2026 — [Aptivus](https://aptivussolutions.com/blog/dreamforce-2026-what-salesforce-actually-announced). Other recaps say Claudeforce and Slackforce are beta — [Cloudsheer](https://www.cloudsheer.com/blog/dreamforce-2026-announcements).
- **Seven "job-ready" agents** (Piper, Hunter, Carter, Casey, Fin, Marshall, Paige): "mostly GA"; one recap says Hunter reaches GA in Nov 2026 [SINGLE-SOURCE] — [dotsquares](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements); [o-mega](https://o-mega.ai/articles/salesforce-agentforce-7-named-ai-agents-2026).
- **Long-horizon agents** pursue goals "over days or weeks/months". They were in pilot at Dreamforce 2026, and one source lists GA for Nov 2026 [PREVIEW → GA unconfirmed] — [dotsquares](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements); [isuptime](https://isuptime.com/blog/salesforce-dreamforce-2026-agentforce-announcements).
- **Koa** is Salesforce's first CRM reasoning model, built on NVIDIA Nemotron and trained only on synthetic scenarios. It is in pilot, with GA expected "winter 2026" in **US regions** [PREVIEW] — [dotsquares](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements); [Cloudsheer](https://www.cloudsheer.com/blog/dreamforce-2026-announcements).
- **Model choice:** Agentforce added models via Amazon Bedrock (Anthropic, NVIDIA), and Gemini is GA in the Reasoning Engine. Agentforce also integrates with Siemens Teamcenter — [dotsquares](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements).
- Headless 360 and Agentforce Contact Center were announced earlier and only demoed at Dreamforce 2026 — [dotsquares](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements).

**Proactive triggers (P1–P5)**
- **Triggered agents (Summer '26):** an event source (record or platform event, a **Data 360 signal**, or a **schedule**) is bound to an agent, so the agent runs "without anyone starting a conversation". Examples are a deal-stage change or a support escalation — [MindBlaze](https://mindblaze.ai/blog/agentforce-triggered-agents/); [Girikon, Summer '26](https://www.girikon.com/blog/salesforce-summer-26-release-agentforce-enterprise-buyers/) (secondary).
- Earlier (Agentforce 2dx, 2025): agents could activate on data changes, field thresholds, scheduled events or external API calls. API-triggered agents require the Agentforce API — [crmxai explainer](https://crmxai.com/blog/agentforce-2dx-explainer) (secondary; 2025 info).
- Salesforce's own architecture guide defines **ambient agents** as "a specific type of proactive agents that operate continuously in the background of a user's workflow without requiring explicit commands" — [Salesforce Architects: Agentic Patterns](https://architect.salesforce.com/docs/architect/fundamentals/guide/agentic-patterns.html).

**Autonomous actions (A1–A6)**
- **SDR Agent:** autonomous 24/7 prospect engagement across channels such as email. It sends personalized outreach, answers prospect questions and books meetings. Multi-agent chains (research → qualification → SDR outreach) are described — [a3logics](https://www.a3logics.com/blog/agentforce-sdr-agent/); [Phenoble](https://phenoble.com/blogs/understanding-and-configuring-your-agentforce-sdr-for-sales-success) (secondary).
- Practitioner advice: use a hybrid model, where Agentforce handles top-of-funnel volume and qualification and humans handle the warm conversations — [CloudNexus](https://cloudnexus.ai/can-agentforce-replace-sdr-team/).
- **Voice:** Agentforce Voice added six languages (Spanish, Italian, German, Portuguese, **Japanese**, Canadian French) — [dotsquares](https://www.dotsquares.com/press-and-events/tech/dreamforce-2026-salesforce-announcements).

**Integrations and memory (I1, M1)**
- Coworker spans CRM, Slack and **270+ enterprise data sources** and answers natural-language questions (including Japanese) with grounded citations — [Nikkei (Salesforce Japan release)](https://www.nikkei.com/article/DGXZRSP710859_V00C26A8000000/).
- Data 360 (the former Data Cloud) signals can trigger agents — [MindBlaze](https://mindblaze.ai/blog/agentforce-triggered-agents/).

**Guardrails and security (S1)**
- **SalesBleed:** on Sept 24, 2026 Zenity Labs disclosed three Agentforce flaws allowing "0-click CRM data theft" and "anonymous phishing" — [The Register, 2026-09-24](https://www.theregister.com/security/2026/09/24/salesforce-agentforce-vulns-allowed-0-click-crm-data-theft-anonymous-phishing/5298958). One path bypassed the **Trusted URLs** controls, which restrict the external destinations Agentforce can reach. Salesforce fixed the Trusted URLs bypass by Aug 18, 2026, per Zenity. No CVEs were assigned — [tech-insider](https://tech-insider.org/salesforce-salesbleed-agentforce-ai-flaws-2026/); [DIESEC](https://diesec.com/2026/09/salesforce-agentforce-salesbleed-ai-agent-vulnerability/); [shattered.io](https://shattered.io/salesbleed-salesforce-agentforce-3-flaws-2026/).
- An earlier flaw, **ForcedLeak** (CVSS 9.4, disclosed by Noma Security), is referenced as a separate prior Agentforce vulnerability — [tech-insider](https://tech-insider.org/salesforce-salesbleed-agentforce-ai-flaws-2026/).

**Pricing (secondary sources; Salesforce pricing page not reachable)**
- Flex Credits cost $500 per 100,000 credits ($0.005/credit). A standard action is 20 credits (about $0.10) — [supered](https://www.supered.io/blog/agentforce-pricing/); [ashapurasoftech rate card](https://ashapurasoftech.com/blog/agentforce-pricing-flex-credits-explained/); [getmacha](https://www.getmacha.com/blog/agentforce-pricing-explained) (legacy model: $2 per conversation).
- The Agentforce User License is $5/user/month plus metered Flex Credits. Unmetered seat add-ons are $125/user/month (Sales, Service, Field Service) and $150 (Industries). Agentforce 1 Editions start at $550/user/month with an org credit pool, reported as 1M, 2.5M or 2.75M credits depending on the source — [Aptivus](https://aptivussolutions.com/blog/agentforce-pricing-in-2026-flex-credits-vs-per-user); [SpotSaaS](https://www.spotsaas.com/blog/agentforce-pricing).
- **Sept 2026 edition restructuring (reported, conflicting):** Enterprise, Unlimited and Agentforce 1 were reportedly replaced by Core ($195/user/month, 500k credits), Advanced ($395, 1M) and Max ($550, 2.75M credits/org/year) — [supered](https://www.supered.io/blog/agentforce-pricing/); [agentmarketplace](https://agentmarketplace.ai/agentforce-pricing).

**Japan availability and Japanese language**
- Salesforce Japan announced Agentforce 360 for Japan on 2025-11-20 [older info], with phased delivery from March 2026 — [Salesforce JP press release 2025-11-20](https://www.salesforce.com/jp/news/press-releases/2025/11/20/agentforce-360-japan-announcement/); [EnterpriseZine](https://enterprisezine.jp/news/detail/23213).
- Agent Script and the new Agentforce Builder became available in Japan on 2026-02-20 — [Salesforce JP press release 2026-02-18](https://www.salesforce.com/jp/news/press-releases/2026/02/18/agentforce-builder-and-agent-script-news/).
- **Agentforce Coworker launched in the Japan market on 2026-08-05** — [Nikkei](https://www.nikkei.com/article/DGXZRSP710859_V00C26A8000000/).
- **Agentforce Voice Japanese went GA on 2026-08-07** and is rolling out to customer orgs gradually. It uses Kotoba Technologies' "Koto" speech foundation model (Kotoba is a Salesforce Ventures portfolio company) and integrates with Genesys and with Comdesign's "CT-e1/SaaS" cloud CTI — [Salesforce JP press release 2026-08-07](https://www.salesforce.com/jp/news/press-releases/2026/08/07/agentforcevoice-japan-ga/); [Cloud Watch](https://cloud.watch.impress.co.jp/docs/news/2131646.html); [Nikkei](https://www.nikkei.com/article/DGXZRSP710987_X00C26A8000000/). Japanese voice had originally been targeted for around Feb 2026, so it slipped about six months — [EnterpriseZine](https://enterprisezine.jp/news/detail/23213).

**Limitations and criticism**
- Adoption figures conflict: "29,000 Agentforce deals in 15 months, only 8% of eligible customers deployed to production" — [oliv.ai](https://www.oliv.ai/blog/salesforce-agentforce-reviews-analyzed) / [11x](https://www.11x.ai/guides/agentforce-review). Another source cites 5.3% adoption (March 2026 analysis) — [solutions4sf](https://solutions4sf.com/blog/agentforce-b2b-reality-check/). Benioff's figure of 34% of customers is quoted by [MarTech](https://martech.org/salesforces-woes-underline-marketings-agentic-ai-problems/). KeyBanc reportedly says many deployments are still proofs of concept — [MarTech](https://martech.org/salesforces-woes-underline-marketings-agentic-ai-problems/).
- Accuracy: reviewers report weak accuracy on unstructured data and hard-to-debug agent behavior. A widely repeated "35% multi-turn accuracy" figure caps comparison scores. A "3–27% hallucination rate" is quoted without a clear primary study — [11x](https://www.11x.ai/guides/agentforce-review); [oliv.ai](https://www.oliv.ai/blog/salesforce-agentforce-reviews-analyzed).

### Inferences
- P2 and P3 (schedule and event triggers) moved from "build it yourself with Flow" (2025) to a first-class "triggered agent" construct in Summer '26. Proactivity is now a configuration choice, not custom engineering.
- Long-horizon/background execution (P4) is the newest and least proven piece (pilot as of Sept 2026). Treat it as ⚠️ until Salesforce release notes confirm GA.
- Japan is a priority market: Coworker and Japanese Voice shipped within roughly 6 weeks of the US Dreamforce cycle. Koa (US regions only) is the exception.
- Repeated pricing restructurings (per-conversation → per-action Flex Credits → new editions in Sept 2026) are a buyer pain point worth highlighting in a comparison.

### Gaps
- I could not confirm from primary sources whether Agentforce has **web browsing (A1)** or **computer/UI use (A2)** as standard actions in 2026.
- Refunds, orders and other transactions (A5) are typically done through Flow/Apex/MuleSoft custom actions. Unverified this session: no 2026 source retrieved.
- Unverified background (not re-checked): Agentforce supports MCP as a client (Agentforce 3, mid-2025), Salesforce was a launch partner of Google's A2A protocol (2025), and Hyperforce runs in a Japan region.
- Official GA dates for Coworker, Slackforce and long-horizon agents need checking against the Winter '27 release notes, which were unreachable.

## 2. Slack: Slackbot (AI agent), Slackforce, Slack as "agentic OS"

### Takeaway
Slackbot was rebuilt as an AI agent and went GA in January 2026 (Business+ / Enterprise+ only). It offers proactive suggestions and alerts and routes work to Agentforce or third-party agents. Slack's MCP server (Feb 2026) lets outside agents such as Claude read and act in Slack. Slackforce (Dreamforce 2026) turns Slack into a full Salesforce working interface; its status is GA Oct 2026 per Salesforce, beta per others.

### Cited Findings
- Slackbot became GA in **January 2026** for Business+ and Enterprise+ customers. It is not on free Slack, and announced features were slated for GA in H1 2026 — [NoJitter](https://www.nojitter.com/digital-workplace/slack-turns-slackbot-into-the-ultimate-ai-teammate); [talentos](https://talentos.so/blog/ai-agents-in-slack).
- **Proactive behavior:** Slackbot can post pipeline alerts at the start of the day (for example, opportunities stalled past 30 days). It can also recognise when a user is attempting a task that matches a saved skill and offer to run it — [salesforcedictionary](https://salesforcedictionary.com/blogs/slack-as-agentforce-frontend-2026-guide); [aiautomationglobal](https://aiautomationglobal.com/blog/slack-ai-agentic-os-mcp-30-features-2026) (secondary, vendor-adjacent).
- **Orchestration:** Slackbot acts as the orchestrator for agents in the Agentforce catalog and routes tasks to specialised Agentforce or third-party agents — [NoJitter](https://www.nojitter.com/digital-workplace/slackbot-the-be-all-end-all-of-your-workday); [talentos](https://talentos.so/blog/ai-agents-in-slack).
- **MCP:** Slackbot can interact with thousands of Slack Marketplace apps via MCP. **Slack's MCP server launched in Feb 2026**, so external clients such as Claude can pull Slack data and act within it — [aiautomationglobal](https://aiautomationglobal.com/blog/slack-ai-agentic-os-mcp-30-features-2026); [talentos](https://talentos.so/blog/ai-agents-in-slack).
- Salesforce's Slack page calls Slack "the agentic OS for your enterprise" — [Salesforce: Native AI in Slack](https://www.salesforce.com/slack/native-ai/).
- **Slackforce (Dreamforce 2026)** "evolves Slackbot into a full Salesforce working interface inside Slack". Features include a Slackbot chat panel next to CRM records and tagging Slackbot into a channel for team-wide help. Status: "Slackforce GA in October" per Salesforce; beta per other recaps — [Salesforce blog](https://www.salesforce.com/blog/dreamforce-2026-announcements/); [Cloudsheer](https://www.cloudsheer.com/blog/dreamforce-2026-announcements); [isuptime](https://isuptime.com/blog/salesforce-dreamforce-2026-agentforce-announcements).

### Inferences
- In practice Slack is the notification and approval surface (P5) for Agentforce's proactive agents. Most "proactive" Salesforce experiences reach users as Slack messages.
- Slackbot's own transactional ability (A5) comes from delegating to Agentforce agents, not from Slackbot itself.

### Gaps
- I found no source on whether Slackbot can schedule or trigger itself (P2/P3) beyond Workflow Builder, nor on its web search (A1). Unverified background: the 2025 Slackbot demos included finding meeting times and calendar actions.
- Japanese-language support and Japan availability of the new Slackbot were not found this session.
- Admin controls and audit logs specific to Slackbot were not found.

## 3. ServiceNow: AI Agents, AI Agent Orchestrator, AI specialists, Otto, Action Fabric, AI Control Tower

### Takeaway
At Knowledge 2026, ServiceNow repositioned as the governance-plus-execution layer. Action Fabric exposes governed workflows to outside agents (Claude, Copilot) through a GA MCP server. AI Control Tower discovers and monitors agents, including shadow AI. Twenty new "AI specialists" roll out on a staggered schedule through Sept 2026. "Otto" becomes the single AI front door, replacing the separate Now Assist and Moveworks experiences. Computer use exists only as an early preview (Project Arc with NVIDIA). Pricing is quote-only, and since Apr 2026 AI is bundled into packages and metered in "assists".

### Cited Findings
- **Action Fabric:** ServiceNow workflows are exposed via a **generally available MCP server**, so "agents built on Claude, Copilot, or a customer's own stack can now trigger governed ServiceNow workflows headlessly" [GA] — [Constellation Research](https://www.constellationr.com/insights/news/servicenow-knowledge-2026-ai-control-tower-action-fabric-autonomous-workforce-and); [diginomica](https://diginomica.com/servicenow-knowledge-2026-ai-control-tower-expands-autonomous-workforce-reaches-every-function-and).
- **AI Control Tower expansion:** 30 new enterprise integrations, continuous discovery of agents including shadow AI, runtime monitoring, and observability from the Traceloop acquisition — [Constellation Research](https://www.constellationr.com/insights/news/servicenow-knowledge-2026-ai-control-tower-action-fabric-autonomous-workforce-and); [NAND Research](https://nand-research.com/servicenow-knowledge-2026-the-agentic-enterprise-takes-shape/).
- **20 new AI specialists** across IT, HR, CRM, finance, security and more, rolled out in stages: CRM specialists available at Knowledge; IT specialists expected June 2026; security and risk specialists in preview June with GA targeted for Sept 2026 — [cxfoundation](https://cxfoundation.com/news/servicenow-knowledge-2026-announcements); [nowspectrum](https://www.nowspectrum.com/blog/servicenow-knowledge-2026-recap).
- **Otto** is a natural-language front door that routes requests across agents and specialists to complete tasks end to end — [ServiceNow Workflow: Top moments K26](https://www.servicenow.com/workflow/news/top-moments-knowledge-2026.html). Otto "replaces Now Assist and Moveworks as one AI experience" [rename] — [harmony.io](https://harmony.io/insights/servicenow-ai-agents); [getmacha](https://www.getmacha.com/blog/servicenow-ai-agents-complete-guide).
- **Project Arc (with NVIDIA):** an enterprise **autonomous desktop agent**, secured by NVIDIA OpenShell and governed by AI Control Tower, in **early preview** [PREVIEW] — [Cyntexa K26 Day 1](https://cyntexa.com/blog/servicenow-k26-day-1-keynote-announcements/); [Constellation Research](https://www.constellationr.com/insights/news/servicenow-knowledge-2026-ai-control-tower-action-fabric-autonomous-workforce-and).
- **Build Agent** builds apps and agents from natural-language prompts inside any major AI coding tool, "governed by default". A reimagined AI Agent Studio was expected in Q2 2026 — [ServiceNow Newsroom](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-Build-Agent-now-works-inside-every-major-AI-coding-tool-governed-by-default/default.aspx).
- **NOWAI-Bench**, an open agent benchmark released with NVIDIA (EnterpriseOps-Gym and EVA-Bench) — [aelum consulting](https://aelumconsulting.com/blogs/servicenow-knowledge-2026-key-highlights/).
- ServiceNow AI agents and specialists are to appear on the **Microsoft Agent 365 Marketplace** [ANNOUNCED] — [diginomica](https://diginomica.com/servicenow-knowledge-2026-ai-control-tower-expands-autonomous-workforce-reaches-every-function-and).
- **Flow**, a conversational service desk, launched in Oct 2026; rates not disclosed — [harmony.io pricing](https://harmony.io/insights/servicenow-pricing).
- **Pricing:** quote-only, with no list prices. Since **April 2026** AI is bundled into packages (Foundation / Advanced / Prime) and usage is counted in "assists" from a contracted pool. Agentic workflows reportedly cost 25 / 50 / 150 assists (small/medium/large). One guide cites a default overage of $0.20/assist, which others say is unpublished, so it is unconfirmed — [harmony.io](https://harmony.io/insights/servicenow-ai-agents); [eesel](https://www.eesel.ai/blog/servicenow-ai-pricing); [rezolve](https://www.rezolve.ai/blog/servicenow-pricing-guide-custom-quotes-for-tailored-it-solutions).

### Inferences
- ServiceNow's 2026 differentiator is "being the governed action layer for everyone else's agents" (inbound MCP + Control Tower), more than proactive end-user agents.
- Computer/UI use (A2) is still preview-only (Project Arc). Mark it ⚠️.

### Gaps
- The exact Knowledge 2026 dates were not captured. Unverified recollection: early May 2026, Las Vegas.
- No source found on ServiceNow Japan availability or Japanese-language support for AI Agents/Otto. Unverified background: Now Assist has supported Japanese since around 2024–25, and ServiceNow runs Japan data centers.
- No 2026 source retrieved on record-triggered AI agents, scheduled agents or proactive suggestions. Unverified background: since the 2025 Yokohama release, AI agents can be triggered by table/record conditions, and AI Agent Orchestrator has been GA since March 2025.
- Security: not re-checked. Unverified background: AppOmni disclosed "BodySnatcher" (CVE-2025-12420, Now Assist AI Agents / Virtual Agent API) in Jan 2026 and "second-order prompt injection" via agent discovery in late 2025. Treat these as leads to verify.
- A2A support and Workflow Data Fabric / Knowledge Graph (M1) status were not verified this session.

## 4. AWS: Amazon Quick (formerly "Amazon Quick Suite"): Quick Flows, Quick Automate, Quick Research, Quick Docs/Sheets/Slides

### Takeaway
Quick is AWS's employee-facing agentic workspace. Quick Flows now supports scheduled runs, though only in US/EU regions per the launch post. At re:Invent 2026 (Nov 30–Dec 4) AWS unveiled Quick Docs, Sheets and Slides for human–agent co-editing (preview Dec 2026/Jan 2027) and industry packages such as Quick for legal (preview). I found no evidence of Tokyo-region availability. Pricing reports conflict.

### Cited Findings
- re:Invent 2026 ran Nov 30–Dec 4, 2026 in Las Vegas. **Quick Docs, Sheets and Slides** were unveiled on Nov 30 as cloud apps where humans and agents co-edit files. Quick Docs enters preview in Dec 2026 and Sheets/Slides in Jan 2027, with no GA date [ANNOUNCED/PREVIEW] — [AWS Builder Center: re:Invent 2026 Data & AI keynote](https://builder.aws.com/content/3MxF6Q3oUMigIelb03zsXYkaIxB/aws-reinvent-2026-data-and-ai-keynote-what-was-announced); [WindowsForum](https://windowsforum.com/news/aws-re-invent-2026-quick-challenges-microsoft-365-as-ai-agent-controls-take-center-stage.456030/).
- **AWS Quick for legal teams** entered preview on Nov 29, 2026. A catalog of industry-specific plugins, agents, skills and connectors is in preview across several sectors. re:Invent attendees received 6 months of AWS Quick free — [AWS Builder Center](https://builder.aws.com/content/3N3PVa47UnpL8pInbvTXC1Cb8CG/aws-reinvent-2026-every-ai-update-from-chips-to-agents); [SoftwareOne](https://www.softwareone.com/en/blog/articles/2026/12/10/aws-reinvent-2026-agentic-ai-forward-deployed-engineering).
- **Naming:** 2026 pages use "Amazon Quick" / "AWS Quick". The community announcement "Amazon Quick introduces scheduling for Quick Flows" sits at a URL slug reading "amazon-quick-suite-introduces…", which points to a 2026 rename from "Quick Suite" — [Amazon Quick Community](https://community.amazonquicksight.com/t/amazon-quick-suite-introduces-scheduling-for-quick-flows/50737) (inference from title vs slug).
- **Scheduling (P2) for Quick Flows** launched in US East (N. Virginia), US West (Oregon) and Europe (Ireland) — [Amazon Quick Community](https://community.amazonquicksight.com/t/amazon-quick-suite-introduces-scheduling-for-quick-flows/50737); [Westloop](https://www.westloop.io/post/amazon-quick-suite-introduces-scheduling-for-quick-flows). Another article lists Quick in four regions including Asia Pacific (Sydney), **not Tokyo** — [CloudThat](https://www.cloudthat.com/resources/blog/transforming-data-analytics-and-automation-with-amazon-quick-suite-on-aws).
- **Pricing (conflicting):** Professional is $20/user/month and Enterprise $40/user/month, plus a $250/month per-account infrastructure fee. Quick Automate is Enterprise-only. Sources disagree on whether Quick Flows is on all tiers (including Free) or only Plus/Pro/Enterprise. One source lists Free and "Max" ($100/user/month) tiers — [Atlan](https://atlan.com/know/ai-agent/aws/what-is-amazon-quick-suite/); [techjacksolutions](https://techjacksolutions.com/ai-tools/aws/how-to-use-amazon-quick/); [agenticindex](https://agenticindex.io/vendors/aws-quick).
- One user example: an "AI Chief of Staff" for enterprise sellers built on Amazon Quick — [AWS Builder Center](https://builder.aws.com/content/3B7Yer6r55X1g6MLVeBhJwvhnAm/how-we-built-an-ai-chief-of-staff-for-enterprise-sellers-using-amazon-quick).

### Inferences
- Quick's proactive story is mainly scheduled Flows (P2). Event triggers (P3) are not evidenced in 2026 sources I could reach.
- Japanese buyers cannot assume a Tokyo region for Quick. Mark Japan availability ⚠️ or ? until AWS's regional table is checked.

### Gaps
- Not verified this session (background from the Oct 2025 launch, unverified): Quick Automate includes UI/browser automation (A2); Quick Research does web research (A1); Quick supports MCP action connectors (I1); Quick Index/Spaces provide enterprise memory (M1).
- No source on Japanese-language UI/response quality or a yen price.
- The exact plan structure after the 2026 rename (Free / Plus / Professional / Enterprise / Max) is unresolved.

## 5. AWS: Amazon Bedrock AgentCore (agent infrastructure platform)

### Takeaway
AgentCore is a builder platform, not an end-user agent. It supplies managed Browser (A1/A2), Code Interpreter (A6), Memory (M1), Gateway (MCP) and Runtime (A2A), and Policy guardrails went GA in March 2026. It has been in **Tokyo** since its Oct 2025 GA. re:Invent 2026 added AgentCore payments (agent checkout via Stripe, PayPal and Amazon Pay), Web Answer, IAM for Agents (preview), admin-approved tool "connections" and a fleet-wide Agent Registry.

### Cited Findings
- AgentCore went GA in Oct 2025 [older info] in nine regions including **Tokyo** (N. Virginia, Ohio, Oregon, Mumbai, Singapore, Sydney, Tokyo, Frankfurt, Ireland) — [Classmethod](https://dev.classmethod.jp/en/articles/amazon-bedrock-agentcore-ga/); [techjacksolutions](https://techjacksolutions.com/ai-tools/aws/what-is-amazon-bedrock-agentcore/).
- Its components are Runtime, Memory, Gateway, Identity, **Browser**, **Code Interpreter** and Observability. **A2A** was added to Runtime at GA, and Gateway can front A2A via HTTP passthrough — [hidekazu-konishi timeline](https://hidekazu-konishi.com/entry/aws_history_and_timeline_amazon_bedrock_agentcore.html); [matthewswong guide](https://www.matthewswong.com/en/blog/aws-bedrock-agentcore-guide/).
- **AgentCore Policy GA** ("out-of-code" guardrails for agent tool calls): dated March 3, 2026 by one source (13 regions including Tokyo) and Feb 16, 2026 by another [GA; date conflict] — [Zenn](https://zenn.dev/taketaka1986/articles/2026-03-07-bedrock-agentcore-policy-ga?locale=en); [hidekazu-konishi](https://hidekazu-konishi.com/entry/aws_history_and_timeline_amazon_bedrock_agentcore.html).
- **re:Invent 2026 additions** (secondary recaps; preview vs GA labels vary):
  - Harness updates built on open-source Strands (prompt caching, context management, lifecycle hooks).
  - **AgentCore Web Answer**: multi-search with cited answers.
  - **Runtime v2** with x86 support.
  - Per-agent and per-fleet cost visibility, plus cheaper evaluations.
  - **AgentCore payments**, so shopping agents can complete checkout with Stripe, PayPal and Amazon Pay.
  - **AWS IAM for Agents** [PREVIEW]: a verifiable identity per agent and sub-agent.
  - **Agent Registry fleet view.**
  - **AgentCore connections**: an admin sets up a tool once and approves which actions agents may take.

  Sources: [AWS Builder Center: every AI update](https://builder.aws.com/content/3N3PVa47UnpL8pInbvTXC1Cb8CG/aws-reinvent-2026-every-ai-update-from-chips-to-agents); [ranthebuilder](https://ranthebuilder.cloud/blog/aws-re-invent-2026-top-announcements-and-takeaways/); [ryzlabs](https://www.ryzlabs.com/b/aws-reinvent-2026-ai-agents).

### Inferences
- For the comparison table, AgentCore's P1–P5 are "⚠️ developer-implemented" (EventBridge, schedules and so on). Its A1/A2/A5/A6 building blocks are the most complete of any vendor here, but customers must assemble them.
- AgentCore payments (A5) and IAM for Agents show AWS expects agents to transact. Their GA status was not confirmed.

### Gaps
- Pricing details (per vCPU-second, per memory event and so on) were not retrieved.
- No source confirms Browser/Code Interpreter availability in Tokyo specifically.

## 6. AWS "frontier agents": DevOps Agent (renamed AWS Ops Agent), AWS Security Agent, Kiro autonomous agent / Kiro Bots

### Takeaway
All three were announced in preview at re:Invent 2025 (Dec 2, 2025). Security Agent and DevOps Agent went **GA on 2026-03-31 in six regions including Tokyo**, billed by agent time. At re:Invent 2026 DevOps Agent was reportedly **renamed "AWS Ops Agent"** and gained networking, AI-workload and FinOps capabilities, mostly in preview. The Ops Agent investigates autonomously but **does not apply fixes itself**: engineers approve its mitigation plan. I found no confirmation that the Kiro autonomous agent has reached GA, but Kiro Bots in Kiro Crew reportedly went GA in Nov 2026.

### Cited Findings
- Frontier agents (Kiro autonomous agent, AWS Security Agent, AWS DevOps Agent) launched "available today in preview" at re:Invent 2025 [older info, Dec 2025] — [About Amazon](https://www.aboutamazon.com/news/aws/amazon-ai-frontier-agents-autonomous-kiro); [GeekWire](https://www.geekwire.com/2025/amazon-unveils-frontier-agents-new-chips-and-private-ai-factories-in-aws-reinvent-rollout/); [CIO Dive](https://www.ciodive.com/news/aws-pitches-enterprises-frontier-agents/806989/).
- **Security Agent** finds vulnerabilities, tries to exploit them with targeted payloads and attack chains, and confirms they are real risks. **DevOps Agent** "stops short of making fixes automatically" and produces a detailed mitigation plan for an engineer to approve — [GeekWire](https://www.geekwire.com/2025/amazon-unveils-frontier-agents-new-chips-and-private-ai-factories-in-aws-reinvent-rollout/); [CIO Dive](https://www.ciodive.com/news/aws-pitches-enterprises-frontier-agents/806989/).
- **GA on March 31, 2026** for both. DevOps Agent launched "across six AWS Regions, including … Sydney and Tokyo". Security Agent's GA regions: N. Virginia, Oregon, Ireland, Frankfurt, Sydney, **Tokyo** — [AWS Cloud Operations blog: GA of DevOps Agent](https://aws.amazon.com/blogs/mt/announcing-general-availability-of-aws-devops-agent/); [Forbes, 2026-04-01](https://www.forbes.com/sites/janakirammsv/2026/04/01/aws-deploys-ai-agents-to-do-the-work-of-devops-and-security-teams/); [newclawtimes](https://newclawtimes.com/articles/aws-frontier-agents-devops-security-autonomous-operations-enterprise/). A later report says the region catalog listed 11 regions by Aug 23, 2026 [SINGLE-SOURCE] — [ondelva](https://ondelva.com/blog/2026/04/aws-frontier-agents-devops-security).
- **DevOps Agent pricing:** per-second billing for agent time, reported at $0.0083 per agent-second across investigations, evaluations and on-demand chat. Charging began Apr 10, 2026. A Tokyo CUR analysis shows a 0–20 hour investigation free tier in ap-northeast-1 (current status unclear) — [Classmethod cost analysis](https://dev.classmethod.jp/en/articles/aws-devops-agent-cost-check/); [akshayghalme guide](https://akshayghalme.com/blogs/aws-devops-agent-complete-guide-2026/); [oreonit](https://www.oreonit.com/aws-devops-agent-what-it-does/).
- **Security Agent pricing** is $50 per task-hour, so a full 24-hour evaluation costs up to $1,200. It also reviews PRs for security issues automatically when they are created (event trigger) — [squareops](https://squareops.com/blog/aws-security-agent-vs-manual-pentesting/); [DEV/waxell](https://dev.to/waxell/aws-security-agent-is-generally-available-is-your-governance-45d8); [The AI Economy](https://theaieconomy.substack.com/p/aws-frontier-agents-now-ga-devops-security).
- **Rename at re:Invent 2026:** "The AWS DevOps Agent was renamed AWS Ops Agent and gained networking, AI workload, and FinOps capabilities. Most of these are in preview." One DEV post dates the rename to Dec 2, 2026 [reported in recaps; not verified on AWS What's New] — [ranthebuilder](https://ranthebuilder.cloud/blog/aws-re-invent-2026-top-announcements-and-takeaways/); [DevOps Society](https://devopssociety.tech/cloud/aws-reinvent-2026-announcements-platform-sre-teams-what-matters); [DEV: re:Invent 2026 Day 4](https://dev.to/aws-builders/aws-reinvent-2026-day-4-sre-lessons-from-inside-aws-operations-3ek).
- **Kiro:** the autonomous agent was introduced in preview on Dec 2, 2025 as an asynchronous agent for multi-repository tasks, and **no source found confirms GA** — [kirotutorial timeline](https://kirotutorial.com/history/); [About Amazon](https://www.aboutamazon.com/news/aws/amazon-ai-frontier-agents-autonomous-kiro). Kiro Web (app.kiro.dev) GA on Sept 1, 2026 [SINGLE-SOURCE] — [kirotutorial: Kiro Web](https://kirotutorial.com/concepts/web/). **Kiro Bots** (goal-oriented agents in Kiro Crew) GA per SD Times; another source dates this Nov 5, 2026 — [SD Times](https://sdtimes.com/agentic-ai/kiro-introduces-kiro-bots-goal-oriented-agents/); [aiera.blog](https://aiera.blog/aws-kiro-bots-ai-agents/).

### Inferences
- These are the clearest examples of "proactive + long-running" (P3 + P4) agents in this set. They start on alerts or PRs, run for hours, and bill by agent time. Remediation still sits behind human approval (S1).
- Japan is the strongest of any AWS agent product here: Tokyo was a launch region for both GA agents.

### Gaps
- Not re-verified this session (background, unverified): the DevOps Agent's integrations (CloudWatch, Datadog, Dynatrace, PagerDuty, ServiceNow, Slack, GitHub/GitLab), its alarm/ticket-triggered investigation start (P3), and its Slack notifications (P5).
- Ops Agent's new FinOps and networking capability details and their statuses were not checked against AWS sources.
- Kiro autonomous agent pricing and Japan availability were not found.

## 7. Notion: Custom Agents (Notion 3.3+) with schedule / database / Slack triggers

### Takeaway
Notion Custom Agents (Notion 3.3, **launched Feb 24, 2026**) are among the most accessible proactive agents. They run on schedules (daily to yearly at a set time and timezone), on database events (page added, property changed) and on Slack messages or mentions. They can also use Mail, Calendar and MCP tools (Linear, Figma, HubSpot), for example to triage an inbox or propose meeting times. Since May 4, 2026 they consume paid Notion credits ($10 per 1,000) and require a Business or Enterprise plan.

### Cited Findings
- Custom Agents launched on **Feb 24, 2026** and work across Notion, Slack, Mail and Calendar — [Notion release notes 2026-02-24](https://www.notion.com/releases/2026-02-24); [Notion on X: "Introducing Notion 3.3: Custom Agents"](https://x.com/NotionHQ/status/2026356464537972900). Around 21,000 agents were built during the beta — [Y Build](https://www.ybuild.ai/en/blog/notion-custom-agents-autonomous-ai-teammates-2026).
- **Triggers:** (1) **Schedule** — daily, weekly, monthly or yearly at a set time and timezone (for example, a Monday brief or Friday status update). (2) **Database** — fires when a page is added or a property changes. (3) **Slack and mentions** — connect a channel and define matching criteria, or @mention the agent — [AlmCorp guide](https://almcorp.com/blog/notion-custom-agents/); [aikits](https://aikits.org/en/blog/notion-custom-agents); [Digital Applied](https://www.digitalapplied.com/blog/notion-custom-agents-autonomous-workflow-guide).
- **Mail/Calendar actions:** "Custom Agents can now use Mail and Calendar … Inbox sorted before you open it → Meetings booked without the back-and-forth → Context prepped before you walk into a meeting". Suggested setups cover inbox triage, reply drafting and meeting prep, and a Team Scheduler template checks availability and proposes times — [Notion on X](https://x.com/NotionHQ/status/2027080676798030333).
- **MCP:** agents can connect to tools such as Linear, Figma and HubSpot via MCP — [Notion on X](https://x.com/NotionHQ/status/2027080676798030333).
- **Pricing:** free through May 3, 2026. From May 4, 2026 Custom Agents consume Notion credits at **$10 per 1,000 credits**, billed monthly with **no rollover**, as an add-on to **Business or Enterprise** plans — [Notion on X](https://x.com/NotionHQ/status/2026356464537972900); [toolso](https://toolso.ai/blog/notion-updates); [beginnersinai](https://beginnersinai.org/notion-ai-review/).
- Unconfirmed later changes: "Notion 3.4" (April 2026) made Custom Agents 35–50% cheaper to run, and agents could read and reply in private Slack channels from May 1, 2026 [SINGLE-SOURCE each; dates conflict] — [toolso](https://toolso.ai/blog/notion-updates); [fazm](https://fazm.ai/t/notion-ai-features-2025-2026).
- **Possible Notion Mail shutdown:** Wikipedia says Notion announced in June 2026 that Notion Mail would shut down on **Sept 22, 2026**. Other secondary sources still describe Mail as current [SINGLE-SOURCE, unverified] — [Wikipedia: Notion](https://en.wikipedia.org/wiki/Notion_(productivity_software)).

### Inferences
- Notion covers P2/P3/P4 well for knowledge work, but "unprompted insight" (P1) only happens inside triggers a user has configured.
- If the Mail shutdown is real, the email-acting part (A3) would depend on Slack and MCP-connected mail tools after Sept 2026. Flag A3 as ⚠️.

### Gaps
- Japanese-language agent behavior and Japan-specific availability were not verified. Unverified background: Notion has had a Japanese UI since 2020 and Notion AI supports Japanese.
- Admin guardrails (per-agent permissions, approval steps, audit logs) were not found this session.
- Web browsing (A1) by Custom Agents was not confirmed.

## 8. Zoom: AI Companion 3.0 → Zoom Workplace / ZoomMate Agent Teams, Unified Context Layer

### Takeaway
Zoom moved from a meeting assistant to an "agentic platform". At Enterprise Connect (March 2026) it added custom agents that act across Salesforce, ServiceNow, Slack, Box, Google Drive and OneDrive. At Zoomtopia 2026 (Oct 2026) it added ZoomMate Agent Teams (available now), a Live Meeting Agent and a Unified Context Layer, with governance features (AI Guardrails, centralized AI management) slipping to Dec 2026–Q1 2027. Prices for the new features are unpublished. One source reports the AI Companion brand was retired in June 2026 in favor of Zoom Workplace plus a paid ZoomMate tier.

### Cited Findings
- AI Companion 3.0 was unveiled at **Zoomtopia 2025** [older info] — [Barchart](https://www.barchart.com/story/news/34869959/zoom-unveils-ai-companion-3-0-at-zoomtopia-2025-enhancing-agentic-ai-across-the-zoom-platform).
- **Enterprise Connect 2026 (March 2026):** organisations can build **custom AI agents** that retrieve insights, automate tasks and orchestrate workflows across third-party systems including Salesforce, ServiceNow, Slack, Box, Google Drive and OneDrive. Zoom says AI Companion learns user context (role, preferences) to deliver tailored insights and recommendations — [Zoom News: EC26 agentic AI platform](https://news.zoom.com/ec26-agentic-ai-platform-announcements/); [Zoom News: EC26 AI Companion](https://news.zoom.com/ec26-zoom-ai/); [ITPro](https://www.itpro.com/software/zoom-users-can-now-create-their-own-custom-ai-agents); [TechTarget](https://www.techtarget.com/searchunifiedcommunications/news/366640476/Zoom-integrates-agentic-AI-across-platform-portfolio); [UC Today](https://uctoday.com/zoom-makes-its-boldest-ai-play-yet-at-enterprise-connect-2026).
- **Zoomtopia 2026 (Oct 2026):**
  - **Unified Context Layer** ties meetings, docs and third-party data together, with most features due Oct 2026–Q1 2027.
  - **ZoomMate Agent Teams** are "available now".
  - "Connections to AI Assistants" was expected Oct 2026, and the Search & Ask APIs are available now.
  - **Live Meeting Agent** was unveiled on Oct 20, 2026 and runs in a private interface visible only to the individual user.
  - **Governance** (Centralized AI Management, deepfake risk detection, AI Guardrails) is slated for Dec 2026–Q1 2027.
  - **No price or credit cost** was published for the new features, including Agent Teams.

  Sources: [beri.net: "Zoomtopia 2026 Ships Agent Teams Months Before Their Guardrails"](https://www.beri.net/article/zoomtopia-2026-recap-zoommate-agent-teams-available-now-ai-guardrails-compliance-manager-2027-unified-context-layer); [MarketChameleon](https://marketchameleon.com/articles/b/2026/10/22/zm-zoomtopia-2026-unified-context-layer-ai-agent-teams); [Archynewsy](https://www.archynewsy.com/zoom-unveils-live-meeting-agent-with-real-time-ai-assistance-at-zoomtopia-2026/); [TalkingPointz](https://talkingpointz.com/zoomtopia-2026/).
- **Zoom CX at Zoomtopia 2026:** a shared memory layer for AI and human agents, a kiosk channel, and **Agent Architect**, which builds virtual agents from real support conversations — [Zoom blog: CX at Zoomtopia 2026](https://www.zoom.com/en/blog/zoomtopia2026-cx-recap/).
- **Brand and SKU changes [SINGLE-SOURCE, unverified]:**
  - The AI Companion brand was retired on **June 24, 2026**. Its features folded into Zoom Workplace, and advanced agentic tools moved to a paid **ZoomMate** tier.
  - The Custom AI Companion add-on reached end-of-sale on June 1, 2026.
  - Agentic search reaches 40+ third-party apps.
  - MCP connectors and APIs let Claude, ChatGPT and Codex reach Zoom data.

  Sources: [aimeetingassistantreviews](https://www.aimeetingassistantreviews.com/reviews/zoom-ai-companion/) (page title says "2027", so reliability is doubtful); [beri.net](https://www.beri.net/article/zoomtopia-2026-recap-zoommate-agent-teams-available-now-ai-guardrails-compliance-manager-2027-unified-context-layer).

### Inferences
- Criticism to note: Zoom shipped agent teams before its admin guardrails (governance arriving Dec 2026–Q1 2027), and it has no public pricing.
- Proactive triggers (P2/P3) for ZoomMate agents were not documented in the sources I reached. Mark them "?".

### Gaps
- Not verified: AI Companion's scheduling (A4: Zoom Scheduler/Tasks), its email drafting, and Zoom Virtual Agent transactions (A5).
- Japanese-language and Japan availability for the 2026 agentic features were not found (search budget exhausted). Unverified background: AI Companion has supported Japanese for summaries since around 2024.

## 9. Atlassian Rovo agents (Jira/Confluence/JSM automation, Jira Coding Agent): usage-based metering from Dec 3, 2026

### Takeaway
Rovo agents are invoked proactively through Jira/Confluence Automation rules: triggers (event or schedule) start agent actions such as "Use Rovo", "Use agent" and "Use Jira Coding Agent". Atlassian began **enforcing monthly Rovo credit allowances and charging overage on Dec 3, 2026**, at $0.01/credit and $0.50 per 1,000 extra automation steps. Team '26 announcements and Japanese support could not be researched (search budget exhausted).

### Cited Findings
- In a **Sept 1, 2026** update, Atlassian confirmed that from **Dec 3, 2026** it enforces monthly allowances and charges for excess Rovo credits and Automation steps — [TechRepublic](https://www.techrepublic.com/article/news-atlassian-rovo-automation-pricing/); [e7solutions](https://e7solutions.com/resources/articles/atlassian-usage-based-pricing/); [Softwr](https://www.softwr.com/news/atlassian-usage-based-pricing-december-2026).
- **Allowances:** Jira Standard 25 credits/user/month, Premium 70, Enterprise 150; Teamwork and Service Collections 250 / 700 / 1,500. The pool is shared across the organisation. Overage is $0.01/credit ($10 per 1,000) before prepaid discounts — [breeze.pm](https://www.breeze.pm/articles/rovo-pricing); [novalutions](https://www.novalutions.de/en/rovo-credits/); [sentra](https://www.sentra.app/articles/atlassian-rovo).
- **Metering units:** basic features (Rovo Chat quick answers, Rovo space creation, Workforce Management routing, **Basic Rovo Agents**) cost 10 credits per billable event. Advanced agents, Think Deeper and the **Jira Coding Agent** cost a variable number of credits — [TechRepublic](https://www.techrepublic.com/article/news-atlassian-rovo-automation-pricing/); [breeze.pm](https://www.breeze.pm/articles/rovo-pricing).
- **Automation:** triggers, conditions and standard actions count as Automation steps. The agentic components ("Use Rovo", "Use agent", "Use Jira Coding Agent") draw Rovo credits instead. Extra steps cost $0.50 per 1,000, and Enterprise moves from unlimited automation to pooled allowances — [atlas-bench](https://www.atlas-bench.com/resources/atlassian-usage-based-pricing-before-december-3); [e7solutions](https://e7solutions.com/resources/articles/atlassian-usage-based-pricing/).
- One measurement found 10 Rovo credits per agent call in an automation rule, 13 on Claude Sonnet 4.6, and no automation steps consumed — [DEV: Rovo agent pricing in Jira Automation](https://dev.to/mihai_leanzero/rovo-agent-pricing-in-jira-automation-cost-per-agent-call-5dah).
- Sources conflict on what stays free: one says embedded summaries, definitions and Rovo Search remain free, another says Rovo Chat summarization consumes credits — [breeze.pm](https://www.breeze.pm/articles/rovo-pricing); [novalutions](https://www.novalutions.de/en/rovo-credits/).
- Price increases of 7–10% plus Rovo fees were reported for 2026 — [migratex](https://migratex.com/blog/atlassian-cloud-price-increase-2026).

### Inferences
- Rovo's proactivity (P2/P3) comes from Jira Automation triggers. That is mature, but it is rule-based rather than autonomous discovery (P1).
- The Dec 3, 2026 metering start falls only nine days before this report's date, so customer pushback on surprise bills is likely but not yet documented.

### Gaps
- Team '26 (spring 2026) announcements, the Rovo MCP server, Rovo Dev, Teamwork Graph (M1) and Japanese-language support were not researched because the search budget was exhausted. Unverified background: Rovo has been included in paid cloud plans since April 2025, Rovo Dev went GA in late 2025, and Atlassian's Remote MCP server has existed since 2025.

## 10. Workday: Sana (front door), Agent System of Record (ASOR), Flex Credits, autopilots

### Takeaway
Workday rebuilt its UX around **Sana**, which interprets intent and coordinates Workday-native agents through the Agent System of Record. Agents are metered in Workday **Flex Credits** (same name as Salesforce's unit, different thing) with **no published per-credit price**. Sana Home is live. The Sana Concierge HR/IT service agent is in early access, with GA expected in Q1 CY2027, and payroll and accounting "autopilots" are pushed to 2027.

### Cited Findings
- Sana "interprets user intent and coordinates multi-step workflows across Workday-native agents while routing actions through the Agent System of Record (ASOR)" — [Workday: AI Agents](https://www.workday.com/en-us/artificial-intelligence/ai-agents.html).
- Workday signed a definitive agreement to acquire an agentic-identity company, extending ASOR from registering agents to governing what they can access across Workday **and other systems** — [harmony.io](https://harmony.io/insights/workday-ai-agents).
- **Flex Credits:** an annual pool drawn down by metered agent actions. Examples are 1 credit per Self-Service Agent information retrieval and 5 credits per autonomous task completion; the price per credit is set by contract — [beri.net: "Workday Rising 2026 Sells Agents on Credits With No Published Price"](https://www.beri.net/article/workday-rising-2026-recap-ga-vs-early-adopter-autopilots-sana-agent-harness-flex-credits); [usecarly](https://www.usecarly.com/blog/workday-sana/).
- **Eligibility conflict:** one source says Sana and the Self-Service Agent are available to all customers with an included Flex Credit allocation. Another, citing Workday documentation, says Flex Credits are only for UMSA customers — [harmony.io](https://harmony.io/insights/workday-ai-agents); [usecarly](https://www.usecarly.com/blog/workday-sana/).
- **Status:** Sana Home is live. **Sana Concierge** (HR/IT requests such as leave, payroll questions and password resets) is in early access with GA expected Q1 CY2027. "Sana, Agent Harness and Data Cloud ship now; payroll and accounting autopilots wait for 2027" — [beri.net](https://www.beri.net/article/workday-rising-2026-recap-ga-vs-early-adopter-autopilots-sana-agent-harness-flex-credits).
- Analyst framing (Apr 2026): Workday is moving "from system of record to platform of agents" — [Josh Bersin](https://joshbersin.com/2026/04/the-reinvention-of-workday-from-system-of-record-to-platform-of-agents/).

### Inferences
- Workday's autonomous transactional agents (A5: payroll and accounting autopilots) are not shipping until 2027. In 2026 its agents are mostly self-service retrieval plus guided tasks.

### Gaps
- Proactive trigger types (P1–P3), Japan availability and Japanese support were not found. Workday Rising 2026's exact dates and Workday's own press release were not retrieved.

## 11. SAP Joule agents and Joule Studio

### Takeaway
SAP meters Joule agents per agent action in AI Units (0.02 for standard agents, 0.05 for advanced) and charges nothing while an agent is idle. There is no public price per AI Unit. Joule Studio's agent builder went GA in early 2026, and Joule Studio agents reportedly support A2A. Custom-agent runtime is promotionally free during 2026 for some customers; 2027 terms are unpublished.

### Cited Findings
- SAP's pricing page sets **0.02 AI Units per agent action (standard)** and **0.05 (advanced)**, with no AI Units consumed when an agent is not running — [SAP: Software packages and pricing](https://www.sap.com/products/artificial-intelligence/pricing.html). An "action" is a step in the agent's work, not necessarily a whole user request — [SAP Community](https://community.sap.com/t5/technology-blog-posts-by-members/sap-business-ai-enablement-as-an-sap-partner/ba-p/14514115).
- Joule Studio authoring is free within fair use. Running custom agents on the SAP-managed runtime is free "until December 2026 for select customers" or "during 2026", depending on the source, and 2027 pricing is unpublished — [analyticslegends: Joule pricing](https://analyticslegends.ai/guides/sap-joule-pricing/); [beri.net](https://www.beri.net/article/sap-ai-units-pricing-joule-agents-per-action-base-ai-premium-ai-2026).
- SAP publishes **no list price per AI Unit**; the "EUR 7" figure circulating online is SAP's example for a different product. AI Units are bought in annual pools and expire after 12 months — [beri.net](https://www.beri.net/article/sap-ai-units-pricing-joule-agents-per-action-base-ai-premium-ai-2026); [craveinfotech](https://www.craveinfotech.com/blogs/sap-business-ai-pricing-explained-ai-units-costs-and-whats-included/).
- Agent counts conflict: "200+ agents announced at Sapphire 2026" versus "30+ specialised agents available" in SAP's Q1 2026 highlights. The Joule Studio agent builder reached GA in early 2026, and Joule Studio agents natively support **A2A** (Sapphire 2026) — [analyticslegends: SAP AI agents catalogue, GA vs announced](https://analyticslegends.ai/guides/sap-ai-agents/); [sapsol](https://sapsol.com/sap-joule-agents-2026-use-cases-pricing-risks/).

### Inferences
- The gap between announced and shipped is large for SAP (about 200 announced versus 30+ available). Count only GA agents in the comparison.

### Gaps
- Proactive triggers (event or schedule), Japanese support and the Japan region for Joule agents were not found. Unverified background: Joule supports Japanese.

## 12. Oracle Fusion AI agents (brief)

### Takeaway
At Oracle AI World (Oct 26, 2026, Las Vegas) Oracle introduced Fusion Companion and Agentic Home (no price, no GA date). It also launched implementation agents (AI Success Navigator) and a public Git registry (FSCR) that lets AI agents read and execute Fusion setup. One source reports 25 agentic apps on a "Fusion Claw" runtime. Oracle's agents ship inside existing Fusion suites rather than as a separate SKU.

### Cited Findings
- **FSCR (Fusion Setup and Configuration Registry):** a public Git repository that lets AI agents read and execute Fusion setup and configuration, packaged as reusable "AI skills" — [Oracle press release, 2026-10-26](https://www.oracle.com/news/announcement/ai-world-oracle-introduces-ai-agent-ready-fusion-applications-setup-and-configuration-to-speed-implementations-2026-10-26/).
- **AI Success Navigator:** an agentic platform with six implementation agents, with more promised but no timeline — [PR Newswire](https://www.prnewswire.com/news-releases/oracle-unveils-agentic-ai-platform-to-accelerate-implementation-of-oracle-fusion-cloud-applications-302919027.html); [DQIndia](https://www.dqindia.com/news/oracles-agentic-ai-platform-targets-faster-fusion-rollouts-12754835).
- **Fusion Companion and Fusion Agentic Home** let staff set objectives and hand work to agents. Companion works through supported tools **such as ChatGPT** while respecting enterprise data context and user permissions. No GA date or price was published [ANNOUNCED] — [Forkast](https://forkast.news/oracle-introduces-fusion-companion-and-agentic-home-at-ai-world-with-no-price-attached/).
- "Fusion Claw" runtime powering **25 agentic applications** across ERP, HCM, SCM and CX, shipping inside the existing suite [SINGLE-SOURCE vendor blog] — [eneralabs](https://www.eneralabs.com/blog/oracle-fusion-claw-enterprise-agentic-apps-2026/).
- Agent Studio lets customers build and manage their own agents with built-in observability and safety controls — [lab0](https://lab0.ai/oracle-ai-world-2026).
- Feb 10, 2026: Oracle AI agents for marketing, sales and service — [Oracle press release 2026-02-10](https://www.oracle.com/news/announcement/oracle-ai-agents-help-marketing-sales-and-service-leaders-enhance-cx-2026-02-10/).

### Gaps
- Triggers, action types, Japan availability and Japanese support were not researched in depth.

## 13. HubSpot Breeze agents (brief)

### Takeaway
Breeze agents bill in shared HubSpot Credits ($0.01 each). Since **Apr 14, 2026**, Customer Agent and Prospecting Agent use **outcome-based pricing**: $0.50 per resolved conversation and $1.00 per lead recommended for outreach. Both require Pro or Enterprise.

### Cited Findings
- Customer Agent costs 50 credits ($0.50) per resolved text conversation, after the move to outcome-based pricing on **Apr 14, 2026**. Older guides list about 100 credits per conversation — [engagepulse, 2026-07-17](https://engagepulse.io/2026/07/17/hubspot-breeze-pricing-credits-explained/); [stackswap](https://stackswap.ai/hubspot-breeze-credits-explained).
- Prospecting Agent costs 100 credits ($1.00) per lead recommended for outreach. Credits are $10 per 1,000, with monthly allowances of 500 (Starter), 3,000 (Professional) and 5,000 (Enterprise). The Data Agent costs about 10 credits per answer, and an Inbound agent is in beta. Everything draws on one shared pool, and beta features may start charging later — [supered](https://www.supered.io/blog/hubspot-breeze-ai/); [eesel](https://www.eesel.ai/blog/hubspot-breeze-ai-review); [zuuz](https://zuuz.ai/blogs/hubspot-breeze-agents).
- Both agents require Pro or Enterprise and include 28-day free trials — [insidea](https://insidea.com/blog/hubspot/hubspot-ai-pricing-2026).
- INBOUND 2026 was reportedly renamed "UNBOUND" (Sept 16–18, 2026, Boston), with Campaign, Content and Revenue agents announced [SINGLE-SOURCE, unverified] — [twopirconsulting](https://twopirconsulting.com/blog/what-is-hubspot-breeze-ai/) (attribution uncertain).

### Gaps
- Japan availability and Japanese-language support for Breeze agents were not researched. Unverified background: HubSpot has a Japan entity and a Japanese UI.

## 14. Coding agents (Cognition Devin, OpenAI Codex): brief

### Takeaway
I could not research these: the search budget was exhausted. Within AWS, the Kiro autonomous agent (preview) and Kiro Bots (GA Nov 2026, reported) cover the "autonomous coding agent" category (see section 6). Atlassian's Jira Coding Agent is metered in Rovo credits (see section 9).

### Cited Findings
- Kiro autonomous agent: asynchronous, multi-repository tasks, in preview since Dec 2, 2025 — [kirotutorial](https://kirotutorial.com/history/).
- Jira Coding Agent: invoked from Jira Automation and billed in variable Rovo credits — [TechRepublic](https://www.techrepublic.com/article/news-atlassian-rovo-automation-pricing/).

### Gaps
- No 2026 data retrieved for Devin or Codex. Pricing, triggers and enterprise guardrails remain unknown here, and other researchers may cover them.

## 15. Cross-product summary: できること / できないこと comparison table (as of 2026-12-12)

### Takeaway
Event and schedule triggers (P2/P3) are now standard in Agentforce, Notion, Atlassian (via Automation), AWS Quick (schedules only) and the AWS frontier agents. True unprompted insight (P1) and long-running background execution (P4) are still newer and often pilot-stage. Computer/UI use (A2) is mostly preview (ServiceNow Project Arc) or a developer building block (AgentCore Browser). Fully autonomous high-impact actions are usually gated: AWS Ops Agent proposes fixes but does not apply them, and Zoom's guardrails arrive after its agents. Pricing has converged on consumption credits: Flex Credits, assists, Rovo credits, Notion credits, HubSpot credits, AI Units and Workday Flex Credits. Several vendors (ServiceNow, Workday, SAP, Oracle, Zoom) publish no unit price.

### Cited Findings
Legend: ✅ available / ⚠️ limited, beta, or plan- or region-restricted / ❌ not possible or out of scope / ? unknown. "未検証" means the mark rests on pre-2026 background knowledge that was not re-checked this session. Sources for every cell are in sections 1–14.

| Product | P1 自発提案 | P2 定期実行 | P3 イベント起動 | P4 長時間/BG | P5 通知 | A1 Web閲覧 | A2 UI/PC操作 | A3 メール/メッセージ送信 | A4 会議調整 | A5 取引(返金/注文) | A6 文書作成/コード実行 | I1 連携 (MCP/A2A) | M1 記憶/文脈 | 要確認操作・禁止事項 (S1) | 対象プラン/価格 | 日本提供・日本語 | ステータス/開始日 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Salesforce Agentforce 360** (Coworker, triggered/ambient agents, SDR等) | ✅ ambient agents / Slack経由アラート | ✅ Triggered agents のスケジュール起動 (Summer '26) | ✅ レコード/Platform Event/Data 360シグナル | ⚠️ Long-horizon agents は pilot (GA 2026/11 との報道1件) | ✅ Slack経由 | ? | ? | ✅ SDR Agent が見込み客へメール、Service Agent が顧客応答 (ハイブリッド運用推奨) | ✅ SDR Agent が商談予約 | ⚠️ Flow/Apexのカスタムアクション経由 (未検証) | ⚠️ コンテンツ生成は可、コード実行は未確認 | ✅ MCP (Slack MCP)、Bedrockモデル、Coworkerは270+データソース | ✅ Data 360 | Trust Layer、Trusted URLs許可リスト (SalesBleedで迂回され2026/8/18修正)、Agent Scriptによる決定的制御 | Flex Credits $500/10万cr (≈$0.10/アクション)。User License $5+cr、Add-on $125/$150、Agentforce 1 $550〜。2026/9 Core $195 / Advanced $395 / Max $550 に再編との報道あり (未確認) | ✅ Coworker 日本提供 2026/8/5、Voice日本語GA 2026/8/7 (Kotoba「Koto」)、Agent Script/Builder 2026/2/20。Koaは米国リージョンのみ予定 | Agentforce 360 (DF2025) → DF2026 (9/15–17)。Coworker GA (Help上はBeta表記との報告)、Koa/long-horizon は pilot、Claudeforce は beta。名称「AIforce」 |
| **Slack Slackbot (AI) / Slackforce** | ✅ 保存スキルの実行提案、朝のパイプラインアラート | ? | ? | ? | ✅ | ? | ? | ? | ? (2025発表で会議調整言及・未検証) | ? (Agentforceへ委譲) | ? | ✅ MCP (Slack MCP server 2026/2、Marketplaceアプリ) | ✅ Slack会話+Salesforceデータ | 管理者制御の詳細は未確認 | Business+ / Enterprise+ のみ (Free不可) | ? | Slackbot GA 2026/1。Slackforce GA 2026/10 (公式) / beta (他報道) |
| **ServiceNow AI Agents / Orchestrator / AI specialists / Otto** | ? | ? (Flow経由と推測・未検証) | ✅ 外部エージェントからMCP (Action Fabric) でヘッドレス起動。レコード起動は未検証 | ? | ? | ? | ⚠️ Project Arc (NVIDIA、デスクトップエージェント) は early preview | ? | ? | ? (CRM/財務specialists・未検証) | ⚠️ Build Agent で自然言語からアプリ/エージェント生成 | ✅ MCP server GA、Agent 365 Marketplace (予定)、Control Tower 30連携 | ? (Knowledge Graph等は未検証) | AI Control Tower: エージェント発見 (シャドーAI含む)・ランタイム監視・Traceloop可観測性。外部に公開するのはガバナンス付きワークフローのみ | 非公開・見積制。2026/4〜AIをパッケージ同梱 (Foundation/Advanced/Prime) + assists従量。agentic workflow 25/50/150 assists、超過 $0.20/assist (未確認) | ? (情報なし) | K26: AI specialists 20種 (CRM即時、IT 6月、Security/Risk 6月preview→9月GA予定)。Otto が Now Assist/Moveworks を統合。Flow 2026/10 |
| **Amazon Quick** (旧 Quick Suite: Flows/Automate/Research) | ? | ✅ Quick Flows スケジュール (us-east-1/us-west-2/eu-west-1) | ? | ? | ? | ? (Quick Research・未検証) | ? (Automate UI agent・未検証) | ? | ? | ? | ⚠️ Quick Docs preview 2026/12、Sheets/Slides 2027/1 | ⚠️ 業界別プラグイン/コネクタは preview。MCPは未検証 | ? (Quick Index・未検証) | ? | Professional $20、Enterprise $40 /ユーザー/月 + $250/月インフラ費。Automate は Enterprise限定。Free/Max ($100) tier の報道あり (矛盾) | ⚠️ 東京リージョン提供を示す情報なし | re:Invent 2026 で Docs/Sheets/Slides 発表、Quick for legal preview (2026/11/29)。「Amazon/AWS Quick」に改称 (推定) |
| **Amazon Bedrock AgentCore** (開発基盤) | ⚠️ 開発者が実装 | ⚠️ 開発者が実装 | ⚠️ 開発者が実装 | ⚠️ Runtime上で実行 (上限未検証) | ⚠️ 開発者が実装 | ✅ Browser tool、Web Answer (re:Invent 2026) | ⚠️ ブラウザ操作のみ (Browser) | ⚠️ Gateway経由で実装 | ⚠️ 同左 | ⚠️ AgentCore payments (Stripe/PayPal/Amazon Pay、2026/12発表、ステータス不明) | ✅ Code Interpreter | ✅ Gateway (MCP)、Runtime A2A | ✅ AgentCore Memory | Policy (GA 2026/3、コード外ガードレール)、IAM for Agents (preview)、connections で管理者がアクションを承認、Agent Registry fleet view、Observability | 従量課金 (詳細未取得)。コスト可視化を追加 | ✅ 東京リージョン (2025/10 GA時から)、Policy も東京対応 | GA 2025/10。Policy GA 2026/3。re:Invent 2026 で harness/Runtime v2 等 |
| **AWS DevOps Agent → AWS Ops Agent** | ? | ? | ✅ アラート/チケット起点の調査 (未検証) | ✅ 自律調査 (秒課金) | ? (Slack等・未検証) | ? | ? | ? | ❌ 対象外 | ❌ 対象外 | ⚠️ 緩和計画を作成するが自動修正はしない | ? (未検証: CloudWatch/PagerDuty/ServiceNow等) | ? | 修正適用は人間承認 (緩和計画をエンジニアが承認) | $0.0083/agent-秒 (調査・評価・チャット)、課金開始 2026/4/10。東京で調査20h無料枠の報告 | ✅ 東京 (GA時6リージョン) | preview 2025/12 → GA 2026/3/31 → re:Invent 2026 で「AWS Ops Agent」に改名 (FinOps/ネットワーク機能は主にpreview) |
| **AWS Security Agent** | ? | ? | ✅ PR作成時に自動セキュリティレビュー | ✅ 最大24hのペネトレーションテスト | ? | ⚠️ 対象Webアプリへの攻撃テストのみ | ? | ❌ 対象外 | ❌ 対象外 | ❌ 対象外 | ✅ エクスプロイト (ペイロード/攻撃チェーン) を実行・検証 | ? | ? | 検証範囲設定等は未確認 | $50/task-hour (24h評価で最大$1,200) | ✅ 東京 | preview 2025/12 → GA 2026/3/31 |
| **Kiro autonomous agent / Kiro Bots** | ? | ? | ? | ✅ 非同期・複数リポジトリのタスク | ? | ? | ? | ❌ 対象外 | ❌ 対象外 | ❌ 対象外 | ✅ コード作成 | ? | ? | ? | ? | ? | autonomous agent は preview (2025/12/2〜、GA未確認)。Kiro Web GA 2026/9/1 (1ソース)、Kiro Bots GA 2026/11/5 (報道) |
| **Notion Custom Agents** | ⚠️ 設定済みトリガー内でのみ (自発提案は未確認) | ✅ 日次/週次/月次/年次 (時刻・TZ指定) | ✅ DBページ追加/プロパティ変更、Slackメッセージ/メンション | ✅ バックグラウンド実行 | ⚠️ Slack返信等 | ? | ? | ⚠️ Mailの仕分け/返信下書き (Notion Mail 2026/9/22終了の報道あり)、Slack返信 | ✅ Calendarで空き確認・時間提案 (Team Scheduler) | ? | ✅ Notionページ/DBを作成・更新 | ✅ MCP (Linear/Figma/HubSpot)、Slack、Mail、Calendar | ✅ ワークスペース | 権限・承認・監査は未確認 | Business/Enterprise必須。2026/5/4〜 Notionクレジット $10/1,000cr (繰越なし) | ? (未検証) | 2026/2/24 (Notion 3.3)。無料期間は 2026/5/3 まで |
| **Zoom (AI Companion → Zoom Workplace / ZoomMate Agent Teams)** | ⚠️ 利用者文脈から個別インサイト (プレス表現) | ? | ? | ? | ? | ? | ? | ? | ? (Scheduler・未検証) | ? (CX仮想エージェント・未検証) | ? | ✅ Salesforce/ServiceNow/Slack/Box/Google Drive/OneDrive。MCP (1ソース) | ⚠️ Unified Context Layer (2026/10〜2027Q1展開) | Centralized AI Management/AI Guardrails は 2026/12〜2027Q1予定 (エージェント先行出荷との批判) | Zoomtopia 2026機能は価格未公表。Custom AI Companion add-on は 2026/6/1 販売終了・ZoomMate有償tier (1ソース) | ? | EC26 (2026/3) でカスタムエージェント、Zoomtopia 2026 (2026/10) で ZoomMate Agent Teams 提供中、Live Meeting Agent 2026/10/20発表。AI Companionブランドは 2026/6/24 廃止との報道 (未確認) |
| **Atlassian Rovo agents** | ? | ✅ Automationルール経由 | ✅ Automationルール (Use agent / Use Rovo / Use Jira Coding Agent) | ⚠️ Jira Coding Agent等 (変動クレジット) | ? | ? | ? | ? | ? | ? | ✅ Jira Coding Agent (コード) | ? (Rovo MCP・未検証) | ? (Teamwork Graph・未検証) | 月次クレジット枠 (組織プール)。2026/12/3〜超過課金を執行 | 有償クラウドプランに付属: Jira 25/70/150 cr/ユーザー/月、Collections 250/700/1,500。超過 $0.01/cr、Automation超過 $0.50/1,000 steps、基本エージェント 10cr/回 | ? (未調査) | 2026/12/3 従量課金開始 (2026/9/1 告知) |
| **Workday (Sana / agents / ASOR)** | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️ 給与・会計 autopilot は2027予定 | ? | ⚠️ ASOR をWorkday外システムのアクセス統制へ拡張 (買収契約) | ⚠️ Data Cloud 提供中 (報道) | Agent System of Record でエージェントを登録・統制 | Flex Credits (年間プール。1cr=情報取得、5cr=自律タスク完了。単価は契約次第で公開価格なし)。対象顧客に矛盾 (全顧客 vs UMSA) | ? | Sana Home 提供中。Sana Concierge は EA → GA 2027Q1予定 (Rising 2026) |
| **SAP Joule agents / Joule Studio** | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✅ A2A (Joule Studio、Sapphire 2026報道) | ? | ? | AI Units 0.02 (標準)/0.05 (高度) /アクション、待機時は消費ゼロ。単価非公開、年間プールは12か月で失効。Studio runtime は2026年中無料 (一部)、2027価格未公表 | ? (未検証) | Joule Studio agent builder GA 2026年初。Sapphire 2026 で200+エージェント発表 (1ソース) vs 2026Q1時点で30+提供 |
| **Oracle Fusion AI agents** | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⚠️ FSCRでエージェントが設定を読み取り・実行 | ✅ Fusion Companion を ChatGPT 等から利用 | ? | Agent Studio に可観測性・安全制御 | Companion/Agentic Home は価格未公表 | ? | AI World 2026/10/26: 25 agentic apps (二次情報)、Companion/Agentic Home はGA日未定 |
| **HubSpot Breeze agents** | ✅ Prospecting Agent がアウトリーチ対象リードを推薦 | ? | ✅ Customer Agent が受信会話に自動応答 | ? | ? | ? | ? | ✅ Customer Agent が顧客に返信 | ? | ? | ? | ? | ? (CRMデータ) | ? | HubSpot Credits $0.01。Customer Agent 50cr/解決会話 (2026/4/14〜成果報酬型)、Prospecting 100cr/推薦リード、Data Agent 10cr/回答。月次付与 500/3,000/5,000。Pro/Enterprise必須 | ? | 2026/4/14 成果報酬型に移行。INBOUND→「UNBOUND」改称の報道 (未確認) |
| **Cognition Devin / OpenAI Codex (参考)** | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | 本調査では未調査 (検索予算枯渇) |

### Inferences
- **What the agents broadly can do (できること):** run on schedules and data events (Agentforce, Notion, Rovo via Automation, Quick Flows, AWS Security Agent on PRs); draft and send customer- or prospect-facing messages (Agentforce SDR/Service, HubSpot Customer Agent); propose meeting times or book meetings (Agentforce SDR, Notion Calendar agents); run long investigations or tests (AWS Ops/Security Agent); and act on enterprise data through MCP/A2A (ServiceNow Action Fabric, Slack MCP, AgentCore Gateway, SAP A2A).
- **What is still limited or not possible (できないこと/制限):** general-purpose computer/UI use is preview-only or developer-built (ServiceNow Project Arc, AgentCore Browser). Autonomous production remediation is gated by human approval (AWS Ops Agent). Autonomous payroll and accounting is 2027 (Workday). Some guardrails ship after the agents (Zoom). Koa is US-region-only. Quick has no evidence of a Tokyo region.
- **Japan:** Salesforce (Coworker, Japanese Voice) and AWS (DevOps/Security Agents and AgentCore in Tokyo) have verified 2026 Japan availability. The others were not verified this session.
- **2026 renames to flag:** Salesforce "AIforce" umbrella (Claudeforce/Slackforce/Coworker); ServiceNow "Otto" (unifying Now Assist and Moveworks) and the "AI specialists" naming; AWS DevOps Agent → "AWS Ops Agent" (Dec 2026); Amazon Quick Suite → "Amazon/AWS Quick" (inferred); Zoom AI Companion → Zoom Workplace + "ZoomMate" (single source); HubSpot INBOUND → "UNBOUND" (single source); Notion Mail shutdown (single source).

### Gaps
- Network restrictions blocked primary vendor pages, and the web-search budget ran out. Many "?" cells reflect unverified rather than absent capability. Highest-priority checks for a follow-up pass:
  - Salesforce Winter '27 release notes (Coworker, long-horizon and Slackforce GA status; A1/A2 actions).
  - AWS What's New (Ops Agent rename; Quick regions including Tokyo; AgentCore payments status).
  - ServiceNow Japan (Japanese support; record-triggered agents; BodySnatcher CVE-2025-12420).
  - Atlassian Team '26 (Rovo MCP, Teamwork Graph, Japanese).
  - Zoom newsroom (ZoomMate pricing and rebrand; Japanese).
  - The Notion Mail shutdown and Notion Japanese support.
  - Workday, SAP and HubSpot Japan availability.
  - Devin and Codex enterprise features.
