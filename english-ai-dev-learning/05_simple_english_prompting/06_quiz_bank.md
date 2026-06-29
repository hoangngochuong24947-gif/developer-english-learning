# Quiz Bank: 简单英文提示 场景

> 测验目标：检验你是否能**快速判断**一段开发者英文的文本类型、功能角色和结构——不需要你写作文，但需要你能在看到一段 prompt/comment/instruction 时，说出它"在干什么"和"为什么有效"。
>
> 测验时长：15-20 分钟 | 总题数：18 题 | 总分：18 分

---

## 使用说明（中文）

本测验包含四个部分：

- **Section A: Chunk 识别**（6 题，每题 1 分）—— 阅读句子，关注**划线部分**。选择划线部分最准确的解读。考的是你能否一眼认出角色设定、范围约束、复现步骤、功能请求、探针句式等写作模式。
- **Section B: 文本类型导航**（4 题，每题 1 分）—— 给定一个写作场景，选择应该使用哪种文本类型/模板。考的是 System Prompt vs Issue Report vs Feature Request vs CLI Instruction 的区分。
- **Section C: 意图/功能判断**（5 题，每题 1 分）—— 阅读一句话，判断它在开发者写作中扮演什么功能角色：Instruction（指令）、Constraint（约束）、Uncertain Probe（不确定探针）、Reproduction Step（复现步骤）、Feature Request（功能请求）。
- **Section D: 结构阅读**（3 题，每题 1 分）—— 一段简短的 Issue 评论，每句标注 [A][B][C][D]。回答哪一句提供了指定的信息。

**建议**：做题时不要查 `04_must_memorize.md`。做完后对照文末的 Answer Key 自查，重点关注答错的题目的中文解释。

---

## Section A: Chunk Recognition（Chunk 识别）

**指令**：阅读以下句子，关注**划线部分**。选择划线部分最准确的解读。每题只有一个正确答案。

---

### A1

"You are a senior backend engineer reviewing a PR. **Focus on correctness bugs and security issues, not formatting or naming conventions.**"

What is the function of the underlined chunk?

A) It defines the output format that the AI should follow when replying.
B) It establishes the AI's role and credentials as a domain expert.
C) It narrows the AI's scope by stating what to prioritize and what to ignore.
D) It provides background context about why the review is being conducted.

---

### A2

"**Steps to reproduce:** 1) Start the dev server with `pnpm dev` 2) Navigate to `/dashboard` 3) Click 'Export CSV' — observe the 500 error."

What does the underlined chunk tell you?

A) The writer is politely requesting a new feature with a detailed use case.
B) The writer is structuring a bug report so others can follow the exact trigger path.
C) The writer is providing optional suggestions for improving the current workflow.
D) The writer is describing the expected behavior after a fix has been deployed.

---

### A3

"**I'm seeing** `Connection refused` **on** `pgbouncer:6432` after upgrading the client library from v4.1 to v4.2. **Here's the full error:**"

What is the combined function of the three underlined chunks?

A) The writer is requesting permission to roll back a production deployment.
B) The writer is reporting a specific error with version context and offering complete diagnostic data.
C) The writer is documenting a configuration option with its default value and valid range.
D) The writer is asking a speculative question about a potential future edge case.

---

### A4

"**Would it be possible to** expose a `timeoutMs` option in the WebSocket client constructor? **Use case:** we need to fail fast when connecting through an unreliable proxy, and the default 30s timeout is too long for our health-check loop."

What is the function of the underlined chunk?

A) The writer is demanding an immediate hotfix for a critical production outage.
B) The writer is politely proposing a feature, framed with a concrete motivating scenario.
C) The writer is documenting an existing feature with its default value and valid inputs.
D) The writer is reporting a regression by comparing behavior across two versions.

---

### A5

"**To reproduce, run** the following from the repo root: `DEBUG=api,db node --inspect server.js --config ./test/fixtures/broken.json`"

What does the underlined chunk tell you?

A) The writer is giving an exact, copy-paste-ready CLI command anchored to a known directory.
B) The writer is speculating about which environment variable might fix the observed issue.
C) The writer is listing all available configuration files in the project repository.
D) The writer is requesting that the team add a new debugging flag to the CLI parser.

---

### A6

