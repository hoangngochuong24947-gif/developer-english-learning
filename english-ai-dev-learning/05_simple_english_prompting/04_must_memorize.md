# Must Memorize: Simple English Prompting 场景

> 目标：**瞬时识别** — 不是背拼写，不是学语法，而是在写 prompt、搜 issue、发评论时，这些词和句式能直接从脑子里跳出来，不需要停下来想"这句英文怎么说"。
>
> 使用方式：遮住中文列，快速扫英文列，看能否脱口说出含义。卡住的地方就是你需要强化的。本文件中的所有英文都是你写 prompt 时要能直接打出来的——不是背诵材料，是肌肉记忆。

---

## 1. Terms（术语 — 写出有效 prompt 必须区分的核心概念）

这些词不是背来炫耀词汇量的——写 prompt 时误用它们，AI 的输出就会跑偏。比如把 `instruction` 写成 `query`，模型的行为会有实质差异。

| English Term | Chinese Explanation | Where You Will See It |
|---|---|---|
| prompt | 提示词：你发给 AI 的完整输入文本，包含指令、上下文、示例、约束的总和 | 所有 AI 工具的输入框；API 参数 `"prompt": "..."`；文档中 "crafting effective prompts" |
| instruction | 指令：prompt 里具体告诉 AI "做什么"的那部分，区别于背景信息（context）和示例（examples） | AI 平台的 "Instructions" 配置框；Claude 项目的 "Project instructions"；`system` 消息中 "Follow these instructions:" |
| query | 查询：简短的信息检索请求，通常不含复杂指令结构 | 搜索引擎输入框；GitHub Issues 搜索栏 "Search all issues"；API 的 `query` 参数；数据库查询 |
| response | 回复：AI 或 API 返回给你的输出文本 | AI 聊天界面中模型返回的内容；API 文档 "response body"、"response format"、"streaming response" |
| output | 输出：更偏技术/结果的叫法，强调"产出了什么"，常与 format（格式）配对 | AI 文档："output format"、"structured output"、"output token count" |
| context | 上下文：给 AI 提供的背景信息——项目是什么、当前状态、之前发生了什么。prompt 缺 context 是新手最常见的 bug | 所有 prompt 中 `Context:` 段落；AI 产品的 "context window"；"add more context to your prompt" |
| example | 示例：你给 AI 展示的"我希望输出长这样"的样本——比任何文字描述都更直观地告诉 AI 你的期望格式 | Prompt 中 "Example:" 段落；few-shot prompting 的输入输出对；文档中 "see the examples below" |
| format | 格式：你用 `Output as: [FORMAT]` 控制 AI 输出结构的方式。用具体格式词（table/bullet list/JSON）替代模糊词（give me）是高手的标志 | Prompt 中 "Output format:" 段落；`"Format: JSON array of objects with keys: name, version, status"` |
| constraint | 约束：告诉 AI "不要做什么"——`do NOT include`、`skip`、`exclude`、`only`。中国开发者最不习惯写但最关键的 prompt 要素 | Prompt 中 "Constraints:" 段落；"Ignore formatting issues."；"Only check for security bugs."；"Do NOT suggest new libraries." |
| rule | 规则：告诉 AI 必须遵守的原则或判断标准，比 constraint 更偏向"怎么做判断" | Prompt 中 "Rules:" 段落；"Rule: if the error is a timeout, suggest increasing the limit; if it's a 500, check the server logs." |
| guideline | 指导原则：比 rule 更软，AI 可能灵活偏离 | Prompt 中 "Guidelines:" 段落；"As a general guideline, prefer `const` over `let` unless reassignment is needed." |
| template | 模板：预定义的 prompt 骨架，你填变量进去就能用 | AI 工具的内置 prompt 模板；"Use this template for bug reports:"；`issue_template.md` |
| system message | 系统消息：发给 AI 的第一条消息，设定角色、行为规则、输出格式。用户看不到，但控制 AI 行为 | API 调用中 `messages: [{"role": "system", "content": "..."}]`；"system prompt" 是同一个东西 |
| user message | 用户消息：对话中用户发出的每条消息 | API 中 `{"role": "user", "content": "..."}`；AI 界面的输入框内容 |
| assistant | 助手：AI 模型在对话中的角色标识——不是指"对话机器人"，而是指 messages 数组中 `role` 字段的取值 | API 消息数组 `{"role": "assistant", "content": "..."}`；文档中 "assistant response"、"assistant message" |
| token limit | Token 上限：单次 API 调用可处理的最大 token 数（输入+输出）。不是字数限制，是 token 数——一个中文词可能算 2-3 个 token | API 文档 "max_tokens" 参数；模型对比表 "128K token context window"；报错 "token limit exceeded" |
| context window | 上下文窗口：AI 一次能"看到"的文本总量上限，等于输入 token + 输出 token 之和。超过就会截断或报错 | 模型文档："This model has a 200K context window."；"Your conversation exceeds the context window." |
| chain of thought | 思维链：在 prompt 中要求 AI "一步步思考"再将推理过程写入输出，显著提升复杂推理准确率 | Prompt 写法 "Think step by step."；论文/文档 "Chain-of-Thought prompting"；AI 设置中 "Show reasoning" |
| few-shot | 少样本提示：在 prompt 中给出 2-5 个例子，让 AI 从例子中推断模式，比文字描述更精准 | Prompt 中连续 2-3 对 "Input: ... → Output: ..." 示例；文档 "few-shot examples improve accuracy by 30%" |
| zero-shot | 零样本提示：没有任何例子，纯靠指令让 AI 理解任务——适合简单任务，复杂任务容易跑偏 | 只写 "Translate to French: ..." 不加例子就是 zero-shot；文档 "zero-shot performance" |

