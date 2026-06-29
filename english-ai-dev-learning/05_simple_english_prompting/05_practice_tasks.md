# Practice Tasks

Hands-on tasks that turn recognition into usable developer-English writing skill.

本文件包含 5 种任务类型，每种至少 2 道题。题干和指令用中文撰写，英文素材和输入保持原文。所有客观题附带参考答案，开放题附带评分标准（rubric）。

本场景聚焦 **Simple English Prompting**——写出让 AI 工具执行、让搜索命中、让协作者看懂意图的功能性短英文。不是写作文，是写能用的指令、评论、搜索词。

---

## Type 1: Recognition Tasks（识别任务）

训练对短英文输出类型的快速识别——不看完整上下文就能判断这段文字的用途和写法特征。

---

### Task 1.1 — 输出类型分类

**题干**：以下 8 段英文均取自真实的开发者工作场景。请为每段标注其输出类型，从以下 6 个标签中选择：

- **AI Prompt** — 给 AI 工具的指令（system prompt / user instruction）
- **Search Query** — 代码搜索或 Issue 搜索的查询字符串
- **Issue Comment** — GitHub Issue 评论（bug report、feature request、讨论回复）
- **CLI Instruction** — 终端命令操作说明（含命令和参数）
- **Config Comment** — 配置文件中的注释（解释某个配置项的含义和用法）
- **Code Review** — PR review 评论（指出代码问题或改进建议）

**注意**：有些文本可能混合特征，请选择**最主导**的类型。

**时间限制**：4 分钟

---

**English Texts:**

| # | Text | Your Label |
|---|------|-------------|
| 1 | You are reviewing a backend PR. Flag only correctness bugs and security issues — ignore formatting, naming style, and test coverage. For each issue, output: `FILE:LINE — SEVERITY — EXPLANATION`. | |
| 2 | `is:issue label:bug is:open react server components fetch cache` | |
| 3 | I can reproduce this on v3.2.0 with Node 22. Steps: 1) `npm create next-app@latest` 2) add `export const dynamic = 'force-dynamic'` to `app/layout.tsx` 3) `npm run build`. Expected: no warnings. Actual: `⨯ Dynamic = 'force-dynamic' requires 'force-dynamic' rendering`. | |
| 4 | To run only the auth-related E2E tests: `pnpm test:e2e -- --grep 'auth flow' --timeout 30000` from the `apps/web/` directory. | |
| 5 | `# Maximum number of concurrent connections per worker. Raising this above 100 requires increasing the OS file descriptor limit (ulimit -n). Default: 50.` | |
| 6 | This `useEffect` fetches on every render because `options` is recreated as a new object each time. Consider wrapping it with `useMemo`, or pass only the primitive values (`options.page`, `options.limit`) to the dependency array. | |
| 7 | `org:vercel repo:next.js label:good first issue is:open typescript` | |
| 8 | Act as a senior TypeScript engineer doing a pre-merge review. Given a diff, check for: (1) missing null guards on async data, (2) `any` types that could be narrowed, (3) promise chains that should be `await`. Output only actionable findings — do not comment on style, test coverage, or documentation. | |

---

**Answer Key（参考答案）:**

| # | Correct Label | Reasoning（中文简释） |
|---|---------------|----------------------|
| 1 | **AI Prompt** | `You are reviewing ... Flag only ... Ignore ... Output:` 是典型的 system prompt 结构：角色声明（`You are a ...`）+ 约束指令（`Flag only`/`Ignore`）+ 输出格式（`Output:`）。指令面向 AI 执行者，不是面向人类协作者。 |
| 2 | **Search Query** | GitHub 高级搜索语法：`is:issue`、`label:bug`、`is:open` 是 GitHub filter qualifier，末尾是关键词。没有完整句子，只有 filter + keyword 组合，这是搜索查询的典型结构。 |
| 3 | **Issue Comment** | 包含版本号（`v3.2.0`）、环境（`Node 22`）、复现步骤（编号列表）、期望结果（`Expected:`）和实际结果（`Actual:`）。`I can reproduce` 是 Issue 讨论的标准开头。 |
| 4 | **CLI Instruction** | 命令本身（`pnpm test:e2e -- --grep ...`）嵌入在一句引导语中（`To run ... from ...`），附带 flags 和路径说明。`To run X: \`command\`` 是 CLI instruction 的经典模板。 |
| 5 | **Config Comment** | 以 `#` 开头，解释 `Maximum number ...` 的行为、边界（`above 100 requires ...`）、默认值（`Default: 50`）。这是 `.env.example` 或 `config/default.json` 中配置注释的标准写法。 |
| 6 | **Code Review** | `This ... fetches on every render because ...` 先指出问题现象，再解释原因（`because`），最后给出具体建议（`Consider wrapping with ... or pass only ...`）。`Consider` 是 code review 建议语气的标志词。 |
| 7 | **Search Query** | 同样是 GitHub filter 语法：`org:vercel repo:next.js label:good first issue is:open` + 关键词 `typescript`。与 #2 的区别在于使用了 `org:` 和 `repo:` 限定符来缩小搜索范围。 |
| 8 | **AI Prompt** | `Act as a senior TypeScript engineer ... Given a diff, check for: (1) ... (2) ... (3) ...` — 角色扮演指令（`Act as`）+ 输入说明（`Given a diff`）+ 检查清单（编号列表）+ 排除项（`do not comment on`）+ 输出约束（`Output only actionable findings`）。比 #1 结构更复杂但本质相同——都是给 AI 的执行指令。 |

---

### Task 1.2 — 限时扫读 + 信息要素标注

**题干**：下面是两条 GitHub Issue 评论（同一条 Issue 的不同回复）。你有 3 分钟时间完成以下操作：