"**What happens here if** `result.items` is an empty array **rather than** null? The `.map()` on the next line would still work but produce zero rows — **is that the intended behavior, or should we short-circuit earlier?**"

What is the combined function of the underlined chunks?

A) The writer is assigning blame by pointing out a specific developer's mistake.
B) The writer is documenting the expected return type of the `result` object.
C) The writer is probing an edge case with a concrete scenario and asking whether the current behavior is deliberate.
D) The writer is requesting a new feature to handle empty arrays differently from null values.

---

## Section B: Text Type Navigation（文本类型导航）

**指令**：阅读以下场景描述，选择最合适的文本类型或写作模板。每题只有一个正确答案。

---

### B1

You need to give an AI assistant instructions to review pull requests. You want it to act as a specific role, focus on certain categories of issues, and produce output in a predictable structure. Which text type best matches this requirement?

A) GitHub Issue bug report with reproduction steps and environment details.
B) CLI instruction block with an exact command and working directory.
C) System prompt with role assignment, scope constraints, and output format specification.
D) Code review comment probing a specific edge case in a single function.

---

### B2

You encountered a crash on production and want to file a GitHub Issue that a maintainer can act on without asking follow-up questions. Which structure should your comment follow?

A) "Would it be possible to…? Use case: …"
B) "Version: … Steps to reproduce: … Expected: … Actual: …"
C) "You are a… Focus on… Output: …"
D) "To get started, clone the repo and run…"

---

### B3

You want to suggest a new feature to an open-source project — something that isn't broken but would make the tool more useful for your team. The maintainers are volunteers. Which pattern should you use?

A) A direct demand: "You need to add X immediately because Y is unusable without it."
B) A bug report: "X is broken on version Y. Steps to reproduce: 1) …"
C) A polite proposal: "Would it be possible to support X? Use case: Y. Happy to help with a PR if this aligns with the roadmap."
D) A code review comment: "What happens if X is null here? It looks like we'd crash."

---

### B4

A teammate asks you how to run the test suite locally for a specific module. You want to give them a line they can copy and paste without thinking. Which format should you use?

A) A paragraph explaining what the test suite covers and why each test exists.
B) A one-liner with the exact command, environment variables, and working directory: "To run the auth tests: `cd packages/auth && pnpm test -- --grep 'login'`"
C) A feature request asking for better test documentation.
D) A system prompt instructing an AI to run the tests.

---

## Section C: Intent / Function Judgment（意图/功能判断）

**指令**：阅读以下句子，判断它在开发者写作中扮演什么功能角色。从以下五个标签中选择一个：

| 标签 | 含义 | 典型信号词 |
|------|------|-----------|
| **Instruction** | 指令——告诉 AI/人 做什么，通常有明确的动词和输出要求 | `You are a…`, `Focus on…`, `Output… as…`, `Flag only…` |
| **Constraint** | 约束——划定边界，告诉 AI/人 不做什么或只能在什么条件下做 | `Do not…`, `Ignore…`, `Unless…`, `Only… when…` |
| **Uncertain Probe** | 不确定探针——提出疑问或猜测，带有不确定性修饰词，期待讨论 | `What happens if…`, `I'm not sure…`, `This might be…`, `Has anyone tested…` |
| **Reproduction Step** | 复现步骤——提供可操作的命令或步骤序列来触发某个行为 | `Steps to reproduce:`, `To reproduce, run…`, `1) … 2) … 3) …` |
| **Feature Request** | 功能请求——礼貌地请求新能力，附带使用场景 | `Would it be possible to…`, `It would be helpful if…`, `Use case: …` |

---

### C1

"Output each finding as a table row with exactly four columns: FILE, LINE, SEVERITY, and a one-sentence EXPLANATION. Do not include any preamble or summary."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C2

"I'm not sure whether this handles the case where the OAuth provider returns a `refresh_token` but no `access_token` — the spec says it's optional, but our code assumes it's always present."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C3

"Unless `FORCE_REINDEX` is set to `true`, the indexer skips files whose hash matches the existing cache — even if the file's import graph has changed."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C4

"To reproduce: 1) Set `AUTH_MODE=oidc` in `.env` 2) Start the server with `make dev` 3) Visit `/login` and click 'Sign in with Google' 4) Observe the redirect loop after callback."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C5