---

## 2. Chunks（词组 — 写 prompt 时直接套用的高复用搭配）

下面的每一个 chunk 都是你能直接打出来的半成品——把 `[PLACEHOLDER]` 换成你具体的场景，一句话就出来了。注意：不要逐词翻译中文，直接在脑子里匹配英文 chunk。

| English Chunk | Chinese Explanation | Example in Context |
|---|---|---|
| You are a [ROLE] who [CAPABILITY]. | 角色设定：给 AI 设定身份和能力——写 prompt 的第一步，定义了 AI "应该怎么思考" | "**You are a senior TypeScript engineer** who specializes in debugging async race conditions in Node.js backends." |
| Given the following [INPUT], [TASK]. | 输入+任务声明：先给材料，再说要做什么——搜索类/分析类 prompt 的标准开头 | "**Given the following** stack trace and package.json, identify which dependency version mismatch is causing the error." |
| Please analyze [TOPIC] and [ACTION]. | 分析型 prompt 的核心句式：分析某物并做某动作 | "**Please analyze** this pull request's diff and flag any functions that have no test coverage." |
| Generate a [FORMAT] that [REQUIREMENT]. | 生成型 prompt：指定输出格式+内容要求，两个维度同时锁死 | "**Generate a CSV file** that lists every deprecated API call in this repo with file path, line number, and suggested replacement." |
| Explain how to [TASK] in [CONTEXT]. | 解释型 prompt：在特定上下文里解释操作步骤 | "**Explain how to** set up hot-module replacement for a Vite + React project that uses a custom Express dev server." |
| List the steps to [PROCESS] from [START] to [END]. | 步骤清单型 prompt：要求端到端的操作序列 | "**List the steps to** migrate from Jest to Vitest for a monorepo, covering config changes, import updates, and CI pipeline adjustments." |
| Compare [X] and [Y] in terms of [CRITERIA]. | 对比型 prompt：指定对比对象和对比维度 | "**Compare** `useMemo` and `useCallback` **in terms of** when re-renders are actually triggered, with code examples for each." |
| Fix the following error: [ERROR_MESSAGE] | 修复型 prompt：贴错误信息+请求修复方案——GitHub Issues 和 AI 对话最高频 chunk | "**Fix the following error:** `TypeError: Cannot read properties of undefined (reading 'map')` — it happens in `src/utils/formatData.ts:42` after the v2.0 refactor." |
| Optimize this [CODE/SQL/QUERY]: [SNIPPET] | 优化型 prompt：贴代码/查询，要求性能或可读性改进 | "**Optimize this SQL query:** `SELECT * FROM orders JOIN users ON orders.user_id = users.id WHERE orders.created_at > '2025-01-01'` — it's scanning 2M rows. Add indexes if needed." |
| Write a test for [FUNCTION/MODULE] that covers [CASES]. | 测试生成型 prompt：指定被测代码+覆盖场景 | "**Write a test for** `validateToken()` **that covers** expired tokens, malformed tokens, and tokens signed with the wrong secret." |
| I'm trying to [GOAL], but [PROBLEM]. | 求助型 prompt：目标+遇到的障碍——Issue 报告和 AI 求助的标准结构 | "**I'm trying to** pass custom headers to a WebSocket connection using `ws` v8, **but** the server never receives them on the `upgrade` event." |
| When I run [COMMAND], I get [OUTPUT]. | 复现型 prompt：命令+输出——让别人能复制你的问题 | "**When I run** `npx prisma migrate dev --name init`, **I get** `Error: P1001: Can't reach database server at localhost:5432.`" |
| Expected behavior: [DESCRIPTION] | 期望行为——告诉别人/告诉 AI "正确的应该是怎样" | "**Expected behavior:** Clicking 'Save' should persist the draft and show a green toast 'Draft saved' without navigating away." |
| Actual behavior: [DESCRIPTION] | 实际行为——告诉别人/告诉 AI "现在实际发生了什么" | "**Actual behavior:** Clicking 'Save' redirects to `/dashboard` and the draft is lost. No error in console." |
| Steps to reproduce: | 复现步骤——Issue 报告最不可或缺的片段，没它别人修不了 | "**Steps to reproduce:** 1) `git clone [REPO] && cd [REPO]` 2) `npm install` 3) `npm run dev` 4) Navigate to `/settings/profile` 5) Upload a PNG > 5MB 6) Observe crash" |
| Environment: [DETAILS] | 环境信息——OS、运行时版本、工具版本。缺这行等于让维护者蒙眼修 bug | "**Environment:** macOS 15.1, Node.js 22.11.0, npm 10.9.0, Chrome 132, project v3.2.1" |
| Search for: [QUERY] | 搜索型 prompt：对 AI 或搜索引擎说的"帮我搜…" | "**Search for:** TypeScript utility type that makes all nested properties optional recursively." |
| How do I [TASK] in [TOOL/FRAMEWORK]? | 操作求助型 prompt：在特定工具/框架里怎么做某事 | "**How do I** configure path aliases for `@/components` imports **in** a Next.js 15 project using the App Router?" |
| Do NOT include [CONTENT]. | 排除约束——告诉 AI 不要输出什么。中国开发者最不习惯用但最该用的 chunk | "**Do NOT include** any external library suggestions — only use built-in Node.js APIs. **Do NOT** rewrite the entire file; show only the changed lines." |
| Only show [CRITERIA] — skip [CONTENT]. | 范围约束：只显示满足条件的，跳过其他 | "**Only show** endpoints that accept POST with a JSON body **— skip** all GET and DELETE endpoints." |
| Output as [FORMAT] with columns: [COLUMNS]. | 输出格式指令：强制 AI 输出结构化结果 | "**Output as a markdown table with columns:** Endpoint, HTTP Method, Auth Required, Rate Limit, Notes." |
| Rewrite the following to [GOAL]: [TEXT] | 重写型 prompt：给原文+修改目标 | "**Rewrite the following to** be more concise and use active voice: _'The configuration file should be placed in the root directory by the user before the application is started.'_" |
| What's wrong with this [CODE/QUERY/CONFIG]? [SNIPPET] | 诊断型 prompt：贴东西让 AI 找问题 | "**What's wrong with this** `.eslintrc.json`? It's supposed to warn on `console.log` but it's not catching them in `.tsx` files." |
| Based on [CONTEXT], [TASK]. [CONSTRAINT]. | 上下文锚定型 prompt：先锚定上下文，再给任务和约束——一揽子写法 | "**Based on** the `auth` module in this repo, extract every permission check into a separate `permissions.ts` file. Do NOT change any function signatures or behavior." |
| Here's what I've tried so far: [ATTEMPTS] | 已尝试方案——告诉 AI/维护者 你已经试过什么，避免它重复建议你已经做过的事 | "**Here's what I've tried so far:** 1) Cleared `node_modules` and reinstalled; 2) Downgraded to v2.3.0 (same error); 3) Ran with `--legacy-peer-deps` (no change)." |