1. **圈出**（用 `【】` 包裹）每条评论的功能角色标签——判断它是 **Bug Report**（问题报告）、**Troubleshooting Question**（排查提问）、**Reproduction Confirmation**（复现确认）、还是 **Workaround Suggestion**（替代方案建议）。
2. **下划线**（用 `__` 包裹）所有包含**具体操作信息**的 chunk——命令、版本号、文件名、配置值。
3. **在下方写出 1-2 句中文摘要**：这个 Issue 在讨论什么问题？当前有什么进展？

---

**English Text:**

> **[Comment A]** @maintainer I'm hitting what looks like the same issue on `@anthropic-ai/claude-code@2.1.7`. When I run `claude --project ./my-app "find the memory leak in src/worker.ts"`, the agent starts analyzing but hangs indefinitely after about 45 seconds — no error, no output, no timeout. CPU is idle, so it's not stuck in a loop. Running with `--debug` shows the last event is `tool_use: Read(file_path="src/worker.ts")` and then nothing. Node v20.11.0, macOS 14.5.
>
> **[Comment B]** I worked around this by splitting the task into two separate prompts: first `claude "list all async functions in src/worker.ts that create event listeners without removeListener"`, then feeding the output into `claude "for each of these functions, trace whether the listener is cleaned up on all code paths"`. Not ideal but unblocked me. The hang seems related to the agent trying to do discovery + analysis in a single session.

---

**你的答案：**

```
（在此处完成标注和摘要）
```

---

**Answer Key — 标注后文本：**

> **[Comment A]** 【Bug Report — 首次问题的详细描述】@maintainer I'm hitting what looks like the same issue on `__@anthropic-ai/claude-code@2.1.7__`. When I run `__claude --project ./my-app "find the memory leak in src/worker.ts"__`, the agent starts analyzing but hangs indefinitely after about __45 seconds__ — no error, no output, no timeout. CPU is idle, so it's not stuck in a loop. Running with `__--debug__` shows the last event is `__tool_use: Read(file_path="src/worker.ts")__` and then nothing. __Node v20.11.0__, __macOS 14.5__.
>
> **[Comment B]** 【Workaround Suggestion — 分享绕过方案】I worked around this by splitting the task into two separate prompts: first `__claude "list all async functions in src/worker.ts that create event listeners without removeListener"__`, then feeding the output into `__claude "for each of these functions, trace whether the listener is cleaned up on all code paths"__`. Not ideal but unblocked me. The hang seems related to the agent trying to do discovery + analysis in a single session.

**参考答案 — 中文摘要：**

> 这个 Issue 讨论的是 claude-code v2.1.7 在处理复杂分析任务时卡死的问题——agent 在调用 Read tool 后无响应，不报错不超时。当前有一条 workaround（将发现+分析拆成两个独立 prompt 分别执行），推测根因是 agent 在单 session 中同时做发现和分析时触发死锁/挂起。

**标注说明：**
- Comment A 的角色标签判断依据：`I'm hitting ... the same issue` + 完整的复现环境信息（版本、命令、OS、Node 版本）是 bug report 的典型开篇。
- Comment B 的角色标签判断依据：`I worked around this by ...` 是 workaround 信号词，后面跟具体的替代操作步骤。末尾附推测的根因（`seems related to ...`），不是确定结论。
- 操作信息 chunk：版本号、CLI 命令、文件名、OS 版本、调试参数——这些都是 Issue 讨论中可操作的高价值信息，扫读时应优先捕获。

---

## Type 2: Translation Triage Tasks（翻译分级决策）

训练快速判断"这段英文需要精翻、略读、还是直接跳过"的能力——在写 prompt 和读 Issue 回复时尤其重要，因为你不必逐句读完才能行动。

---

### Task 2.1 — 段落分级标注

**题干**：下面是你在 GitHub 上看到的一个 AI 工具 Issue 讨论线程的完整文本（虚构工具 "PromptLint"）。请为每段标注翻译策略，从以下 3 个级别中选择：

- **Must translate（必须精翻）**：这段包含可操作的命令、配置值、错误信息、或安全约束。误解会导致操作失败或浪费时间。
- **Skim（略读抓结构）**：这段有信息但只需理解大意——知道它在说什么类型的事即可。
- **Ignore（安全跳过）**：纯社交内容、重复信息、或与此 Issue 的实际解决无关的讨论。

对每个选择，用 1-2 句中文解释你的判断理由。

---

**English Text: PromptLint Issue #342**

> **[P1]** Hey everyone! First off, huge thanks to the PromptLint team for this amazing tool. I've been using it for about three weeks now and it's completely transformed my workflow. My prompts are cleaner, my AI outputs are more consistent — honestly a game-changer. Keep up the great work!
>
> **[P2]** I'm running PromptLint v0.9.4 on Node 22. When I lint a prompt that contains `${ENV_VAR}` substitution syntax, the linter reports `E004: Unrecognized token at position 45`. But according to the v0.9.0 changelog, env var substitution was added as a supported feature. Here's the minimal repro:
> ```
> echo 'You are a code reviewer. Use ${REVIEW_LEVEL} as your strictness setting.' | npx promptlint --preset openai
> ```
> Output: `E004: Unrecognized token at position 45`
>
> **[P3]** I dug into the source a bit — the tokenizer in `src/parser/tokenizer.ts` at line 382 has a regex `/\\$\\{[^}]+\\}/` that should match this pattern, but it looks like the `REVIEW_LEVEL` inside the braces gets consumed by an earlier rule on line 341 that treats standalone `$` as a special character. So there might be a rule-ordering bug.
>
> **[P4]** Confirmed — I can reproduce the same error on v0.9.4 with Node 20 on Ubuntu 24.04. The workaround for now is to escape the dollar sign: `\${ENV_VAR}`. Not great for readability but unblocks you.
>
> **[P5]** Oh wow thanks @commenter! That workaround did the trick. I'll leave this issue open since it's still a bug in the parser, but at least I'm not blocked anymore. Happy to help test any fix PR if someone picks this up.

---

**你的答案：**

