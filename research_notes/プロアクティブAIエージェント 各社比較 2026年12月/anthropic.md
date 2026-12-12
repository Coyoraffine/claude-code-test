# Anthropic (Claude): proactive and agentic products, capability inventory as of 2026-12-12

Scope note: these notes cover every Anthropic product that acts proactively (without a fresh prompt each time) or autonomously for a user, as of 2026-12-12. Most findings come from Anthropic primary sources: claude.com/changelog, support.claude.com, claude.com/docs, code.claude.com/docs, platform.claude.com release notes, and anthropic.com/news. Research conditions, so the report writer can weigh the evidence:
- The shared web-search budget ran out partway through the research.
- Several third-party hosts could not be reached from this session: venturebeat.com and luminous-core.net failed DNS resolution.
- As a result, independent and press sources are thin. Most press items below come from search-result summaries, not fetched articles, and are labelled "secondary".

---

## Q0. Product landscape: what exists, and what was renamed, merged, retired or launched in 2026

### Takeaway
Anthropic's agent line-up changed a lot in 2026.
- **New: Claude Duet**, a standalone proactive agent app. It entered research preview on 2026-10-21 and left preview on 2026-12-10.
- **New: Claude Tag**, which replaces the old "Claude in Slack" app. Beta began 2026-06-23 and it reached GA on 2026-12-08.
- **Merged: Claude Cowork and chat** now form one "unified Claude" conversation. Since 2026-10-06, new Pro, Max and Ultra Cowork tasks run in the cloud.
- **Retired: Dispatch**, retired in December 2026.
- **Renamed:** Claude Code "routines" are now "scheduled tasks".
- **Also new:** an **Ultra** plan ($200/mo), **Claude Ship** (GitHub PR agents), and **Claude for Outlook/Word** alongside Excel and PowerPoint.