---

## 3. Sentence Patterns（句型 — 可套用的完整句子结构）

每条 pattern 是一个句子级别的骨架，把 `[PLACEHOLDER]` 换成你的具体内容就是一句可以用的 prompt 英文。目标是：看到场景，脑中浮现的是英文句式而非中文翻译。

| Pattern Template | When It Is Used | Real Example |
|---|---|---|
| You are a [ROLE]. Your task is to [VERB] [TARGET]. | 角色+任务型 prompt 开头——先告诉 AI 它是谁，再给任务。两个句子比合成一个长句更清晰 | "**You are a code reviewer focused on security vulnerabilities. Your task is to scan** every file in this PR for SQL injection, XSS, and hardcoded secrets." |
| Given [INPUT], [VERB] the following: [BULLET_LIST] | 输入分析型 prompt——贴材料后列出要分析的点 | "**Given the** `docker-compose.yml` and `Dockerfile`, **identify the following:** 1) Unused volumes; 2) Images without pinned versions; 3) Ports exposed to `0.0.0.0` instead of `127.0.0.1`." |
| I expect [OUTCOME]. Instead, [ACTUAL]. | 期望vs实际对比——Issue 报告和 AI 求助的最经典二句结构 | "**I expect** the modal to close when I press Escape. **Instead**, the focus moves to the search bar and the modal stays open, but only on Firefox." |
| To fix [ISSUE], [ACTION]. After [ACTION], [VERIFY_STEP]. | 修复+验证型——给自己写的修复笔记，也给 AI 指令 | "**To fix the** port conflict, change `PORT=3000` to `PORT=3001` in `.env.development`. **After changing**, run `curl localhost:3001/health` to verify the server starts on the new port." |
| When [CONDITION], [SYMPTOM]. This happens because [ROOT_CAUSE]. | 条件→症状→根因的解释型句式——用在 code review 和 Issue 诊断 | "**When** the response body exceeds 1 MB, the JSON parser throws `Unexpected token` at position 0. **This happens because** the response is being truncated by the proxy before it reaches the parser, and the truncated body is not valid JSON." |
| If [SCENARIO] is [TRUE/NOT_SUPPORTED], [FALLBACK]. | 分支逻辑型——告诉 AI "如果A情况，做B"，适用于有歧义或边界场景 | "**If** the input file is larger than 10 MB, split it into chunks before processing. **If** chunking is not supported by the selected parser, fall back to streaming line-by-line." |
| Do the following in order: 1) [STEP] 2) [STEP] 3) [STEP]. | 顺序执行型——强制步骤顺序，避免 AI 跳步或并行 | "**Do the following in order: 1)** Read the entire file; **2)** Identify every function that mutates a parameter; **3)** For each such function, suggest a pure alternative without mutation." |
| For each [ITEM] in [COLLECTION], [ACTION]. | 逐项处理型——告诉 AI 对一组东西里的每一项做什么 | "**For each** `console.log` **in** this file, replace it with a logger call that includes the current function name and a log level. Skip `console.error` calls." |
| The [COMPONENT] should [BEHAVIOR]. Currently, it [BEHAVIOR]. | 行为规范型——对比"应该的行为"和"当前的行为"，code review 的常用句式 | "**The `cacheClient.get()` method should** return `null` for a cache miss. **Currently, it** throws a `CacheKeyNotFoundError`, which forces every caller to wrap the call in try-catch." |
| Use [METHOD] unless [CONDITION], in which case use [ALTERNATIVE]. | 条件选择型——有默认方案，但在特定条件切换到备选。避免 AI 死板执行 | "**Use** `Array.filter().map()` for readability **unless** the array has > 10,000 elements, **in which case use** a single `for` loop to avoid two passes." |
| Start with [BASELINE], then [ITERATION_STEP]. | 迭代递进型——适合处理复杂任务，先打基础再逐步精化 | "**Start with** generating a single working test for `createUser`. **Then** expand to cover: duplicate email, missing required fields, and email format validation." |
| The key insight is [INSIGHT]. This means [IMPLICATION]. | 洞察传递型——code review 和 AI 分析回复中，先给 insight 再展开影响 | "**The key insight is** that the `render` function is called inside the `useEffect`, which runs after every state change. **This means** each keystroke in the input field triggers a full re-render of the tree." |
| Aim for [QUALITY_GOAL] over [COMPETING_GOAL]. | 优先级声明型——AI 需要 trade-off 时，明确哪个维度优先 | "**Aim for** readability over brevity — use intermediate variables with descriptive names instead of chained ternary operators." |
| If you're unsure about [ASPECT], ask for clarification rather than guessing. | 边界处理型——告诉 AI 遇到不确定的宁可问，别硬猜。防止 AI 胡说 | "**If you're unsure about** which version of the API the user is calling, **ask for clarification rather than guessing** based on the endpoint name." |
| For context: [BACKGROUND]. The specific question is: [QUESTION]. | 先给背景再问问题——防止 AI 缺少上下文猜错方向。比直接问更精准 | "**For context:** We run a Next.js app on Vercel with a Go backend on Cloud Run, connected via gRPC. **The specific question is:** How do we handle gRPC deadlines so the frontend doesn't time out before the backend finishes processing?" |