"It would be helpful if the CLI could accept a `--dry-run` flag that prints which files would be modified without actually writing changes — useful for CI pipelines that need to validate before applying."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

## Section D: Structure Reading（结构阅读）

**指令**：阅读以下 GitHub Issue 评论。每句前面标注了 [A][B][C][D][E]。回答 D1-D3 的问题，每题只填一个字母。

---

> **Issue: WebSocket client disconnects silently after 60 seconds of idle**

> [A] I'm seeing this on `@org/ws-client` v2.3.1 with Node.js 22.4.0 on macOS — the WebSocket connection drops silently after exactly 60 seconds with no messages, and there is no `close` event or error emitted.
>
> [B] To reproduce: 1) Connect to any public WebSocket echo server 2) Send one message 3) Wait 61 seconds without sending anything 4) Try to send a second message — it never reaches the server, and no event fires on the client.
>
> [C] I expected the client to either keep the connection alive with automatic pings, or at least emit a `close` event with a code so we can reconnect. Instead, the connection enters a zombie state where `readyState` still reports `OPEN` but messages are silently dropped.
>
> [D] This might be related to the `idleTimeout` defaulting to 60s in the underlying `ws` library — I see a comment at `src/transport.ts:142` that says `// Default idle timeout matches RFC 6455 recommendation` but there is no corresponding keep-alive mechanism.
>
> [E] For now, our workaround is sending an application-level ping every 30 seconds, but that adds complexity on the caller side for something the client should handle.

---

### D1

Which sentence describes the **exact environment** — version, runtime, and platform — where the bug occurs?

Your answer (A/B/C/D/E): \_\_\_

---

### D2

Which sentence states a **speculative root cause** backed by a source-code reference, without claiming certainty?

Your answer (A/B/C/D/E): \_\_\_

---

### D3

Which sentence describes the **expected behavior versus actual behavior** — what should have happened versus what actually happened?

Your answer (A/B/C/D/E): \_\_\_

---

## Answer Key（答案对照表）

> **格式**：正确答案 + 简洁中文解释 + 错误选项为什么错 + 参考 `04_must_memorize.md` 中的相关条目。

---

### Section A — Chunk Recognition

| 题号 | 答案 | 解释 |
|------|------|------|
| **A1** | **C** | `Focus on X, not Y` 是 prompt 写作中划定范围的经典句式——告诉 AI 集中精力在 X 上，主动忽略 Y。A 错——这里没有定义输出格式（如 "Output as JSON"）。B 错——划线部分不是角色设定（角色设定是 "You are a senior backend engineer"）。D 错——没有解释"为什么做 review"，只说了"review 什么"。参考：`04_must_memorize.md` Sentence Patterns: *"Focus on [X], not [Y] — 给 AI 划定优先级和范围的约束句式"*；Chunks: *"Focus on correctness bugs, not style — 告诉 AI 你关心什么、不关心什么"*。 |
| **A2** | **B** | `Steps to reproduce:` 是 Bug Report 的骨架——把触发路径拆成可复现的编号步骤，让维护者不需要猜"你怎么触发的"。A 错——这不是功能请求，没有 "Would it be possible to" 或 "Use case"。C 错——这不是可选建议，而是精确的复现路径。D 错——这不是在描述修复后应有的行为。参考：`04_must_memorize.md` Chunks: *"Steps to reproduce: 1) … 2) … — Issue 报告的核心结构，让别人能一步步重放你遇到的问题"*。 |
| **A3** | **B** | 三个 chunk 组合：`I'm seeing [error]` 报告具体错误、`on [version]` 提供版本上下文（不是 "latest" 这种模糊描述）、`Here's the full error:` 引出完整错误信息（不截断、不概括）。三者叠加 = 包含错误内容、触发条件和完整诊断数据的高质量 Bug Report 开头。A 错——没有请求回滚。C 错——不是配置文档。D 错——不是 speculative question，而是确定性的错误报告。参考：`04_must_memorize.md` Chunks: *"I'm seeing [X] on [version/environment] — 报告你遇到的问题，同时注明版本号（只说 'latest' 是有害的）"*；*"Here's the full [error/stack trace]: — 提供完整诊断信息而非片段"*。 |
| **A4** | **B** | `Would it be possible to` 是向开源项目提 Feature Request 的标准句式——礼貌、不预设对方的优先级。`Use case:` 紧随其后提供具体使用场景，帮助维护者判断这个需求是否值得做。A 错——语气完全不同，这不是 demand。C 错——这是在请求新功能，不是文档。D 错——不是在对比版本间的行为差异。参考：`04_must_memorize.md` Sentence Patterns: *"Would it be possible to [feature]? Use case: [scenario] — 礼貌的功能请求句式，维护者是志愿者，用问句而非命令"*；Chunks: *"Use case: [description] — 用具体场景说明你为什么需要这个功能"*。 |
| **A5** | **A** | `To reproduce, run` + 完整 CLI 命令 + `from the repo root` = 一条对方可以直接复制粘贴执行的指令，包含环境变量（`DEBUG=api,db`）、调试标志（`--inspect`）、参数（`--config`）和工作目录锚点——全部是让指令"可复现"的关键要素。B 错——不是猜测修复方案。C 错——不是列举文件。D 错——不是请求新 flag。参考：`04_must_memorize.md` Chunks: *"To reproduce, run [command] from [directory] — 给出别人可以直接复制粘贴执行的复现命令，工作目录必须明确"*。 |
| **A6** | **C** | 三个 chunk 组合：(1) `What happens here if` 提出一个具体的边界条件；(2) `rather than` 对比两个可能的状态（空数组 vs null）；(3) `is that the intended behavior, or should we…?` 用选择问句邀请作者澄清意图而非指责。这是 Code Review 中高质量探针的典型结构——指出边界、对比场景、邀请澄清。A 错——不是 blame，用问句而非陈述句。B 错——不是文档。D 错——不是 feature request，是对现有代码行为的质疑。参考：`04_must_memorize.md` Sentence Patterns: *"What happens if [edge case]? Is that intended, or should we…? — Code Review 中的高质量探针：指出边界条件，邀请作者澄清意图而非直接要求修改"*。 |

