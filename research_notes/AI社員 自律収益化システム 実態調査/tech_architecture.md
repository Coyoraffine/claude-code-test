# 技術アーキテクチャ調査: コーディングエージェントを常時稼働・自律型「AI社員」として動かすための構成要素とリファレンス設計（2026-12-16 時点）

> 調査メモの前提
> - 特記のない事実はすべて **2026-12-16 に一次ソースを取得して確認**したもの。GitHub のスター数は同日の GitHub ページ表示値（丸め表示）。
> - 調査時点の Claude Code 最新版は **v2.1.348**（CHANGELOG 先頭）。[CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
> - **取得できなかったソース**: この実行環境のネットワーク許可リスト外だったため `developers.openai.com` / `openai.com` / `learn.chatgpt.com` / `jules.google` / `cursor.com` / `devin.ai` / `manus.im` / `simonwillison.net` / `ghuntley.com` は取得不可。また WebSearch の共有予算が途中で枯渇した。そのため Codex 公式ドキュメント・Jules・Cursor・Devin・Manus・Muse Spark は一次確認できておらず、各セクションの Gaps に明記した。
> - 「検索要約のみ」と書いた項目は、検索結果の要約から得たもので、ページ本文は未取得（信頼度は一段低い）。

---

## 1. Claude Code 公式オートメーション機能（2026年末時点）: 何ができ、どう設定し、制限とプラン要件は何か

### Takeaway
人がキーボードの前にいなくても Claude Code を動かす公式手段は「クラウド scheduled tasks（旧 routines、最短1時間間隔・cron/API/GitHubイベント起動）」「Projects（coordinator が並列クラウドスレッドを束ねる、public beta）」「ヘッドレス `claude -p` / Agent SDK（自前 cron・CI で駆動）」「Desktop scheduled tasks / `/loop` / background sessions（ローカル常駐）」「GitHub Actions」「Managed Agents（API 側のホスト型ハーネス、beta）」の6系統に整理できる。クラウド scheduled tasks と Projects はいずれも **research preview / public beta** で、サブスクリプション（Pro 以上）のログインが必須、API キーでは使えない。

### Cited Findings

#### 1-1. スケジューリング3方式の公式比較表（そのまま設計判断に使える）
- 公式比較表（2026-12-16 取得）: Cloud は「Runs on: Cloud, Anthropic-managed by default / Requires machine on: No / Requires open session: No / Access to local files: No (fresh clone) / Permission prompts: Auto mode by default / **Minimum interval: 1 hour**」。Desktop は「Your machine / machine on: Yes / open session: No / Minimum interval: 1 minute when Claude sets it, 1 hour in the forms」。`/loop` は「Your machine / machine on: Yes / open session: Yes / Minimum interval: 1 minute」。— [Run prompts on a schedule](https://code.claude.com/docs/en/scheduled-tasks)
- 公式の使い分け指針: "Use **cloud tasks** for work that should run reliably without your machine. Use **Desktop tasks** when you need access to local files and tools. Use **`/loop`** for quick polling during a session." — [Run prompts on a schedule](https://code.claude.com/docs/en/scheduled-tasks)
- 「起動だけは Claude が自分でできない」という公式の整理: "Once a run is going, Claude can handle the rest by itself. The one thing it can't do is decide to *start*, so something has to: you, a timer, or an event like a failed CI check or a new PR." — [Best practices](https://code.claude.com/docs/en/best-practices)

#### 1-2. クラウド scheduled tasks（旧称 routines / triggers）
- 定義: "A cloud scheduled task, formerly a routine, is a saved Claude Code configuration: a prompt, one or more repositories, and a set of connectors, packaged once and run automatically." Anthropic 管理クラウド（または自社の self-hosted environment）で実行され "keep working when your laptop is closed"。— [Automate work with scheduled tasks](https://code.claude.com/docs/en/routines)
- ステータス: "Cloud scheduled tasks in Claude Code ... are in research preview, including on Enterprise plans. Their behavior, limits, and API surface may change." — [routines](https://code.claude.com/docs/en/routines)
- プラン: "Scheduled tasks are available on Pro, Max, Ultra, Team, and Enterprise plans." 作成場所は `claude.ai/code/routines`、Desktop アプリ、CLI の `/schedule`（別名 `/routines`）。Team/Enterprise は Owner が **Organization settings > Capabilities > Remote sessions** のトグルを ON にする必要。— [routines](https://code.claude.com/docs/en/routines)
- トリガー3種（併用可）: **Schedule**（毎時/毎晩/毎週、または一回限りの未来時刻）、**API**（タスク専用エンドポイントへ bearer token 付き HTTP POST）、**GitHub**（pull request / release / issue イベント、フィルタ付き）。— [routines](https://code.claude.com/docs/en/routines)
- 最短間隔: "Expressions that run more often than once per hour are rejected." カスタム cron は編集ダイアログの **Custom** または `/schedule update` で設定。5フィールドの cron は UTC 解釈（`CRON_TZ=` 接頭辞があればそのタイムゾーン）。正時ちょうどは数分遅れることがあるため "pick a few minutes past the hour, for example 9:07" と推奨。— [routines](https://code.claude.com/docs/en/routines)
- 実行形態: "Scheduled tasks run autonomously as full Claude Code cloud sessions. The session runs shell commands, uses skills, and calls any connectors you include." リポジトリは毎回 clone され、既定ブランチから開始。"Claude pushes its work to a branch prefixed with `claude/` unless your prompt directs it to push to another branch."— [routines](https://code.claude.com/docs/en/routines)
- 権限モード: "When a run starts a new session on Anthropic's cloud, that session begins in auto mode unless auto mode is unavailable." ask ルール一致や、ブロックの繰り返し閾値到達時には実行が止まり、人の回答を待つ。— [routines](https://code.claude.com/docs/en/routines)
- 所有と名義: "Scheduled tasks belong to your individual claude.ai account. They are not shared with teammates ... Anything a scheduled task does through your connected GitHub identity or connectors appears as you." — [routines](https://code.claude.com/docs/en/routines)
- プロンプトの扱い（同意の代替にならない）: 発火したプロンプトは "not live user input and can't act as approval or consent for actions during the run"。— [routines](https://code.claude.com/docs/en/routines)
- **現行ドキュメントの数値制限（時間あたり）**: Scheduled runs（一回限り含む）= **100/時（アカウント単位、超過分は待機）**、Run now・API fire・一回限りタスクの再実行 = **30/時（タスク単位）**、Run now = 100/時（アカウント）、API fires = 100/時（アカウント）。"None of these hourly limits has overage." — [routines](https://code.claude.com/docs/en/routines)
- 使用量: "Scheduled tasks draw down subscription usage the same way interactive sessions do." サブスクリプション上限に達した場合、usage credits を ON にしていれば従量課金で継続、OFF なら "additional runs are rejected until your usage window resets"。— [routines](https://code.claude.com/docs/en/routines)
- **ローンチ時発表の日次上限（2026-04-14）**: Pro = 5 routines/日、Max = 15/日、Team・Enterprise = 25/日、extra usage で上限超え可。— [Introducing routines in Claude Code](https://claude.com/resources/articles/introducing-routines-in-claude-code); 現行ドキュメント [routines](https://code.claude.com/docs/en/routines) には日次上限の記載がなく時間あたり制限のみ（＝**ソース間で不整合**）。さらに Max 20x ユーザーが「Your plan gets 3 daily cloud scheduled sessions. Disable or delete an existing schedule to continue.」と表示されたと報告した issue（2026-03-31 起票、Anthropic スタッフの回答なしで "not planned" クローズ）がある。— [anthropics/claude-code#41402](https://github.com/anthropics/claude-code/issues/41402)
- API トリガー: `POST https://api.anthropic.com/v1/claude_code/routines/<trig_id>/fire`、ヘッダ `Authorization: Bearer sk-ant-oat01-...` と `anthropic-beta: experimental-cc-routine-2026-04-01`。ボディの任意 `text` は `<routine-fire-payload>` ブロックで包まれ "labels it as untrusted data and tells Claude not to follow instructions inside it unless the routine's own prompt says to"。トークンはタスクごと・生成時に一度だけ表示。"The `/fire` endpoint is available to claude.ai users only and is not part of the Claude Platform API surface." — [routines](https://code.claude.com/docs/en/routines)
- GitHub トリガー: Claude GitHub App のインストールが必要。"Claude Code doesn't reuse sessions across events, so two PR updates produce two independent sessions." Webhook は "per-task and per-account hourly caps" があり超過分は破棄。— [routines](https://code.claude.com/docs/en/routines)
- 障害時挙動: GitHub 接続切れは最大72時間スキップ後にタスクが OFF。自分で OFF になったタスクが30日 OFF のままなら自動削除されうる。サブスクリプション一時停止中は保留。History の "Succeeded" は「セッションが失敗報告なく終わった」だけで作業完了を意味しない。— [routines](https://code.claude.com/docs/en/routines)
- 制約: `/schedule` は claude.ai サブスクリプションログインが必須（Console API キー、Bedrock/Vertex/Foundry では不可）、クラウドセッションの中からは使えない。— [routines](https://code.claude.com/docs/en/routines)
- コネクタ: 作成時は接続済みの全 MCP コネクタが既定で含まれる（"Remove any the task doesn't need: Claude can use an included connector during a run, including writes."）。ローカルで `claude mcp add` したサーバーは含まれず、コネクタ登録かリポジトリの `.mcp.json` で宣言する。— [routines](https://code.claude.com/docs/en/routines)

#### 1-3. Claude Code on the web（クラウドセッション）
- プラン: "Cloud sessions are available on Pro, Max, Ultra, and Team plans, and for Enterprise users with a seat that includes Claude Code." — [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)
- 課金: "It counts toward your plan's usage limits alongside the rest of your Claude and Claude Code usage, and there's no separate charge for the cloud VM." — [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)
- 起動: `claude --cloud "<task>"`（1リポジトリ、並列に何本でも独立セッション）、既存クラウドセッションへ追記は `claude -p "msg" --cloud <session-id>`、ローカルへ引き取るのは `claude --teleport`（一方向）。— [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)
- 環境の寿命: "Cloud sessions stop after a period of inactivity and the session's VM is reclaimed." 再開時、会話履歴は復元されるがシェルコマンド・サブエージェント・セッションスコープの scheduled tasks は復元されない。— [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)
- 認証情報の隔離: GitHub 認証情報は VM に入らず GitHub proxy が付与。"keys you add to a cloud environment are stored outside the sandbox and attached to matching requests after those requests leave the session."（network secrets）。ネットワークは既定で **Limited**（パッケージレジストリ等の既定 allowlist）、**Full** も選択可。— [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web); [routines](https://code.claude.com/docs/en/routines)
- Auto-fix: Claude GitHub App 導入リポジトリで PR の CI 失敗・レビューコメントを監視して自動修正（`/autofix-pr`）。コメント起動の自動化（Atlantis 等）があるリポジトリでは Claude の返信が別ワークフローを起動しうると警告。— [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)
- 利用不可条件: Zero Data Retention 組織、CMEK 組織、サードパーティプロバイダ（Bedrock 等）設定時はクラウドセッション不可。— [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)

#### 1-4. Projects（coordinator + 並列クラウドスレッド）— 「AI会社」に最も近い公式機能
- 概要: "Hand Claude a stream of related tasks in one conversation and let it run them as parallel cloud sessions that share repositories, instructions, and memory." ステータスは "public beta on Pro, Max, Ultra, Team, and Enterprise plans"（個人プランは段階展開、未表示なら waitlist）。— [Projects](https://code.claude.com/docs/en/claude-projects)
- 構造: **project conversation**（"one long-running session where Claude acts as the Project coordinator ... It sees what threads report back, not every step they take"）、**threads**（"Each is a separate session with its own context window that does one piece of work and reports back"、クラウドスレッドは独自ブランチで作業し PR を開く）、**Overview pane**（Ready for review / Waiting on you / Working / Landing / Idle / Resolved。Resolved は1週間無活動で自動）。— [Projects](https://code.claude.com/docs/en/claude-projects)
- 共有コンテキスト: **Project instructions**（各新規スレッドと coordinator に送られるテキスト、**最大 16,000 文字**）、**Project memory**（"Notes Claude keeps about the project ... stored as files. Every cloud thread reads the index file `MEMORY.md` when it starts"）、リポジトリ・ファイル（`/mnt/project-files`）・クラウド環境。— [Projects](https://code.claude.com/docs/en/claude-projects)
- スレッドが読むもの/読まないもの: 各リポジトリの `CLAUDE.md` は読むが "not the repositories' `.mcp.json` servers or `.claude/settings.json` hooks, permission rules, and `env`"。ローカルの Claude Code 設定は一切引き継がれない。— [Projects](https://code.claude.com/docs/en/claude-projects)
- スケジュール連携: project から作った cloud scheduled task は project の **Scheduled tasks** ビューに出る。作成時に Claude が "Setup recommendations: repositories to add and scheduled tasks to create" を提案。— [Projects](https://code.claude.com/docs/en/claude-projects)
- コスト注意: "A project uses your plan faster than a single session does." — [Projects](https://code.claude.com/docs/en/claude-projects)

#### 1-5. ヘッドレスモード `claude -p` と Agent SDK
- 位置づけ: "The Agent SDK gives you the same tools, agent loop, and context management that power Claude Code. It's available as a CLI for scripts and CI/CD, or as Python and TypeScript packages." — [Run Claude Code programmatically](https://code.claude.com/docs/en/headless)
- 無人実行の中核フラグ: `--allowedTools "Bash(git commit *),Read,Edit"`（permission rule 構文）、`--permission-mode auto|dontAsk|acceptEdits`、`--permission-prompts none`（v2.1.259+、"Pass `--permission-prompts none` when nobody is available to answer permission prompts, for example in a scheduled job"、恒久設定は `permissions.denyInsteadOfPrompting`）、`--output-format json|stream-json`、`--json-schema`、`--continue` / `--resume <session_id>`、`--append-system-prompt`、`--max-turns`、`--max-budget-usd`、`--mcp-config`、`--agents`、`--settings`。— [headless](https://code.claude.com/docs/en/headless)
- 既定モード: "With Claude Code v2.1.302 or later, `claude -p` runs start in Manual mode when nothing sets a permission mode." Manual モードの `-p` では承認が必要な呼び出しは拒否される（PermissionRequest hook か `--permission-prompt-tool` が承認しない限り）。— [headless](https://code.claude.com/docs/en/headless)
- コスト計測: "With `--output-format json`, the response payload includes `total_cost_usd` and a per-model cost breakdown"（クライアント側推定値）。— [headless](https://code.claude.com/docs/en/headless)
- `--bare`: hooks・skills・subagents・MCP・auto memory・CLAUDE.md の自動検出をスキップ。"`--bare` is the recommended mode for scripted and SDK calls that don't need hooks, and will become the default for `-p` in a future release." bare モードは **サブスクリプションログインも `CLAUDE_CODE_OAUTH_TOKEN` も読まない**（`ANTHROPIC_API_KEY` か `apiKeyHelper` が必要）。— [headless](https://code.claude.com/docs/en/headless)
- 注意（信頼境界）: `--bare` なしの `claude -p` は "runs the hooks in a project's `.claude/settings.json` and connects the MCP servers in its `.mcp.json`, even in a folder you've never trusted." — [headless](https://code.claude.com/docs/en/headless)
- 終了時のバックグラウンド待ち: 既定10分で打ち切り（`CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS`）。SIGTERM は exit code 143 でターン未完了のまま。stdin は 10MB 上限。auto-compact は `-p`/SDK では `auto`（モデルごとにチューニング）。— [headless](https://code.claude.com/docs/en/headless)
- Agent teams は `-p` / SDK では動かない: "In non-interactive mode with the `-p` flag, including Agent SDK sessions, Claude doesn't spawn teammates." — [Agent teams](https://code.claude.com/docs/en/agent-teams)
- SDK の権限モード表: `dontAsk` は "Headless agents with nobody to approve calls"、`auto` は "Autonomous agents that still want safety guardrails on tool use"、`bypassPermissions` は "CI, containers, or other isolated environments" 向け。— [How the agent loop works](https://code.claude.com/docs/en/agent-sdk/agent-loop)
- SDK ドキュメントの構成（ホスティング、セッションの外部ストレージ永続化、OpenTelemetry 可観測性、コスト追跡、file checkpointing、secure deployment など）が公式インデックスに存在。— [docs index](https://code.claude.com/docs/llms.txt)

#### 1-6. `/loop`・セッションスコープ cron・`/goal`
- `/loop 5m <prompt>`（固定間隔）、`/loop <prompt>`（Claude が1分〜1時間で自己調整）、`/loop`（組み込みメンテナンスプロンプト、または `.claude/loop.md` / `~/.claude/loop.md`、25,000 バイト超は切り捨て）。— [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks)
- 基盤ツール: `CronCreate` / `CronList` / `CronDelete`。"A session can hold up to 50 scheduled tasks at once." — [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks)
- 失効: "Recurring tasks automatically expire 30 days after creation."（v2.1.330 より前は7日）。— [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks)
- ジッター: 繰り返しタスクは次回までの間隔の半分・最大30分まで遅延（`*/5 * * * *` は例外で4分45秒周期＝5分のプロンプトキャッシュ失効前に発火）。— [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks)
- 制約: "Tasks only fire while Claude Code is running and idle." "No catch-up for missed fires." 無効化は `CLAUDE_CODE_DISABLE_CRON=1`。— [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks)
- `/goal`: "Set a completion condition with /goal and Claude keeps working until it's met, a model judges it impossible, or an error you have to fix clears the goal." — [docs index](https://code.claude.com/docs/llms.txt)
- 公式の注意: `/loop` は "Each run is another turn in the same session, so don't leave one going in a long conversation." — [Best practices](https://code.claude.com/docs/en/best-practices)

#### 1-7. Desktop scheduled tasks（ローカル常駐）
- "Local task: runs on your machine with direct access to your files and tools, but only fires while the app is open and your computer is awake"。Claude Desktop 1.1.5368 以降。— [Desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)
- スケジュール: Hourly / Daily / Weekdays / Weekly / Manual / Custom(cron、フォームは1時間未満を拒否)。ただし "Claude isn't held to the once-per-hour limit"（例: "run the test suite every 30 minutes" と頼めば設定可）。— [Desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)
- 取りこぼし: 起動/スリープ復帰時に過去7日の未実行を確認し "starts exactly one catch-up run for the most recently missed time"。— [Desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)
- プロンプト実体: `~/.claude/scheduled-tasks/<task-name>/SKILL.md`（YAML frontmatter `name`/`description` + 本文がプロンプト）。タスクごとに permission mode、任意で Worktree 隔離。— [Desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)

#### 1-8. Background sessions / agent view（ローカルで端末なしに動かす）
- "A session that keeps running without a terminal attached ... Start one with `claude --bg`, or send your current session to the background with `/background`." 一覧・操作は `claude agents`、接続は `claude attach <id>`。— [Glossary / agent view（検索結果抜粋）](https://code.claude.com/docs/en/agent-view)
- ホスティング: "A per-user supervisor process starts on demand, outlives your shell, and hosts every `claude agents`, `--bg`, and `/background` session." — [agent view](https://code.claude.com/docs/en/agent-view)
- ステータス: "Agent view has evolved quickly during research preview." `--bg` と `-p` は併用不可。— [agent view](https://code.claude.com/docs/en/agent-view)
- ログイン失効の影響: "A background session in agent view stops making progress if you have no other saved credential." — [Authentication](https://code.claude.com/docs/en/authentication)

#### 1-9. Subagents・Agent teams・dynamic workflows・cross-session messaging
- Subagents: `.claude/agents/*.md`（`name`・`description` frontmatter 必須、独自 system prompt・ツール・モデル）。frontmatter には `tools` / `disallowedTools` / `model` / `permissionMode` / `memory`（`user`|`project`|`local`）/ `skills` / `mcpServers` / `effort` / `background: true` / `isolation: worktree` 等。— [Explore the .claude directory](https://code.claude.com/docs/en/claude-directory); [Create custom subagents](https://code.claude.com/docs/en/sub-agents); [Agent teams](https://code.claude.com/docs/en/agent-teams)
- Subagent の永続メモリ: `memory: project` → `.claude/agent-memory/<name>/`、`MEMORY.md` の先頭200行または25KBがシステムプロンプトに注入される。"`project` is the recommended default scope."— [sub-agents](https://code.claude.com/docs/en/sub-agents)
- 並列上限: 同時実行サブエージェントは既定20（`CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS`）、サブエージェントのネスト生成は既定で不可（`CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`）— v2.1.217（2026-07-21）。— [Changelog](https://code.claude.com/docs/en/changelog)
- Agent teams: "Agent teams are experimental and disabled by default. Enable them by setting `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`"。構成は team lead / teammates / 共有 task list（pending→in progress→completed、依存関係、ファイルロックで claim）/ mailbox（`~/.claude/teams/{team-name}/inboxes/{agent-name}.json`）。推奨は "Start with 3-5 teammates"、"5-6 tasks per teammate"。制約: 1セッション1チーム、ネスト不可、resume で in-process teammate は停止、"Letting a team run unattended for too long increases the risk of wasted effort." 品質ゲート用 hook は `TeammateIdle` / `TaskCreated` / `TaskCompleted`（exit code 2 で差し戻し）。— [Agent teams](https://code.claude.com/docs/en/agent-teams)
- Agent teams のトークン: "Agent teams use approximately 7x more tokens than standard sessions when teammates run in plan mode." — [Manage costs](https://code.claude.com/docs/en/costs)
- Dynamic workflows: `.claude/workflows/*.js`、"a script the runtime executes to spawn and coordinate many subagents"。失敗・停止したワークフローは `/workflows` で再開可（v2.1.345）。— [claude-directory](https://code.claude.com/docs/en/claude-directory); [CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
- Cross-session messaging: 同一マシンの他セッションへ `SendMessage`。ループ抑止として "rate-limits repeated messages per sender, drops identical repeats ... queues at most 50 accepted messages"、ただし "two sessions that answer each other slowly enough not to be throttled can exchange thousands of messages without a prompt from you"。— [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging)

#### 1-10. Skills / Hooks / Plugins / MCP / Memory
- Skills: `.claude/skills/<name>/SKILL.md`。`disable-model-invocation: true`（Claude が勝手に起動不可）、`user-invocable: false`（Claude のみ起動）。`-p` ではプロンプトを `/skill-name` で始めれば起動できる。— [claude-directory](https://code.claude.com/docs/en/claude-directory); [headless](https://code.claude.com/docs/en/headless)
- Hooks: 確認できたイベントは `PreToolUse` / `PostToolUse` / `PermissionRequest` / `UserPromptSubmit` / `SessionStart` / `Setup` / `SessionEnd` / `Elicitation` / `TeammateIdle` / `TaskCreated` / `TaskCompleted`。フック種別は "async hooks, HTTP hooks, prompt hooks, and MCP tool hooks"。`PermissionRequest` hook が `"behavior": "allow"` を返すと承認を代行できる（matcher は最小に、`.*` は全許可になるので不可）。— [hooks guide](https://code.claude.com/docs/en/hooks-guide); [headless](https://code.claude.com/docs/en/headless); [docs index](https://code.claude.com/docs/llms.txt)
- 「CLAUDE.md は強制ではない」: "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration. To block an action regardless of what Claude decides, use a PreToolUse hook instead." — [memory](https://code.claude.com/docs/en/memory)
- Auto memory: `~/.claude/projects/<project>/memory/MEMORY.md`、"The first 200 lines or 25 KB of the `MEMORY.md` index loads at session start"。CLAUDE.md は200行未満が目安（"Aim to keep CLAUDE.md under 200 lines"）。`.claude/rules/` は `paths:` frontmatter で条件ロード。AGENTS.md も CLAUDE.md の代わりに読める。— [claude-directory](https://code.claude.com/docs/en/claude-directory); [costs](https://code.claude.com/docs/en/costs)
- Plugins: skills・agents・hooks・MCP をまとめて配布。`/plugin marketplace add <owner/repo>` → `/plugin install <name>@<marketplace>`（cc-company の導入手順で実例確認）。— [docs index](https://code.claude.com/docs/llms.txt); [cc-company](https://github.com/Shin-sibainu/cc-company)
- MCP: プロジェクト共有は `.mcp.json`、個人は `~/.claude.json`。ツールスキーマは既定で遅延ロード（tool search）。claude.ai のコネクタは `claude.ai/customize/connectors`。— [claude-directory](https://code.claude.com/docs/en/claude-directory); [routines](https://code.claude.com/docs/en/routines)
- Channels: "push messages, alerts, and webhooks into your Claude Code session from an MCP server ... so Claude can react while you're away"（ポーリングの代替）。— [docs index](https://code.claude.com/docs/llms.txt)

#### 1-11. GitHub Actions（`anthropics/claude-code-action`）
- `anthropics/claude-code-action@v1`、入力は `prompt` と `claude_args`（CLI 引数をそのまま渡す）。cron 例: `on: schedule: - cron: "0 9 * * *"` + `anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}` + `claude_args: --model claude-opus-5-5 --allowedTools "..."`。"GitHub runs scheduled workflows only from the default branch and disables the schedule in public repositories after 60 days without repository activity." 実行長・コストは `--max-turns` で制限。— [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions)
- 認証方式: "Anthropic direct API (API key or workload identity federation), Amazon Bedrock, Google Vertex AI, and Microsoft Foundry"。"Runs on Your Infrastructure: The action executes entirely on your own GitHub runner"。ユースケース例に "Scheduled Maintenance" "Issue Triage & Labeling"。スター 10.3k。— [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action)
- 公開リポジトリの注意: トリガーフレーズを含むコメントは誰でもワークフローを起動でき、権限チェック前に認証ステップが走る。— [GitHub Actions with cloud providers](https://code.claude.com/docs/en/github-actions-cloud-providers)

#### 1-12. Remote Control / Claude Tag（Slack）/ Managed Agents
- Remote Control: "Continue a local Claude Code session from your phone, tablet, or any browser ... Works with claude.ai/code and the Claude mobile app."（`/remote-control`）。`claude setup-token` のトークンでは Remote Control セッションを張れない。ログインが失効すると "A Remote Control session that outlives the login disconnects until you sign in again."— [docs index](https://code.claude.com/docs/llms.txt); [Authentication](https://code.claude.com/docs/en/authentication)
- Claude Tag: "Claude Tag puts Claude in your Slack channels with admin-governed access." **Team / Enterprise 専用**（"It isn't available on individual plans (Free, Pro, Max, or Ultra)"）。作業は "an ephemeral sandbox" で実行。チャンネル作業は席課金ではなく組織の usage balance から従量課金（Owner が spend limit を設定）。スケジュール実行・チャンネル監視・トリガーの機能ページあり。— [Work with Claude Tag](https://claude.com/docs/claude-tag/overview)
- Claude Managed Agents（Claude API）: "Pre-built, configurable agent harness that runs in managed infrastructure. Best for long-running tasks and asynchronous work." 概念は Agent / Environment / Session / Events。**beta**、全エンドポイントに `managed-agents-2026-04-01` ヘッダが必要、API アカウントで既定有効。"Scheduled execution: Recurring agent runs on a cron schedule through scheduled deployments"。組み込みツールは Bash・ファイル操作・Web 検索/取得・MCP。MCP tunnels と "dreaming" はさらに限定的な research preview。ZDR/HIPAA 非対応。— [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview)

### Inferences
- 「常時稼働のAI社員」を公式機能だけで組むなら、(a) **Projects の coordinator を CEO/planner、threads を各ロール担当**にし、(b) **cloud scheduled task を毎時ハートビート**として coordinator か単独セッションを起こす構成が最短。ただし最短1時間間隔・preview 段階・日次上限の不整合（後述 Gaps）があるため、基幹ループを完全に依存させるのはリスクがある。
- 1分〜数分単位の反応性、ローカルファイル/ツール、独自 hooks が必要なら **自前ホスト（VPS/コンテナ）＋ cron ＋ `claude -p`** が唯一の選択肢。クラウドスレッドは `.claude/settings.json` の hooks・permission rules を読まない（Projects の場合）ため、hook ベースのガードレールは自前ホスト側でしか効かせられない。
- ロール定義は `.claude/agents/<role>.md`（`memory: project` 付き）と `.claude/skills/` に置けば、ローカル・クラウド単独セッション・GitHub Actions のどれでも同じ定義を再利用できる（クラウド単独セッションは "Subagents defined in your repo's `.claude/agents/` directory load automatically"）。
- Agent teams は対話セッション専用かつ experimental なので、無人運用の基盤には不向き。無人運用では subagents / dynamic workflows / 複数の独立 `claude -p` プロセスを使うのが現実的。

### Gaps
- **cloud scheduled task の日次上限の現状が不明**: ローンチ記事（2026-04-14）の「Pro 5 / Max 15 / Team・Enterprise 25 回/日」が現在も有効か、現行ドキュメントの時間あたり制限（100/時）に置き換わったのかを一次ソースで確定できなかった。毎時ハートビート（24回/日）を設計に入れる前に、実アカウントの `claude.ai/code/routines` で確認が必要。
- クラウドセッションの VM スペック（CPU/RAM/ディスク）、無活動タイムアウトの具体的分数、同時実行セッション数の上限値（"limit for tasks Claude can work on at the same time" の数値）は取得した範囲に記載がなかった。
- Remote Control・channels・`/goal`・dynamic workflows・hooks reference・skills・plugins の各ページ本文は未読（インデックスの説明文と他ページからの言及のみ）。`Stop` フックなど本メモに列挙していないイベントは未確認。
- Managed Agents の scheduled deployments の詳細（最短間隔、セッション最大時間、レート制限）は未取得。

---

## 2. 24/7 運用に関わる Claude の料金・制限、サブスクリプション認証の自動実行利用可否、2026年のポリシー変更

### Takeaway
2026-12 時点の公式記述では、**サブスクリプションでログインした `claude -p` / Agent SDK / クラウド scheduled tasks の利用はサブスクリプションの利用枠から消費**され、`claude setup-token` による1年有効の OAuth トークンを CI・スクリプトで使うことも公式に案内されている。一方で「他人向けの製品・サービス」を作る開発者は API キー必須で、サブスク認証の中継は禁止。5月に発表された「Agent SDK Credit への分離」は6月15日に**一時停止**され、10月7日からは Max/Ultra/Team に**月次 API クレジット**（$100 / $200 / 最大 $500）が付いた。週次上限があるため、サブスク1本で複数エージェントを24時間回す設計は上限到達が現実的な制約になる。

### Cited Findings

#### 2-1. サブスクリプションプラン（claude.com/pricing、2026-12-16 取得）
- Pro: 年払い月額 $17（$200 前払い）/ 月払い $20。Claude Code 利用可。Fable は usage credits 経由。月次 API クレジットなし。— [Claude pricing](https://claude.com/pricing)
- Max: $100/月、"5x Pro usage"（5時間枠と週次）、Fable は週次上限の50%まで含む、"$100 a month in API credits"。— [Claude pricing](https://claude.com/pricing)
- Ultra: $200/月、"No 5-hour limit"（verified accounts）、"10x Pro usage every week"、"$200 a month in API credits"。— [Claude pricing](https://claude.com/pricing)
- Team: Standard 席 $20/席/月（年払い）または $25（月払い）、Premium 席 $100/席/月（年払い）または $125、Premium は "5x more usage than standard seats"、プール型 API クレジット最大 $500/月。Enterprise: $20/席/月 + 使用量は API レートで課金。— [Claude pricing](https://claude.com/pricing)
- プラン改称（二次情報）: 2026-10-30 に Max 20x → Ultra、Max 5x → Max に改称、価格据え置き。— [buildmvpfast（検索要約のみ）](https://www.buildmvpfast.com/blog/claude-max-plan-changes-ultra-5-hour-limit-2026); [The New Stack（検索要約のみ）](https://thenewstack.io/claude-ultra-session-limit/)

#### 2-2. 利用上限の仕組み
- "Pro and Max users get a five-hour session cap plus a weekly cap. Ultra uses a weekly cap only"（verified Ultra は5時間制限なし）。Max と Ultra には Fable 専用の別枠週次上限もある。Claude Code と Claude アプリは同じ枠を共有（"all activity in both tools counts against the same limits"）。この記事にはプランごとのプロンプト数・時間の目安は載っていない。— [Using Claude Code with your Pro or Max plan](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)
- 上限到達時: usage credits を有効化（"standard API rates" で課金）、Console アカウントに切り替えて API クレジット購入、リセット待ちのいずれか。"Monthly API credits included with Max or Ultra can't be used in Claude Code or the Claude apps, including for usage credits." — [support 11145838](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)
- 上限到達後の自動再開: v2.1.234 以降、リセット後に中断タスクを自動継続できる（`autoContinueAtUsageLimit`）。ヘッドレスでは `CLAUDE_CODE_RETRY_WATCHDOG` 設定時に `system/api_retry` イベントの `usage_limit.resets_at` でリセット時刻が取れる（v2.1.348+）。— [costs](https://code.claude.com/docs/en/costs); [headless](https://code.claude.com/docs/en/headless)
- 想定利用の前提: "Advertised usage limits for Pro, Max, and Ultra plans assume ordinary, individual usage of Claude Code and the Agent SDK." — [Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
- 参考（古い目安）: 2025-07 時点で Anthropic は Pro ユーザーが週次上限内で Sonnet 4 を 40〜80 時間使えると説明していた（現行プランの数値ではない）。— [TechCrunch 2025-07-28（検索要約のみ）](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/)

#### 2-3. API トークン単価（platform.claude.com、2026-12-16 取得、USD / 100万トークン）
| モデル | 入力 | 5分キャッシュ書込 | 1時間キャッシュ書込 | キャッシュ読取 | 出力 |
|---|---|---|---|---|---|
| Claude Fable 5.2 | $8 | $10 | $16 | $0.20 | $40 |
| Claude Opus 5.5 | $4 | $5 | $8 | $0.20 | $20 |
| Claude Opus 5 / 4.8 / 4.7 / 4.6 / 4.5 | $5 | $6.25 | $10 | $0.50 | $25 |
| Claude Sonnet 5.5 | $2 | $2.50 | $4 | $0.10 | $10 |
| Claude Sonnet 5 | $2 | $2.50 | $4 | $0.20 | $10 |
| Claude Haiku 5.5（プロンプト ≤100k トークン） | $0.10 | $0.125 | $0.20 | $0.01 | $0.50 |
| Claude Haiku 5.5（プロンプト >100k トークン） | $0.50 | $0.625 | $1 | $0.05 | $2.50 |
| Claude Haiku 4.5 | $1 | $1.25 | $2 | $0.10 | $5 |
— [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Batch API は入出力とも50%引き（例: Opus 5.5 $2/$10、Sonnet 5.5 $1/$5）。Fast mode は Fable 5.2 $16/$80、Opus 5.5 $8/$40。Claude 4.6 以降（Haiku 5.5 除く）は 1M コンテキストを標準単価で提供。4.7 以降のトークナイザは同じテキストで約30%多くトークンを生む。— [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- ツール課金: Web search $10/1,000 検索、Web fetch は追加料金なし、code execution は web search/fetch 併用時無料。— [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Managed Agents: トークン（標準単価）+ **セッションランタイム $0.08/セッション時間**（`running` 状態のみ計測、idle は非課金）。公式例: Opus 5.5 で1時間・入力5万/出力1.5万トークン = $0.58。Batch 割引は適用外。— [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- "The Claude API has no free tier or self-serve trial"、最低購入 $5。— [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- 公式の推奨モデル選定: "Start with Claude Opus 5.5 for most workloads. Then, try a lower effort level, Claude Sonnet 5.5, or Claude Haiku 5.5, and compare cost per completed task." — [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

#### 2-4. 実コストの目安（公式）
- エンタープライズ平均: "around $13 per developer per active day and $150-250 per developer per month, with costs remaining below $30 per active day for 90% of users." — [Manage costs](https://code.claude.com/docs/en/costs)
- 長時間セッションが枠を食う理由: 毎リクエストで全会話を送る／キャッシュ失効後の初回はフルコンテキスト再処理／セッションスコープ scheduled task は idle 中も毎回フルコンテキスト送信／subagents・workflows・teammates は各自がリクエストを送る。— [Manage costs](https://code.claude.com/docs/en/costs)
- 無人ループの実例コスト: 16 並列エージェントで C コンパイラを作った実験は約2,000 セッション・2週間・入力20億/出力1.4億トークンで "just under $20,000"。— [Building a C compiler with a team of parallel Claudes (2026-02-05)](https://www.anthropic.com/engineering/building-c-compiler)
- planner/generator/evaluator ハーネスの実例: Opus 4.5 でソロ 20分 $9 に対しフルハーネス 6時間 $200、簡略化 V2（Opus 4.6）で 3時間50分 $124.70。— [Harness design for long-running apps (2026-03-24)](https://www.anthropic.com/engineering/harness-design-long-running-apps)

#### 2-5. サブスクリプション認証を自動実行に使えるか（公式の現行記述）
- 長期トークン: "For CI pipelines, scripts, or other environments where interactive browser login isn't available, generate a one-year OAuth token with `claude setup-token`" → `CLAUDE_CODE_OAUTH_TOKEN` に設定。"This token authenticates with your Claude subscription and requires a Pro, Max, Ultra, Team, or Enterprise plan. It can't establish Remote Control sessions or fetch claude.ai connectors. MCP servers you configure locally still work." — [Authentication](https://code.claude.com/docs/en/authentication)
- 認証の優先順位: クラウドプロバイダ → `ANTHROPIC_AUTH_TOKEN` → `ANTHROPIC_API_KEY` → `apiKeyHelper` → `CLAUDE_CODE_OAUTH_TOKEN` → profile/federation → `/login` のサブスク OAuth。"In non-interactive mode (`-p`), the key is always used when present." つまり **`ANTHROPIC_API_KEY` が環境にあるとサブスクではなく API 課金になる**。— [Authentication](https://code.claude.com/docs/en/authentication)
- 適用範囲: `apiKeyHelper` / `ANTHROPIC_API_KEY` / `ANTHROPIC_AUTH_TOKEN` は "the CLI and the surfaces that wrap it, including the VS Code extension, the Agent SDK, and GitHub Actions" に適用。一方 "Cloud sessions always use your subscription credentials."（クラウド環境に API キーを置いても上書きされない）。— [Authentication](https://code.claude.com/docs/en/authentication)
- ログイン期限: 通常のサブスクログインには期限があり `claude auth status --text` で "Sign-in ends: between ... and ..." を確認できる。"Using Claude Code doesn't extend the login." "Renewing early matters most for sessions that run unattended." — [Authentication](https://code.claude.com/docs/en/authentication)
- 現行の課金先（サポート記事、表示日付 2026-10-30）: **2026-06-15 更新** = 予告していた Agent SDK 利用の変更は一時停止、"Agent SDK, `claude -p`, and third-party app usage still draw from subscription limits"。**2026-10-07 更新** = Max・Ultra・Team に月次 API クレジット。サインイン済みプランでの Agent SDK / `claude -p` 利用は引き続きサブスク枠から消費。— [Use the Claude Agent SDK with your Claude plan](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)
- 月次 API クレジットの中身: Max $100 / Ultra $200 / Team は Standard 席 $20・Premium 席 $100 をプールし上限 $500。対象は "Claude API, Claude Managed Agents, the Claude Agent SDK, and playground"、対象外は "Claude Code, extra usage in the Claude apps"。繰越なし。加入7日後から請求可。Free・Pro・Enterprise は対象外。枯渇時は "API requests stop until your next monthly API credits arrive. Usage is never charged to your Claude plan." ワークスペース単位の spend limit で上限設定可。— [API credits for Max, Ultra, and Team plans](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)
- 利用規約上の線引き: "OAuth authentication is intended exclusively for purchasers of Claude Free, Pro, Max, Ultra, Team, and Enterprise subscription plans and is designed to support ordinary use of Claude Code and other native Anthropic applications." / "Developers building products or services that interact with Claude's capabilities, including those using the Agent SDK, should use API key authentication ... Anthropic does not permit third-party developers to offer Claude.ai login into their own applications, or to route requests through Free, Pro, Max, or Ultra plan credentials on behalf of their users." / "Anthropic reserves the right to take measures to enforce these restrictions and may do so without prior notice." — [Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
- 製品への組み込み条件: Claude Code を製品・ホスト型サンドボックスにプリインストール/実行する場合は Commercial Terms への同意が必要で、"The Claude Code binary must not be modified"、"Customers may not pay for, resell, or intermediate Claude usage on their end users' behalf."— [Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)

#### 2-6. 2026年のポリシー変更の時系列（二次情報を含む）
- 2026-02-19〜20: Anthropic が文書を更新し、サブスク OAuth トークンをサードパーティツールで使うことは規約違反と明確化。— [The Register 2026-02-20（検索要約のみ）](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access); [GIGAZINE（検索要約のみ）](https://gigazine.net/gsc_news/en/20260220-anthropic-third-party-block)
- 2026-04: 取り締まり強化。OpenClaw などサードパーティハーネスはサブスク枠ではなく "extra usage" 課金に。— [Hongkiat（検索要約のみ）](https://www.hongkiat.com/blog/anthropic-closed-openclaw-loophole/)
- 2026-05-13〜14: サードパーティ利用を再許可するが、Agent SDK・`claude -p`・GitHub Actions・サードパーティアプリを月次 "Agent SDK Credit"（Pro $20 / Max 5x $100 / Max 20x $200、繰越なし）という別枠に移すと発表、6月15日発効予定。— [VentureBeat（検索要約のみ）](https://venturebeat.com/technology/anthropic-reinstates-openclaw-and-third-party-agent-usage-on-claude-subscriptions-with-a-catch); [The Register 2026-05-14（検索要約のみ）](https://www.theregister.com/ai-ml/2026/05/14/anthropic-tosses-agents-into-the-api-billing-pool/5240748)
- 2026-06-15: 上記変更を**一時停止**（公式）。— [support 15036540](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)
- OpenClaw 側の現行ドキュメントも同じ認識: "Anthropic's June 15, 2026 support update paused the previously announced separate Agent SDK credit plan." 認証は API キー / Claude CLI 再利用 / setup-token の3方式で、"For shared production automation, use an Anthropic API key instead of Claude CLI." "Anthropic token auth expires and can be revoked. For new setups, use an Anthropic API key instead." — [OpenClaw docs: Anthropic provider](https://raw.githubusercontent.com/openclaw/openclaw/main/docs/providers/anthropic.md)

### Inferences
- **個人が自分のサブスクで自分の自動化を回す**（`claude -p` + `CLAUDE_CODE_OAUTH_TOKEN`、クラウド scheduled tasks）ことは、2026-12 時点の公式ドキュメント上は想定された使い方で、消費はサブスク枠。ただし (1) 「ordinary, individual usage」という前提、(2) 2月→4月→5月→6月と半年で4回方針が動いた経緯、(3) "may do so without prior notice" の留保から、**収益事業の基幹を「サブスク枠の24時間フル消費」に依存させるのは事業継続リスクが高い**。課金経路を API キーに切り替えられる設計（環境変数ひとつで切替）にしておくのが安全。
- 第三者にサービスとして提供する（顧客のリクエストを自分のサブスク認証で処理する）構成は規約上不可と読める。顧客向けに Claude を動かす部分は API キー（または Managed Agents）で組む必要がある。
- コスト試算の例（**仮定に基づく推定**）: 1回のハートビートが「キャッシュ読取 30万トークン + 非キャッシュ入力 3万 + 出力 1万」の場合、Opus 5.5 で約 $0.38/回（0.3×$0.20 + 0.03×$4 + 0.01×$20）、Sonnet 5.5 で約 $0.19/回。毎時24回なら Opus 5.5 約 $9/日（約 $275/月）、Sonnet 5.5 約 $4.6/日（約 $137/月）。ロール数を掛けると線形に増える。Max（$100）/ Ultra（$200）のサブスク枠と月次 API クレジットの組み合わせで、少数ロール・毎時程度なら賄える可能性があるが、週次上限の実測が必要。
- 月次 API クレジット（Max $100 / Ultra $200）は Managed Agents・Agent SDK（API キー認証）に使えるため、「対話・開発はサブスク枠、無人バッチは API クレジット」という二本立てが組める。
- ハートビート間隔が5分を超えるとプロンプトキャッシュ（5分 TTL）が切れてフルコンテキスト再処理になる。毎回「新しいセッション + 小さな状態ファイル」で始める設計のほうが、長寿命セッションを起こし続けるより安い。

### Gaps
- サポート記事（`claude -p` を**リンク済み Console 組織の API キーで使う場合**は月次 API クレジットの対象、と要約された）と、platform ドキュメント（クレジットは "Claude Code" を対象外とし、Claude Code セッションは "Credit balance too low" になると記載）の間に**解釈の揺れ**がある。API キー認証の `claude -p` が月次クレジットで動くかは実機確認が必要。
- 週次上限の絶対量（時間・トークン・プロンプト数）は公式に非公開で、取得できたのは倍率（Max 5x / Ultra 10x）のみ。
- `anthropics/claude-code-action` の `claude_code_oauth_token` 入力（サブスク認証での Actions 実行）の現行記載は、今回取得した README 抜粋・公式ドキュメント抜粋には現れず未確認（認証ドキュメントは `CLAUDE_CODE_OAUTH_TOKEN` を「CI pipelines and scripts」用と説明しているのみ）。
- 2月・4月・5月のポリシー変更は報道（検索要約）ベースで、当時の公式文面は未取得。
- usage credits（旧 extra usage）の月次上限設定の詳細、Team/Enterprise での scheduled task の席あたり枠は未確認。

---

## 3. OpenAI Codex ほか競合の無人運用機能（Claude Code との比較）

### Takeaway
Codex は「ローカル CLI（`codex exec` による非対話実行）」「Codex cloud（chatgpt.com/codex）」「デスクトップアプリの automations」「GitHub Action（`openai/codex-action`）」という Claude Code とほぼ対称な構成を持つことまでは確認できたが、**公式ドキュメントのホストがこの環境から到達不能だったため、料金・上限・automations の仕様は一次確認できていない**。Gemini CLI、Hermes Agent、OpenClaw はリポジトリから確認。Jules・Cursor・Devin・Manus・Muse Spark は未確認。

### Cited Findings
- Codex CLI: "a coding agent from OpenAI that runs locally on your computer." スター 138.7k、Apache-2.0。認証は ChatGPT プラン（Plus / Pro / Business / Edu / Enterprise）でのサインイン推奨、API キーも可（追加設定要）。IDE（VS Code / Cursor / Windsurf）、デスクトップアプリ（`codex app`）、Codex Web（"cloud-based agent from OpenAI"、chatgpt.com/codex）。— [openai/codex](https://github.com/openai/codex)
- 非対話モード: リポジトリの `docs/exec.md` は `https://developers.openai.com/codex/noninteractive` へのリンクのみ（本文は取得不可）。— [openai/codex docs/exec.md](https://raw.githubusercontent.com/openai/codex/main/docs/exec.md)
- GitHub Action: `openai/codex-action`（スター 1.3k）は Codex を GitHub Actions 内で非対話実行。入力は `openai-api-key` / `prompt` / `prompt-file` / `sandbox` / `safety-strategy` / `model` / `codex-args` / `output-file`。認証は API キー（Responses API へのプロキシ経由）または OIDC。`safety-strategy` は `drop-sudo`（既定）/ `unprivileged-user` / `read-only` / `unsafe`（"Only use this when you fully trust the prompt."）。— [openai/codex-action](https://github.com/openai/codex-action)
- Codex automations（検索要約のみ）: スケジュールとトリガーで定期タスクを実行。"local automations work best when your laptop is awake and Codex is running"。— [OpenAI Academy: Codex automations](https://openai.com/academy/codex-automations)
- Codex 課金（検索要約のみ）: レートカードは "local tasks, cloud tasks, automations, code review and delegated workers" に適用され、モデルと実トークン（入力・キャッシュ入力・出力）で課金。2026-04 にトークンベースのクレジット制へ移行したとの二次情報。上限は5時間ウィンドウ単位で、ある二次情報では Plus が "roughly 45-225 local messages, 10-60 cloud tasks"（出典間で数値が揺れる）。Enterprise/Edu のフレキシブル料金は固定レート制限なし。— [Codex rate card](https://help.openai.com/en/articles/20001106-codex-rate-card); [Codex pricing](https://developers.openai.com/codex/pricing); [eesel（二次）](https://www.eesel.ai/blog/openai-codex-app-macos-rate-limits)
- サードパーティ実装から見た Codex の無人実行: ccswarm は Codex プロバイダを "Non-interactive `codex exec`" として実装し、read-only 強制は "Codex enforces it; Claude does not yet" と記載。— [nwiizo/ccswarm](https://github.com/nwiizo/ccswarm)
- Gemini CLI: スター 110.0k、Apache-2.0。ヘッドレスは `gemini -p`、`--output-format json` / `stream-json`。MCP は `~/.gemini/settings.json`、`GEMINI.md` コンテキストファイル、checkpointing、sandboxing。README は "No free tier or Google AI plans" とし、無料の個人利用は Antigravity CLI に移すと記載、Gemini 4+ モデルには最適化されていないとも記載。— [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)
- OpenClaw: スター 396.3k、MIT、`main` に 143,738 コミット。"runs on your own computer and works through the chat apps you already use"（Discord / iMessage / Slack / Teams / Telegram / WhatsApp ほか20+）。Gateway がセッション・ツール・イベント・チャンネル接続のローカル制御プレーン。Claude・Codex・ローカルモデルは差し替え可能なプラグイン。セキュリティ注意: "Tools run on the host for the main session unless you configure sandboxing."、受信メッセージは untrusted 扱い。— [openclaw/openclaw](https://github.com/openclaw/openclaw)
- Hermes Agent（Nous Research）: スター 273.2k、MIT。"The agent that grows with you." 完了タスクを再利用可能なスキル化、組み込み cron スケジューラ、Telegram/Discord/Slack/WhatsApp/Signal ゲートウェイ、サブエージェント生成、モデルは Nous Portal / OpenRouter / OpenAI / カスタムエンドポイント。— [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)
- エージェントランタイムの広がり（Paperclip のアダプタ一覧）: OpenClaw、Claude Code、Codex、Cursor（+ Cloud）、Gemini CLI、OpenCode、Pi、Hermes、Grok Build、Kimi Code、GitHub Copilot、Google Antigravity。— [paperclipai/paperclip](https://github.com/paperclipai/paperclip)

### Inferences
- Claude Code と Codex は「CLI のヘッドレス実行」「クラウドタスク」「スケジュール実行」「GitHub Action」「サブスクログイン or API キー」という同じ4〜5面で競合しており、上位のオーケストレータ（Paperclip / Gas Town / ruflo / multi-agent-shogun / vibe-kanban）はどれも両方をランタイムとして差し替え可能にしている。したがって**ロール定義・タスクボード・状態ファイルをランタイム非依存（Markdown / JSON / git）にしておけば、片方の料金・ポリシー変更時に乗り換えられる**。
- 確認できた範囲では、Claude 側の強みは「クラウド scheduled tasks が cron/API/GitHub の3トリガーを1つの保存済み構成に束ね、auto mode 分類器と untrusted ペイロード包装まで公式に文書化されている」点。Codex automations はローカルアプリ稼働前提という記述（検索要約）があり、クラウド側で cron 起動できるかは未確認。

### Gaps
- **Codex 公式ドキュメント未取得**（`developers.openai.com` 到達不可）: `codex exec` の正確なフラグ（`--full-auto`、`--sandbox`、`--json`、`--output-schema` 等）、CI での認証（`CODEX_API_KEY`）、Codex cloud タスクの仕様、automations の最短間隔・クラウド実行可否、プラン別上限とレートカードの数値は一次確認できていない。上記の課金・上限の記述は検索要約ベースで、数値は出典間で不一致。
- **Google Jules / Cursor background (cloud) agents / Devin / Manus**: 各公式サイトが到達不可、検索予算も枯渇し、料金・スケジュール機能・上限を確認できなかった。
- **Meta の Muse Spark**: エージェント製品の有無を含め、信頼できるソースを取得できなかった（ユーザーの言う "muse" が Muse Spark を指すのか Manus を指すのかも未確定）。
- Gemini CLI の README にある「無料枠なし・Antigravity CLI へ移行」は README 要約からの読み取りで、Google 公式の料金ページは未確認。

---

## 4. 「AI会社」型マルチエージェントの OSS オーケストレーション（Claude Code / Codex 上）とそのアーキテクチャ

### Takeaway
2026年末時点で「組織図・予算・承認ゲート・ハートビート」まで備えた会社運営型の代表は **Paperclip（122.3k★）**、個人アシスタント型の常駐ランタイムは **OpenClaw（396.3k★）/ Hermes Agent（273.2k★）**、開発チーム型は **Gas Town（19.1k★）+ Beads（29.7k★）/ ruflo（84.4k★）/ multi-agent-shogun（1.4k★）**、プロセス規律型は **spec-kit（155.7k★）/ BMAD-METHOD（56.8k★）**、単純ループ型は **Ralph（22.5k★）**。共通する設計は「ロール = プロンプトファイル」「タスク = ファイル or DB のチケット（単一担当 + ロック）」「起床 = cron / イベント / メッセージ」「記憶 = git 管理のファイル」「人間 = 承認ゲートと予算上限」。

### Cited Findings（スター数は 2026-12-16 の GitHub 表示値）

| プロジェクト | ★ / ライセンス / 活動 | アーキテクチャ要約 |
|---|---|---|
| **Paperclip** [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 122.3k / MIT / 9,783 commits、issue 4.3k・PR 2.4k が open | "Open-source orchestration for teams of AI agents." Node.js サーバー + React UI。"If OpenClaw is an employee, Paperclip is the company"。**組織図**（"Your agents have a boss, a title, and a job description"）、**チケット**（会社・プロジェクト・ゴール・親タスクに紐づき、単一担当 + 実行ロック、ブロッカー依存、コメント・文書・添付）、**ハートビート**（割当作業・フォローアップ・設定スケジュールで起床。実装は "DB-backed wakeup queue with coalescing, budget checks, workspace resolution, secret injection, skill loading, and adapter invocation"。"A mention alone does not assign work or wake another agent."）、**Routines**（cron / webhook / API でチケットを定期生成）、**予算**（会社・エージェント・プロジェクト単位、閾値アラート、上限で停止。ただし "usage reporting and in-flight work can delay a stop"）、**ガバナンス**（レビュー/承認ステージ、採用の承認、設定変更の版管理とロールバック）。ストレージは組み込み PostgreSQL + ローカル/S3 ファイル。導入は `npx paperclipai@latest onboard --yes`（Node.js 24.11+）、UI/API は `http://localhost:3100`。ランタイムは Claude Code・Codex・OpenClaw・Cursor・Gemini CLI・Hermes ほか。 |
| **OpenClaw** [openclaw/openclaw](https://github.com/openclaw/openclaw) | 396.3k / MIT / 143,738 commits | ローカル Gateway（制御プレーン）+ チャットチャンネル + スキル/プラグイン（ClawHub で共有）。スケジューラは `openclaw automations`（別名 `openclaw cron`）。旧 heartbeat は "now uses ordinary automation jobs" に移行済みで、初期セットアップ時に **"Proactive check" ジョブ（30分ごと、無効状態で作成）** ができる。`HEARTBEAT.md` はランタイムからは読まれず、doctor がジョブに移行。更新がないチェックは `NO_REPLY` を返す。— [heartbeat docs](https://raw.githubusercontent.com/openclaw/openclaw/main/docs/gateway/heartbeat.md); [automation docs](https://raw.githubusercontent.com/openclaw/openclaw/main/docs/automation/cron-jobs.md) |
| **Hermes Agent** [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 273.2k / MIT | 自己改善ループ（タスク→スキル化→利用中に改良→定期的な記憶保存）、cron スケジューラ、チャットゲートウェイ、サブエージェント。 |
| **Gas Town** [gastownhall/gastown](https://github.com/steveyegge/gastown)（Steve Yegge、`steveyegge/gastown` からリダイレクト） | 19.1k / MIT / 7,783 commits | **Mayor**（"a Claude Code instance with full context about your workspace"、主コーディネータ）、**Town / Rigs**（ワークスペース / git リポジトリ単位のコンテナ）、**Polecats**（"persistent identity but ephemeral sessions" のワーカー）、**Hooks**（"Git worktree-based persistent storage for agent work. Survives crashes and restarts."）、**Convoys**（Beads を束ねた作業単位）、**Witness**（rig ごとのライフサイクル監視）、**Deacon**（全 rig の巡回）、**Refinery**（Bors 型マージキュー、"polecats never push directly to main"）。tmux 3.0+ 必須。"Scale comfortably to 20-30 agents"（素の運用は "4-10 agents become chaotic"）。ランタイムは claude（既定）・gemini・codex・cursor・amp・opencode・copilot ほか。 |
| **Beads** [gastownhall/beads](https://github.com/steveyegge/beads) | 29.7k / MIT | "Distributed graph issue tracker for AI agents, powered by Dolt." "a persistent, structured memory for coding agents"。`bd ready`（ブロッカーなしタスク一覧）、`bd update <id> --claim`（原子的 claim）、`bd dep add`、`bd close`、`bd remember` / `bd prime`。ハッシュ ID（`bd-a1b2`）でブランチ間の衝突回避。`bd setup` が Claude Code・Codex・Cursor 用フックを導入。 |
| **ruflo（旧 claude-flow）** [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | 84.4k / MIT / 10,802 commits | "An agent meta-harness for Claude Code and Codex." "Claude Flow is now Ruflo." Queen 主導の階層/メッシュ/適応トポロジ（Raft・Byzantine・Gossip 合意と記載）、98〜100+ エージェント定義（README 内で数値不一致）、"12 auto-triggered workers"、27 hooks、HNSW インデックスの AgentDB メモリ、MCP サーバー（`npx -y ruflo@latest mcp start`）。`init` でプロジェクトに agents・hooks・memory・MCP を追加。 |
| **multi-agent-shogun** [yohey-w/multi-agent-shogun](https://github.com/yohey-w/multi-agent-shogun) | 1.4k / MIT / v5.1.0、372 commits | 人間（Lord）→ **Shogun** → **Karo**（管理）→ **Ashigaru ×7** + **Gunshi**（軍師）の計10エージェント。tmux 2セッション。通信は **ディスク上の YAML ファイル**、"Event-driven communication (Zero Polling)"（`inotifywait` でカーネルイベント待ち、tmux の nudge は「メールあり」の通知のみ）。`dashboard.md` は Karo のみが書く（単一ライター）。Memory MCP（`memory/shogun_memory.jsonl`）。Claude Code・Codex・Copilot・Kimi Code・OpenCode・Cursor・Antigravity 対応。作者の主張: API は "$100+/hour"、定額 CLI サブスクは "~$200/month"（作者推定）。 |
| **cc-company** [Shin-sibainu/cc-company](https://github.com/Shin-sibainu/cc-company) | 359 / MIT / 18 commits | 「Claude Codeで仮想会社組織を構築・運営するプラグイン」。`/plugin marketplace add Shin-sibainu/cc-company` → `/plugin install company@cc-company` → `/company`。**秘書室が常設の単一窓口**（TODO・壁打ち・メモ）、必要に応じて PM・リサーチ・マーケ・開発・経理・営業・クリエイティブ・人事の部署を追加（"最初は秘書だけ"、v1 の CEO 部署は廃止）。状態は `.company/` 配下の Markdown（`CLAUDE.md`、`secretary/inbox/`、`secretary/todos/YYYY-MM-DD.md`、`secretary/notes/`）。自律スケジューラは持たない（対話起動型）。 |
| **claude-squad** [smtg-ai/claude-squad](https://github.com/smtg-ai/claude-squad) | 9.0k / AGPL-3.0 | tmux（エージェントごとの端末）+ git worktree（タスクごとのブランチ）+ TUI。Claude Code・Codex・Gemini・Aider を並走。`-y, --autoyes`（experimental）で自動承認。 |
| **ccswarm** [nwiizo/ccswarm](https://github.com/nwiizo/ccswarm) | 157 / MIT / 170 commits | Rust 製 "workflow engine for AI coding agents"。YAML フロー（plan → Sangha quorum → implement → review → fix）、NDJSON イベント記録、Claude / Codex プロバイダ。README 自身が合議の受け入れ保証・undo などを未実装と明記（初期段階）。 |
| **BMAD-METHOD** [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 56.8k / MIT / v7 | "Breakthrough Method for Agile Ai Driven Development"。`bmad`（Chief of Staff）+ 名前付き専門エージェント（Mary / John / Sally / Winston / Sofia / Amelia）。Fast Lane（小変更は直接ビルド）と Full Depth（明確化→計画→設計→分割→ビルド）。成果物は `_bmad-output/`、カスタムは `_bmad/custom/`。"Built on the open Agent Skills format"。`npx bmad-method install -m method -t claude-code -y`。 |
| **spec-kit** [github/spec-kit](https://github.com/github/spec-kit) | 155.7k / MIT | Spec-Driven Development。`specify init`、`/speckit-constitution` → `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement` → `/speckit-converge`。成果物は `.specify/` 配下の Markdown。 |
| **vibe-kanban** [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) | 29.0k / Apache-2.0 | カンバンで課題を計画し、ワークスペース（ブランチ・端末・dev server）単位でエージェントに実行させ、diff をインラインレビュー。`npx vibe-kanban`。**README 冒頭に "Vibe Kanban is sunsetting." と明記（終了予定）**。 |
| **Ralph** [snarktank/ralph](https://github.com/snarktank/ralph) | 22.5k / MIT / 20 commits | PRD の全項目が完了するまで Amp / Claude Code を新規インスタンスで繰り返すループ（6章参照）。 |
| **Ralph playbook** [ghuntley/how-to-ralph-wiggum](https://github.com/ghuntley/how-to-ralph-wiggum) | 1.8k | `specs/*` + `IMPLEMENTATION_PLAN.md` + `AGENTS.md` + `PROMPT_plan.md` / `PROMPT_build.md`（6章参照）。 |
| **Agent Teams（公式）** [docs](https://code.claude.com/docs/en/agent-teams) | — | 1章 1-9 参照。experimental、対話セッション専用。 |
| **awesome-claude-code** [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | 60.1k | 関連ツールの索引。掲載例: Happy Coder（slopus/happy、"Spawn and control multiple Claude Codes in parallel from your phone or desktop"）、Claude Threads（anneschuth/claude-threads、ローカルセッションを Slack/Mattermost スレッドに流して承認）、Nimbalyst、Vibeyard、Repowire、Fusion Harness、利用量モニタ（claude-code-usage-bar、Claude HUD、ccstatusline）。 |

- 取り込む価値が高い設計要素（各 README より）:
  - **単一担当 + 実行ロック付きチケット**（Paperclip、Beads の `--claim`、Agent teams のファイルロック、Carlini の `current_tasks/` ロックファイル）。
  - **単一ライターのダッシュボード**（multi-agent-shogun の `dashboard.md`）。
  - **マージキューを別ロールに分離**し、ワーカーは main に直接 push しない（Gas Town の Refinery）。
  - **予算のハードストップと承認ステージ**（Paperclip）。
  - **ポーリングではなくイベント起床**（multi-agent-shogun の inotify、Paperclip の wakeup queue）。
  - **最初は窓口1人だけ、必要に応じてロール追加**（cc-company）。

### Inferences
- スター数は「会社運営型・常駐アシスタント型」（OpenClaw 396k、Hermes 273k、Paperclip 122k）が「開発チーム型」（Gas Town 19k、claude-squad 9k）を大きく上回っており、SNS で見かける「AI社員が自律的に稼ぐ」系の発信の多くは Paperclip / OpenClaw / Hermes 系のスタックを指している可能性が高い（スター数は人気の指標であって、収益化の実証ではない）。
- どのフレームワークも「収益を生む業務ロジック」は提供していない。提供しているのは組織図・チケット・起床・予算・承認の**配管**であり、何を作って誰に売るかは別途決める必要がある。
- 小規模（1人運営、3〜6ロール）で始めるなら、Paperclip のような DB + UI サーバーを立てるより、**git リポジトリ内の Markdown/JSON タスクボード + `.claude/agents/` ロール定義 + cron**（cc-company / Ralph / Anthropic quickstart の折衷）のほうが、依存が少なく公式クラウド scheduled tasks にもそのまま載る。エージェント数が10を超えたら Beads や Paperclip のチケット/ロック機構を検討、という段階設計が妥当。
- vibe-kanban の終了予告、claude-flow→ruflo の改名、gastown の org 移転、OpenClaw の heartbeat→automations 移行と、この領域のツールは半年単位で形が変わる。特定フレームワークの内部形式に状態を閉じ込めず、プレーンファイルに置くべき。

### Gaps
- 各リポジトリの最新リリース日・直近コミット日は GitHub ページの取得結果に含まれず未確認（コミット総数と open issue/PR 数のみ）。
- Paperclip の詳細仕様（ハートビート間隔の既定値、予算の単位、アダプタごとの認証方式）、Gas Town の GUPP 原則の定義は README 抜粋の範囲外で未確認。
- 2026年後半に登場した新規プロジェクトの網羅的探索は、検索予算枯渇のため実施できていない（awesome-claude-code の Agent Orchestration / Ralph セクションも取得が途中で切れた）。
- これらのフレームワークを使って実際に収益を上げた事例の検証は本タスクの範囲外（別調査担当）。

---

## 5. 長時間・無人運用のベストプラクティスと既知の落とし穴

### Takeaway
Anthropic 自身の知見は一貫して「**状態はコンテキストではなくファイルと git に置く／1セッション1単位の作業／作る役と評価する役を分ける／ハーネスは最小から始めモデル更新ごとに削る**」。安全面は「auto mode（分類器）は見逃し率17%で人間レビューの代替ではない」「サンドボックスはファイルシステムとネットワークの両方を縛る」「秘密情報はサンドボックス外」「外部から来たテキストは untrusted として包む」「main ブランチは保護ルールで守る」「予算上限をコマンドラインで切る」が公式に文書化された基本形。

### Cited Findings

#### 5-1. セッションをまたぐ状態保持
- 失敗モード（2025-11-26）: (1) 一発で全部作ろうとしてコンテキスト切れ、(2) 後続エージェントが既存の進捗を見て「完成」と早合点、(3) バグや未記録の状態を残して終了、(4) ユニットテストや `curl` だけで完了扱いにしエンドツーエンド未確認。— [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 対策の型: **initializer agent**（初回に `init.sh`・進捗ログ・初回コミット・`feature_list.json` を作る）+ **coding agent**（毎回1機能だけ進め、構造化した更新を残す）。`feature_list.json` は200超の機能を全て failing で初期化し、エージェントは `passes` フィールドしか変更できない（"It is unacceptable to remove or edit tests because this could lead to missing or buggy functionality."）。JSON を選んだ理由は Markdown より上書きされにくいから。— [Effective harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- セッション開始ルーチン: `pwd` → git log と進捗ファイルを読む（"Read the git logs and progress files to get up to speed on what was recently worked on."）→ feature list から最優先の未完了を選ぶ → 新規作業の前に基本的な E2E テストを実行。— [Effective harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- コンテキスト工学（2025-09-29）: "context rot"（コンテキストが伸びるほど想起精度が落ちる）、長期タスクの3技法 = **compaction** / **structured note-taking**（`NOTES.md` のようにコンテキスト外へ永続化）/ **sub-agent architectures**（サブエージェントは数万トークン探索しても "often 1,000-2,000 tokens" の要約だけ返す）。— [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- "context anxiety"（2026-03-24）: モデルがコンテキスト上限が近いと思い込み早めに作業を畳む現象。compaction は "doesn't give the agent a clean slate"、構造化ハンドオフ付きの**コンテキストリセット**が Sonnet 4.5 では必須だったが Opus 4.5 以降は不要になった。— [Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- 並列エージェント向けの環境設計（2026-02-05）: "The test harness should not print thousands of useless bytes."（ログはファイルへ、エラーは grep しやすく）、"Claude can't tell time"（進捗表示は控えめ、`--fast` でサンプル実行）、新しいコンテナは文脈ゼロなので "maintain extensive READMEs and progress files"。— [Building a C compiler](https://www.anthropic.com/engineering/building-c-compiler)

#### 5-2. ループ・ドリフト・自己評価の甘さ
- "agents reliably skew positive when grading their own work." 生成役と評価役の分離は "a strong lever"。評価役も LLM で甘くなりがちだが、独立した評価役を懐疑的にチューニングするほうが "far more tractable"。— [Harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- **sprint contract**: コードを書く前に生成役と評価役が「done の定義」をファイルで合意。評価役は Playwright で実アプリを操作し閾値で採点。— [Harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- ハーネスは簡素に: "Every component in a harness encodes an assumption about what the model can't do on its own"、"find the simplest solution possible, and only increase complexity when needed."（Opus 4.6 では sprint 構造を外し planner + 終了時 evaluator のみに）。— [Harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- 検証器の質: "the task verifier is nearly perfect" でなければ "Claude will solve the wrong problem"。"it is easy to see tests pass and assume the job is done, when this is rarely the case." — [Building a C compiler](https://www.anthropic.com/engineering/building-c-compiler)
- マルチエージェントの適否（2025-06-13）: エージェントはチャットの約4倍、マルチエージェントは約15倍のトークンを使う。向くのは "heavy parallelization"・単一コンテキストに収まらない・多数の複雑なツールを使う仕事。共有コンテキストや依存が多い仕事（多くのコーディング）は不向き。"Agents are stateful and errors compound." 委任時は目的・出力形式・使うツール/ソース・境界を明示（曖昧だと重複作業）。サブエージェントの成果は外部ストアに書き、参照だけ返して "game of telephone" を避ける。— [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- 評価: 約20件の小さな評価セットから始め、LLM judge（事実性・引用正確性・網羅性・ソース品質・ツール効率を 0.0–1.0 + 合否で採点）を使い、人手テストで自動評価の盲点（SEO コンテンツファーム偏重など）を補う。— [multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- セッション間メッセージの暴走: "two sessions that answer each other slowly enough not to be throttled can exchange thousands of messages without a prompt from you, and each delivered message counts toward usage"。— [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging)
- Agent teams の既知の不具合: "Task status can lag: teammates sometimes fail to mark tasks as completed, which blocks dependent tasks."、lead が早期に終了を宣言することがある。— [Agent teams](https://code.claude.com/docs/en/agent-teams)

#### 5-3. コスト上限
- `--max-budget-usd`: 到達時は残りのバックグラウンド作業も停止（v2.1.217 でバックグラウンドサブエージェントにも適用）。`--max-turns` で実行長を制限。`--output-format json` の `total_cost_usd` を実行ごとに記録。— [headless](https://code.claude.com/docs/en/headless); [Changelog](https://code.claude.com/docs/en/changelog)
- API 側: ワークスペース単位の spend limit（"To cap spending on a project, give it its own workspace and set that workspace's spend limit."）。— [API credits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)
- トークン削減: タスク間で `/clear`、CLAUDE.md を200行未満に保ち詳細は skills へ、冗長な出力は subagent に隔離、単純作業の subagent は `model: haiku`、CLI ツール（`gh` 等）は MCP より文脈効率が良い、PreToolUse hook でテスト出力を末尾100行に絞る例。— [Manage costs](https://code.claude.com/docs/en/costs)
- `/loop` の 30日失効は "This bounds how long a forgotten loop can run." という意図的な安全弁。— [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks)

#### 5-4. 権限モードとサンドボックス
- モード一覧: `default`(Manual) / `acceptEdits` / `plan` / `auto` / `dontAsk` / `bypassPermissions`。`bypassPermissions` は "Only use this mode in isolated environments like containers or VMs where Claude Code can't cause damage."（`.git` や `.claude` など protected paths への書き込みもスキップ）。— [Permissions](https://code.claude.com/docs/en/permissions)
- Auto mode の設計（2026-03-25）: ユーザーは手動プロンプトの93%を承認しており "approval fatigue" が起きる。入力層 = ツール出力へのプロンプトインジェクション検知プローブ、出力層 = 実行前のトランスクリプト分類器（Sonnet 4.6、2段階）。既定ブロックは20超のルール・4群（破壊/流出、セキュリティ態勢の劣化、信頼境界越え、レビュー回避・他者への影響 = main への直接 push や本番デプロイ等）。実測: 実トラフィック偽陽性 0.4%、**実際の行き過ぎ行動の見逃し 17%**、合成流出の見逃し 5.7%。"is not a drop-in replacement for careful human review on high-stakes infrastructure." — [How we built Claude Code auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode)
- Auto mode の運用仕様: 分類器が3回連続または通算20回ブロックすると auto mode が一時停止しプロンプトに戻る。既定で信頼するのは作業ディレクトリと現リポジトリの remote のみで、それ以外は `autoMode.environment` に追加。**push や PR 作成に人間チェックポイントを置くには `permissions.ask`**。全プロバイダで利用可。— [Permission modes](https://code.claude.com/docs/en/permission-modes); [Configure auto mode](https://code.claude.com/docs/en/auto-mode-config)
- エージェント間の承認偽装対策: auto mode の分類器は "treats an approval claim relayed from another agent as untrusted input rather than confirmation from you"、`SendMessage` は権限プロンプトに回答できない。— [Agent teams](https://code.claude.com/docs/en/agent-teams)
- サンドボックス（2025-10-20）: "effective sandboxing requires _both_ filesystem and network isolation."（ネットワーク隔離なしでは SSH 鍵等を流出でき、ファイルシステム隔離なしではサンドボックスを脱出できる）。Linux bubblewrap / macOS seatbelt。社内では権限プロンプトを84%削減。— [Beyond permission prompts: Claude Code sandboxing](https://www.anthropic.com/engineering/claude-code-sandboxing)
- サンドボックスは v2.1.341 以降、一般的な認証情報の場所を既定で隠す。無人実行で sandbox 外リトライの承認者がいなければ拒否される。— [headless](https://code.claude.com/docs/en/headless)
- "A Bash or PowerShell permission rule can miss the same command written another way, so it isn't a security boundary." — [Debug your configuration](https://code.claude.com/docs/en/debug-your-config)
- 無人実行で頻出する設定変更: v2.1.340 以降 accept-edits モードは `mv` のたびに確認するため、"Headless, background, and scheduled runs need an allow rule such as `Bash(mv *)`"。— [CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)

#### 5-5. プロンプトインジェクション・秘密情報・監査
- 外部入力の包装: API トリガーの `text` は `<routine-fire-payload>` で包まれ untrusted 扱い。"Anyone holding the bearer token can send `text`, so the wrapper makes fire text from a leaked token arrive labeled as untrusted data rather than as direct instructions"。プロンプト側が明示的にペイロードを参照しない限り不活性。— [routines](https://code.claude.com/docs/en/routines)
- 秘密情報: クラウド環境の環境変数は "visible to anyone who uses the environment" なので、API キーは **network secrets**（サンドボックス外に保管し、該当ホストへのリクエストに外側で付与）へ。git 認証情報と署名鍵はサンドボックス外、スコープ付き資格情報のプロキシ経由。— [routines](https://code.claude.com/docs/en/routines); [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web); [sandboxing post](https://www.anthropic.com/engineering/claude-code-sandboxing)
- ネットワーク遮断の限界: "With network access disabled, Claude Code can still communicate with the Anthropic API, which may allow data to exit the VM." — [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)
- ブランチ保護: "Before you leave a cloud scheduled task running, protect `main` with a GitHub branch rule the task can't bypass. And watch the first few runs of anything new before trusting it unattended." ただし接続した GitHub アクセスがバイパスできるルールは push を止めない。— [Best practices](https://code.claude.com/docs/en/best-practices); [routines](https://code.claude.com/docs/en/routines)
- コネクタは最小に: 既定で全コネクタが含まれ書き込みも可能なので不要なものは外す。— [routines](https://code.claude.com/docs/en/routines)
- 無人ループの安全則（Ralph playbook）: `--dangerously-skip-permissions` を使うならサンドボックスが唯一の境界。"It's not if it gets popped, it's when. And what is the blast radius?" 必要最小限の API/デプロイキーだけ渡し、ネットワークを絞り、Docker サンドボックスや E2B などのリモート環境で動かす。— [ghuntley/how-to-ralph-wiggum](https://github.com/ghuntley/how-to-ralph-wiggum)
- Anthropic の autonomous-coding デモの多層防御: OS サンドボックス + プロジェクトディレクトリ限定のファイル操作 + **Bash コマンド allowlist**（`ls` `cat` `head` `tail` `wc` `grep` `npm` `node` `git` `ps` `lsof` `sleep` `pkill`、それ以外は security hook がブロック）。— [claude-quickstarts/autonomous-coding](https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding)
- 監査ログ: `--output-format stream-json` は `permission_denied` メッセージと最終結果の `permission_denials` を出す。`system/init` の `mcp_server_errors` / `plugin_errors` で CI を失敗させられる。Agent SDK / Claude Code は OpenTelemetry でトレース・メトリクス・イベントを外部へ出力可能（"the only option that streams per-user token and cost metrics into your own observability stack in near real time"）。`/schedule` で実行履歴の理由を問い合わせ可（v2.1.227+）。— [headless](https://code.claude.com/docs/en/headless); [Manage costs](https://code.claude.com/docs/en/costs); [routines](https://code.claude.com/docs/en/routines)
- GitHub コメント経由の連鎖起動: auto-fix の返信はユーザー名義で投稿され、`issue_comment` 起動の自動化（Atlantis・Terraform Cloud 等）を誤起動しうる。— [claude-code-on-the-web](https://code.claude.com/docs/en/claude-code-on-the-web)
- 第三者スキルの供給網リスク: OpenClaw は受信メッセージを untrusted 扱いとし、DM 可能チャンネルは未知の送信者をペアリング必須にしている。メインセッションのツールは sandboxing を設定しない限りホスト上で実行される。— [openclaw/openclaw](https://github.com/openclaw/openclaw)

### Inferences
- 外向き・不可逆な操作（公開投稿、メール送信、課金・支払い、本番デプロイ、main へのマージ）は、**エージェントに実行権限そのものを持たせず「下書き/PR/承認待ちキューを作るところまで」に留める**のが、公式機能と矛盾しない最も確実な承認ゲート。具体的には (a) クラウド側は `claude/` ブランチ + ブランチ保護 + PR レビュー、(b) ローカル側は `permissions.ask` と `PreToolUse` hook、(c) コネクタは読み取り中心に絞る、の3点。auto mode 分類器の見逃し17%という公表値は、分類器を唯一の防壁にしてはいけない根拠になる。
- Web やメール受信箱を読むエージェント（researcher / support）と、秘密情報や外部送信能力を持つエージェント（marketer / deployer）を**別セッション・別環境に分け**、前者の出力はファイル（要約）経由でのみ後者に渡す構成にすると、プロンプトインジェクションが「秘密 + 外部送信」に同時に届く経路を断てる（Anthropic のサンドボックス記事の「ファイルシステムとネットワークの両方を縛る」論理の延長）。
- QA/evaluator ロールは「生成役とは別プロンプト・別セッション・できれば別モデル設定」で、事前に合意した合格基準ファイルに対して採点させる。CEO/planner の自己評価に任せない。
- ドリフト対策は「毎回新しいセッション + 状態ファイル読込」「1回1タスク」「同一タスクの連続失敗回数を状態ファイルに記録し、N回で人間へエスカレーション」「日次の予算上限」の組み合わせが、取得した各ソースの共通項。

### Gaps
- Simon Willison の "lethal trifecta"、Meta の "Agents Rule of Two" など外部の代表的なプロンプトインジェクション論考は、ホスト到達不可・検索予算枯渇のため一次取得できていない（本メモには引用していない）。
- Anthropic の secure deployment ガイド（`agent-sdk/secure-deployment`）、Bash sandboxing reference、hooks reference の本文は未読。
- OpenClaw / ClawHub の悪性スキル事案など 2026 年のセキュリティインシデントの事実関係は未確認。
- 受信メールを読むエージェント固有の公式ガイダンスは見つけられていない。

---

## 6. 最小で実績のある「ハートビート」設計と、公開されているリファレンス実装

### Takeaway
公開実装はどれも同じ骨格に収束している: **「タイマーが新しいセッションを起こす → 状態ファイルとタスクボードを読む → 1単位だけ作業する → 検証する → コミットして進捗ログを書く → 終了（次回はタイマー任せ）」**。最小形は `while :; do cat PROMPT.md | claude ; done`（Ralph）、Anthropic 公式の参照実装は `claude-quickstarts/autonomous-coding`、並列版は Carlini のロックファイル方式、マネージド版は cloud scheduled task（毎時）。

### Cited Findings

#### 6-1. 公開リファレンス実装
- **Ralph の最小形**: `while :; do cat PROMPT.md | claude ; done`。"Each restart gets a fresh context window, and the plan file on disk carries state between iterations." 拡張版は `PROMPT_plan.md` / `PROMPT_build.md` を引数で切替、反復回数上限、各回後に git push。3フェーズ = 要件定義（`specs/*` をトピックごとに1ファイル）→ planning モード（spec と既存コードを比較し優先順位付きタスクリストを書く、実装もコミットもしない）→ building モード（毎回1タスクを選び実装・検証・計画更新・コミット）。原則: "Tight tasks + 1 task per loop = 100% smart zone context utilization"、backpressure（テスト・型チェック・lint・ビルドが不合格作業を弾く）、"Use subagents as memory extension"。使用フラグ: `-p`、`--dangerously-skip-permissions`、`--output-format=stream-json`、`--model opus`（タスクが明確なら `sonnet`）、`--verbose`。`IMPLEMENTATION_PLAN.md` は使い捨てで再生成可、`AGENTS.md` は短い運用ガイドに留め進捗は書かない。— [ghuntley/how-to-ralph-wiggum](https://github.com/ghuntley/how-to-ralph-wiggum)
- **snarktank/ralph**: `./scripts/ralph/ralph.sh --tool claude [max_iterations]`（既定10回）。"Each iteration is a fresh instance with clean context." 反復間の記憶は git 履歴・`progress.txt`・`prd.json`・更新された `AGENTS.md`。毎回 `passes: false` の最優先ストーリー1件のみ。ストーリーは "small enough to complete in one context window"。コミット前に型チェックとテスト、"CI must stay green"。全ストーリーが `passes: true` になったら `<promise>COMPLETE</promise>` を出力して終了。— [snarktank/ralph](https://github.com/snarktank/ralph)
- **Anthropic 公式 autonomous-coding quickstart**（Claude Agent SDK）: Session 1 = Initializer（`app_spec.txt` を読み `feature_list.json` に200テストケース、プロジェクト構造、git 初期化）、Session 2+ = Coding Agent（"Picks up where the previous session left off, implements features one by one, and marks them as passing in `feature_list.json`"）。各セッションは新しいコンテキスト、進捗は `feature_list.json` と git コミットで永続化、"The agent auto-continues between sessions (3 second delay)"、`--max-iterations`（既定は無制限）、Ctrl+C で中断し同じコマンドで再開。ファイル: `autonomous_agent_demo.py` / `agent.py` / `client.py` / `security.py`（bash allowlist）/ `progress.py` / `prompts/initializer_prompt.md` / `prompts/coding_prompt.md`、生成物に `init.sh`・`claude-progress.txt`・`.claude_settings.json`。所要: 後続セッションは1回 "5-15 minutes"、アプリ全体は "many hours of total runtime across multiple sessions"。実行は `ANTHROPIC_API_KEY` を設定し `python autonomous_agent_demo.py --project-dir ./my_project`。— [claude-quickstarts/autonomous-coding](https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding)
- **Carlini の並列ループ（オーケストレータなし）**: `while true; do` で `claude --dangerously-skip-permissions` に `AGENT_PROMPT.md` を渡し、各セッションを `agent_logs/` に記録（コンテナ内実行を推奨）。bare git リポジトリを各 Docker コンテナの `/upstream` にマウントし、各エージェントは `/workspace` に clone して push。タスクの取り合いは `current_tasks/` への**ロックファイル**で解決（"git's synchronization forces the second agent to pick a different one"）、pull → merge → push → ロック削除。"I don't use an orchestration agent."（各自が "next most obvious" な課題を選ぶ）。役割特化（重複コード統合、性能、出力コード効率、設計批評、ドキュメント）。— [Building a C compiler](https://www.anthropic.com/engineering/building-c-compiler)
- **GitHub Actions cron 版**（公式例）: `on: schedule: - cron: "0 9 * * *"` + `anthropics/claude-code-action@v1` + `prompt` + `claude_args`（`--model`、`--allowedTools`、`--max-turns`）。— [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions)
- **クラウド scheduled task 版**: 保存済みプロンプト + リポジトリ + コネクタを毎時（最短）で起動、毎回 fresh clone、`claude/` ブランチへ push、auto mode。プロンプトは "self-contained and explicit about what to do and what success looks like"。公式の書き方ヒント: "be explicit about what success looks like and what to do with results. The task runs autonomously, so it can't ask clarifying questions."— [routines](https://code.claude.com/docs/en/routines); [Common workflows](https://code.claude.com/docs/en/common-workflows)
- **Desktop 版**: `~/.claude/scheduled-tasks/<task-name>/SKILL.md` をプロンプトとして毎時などで新規セッション起動、スリープ復帰時は直近1回だけキャッチアップ。プロンプトに時刻ガードを書く例: "Only review today's commits. If it's after 5pm, skip the review and post a summary of what was missed." — [Desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)
- **Paperclip のハートビート**: DB の wakeup queue（coalescing、予算チェック、ワークスペース解決、シークレット注入、スキルロード、アダプタ呼び出し）。起床理由は「割当作業・フォローアップメッセージ・設定スケジュール」、任意でタイマーハートビート。— [paperclipai/paperclip](https://github.com/paperclipai/paperclip)
- **OpenClaw**: "Proactive check" ジョブ（30分ごと、既定は無効）。更新がなければ `NO_REPLY` を返し、追加の最終回答リクエストを発生させない。— [OpenClaw heartbeat docs](https://raw.githubusercontent.com/openclaw/openclaw/main/docs/gateway/heartbeat.md)
- **セッション開始ルーチンの公式版**: `pwd` → git log・進捗ファイル読込 → タスクリストから最優先を選択 → 既存機能の E2E スモークテスト → 1機能実装 → コミット + 進捗更新。— [Effective harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

#### 6-2. ヘッドレス実行で使える部品（公式ドキュメントで確認済みの記法）
- 無人・ガード付きの1回実行: `claude -p "<prompt>" --permission-mode auto --permission-prompts none`（公式例そのまま）。— [headless](https://code.claude.com/docs/en/headless)
- セッション ID の取得と継続: `session_id=$(claude -p "Start a review" --output-format json | jq -r '.session_id')` → `claude -p "Continue that review" --resume "$session_id"`。— [headless](https://code.claude.com/docs/en/headless)
- 構造化結果: `--output-format json --json-schema '<schema>'` → `.structured_output`（存在チェック必須）。— [headless](https://code.claude.com/docs/en/headless)
- 終了コード: 成功 0、失敗は非0、SIGTERM は 143。— [headless](https://code.claude.com/docs/en/headless)
- 長いコマンド: `BASH_DEFAULT_TIMEOUT_MS=300000 claude -p "<prompt>"`。— [headless](https://code.claude.com/docs/en/headless)

### Inferences
- 上記の公開実装を重ねると、**マルチロール「AI会社」の最小ハートビート**は次の形になる（設計案＝推論、各部品は出典あり）:
  1. **状態はすべて git リポジトリ内のファイル**: `company/STATE.md`（現在の目標・KPI・直近の決定、短く保つ）、`company/board/*.md` または `tasks.json`（1タスク1エントリ、`status` / `owner` / `attempts` / `acceptance` フィールド。エージェントが変更できるフィールドを限定）、`company/log/YYYY-MM-DD.md`（追記のみの進捗ログ）、`company/inbox/`（人間からの指示・承認結果）、`company/outbox/`（承認待ちの外向きアクション）。ロール定義は `.claude/agents/{ceo,researcher,writer,engineer,qa,marketer}.md`（`memory: project`）。
  2. **起床**: (A) cloud scheduled task（毎時、`7 * * * *` のように正時を外す）または (B) 自前ホストの cron/systemd timer から `claude -p`。1分単位の応答やローカル資産が要るなら (B)。
  3. **1回のハートビート**: セッション開始ルーチン（STATE・board・直近ログ・`git log` を読む）→ ロックを取って**1タスクだけ** claim → 実装/執筆/調査 → 検証（テスト・lint・QA サブエージェントによる合格基準チェック）→ コミット（`claude/` ブランチ + PR）→ ログ追記 → 終了。次回起動はタイマー任せで、エージェント自身に「次を予約」させない（自己スケジュールは `/loop`・`CronCreate` で可能だがセッション依存で 30 日失効、クラウドセッション内から `/schedule` は不可）。
  4. **役割の回し方**: 毎時の単一ハートビートで CEO/planner が board を整えて担当ロールのサブエージェントを1つ呼ぶ「単一起点」方式が最も安く衝突しない。並列化が必要になってから、ロールごとに別 scheduled task（時刻をずらす）+ ロックファイル（Carlini 方式）か Projects の threads に広げる。
  5. **ガード**: `--max-budget-usd` / `--max-turns`、`--permission-prompts none`、`permissions.ask`（push・外部送信）、`attempts >= N` で `needs-human` に遷移、日次の人間向けサマリー（Slack コネクタ or PR）、main のブランチ保護。
  6. **停止条件**: board が空なら何もせず1行ログで終了（OpenClaw の `NO_REPLY` と同じ発想でトークンを使わない）。
- 「エージェントが次回を自分でスケジュールする」設計は公開実装では主流ではない。Ralph・quickstart・Carlini・cloud scheduled tasks・Paperclip のいずれも**外部のタイマー/キューが起こす**側に寄せており、理由は「起動だけは Claude が自分でできない」「セッションスコープのタスクは消える」という公式の整理と整合する。
- cloud scheduled task は fresh clone で始まるため、状態を**必ずリモートに push**しないと次回に引き継がれない。`claude/` プレフィックスのブランチに push される既定動作のままだと状態が main に入らないので、(a) 状態用の専用ブランチ（例: `claude/state`）を毎回読み書きするようプロンプトで指定する、(b) 状態 PR の自動マージを別の仕組み（ブランチ保護のバイパス不可ルール + 限定パスのみ auto-merge）で行う、(c) Projects の project memory に寄せる、のいずれかを設計時に決める必要がある。

### Gaps
- Geoffrey Huntley 本人の原典（ghuntley.com/ralph/）は取得不可で、Ralph の記述は `ghuntley/how-to-ralph-wiggum`（ClaytonFarr/ralph-playbook の fork）と `snarktank/ralph` の README に基づく。Anthropic 公式の ralph-wiggum プラグイン（`anthropics/claude-code` の `plugins/ralph-wiggum`）は URL が 404 で、現存・仕様とも未確認。
- 「cron → 1単位作業 → コミット → ログ」を**マルチロールの会社運営**として数か月無人で回し続けた公開実装で、稼働率・コスト・失敗率の定量データを伴うものは見つけられていない（Carlini の例は2週間のコンパイラ開発、quickstart は単一アプリ開発）。
- cloud scheduled task で状態ブランチを毎回読み書きする運用の公式サンプルは見当たらず、上記 (a)〜(c) は未検証の設計案。
- Managed Agents の scheduled deployments を使ったハートビートの参照実装は未確認。