---

## 4. Document Labels（文档标签 — prompt、Issue、搜索、CLI 中的结构性标记）

这些标签是"格式路标"——在 prompt 模板、Issue 表单、CLI help 输出、配置文件注释中高频出现。一眼认出它们，你就能瞬间定位信息结构，也能在自己的产出中正确使用它们。

| English Label | Where It Appears | What It Tells You |
|---|---|---|
| System Prompt | AI 平台设置页、API 文档、开源的 prompt 合集 | AI 收到的最顶层指令——定义角色、规则、输出格式。用户不可见但对行为控制力最强，是你要花最多时间打磨的 prompt 层 |
| User Message | API 调用中 `messages` 数组的 `role` 字段；AI 聊天的每条输入 | 用户发出的对话内容——区别于 system prompt 和 assistant message。写 API 调用时，每条 `user` 消息对应对话中你发的实际内容 |
| Instructions | Claude 项目设置 / Cursor Rules / OpenAI Custom GPT 配置 | 对 AI 的持续生效的行为指令——不同于单次 prompt，Instructions 在整个对话/项目中始终有效，每次交互都会重新读取 |
| Context | Prompt 中的背景段落（通常以 `Context:` 或 `Background:` 开头） | 给 AI 的环境信息和背景——项目是什么、当前状态、已知限制。缺 context 是"AI 答非所问"的第一大原因 |
| Example | Prompt 中的示例段落（`Example:` / `Examples:`）；文档中的示例章节 | 输入输出对或格式样本——比文字描述对 AI 的引导力更强。AI 从示例中推断格式和模式，而不是从你的文字规则 |
| Constraints | Prompt 中的约束段落（`Constraints:` / `Rules:` / `Do NOT:`） | 告诉 AI 能做什么、不能做什么的硬性边界——质量控制的最后一环 |
| Output Format | Prompt 末尾的格式声明（`Output as:` / `Format:`） | 强制 AI 输出特定结构——从 "table with columns" 到 "JSON schema" 到 "bullet list"。没有这一行，AI 用默认格式输出，可能不符合你的自动化流程 |
| Steps to Reproduce | GitHub Issue 模板；bug report 标准字段 | 复现 bug 的精确步骤序列——让别人/AI 能一模一样地重现问题，是 bug report 的核心段落 |
| Expected Behavior | Issue 模板；bug report；test case 文档 | 你期待的正确的行为——让维护者/AI 知道"正常应该是怎样的"，从而判断偏差 |
| Actual Behavior | Issue 模板；bug report | 实际发生的行为——和 Expected Behavior 配对，形成完整的偏差描述 |
| Environment | Issue 模板的末尾；CLI `--version` 输出 | 运行环境的详细信息（OS、运行时版本、工具版本）——维护者修 bug 前一定会看这个 |
| Additional Context | Issue 模板的可选字段 | 补充说明——放不进上面标准字段的任何额外信息：截图、相关日志、你试过的方案 |
| Describe the bug | GitHub Issue 模板的第一栏 | bug 的一句话摘要——不是修 bug 的细节，而是让别人快速判断"这是不是我负责的模块" |
| Feature Request | GitHub Issue 标签；Issue 模板类型 | 功能请求——不是 bug，是建议加新功能。跟 Bug Report 的写法不同：侧重点从"复现问题"转向"用例+期望行为" |
| Good First Issue | GitHub Issue 标签 | 标记给新贡献者的入门级 issue——难度低、范围小、有明确完成标准。想为开源项目贡献代码时优先搜这个标签 |
| Help Wanted | GitHub Issue 标签 | 维护者需要社区帮助——可能是维护者没时间，也可能是超出核心团队技术栈 |
| To Reproduce | Issue 模板中 "Steps to reproduce" 的同义变体 | 功能上完全等同于 Steps to Reproduce，在一些轻量模板或 CLI `--help` 中更常见 |
| CLA signed | PR bot 评论标签 | Contributor License Agreement 已签署——没有这个标志，有些项目（如 Google、Facebook 主导的）不会合并你的 PR |
| Allow edits by maintainers | PR 页面的 checkbox | 允许维护者往你的 PR 分支提交修改——勾上这个，维护者能直接帮你修小问题，不用来回讨论 |
| Requested changes | GitHub PR review 状态 | 审阅者要求修改——你的 PR 在这个状态下不能合并，必须先处理反馈 |

