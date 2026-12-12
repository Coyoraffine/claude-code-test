# Microsoft proactive / agentic AI products (Copilot family): capability inventory as of 2026-12-12

> **Method and limits (read first).** The notes are built from 31 WebSearch result sets run on 2026-12-12. WebFetch was blocked in this session for `news.microsoft.com` and `blogs.windows.com`, so I could not open the Ignite 2026 Book of News or the Edge/Windows blogs in full. Their contents come from search-result summaries and secondary recaps. The session's shared web-search budget ran out mid-research. As a result, **Researcher / Analyst / Agent Mode, Copilot Vision, "Hey Copilot", MCP on Windows, GitHub Copilot details, Dynamics 365, and EU availability were NOT re-verified for 2026.** These are listed under Gaps and should be checked in a follow-up pass. Status words: **announced** = stated by Microsoft, not yet usable; **preview / Frontier** = usable by a limited group; **GA** = generally available; **reported / rumored** = secondary or anonymous-source reporting.

## 1. What changed in 2026: renamed, merged, deprecated and new products

### Takeaway
In 2026 Microsoft moved from chat assistants to always-on, credit-metered agents. Milestones: Copilot Tasks (consumer, Feb), Copilot Checkout (Jan), Copilot Cowork (Frontier Mar, then GA Jun), Agent 365 and E7 (GA May), and Microsoft Scout at Build (Jun), later renamed **Autopilot** and rolled out to Frontier at Ignite (Nov 17). Copilot Mode in Edge was **retired** (May 13). Legacy scheduled prompts in M365 Copilot retire **Dec 31, 2026**. Windows saw a visible **pullback** of Copilot entry points.