| 段落 | 策略 | 判断理由（中文） |
|------|------|-----------------|
| P1 | | |
| P2 | | |
| P3 | | |
| P4 | | |
| P5 | | |

---

**Model Answer（参考答案）:**

| 段落 | 策略 | 判断理由 |
|------|------|---------|
| P1 | **Ignore** | 纯社交感谢——`huge thanks`、`game-changer`、`Keep up the great work` 是感谢/鼓励类内容的信号词。不包含任何复现信息、修复方案或技术细节。在这个 Issue 中不贡献可操作内容。 |
| P2 | **Must translate** | 这是 Issue 的核心报告——版本号（`v0.9.4`）、环境（`Node 22`）、错误码（`E004`）、最小复现命令（`echo ... \| npx promptlint ...`）、引用的 changelog 版本都是必须精确理解的信息。`Here's the minimal repro:` 后面跟的命令必须逐字理解才能复现。 |
| P3 | **Skim** | 这是源码级别的根因分析——`tokenizer.ts at line 382` 和 `regex /\\$\\{[^}]+\\}/` 是具体的代码细节。如果你不是要修这个 bug，只需要略读了解"看起来是 parser 中规则顺序的问题"即可——不需要逐句翻译代码引用。但如果你计划提 PR 修它，则升级为 Must translate。 |
| P4 | **Must translate** | 包含可操作的 workaround——`escape the dollar sign: \${ENV_VAR}` 是解决问题的实际步骤。`Confirmed — I can reproduce` + 新环境（`Ubuntu 24.04`）提供了额外的复现确认，增加了 bug 的可信度。workaround 的语法（`\${ENV_VAR}`）如果看错会以为是用 `${ENV_VAR}`（反斜杠是关键），必须精读。 |
| P5 | **Skim** | 混合内容——`workaround did the trick` 确认 workaround 有效（有用信息），`I'll leave this issue open` 和 `Happy to help test` 是社交礼貌（可略读）。整体只需扫一眼知道"问题未解决但用户不 blocked 了"即可。 |

---

### Task 2.2 — 30 秒快速决策

**题干**：假设你正在快速扫描一个 prompt 模板库的 README 和示例文件，但你只有 30 秒找到对你有用的内容。对于以下 5 个片段，请快速判断：**应该仔细读（Read carefully）还是跳过（Skip）？** 每题用 1 句中文解释判断依据。

**时间限制**：2 分钟

---

| # | Text | Decision | Reasoning |
|---|------|----------|-----------|
| 1 | We built PromptForge because we were frustrated with spending hours tweaking prompts that should have been reusable. Our mission is to bring software engineering discipline to prompt engineering — version control, testing, and collaboration, all in one CLI. | | |
| 2 | When writing a system prompt, put the output format specification LAST — after the role, the task, and the constraints. The last thing the model reads is what it's most likely to follow. Tested across GPT-4o, Claude Sonnet 4, and Gemini 2.5 Pro. | | |
| 3 | To install: `npm i -g promptforge`. Then create a `prompts/` directory and run `promptforge init`. Your first prompt file should be `prompts/system/reviewer.md`. | | |
| 4 | A big shoutout to our top contributors this month — @devon, @priya, @wei, @marco — you all rock! Also, we just crossed 5K GitHub stars which is absolutely wild. The PromptForge community is the best. | | |
| 5 | **Warning**: PromptForge sends your prompt templates to your configured LLM provider for validation. If your prompts contain proprietary business logic or API keys, use the `--local-only` flag to skip server-side validation. Never commit `.promptforge` cache files — they may contain your raw prompts. | | |

---

**Answer Key（参考答案）:**

| # | Decision | Reasoning |
|---|----------|-----------|
| 1 | **Skip** | 产品故事和愿景——`we were frustrated`、`Our mission is to` 是叙事/营销语言。虽然提到了功能关键词（`version control, testing, collaboration`），但在 30 秒扫读中，功能关键词不构成精读的理由——功能列表可以在单独的功能章节中系统查阅。 |
| 2 | **Read carefully** | 可操作的写作建议——`put the output format specification LAST` 是一个具体的 prompt 写作技巧，附带原理（`The last thing the model reads is what it's most likely to follow`）和验证范围（列出了测试过的模型）。如果你正在学写 prompt，这条信息直接改善你的输出质量。 |
| 3 | **Read carefully** | 安装和使用步骤——`npm i -g` + `mkdir` + `promptforge init` 是必须精确执行的命令序列。路径 `prompts/system/reviewer.md` 是文件结构约定，理解错误会导致后续操作全部走偏。安装类内容永远是 Read carefully。 |
| 4 | **Skip** | 社区庆祝和感谢——`shoutout to our top contributors` + 人名列表 + `5K GitHub stars` + `community is the best` 全是社交内容。30 秒内优先级为零——不包含任何使用信息、配置信息或限制说明。 |
| 5 | **Read carefully** | 安全警告——`Warning:` 本身就是最高优先级信号（参考 Type 1 中对 Warning 标签的训练）。`sends your prompt templates to your configured LLM provider` 说明数据外传风险，`use the --local-only flag` 给出操作指令，`Never commit` 是禁止性约束。这类内容如果跳过，可能导致泄露业务逻辑——后果远超"没读到某个功能介绍"。 |

---

## Type 3: Operational Tasks（操作任务）

训练从英文信息中提取可执行的指令——能读懂、能操作、能产出。

---

### Task 3.1 — Issue 评论 → 复现步骤提取

**题干**：阅读下面的 GitHub Issue 评论（虚构项目 "TypeTrace" — 一个 TypeScript 类型追踪工具）。写出一份结构化的复现文档（中文说明 + 英文命令/值保留原文），包含：环境信息、复现步骤、期望结果、实际结果、已尝试的排查步骤。

---

**English Issue Comment:**