---

## 5. Warning / Constraint Phrases（警告约束语 — 写 prompt 和读 AI 回复时必须警惕的表达）

这一节有两层用途：一是你写 prompt 时自己用这些短语给 AI 加约束，二是读别人写的 prompt 或 AI 的回复时，通过这些短语判断"这段话的可靠性边界在哪里"。

| English Phrase | What It Actually Means | Seriousness |
|---|---|---|
| Do NOT include [X] under any circumstances. | 绝对排除——任何情况下都不要包含 X。这是 prompt 里最强的排除语，AI 会尽力遵守 | 红色 |
| Only check for [CRITERIA] — ignore everything else. | 范围锁定——只看这个维度，其他全部忽略。写 code review prompt 时用它聚焦，防止 AI 什么都说一点但什么都说不好 | 红色 |
| Output MUST be valid [FORMAT] — nothing else. | 格式硬性约束——输出必须是有效的 JSON/YAML/CSV 且不包含任何其他文字。用于自动化流水线中，格式错了下游就挂了 | 红色 |
| Keep your response under [N] words. | 字数上限——多一个词都不要。用于要求极简输出的场景 | 黄色 |
| Do not guess if you are unsure. Say "I don't know" instead. | 禁止脑补——不确定就承认，别编造。这是防止 AI 幻觉的关键指令，但在复杂 prompt 中经常被遗漏 | 红色 |
| This is for development only — never run in production. | 仅限开发使用——这段代码/配置/命令绝对不能进生产环境 | 红色 |
| Skip any item that doesn't meet [CONDITION]. | 条件过滤——不符合条件的直接跳过，不要输出"我没有找到"之类的废话 | 黄色 |
| If the [INPUT] is ambiguous, ask for clarification before proceeding. | 模棱两可时停下来问——不能继续猜着往下执行。比 "Do not guess" 更具体，给了 AI 一个明确的行为指令 | 红色 |
| Include line numbers in every reference to code. | 强制定位——引用代码时必须带行号，否则引用无效。code review prompt 的关键约束 | 黄色 |
| Use [X] over [Y] unless [CONDITION]. | 偏序选择——默认选 X，只有在特定条件下才选 Y。给 AI 的 trade-off 规则 | 绿色 |
| This is a hard constraint — do not violate it. | 硬约束——前面说的规则绝对不能违反。在已经有 Rules 段落后，对其中最关键的一条加这个强调 | 红色 |
| The model may generate incorrect or misleading information. | AI 免责声明——说的东西可能不对，重要决策不能完全依赖它的输出 | 黄色 |
| This is a simplified example and may not be production-ready. | 示例简化版——缺少错误处理、边界检查、安全加固，不能直接粘贴到生产代码 | 黄色 |
| Needs human review before merging. | AI 生成的代码需要人工审核才能合并——别直接点 Merge | 红色 |
| Results may vary between runs. | 输出不稳定——同样的 prompt 每次跑结果可能不一样。temperature 参数和模型更新的共同效果 | 黄色 |
| Double-check any facts, dates, or version numbers. | 事实必须二次验证——AI 可能编造日期、版本号、API 名称。涉及版本信息时必须自己查证 | 红色 |
| Avoid suggesting breaking changes unless explicitly asked. | 避免破坏性变更——除非用户明确要求升级/重构，否则只建议兼容的方案 | 黄色 |
| Prefer explanations over code when the fix is not obvious. | 非明显修复时优先解释——如果修复思路不直观，先解释原因再看代码，防止用户不理解改动动机 | 绿色 |
| If the token limit is approaching, truncate earlier context rather than the latest messages. | Token 边界处理——上下文即将超限时，优先截断旧的，保留最新的 | 黄色 |
| Provide a STRICT cutoff — no "bonus" content beyond what was asked. | 严格截止——只回答被问的，不要主动加"你可能还想知道…"。在产品级 prompt 中，AI 的"主动帮忙"往往是噪音 | 红色 |