### Cited Findings
- **NEW (Jan 8, 2026): Copilot Checkout.** In-chat purchases inside Copilot with PayPal, Shopify and Stripe. — [gHacks](https://www.ghacks.net/2026/01/09/microsoft-and-paypal-launch-copilot-checkout-for-in-chat-purchases/); [PPC Land](https://ppc.land/microsoft-launches-checkout-inside-copilot-as-ai-commerce-battle-intensifies/)
- **NEW (Feb 26, 2026): Copilot Tasks.** Consumer "answers to actions" agent, launched as a research preview for a small group with a waitlist. — [Microsoft Copilot blog](https://www.microsoft.com/en-us/microsoft-copilot/blog/2026/02/26/copilot-tasks-from-answers-to-actions/); [Thurrott](https://www.thurrott.com/a-i/333118/microsoft-brings-agentic-ai-to-its-consumer-chatbot-with-new-copilot-tasks)
- **NEW (Mar 30, 2026): Copilot Cowork.** Launched in the Frontier program; **GA worldwide June 16, 2026**. — [Microsoft 365 blog (Frontier)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/03/30/copilot-cowork-now-available-in-frontier/); [Microsoft 365 blog (GA)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/)
- **GA (May 1, 2026): Agent 365 and Microsoft 365 E7.** — [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft_365blog/microsoft-365-e7-and-agent-365-are-now-generally-available/4516295); [Microsoft Security blog](https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/)
- **RETIRED (May 13, 2026): Copilot Mode in Edge.** Its features moved into standard Edge desktop and, for the first time, Edge mobile. Copilot Actions became **"Browse with Copilot"**, a paid feature for Microsoft 365 Premium subscribers in the US only. — [Microsoft Edge blog (via search summary)](https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/); [WindowsForum](https://windowsforum.com/news/microsoft-retires-edge-copilot-mode-ai-browsing-features-move-into-edge.418221/)
- **GA (May 2026): computer use in Copilot Studio.** — [Copilot Studio "What's new"](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new); [Tech Community](https://techcommunity.microsoft.com/blog/copilot-studio-blog/computer-using-agents-in-microsoft-copilot-studio-are-now-generally-available/4519427)
- **NEW (Build, June 2, 2026): Microsoft Scout.** Presented as the first "Autopilot", an always-on personal agent built on open-source OpenClaw. **RENAMED:** Microsoft's own page now says "Microsoft Scout is now Autopilot". — [Microsoft Copilot blog](https://www.microsoft.com/en-us/copilot/blog/2026/06/02/introducing-microsoft-scout-your-always-on-personal-agent/); [InfoQ](https://www.infoq.com/news/2026/06/microsoft-scout-openclaw-build/)
- **NEW (Build, June 2, 2026): Microsoft Execution Containers (MXC).** OS-enforced sandboxes for agents on Windows and WSL, released as a preview. Later reports say MXC v1.0 went GA on Oct 7, 2026; sources conflict on this. — [Windows Developer Blog](https://blogs.windows.com/windowsdeveloper/2026/06/02/windows-platform-security-for-ai-agents/); [WindowsForum (GA claim)](https://windowsforum.com/news/microsoft-execution-containers-v1-0-goes-ga-windows-11-updates-isolation-modes-and-agent-security.447534/)
- **NEW (Ignite, Nov 17, 2026):** Autopilot began rolling out to Frontier. Also announced: Copilot Today (private preview), Copilot Workspaces ("evolution of Copilot Notebooks", Frontier), Office in Copilot (**GA**), Copilot Code (Frontier, GA planned for December), Copilot Home (status conflicts between sources), and Copilot Managed Runtime (GA). — [VisualSP](https://www.visualsp.com/articles/what-changed-in-microsoft-365-at-ignite-2026-and-which-announced-updates-are-available-now-versus-in-preview/); [Data Studios](https://www.datastudios.org/post/microsoft-copilot-ignite-2026-office-in-copilot-copilot-code-december-autopilot); [Neowin Nov 2026](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/); [Plain Concepts](https://www.plainconcepts.com/microsoft-ignite-2026-recap/)
- **MERGED / RENAMED: Copilot Workspaces.** Described as the "evolution of Copilot Notebooks", a shared space for users, teams and Copilot. — [Neowin Nov 2026](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/)
- **MERGED: Copilot Home** combines Chat and Cowork. **Office in Copilot** brings Word, Excel and PowerPoint editing into the Copilot app. — [HubSite365](https://www.hubsite365.com/en-ww/crm-pages/microsoft-copilot-catch-up-new-features-and-changes-from-ignite-2026.htm)
- **DEPRECATED (Dec 31, 2026): Power Platform-based scheduled prompts in M365 Copilot.** Replaced by native Copilot scheduling under Tasks > Scheduled. — [Microsoft Learn](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts); [MC1550533](https://mc.merill.net/message/MC1550533)
- **REMOVED (mid-Nov to Dec 2026): eight OneDrive-related Copilot actions** in the File Explorer right-click menu. Microsoft calls this "simplifying". — [Windows Latest, Oct 21, 2026](https://www.windowslatest.com/2026/10/21/microsoft-is-now-scaling-back-copilot-in-windows-11-amid-microslop-backlash-pulling-8-ai-actions-from-file-explorer-and-calling-it-simplifying/)
- **NEW CONSUMER TIER: Microsoft 365 Pro**, reported at $99.99/month, above Premium at $19.99/month. **NEW LIMITS:** weekly caps on Cowork (preview) and Code in the consumer Copilot app from Dec 1, 2026 (US and Canada). — [AIPricing.guru](https://www.aipricing.guru/copilot-subscription-pricing/); [Neowin](https://www.neowin.net/news/after-google-anthropic-openai-microsoft-365-subscribers-get-weekly-copilot-usage-limit/)

### Inferences
- The overall direction is (a) agents that run unprompted and on schedules (Tasks, Autopilot, Today, scheduled tasks), (b) metering in **Copilot Credits** instead of flat seats for agentic work, and (c) governance through Agent 365 and Entra Agent ID. Windows has moved the opposite way on visible Copilot UI. It is investing in agent infrastructure (MXC, Windows 365 for Agents) while cutting Copilot buttons.

### Gaps
- I could not open the Ignite 2026 Book of News directly (host blocked), so all Ignite statuses come from secondary recaps. Copilot Home's status is conflicting: "GA / rolling out worldwide" vs "Frontier private preview".

## 2. Consumer Microsoft Copilot app (copilot.microsoft.com, Windows, iOS, Android): memory, connectors, Groups, Mico, plans and usage limits

### Takeaway
The consumer app gained memory, opt-in Google and Microsoft connectors, Groups and Mico in the **October 2025** Fall Release (US-first). Its 2026 agentic additions are Copilot Tasks (preview, §3), Checkout (§4), and Cowork/Code previews for paying Premium/Pro subscribers in the US and Canada, with weekly caps from Dec 1, 2026. I found no verified 2026 source for unprompted "proactive" suggestions in the consumer app.

### Cited Findings
- **Fall Release (late Oct 2025, dated).** About a dozen features rolled out first in the US. Themes: persistence (long-term memory, connectors), sociality (Groups, Imagine) and agency (Edge Actions and Journeys). — [WindowsForum](https://windowsforum.com/news/microsoft-copilot-fall-release-turns-ai-into-a-persistent-collaborative-companion.387095/); [Search Engine Journal](https://www.searchenginejournal.com/microsoft-updates-copilot-with-memory-search-connectors-more/559129/)
- **Connectors (2025):** opt-in links to Gmail, Google Drive, Google Calendar and Google Contacts alongside OneDrive and Outlook. They use OAuth consent and are disabled by default. — [WindowsForum](https://windowsforum.com/threads/microsoft-copilot-fall-update-mico-avatar-memory-groups-and-edge-actions.386121/); [Search Engine Journal](https://www.searchenginejournal.com/microsoft-updates-copilot-with-memory-search-connectors-more/559129/)
- **Memory (2025):** long-term memory is opt-in; users can view, edit or delete remembered items. — [WindowsForum](https://windowsforum.com/threads/copilot-fall-update-shared-groups-persistent-memory-and-edge-actions.386209/)
- **Groups (2025):** shared Copilot conversations for up to 32 participants. **Mico (2025):** optional animated character that reacts during voice conversations. — [WindowsForum](https://windowsforum.com/threads/copilot-fall-update-shared-groups-persistent-memory-and-edge-actions.386209/); [WindowsForum](https://windowsforum.com/threads/microsoft-copilot-fall-update-mico-avatar-memory-groups-and-edge-actions.386121/)
- **Privacy criticism (2025):** cross-account retrieval could surface private data from a linked personal Gmail or Google Drive. — [WindowsForum](https://windowsforum.com/threads/microsoft-copilot-fall-update-mico-avatar-memory-groups-and-edge-actions.386121/)
- **Weekly caps from Dec 1, 2026:** "Cowork (preview) and Code (coming soon) in the Copilot app will have a weekly usage limit for Microsoft 365 Premium and Microsoft 365 Pro subscribers in the United States and Canada." Regular Copilot features and "Everyday Copilot" in M365 apps are not affected. Personal and Family plans are not affected. Pro gets the higher limit. Usage is measured by compute effort, not prompt count, refreshes every 7 days, and is visible under Settings > Usage. — [Neowin](https://www.neowin.net/news/after-google-anthropic-openai-microsoft-365-subscribers-get-weekly-copilot-usage-limit/); [WindowsForum](https://windowsforum.com/news/microsoft-365-premium-and-pro-add-weekly-copilot-cowork-and-code-limits-optional-us-credits.455347/)
- **Consumer Copilot Credits** are an optional **US-only** add-on: one-time, non-refundable, and used only after the weekly limit runs out. Microsoft says "extensive usage" does not mean unlimited, and Copilot Chat limits can fluctuate. — [Neowin](https://www.neowin.net/news/after-google-anthropic-openai-microsoft-365-subscribers-get-weekly-copilot-usage-limit/); [WiseVoter, Dec 5, 2026](https://wisevoter.com/world/us/2026/12/05/microsoft-copilot-usage-limits-paid-credits)
- **Plans and prices (third-party, unverified against Microsoft):** Microsoft 365 Premium at $19.99/month. Microsoft 365 Pro at $99.99/month, monthly billing only, no trial, "highest usage" for Voice, Vision, agentic research and Cowork, plus 5 TB storage (one source says 2 TB). On Family, Premium and Pro only the plan owner gets Copilot. Standalone Copilot Pro ($20) reportedly stopped selling to new customers on Oct 1, 2025, folded into Premium. Cowork, Code, Autopilot and Work IQ APIs bill in Copilot Credits as of Sept 25, 2026. — [AIPricing.guru](https://www.aipricing.guru/copilot-subscription-pricing/); [GeoToolbox](https://geotoolbox.ai/blog/copilot-pricing)
- **Office in Copilot** (Word, Excel and PowerPoint editing built into the Copilot app) is GA as of Ignite and "included with a Copilot subscription". This comes from secondary coverage, and it is unclear whether it applies to consumer plans or only work plans. — [VisualSP](https://www.visualsp.com/articles/what-changed-in-microsoft-365-at-ignite-2026-and-which-announced-updates-are-available-now-versus-in-preview/); [Neowin](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/)
- **Security (2026):** "Reprompt" was a single-click data-exfiltration attack on Copilot through indirect prompt injection (Jan 2026, fixed). "CoSnitch" (CVE-2026-24301, CVSS 8.8) let one click run an attacker prompt in the victim's authenticated Copilot Personal session and exfiltrate data from connected apps through Copilot's URL fetch (reported Aug 2026). — [The Hacker News](https://thehackernews.com/2026/01/researchers-reveal-reprompt-attack.html); [The Hacker News, Aug 2026](https://thehackernews.com/2026/08/microsoft-copilot-personal-flaws-could.html); [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-microsoft-copilot-cosnitch-data-exfiltrati/)

### Inferences
- Connectors widen exposure to prompt injection. CoSnitch shows connected-app data (for example Gmail or Drive) can be exfiltrated. Connector **write** capability (sending Gmail, editing Drive) was not described in any source; treat consumer connectors as primarily **read/search**.
- The consumer agentic tier is effectively paid: Browse with Copilot needs M365 Premium, Cowork needs Premium/Pro, and both are US/Canada-limited.

### Gaps
- No 2026 source found for the consumer "proactive actions" feature (2025 Fall Release, Deep Research preview), "Hey Copilot" wake word, Copilot Vision status, Copilot Daily, or push-notification behavior.
- Whether Groups, Mico, memory and Google connectors are available in Japan or in Japanese is not verified.
- No official Microsoft page was found confirming the Microsoft 365 Pro price or launch date.
- Japanese pricing for Premium/Pro was not found.

## 3. Copilot Tasks (consumer agent, research preview)

### Takeaway
Copilot Tasks is Microsoft's consumer "do it for me" agent. It runs **in the background on its own cloud computer and browser** and supports **one-off, scheduled and recurring tasks**, with approvals at setup. As of the latest sources (May 2026) it was still a **limited research preview with a waitlist**. I found no GA, no pricing and no official Japan launch.

### Cited Findings
- **Launch:** Feb 26, 2026, as a research preview for a small group of users, with a waitlist. Microsoft warns that preview features, usage limits and experiences may change. — [Microsoft Copilot blog](https://www.microsoft.com/en-us/microsoft-copilot/blog/2026/02/26/copilot-tasks-from-answers-to-actions/); [Neowin](https://www.neowin.net/news/microsoft-introduces-copilot-tasks-a-new-way-to-get-things-done-using-ai/)
- **Execution environment:** it operates a web browser and apps in a dedicated cloud environment and processes complex multi-step work in the background. Japanese coverage describes this as "クラウド上の専用環境でウェブブラウザやアプリを操作し、複数のステップからなる複雑な作業をバックグラウンドで自動処理", with a dedicated cloud PC ("自分専用クラウドPC"). — [ビジネス+IT](https://www.sbbit.jp/article/cont1/181619); [ITmedia PC USER, Mar 3, 2026](https://www.itmedia.co.jp/pcuser/articles/2603/03/news056.html); [Hatena blog](https://hasekin28.hatenablog.jp/entry/2026/03/01/014637)
- **Task types:** regular tasks run once immediately; **scheduled tasks** run at a specific time or on a recurring schedule. Microsoft's example is a weekly stock summary emailed to the user. Users can pause, turn off or delete scheduled tasks. — [Microsoft Support: Using Copilot Tasks](https://support.microsoft.com/en-us/microsoft-365-copilot/using-copilot-tasks)
- **Human in the loop:** for scheduled or recurring tasks, "Copilot may ask for required approvals during setup so the task can run unattended in the future". — [Microsoft Support](https://support.microsoft.com/en-us/microsoft-365-copilot/using-copilot-tasks)
- **Example uses:** evening triage of urgent emails; weekly search for apartment listings. A recurring email task can be told to prepare draft replies "without sending anything automatically". — [WindowsForum](https://windowsforum.com/news/microsoft-copilot-tasks-agentic-ai-that-schedules-and-executes-trust-the-risk.420697/)
- **Status conflict:** Guiding Tech says Copilot Actions "has since grown into Copilot Tasks, available to all users who have signed in", but the same article says it is "not yet available to all". A May 2026 article says it is still rolling out through signed-in experiences and recommends starting with reversible tasks. — [Guiding Tech](https://www.guidingtech.com/what-are-microsoft-copilot-tasks-and-how-can-they-be-enabled/); [WindowsForum](https://windowsforum.com/news/microsoft-copilot-tasks-agentic-ai-that-schedules-and-executes-trust-the-risk.420697/)
- **Pricing:** none announced. One commentator speculates it may become paid after the preview, which is speculation only. — [Thurrott](https://www.thurrott.com/a-i/333118/microsoft-brings-agentic-ai-to-its-consumer-chatbot-with-new-copilot-tasks)
- **Japan:** Japanese media covered the launch, but no official Japan availability was found. One unofficial blog says rollout started with English (en-us) and the US, and that Japanese/Japan expansion is "coming soon". This is unverified. — [ITmedia](https://www.itmedia.co.jp/pcuser/articles/2603/03/news056.html); [808hanablog (unofficial)](https://808hanablog.com/about-copilot-tasks)

### Inferences
- Tasks is Microsoft's closest consumer analogue to OpenAI's Operator/Agent and Google's agent mode: a cloud VM with a browser, not control of the user's own PC. Local-PC control belongs to Windows Copilot Actions (§6).
- Recurring email triage implies Tasks can read the user's mailbox through connectors. Whether it can **send** without per-action consent is not documented beyond "approvals during setup".

### Gaps
- My recollection of the launch post is that Copilot asks for consent before meaningful actions "like spending money or sending a message". I could not re-verify this wording in this session; check the [Microsoft blog](https://www.microsoft.com/en-us/microsoft-copilot/blog/2026/02/26/copilot-tasks-from-answers-to-actions/).
- No source found on December 2026 status (still waitlist?), notification behavior, calendar booking, usage caps or EU availability.

## 4. Copilot Checkout / Copilot Merchant Program (consumer purchases)

### Takeaway
Since **Jan 8, 2026**, Copilot can complete purchases **inside the chat** (copilot.com and the mobile app) via PayPal, Shopify and Stripe. The merchant stays merchant of record. It is **US buyers / English-language merchants only**, so it is not usable in Japan.

### Cited Findings
- Microsoft announced it on Jan 8, 2026: shoppers can complete purchases entirely within Copilot without being redirected to merchant sites. — [gHacks](https://www.ghacks.net/2026/01/09/microsoft-and-paypal-launch-copilot-checkout-for-in-chat-purchases/); [PPC Land](https://ppc.land/microsoft-launches-checkout-inside-copilot-as-ai-commerce-battle-intensifies/)
- Scope: Copilot.com and the mobile app, "for English-language merchants selling to US buyers". — [Tru Commerce](https://trucommerce.ai/insights/copilot-shopping-for-brands-complete-guide)
- The merchant remains merchant of record and owns the transaction, customer data and relationship. Shopify merchants are auto-enrolled after an opt-out window; PayPal and Stripe merchants must apply. Microsoft charges no commission or affiliate fee. — [PPC Land](https://ppc.land/microsoft-launches-checkout-inside-copilot-as-ai-commerce-battle-intensifies/); [Tru Commerce](https://trucommerce.ai/insights/copilot-shopping-for-brands-complete-guide)
- Brand Agents (merchant-branded shopping agents) were launched alongside Checkout. — [WindowsForum](https://windowsforum.com/threads/copilot-checkout-microsoft-adds-in-chat-purchases-with-brand-agents.396270/)
- April 2026: UCP-ready product feeds GA in the US; Shopify catalog brought into Copilot; loyalty perks at checkout, with Target as an early partner. — [Tru Commerce](https://trucommerce.ai/insights/copilot-shopping-for-brands-complete-guide)

### Inferences
- Checkout is user-initiated, in-chat commerce. It is **not** an autonomous background purchase agent. No source says Copilot Tasks or Autopilot can buy without the user confirming.

### Gaps
- Confirmation UX (one-tap vs. full review), spending limits, and refund/dispute flow were not found. I found no official December 2026 Merchant Program status page. Japan/EU expansion plans were not found.

## 5. Copilot in Microsoft Edge (Copilot Mode retired May 13, 2026 → Browse with Copilot, Journeys, Study and Learn)

### Takeaway
Copilot Mode no longer exists as a separate mode. Its agentic browsing (formerly "Copilot Actions") is now **Browse with Copilot**: Edge desktop only, **Microsoft 365 Premium, US only, usage limits apply**. **Journeys** (topic cards built from browsing history) is free on desktop in English markets and on mobile in the US.

### Cited Findings
- Microsoft retired Copilot Mode on May 13, 2026; its features now sit in desktop Edge and, for the first time, the Edge mobile app. — [Microsoft Edge blog (via search summary)](https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/); [CloudsPress](https://www.cloudspress.com/microsoft-edges-copilot-mode-explained-what-it-did-why-it-was-retired-and-what-replaced-it/)
- "Copilot Actions, previously available in Limited Preview, is now available as Browse with Copilot on Edge desktop for Microsoft 365 Premium Subscribers in the U.S. only. Usage limits apply." — [Microsoft Edge blog (as quoted in search summary)](https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/); [WindowsForum](https://windowsforum.com/news/microsoft-retires-edge-copilot-mode-ai-browsing-features-move-into-edge.418221/)
- Journeys: desktop Journeys is free in English markets; Journeys on Edge mobile is US-only. It organizes browsing history into topic cards with summaries and next steps. — [Microsoft Edge blog (via search summary)](https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/)
- Study and Learn mode: type "Quiz me on this topic" with a page open. — [Microsoft Edge blog (via search summary)](https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/)
- Existing Copilot Mode users keep priority access to new features through Copilot in Edge Preview. — [WindowsForum](https://windowsforum.com/news/microsoft-retires-edge-copilot-mode-ai-browsing-features-move-into-edge.418221/)
- Unverified claims: some guides say Browse with Copilot "clicks and types on websites for you". No Microsoft source found for those specifics. Some 2026 guides still describe a Copilot Mode toggle, which is outdated. — [CloudsPress](https://www.cloudspress.com/copilot-mode-in-edge-is-gone-how-to-use-copilot-across-tabs-and-webpages-now/); [freakyjolly (outdated)](https://freakyjolly.com/copilot-mode-edge-guide/)
- Sept 2026: an upgraded Copilot new tab page in Edge was listed in Microsoft's monthly notes. — [Microsoft Tech Community, Sept 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--september-2026/4559107)
- Edge has no single master switch to turn off AI; there are six separate switches. — [ProfHLab](https://profhlab.com/how-to-turn-off-ai-in-edge/)

### Inferences
- In Japan: Browse with Copilot is **not available** (US only). Journeys on desktop is limited to "English markets", so a Japanese-language Journeys is very likely unavailable. This is inferred from the market wording.

### Gaps
- No 2026 detail found on what Browse with Copilot may or may not do: logins, payments, form submission, confirmation prompts. The 2025 Actions preview reportedly asked before sensitive steps, but this was not re-verified. Exact usage-limit numbers were not found.

## 6. Copilot on Windows / Windows 11 agentic platform (Copilot Actions on local files, Agent Workspace, MXC, Windows 365 for Agents)

### Takeaway
Local-PC agent control (**Copilot Actions in an Agent Workspace**) has existed since **Nov 17, 2025 as a Windows Insider, opt-in "experimental agentic features"** preview. I found **no 2026 GA**. In 2026 Microsoft **cut visible Copilot entry points** (File Explorer actions removed; reported pause/cancellation of other Copilot UI). At the same time it built agent infrastructure: MXC sandboxes (Build preview; GA claimed Oct 2026), Windows 365 for Agents, and Entra/Defender controls for local agents (Ignite).

### Cited Findings
- **Copilot Actions on local files (Insider, Nov 17, 2025):** Windows Insiders can use Copilot Actions on local files in an Agent Workspace by choosing "Take Action" in the composer and attaching files or folders. — [Windows Insider Blog](https://blogs.windows.com/windows-insider/2025/11/17/copilot-on-windows-copilot-actions-begins-rolling-out-to-windows-insiders/); [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-debuts-copilot-actions-for-agentic-ai-driven-windows-tasks/)
- **Isolation model:** each agent runs in a separate environment with a separate low-privilege agent account. It needs explicit consent to access folders beyond known locations. The workspace is reportedly a Remote Desktop child session, not a VM or Windows Sandbox. — [WindowsForum](https://windowsforum.com/threads/agent-workspace-for-copilot-on-windows-11-ai-actions-in-a-separated-session.391071/); [PC Gamer](https://www.pcgamer.com/software/windows/apparently-windows-11-becoming-agentic-ai-means-letting-the-bots-rummage-through-some-of-your-files/)
- **Default scope / enablement (July 2026, Medium, low authority):** limited by default to Documents, Downloads, Desktop and Pictures. Experimental and opt-in via Settings > System > AI components > Agent tools. Reportedly does not need Copilot+ hardware. When an admin enables the master switch, Windows provisions distinct agent accounts and an Agent Workspace per agent. — [Medium](https://medium.com/@Ella456/i-gave-windows-11s-new-ai-agent-the-keys-to-my-pc-4cb55596366b); [WindowsForum](https://windowsforum.com/threads/agent-workspace-for-copilot-on-windows-11-ai-actions-in-a-separated-session.391071/)
- **2026 pullback, confirmed part:** removal of eight OneDrive-related Copilot actions from the File Explorer context menu starts mid-Nov 2026 and is complete by Dec 2026. Microsoft calls it simplification and does not attribute it to backlash. — [Windows Latest](https://www.windowslatest.com/2026/10/21/microsoft-is-now-scaling-back-copilot-in-windows-11-amid-microslop-backlash-pulling-8-ai-actions-from-file-explorer-and-calling-it-simplifying/); [Wccftech](https://wccftech.com/microsoft-scales-back-copilot-in-windows-11-removing-eight-ai-actions-from-file-explorer-amid-user-backlash/)
- **2026 pullback, reported (anonymous sources, Feb 2026):** work on new Copilot buttons in inbox apps paused. Copilot in Notepad and Paint under review. Planned Copilot notification-center features reportedly cancelled. — [XDA Developers](https://www.xda-developers.com/microsoft-reportedly-backing-down-ai-first-plan/); [Technobezz, Feb 4, 2026](https://www.technobezz.com/news/microsoft-scales-back-ai-features-in-windows-11-after-user-b-2026-02-04-ygax); [MLQ.ai](https://mlq.ai/news/microsoft-rolls-back-copilot-integrations-in-windows-11-notification-center-amid-user-backlash/)
- **MXC (Build, Jun 2, 2026):** a "cross-platform, policy-driven execution layer" for agents on Windows and WSL, in early preview with process and session isolation. It required Windows 11 build 26100+ and WSL2. Micro-VMs, Linux containers and Windows 365 for Agents integration are on the roadmap. Agent 365 integration (Defender, Entra, Intune, Purview) was due in preview in July. — [Windows Developer Blog](https://blogs.windows.com/windowsdeveloper/2026/06/02/windows-platform-security-for-ai-agents/); [Windows Developer Blog (Build)](https://blogs.windows.com/windowsdeveloper/2026/06/02/build-2026-furthering-windows-as-the-trusted-platform-for-development/); [Help Net Security](https://www.helpnetsecurity.com/2026/07/07/microsoft-execution-containers-ai-agents-constraints/); [Cloud Native Now](https://cloudnativenow.com/features/microsoft-introduces-execution-containers-to-keep-ai-agents-in-check/)
- **MXC GA (conflicting):** "MXC v1.0 goes GA" (Oct 7, 2026) vs. a later article saying Intune-managed MXC policy is still private preview and Defender runtime protection is preview. — [WindowsForum (GA)](https://windowsforum.com/news/microsoft-execution-containers-v1-0-goes-ga-windows-11-updates-isolation-modes-and-agent-security.447534/); [WindowsForum (enterprise rollout)](https://windowsforum.com/news/microsofts-enterprise-ai-agent-rollout-plan-for-windows-mxc-intune-and-defender-controls.452732/)
- **OpenClaw on Windows** entered preview through MXC (Build 2026). — [The Neuron](https://www.theneuron.ai/explainer-articles/everything-microsoft-announced-at-microsoft-build-2026-explained/); [DEV Community](https://dev.to/maxmendes91/microsoft-build-2026-windows-wants-to-be-the-operating-system-for-ai-agents-59kl)
- **Windows 365 for Agents (Ignite 2026):** available as a computer-use tool in Copilot Studio's Standard harness; preview in the Microsoft Copilot harness planned for December. — [Plain Concepts](https://www.plainconcepts.com/microsoft-ignite-2026-recap/); [CEO Economy](https://ceoeconomy.com/article/microsoft-ignite-2026-copilot-agents)
- **Local-agent governance (Ignite 2026):** Entra can discover 60 types of locally run agents (including OpenAI Codex, Claude Code, GitHub Copilot CLI) and assign them identities (public preview). Defender for local AI agents is GA. — [Plain Concepts](https://www.plainconcepts.com/microsoft-ignite-2026-recap/)

### Inferences
- For a consumer in Japan on a normal (non-Insider) Windows 11 PC in Dec 2026, Copilot on Windows is primarily chat/voice/vision. Agentic local-file actions remain Insider/experimental. Windows' 2026 agent story is mostly **enterprise infrastructure** for third-party and Microsoft agents (MXC, Windows 365 for Agents, Entra/Defender), not a consumer feature.

### Gaps
- Not re-verified for 2026: native **MCP on Windows / agent connectors** (File Explorer and Settings connectors were announced as previews at Build/Ignite 2025 per my prior knowledge), "Hey Copilot" wake word, Copilot Vision on Windows, Click to Do, Recall status, and Japan/Japanese support for any agentic Windows feature.
- Microsoft's own XPIA (cross-prompt injection) warning for agentic Windows features (late 2025 support doc, per prior knowledge) could not be re-cited.

## 7. Microsoft 365 Copilot core (Copilot Chat, Office in Copilot, scheduled tasks, Workspaces, Copilot Code, Researcher/Analyst), licensing

### Takeaway
M365 Copilot now offers native **scheduled tasks** (P2; 10 active / 50 total per user; legacy Power Platform scheduled prompts end Dec 31, 2026). **Office in Copilot** (GA, Ignite) gives full Word/Excel/PowerPoint editing in the Copilot app. Proactive, autonomous work sits in add-on agents (Cowork §8, Today §9, Autopilot §10) metered in **Copilot Credits ($0.01 each)**. Seat prices: Copilot Business $21 (promo $18 to Dec 31, 2026), Enterprise $30, E7 $99.

### Cited Findings
- **Scheduled tasks (native):** Power Platform-based scheduled prompts "will be retired on December 31, 2026, and will no longer run after that date". Replaced by native scheduling managed in the Copilot app's Tasks > Scheduled view. Users can run, edit, pause, resume or delete schedules, with limits of **10 active and 50 total schedules per user**. Existing schedules do **not** migrate automatically. Affects users with a Microsoft 365 Copilot (premium) license. — [Microsoft Learn: Manage scheduled prompts](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts); [MC1550533](https://mc.merill.net/message/MC1550533); [M365 Admin](https://m365admin.handsontek.net/scheduled-prompts-microsoft-365-copilot-moving-native-copilot-scheduling-tasks-view/)
- **Office in Copilot (GA, Ignite 2026):** full Word, Excel and PowerPoint editing in the Copilot app, included with a Copilot subscription. — [Neowin Nov 2026](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/); [WindowsForum](https://windowsforum.com/news/ignite-2026-office-in-copilot-is-generally-available-today-enters-private-preview.452743/)
- **Microsoft's framing:** "From apps to agentic system of work" (Office at Ignite 2026). — [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/office-at-ignite-2026-from-apps-to-agentic-system-of-work/4572226)
- **Copilot Workspaces:** shared team space, the evolution of Copilot Notebooks, in Frontier. Teams will "soon" be able to bring personal Autopilot agents into a Workspace (not live). — [Neowin](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/); [VisualSP](https://www.visualsp.com/articles/what-changed-in-microsoft-365-at-ignite-2026-and-which-announced-updates-are-available-now-versus-in-preview/)
- **Copilot Code:** Frontier only, on Windows, web, iOS and Android; GA planned for December 2026 per the Book of News (via secondary). — [Data Studios](https://www.datastudios.org/post/microsoft-copilot-ignite-2026-office-in-copilot-copilot-code-december-autopilot); [VisualSP](https://www.visualsp.com/articles/what-changed-in-microsoft-365-at-ignite-2026-and-which-announced-updates-are-available-now-versus-in-preview/)
- **Nov 2026 additions:**
  - SharePoint: Copilot and agents can use 60+ SharePoint operations (public preview).
  - OneNote: Copilot turns notes into Office files and runs tasks across a page, section or notebooks (Frontier).
  - Teams Interpreter: consecutive interpretation mode (public preview).
  - Microsoft 365 Insights Agent for admins.
  — [Neowin](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/); [A Guide to Cloud](https://www.aguidetocloud.com/blog/microsoft-365-copilot-november-2026-updates/); [Microsoft Tech Community, Nov 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--november-2026/4576395)
- **Salesforce in Copilot:** in preview with no GA date, alongside Autopilot, Workspaces and Today. — [ExplainX](https://explainx.ai/blog/microsoft-copilot-autopilot-m365-frontier-rollout-november-2026)
- **Sept 2026:** redesigned Copilot Chat in Teams and Outlook. — [Microsoft Tech Community, Sept 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--september-2026/4559107)
- **Build 2026 (low-quality source):** reportedly "Office 365 Copilot now defaults to Agent Mode". — [AI Rising Trends](https://airisingtrends.com/microsoft-build-2026-agents-project-polaris/)
- **Pricing (secondary, consistent across sources):**
  - Copilot Business: $21/user/month on annual billing, for orgs up to 300 users. Promotional $18 to Dec 31, 2026. Monthly billing $25.20. The price rose from $18, reportedly effective July 1, 2026.
  - Enterprise: $30/user/month.
  - Business Standard / Premium with-Copilot bundles: $23.50 / $32.
  - Since Dec 1, 2026, Copilot Business can be bought without an M365 subscription.
  - Pay-as-you-go Copilot Credits: $0.01 each. Prepaid discounts run from 5% at 300k credits to 20% at 300M. A 25,000-credit pack is $200/month.
  - One source says PAYG is on by default for new reseller-bought Copilot Business licenses from Dec 1, 2026, with a default cap of 4,000 credits/user/month.
  — [Sentra](https://www.sentra.app/articles/microsoft-copilot-pricing); [O365HQ](https://o365hq.com/blog/microsoft-365-copilot-licensing-and-pricing-2026); [Deployment Labs](https://deploymentlabs.ai/articles/microsoft-365-copilot-pricing); [Microsoft Support: Copilot Credits](https://support.microsoft.com/en-us/microsoft-365-copilot/understand-copilot-credits-microsoft-365)
- **M365 E7 ("Frontier Suite"):** $99/user/month, GA May 1, 2026, includes Agent 365. — [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft_365blog/microsoft-365-e7-and-agent-365-are-now-generally-available/4516295); [Stoneridge](https://stoneridgesoftware.com/copilot-cowork-agent-explained-best-practices-cost-availability-which-claude-model/)
- **Security (2026):**
  - SearchLeak (CVE-2026-42824, CVSS 9.1, Varonis, disclosed June 2026): chains parameter-to-prompt injection, an HTML-rendering race and a Bing SSRF to exfiltrate M365 Copilot Enterprise data.
  - CVE-2026-24299: M365 Copilot command injection, CVSS 5.3, patched, no known in-the-wild exploitation.
  — [Kiteworks](https://www.kiteworks.com/cybersecurity-risk-management/microsoft-copilot-searchleak-exfiltration-vulnerability/); [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-m365-copilot-cve-2026-24299-20260505-csa-s/)

### Inferences
- In the core product, email and calendar actions remain **draft/propose-then-approve** (see Today, §9). Fully autonomous actions are channelled into separately licensed, credit-metered agents (Autopilot, Cowork) under admin control.
- No commerce/purchase capability (A5) was found in M365 Copilot.

### Gaps
- **Not re-verified for 2026:**
  - **Researcher** and **Analyst** agents. Per prior knowledge: GA June 2025; Researcher "computer use" in Frontier since late 2025; Analyst runs Python.
  - **Agent Mode in Word/Excel/PowerPoint** and **Office Agent** (Frontier, Sept 2025).
  - Copilot memory in M365.
  - Push notifications.
  - Whether Copilot Chat (free for Entra users) has agentic features.
- Copilot Home's GA status is unresolved (see §1).

## 8. Copilot Cowork (Microsoft 365, long-running multi-step agent)

### Takeaway
Cowork is M365 Copilot's long-running "do the work" agent, running on Anthropic Claude models at GA. It went **GA worldwide June 16, 2026** and needs an M365 Copilot license **plus usage billing in Copilot Credits**. Nov 2026 added parallel multi-model subagents, OneNote/Planner support (edits with user approval), Brand Kit and GCC availability. A consumer preview exists for M365 Premium/Pro in the US and Canada with weekly caps.

### Cited Findings
- Frontier from Mar 30, 2026; GA worldwide June 16, 2026. — [Microsoft 365 blog (Frontier)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/03/30/copilot-cowork-now-available-in-frontier/); [Microsoft 365 blog (GA)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/)
- Requires the Microsoft 365 Copilot User Subscription License; usage billed separately (Copilot Credits, about $0.01 each per third parties). At GA no Frontier enrollment is needed. — [Microsoft 365 blog (GA)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/); [Simon Carter](https://simoncarter.ai/posts/copilot-cowork-is-now-generally-available-what-you-get-on-day-one/); [Stoneridge](https://stoneridgesoftware.com/copilot-cowork-agent-explained-best-practices-cost-availability-which-claude-model/)
- Models at GA: Anthropic models including Opus 4.8 and Sonnet 4.6 (as quoted from Microsoft's blog in a search summary). In Frontier, GPT 5.5 is also available, and Microsoft's own "Cowork 1" model is "coming soon". — [Microsoft 365 blog (GA)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/)
- One blog says Frontier customers had to enable usage-based billing by June 30, 2026 or lose access July 1. — [Stoneridge](https://stoneridgesoftware.com/copilot-cowork-agent-explained-best-practices-cost-availability-which-claude-model/)
- Nov 2026: "Auto" splits work across multiple models with subagents running in parallel. Rolled out to GCC in November; GCC-High in December. — [Microsoft Tech Community, Nov 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--november-2026/4576395)
- OneNote support: Cowork can read notebooks and, where editing is available, update pages **with the user's approval**. Brand Kit support and sales skills in PowerPoint and Cowork were also added. — [Microsoft Learn: What's new in Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/whats-new); [Neowin](https://www.neowin.net/news/here-are-all-the-new-features-microsoft-added-to-copilot-in-november-2026/)
- Scheduled Cowork tasks are described by one low-authority how-to site. — [Coding Lap](https://codinglap.com/how-to-optimize-your-workflow-with-scheduled-copilot-cowork-tasks/)
- **Japan:** Japanese media reported GA; ITmedia headlined that the per-prompt price is about 40% cheaper than competitors (「プロンプト単価は競合比で約4割安価に」). Microsoft's Japanese roadmap lists the GA. One source says Cowork was usable in a Japanese-language environment as of August 2026, enabled by adding the agent from M365 Copilot Chat, and that Microsoft Japan held a briefing in July 2026. That is a single source. — [ITmedia エンタープライズ, Jun 18, 2026](https://www.itmedia.co.jp/enterprise/articles/2606/18/news031.html); [Impress Watch](https://www.watch.impress.co.jp/docs/news/2097692.html); [Microsoft 365 ロードマップ (ja-JP)](https://www.microsoft.com/ja-JP/microsoft-365/roadmap?filters=&searchterms=548520); [netbot.jp](https://www.netbot.jp/copilot-cowork/)
- **Consumer Cowork (preview):** weekly limits apply from Dec 1, 2026 for M365 Premium and Pro subscribers in the US and Canada. Extra usage via US-only Copilot Credits. — [Neowin](https://www.neowin.net/news/after-google-anthropic-openai-microsoft-365-subscribers-get-weekly-copilot-usage-limit/); [AIPricing.guru](https://www.aipricing.guru/copilot-subscription-pricing/)

### Inferences
- Cowork is the main A6 (create docs, slides, sheets) and P4 (long-running) capability in M365. It is user-initiated per task, with approval checkpoints for edits. The unprompted equivalent is Autopilot.

### Gaps
- Not found: whether Cowork can send email or book meetings autonomously; its exact credit cost per task; Japanese-language quality; whether the consumer Cowork preview is available outside the US and Canada.

## 9. Copilot Today (Microsoft 365, proactive briefing and feed)

### Takeaway
Copilot Today is Microsoft's most explicitly **proactive (P1)** work feature. It was announced Nov 17, 2026 and is in **Frontier private preview** in the Copilot app and Outlook. It provides a morning briefing plus a continuously updated feed of **pre-drafted emails, chat replies and scheduling proposals**, all of which require **user review and approval**.

### Cited Findings
- Combines a morning briefing with a continuously updated feed drawing on emails, calendars, Teams conversations, meetings and tasks. Can draft an email response, propose a schedule change, or remind about a forgotten follow-up. — [Neowin](https://www.neowin.net/news/microsofts-new-copilot-today-prepares-your-work-before-you-even-ask/); [WindowsForum](https://windowsforum.com/news/microsoft-copilot-today-enters-private-preview-in-outlook-with-briefings-and-drafts.452744/)
- Microsoft: helps people prioritize "what needs your attention, with email drafts, chat messages, and scheduling proposals already prepared for you to review, refine, and approve". — [Microsoft Tech Community: Office at Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/office-at-ignite-2026-from-apps-to-agentic-system-of-work/4572226)
- Suggestions can be edited, approved or rejected. Frontier private preview in the Copilot app and Outlook. One secondary source says the Today Feed consumes Copilot credits (unverified). — [Neowin](https://www.neowin.net/news/microsofts-new-copilot-today-prepares-your-work-before-you-even-ask/); [ExplainX](https://explainx.ai/blog/microsoft-copilot-today-pages-workspaces-office-ignite-2026)
- Coverage raised data-privacy and attention-management concerns. — [WindowsForum](https://windowsforum.com/news/microsoft-copilot-today-enters-private-preview-in-outlook-with-briefings-and-drafts.452744/)

### Inferences
- Today is "proactive but not autonomous": it prepares work but does not send or schedule without approval.

### Gaps
- Not found: push-notification behavior, region and language limits, GA date, licensing beyond Frontier.

## 10. Autopilot (formerly Microsoft Scout): always-on personal work agent

### Takeaway
Autopilot is Microsoft's flagship **fully proactive, always-on** agent (P1–P4). It watches Teams channels, follows up on emails, runs recurring routines, drafts replies and schedules meetings without per-task prompts. It has its **own Entra Agent ID and a named human manager**, is **off by default**, needs admin enablement, an M365 Copilot license and consumption billing, and is currently **Frontier only**, initially for eligible US customers per early reports.

### Cited Findings
- **Build (Jun 2, 2026):** introduced as "Microsoft Scout", an always-on personal agent and the first "Autopilot", powered by OpenClaw open-source technology. Microsoft's page now states "Microsoft Scout is now Autopilot". — [Microsoft Copilot blog](https://www.microsoft.com/en-us/copilot/blog/2026/06/02/introducing-microsoft-scout-your-always-on-personal-agent/); [InfoQ](https://www.infoq.com/news/2026/06/microsoft-scout-openclaw-build/)
- **Scout at Build (secondary):** like OpenClaw, Scout could run privileged local operations: read/write files, execute shell scripts, automate browser sessions. Access required a GitHub Copilot Business or Enterprise license. One source describes it as a desktop app for Windows and macOS. IT-configured OpenClaw policies enforce human-in-the-loop. — [InfoQ](https://www.infoq.com/news/2026/06/microsoft-scout-openclaw-build/); [4sysops](https://4sysops.com/archives/microsoft-scout-vs-copilot-cowork-vs-openclaw-autopilot-ai-agents-compared/)
- **Ignite (Nov 17, 2026):** Autopilot rolls out in Frontier Public as an "always-on cloud agent". It needs admin enablement, M365 Copilot licensing, and consumption billing. It is **off by default**, and the responsible person must have an M365 Copilot license with consumption billing enabled. — [MC1557730](https://msmessagecenter.com/MC1557730/); [WindowsForum](https://windowsforum.com/news/microsoft-365-copilot-autopilot-rolls-out-to-frontier-always-on-ai-agent-with-entra-id-and-metered-billing.452839/)
- **Capabilities:**
  - Works continuously for one user: watches projects, prepares tasks, manages commitments.
  - Can watch Teams channels, follow up on emails and run recurring work without waiting for a prompt.
  - Drafts replies, schedules meetings and runs routines.
  - A new Autopilot orients itself on the last 30 days of email, meetings, chats and files the user can access, "without sending or changing anything".
  — [Microsoft Autopilot product page](https://www.microsoft.com/en-us/copilot/features/autopilot); [TestingCatalog](https://www.testingcatalog.com/microsoft-launches-autopilot-a-personal-agent-for-copilot/); [ExplainX](https://explainx.ai/blog/microsoft-copilot-autopilot-m365-frontier-rollout-november-2026)
- **Governance:** each Autopilot has its own Microsoft Entra Agent ID and a named manager. Admins see usage and control access via Agent 365. — [Microsoft Autopilot product page](https://www.microsoft.com/en-us/copilot/features/autopilot); [WindowsForum](https://windowsforum.com/news/microsoft-365-copilot-autopilot-rolls-out-to-frontier-always-on-ai-agent-with-entra-id-and-metered-billing.452839/)
- **Region:** early reports say the first rollout is limited to eligible US customers. Usage is measured in Copilot Credits. No GA date. — [VisualSP](https://www.visualsp.com/articles/what-changed-in-microsoft-365-at-ignite-2026-and-which-announced-updates-are-available-now-versus-in-preview/); [ExplainX](https://explainx.ai/blog/microsoft-copilot-autopilot-m365-frontier-rollout-november-2026)

### Inferences
- **Conflict to flag:** the Build-era Scout was described as a local/desktop OpenClaw agent with shell and browser access, tied to a GitHub Copilot license. The Ignite-era Autopilot is described as a cloud agent tied to an M365 Copilot license. The product appears to have been repositioned between June and November 2026; whether local shell/browser control survives in Autopilot is unclear.
- Whether Autopilot can **send** email or **accept** meetings autonomously, or only draft and propose, was not explicit. "Schedules meetings" comes from one secondary source.

### Gaps
- Not found: Japan availability (likely not yet, given the US-first reports), Japanese language support, credit cost per hour or task, notification UX, and the list of actions that require approval.

## 11. Copilot Studio autonomous agents (event triggers, computer use, Windows 365 for Agents)

### Takeaway
Copilot Studio is the most complete P2/P3/P4/A1/A2 platform. Its **event and recurrence triggers** were GA from Mar 2025, it can use connectors for email and calendar, and **computer use (web and desktop app control) has been GA since May 2026**. Windows 365 for Agents provides managed cloud PCs for computer use. Usage is billed in Copilot Credits.

### Cited Findings
- Computer use GA: "lets your agents automate web and desktop apps by controlling browsers and desktop applications on behalf of users". — [Copilot Studio "What's new"](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new); [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/copilot-studio-blog/computer-using-agents-in-microsoft-copilot-studio-are-now-generally-available/4519427)
- A third party dates the computer-use GA to May 13, 2026 across all commercial Power Platform geographies. Sovereign clouds (GCC, GCC High, DoD) were not in the initial GA. — [ChatForest](https://chatforest.com/reviews/microsoft-copilot-studio-computer-use-ga-enterprise-agents-may-2026/); [WindowsForum](https://windowsforum.com/news/copilot-studio-computer-use-agents-go-ga-enterprise-automation-for-windows-workflows.419648/)
- Event-triggered autonomous agents: GA Mar 24, 2025 (release plan). A newer "What's new" entry (dated Oct 2026, preview) says "Add triggers to run your agent autonomously when an event happens in a connected service, such as a new SharePoint item, an incoming email, or a scheduled time". The two dates conflict, possibly an expansion. — [Microsoft Learn release plan](https://learn.microsoft.com/en-us/power-platform/release-plan/2024wave2/microsoft-copilot-studio/create-automated-copilots-triggered-events); [Copilot Studio "What's new"](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)
- Trigger types include SharePoint, OneDrive, Planner, Dataverse and recurrence. Event triggers authenticate **only with the agent maker's credentials**. Triggers require generative orchestration. — [Classmethod](https://dev.classmethod.jp/en/articles/copilot-studio-templates-triggers-multiagent/); [BabyBots](https://www.babybots.ai/blog/copilot-studio-capabilities-2026)
- Ignite 2026: Copilot SDK 2.0; "Agents and Workflows in Copilot Managed Runtime" (build Copilot Studio agents locally, publish with the CLI); Copilot Managed Runtime GA; Windows 365 for Agents as a computer-use tool in the Standard harness. — [Plain Concepts](https://www.plainconcepts.com/microsoft-ignite-2026-recap/); [Power Platform Engineer](https://powerplatformengineer.com/microsoft-ignite-2026-announcements-guide/)
- Security: CVE-2026-21520 ("ShareLeak", Capsule Security). Copilot Studio concatenated form input directly with system instructions. Patched in January 2026, but researchers say data still exfiltrated in their testing. — [VentureBeat](https://venturebeat.com/security/microsoft-salesforce-copilot-agentforce-prompt-injection-cve-agent-remediation-playbook)
- Billing: Copilot Credits at $0.01 PAYG, or prepaid packs (25,000 credits for $200/month). — [Sentra](https://www.sentra.app/articles/microsoft-copilot-pricing); [BabyBots cost guide](https://www.babybots.ai/guides/microsoft-ai-agent-cost-copilot-studio-credits-agent-365-2026)

### Inferences
- Sending email and booking calendars (A3/A4) are done via the standard Office 365 Outlook and other Power Platform connectors; this is standard platform capability, not re-verified in this session. Purchases (A5) are possible only if the maker wires up a commerce or computer-use flow, which is not a built-in feature.
- "All commercial Power Platform geographies" implies the Japan geography is included for computer use. This is inferred, not confirmed.

### Gaps
- Not re-verified for 2026: MCP support details, Japanese-language support for computer use, and current credit rates for computer-use steps.

## 12. Agent 365 and agent governance (control plane, not an acting agent)

### Takeaway
Agent 365 became **GA May 1, 2026** at **$15/user/month** standalone, or included in M365 E7 at $99. It is the registry, identity, security and observability plane that sets admin controls (S1) for Autopilot and other agents. It does not itself perform tasks.

### Cited Findings
- GA May 1, 2026. Standalone price $15/user/month, also included in M365 E7. Licensed per user who manages, sponsors or uses agents, not per agent. — [Microsoft Security blog](https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/); [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft_365blog/microsoft-365-e7-and-agent-365-are-now-generally-available/4516295)
- Third-party claims, unverified: requires E5 or Business Premium with Defender/Purview underneath; a preview charge of 100 Copilot Credits per agent per month for agents with their own M365 account. — [SAM Expert](https://samexpert.com/agent-365/); [LicenseQ](https://licenseq.com/agent-365-licensing/)
- Ignite 2026: Agent 365 cost tracking (preview); Entra discovery of 60 local agent types (preview); Defender for local AI agents (GA). — [Plain Concepts](https://www.plainconcepts.com/microsoft-ignite-2026-recap/)

### Inferences
- For the comparison table, Agent 365 belongs in the S1 (admin controls) column for Microsoft's agent offerings rather than as its own capability row.

### Gaps
- Japan pricing and availability not found.

## 13. GitHub Copilot coding agent / GitHub Copilot app (brief)

### Takeaway
At Build 2026 GitHub launched a **native GitHub Copilot desktop app** for agentic development (Windows, macOS, Linux). At Ignite 2026, GitHub Copilot agents gained **Azure DevOps repo** support (public preview). Other 2026 coding-agent details were not verified in this session.

### Cited Findings
- Build 2026: "GitHub Copilot app — a native desktop app (Windows / macOS / Linux) for agentic dev". — [The Neuron](https://www.theneuron.ai/explainer-articles/everything-microsoft-announced-at-microsoft-build-2026-explained/)
- Ignite 2026: GitHub Copilot agents work with Azure DevOps repositories (public preview). — [Plain Concepts](https://www.plainconcepts.com/microsoft-ignite-2026-recap/)
- Security: RoguePilot (Orca Security, Feb 2026, GitHub Copilot exploited for repository takeover) and CamoLeak (private source-code leak) are cited in a prompt-injection survey. — [arXiv PIAtlas](https://arxiv.org/pdf/2610.24999)
- A pricing roundup headline references a "GitHub Max $100" tier (unverified). — [AI Business Weekly](https://aibusinessweekly.net/p/copilot-pricing)

### Gaps
- Not re-verified, from prior knowledge (2025): the coding agent is assigned via issues, runs in a GitHub Actions environment, opens draft PRs for human review, and is available on Copilot Pro, Pro+, Business and Enterprise. Current 2026 plan prices and the "Max" tier need confirmation.

## 14. Dynamics 365 autonomous agents (brief)

### Takeaway
No 2026 information was gathered (search budget exhausted).

### Cited Findings
- None found in this session.

### Gaps
- Prior knowledge only, unverified: Dynamics 365 autonomous agents (for example Sales Qualification, Supplier Communications, Customer Intent/Knowledge Management) were announced Oct 2024 with previews through 2025, built on Copilot Studio triggers. 2026 status, pricing and Japan availability are unknown.

## 15. Cross-cutting: security, prompt injection (XPIA) and privacy controls

### Takeaway
2026 brought a steady stream of Copilot prompt-injection and exfiltration CVEs across consumer Copilot (Reprompt, CoSnitch), M365 Copilot (SearchLeak, CVE-2026-24299) and Copilot Studio (ShareLeak). Microsoft's mitigations are architectural: separate agent identities (Entra Agent ID), OS sandboxes (MXC, Agent Workspace), approval steps (Tasks setup approvals, Today review, Cowork edit approval) and admin off-switches (Autopilot off by default).

### Cited Findings
- Reprompt (Jan 2026): single-click exfiltration from Copilot via indirect prompt injection, fixed. A later write-up says a March 2026 variant chained the q= parameter injection with a double-request method that bypassed per-message safeguards. — [The Hacker News](https://thehackernews.com/2026/01/researchers-reveal-reprompt-attack.html)
- CoSnitch, CVE-2026-24301 (Copilot Personal, CVSS 8.8). — [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-microsoft-copilot-cosnitch-data-exfiltrati/); [The Hacker News](https://thehackernews.com/2026/08/microsoft-copilot-personal-flaws-could.html)
- SearchLeak, CVE-2026-42824 (M365 Copilot, CVSS 9.1, June 2026). — [Kiteworks](https://www.kiteworks.com/cybersecurity-risk-management/microsoft-copilot-searchleak-exfiltration-vulnerability/); [Penligent](https://www.penligent.ai/hackinglabs/microsoft-365-copilot-searchleak/)
- CVE-2026-24299 (M365 Copilot command injection, CVSS 5.3). — [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-m365-copilot-cve-2026-24299-20260505-csa-s/)
- ShareLeak, CVE-2026-21520 (Copilot Studio). — [VentureBeat](https://venturebeat.com/security/microsoft-salesforce-copilot-agentforce-prompt-injection-cve-agent-remediation-playbook)
- Windows agentic features: a secondary outlet reports Microsoft acknowledged they are a "security nightmare to maintain". I could not verify this against a Microsoft statement. — [XDA Developers](https://www.xda-developers.com/microsoft-reportedly-backing-down-ai-first-plan/)
- CVE numbers come from secondary reporting; NVD/MSRC entries were not checked. — (caveat from the search summary)

### Gaps
- No independent hands-on reliability benchmarks for Copilot Tasks, Browse with Copilot, Cowork or Autopilot were found.

## 16. Cross-cutting: Japan availability, Japanese language, EU

### Takeaway
Most **consumer agentic** features are **US-only or English-market-only** as of Dec 2026: Copilot Checkout (US buyers), Browse with Copilot (US Premium), Journeys (desktop English markets, mobile US), consumer Copilot Credits (US), Cowork consumer preview caps (US/Canada), and Copilot Tasks (no official Japan date). **Enterprise** Cowork is GA worldwide and reportedly usable in Japanese. Autopilot's first rollout is US-first. EU status was not found.

### Cited Findings
- Checkout: US buyers, English-language merchants. — [Tru Commerce](https://trucommerce.ai/insights/copilot-shopping-for-brands-complete-guide)
- Browse with Copilot: US only. Journeys: desktop English markets, mobile US. — [Microsoft Edge blog (via search summary)](https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/)
- Consumer Cowork/Code limits: US and Canada. Consumer credits: US-only. — [Neowin](https://www.neowin.net/news/after-google-anthropic-openai-microsoft-365-subscribers-get-weekly-copilot-usage-limit/)
- Copilot Tasks: no official Japan info; an unofficial blog says en-US first with Japan "coming soon". — [808hanablog](https://808hanablog.com/about-copilot-tasks); [ITmedia](https://www.itmedia.co.jp/pcuser/articles/2603/03/news056.html)
- Copilot Cowork: GA worldwide June 16, 2026; Japanese-language environment usable by Aug 2026 (single source). — [Microsoft 365 blog](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/); [netbot.jp](https://www.netbot.jp/copilot-cowork/); [licensecounter.jp](https://licensecounter.jp/microsoft365/blog/2026/06/copilotcowork.html)
- Autopilot: first rollout limited to eligible US customers (early reports). — [VisualSP](https://www.visualsp.com/articles/what-changed-in-microsoft-365-at-ignite-2026-and-which-announced-updates-are-available-now-versus-in-preview/)
- 2025 Fall Release consumer features were US-first. — [WindowsForum](https://windowsforum.com/news/microsoft-copilot-fall-release-turns-ai-into-a-persistent-collaborative-companion.387095/)

### Inferences
- For a Japanese consumer in Dec 2026, Microsoft's consumer proactive/agentic functions are largely **not available**: no Checkout, no Browse with Copilot, likely no Tasks or Journeys. The basic Copilot app, chat and (presumably) memory are usable. For Japanese enterprises: M365 Copilot, scheduled tasks, Cowork and Copilot Studio (triggers, computer use) are usable. Autopilot and Today are Frontier/US-first previews.

### Gaps
- No primary-source Japanese availability matrix was found for consumer memory, connectors, Groups, Mico, Vision or "Hey Copilot". No EU exclusion information was found for any product. Japanese pricing for Microsoft 365 Premium/Pro and Copilot Business was not found.

## 17. Summary table (as of 2026-12-12)

**Legend:**
- ✅ = available
- ⚠️ = limited (preview / Frontier / plan- or region-restricted; reason in cell)
- ❌ = not possible / not offered
- ? = unknown or not verified in this session
- — = not applicable (governance product)

**Columns:**
- P1 = unprompted suggestions; P2 = user-defined schedules; P3 = event triggers; P4 = background / long-running; P5 = push notifications
- A1 = web/browser control; A2 = desktop app control; A3 = send messages; A4 = calendar; A5 = purchases; A6 = create files / run code
- I1 = integrations; M1 = memory

| Product | P1 | P2 | P3 | P4 | P5 | A1 | A2 | A3 | A4 | A5 | A6 | I1 | M1 | 要確認操作・禁止事項 (S1) | 対象プラン/価格 | 日本提供・日本語 | ステータス/開始日 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Microsoft Copilot app (consumer)**: chat, memory, connectors, Groups, Mico | ? (2025 "proactive actions" preview not re-verified) | ⚠️ only via Copilot Tasks (preview) | ? | ⚠️ via Tasks / Cowork preview | ? | ⚠️ via Tasks (cloud browser) and Edge Browse (US Premium) | ❌ on the user's PC (Windows Insider only) | ⚠️ via Tasks with approval | ? | ⚠️ Copilot Checkout (US) | ⚠️ Cowork/Code preview (Premium/Pro, US/CA); Office in Copilot (plan scope unclear) | ⚠️ Outlook, OneDrive, Gmail, Google Drive/Calendar/Contacts; opt-in OAuth, off by default; read-oriented (2025) | ✅ opt-in long-term memory, viewable/editable/deletable (2025) | Connectors off by default. Weekly caps on Cowork/Code from 2026-12-01; usage "not unlimited". CVEs: Reprompt (Jan), CoSnitch CVE-2026-24301 (Aug) | Free; M365 Personal/Family; Premium $19.99/mo; Pro $99.99/mo (third-party); US-only add-on credits | App usable in Japan (presumed); 2025 features US-first; Japan status of Groups/Mico/connectors ? | App GA; Fall Release 2025-10; weekly limits 2026-12-01 |
| **Copilot Tasks** (consumer) | ? | ⚠️ one-off, scheduled and recurring (preview) | ⚠️ periodic checks (e.g. evening email triage); true event triggers ? | ⚠️ background on own cloud PC/browser | ? | ⚠️ cloud browser | ⚠️ apps inside its cloud environment only (not the user's PC) | ⚠️ can be told draft-only; consent before sending (recalled, re-verify) | ? | ⚠️ consent before spending (recalled, re-verify) | ⚠️ e.g. weekly summaries/reports | ? (email triage implies mailbox access) | ? | Approvals at setup for unattended runs; pause, stop or delete schedules; recommended to start with reversible tasks | Preview via waitlist; price not announced | No official Japan info; unofficial: en-US first | Research preview 2026-02-26; no GA found (latest source May 2026) |
| **Copilot Checkout / Merchant Program** | ❌ | ❌ | ❌ | ❌ | ? | ❌ (in-chat) | ❌ | ❌ | ❌ | ⚠️ in-chat purchase via PayPal/Shopify/Stripe; US buyers, English-language merchants | ❌ | ⚠️ merchant feeds (UCP, Shopify catalog) | ? | User-initiated in chat; merchant is merchant of record; no MS commission; confirmation details ? | Free to shoppers; Shopify auto-enrolled (opt-out); PayPal/Stripe apply | ❌ (US only) | Launched 2026-01-08; Apr 2026 UCP feeds GA (US), loyalty perks |
| **Copilot in Edge** (Copilot Mode retired): Browse with Copilot, Journeys | ⚠️ Journeys topic cards with next steps (desktop English markets; mobile US) | ? | ? | ? | ? | ⚠️ Browse with Copilot: Edge desktop, M365 Premium, US only, usage limits | ❌ (browser only) | ? | ? | ? (not documented for 2026) | ❌ | ⚠️ multi-tab context | ⚠️ browsing history for Journeys | Usage limits; site-level sensitive-action rules not documented for 2026; six separate AI switches, no master switch | Journeys free; Browse requires M365 Premium ($19.99/mo) | ❌ Browse (US only); Journeys likely not in Japanese (English markets) | Copilot Mode retired 2026-05-13; features moved into Edge desktop and mobile |
| **Copilot on Windows / Windows agentic** (Copilot Actions in Agent Workspace, MXC, W365 for Agents) | ❌ (planned Copilot notification features reportedly cancelled) | ? | ? | ⚠️ agent runs in a separate Agent Workspace session (Insider) | ? | ? | ⚠️ Insider / experimental only; MXC for third-party agents | ? | ? | ? | ⚠️ operations on local files (Insider) | ? (MCP / agent connectors not re-verified) | ? | Opt-in "Agent tools" toggle; admin master switch; separate low-privilege agent account; consent for folders beyond known folders; MXC OS sandbox; Entra and Defender for local agents | Windows 11 (no Copilot+ required, per low-authority source); MXC/W365 for Agents are enterprise | ? (Japanese support for agentic features not verified) | Insider since 2025-11-17; no GA found; 8 File Explorer Copilot actions removed Nov–Dec 2026; MXC preview 2026-06, GA 2026-10-07 (conflicting) |
| **Microsoft 365 Copilot core** (Chat, Office in Copilot, scheduled tasks, Workspaces, Code) | ⚠️ via Copilot Today (Frontier private preview) | ✅ native scheduled tasks (10 active / 50 total per user); legacy scheduled prompts end 2026-12-31 | ⚠️ via Copilot Studio agents / Autopilot | ⚠️ via Cowork / Autopilot | ? | ? (Researcher computer use not re-verified) | ❌ in chat (use Copilot Studio) | ⚠️ draft/propose, user approves | ⚠️ propose (Today) | ❌ / none found | ✅ Office in Copilot GA (full Word/Excel/PowerPoint editing); Copilot Code (Frontier, GA planned Dec) | ✅ Microsoft Graph / Work IQ; 60+ SharePoint ops (preview); Salesforce in Copilot (preview) | ? | Admin-controlled; credits off until admin policy (one source says PAYG on by default for new reseller Business licenses from 12-01, 4,000-credit cap); CVEs: SearchLeak CVE-2026-42824, CVE-2026-24299 | Business $21 (promo $18 to 2026-12-31, ≤300 users); Enterprise $30; E7 $99; credits $0.01 | Japanese supported for M365 Copilot (prior knowledge; not re-verified) | GA; Office in Copilot GA 2026-11-17; Workspaces Frontier |
| **Copilot Cowork** (M365) | ❌ (user-initiated) | ⚠️ scheduled Cowork tasks (low-authority source) | ? | ✅ long-running, parallel multi-model subagents | ? | ? | ? | ? | ? | ❌ / none found | ✅ Office docs, Brand Kit, PowerPoint sales skills | ✅ M365 data incl. OneNote and Planner | ? | OneNote page edits need user approval; credit metering; Frontier billing deadline 2026-06-30 | M365 Copilot license plus Copilot Credits; consumer preview on Premium/Pro (US/CA, weekly caps) | ✅ GA worldwide; Japanese environment usable per one source (Aug 2026); consumer preview ❌ in Japan (US/CA) | Frontier 2026-03-30; GA 2026-06-16; GCC 2026-11; GCC-High 2026-12 |
| **Copilot Today** (M365) | ⚠️ core feature: briefing and feed (Frontier private preview) | ⚠️ morning briefing | ⚠️ continuously updated from email, calendar, Teams, meetings, tasks | ⚠️ | ? | ❌ | ❌ | ⚠️ pre-drafted emails/chats, sent only on approval | ⚠️ scheduling proposals, applied only on approval | ❌ | ❌ | ✅ M365 data | ? | Every suggestion is edited, approved or rejected by the user; privacy and attention concerns raised | Frontier; feed reportedly consumes credits | ? | Announced 2026-11-17; private preview in Copilot app and Outlook |
| **Autopilot** (formerly Microsoft Scout) | ⚠️ acts without prompts (Frontier) | ⚠️ recurring work/routines | ⚠️ watches Teams channels, follows up on emails | ⚠️ always-on cloud agent | ? | ⚠️ Build-era Scout automated browsers (secondary) | ⚠️ Build-era Scout ran local file and shell operations; Ignite version is a cloud agent (conflict) | ⚠️ drafts replies (autonomous sending not confirmed) | ⚠️ "schedules meetings" (secondary) | ? | ? | ✅ Work IQ / M365 | ⚠️ orients on the last 30 days of mail, meetings, chats and files | Off by default; admin enablement; own Entra Agent ID and named manager; governed in Agent 365; onboarding sends or changes nothing | M365 Copilot license plus consumption billing (credits); Build-era Scout needed GitHub Copilot Business/Enterprise | ❌ / ⚠️ first rollout US-first (early reports); Japanese ? | Announced 2026-06-02 (Build, as Scout); Frontier Public from 2026-11-17; no GA date |
| **Copilot Studio autonomous agents** (+ Windows 365 for Agents) | ⚠️ maker-designed | ✅ recurrence trigger | ✅ event triggers (SharePoint, OneDrive, Planner, Dataverse, email) | ✅ | ? | ✅ computer use (GA) | ✅ computer use on desktop apps (GA); W365 for Agents cloud PCs | ⚠️ via Outlook/Power Platform connectors (not re-verified) | ⚠️ via connectors (not re-verified) | ? (only if maker builds it) | ? | ✅ Power Platform connectors; MCP (not re-verified for 2026) | ? | Triggers run with the maker's credentials; generative orchestration required; computer use not in GCC/GCC High/DoD at GA; ShareLeak CVE-2026-21520 | Copilot Credits $0.01 PAYG; 25k-credit pack $200/mo | ⚠️ computer-use GA in all commercial geographies (implies Japan; inferred) | Triggers GA 2025-03-24; computer use GA 2026-05 (05-13 per third party); Oct 2026 trigger preview entry (conflict) |
| **Agent 365** (governance) | — | — | — | — | — | — | — | — | — | — | — | ✅ Entra, Defender, Purview, Intune integration | — | Registry, Agent IDs, policy, cost tracking (preview); Entra discovery of 60 local agent types (preview); Defender for local AI agents (GA) | $15/user/mo standalone; included in E7 ($99) | ? | GA 2026-05-01 |
| **GitHub Copilot coding agent / app** | ❌ | ? | ? (issue-assignment trigger, prior knowledge) | ? (background runs, prior knowledge) | ? | ? | ❌ | ❌ | ❌ | ❌ | ✅ writes code and PRs; desktop app (Win/Mac/Linux) | ⚠️ Azure DevOps repos (preview, Ignite 2026); MCP ? | ? | Human PR review (prior knowledge); RoguePilot and CamoLeak research | ? (2026 prices not verified; "Max $100" tier unverified) | ? | GitHub Copilot app announced at Build 2026-06; Azure DevOps preview 2026-11 |
| **Dynamics 365 autonomous agents** | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | Not researched (search budget exhausted) |