> **Bug: `typetrace check` crashes on monorepo with pnpm workspaces — v1.3.1**
>
> I'm seeing a crash on `typetrace@1.3.1` when running `typetrace check` inside a pnpm monorepo. My setup: pnpm 9.1.0, TypeScript 5.5, Node 20. The repo has three packages (`packages/shared`, `packages/server`, `packages/client`) with cross-references via `"workspace:*"` protocol in `package.json`.
>
> Steps to reproduce:
> 1. Clone `https://github.com/example/typetrace-repro` (I've set up a minimal repro repo)
> 2. Run `pnpm install` from the repo root
> 3. Run `pnpm typetrace check --workspace-root`
>
> Expected: TypeTrace scans all three packages and reports any type inconsistencies across package boundaries.
>
> Actual: After scanning `packages/shared`, TypeTrace crashes with:
> ```
> TypeError: Cannot read properties of undefined (reading 'getSourceFile')
>     at resolveCrossPackageRef (/node_modules/typetrace/dist/resolver.js:147:38)
> ```
>
> I've already verified that all packages build individually (`pnpm -r run build` succeeds for all three). The crash only happens when TypeTrace tries to follow a type import from `packages/server` back into `packages/shared`.

---

**你的答案：**

```
环境信息:

复现步骤:
  1.
  2.
  3.

期望结果:

实际结果:

已尝试的排查:
```

---

**Model Answer（参考答案）:**

```
环境信息:
  - TypeTrace 版本: v1.3.1
  - 包管理器: pnpm 9.1.0
  - TypeScript: 5.5
  - Node.js: 20
  - 仓库结构: pnpm monorepo，三个包 (packages/shared, packages/server, packages/client)，使用 "workspace:*" 协议

复现步骤:
  1. git clone https://github.com/example/typetrace-repro
  2. 在仓库根目录运行 pnpm install
  3. 运行 pnpm typetrace check --workspace-root

期望结果:
  TypeTrace 扫描全部三个包，报告跨包边界的类型不一致。

实际结果:
  扫描 packages/shared 后，TypeTrace 崩溃并报错:
  TypeError: Cannot read properties of undefined (reading 'getSourceFile')
      at resolveCrossPackageRef (/node_modules/typetrace/dist/resolver.js:147:38)

已尝试的排查:
  - 已确认各包可独立构建: pnpm -r run build 在全部三个包均成功。
  - 崩溃仅在 TypeTrace 尝试从 packages/server 追踪回 packages/shared 的类型导入时发生。
```

**评分关键点：**
- 版本号 `v1.3.1` 和 `pnpm 9.1.0` / `TypeScript 5.5` / `Node 20` 全部出现——环境信息的完整性决定复现是否可能。
- 步骤 3 中 `--workspace-root` flag 不能遗漏——这是可能触发 crash 路径的关键参数。
- 实际结果中必须包含完整的错误信息和堆栈行号（`resolver.js:147:38`）——这是定位代码的关键。
- 已尝试排查部分必须提到 `pnpm -r run build` 的成功结果——说明问题不在构建环节，缩小排查范围。

---

### Task 3.2 — Prompt 模板 → 约束条件提取与表格化

**题干**：下面是 "DocuBot"（一个文档生成 AI agent）的 system prompt 模板。阅读后填写表格：提取 prompt 中隐含的每条约束——Agent 必须做什么（Must）、禁止做什么（Must NOT）、输出必须满足什么格式要求。

---

**English Text:**

> You are DocuBot, a documentation generation agent. Given a TypeScript or JavaScript source file, generate a markdown API reference.
>
> Rules:
> - Include every exported function, class, interface, and type alias — do not skip anything marked `export`.
> - For each exported item, document: its signature, every parameter with its type, the return type, and at least one usage example.
> - If a function accepts more than 5 parameters, emit a `⚠️ Complexity warning` in the output before its section.
> - Do not document `@internal` or `@deprecated` items unless they are still exported and referenced by non-deprecated code.
> - Never include implementation details — no mention of how a function is implemented internally, what libraries it uses, or what algorithms it applies. Describe only the contract.
> - Output format: start with a `# API Reference` title, then one `##` section per exported item, sorted alphabetically. End the document with `*Generated by DocuBot v1 — $(date)*`.

---

**你的答案：**

| # | 约束类型 | 具体内容（中文归纳） | 英文原文关键词 |
|---|---------|-------------------|-------------|
| 1 | Must | | |
| 2 | Must | | |
| 3 | Must | | |
| 4 | Conditional Must | | |
| 5 | Must NOT | | |
| 6 | Must NOT | | |
| 7 | Output Format | | |

---

**Answer Key（参考答案）:**

| # | 约束类型 | 具体内容（中文归纳） | 英文原文关键词 |
|---|---------|-------------------|-------------|
| 1 | Must | 包含每个被 export 的函数、类、接口、类型别名——不得遗漏 | `Include every exported function, class, interface, and type alias — do not skip` |
| 2 | Must | 对每个 export 项文档化：签名、每个参数（含类型）、返回类型、至少一个用法示例 | `For each exported item, document: its signature, every parameter with its type, the return type, and at least one usage example` |
| 3 | Must | 输出以 `# API Reference` 标题开头，每个 export 项一个 `##` 小节，按字母排序，以生成时间戳结尾 | `start with a # API Reference title, then one ## section per exported item, sorted alphabetically. End the document with *Generated by DocuBot v1 — $(date)*` |
| 4 | Conditional Must | 如果函数参数超过 5 个，在输出中该函数小节前插入 `⚠️ Complexity warning` | `If a function accepts more than 5 parameters, emit a ⚠️ Complexity warning` |
| 5 | Must NOT | 不文档化 `@internal` 或 `@deprecated` 标记的项（除非仍被非 deprecated 代码引用） | `Do not document @internal or @deprecated items unless they are still exported and referenced by non-deprecated code` |
| 6 | Must NOT | 不包含任何实现细节——不写内部实现方式、使用的库、应用的算法；只描述契约（contract） | `Never include implementation details — no mention of how a function is implemented internally, what libraries it uses, or what algorithms it applies` |
| 7 | Output Format | 输出为 Markdown API 参考文档，结构：`#` 总标题 → 按字母排序的 `##` 小节 → 生成的脚注行 | `start with a # API Reference title, then one ## section per exported item, sorted alphabetically. End the document with ...` |

**评分关键点：**
- 约束 #4 必须标注为 "Conditional Must"（条件触发），而非普通的 "Must"——因为 5 个参数以内不触发。`If ...` 是条件约束的信号。
- 约束 #5 中有双重逻辑——默认不文档化 deprecated/internal，但有一个 `unless` 例外（被非 deprecated 代码引用时仍需文档化）。如果只写了"不文档化"而遗漏 `unless` 条件，则为不完整。
- 约束 #6 中的 "Describe only the contract" 是正面引导——prompt 不仅说不要做什么，还说了应该怎样替代。这是高质量 prompt 的特征。

---

## Type 4: Short English Output Tasks（短英文输出）

训练从中文需求出发，写出最小可用英文输出——AI prompt、Issue 评论、code review 评论。不求漂亮，求功能正确、信息完整。

---

### Task 4.1 — 写 AI Prompt（System Instruction）

**题干**：你需要一个 AI agent 自动审查 Pull Request 中的 SQL 查询。它的工作方式如下（中文描述）：

> 给定一个 PR diff，这个 AI reviewer 需要：
> - 识别所有新增或修改的 SQL 查询（包括 ORM 代码如 `prisma.user.findMany`、原生 SQL 如 `db.query("SELECT ...")`、query builder 如 `knex('users').select(...)`）
> - 检查每个查询是否缺少 `WHERE` 条件（可能导致全表扫描）
> - 检查是否在循环中执行查询（N+1 问题）
> - 检查是否有 SQL 注入风险（字符串拼接而非参数化查询）
> - 不关心：代码风格、变量命名、测试覆盖、非 SQL 的逻辑错误
> - 输出格式：`FILE:LINE — RISK_LEVEL — ISSUE — SUGGESTION`，每行一条问题

请用 4-6 句英文为这个 reviewer 写一段 system prompt。要求：

1. 以 `You are a ...` 或 `Act as a ...` 开头。
2. 包含以下语块至少 2 个（可参考 `04_must_memorize.md` 中的 sentence patterns，允许适度变形）：
   - `Given a ..., [VERB] ...`
   - `Flag only ... — ignore ...`
   - `Check for: (1) ... (2) ... (3) ...`
   - `Output: ... — ... — ... — ...`
3. 不逐字翻译中文——用例 1.1 中的 prompt 风格（结构化、动词前置、约束清晰）。

---

**你的答案：**

```
（4-6 句英文 system prompt）
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **信息完整性** | 覆盖全部 5 个信息点：角色/输入为 PR diff/识别 SQL 类型的三类（ORM/raw/query builder）/三个检查维度（全表扫描、N+1、注入）/排除项（style/naming/coverage/non-SQL logic）/输出格式（FILE:LINE—RISK—ISSUE—SUGGESTION） | 覆盖 4 个信息点 | 覆盖 2-3 个信息点 | 只覆盖 1 个信息点，或未传达 agent 的基本职责 |
| **语块使用** | 自然嵌入至少 2 个指定 pattern，无生硬拼接；输出格式符（`—`）使用正确 | 使用至少 1 个指定 pattern，略有拼凑感 | 未使用指定 pattern | 中文直译痕迹明显，句式不适配 AI prompt 的格式 |
| **Prompt 工程质量** | 角色清晰、约束具体可验证、排除项明确、输出格式严格——换一个 AI 执行也能得到一致结果 | 约束基本清楚，但部分指令模糊（如只说 `check for issues` 而不说明哪些 issues） | 指令模糊，AI 可能误解或输出不满足要求 | 不可执行——拿到这段 prompt 后 AI 大概率乱输出 |

**Model Answer（参考示例）:**

> You are a SQL reviewer agent. Given a PR diff, identify every new or modified database query — this includes ORM calls (`prisma.*`, `TypeORM`), raw SQL (`db.query()`, `sql` template tags), and query builders (`knex()`, `kysely`). Check for: (1) missing `WHERE` clauses that could cause full table scans, (2) queries inside loops (N+1), and (3) string concatenation in query construction (SQL injection risk). Flag only these three categories — ignore code style, naming, test coverage, and non-SQL logic errors. Output: `FILE:LINE — RISK_LEVEL — ISSUE — SUGGESTION`, one finding per line.

**语块使用说明：**
- `Given a PR diff, identify ...` — 变形自 `Given a ..., [VERB] ...` pattern
- `Flag only these three categories — ignore ...` — 变形自 `Flag only ... — ignore ...` pattern
- `Check for: (1) ... (2) ... (3) ...` — 直接使用编号检查清单 pattern
- `Output: ... — ... — ... — ...` — 使用输出格式模板

---

### Task 4.2 — 写 GitHub Issue 评论（Bug Report）

**题干**：你在使用一个叫 "EnvAudit" 的 CLI 工具（检查 `.env` 文件中的安全问题）。遇到了一个 bug，请用 2-4 句英文写一条 GitHub Issue 评论（当做 Issue 的首帖或追加评论）。

**中文问题描述：**

> 版本 v2.1.0，Node 20.11。当 `.env` 文件中包含带有等号的注释值时（如 `# OLD_KEY=deprecated_value`），EnvAudit 会把它当成真正的环境变量来检查，报告 `E003: Unquoted value containing special characters`。但实际上那一行已经被 `#` 注释掉了，不应该被扫描。我用 v2.0.3 测试了同一个 `.env` 文件，没有这个问题——所以是 v2.0.3 → v2.1.0 之间引入的回退。

**要求：**
- 英文撰写，面向开源维护者。
- 包含：版本号、触发条件、实际错误、回归确认（哪个版本没这个问题）。
- Issue 风格——直接陈述事实，不寒暄、不铺垫。

**提示**：可用的表达：
- `... incorrectly treats ... as ...`
- `This is a regression from v2.0.3 → v2.1.0`
- `Steps to reproduce: ...`

---

**你的答案：**

```
（2-4 句英文）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **信息密度** | 在 2-4 句内覆盖：版本/触发条件（注释行被误判）/具体错误码（E003）/回归确认（v2.0.3 正常） | 覆盖 3 个要素 | 只覆盖 1-2 个要素 |
| **Issue 风格** | 直接陈述、无寒暄、使用 `incorrectly treats` / `This is a regression` / `confirmed working on` 等惯用表达 | 基本直接，略有冗余 | 包含中文式社交语言或不必要铺垫 |
| **可复现性** | 维护者能理解触发条件（`# OLD_KEY=deprecated_value` 这个具体示例） | 触发条件大致清楚但不够具体 | 只说"注释行报错"，维护者无从复现 |

**Model Answer（参考示例）:**

> EnvAudit v2.1.0 incorrectly treats commented-out lines as real env vars — a line like `# OLD_KEY=deprecated_value` triggers `E003: Unquoted value containing special characters` even though it's behind a `#` comment. This is a regression: the same `.env` file passes cleanly on v2.0.3. Likely introduced between v2.0.3 and v2.1.0 — the comment-stripping logic may have been dropped in the parser update.

**句式分析：**
- `incorrectly treats X as Y` — 精准描述工具的行为偏差，比 `has a bug with` 信息量大得多
- `even though it's behind a # comment` — 说明期望行为（注释行应被忽略），让维护者立刻理解 bug 的本质
- `This is a regression: ... passes cleanly on v2.0.3` — 回归确认是 Issue 报告中的高价值信息，大幅缩小定位范围
- `Likely introduced between ...` — 提出推测但保持不确定性，不武断

---

### Task 4.3 — 写 Code Review Comment

**题干**：你在审查同事的 PR，发现了以下代码问题。请用 1-2 句英文写一条 PR review comment。

**中文问题描述：**

> 这个 `fetchUserPermissions` 函数内部用 `await` 调用了三个独立的 API（`getRoles`、`getGroups`、`getPolicies`），但是它们之间没有依赖关系——三个请求可以并行发出。当前版本是串行等待，总耗时是三者之和，改成 `Promise.all` 可以将耗时降到三者中最长的那个。不过需要注意：如果三个请求中任意一个失败，`Promise.all` 会让全部失败——需要用 `Promise.allSettled` 还是加 error handling，取决于业务上是否允许部分权限降级。

**要求：**
- 英文撰写，面向同事。
- 指出问题（串行而非并行），给出建议（`Promise.all` 或 `Promise.allSettled`），提出需要确认的 trade-off。
- 使用 code review 的协商语气——`could`/`consider`/`worth checking` 而非 `must`/`should`（除非是 correctness bug）。
- 1-2 句即可，不需要贴完整代码。

---

**你的答案：**

```
（1-2 句英文）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **问题描述** | 清晰指出三个独立 API 调用串行执行的问题，并说明影响（总耗时 = 三者之和） | 指出串行问题但未说明影响 | 只说"这里有性能问题"，没有具体分析 |
| **建议质量** | 给出具体方案（`Promise.all`），并讨论 trade-off（`allSettled` vs 错误降级），体现工程权衡意识 | 给出了方案但未讨论 trade-off | 只说"改一下"没有具体方案 |
| **Review 语气** | 使用 `could`/`consider`/`worth checking` 等协商表达——这是 code review 的合作语气 | 语气基本合适 | 命令式或指责语气（如 `You should fix this`） |

**Model Answer（参考示例）:**

> These three `await` calls (`getRoles`, `getGroups`, `getPolicies`) have no data dependencies on each other — they could run in parallel with `Promise.all` to cut the total wait from sum-of-three to max-of-three. Worth checking whether a single failure should block the request though — if partial permissions are acceptable, `Promise.allSettled` might be a better fit here.

**句式分析：**
- `have no data dependencies on each other` — 解释了为什么可以并行，而不只是说"可以并行"
- `cut the total wait from sum-of-three to max-of-three` — 用量化语言说明收益，比 `it would be faster` 更有说服力
- `could run in parallel` — `could` 是建议语气，不是命令
- `Worth checking whether ...` — 引出 trade-off，把决策权留给作者
- `might be a better fit` — `might` 保持了谨慎，因为你不知道全部业务上下文

---

## Type 5: Reflection / Self-Explanation Tasks（反思与自我解释）

训练元认知能力——不仅写出英文，还能分析自己"写对了吗""漏了什么约束""下次怎么写更好"。

---

### Task 5.1 — 学习过程反思

**题干**：在完成本场景的 Tutoring 会话后（无论是 Gemini 对话学习还是 Teach skill 课件自学），请用中文完成以下反思。每个回答 1-3 句即可。

**反思问题：**

```
1. 本场景学习中，你发现的最有用的 1 个 prompt 写作 pattern 是什么？
   例如：output format 放在 prompt 末尾、用编号清单替代段落描述、
   先写排除项（ignore/do not）再写要求项（check for/flag）、
   角色声明（You are a ...）放在第一句等。

2. 你在写 prompt 或 Issue 评论时，最容易遗漏的 1 种信息是什么？
   例如：版本号、环境信息（Node version, OS）、期望 vs 实际对比、
   复现步骤的具体命令、输出格式的具体约束等。
   分析一下为什么会漏——是因为中文习惯不要求这些信息，
   还是因为写的时候觉得"维护者应该知道"？

3. 下次写英文 prompt 或 Issue 评论时，你会改变哪 1 个具体的写作习惯？
   例如：写 prompt 时先列排除项再列要求、
   写 Issue 时先写 Actual 再写 Expected（让问题先于期望出现）、
   给每个命令标注执行目录（from the repo root）、
   在输出格式中使用固定分隔符（如 `—`）而非自由文本等。
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Pattern 识别** | 命名了一个具体的 prompt 写作 pattern，能描述它为什么有效和在哪种场景下使用 | Pattern 描述大致正确但不够精确 | 只说"学会了写 prompt"或"知道要写清楚" |
| **遗漏分析** | 说出了具体遗漏的信息类型并分析了遗漏的原因（如"中文 bug report 不习惯写 Expected/Actual 对，因为中文习惯描述问题而非对比"） | 说出了遗漏内容但原因模糊 | 未指出具体遗漏了什么，或归因于"英语不够好" |
| **习惯改进** | 提出了具体的、可执行的写作策略改变（如"每次写 prompt 最后一句必定是 Output: 格式模板"），而非泛泛的"写清楚一点" | 有改进意愿但策略不够具体 | 未提出可执行的改进 |

**Model Answer（参考示例，仅展示结构，不作为标准答案）:**

```
1. 最有用的 pattern：在 prompt 里先把"不要什么"写清楚，再写"要什么"。
   比如 "Do not comment on style, naming, or test coverage. Flag only: ..." 
   这条 pattern 的作用是缩小 AI 的输出空间——AI 不是人，你说"专注于 X"
   不如直接说"忽略 Y"有效。我在 Type 4.1 的练习中就用了这个 pattern。

2. 最容易遗漏的信息：输出格式的具体约束。
   写 "Output as a table" 的时候经常忘记说明 columns 是什么。
   原因可能是中文习惯里我们会说"做个表格"，默认对方知道表头是什么。
   但 AI 不知道——它可能给你三列也可能五列。所以必须写成
   "Output as a table with columns: FILE, LINE, SEVERITY, EXPLANATION"。

3. 下次的改变：写 Issue 评论时，先写 Actual（实际发生了什么）再写 Expected
  （期望发生什么）。中文习惯先讲"按理说应该..."再讲"但是实际上..."，
   但开发者英语里问题先行——让阅读者先看到问题信号，
   再看期望对比，信息优先级更高。
```

---

### Task 5.2 — Prompt 对比与改进分析

**题干**：下面是两个 AI prompt 版本（用于同一个任务：让 AI 审查一个 React 组件的性能问题）。版本 A 是高质量的 prompt，版本 B 是质量较差的 prompt。请阅读两者后，用中文回答以下问题。

```
1. 版本 B 比版本 A 差在哪里？从指令特异性、约束清晰度、输出格式三个角度分析。
2. 如果你来改进版本 B，你会做哪 3 个具体的改动？按优先级排序，说明每次改动解决了什么问题。
```

---

**Version A（高质量）:**

> You are reviewing a React component for performance issues. Given the component code, check for:
>
> 1. **Unnecessary re-renders** — state or props changes that trigger re-renders in children that don't depend on them. Flag missing `React.memo`, `useMemo`, or `useCallback` where applicable.
> 2. **Expensive computations in render** — filtering, sorting, or mapping large arrays directly in JSX without memoization.
> 3. **Missing dependency arrays** — `useEffect` / `useMemo` / `useCallback` that reference external values without listing them in the dependency array.
>
> Do not flag style issues, naming, missing TypeScript types, or accessibility concerns — performance only.
>
> For each finding, output exactly:
> ```
> FILE:LINE — ISSUE_TYPE — FINDING — FIX
> ```
> If no performance issues found, output: `No performance issues detected.`

---

**Version B（质量较差）:**

> Please review this React component. I want you to find performance problems. Like if something is slow or re-rendering too much. Also check if there are any issues with hooks and stuff. Try to be thorough and look at everything. Don't worry too much about the code style or variable names though, those aren't important here. Oh, and if you see anything that could be a problem, just write a quick note about what's wrong and how to fix it. Thanks!

---

**你的答案：**

```
1. 版本 B 的问题分析：
   - 指令特异性：
   - 约束清晰度：
   - 输出格式：

2. 改进版本 B 的 3 个具体改动（按优先级排序）：
   - 改动 1：
   - 改动 2：
   - 改动 3：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **指令特异性分析** | 指出 B 使用了模糊词（"performance problems"、"hooks and stuff"、"could be a problem"），对比 A 的具体类别（unnecessary re-renders / expensive computations / missing deps），说明模糊指令导致 AI 输出不可预测 | 大致指出 B 比 A 模糊但未举例 | 只说 B 不够好 | 未区分两者差异 |
| **约束清晰度分析** | 指出 B 的排除项软弱（"Don't worry too much about" vs A 的 "Do not flag"），以及 B 缺少正面定义审查范围 | 指出部分约束问题 | 未提及约束差异 | 未分析约束 |
| **输出格式分析** | 指出 B 完全未指定输出格式（"just write a quick note"），而 A 给出了严格的两个分支（有问题时的格式模板 + 无问题时的固定输出） | 指出输出格式差异 | 只说"A 格式好" | 未提及输出格式 |
| **改进建议** | 3 个具体、不重叠、可执行、按正确优先级排序的改动，每条说明解决了什么问题 | 3 个改动但优先级或理由不充分 | 1-2 个模糊改动 | 无实质建议或改动错误 |

**Model Answer（参考示例）:**

```
1. 版本 B 的问题分析：

   - 指令特异性：
     版本 B 用 "performance problems" 这一个模糊标签覆盖了所有性能问题类型，
     而 A 明确列举了三类具体问题（unnecessary re-renders / expensive computations 
     in render / missing dependency arrays），每类给出了具体的检测标准。
     "hooks and stuff" 是典型的信息空洞——"stuff" 对 AI 没有约束力。
     B 中的 "could be a problem" 把判断标准推给了 AI，导致输出不稳定：
     同一个输入可能这次报 3 个问题、下次报 10 个。

   - 约束清晰度：
     版本 B 的排除项是 "Don't worry too much about code style or variable names" ——
     "too much" 不是二元指令，AI 无法判断"多少算 too much"。
     而 A 用 "Do not flag" + 具体列举了排除范围（style, naming, TypeScript types, 
     accessibility），没有模糊空间。此外 B 没有正面定义审查范围
     （"performance only"），这让 AI 可能在性能问题和代码质量问题之间摇摆。

   - 输出格式：
     版本 B 完全未定义输出格式——"just write a quick note" 是开放式的，
     可能产出段落、列表、代码块或混合格式。A 定义了严格的输出模板
     （FILE:LINE — ISSUE_TYPE — FINDING — FIX），甚至定义了"无问题"时的
     固定输出（"No performance issues detected."），确保输出可解析、可批量处理。

2. 改进版本 B 的 3 个具体改动（按优先级排序）：

   - 改动 1（最高优先）：将模糊性能问题拆分为具体的检查清单。
     将 "find performance problems" 替换为 3 个编号检查项：
     unnecessary re-renders（附判断标准）、expensive computations in render
     （附示例）、missing dependency arrays（附具体 hooks 名称）。
     解决了指令特异性问题——AI 知道要检查什么，输出范围可控。

   - 改动 2：将排除项改为二元指令并定义审查边界。
     将 "Don't worry too much about ..." 替换为
     "Do not flag: code style, naming, TypeScript types, accessibility. Performance only."
     解决了约束清晰度问题——AI 不再模糊判断"多少算 too much"。

   - 改动 3：添加严格的输出格式模板。
     添加 "For each finding, output exactly: FILE:LINE — ISSUE_TYPE — FINDING — FIX.
     If no issues found, output: 'No performance issues detected.'"
     解决了输出不可解析的问题——使 prompt 产出可以用于 CI pipeline 或其他自动化流程。
```

---

## 任务使用指南

### 建议使用顺序

1. **先做 Recognition（Type 1）**：建立对短英文输出类型的快速识别能力。Task 1.1 帮你一眼判断一段英文是 AI prompt 还是 Issue comment 还是 code review——这是写之前要知道的基础分类。Task 1.2 训练在 Issue 线程中快速定位可操作信息。
2. **再做 Translation Triage（Type 2）**：有识别能力后，训练"哪些必须精读、哪些可以跳过"——写 prompt 和发 Issue 时，你的输入通常是别人写的英文（README、Issue 讨论、prompt 模板），学会跳过噪音能省掉一半时间。
3. **接着做 Operational（Type 3）**：把输入处理能力转化为信息提取能力——能从英文 Issue 中提取复现步骤、能从 prompt 中提取约束条件。这是为 Type 4 输出做输入储备。
4. **然后做 Short Output（Type 4）**：核心输出训练——写 AI prompt、写 Issue 评论、写 code review。这是本场景的终极目标：面对开发者场景，写出功能正确的 3-8 句英文。
5. **最后做 Reflection（Type 5）**：在写作练习结束后做，培养持续改进的元认知习惯。Task 5.2 可以与另一个学习者互相批改对方的 prompt 来获得不同视角——AI 对不同 prompt 的行为差异本身就是反馈。

### 时间估算

| 任务 | 预计时长 | 类型 |
|------|---------|------|
| Task 1.1 | 4 min 做题 + 3 min 对答案 | 个人 |
| Task 1.2 | 3 min 扫读标注 + 3 min 对答案 | 个人/配对 |
| Task 2.1 | 8 min 做题 + 3 min 对答案 | 个人 |
| Task 2.2 | 2 min 做题 + 2 min 对答案 | 个人 |
| Task 3.1 | 5 min 填空 + 3 min 对答案 | 个人 |
| Task 3.2 | 7 min 填表 + 3 min 对答案 | 个人 |
| Task 4.1 | 6 min 写作 + 3 min 自评对照 rubric | 个人 |
| Task 4.2 | 4 min 写作 + 2 min 对照 | 个人 |
| Task 4.3 | 3 min 写作 + 2 min 对照 | 个人 |
| Task 5.1 | 5 min 反思写作 | 个人 |
| Task 5.2 | 10 min 分析写作 + 5 min 讨论（如有同伴） | 个人/配对 |
| **总计** | **约 73-85 min** | |

### 与 Gemini Tutor / Teach Skill 的配合

- **Gemini 对话学习后**：做 Type 1 + Type 2（刚学完的 prompt 写作 pattern 和识别分类还新鲜，立即检验）
- **Teach skill 课件自学后**：做 Type 3 + Type 4（课件提供了结构化的 prompt/Issue/comment 模板，操作和写作输出有据可查）
- **每次学习会话末尾**：做 Type 5（反思和元认知在 learning episode 刚结束时效果最好）
- **间隔复习时**：随机抽取 Type 1 中的 2-3 段新文本快速重做分类。或找一个真实的开源 Issue，尝试用 Type 3.1 的方法提取复现步骤、用 Type 4.2 的方法写一条回复——用真实材料检验技能迁移。

### 额外练习建议

- **Prompt 测试循环**：完成 Type 4.1 和 Task 5.2 后，把你写的 prompt 实际喂给一个 AI 工具（Gemini/Claude/ChatGPT），看它输出是否符合预期。如果不符合，回到 prompt 修改——这个循环本身就是学习。
- **Issue 评论对照**：完成 Type 4.2 后，去真实的 GitHub Issue 中找一条类似的问题报告，对比你的评论和原作者的区别——措辞、信息顺序、省略了什么。
- **PR Review 模拟**：完成 Type 4.3 后，在真实 PR 中找一个与 Task 4.3 类似的问题（性能、逻辑、结构），用你学到的表达式写一条 review comment，感受协商语气在实际语境中的效果。