---

## 自检清单：本文件你应该能脱口而出的内容

遮住右边，看左边能否立刻反应：

1. **20 个 Terms** 中，能区分 `prompt` vs `instruction` vs `query`、`response` vs `output`、`constraint` vs `rule` vs `guideline`、`system message` vs `user message` 吗？
2. **25 个 Chunks** 中，能在 3 秒内把 "我想让 AI 帮我优化这段代码" 匹配到 `Optimize this [CODE]: [SNIPPET]` 吗？
3. **15 个 Sentence Patterns** 中，能不查资料直接套用 `I expect [OUTCOME]. Instead, [ACTUAL].` 写一句 Issue 评论吗？
4. **20 个 Document Labels** 中，看到 `Good First Issue`、`Requested changes`、`Allow edits by maintainers` 能瞬间理解动作含义吗？
5. **20 个 Warning Phrases** 中，能区分红色（硬约束，违反就出问题）、黄色（警示，需要额外注意）、绿色（指导建议，可灵活调整）吗？

如果任一问题的答案是"不能"，回到对应表格，遮住中文，快速扫——卡住的地方就是你在写 prompt 时也会卡住的地方。

---

> 本文件中的英文全部来自真实开发者场景：AI prompt 工程文档、GitHub Issues、搜索引擎查询记录、Claude/Cursor 平台的 prompt 模板、开源项目的 `CONTRIBUTING.md` 和 Issue 模板。没有一条来自英语教材。