---

### Section B — Text Type Navigation

| 题号 | 答案 | 解释 |
|------|------|------|
| **B1** | **C** | 三个要求——设定角色、划定关注范围、要求可预测的输出结构——恰好对应 System Prompt 的三要素：Role + Constraints + Output Format。A 错——Bug Report 不需要角色设定和输出格式约束。B 错——CLI 指令不包含角色扮演或关注范围。D 错——Code Review Comment 是针对具体代码的，不是全局指令。参考：`04_must_memorize.md` Sentence Patterns: *"You are a [role]. [Task description]. Focus on [X], not [Y]. Output: [format] — System Prompt 的标准三要素结构"*。 |
| **B2** | **B** | 要让维护者不需要追问就能行动，Bug Report 必须包含：版本号（不是 "latest"）、精确复现步骤、期望行为 vs 实际行为。这就是 "Version → Steps → Expected → Actual" 结构。A 错——Feature Request 的句式。C 错——System Prompt 的句式。D 错——入门指南的句式，不是 Bug Report。参考：`04_must_memorize.md` Document Labels: *"Bug Report 模板：Version / Environment → Steps to Reproduce → Expected Behavior → Actual Behavior"*。 |
| **B3** | **C** | 向志愿者维护的开源项目提 Feature Request 需要三个要素：礼貌（"Would it be possible to"）、场景（"Use case:"）、降低对方负担（"Happy to help with a PR"）。A 错——对志愿者用 demand 是无效沟通。B 错——这不是 Bug，不需要复现步骤。D 错——Code Review Comment 是质疑现有代码，不是提议新功能。参考：`04_must_memorize.md` Sentence Patterns: *"Would it be possible to [feature]? Use case: [scenario]. Happy to help with a PR if… — 完整的 Feature Request 三部曲：请求 + 场景 + 降低对方负担"*。 |
| **B4** | **B** | "复制粘贴就能跑"要求命令中包含：工作目录（`cd packages/auth`）、精确的命令和参数（`pnpm test -- --grep 'login'`）、目标说明（"To run the auth tests"）。这是 CLI Instruction 的标准形式。A 错——段落说明不能直接粘贴执行。C 错——不是在请求更好的文档。D 错——不需要让 AI 跑测试，是给人看的指令。参考：`04_must_memorize.md` Chunks: *"To [goal], run [exact command] from [directory] — 可复现的 CLI 指令模板，别人复制粘贴就能执行"*。 |

