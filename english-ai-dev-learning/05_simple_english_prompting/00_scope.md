# 00 — Scenario Scope 与学习地图

## What This Scenario Covers

本场景训练你**写出功能正确的英文**——不是写作文，是写出能让 AI 工具执行、让搜索命中、让协作者看懂意图的高密度英文。

你会练习产出以下类型的原文：

- **AI prompts（system / user / instruction）** — 例如 "You are a senior backend engineer reviewing a PR. Focus on correctness bugs, not style." 和 "List every endpoint that accepts user input. Output as a table with columns: route, method, input fields."
- **Search queries for code / issues** — 例如 "`is:issue label:bug async race condition`" 和 "how to pass custom headers in fetch POST request"
- **GitHub Issue comments / feature requests** — 例如 "I'm seeing the same error on v2.4.1. Here's the full stack trace: …" 和 "Would it be possible to support custom headers in the WebSocket client? Use case: passing auth tokens from a proxy."
- **CLI instruction blocks** — 例如 "To reproduce, run `DEBUG=1 node index.js --config ./test/fixtures.json` from the repo root."
- **Configuration comments** — 例如 "# Set to 'verbose' only when debugging; otherwise leave at 'info' to avoid log noise."
- **Code review comments** — 例如 "What happens here if `result` is null after the `await`? It looks like we'd crash on the next line."
- **README contribution instructions** — 例如 "Pick an issue labeled `good first issue`, comment that you're working on it, then open a draft PR early for feedback."

核心目标：**面对一个开发者场景，能写出 3-8 句功能正确的英文——不求漂亮，求能用。**

## What This Scenario Deliberately Excludes

- 写 README、写文档（本场景只到 comment/instruction 级别，长文档归 scenario 04）
- 写 plugin / skill 定义文件（归 scenario 02）
- 口语对话、邮件、会议发言——全部排除
- 长文写作、blog post、技术文章
- 考试英文、语法练习、拼写纠错

## Prerequisites

- **02_ai_tools_plugins_skills** — 你已读过大量 AI 工具描述，知道 "supports streaming"、"rate limited to" 这类 pattern。读到的东西是写 prompt 的素材：见过好 prompt 长什么样，才能写出自己能用的。
- **03_cli_config_errors** — CLI 英文公式化，本场景借用作输出模板，如 "To reproduce, run …"、"Set … to … if …"。
- 也可**直接在此场景起步**——如果你日常已在写 prompt、搜 issue、发 comment，只需确认是否地道。

## Feeds Into

- **04_documentation_navigation** — 写出之后回头读文档，能从"怎么写"反推"为什么这么写"——能判断作者省略了什么，因为你做同样的取舍。
- 实际工作中所有英文产出场景（提 PR、写 commit message、答社区问题）——本场景给你输出底层的"功能英文肌肉"。

## Complements

- **04_documentation_navigation** — 读和写是一对。读完一段 README Installation，立刻模仿它写一段环境要求 comment。
- **01_github_repository_reading** — Issue 评论和 PR review 的原文输入来自 GitHub。01 让你习惯 GitHub 英文的语气和长度，本场景让你产出同风格文字。

## Exit Criteria（学完后你能做什么）

完成本 scenario 后，你能：

1. **写可执行的功能性 prompt**：给 AI 指令，它 80% 以上按预期执行。跑偏了能定位自己漏了什么约束。
2. **写可操作的 GitHub Issue 评论**：含复现步骤、环境信息、期望 vs. 实际结果。别人看完不用追问。
3. **写 search query 命中目标**：组合关键词和 filter 语法，前 5 条结果命中。
4. **写清晰的 CLI instruction block**：对方复制粘贴就能复现。
5. **识别自己写的英文是否够用**：能区分"表述不地道但功能对"和"功能都不对"——前者可容忍，后者必须修。

## Key Text Types Covered

| 文本类型 | 典型位置 | 示例片段 |
|---|---|---|
| AI Prompt | Cursor Rules, Claude project instructions | "You are reviewing a PR. Flag only correctness bugs and security issues. Ignore formatting. Output: FILE — LINE — SEVERITY — EXPLANATION." |
| Search query | GitHub search, Stack Overflow | "`org:vercel error: 'Cannot find module' next.config.ts`" |
| GitHub Issue comment / feature request | Issue thread, PR discussion | "I can reproduce on v2.5.0 with Node 20. Steps: 1) … 2) … Expected: … Actual: …" |
| CLI instruction block | README, Issue comment | "To run the test suite: `pnpm install && pnpm test -- --grep 'auth'` from the project root." |
| Configuration comment | `.env.example`, `config/default.json` | "# Timeout in ms. Set to 0 to disable. Default: 30000. Only increase for files > 100MB." |
| Code review comment | PR review thread | "This query runs inside the loop — can we batch it? If `getUserById` hits the DB, it's N+1 on every request." |
| README contribution snippet | `CONTRIBUTING.md` | "Fork → branch off `main` → open a draft PR early for direction." |

## Estimated Time

- **2-3 sessions**，每 session 约 30 分钟（Gemini 对话学习）
- **2-3 次自主练习**，每次 20-30 分钟（写 prompt → 测试 → 修正）
- **15-20 分钟** quiz
- **总计约 2.5-3.5 小时**