### Cited Findings
- **Claude Duet (NEW 2026).** Research preview announced 2026-10-21 for US Pro and Max users via a waitlist. It is "a new app where Claude works as a proactive agent" — [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet); [Claude on X (preview)](https://x.com/claudeai/status/2112984664256241837)
- **Duet left research preview on 2026-12-10.** It is now on Pro, Max, Ultra and Team, in 150+ countries, with no waitlist — [Changelog: Claude Duet is out of research preview](https://claude.com/changelog/claude-duet-out-of-research-preview); [Claude on X](https://x.com/claudeai/status/2131090969177334183); [SiliconANGLE, 2026-12-10 (secondary)](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/)
- **Claude Tag (NEW 2026; replaces Claude in Slack).** Announced 2026-06-23 as a beta for Team and Enterprise. "Claude Tag replaces the existing Claude in Slack app," and admins could opt in to migrate within 30 days — [Introducing Claude Tag](https://www.anthropic.com/news/introducing-claude-tag)
- **Claude Tag GA on 2026-12-08** for Team and Enterprise — [Changelog: Claude Tag GA](https://claude.com/changelog/claude-tag-in-slack-is-generally-available)
- **Old per-user Slack app retired.** "The earlier per-user Claude in Slack app… is retired." In workspaces not connected to Claude Tag, @Claude replies that the workspace isn't set up — [Slack integration docs](https://claude.com/docs/connectors/slack/index)
- **Cowork merged with chat ("unified Claude").** "Chat and Claude Cowork share a single conversation." This applies to Pro, Max and Ultra on web, desktop and mobile, and to Team and Enterprise where "Chat and Cowork unified" is on. On Pro, Max and Ultra "you can't switch back" — [Cowork overview docs](https://claude.com/docs/cowork/overview). The Cowork page says Cowork is "now part of Claude" and is "rolling out to Pro, Max, and Ultra" — [Cowork page](https://claude.com/blog/cowork-research-preview)
- **Cowork moved to the cloud.** "Starting October 6, 2026, new Pro, Max, and Ultra tasks run in the cloud." The "Only on your computer" option was removed — [Help: Use Claude Cowork on web, desktop and mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)
- **Dispatch retired (DEPRECATED, Dec 2026).** "Dispatch in Claude Cowork is now retired." The changelog entry is dated 2026-12-11. Dispatch messages can no longer be sent, and Dispatch-created scheduled tasks no longer run on the user's computer — [Changelog: Dispatch retired](https://claude.com/changelog/dispatch-is-now-retired)
- **What Dispatch was, and what replaces it.** Dispatch was "a limited beta feature that let you message Claude from your phone and have it work on your computer." The replacements are Projects (beta) and Cowork in the cloud, and "Projects and Cowork don't match Dispatch feature for feature" — [Help: Dispatch](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork)
- **Dispatch retirement start date.** Secondary sources say the staged retirement began 2026-12-07 — [enjoy.dev (secondary)](https://enjoy.dev/blog/claude-dispatch-retired-december-7/)
- **Claude Code "routines" renamed "scheduled tasks".** "Create scheduled tasks, formerly routines, that run in the cloud on a schedule, on API calls, or on GitHub events." The feature is still in research preview — [Claude Code docs: scheduled tasks](https://code.claude.com/docs/en/routines)
- **Claude Ship (NEW).** "A set of agents that help get your team's GitHub pull requests ready to merge": Code Review, PR Steward and Claude Approvals, on Team and Enterprise — [Claude Ship docs](https://code.claude.com/docs/en/claude-ship)
- **Claude for M365.** Add-ins for "Excel, PowerPoint, Word, and Outlook." Outlook and Excel are marked "generally available" — [Claude for M365 overview](https://claude.com/docs/office-agents/overview); [Outlook](https://claude.com/docs/office-agents/outlook); [Excel](https://claude.com/docs/office-agents/excel)
- **Ultra plan.** Listed at $200/mo with "No 5-hour limit, 10x weekly." Max is listed at $100 — [Pricing](https://claude.com/pricing)
- **Other December 2026 launches** — [Changelog](https://claude.com/changelog):
  - Explore page for shared artifacts (beta, 2026-12-09)
  - Security Center GA (2026-12-09)
  - Microsoft 365 connector write tools switching on by default (from 2026-12-09)
  - Intuit QuickBooks plugin (2026-12-08)
  - Unified claude.com/changelog (2026-12-10)
- **Unverified aggregator item.** "Claude for Apple Watch" (2026-12-01) appears only in an aggregator. It was not verified in primary sources — [claudaily (aggregator)](https://www.claudaily.com/news/claude-ai-updates-december-2026)
- **Models in 2026 (API release notes)** — [Platform release notes](https://platform.claude.com/docs/en/release-notes/overview):
  - Opus 4.7 (2026-04-16)
  - Opus 4.8 (2026-05-28)
  - Fable 5 and Mythos 5 (2026-06-09; Mythos for Project Glasswing participants only)
  - Sonnet 5 (06-30)
  - Opus 5 (07-24)
  - Fable 5.1 and Mythos 5.1 (09-01)
  - Opus 5.5 (09-22)
  - Sonnet 5.5 (09-28)
  - Haiku 5.5 (10-07)
  - Fable 5.2 and Mythos 5.2 (11-09; Mythos for verified orgs only)
  - Claude Mythos Preview, a gated research preview for Project Glasswing, was announced 2026-04-07.

### Inferences
- In late 2026, Anthropic's consumer agent strategy splits in two:
  - **Duet** is the "comes to you first" proactive assistant. It is the only product marketed as proactive by default for individuals.
  - **Unified Claude (chat + Cowork)** is the "you ask, it works long tasks in the cloud" agent.
- For teams, **Claude Tag** in Slack is the proactive and ambient product.
- Dispatch's retirement and the move of Cowork to the cloud suggest Anthropic is consolidating background execution into cloud sessions instead of the user's local machine.

### Gaps
- The original Cowork launch date was not verified in this session. The earliest dated item on the Cowork page is 2026-02-24. My prior knowledge (unverified here) puts it at a January 2026 research preview.
- The Dispatch launch date was not found.
- The launch date of the Ultra plan was not found. It is also not verified whether Ultra replaced the former "Max 20x" tier.
- The launch date of Claude Code routines (now scheduled tasks) was not verified.

---

## Q1. Proactive triggers (P1–P5) per product

### Takeaway
- **Duet** is the only Anthropic product with unprompted briefings by default (P1). It sends a morning brief and a midday check-in, and polls connected apps "every few hours."
- **Claude Tag** offers opt-in "ambient" behaviour, Slack routines and pull request subscriptions.
- **Claude Code** has the richest event triggers (P3): GitHub events, an HTTP API endpoint, PR auto-fix, and Channels.
- **Cowork/unified Claude** and **Claude in Chrome** offer user-defined schedules (P2) but no event triggers.
- **Background execution (P4) is now cloud-based** for Duet, Cowork, Claude Code on the web, and Tag.

### Cited Findings
**Claude Duet**
- P1:
  - It sends "a morning brief summarizing your day and top priorities" and "checks connected apps every few hours." It also "follows up on stalled threads" and "can suggest plugins" — [Help: Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
  - The product page gives the timings: a morning brief "around 8:30 AM" and a midday check-in "around 1:50 PM." The check-in flags time-sensitive items "even when you weren't tagged" — [Duet product page](https://claude.com/product/claude-duet)
- P2: It "can set reminders and recurring routines, such as weekly task lists." Routines "run on their own" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- P3 (limited): Duet "checks your accounts at set intervals, so it may not see urgent items right away." This is polling, not real-time event triggers — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- P4: It "keeps working after you close the app, in its own cloud environment." It has "its own virtual machine and browser, so it doesn't need your laptop or phone to be on" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet); [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet)
- P5: It "posts in your main thread when a task is done or needs a decision." The Tasks tab highlights items that need input — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

**Unified Claude / Cowork**
- P2: "Scheduled tasks are available on all paid plans (Pro, Max, Ultra, Team, and Enterprise)." Frequencies are "hourly, daily, weekly, on weekdays, or manually." Scheduled tasks run in the cloud "even if your computer is asleep or Claude Desktop is closed" — [Cowork scheduled tasks docs](https://claude.com/docs/cowork/scheduled-tasks)
- P1: No unprompted briefings are documented. A "daily briefing" is a scheduled task the user creates — [Cowork scheduled tasks docs](https://claude.com/docs/cowork/scheduled-tasks)
- P3: The docs describe only "on a schedule or on demand." No event triggers were found — [Cowork scheduled tasks docs](https://claude.com/docs/cowork/scheduled-tasks)
- P4: "Close your laptop and Claude keeps going." Each cloud environment is "stopped when it's idle and expires 30 days after it was created." Tasks that use local files or apps need Claude Desktop open — [Help: Cowork on web/desktop/mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile); [Cowork safety docs](https://claude.com/docs/cowork/safety)
- P5: "You get a phone notification when Claude finishes a task or needs your input" — [Help: Cowork on web/desktop/mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)
- Since 2026-12-08 (Desktop v18.57950.1), "a permission request with no answer is declined after two hours" in scheduled Cowork tasks. Before that, the task waited until the user answered — [Claude Desktop changelog](https://claude.com/docs/cowork/changelog)

**Claude in Chrome**
- P2: "Recurring tasks, set via the clock icon in the panel" (daily, weekly, monthly or annually). Saved "Shortcuts" can also be scheduled — [Help: Get started with Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome)
- P1 (limited) and P4: the help page lists "background workflows" and "contextual suggestions" — [Help: Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome). The product page says "start a workflow and move on while Claude completes it" — [claude.com/chrome](https://claude.com/chrome)

**Claude Code**
- P2 and P3: cloud scheduled tasks support three trigger types:
  - **Schedule:** "run on a recurring cadence like hourly, nightly, or weekly, or once at a specific future time"
  - **API:** "HTTP POST to the task's own endpoint with a bearer token"
  - **GitHub:** "repository events such as pull requests or releases"

  Plans: Pro, Max, Ultra, Team and Enterprise. Status: research preview — [Claude Code scheduled tasks](https://code.claude.com/docs/en/routines)
- Limits on cloud scheduled tasks — [Claude Code scheduled tasks](https://code.claude.com/docs/en/routines):
  - "Expressions that run more often than once per hour are rejected."
  - 100 scheduled runs per hour per account.
  - 30 "Run now"/API fires per hour per task.
  - "GitHub webhook events are subject to per-task and per-account hourly caps."
- Local options also exist — [Compare scheduling options](https://code.claude.com/docs/en/scheduled-tasks):
  - Desktop scheduled tasks.
  - `/loop`: 1-minute minimum; recurring tasks "expire 30 days after creation", up from 7 days before v2.1.330.
- P3 for pull requests: with Auto-fix, "Claude receives GitHub events for the PR including new review comments and CI check failures" and pushes fixes. It cannot react to merge conflicts on its own, because "GitHub does not emit a webhook" for them — [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)
- P3 for running sessions: Channels "push messages, alerts, and webhooks into your Claude Code session from an MCP server," for example from Telegram, Discord or CI. Channels run on the user's machine (CLI) — [Platforms](https://code.claude.com/docs/en/platforms); [Channels](https://code.claude.com/docs/en/channels)
- P4: web sessions suit "work that should continue when you're offline" and "continue after you disconnect" — [Platforms](https://code.claude.com/docs/en/platforms)
- P5: "When Remote Control is active, Claude can send push notifications to your phone when a long-running task finishes or when it needs a decision" — [Claude Code on mobile](https://code.claude.com/docs/en/mobile)
- Claude Ship agents trigger automatically on PRs:
  - Code Review "reviews every PR automatically."
  - PR Steward "works on failing checks, merge conflicts, and review comments… It pushes commits."

  Both are for Team and Enterprise — [Claude Ship](https://code.claude.com/docs/en/claude-ship); [Platforms](https://code.claude.com/docs/en/platforms)

**Claude Tag (Slack)**
- P1:
  - "When 'ambient' behavior is enabled, Claude proactively flags relevant information from its channels and connected tools" and "follows up on threads or tasks that have gone quiet." It "can schedule tasks for itself and pursue a project autonomously over hours or days" — [Introducing Claude Tag](https://www.anthropic.com/news/introducing-claude-tag)
  - There is a "Respond automatically" channel mode. In it, Claude stops reading untagged messages after about 100 messages without posting, until someone mentions it again — [How Claude Tag works](https://claude.com/docs/claude-tag/concepts/how-it-works)
- P2: routines (scheduled jobs). "You can schedule a job to run at most once an hour." Schedules run in UTC — [Claude Tag: Set up routines](https://claude.com/docs/claude-tag/users/proactivity)
- P3 (limited):
  - "Watch channels" and "Follow a pull request." A subscription "is the one way Claude reacts to GitHub events." "You can't set up a routine from Slack that fires on other repository events, such as every new pull request."
  - Alert watching is done by scheduled checks, for example "every two hours."

  — [Claude Tag: Set up routines](https://claude.com/docs/claude-tag/users/proactivity)
- P5: Claude "doesn't message people directly." It does send a "completion or failure notice to whoever set up the routine" when their Slack is linked to their Claude account — [Claude Tag: Set up routines](https://claude.com/docs/claude-tag/users/proactivity)

**Developer platform**
- Claude Managed Agents has:
  - Webhooks that cover "agent, deployment, and deployment run lifecycle (… a failed scheduled run)"
  - "Scheduled deployments" on Claude Platform on AWS (2026-10-14)
  - Async tools (2026-12-09, beta)

  — [Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)

### Inferences
- Event triggers on email or calendar (for example "on new email") do not exist as a user-configurable feature in any consumer product. Duet approximates them by polling every few hours. Only Claude Code has true webhook-style triggers (GitHub, an HTTP API, Channels).
- The one-hour minimum interval is a consistent design constraint across cloud schedules (Claude Code cloud tasks and Claude Tag routines).

### Gaps
- No documented maximum run length was found for a single cloud Cowork or Duet task. The Cowork help article says it doesn't cover "How long tasks can run". Only the 30-day environment expiry was found.
- Duet push notification behaviour (mobile OS notifications vs in-app only) is not explicitly documented.
- A mechanism for Chrome scheduled tasks when the browser is closed was not verified.

---

## Q2. Autonomous actions (A1–A6) per product

### Takeaway
- **Browsing (A1):** Duet has a cloud browser and can hand off to the user's Chrome. Cowork has a built-in browser plus Claude in Chrome. Claude Code also connects to Chrome.
- **Desktop control (A2):** available in Cowork (Pro, Max and Ultra; beta on Team and Enterprise), the Claude Code CLI and Desktop (macOS), and Duet's opt-in Mac computer use. There is no phone-app control.
- **Email (A3) and calendar (A4):** possible through the Gmail, Google Calendar and Microsoft 365 connectors. In Auto mode they can act without asking.
- **Purchases (A5):** only Duet offers a purchase flow (US-only Link by Stripe or Shop Pay one-time cards, approval always required). Trading securities and bank transfers are blocked outright.
- **Files and code (A6):** universal.

### Cited Findings
**Claude Duet**
- A1: it can "browse websites in a cloud browser, and you can take control to finish steps" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). "With your permission, it can switch to your Chrome browser and navigate sites you're signed into" — [Duet product page](https://claude.com/product/claude-duet)
- A2: "Mac computer use: Opt-in," with read-only access to user-selected files — [Duet waitlist lifted](https://claude.com/resources/articles/claude-duet-waitlist-lifted). "The Mac app can use allowed apps and read allowed folders" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- A3 and A4 — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet):
  - It can "send emails from connected accounts, with your approval."
  - It can "add calendar events. Events with no guests may be added without asking."
  - "No phone calls or text messages."
- A5 — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet); [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security):
  - It can "make purchases you approve, using a one-time card limited to the approved amount (US only, Pro/Max/Ultra)."
  - The card "is limited to a specific merchant and amount," and the user approves in the Link app.
- A5 (weakness): "Personal errands, such as booking tickets, are weaker than work tasks" — [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet)
- A6: it produces "research briefs, financial models, slide decks, and dashboards, shown in the Make tab." It can work on projects, Claude Code sessions and Cowork tasks — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

**Unified Claude / Cowork**
- A1: "Claude can open sites, read pages, click, and fill in forms, using the browser built into Claude Desktop or your own Chrome browser through Claude in Chrome" — [Cowork overview docs](https://claude.com/docs/cowork/overview). The built-in browser launched on 2026-08-26 — [Cowork page](https://claude.com/blog/cowork-research-preview)
- A2 — [Cowork overview docs](https://claude.com/docs/cowork/overview); [Help: Cowork on web/desktop/mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile):
  - "On Pro, Max, and Ultra plans, Claude can use apps on your computer directly by clicking, typing, and navigating your screen."
  - "On Team and Enterprise plans, computer use is in beta for some organizations."
  - Access from web or mobile requires the desktop app.
- A6: Cowork "can create documents, spreadsheets with working formulas, and presentations you can open in PowerPoint." It can also produce Claude Design, Claude Slides and Claude Docs outputs — [Cowork overview docs](https://claude.com/docs/cowork/overview)
- A3 and A4 via connectors — [Gmail connector](https://claude.com/docs/connectors/google/gmail); [Google Calendar connector](https://claude.com/docs/connectors/google/calendar):
  - Gmail can "draft, send, reply to, forward, and label email… move it to Trash, or mark it as spam."
  - Google Calendar can "add, change, or delete events for you and respond to invitations."
  - "In some settings, such as Auto, Claude can send and change email without asking you first."

**Claude in Chrome**
- A1: Claude "can read, click, type, navigate, and fill forms on the current page." It can work across grouped tabs and has site-specific navigation for Slack, Google Calendar, Gmail, Google Docs and GitHub — [Help: Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome)
- A5: "Claude waits for you before purchases, financial actions, and anything that can't be undone" — [claude.com/chrome](https://claude.com/chrome)

**Claude Code**
- A1: the Chrome integration "controls your browser with your logged-in sessions."
- A2: computer use "on macOS with a supported plan" (CLI and Desktop).
- A6: it runs shell commands, edits code and opens PRs.

— [Claude Code platforms](https://code.claude.com/docs/en/platforms)
- A3 (through connectors): actions by scheduled tasks "appear as you… Slack messages, Linear tickets, or other connector actions use your linked accounts" — [Claude Code scheduled tasks](https://code.claude.com/docs/en/routines)

**Claude Tag**
- A6 and code: it can "reproduce a bug and open a pull request, turn a decision thread into a doc." It runs "in an ephemeral sandbox, not on your computer" — [Claude Tag overview](https://claude.com/docs/claude-tag/overview)

**Claude for M365**
- A3 (draft only): Outlook drafts replies "landed unsent in Outlook's compose pane."
- A4 (draft only): Outlook can "find meeting times across attendees and draft invites into Outlook's native appointment form."

— [Claude for Outlook](https://claude.com/docs/office-agents/outlook)
- A6: Excel can "read and write cells, formulas, formatting, pivot tables, and charts." PowerPoint generates slides from templates. Word supports redlines and tracked changes — [Claude for M365 overview](https://claude.com/docs/office-agents/overview)

**Developer API**
- The computer use tool reached GA on the Claude API on 2026-08-19 as `computer_toolset_20260801`. A new browser use tool (`browser_toolset_20260801`) launched the same day — [Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)

### Inferences
- **Phone-app control:** no Anthropic product controls apps on a phone. Mobile apps are only a remote client for cloud and desktop sessions.
- **Booking and reservations:** these can only be done by browsing. Duet is the only product with a payment rail, and it is US-only.

### Gaps
- Whether Claude Tag's sandbox can browse arbitrary websites was not verified. Docs mention "allowed hosts" for connections only.
- Computer use OS support inside Cowork (macOS vs Windows) was not confirmed. The support article 14128542 was not fetched.

---

## Q3. Integrations and connectors (I1)

### Takeaway
All products share one MCP-based Connectors Directory: verified and community connectors, plus custom remote MCP by URL. The Google (Gmail, Calendar, Drive) and Microsoft 365 connectors are on every plan, Free included, and offer both read and write. Duet advertises 15,000+ connectors and plugins and adds commerce partners. Claude Tag uses admin-configured, channel-scoped connections plus optional personal connectors.

### Cited Findings
- **One catalog.** The Connectors directory is "one catalog for claude.ai, Claude Desktop, mobile, Claude Code, and Cowork." Users can "add a connector that isn't in the directory… by its URL or as a local desktop extension" — [claude.com/docs index](https://claude.com/docs/llms.txt); [Connectors directory](https://claude.com/docs/connectors/directory)
- **Gmail** (every plan, Free through Enterprise): search, read, draft, send, reply, forward, label, trash and mark as spam. On Team and Enterprise, an Owner must enable it first — [Gmail connector](https://claude.com/docs/connectors/google/gmail)
- **Google Calendar** (every plan): read availability, add, change or delete events, and respond to invites — [Google Calendar connector](https://claude.com/docs/connectors/google/calendar)
- **Microsoft 365** (every plan) — [Microsoft 365 connector](https://claude.com/docs/connectors/microsoft/365):

  | Service | Read and search | Write (if the org allows write actions) |
  |---|---|---|
  | SharePoint / OneDrive | Search and analyze documents | Create, update, move and delete files |
  | Outlook | Search email, find meeting times | Send mail; create, update and delete events; send invitations |
  | Teams Chat | Read channel and chat discussions | "Send chat and channel messages" |
  | Teams Calendar | Meeting info and transcripts (transcripts need admin enablement) | None |

  Personal Microsoft accounts get Outlook and OneDrive on Free, Pro, Max and Ultra.
- **Microsoft 365 write tools on by default.** From 2026-12-09, M365 write tools that were off by default "gradually turn on for connectors first added before November 9, set to Always ask" — [Changelog](https://claude.com/changelog/microsoft-365-write-tools-turning-on)
- **Slack.** The Slack connector lets claude.ai "search your workspace's channels, direct messages, and files." Claude Tag is the in-Slack agent — [Slack integration](https://claude.com/docs/connectors/slack/index)
- **Duet connectors and partners:**
  - It works with "Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, and Calendly" plus partners Stripe (invoices), Link by Stripe and Shop Pay (purchases).
  - "Slack has limited features in Duet."
  - Sites without a connector go through the cloud browser.

  — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
  - It claims "15,000+ tools via connectors" (Microsoft 365, Notion, Granola, Linear, Salesforce, HubSpot, Canva, Vercel, Asana, Google Workspace) — [Duet product page](https://claude.com/product/claude-duet)
- **Claude Tag connections.** It "starts with no access of its own to your external systems." Admins connect services per Slack, per workspace or per channel. Members can allow their "personal connectors" for their own requests. The Claude GitHub App grants repositories — [Claude Tag overview](https://claude.com/docs/claude-tag/overview)
- **Workload Authorization Grant** (beta, 2026-12-08) gives "each agent in Claude Tag its own short-lived credential for your systems instead of a shared API key" — [Changelog](https://claude.com/changelog)
- **Claude Code** connects to MCP servers, GitHub Actions, GitLab CI/CD, Chrome and Claude Tag — [Claude Code platforms](https://code.claude.com/docs/en/platforms)
- **Google Docs, Sheets and Slides** have a separate integration ("Use Claude in Google Docs, Sheets, and Slides") — [Claude for M365 overview](https://claude.com/docs/office-agents/overview)

### Inferences
- **Read vs write:** write actions are broadly available but governed by per-tool permissions (Always allow, Needs approval, Always ask, Blocked). Read-only is never the only mode.

### Gaps
- The exact connector list and features for Google Docs, Sheets and Slides were not fetched.

---

## Q4. Memory and personalization (M1)

### Takeaway
Memory is on by default for Free, Pro, Max and Ultra. It is topic-based, with per-project memory, sensitive topics excluded by default, and import and export. Duet and cloud Cowork share account memory. Claude Tag uses channel- and workspace-scoped memory. Claude Code uses CLAUDE.md plus "auto memory."

### Cited Findings
- **Defaults** — [Help: Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context):
  - Memory is "on by default for Free, Pro, Max, and Ultra" across web, desktop and mobile.
  - On Team and Enterprise, Owners control it. Organizations created on or after 2026-10-31 start with memory on.
- **How it works** — [Help: Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context):
  - Memory is saved "as individual topics during chats."
  - Background review (Pro, Max and Ultra) merges duplicates.
  - Each project has its own memory.
  - Import and export with other AI assistants is experimental.
- **Sensitive data** — [Help: Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context):
  - Sensitive topics (health, politics, religion) are excluded by default, with opt-in.
  - Memory never saves "government ID numbers, criminal history, financial account numbers, and immigration status."
- **Controls:** Incognito chats are not saved to memory and are available on all plans. Users can pause or reset memory. Chat search is paid-only and also controls Duet's access to past chats — [Help: Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Cowork:** "Memory is shared with cloud Cowork sessions. Local Cowork sessions don't use it" — [Help: Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- **Duet** "also uses memory from your Claude account." "Disconnecting an app does not erase what Claude Duet already learned from it." Users approve before it learns their writing style — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security); [Duet waitlist lifted](https://claude.com/resources/articles/claude-duet-waitlist-lifted)
- **Claude Tag:** "memories stay scoped to its channels (… a sales setup doesn't share memories with an engineering setup)." It builds context by following channels — [Introducing Claude Tag](https://www.anthropic.com/news/introducing-claude-tag)
- **Claude Code:** CLAUDE.md or AGENTS.md files plus "auto memory" — [Claude Code docs index](https://code.claude.com/docs/llms.txt)
- **Claude for Outlook** drafts replies "in your voice if you let Claude learn it" — [Claude for Outlook](https://claude.com/docs/office-agents/outlook)

### Inferences
- Memory is the connective tissue across products: account memory feeds chat, Cowork cloud and Duet. That is why Duet "requires little setup."

### Gaps
- None material.

---

## Q5. Human-in-the-loop, hard limits, blocked categories, usage caps (S1)

### Takeaway
Anthropic relies on several layers of control:
- **An "Auto" mode classifier** that checks actions against the user's intent.
- **Per-tool connector permissions.**
- **Mandatory approval for payments, deletion and sensitive sends in Duet.**
- **Hard blocks:** no securities trading, bank transfers or access to others' accounts in Duet. Some site categories are blocked in Chrome.

Scheduled and background runs are the weak point. Anthropic itself says Duet routines "won't always ask first." Cowork scheduled tasks auto-decline unanswered approvals after two hours. Usage limits apply everywhere.

### Cited Findings
**Duet**
- Before "sending a potentially sensitive message, paying, or deleting anything," Duet "shows the action, destination, and full content… and waits for approval" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- Steps that cannot be covered by "don't ask again" rules: "paying or sending money, deleting an order, and creating an account" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- Duet "always asks before paying, even in routines or with a rule in place" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- Never done, even if approved: "Trading securities; banking actions such as moving money between accounts; accessing someone else's account" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- Never shared: "sign-in credentials, full card and bank account numbers, and government ID numbers" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- Not available: "No phone calls or text messages… no Personal Finance" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- Background runs: "Routines that run while you're away have the same off-limits actions but won't always ask first" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- Approval design: "The approval check is designed to sit outside the model, so content the agent reads can't answer the approval card" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- Identification: Duet "identifies itself with a distinct User-Agent header and publishes its IP addresses. Some websites chose to block it" — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)

**Cowork / unified Claude**
- **Two modes** — [Cowork safety docs](https://claude.com/docs/cowork/safety):
  - Auto: "automated safety checks run before it takes most actions."
  - Manual: "asks before using new tools or opening new sites."
  - Auto is the usual default on Pro, Max, Ultra and Team. Manual is the default on Enterprise.
- **Per-tool permission matrix** (Always allow, Needs approval, Always ask, Blocked). "Always ask" makes Claude ask "before each use of that tool… in every mode" — [Cowork safety docs](https://claude.com/docs/cowork/safety)
- **Scheduled tasks:** "Don't schedule tasks that access sensitive files, send messages on your behalf, make purchases, or take other actions that are difficult to undo." Some scheduled tasks can run in "Skip all approvals," where "nothing checks them automatically" — [Cowork scheduled tasks docs](https://claude.com/docs/cowork/scheduled-tasks)
- **Deletion:** Claude "asks before permanently deleting files in folders you've connected. That protection doesn't cover computer use" — [Cowork overview docs](https://claude.com/docs/cowork/overview)
- **Computer use:** "Computer use has no sandbox between Claude and what's on your screen… block sensitive apps such as banking and healthcare portals" — [Cowork safety docs](https://claude.com/docs/cowork/safety)
- **Sensitive input:** the built-in browser and Chrome are "designed not to see passwords in password fields, credit card information, one-time codes" — [Cowork safety docs](https://claude.com/docs/cowork/safety)
- **Saved logins:** in the built-in browser, sign-ins persist "for future Cowork sessions". Cookie import labels "banking, email, and sign-in providers" — [Built-in browser docs](https://claude.com/docs/cowork/built-in-browser)

**Claude in Chrome**
- **2025 rules (blog, dated):**
  - Claude "asks before high-risk actions such as publishing, purchasing, or sharing personal data."
  - Blocked categories: "financial services, adult content, and pirated content."
  - Prompt-injection attack success fell from 23.6% to 11.2% with mitigations. The browser-specific challenge set fell from 35.7% to 0%.

  — [Piloting Claude in Chrome (2025 post with later updates)](https://claude.com/blog/claude-for-chrome)
- **Current product page:** "waits for you before purchases, financial actions, and anything that can't be undone." Banking, health records and password management are listed as recommended avoidance, not enforced blocks. Injection protections "aren't foolproof" — [claude.com/chrome](https://claude.com/chrome)
- **Conflict:** third-party guides disagree on whether financial sites are blocked outright or "ask for permission," and report a server-side block list (for example Amazon and Reddit) that can change at any time. These are unverified — [AIToolsReview (secondary)](https://aitoolsreview.co.uk/insights/claude-in-chrome); [its-tahir.com (secondary)](https://www.its-tahir.com/blog/claude-in-chrome-site-not-allowed)
- **Admin controls:** Team and Enterprise admins can set allowlists and blocklists — [Help: Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome)

**Claude Code**
- Cloud scheduled runs start in auto mode, where "a classifier model allows or blocks actions." Runs still stop for ask-rule matches and repeated blocks — [Claude Code scheduled tasks](https://code.claude.com/docs/en/routines)
- "You can't select Bypass permissions from the app" (mobile) — [Claude Code on mobile](https://code.claude.com/docs/en/mobile)
- Auto-fix warning: Claude "can reply on your behalf, which can trigger" comment-triggered automation such as Atlantis — [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)
- PR Steward "is designed not to approve or merge pull requests." With Claude Approvals and auto-merge, "a change can merge without anyone acting" — [Claude Ship](https://code.claude.com/docs/en/claude-ship)

**Claude Tag**
- Channel jobs never post into "a different channel that's private or externally shared, or into a DM… and [Claude] doesn't message people directly" — [Claude Tag routines](https://claude.com/docs/claude-tag/users/proactivity)
- Credentials "aren't placed in that sandbox"; requests leave through Agent Proxy — [Claude Tag security](https://claude.com/docs/claude-tag/concepts/security-and-data)
- Not available to organizations with ZDR, CMEK or the HIPAA configuration, because Claude Tag stores channel memory and transcripts — [Claude Tag security](https://claude.com/docs/claude-tag/concepts/security-and-data); [Claude Tag setup](https://claude.com/docs/claude-tag/admins/setup-overview)
- Admins set org-wide and per-channel spend limits and can see an activity log — [Introducing Claude Tag](https://www.anthropic.com/news/introducing-claude-tag)

**Usage caps**
- Plan multipliers: Free is limited; Pro is 1x; Max is 5x; Ultra has "No 5-hour limit, 10x weekly"; Team Premium is 5x Standard — [Pricing](https://claude.com/pricing)
- Duet "uses your plan's five-hour and weekly limits. Background work (morning brief and check-ins) counts toward the weekly limit only." When limits are hit, briefs and check-ins pause — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- New cyber safeguards and a Usage Policy update on cryptanalysis (2026-12-08) — [Changelog](https://claude.com/changelog)

### Inferences
- Duet is the most conservative product on irreversible actions, with hard blocks and mandatory payment approval.
- Cowork's "Skip all approvals" for scheduled tasks and the connectors' Auto mode, where email can be sent without asking, are the most permissive settings. Comparison tables should note that the defaults (Auto) can send email without confirmation unless the user sets "Always ask".

### Gaps
- No current, official, exhaustive blocked-category list for Claude in Chrome was found. The help page lists none; the 2025 blog lists three examples.
- No usage-cap figures in absolute terms (messages or tokens) are published.

---

## Q6. Availability: plans, prices, platforms, status, Japan and Japanese

### Takeaway
- **Prices (USD):** Free $0; Pro $20 ($17/mo annual); Max $100; Ultra $200; Team Standard $25 and Premium $125 per seat monthly ($20 and $100 annual); Enterprise $20/seat/mo plus usage at API rates, minimum 20 seats.
- **Free plan:** has memory and connectors, but not Cowork, Duet, Claude Code, Chrome, scheduled tasks or Research.
- **Japan:** Claude is available. Duet's country list includes Japan, and Japanese press reports Japan was added around 2026-11-25/26. Duet purchases are US-only. Duet is excluded in the EEA, UK and Switzerland.

### Cited Findings
- **Plans and prices.** The feature table shows Duet ✅ on Pro, Max, Ultra and Team and "Private beta" on Enterprise; Claude Code and Chrome on all paid plans; Claude Tag on Team and Enterprise; Research on Pro and above; memory and connectors on all plans; scheduled tasks on Pro, Max and Ultra (paid). "Prices and plans may change" — [Pricing](https://claude.com/pricing)
- **Duet:**
  - Plans: "Pro, Max, Ultra, and Team plans in supported countries, at no additional cost". Enterprise is a private beta by request. Free is not available.
  - Team: "turns on by default for supported countries on December 17, 2026, unless an owner chooses otherwise."
  - Platforms: iPhone, Android and Mac apps, plus the web at claude.ai/duet. Windows is not mentioned.

  — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- **Duet regions:** "Not yet available for plans billed in the UK, Switzerland, or the EEA" — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet); [Changelog](https://claude.com/changelog/claude-duet-out-of-research-preview)
- **Duet in Japan:** Japan appears in Duet's supported-country list, between Jamaica and Jordan — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- **Duet in Japan (secondary):** Japanese press reports Japan was added on 2026-11-25 US time (11-26 JST) via waitlisted invitations for Pro, Max and Ultra. Reports also note that some official help text still said "US only" at the time — [ai-crew-school.jp (secondary)](https://www.ai-crew-school.jp/blog/claude-duet-nihon/); [fyve.co.jp (secondary)](https://fyve.co.jp/claude/articles/claude-duet-proactive-agent)
- **Duet purchases:** Link and Shop Pay "are available only in Claude Duet, on Pro, Max, and Ultra plans in the US." They are therefore not available in Japan — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- **Duet model:** Opus 5.5 by default. Max, Ultra and most Team Premium seats can switch to Fable 5.2 — [Help: Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- **Cowork:**
  - Desktop on macOS, Windows and Linux (beta) for all paid plans.
  - Web and mobile on Pro, Max, Ultra and Team (beta on Team). Enterprise only when an owner enables it.
  - Computer use on Pro, Max and Ultra; beta on Team and Enterprise.

  — [Help: Cowork on web/desktop/mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)
- **Unified Claude limits:** not available to ZDR organizations — [Cowork overview docs](https://claude.com/docs/cowork/overview). It became CMEK-compatible on 2026-12-09 — [Changelog](https://claude.com/changelog)
- **Claude in Chrome:**
  - Paid plans: Pro, Max, Ultra, Team and Enterprise.
  - "Google Chrome only… not supported on other Chromium-based web browsers or mobile devices."
  - The help page is dated 2026-10-30.

  — [Help: Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome)
  - The product page says "now generally available" — [claude.com/chrome](https://claude.com/chrome)
  - History: pilot 2025-08-25 (1,000 Max users); all Max in beta 2025-11-24; Pro, Team and Enterprise 2025-12-18 — [Claude in Chrome blog](https://claude.com/blog/claude-for-chrome)
  - A third-party source dates GA to 2026-08-26 (unverified) — [AIToolsReview (secondary)](https://aitoolsreview.co.uk/insights/claude-in-chrome)
- **Claude Code:**
  - Cloud sessions on Pro, Max, Ultra and Team, and for Enterprise users with a Claude Code seat — [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)
  - Platforms: CLI, Desktop (with WSL on Windows and Linux beta), VS Code, JetBrains, web, and iOS/Android — [Platforms](https://code.claude.com/docs/en/platforms)
  - Cloud scheduled tasks are in research preview — [Scheduled tasks](https://code.claude.com/docs/en/routines)
  - Claude Ship is Team and Enterprise only — [Claude Ship](https://code.claude.com/docs/en/claude-ship)
- **Claude Tag:**
  - Team and Enterprise on the first-party service, "not available on individual plans (Free, Pro, Max, or Ultra), or for third-party deployments."
  - "No per-seat charge." Channel work is billed by usage from an org usage balance under a spend limit.

  — [Claude Tag overview](https://claude.com/docs/claude-tag/overview)
  - Secondary reports say 20,000+ organisations in 100+ countries use it weekly (Anthropic figure, unverified) — [Daily AI Brief (secondary)](https://dailyaibrief.com/news/anthropic-claude-tag-generally-available-slack-cB5BCO29)
- **Microsoft Teams:** no Claude Tag for Teams. "Claude Tag works in Slack," and Anthropic only says it plans expansion "in the many other places they work" without naming Teams — [Claude Tag overview](https://claude.com/docs/claude-tag/overview); [Introducing Claude Tag](https://www.anthropic.com/news/introducing-claude-tag). Teams is reachable only through the M365 connector (read chats, send messages) — [M365 connector](https://claude.com/docs/connectors/microsoft/365)
- **Claude for M365 add-ins:** Outlook and Excel are "generally available to Pro, Max, Team, and Enterprise plans"; PowerPoint and Word are listed for the same plans. The Free plan is excluded. The add-ins also work via Bedrock, Vertex AI or Foundry without a Claude account — [Outlook](https://claude.com/docs/office-agents/outlook); [Excel](https://claude.com/docs/office-agents/excel); [docs index](https://claude.com/docs/llms.txt). The pricing page also lists Word, Excel and PowerPoint for Ultra — [Pricing](https://claude.com/pricing)
- **Developer platform:**
  - Managed Agents launched in beta on 2026-04-08; self-hosted on 2026-11-12; on Amazon Bedrock (beta) on 2026-12-01.
  - The computer use tool reached GA on 2026-08-19.

  — [Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)
- **Japan generally:** Japan is on Claude's list of supported locations. The Help Center offers a Japanese (日本語) interface — [Help: Where can I access Claude](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)
- **Japanese docs:** Claude Code documentation exists in Japanese (code.claude.com/docs/ja/overview returned HTTP 200 on 2026-12-12) — [Claude Code docs (ja)](https://code.claude.com/docs/ja/overview)
- **Tokyo office:** opened in October 2025 (post dated 2025-10-29), Anthropic's first APAC office. Anthropic signed a Memorandum of Cooperation with the Japan AI Safety Institute. Named customers include Rakuten, NRI, Panasonic and Classmethod — [Anthropic: Tokyo office](https://www.anthropic.com/news/opening-our-tokyo-office)

### Inferences
- **Japan:** Japanese users on Pro and above can use Duet, Cowork, Chrome and Claude Code. Only Duet's purchase rail is US-only. No Japan-specific exclusions were found for the other products.
- **Japanese language:** the models respond in Japanese, but none of the Duet, Cowork, Tag or Chrome pages states language support explicitly.

### Gaps
- No official statement on Japanese UI or language support for Duet, Cowork, Tag or the M365 add-ins was found. The Japanese help-center version of the Duet article could not be fetched because of a redirect loop.
- The availability of Claude Tag by country was not verified.
- Yen pricing is not shown on the pricing page.

---

## Q7. Known limitations, reliability, independent reviews, security and privacy

### Takeaway
Anthropic's own documentation is candid about limitations:
- **Duet** in preview raised false-positive alerts, asked for approval too often, and stalled on sign-ins. It "may misread threads or misjudge urgency."
- **Prompt injection** remains an acknowledged, unsolved risk for the browser agents.
- **Computer use** has no sandbox.

Independent coverage could not be fetched in this session: the search budget ran out and press hosts were unreachable.

### Cited Findings
- **Duet preview problems.** Anthropic said Duet "sometimes raised items that did not need attention and asked too often for approval on routine tasks." Users "could not see Duet's browser," so sign-ins stalled. The GA release now "asks about a third less often before starting email, calendar, and document-related work" and allows browser takeover — [Duet waitlist lifted](https://claude.com/resources/articles/claude-duet-waitlist-lifted); search summary of [SiliconANGLE (secondary)](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/)
- **Duet limits** — [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet); [Duet waitlist lifted](https://claude.com/resources/articles/claude-duet-waitlist-lifted):
  - "It may misread threads or misjudge urgency."
  - "Personal errands, such as booking tickets, are weaker than work tasks."
  - A built-in password manager is "planned."
  - Email and messaging access to Duet "on more platforms is in progress."
- **Duet privacy and injection** — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security):
  - Cloud browser sessions keep cookies, and Duet can reuse them.
  - "Page text, screenshots, and downloads do flow back to the agent."
  - Anthropic says it is "still calibrating how often approvals are requested, to avoid approval fatigue."
  - A cloud-browser penetration test "was ongoing at publication."
- **Duet testing:** routine-shaped evaluations, shadow traffic, internal red teams and an external penetration test. Issues can be reported via the HackerOne bug bounty — [Duet safety](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)
- **Chrome injection.** Prompt injection "remains a core risk." Before defenses, "a malicious email got Claude to delete a user's emails without confirmation" (2025 data) — [Claude in Chrome blog](https://claude.com/blog/claude-for-chrome)
- **Cowork screenshots.** When Claude uses a browser or computer, "the automated check… can see the latest screenshot, and Anthropic can keep a copy of that screenshot" — [Cowork safety docs](https://claude.com/docs/cowork/safety)
- **Dispatch retirement data loss.** Memory and chats "don't transfer automatically." Export is available for at least 30 days. Exports of very long chats keep only the newest messages (20 MiB copy, 64 MiB download) — [Help: Dispatch](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork); [Changelog](https://claude.com/changelog/dispatch-is-now-retired)
- **Press framing (secondary, search summaries only):**
  - TechCrunch: "Claude Tag is learning your company, one Slack message at a time" — [TechCrunch 2026-06-23](https://techcrunch.com/2026/06/23/anthropics-claude-tag-is-learning-your-company-one-slack-message-at-a-time/)
  - Fortune called it "a virtual employee" — [Fortune 2026-06-23](https://fortune.com/2026/06/23/anthropic-claude-tag-virtual-employee-tool-slack/)
  - A DEV Community post notes the Dispatch help page splits "what stopped, what you can save, and what the replacements do not do" — [DEV (secondary)](https://dev.to/zealot2002/claude-marked-dispatch-retired-for-everyone-the-help-page-still-splits-what-stopped-what-you-can-3k8f)
- **Claude Ship disclaimer:** "Claude Ship uses AI and may miss bugs, security vulnerabilities, or other issues" — [Claude Ship](https://code.claude.com/docs/en/claude-ship)

### Inferences
- The pattern across products is "auto mode plus a classifier" instead of per-step confirmations. This improves usability but shifts risk to classifier accuracy, which Anthropic admits can be swayed by hidden text.

### Gaps
- No independent hands-on reviews or third-party security research on Duet or Claude Tag were fetched: the search budget was exhausted, and venturebeat.com and luminous-core.net were unreachable.
- No incident reports were found.

---

## Q8. Summary table (one row per product)

### Takeaway
See the table. Legend: ✅ available / ⚠️ limited, beta or restricted / ❌ not possible / ? unknown.

### Cited Findings

**Column key:**
- **P1** unprompted suggestions/briefings
- **P2** user-defined scheduled/recurring tasks
- **P3** event/condition triggers
- **P4** background / long-running execution
- **P5** push notifications to the user
- **A1** web browsing / browser control
- **A2** desktop or phone app control
- **A3** sending email/messages for the user
- **A4** calendar booking/scheduling
- **A5** purchases / payments / reservations
- **A6** creating files/docs/slides/spreadsheets, running code
- **I1** integrations/connectors
- **M1** memory / personalization

Sources for every cell are in sections Q0–Q7.

| Product | P1 | P2 | P3 | P4 | P5 | A1 | A2 | A3 | A4 | A5 | A6 | I1 | M1 | 要確認操作・禁止事項 (S1) | 対象プラン/価格 | 日本提供・日本語 | ステータス/開始日 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Claude Duet** (proactive agent app) | ✅ morning brief ~8:30, midday check-in ~13:50, checks apps every few hours | ✅ routines/reminders | ⚠️ polling at intervals only; no real-time triggers | ✅ own cloud VM + browser; keeps working when app closed | ⚠️ posts to main thread / Tasks tab; mobile push not documented | ✅ cloud browser; can switch to user's Chrome; user takeover | ⚠️ Mac computer use, opt-in (allowed apps/folders) | ✅ email via connectors with approval; ❌ calls/SMS | ✅ adds events (guest-less events without asking) | ⚠️ US only: Link/Shop Pay one-time card, always approved; ❌ securities trading, bank transfers | ✅ briefs, financial models, decks, dashboards; starts Code/Cowork tasks | ✅ 15,000+ connectors/plugins; Stripe, Link, Shop Pay | ✅ uses Claude account memory; learns style with consent | Approval before sensitive send, payment, deletion. Cannot be pre-allowed by rules: paying, deleting an order, creating an account. Never: trading, moving money, others' accounts, sharing credentials, card or ID numbers. No Personal Finance. Routines may run without asking | Pro $20 / Max $100 / Ultra $200 / Team (auto-on 2026-12-17); no extra cost; Enterprise private beta; ❌ Free | Japan in country list (Japanese press: added ~2026-11-25/26); purchases US only; ❌ EEA/UK/CH; Japanese UI not stated | Research preview 2026-10-21 (US, waitlist); out of preview 2026-12-10 (150+ countries); iOS/Android/Mac/web (no Windows app stated) |
| **Claude apps (unified chat): web/desktop/mobile, memory, connectors, Research** | ❌ none documented (use Duet) | ⚠️ scheduled tasks on paid plans only; ❌ Free | ❌ | ⚠️ long tasks continue in cloud (paid, unified experience) | ⚠️ phone notification when a task finishes or needs input (paid) | ✅ web search; browsing via Cowork features (paid) | ⚠️ via Cowork computer use (paid, desktop) | ✅ Gmail / M365 send (Auto may send without asking) | ✅ Google Calendar / M365 events | ❌ no payment rail | ✅ files; code in paid tiers; Claude Design/Slides/Docs | ✅ Connectors Directory + custom remote MCP; Gmail/Calendar/M365 on all plans incl. Free | ✅ default-on Free–Ultra; project memory; incognito | Per-tool Always allow / Needs approval / Always ask / Blocked; Auto vs Manual. Incognito can't create files or run code. ZDR orgs can't use unified experience | Free $0 (memory, connectors; no Research or scheduled tasks); Pro $20 / Max $100 / Ultra $200; Team $25/$125 per seat per month; Enterprise $20/seat + usage | Available in Japan; Japanese help center; Japanese UI not verified here | Unified chat+Cowork rolling out 2026 (irreversible on Pro/Max/Ultra); Research via /deep-research |
| **Claude Cowork** (now inside unified Claude) | ❌ | ✅ hourly/daily/weekly/weekdays; runs in cloud | ❌ schedule or on demand only | ✅ cloud sessions; env expires 30 days after creation; local files need Desktop open | ✅ phone notification on finish / needs input | ✅ built-in browser (2026-08-26) + Claude in Chrome | ⚠️ computer use Pro/Max/Ultra; Team/Ent beta; requires Desktop open; no sandbox | ✅ via connectors | ✅ via connectors | ⚠️ browser/form only; docs warn not to schedule purchases | ✅ docs, spreadsheets with formulas, PPT, code | ✅ connectors, skills, plugins | ✅ cloud sessions share memory | Auto (classifier) vs Manual. Asks before permanently deleting in connected folders (not under computer use). Unanswered approvals in scheduled tasks declined after 2h (from 2026-12-08). "Skip all approvals" mode exists | All paid plans: Pro, Max, Ultra, Team, Enterprise; ❌ Free | No Japan exclusion found; Japanese UI not verified | Research preview (early 2026); cloud-by-default 2026-10-06; Dispatch retired Dec 2026; desktop macOS/Windows/Linux beta |
| *Dispatch* (Cowork, **retired**) | ❌ | ❌ (Dispatch tasks stopped) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ⚠️ export only | Data export available ≥30 days after notice | (was limited beta) | — | **Retired** (changelog 2026-12-11; staged from ~12-07) |
| **Claude in Chrome** (extension) | ⚠️ "contextual suggestions" | ✅ scheduled tasks and shortcuts (daily/weekly/monthly/yearly) | ❌ | ⚠️ background workflows; Chrome must be running | ? | ✅ click, type, navigate, forms, multi-tab | ❌ browser only | ⚠️ through web UIs (Gmail, Slack); asks before publishing or sharing personal data | ⚠️ through Google Calendar web UI | ⚠️ waits for the user before purchases and financial actions; financial-services sites blocked (2025) | ⚠️ fills Google Docs and web forms | ✅ skills, plugins, connectors in side panel | ⚠️ sessions saved to account history (Cowork session) | Waits before purchases, financial actions, irreversible steps. Blocked categories (2025): financial services, adult, piracy; current list unclear. Admin allow/block lists. Injection risk acknowledged | All paid plans (Pro, Max, Ultra, Team, Enterprise); ❌ Free | No regional limit stated; Chrome desktop only (no Edge or other Chromium browsers, no mobile) | Pilot 2025-08-25 → all paid 2025-12-18 → GA (2026; date unverified, possibly 2026-08-26) |
| **Claude Code** (CLI / Desktop / IDE / web / mobile) | ❌ | ✅ cloud scheduled tasks (≥1h) + Desktop tasks + /loop (≥1 min, 30-day expiry) | ✅ GitHub events, HTTP API trigger, PR auto-fix, Channels (Telegram/Discord/webhooks to local CLI) | ✅ cloud sessions continue after disconnect | ✅ mobile push via Remote Control | ✅ Chrome integration | ⚠️ computer use on macOS (CLI/Desktop), supported plans | ⚠️ through MCP connectors (acts as the user) | ⚠️ through connectors | ❌ | ✅ code, shell, PRs, files | ✅ MCP, GitHub/GitLab CI, Slack via Tag | ✅ CLAUDE.md + auto memory | Auto-mode classifier; ask rules; repeated-block pauses; no Bypass from mobile. Caps: 100 scheduled runs per hour per account; 30 API/Run-now per hour per task; GitHub event caps | Pro, Max, Ultra, Team, Enterprise (Code seat); ❌ Free | Docs available in Japanese (code.claude.com/docs/ja) | Cloud scheduled tasks (formerly "routines") in research preview; GA-only on Enterprise unified chat/Cowork |
| **Claude Ship** (Code Review, PR Steward, Claude Approvals; GitHub) | ❌ | ❌ | ✅ every PR, failing checks, review comments | ✅ cloud | ⚠️ GitHub comments | ❌ | ❌ | ⚠️ PR comments only | ❌ | ❌ | ✅ pushes fix commits | ✅ GitHub App | ? | Steward doesn't approve or merge. Approvals plus auto-merge can merge with no human. Spend limits per agent | Team and Enterprise only (usage-billed) | ? | Live in 2026 (exact dates not found) |
| **Claude Tag** (Slack; replaced Claude in Slack app) | ✅ "ambient" mode flags info and follows up on quiet threads; "Respond automatically" | ✅ routines (≥1h, UTC) | ⚠️ watch channels; subscribe to a single PR; scheduled alert checks; no arbitrary repo events | ✅ works over hours or days in ephemeral sandbox | ⚠️ Slack posts; completion/failure notice to routine creator | ? | ❌ sandbox, not the user's computer | ⚠️ posts in channels/threads only; doesn't DM people | ? | ❌ / ? | ✅ docs, tickets, charts, PRs | ✅ admin-scoped connections, personal connectors, plugins, GitHub App; Workload Authorization Grant (beta) | ✅ channel/workspace-scoped memory | Admin-governed access per channel; spend limits; activity log; credentials kept out of sandbox. ❌ for ZDR/CMEK/HIPAA orgs. Won't post to private or external channels | Team and Enterprise; no per-seat charge; usage-billed from org balance; ❌ individual plans | Not verified for Japan / Japanese | Beta 2026-06-23 → GA 2026-12-08 |
| **Microsoft Teams** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ⚠️ M365 connector can send Teams chat/channel messages | ⚠️ Outlook calendar via M365 connector | ❌ | ❌ | ⚠️ M365 connector reads Teams chats/transcripts | ❌ | Connector needs Entra admin consent; write actions only if the org allows | M365 connector on all plans | — | No Claude Tag for Teams as of 2026-12 ("works in Slack") |
| **Claude for M365** (Excel, PowerPoint, Word, Outlook add-ins) | ❌ | ❌ | ❌ | ❌ (in-app pane) | ❌ | ❌ | ❌ (inside Office only) | ⚠️ Outlook drafts land unsent (user sends) | ⚠️ finds times, drafts invites into appointment form | ❌ | ✅ cells/formulas/pivots/charts, slides from templates, Word redlines | ✅ connectors + skills; shared state across apps | ⚠️ local chat history; "learn your voice" (Outlook) | Graph admin consent for Outlook; Purview sensitivity-label blocking (Enterprise); avoid sensitive data while Cowork is active | Pro, Max, Team, Enterprise (+Ultra per pricing page); ❌ Free; also via Bedrock/Vertex/Foundry | ? | Excel and Outlook GA; PowerPoint and Word available (dates not verified) |
| **Developer: computer use / browser use API, Agent SDK, Managed Agents** | ❌ (developer builds it) | ⚠️ Managed Agents scheduled deployments | ✅ webhooks (agent/deployment/run events); async tools (2026-12-09) | ✅ managed sandboxed sessions | ⚠️ developer-implemented | ✅ browser use tool (2026-08-19) | ✅ computer use tool GA 2026-08-19 | ⚠️ developer-implemented | ⚠️ developer-implemented | ⚠️ developer-implemented | ✅ code execution | ✅ MCP connector, vaults, workload identity | ✅ memory stores (beta), Dreams (research preview) | Permission policies: auto (server-evaluated), always_ask, always_allow, incl. custom tools (2026-12-09); session budgets | Usage-based API pricing; Bedrock / Google Cloud / AWS | Available where the API is | Managed Agents beta 2026-04-08; self-hosted 2026-11-12; Bedrock 2026-12-01 |

### Inferences
- For a cross-company "can / cannot" table, Anthropic's distinctive strengths are:
  - **Duet:** proactive briefings and a US-only payment rail with hard financial blocks.
  - **Claude Code:** the deepest developer event triggers (GitHub, API, Channels).
  - **Claude Tag:** an always-on team agent in Slack.
- Its distinctive gaps are:
  - No phone-app control.
  - No native Microsoft Teams agent.
  - No real-time email or calendar event triggers for consumers.
  - Purchases are limited to the US.
  - Duet is unavailable in the EEA, UK and Switzerland.

### Gaps
- Cells marked "?" could not be verified from primary sources in this session.
- Several dates are unverified: the Claude in Chrome GA date, the Cowork original launch, Claude Ship launch dates, and the PowerPoint and Word GA dates.