---

### Section C — Intent / Function Judgment

| 题号 | 答案 | 解释 |
|------|------|------|
| **C1** | **Instruction** | `Output each finding as…` + `Do not include any preamble`——给 AI 的明确输出指令：定义格式（table row with four columns）、禁止额外内容（no preamble/summary）。没有不确定性词（no `may`/`might`），不是约束（虽然包含 "Do not"，但核心功能是定义输出行为，不是划定边界）。整句是"怎么输出"的指令。参考：`04_must_memorize.md` Sentence Patterns: *"Output [data] as [format]. Do not include [extras] — 定义 AI 输出格式的指令句式"*。 |
| **C2** | **Uncertain Probe** | `I'm not sure whether` + `the spec says it's optional, but our code assumes`——两个层级的试探信号：(1) 认知上不确定（"I'm not sure"）；(2) 指出了规范与实现的潜在矛盾（spec vs code），但没有断言是对是错，而是在邀请讨论。这不是指令、不是约束、不是复现步骤、不是功能请求。参考：`04_must_memorize.md` Chunks: *"I'm not sure whether [X] handles [Y] — Code Review 中的不确定探针：指出潜在问题但不断言"*。 |
| **C3** | **Constraint** | `Unless …, the indexer skips…`——条件约束的经典句式。"Unless" 定义了唯一的例外条件（`FORCE_REINDEX=true`），否则行为保持不变（skips cached files）。这不是不确定（没有 `may`/`might`），而是确定性的条件行为定义。参考：`04_must_memorize.md` Sentence Patterns: *"Unless [condition], [default behavior] — 约束句式：除非满足特定条件，否则按默认规则行事"*；Chunks: *"Set [var] to [value] to [effect] — 配置注释中的条件行为描述"*。 |
| **C4** | **Reproduction Step** | `To reproduce: 1) … 2) … 3) … 4) …`——标准的复现步骤序列。四个编号步骤依次描述：环境准备 → 启动服务 → 触发动作 → 观察结果。每一步都是可操作的（包含具体文件名、命令、URL），不是泛泛描述。参考：`04_must_memorize.md` Chunks: *"Steps to reproduce / To reproduce: 1) … 2) … — Issue 复现步骤的标准写法，编号步骤 + 具体操作 + 观察结果"*。 |
| **C5** | **Feature Request** | `It would be helpful if` + `useful for CI pipelines`——虽然是 Feature Request 的另一种句式（不是 "Would it be possible to"），但功能相同：描述希望添加的功能（`--dry-run` flag）、说明行为（prints without writing）、提供使用场景（CI pipelines need to validate）。参考：`04_must_memorize.md` Sentence Patterns: *"It would be helpful if [feature] — [use case] — Feature Request 的另一种句式，语气更柔和但仍具体"*。 |

---

### Section D — Structure Reading

| 题号 | 答案 | 解释 |
|------|------|------|
| **D1** | **A** | 句 A 包含三层环境信息：(1) 库版本 `@org/ws-client v2.3.1`；(2) 运行时 `Node.js 22.4.0`；(3) 平台 `macOS`。三个信息缺一不可——没有版本号维护者无法判断是否已修复；没有运行时信息无法判断是否是 Node 特定问题；没有平台信息无法判断是否是 OS 层问题。句 B 是复现步骤，句 C 是期望 vs 实际对比，句 D 是推测根因，句 E 是临时方案。参考：`04_must_memorize.md` Chunks: *"I'm seeing this on [library] v[X] with [runtime] on [platform] — Bug Report 的环境声明：版本号 + 运行时 + 平台，缺一不可"*。 |
| **D2** | **D** | 句 D 以 `This might be related to` 开头——`might` 表明不确定性（不是断言），`I see a comment at src/transport.ts:142` 提供了源代码引用作为证据。既提出推测，又给出了对方可以立即核实的线索。句 A 是环境描述（确定事实），句 B 是复现步骤，句 C 是期望 vs 实际对比，句 E 是 workaround。参考：`04_must_memorize.md` Chunks: *"This might be related to [X] — I see [evidence] at [file:line] — Code Review 中的推测句式：用 might 降低断言强度，用代码引用提供可验证的线索"*。 |
| **D3** | **C** | 句 C 以 `I expected … to … Instead, …`——经典的 "Expected vs Actual" 对比结构。前半句描述合理期望（keep alive 或 emit close event），后半句描述实际观察到的异常行为（zombie state, `readyState` 仍为 `OPEN` 但消息被丢弃）。这个对比是让维护者理解问题严重性的关键信息——不是"我希望有这个功能"，而是"行为偏离了合理预期"，后者是 Bug 的判据。参考：`04_must_memorize.md` Sentence Patterns: *"I expected [X]. Instead, [Y] — Bug Report 中期望行为 vs 实际行为的对比句式"*。 |

---

## Scoring Guide（评分指南）

| 分数 | 等级 | 建议行动 |
|------|------|---------|
| **14 – 18** | Ready（准备就绪） | 你对开发者英文写作的功能判断和结构识别已经扎实。可以进入实战练习——找 3 个真实的 GitHub Issue，遮住原始内容，根据标题自己写出 Issue body，然后对照原文比较结构和关键 chunk 的用法。继续完成 `05_practice_tasks.md` 中的写作任务。 |
| **10 – 13** | Review needed（需要复习） | 你的识别能力已有基础，但在某些文本类型或功能角色上还不稳定。回顾上面标注的答错题目类型（是 chunk 识别弱？还是文本类型选不对？还是功能判断混淆？），重新精读 `04_must_memorize.md` 中对应的小节，然后 2 天后再做一次本测验。特别注意：如果你在 Section C 的 Instruction vs Constraint 上混淆，回去看 Sentence Patterns 中两种句型的信号词对比——Instruction 用主动动词（`Output`, `Flag`, `Focus on`），Constraint 用否定词或条件词（`Do not`, `Unless`, `Only… when`）。 |
| **0 – 9** | Retake after another session（需要重新学习） | 你对开发者英文写作的模式和功能分类还需要建立基础。建议：(1) 重新跟 Gemini 完成本场景的对话学习（使用 `01_gemini_tutor_pack.md`）；(2) 打开 `04_must_memorize.md`，用遮住中文列的方式逐行速扫，直到每个英文 chunk/pattern 能在 2 秒内脱口说出它的功能类别；(3) 找 5 个真实的 GitHub Issue 和 3 个真实的 System Prompt，用荧光笔标出每句话属于哪种功能类别（Instruction / Constraint / Probe / Reproduction / Request）；(4) 一周后再测一次本测验。 |

---

## 题目类型分布与诊断表

| 你错在哪类题上 | 说明你缺什么 | 重点补习 |
|---------------|-------------|---------|
| Section A 错误较多 | Chunk 识别速度慢——看到划线部分不能立刻判断它在写作中的功能角色 | 重做 `04_must_memorize.md` Chunks 速扫训练，重点练习 "看到划线部分 → 一秒内说出它是干什么用的" |
| Section B 错误较多 | 文本类型选择不准——不清楚面对一个写作场景该用哪种模板/结构 | 重读 `04_must_memorize.md` Sentence Patterns，每种 pattern 配一个真实使用场景，做场景→模板的匹配练习 |
| Section C 错误较多 | 功能角色判断混淆——分不清 Instruction / Constraint / Uncertain Probe / Reproduction / Request | 精读 `04_must_memorize.md` Sentence Patterns，关注每种功能的信号词和句式特征，然后用真实 Issue 评论做标注练习（每句话标一个功能标签） |
| Section D 错误较多 | 结构阅读弱——能看懂单句但不习惯在短文中定位信息的功能角色 | 练习：拿一段真实 Issue 评论或 Prompt，自己标注每句话是 environment / steps / expected-vs-actual / speculation / workaround |

---

## 本场景测验与 02_ai_tools 场景测验的差异

`02_ai_tools_plugins_skills` 场景测验的是**阅读能力**——你能从别人写的文档中快速提取信息（功能声明、限制、警告、前置条件）。本场景测验的是**写作判断力**——你看到一段开发者英文，能判断它属于什么文本类型、每句话在结构中起什么作用、某个 chunk 实现什么功能。阅读是先理解别人怎么写，写作判断是理解一段文字"为什么这么组织"——后者是本场景的核心技能。
