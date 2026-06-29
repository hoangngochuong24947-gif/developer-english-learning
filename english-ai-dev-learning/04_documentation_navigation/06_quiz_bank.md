# Quiz Bank: Documentation Navigation 场景

> 测验目标：检验你是否能**快速判断文档页类型、识别破坏性/非破坏性变更信号、导航 sidebar/breadcrumb/version selector 三套系统**——而不需要逐句翻译页面上每一个词。
>
> 测验时长：15-20 分钟 | 总题数：18 题 | 总分：18 分

---

## 使用说明（中文）

本测验包含四个部分：

- **Section A: Chunk 识别**（6 题，每题 1 分）—— 阅读句子，判断划线部分传达了什么信息。考的是你能否一眼认出快速入门信号、版本范围声明、弃用警告、可选参数标记、破坏性变更标记。
- **Section B: 文档标签/结构导航**（4 题，每题 1 分）—— 给定一个查找目标，选择应该打开哪个文档页面或章节。考的是 Quickstart vs API Reference vs Changelog vs Troubleshooting vs FAQ 的区分。
- **Section C: 确定性/意图判断**（5 题，每题 1 分）—— 阅读文档中的一句话，判断它属于 Definite（确定陈述）/ Conditional（条件陈述）/ Breaking/Warning（破坏/警告）/ Uncertain（不确定陈述）中的哪一类。
- **Section D: 结构阅读**（3 题，每题 1 分）—— 一段简短的文档导航描述，每句标注 [A][B][C][D]。回答哪一句提供了指定的信息。

**建议**：做题时不要查 `03_first_principles.md` 或 `04_must_memorize.md`。做完后对照文末的 Answer Key 自查，重点关注答错的题目的中文解释。

---

## Section A: Chunk Recognition（Chunk 识别）

**指令**：阅读以下句子，关注**划线部分**。选择划线部分最准确的解读。每题只有一个正确答案。

---

### A1

**You are viewing the docs for v3.x (latest)** — switch to v2.x here.

What does the underlined chunk tell you?

A) The tool announces a newly released feature exclusive to the latest version.
B) The chunk is a version selector indicator — it tells you which version of the docs you are currently reading and offers a route to switch.
C) The chunk warns that v3.x documentation is incomplete and users should fall back to v2.x.
D) The chunk declares a hard system requirement that users must satisfy before reading further.

---

### A2

**BREAKING**: the `model` parameter is no longer optional — all requests **must include** a valid model ID starting from v4.0.

What does the underlined chunk tell you?

A) The parameter has been added as an optional enhancement for power users.
B) The chunk signals a backward-incompatible change — existing code that omits this parameter will stop working after the upgrade.
C) The chunk describes a temporary bug that the team plans to fix in the next patch release.
D) The chunk documents a configuration shortcut that improves request latency.

---

### A3

**In under 5 minutes, you'll send your first API call** — just grab an API key and follow the three steps below.

What does the underlined chunk tell you?

A) The page lists every available endpoint with complete request and response schemas.
B) The page is a Quickstart or Getting Started guide — its goal is to get you to a working state fast, not to explain architecture.
C) The page catalogs all known bugs and their workarounds organized by severity.
D) The page provides detailed version history with timestamps and contributor credits.

---

### A4

The `temperature` parameter is **optional and defaults to 1.0** — you can safely omit it unless you need fine-grained control over output randomness.

What does the underlined chunk tell you?

A) Omitting this parameter will cause the API to return a `400 Bad Request` error.
B) The parameter is a required security credential that authenticates every request.
C) The parameter has a sane fallback value — you can skip reading its details in the API reference unless the default does not fit your use case.
D) The parameter was recently deprecated and will be removed in the next minor release.

---

### A5

The `/v1/completions` endpoint is **deprecated**; users should migrate to `/v1/chat/completions` **by August 2026**.

What does the underlined chunk tell you?

A) The endpoint has been silently removed and any calls to it will return `404 Not Found` immediately.
B) The endpoint is the recommended primary interface for all new projects going forward.
C) The endpoint still works today but has an expiration date — you need to plan a migration before the stated deadline.
D) The endpoint is experimental and its API surface may change without advance notice.

---

### A6

**Note that** the free tier **does not support** encrypted secrets management, and search results **are limited to** 100 items per query.

What does the underlined chunk tell you? (Select the *best* combined interpretation.)

A) The chunk promotes new enterprise features with pricing and comparison tables.
B) The chunk provides a walkthrough for configuring encryption keys and search indexes.
C) The chunk states a feature exclusion and a quantitative usage cap using emphatic attention-drawing language.
D) The chunk describes performance benchmarks under various load conditions.

---

## Section B: Document Label / Structure Navigation（文档标签/结构导航）

**指令**：阅读以下场景描述，选择最合适的文档页面或章节。每题只有一个正确答案。

---

### B1

You are integrating an LLM provider's chat API for the first time. You need an endpoint URL, a list of required parameters, their exact types, and the shape of a successful response. Which page type should you open?

A) Quickstart
B) API Reference
C) Changelog
D) Glossary

---

### B2

You are about to upgrade the SDK from v3.x to v4.0 in a production service. Before touching any code, you want to know if any parameters or endpoints you depend on have been **removed or made mandatory**. Which page should you read first?

A) Features / Overview
B) Migration Guide / Changelog
C) FAQ
D) Getting Started

---

### B3

You followed the Quickstart and everything worked. Now you get a `429 Too Many Requests` error in production at 10x the traffic you tested with. You need to find: (1) what this error code means, and (2) whether there is a documented strategy to handle it. Which TWO sections are most relevant? (Select the pair.)

A) Overview and Glossary
B) API Reference (Error Codes) and Guides (Rate Limiting / Best Practices)
C) Roadmap and Contributing
D) License and Security

---

### B4

You see the following sidebar structure on a documentation site. You want to understand **why the product was designed a certain way** and **what trade-offs the architecture makes** before committing to it for a year-long project. Which section should you click?

```
Getting Started
  ├── Quickstart
  └── Installation
Concepts
  ├── Architecture Overview
  └── Design Decisions
API Reference
  ├── Chat
  └── Embeddings
```

A) Getting Started > Quickstart
B) API Reference > Chat
C) Concepts > Design Decisions
D) Getting Started > Installation

---

## Section C: Certainty / Intent Judgment（确定性/意图判断）

**指令**：阅读以下句子，判断它属于哪一类表达。从以下四个标签中选择一个：

| 标签 | 含义 | 文档站典型信号词 |
|------|------|-----------------|
| **Definite** | 确定陈述——硬事实，无修饰词、无保留 | `supports`, `requires`, `returns`, `defaults to`, `is` |
| **Conditional** | 条件陈述——满足某条件后才能做某事，或某条件触发某行为 | `To…, you need…`, `If…, then…`, `Make sure… before…`, `When…, the API will…` |
| **Breaking / Warning** | 破坏/警告——存在破坏性变更、弃用、严重限制或明确红线 | `BREAKING`, `deprecated`, `removed`, `not suitable for`, `breaking changes`, `will stop working` |
| **Uncertain** | 不确定陈述——有修饰词，不保证结果，行为可能因条件而不同 | `may`, `might`, `can vary`, `depending on`, `in some cases`, `not guaranteed` |

---

### C1

"The Chat Completions endpoint returns a JSON object containing the model's response, or an error object if the request is malformed."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C2

"To access the fine-tuning API, you need a Team plan or higher and an active billing method on file."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C3

"The legacy `v1/answers` endpoint is deprecated as of v3.0 and will be removed entirely in v4.0 — migrate to the Chat Completions API before the upgrade."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C4

"Throughput may vary depending on your geographic region, current cluster load, and the model variant selected — the numbers in the table below should be treated as estimates, not guarantees."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C5

"If the initial connection attempt times out after 30 seconds, the SDK automatically retries up to 3 times with exponential backoff before surfacing a `ConnectionError`."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

## Section D: Structure Reading（结构阅读）

**指令**：阅读以下对一个文档站页面 "DocuSense API — Chat Completions" 的描述。每句前面标注了 [A][B][C][D]。回答 D1-D3 的问题，每题只填一个字母。

---

> **DocuSense API — Chat Completions** — Reference page for the conversation generation endpoint.

> [A] This page documents the `POST /v1/chat/completions` endpoint, listing every accepted parameter, its type, whether it is required, and the full response schema including all possible error codes.
>
> [B] The page is intended for developers who have already completed the Quickstart and now need to look up exact field names, value constraints, and error-handling paths for their production integration.
>
> [C] Note that the `logprobs` parameter is only available on the Enterprise plan — if you are on a Free or Team plan, passing this field will return a `403 Forbidden` regardless of the parameter's correctness.
>
> [D] The endpoint supports streaming via `stream: true`; when enabled, the response format switches from a single JSON object to a sequence of Server-Sent Events (SSE), each carrying a `data` field with a JSON delta.

---

### D1

Which sentence tells you **what the page fundamentally is** — its document type and the scope of information it covers?

Your answer (A/B/C/D): \_\_\_

---

### D2

Which sentence states a **plan-gated constraint** — a feature that exists in the API but is blocked at the billing-tier level rather than at the parameter-validation level?

Your answer (A/B/C/D): \_\_\_

---

### D3

Which sentence describes a **behavioral switch** — a parameter that, when toggled, changes the entire response format from one protocol to another?

Your answer (A/B/C/D): \_\_\_

---

## Answer Key（答案对照表）

> **格式**：正确答案 + 简洁中文解释 + 错误选项为什么错 + 参考 `03_first_principles.md` 中的相关原理和 `04_must_memorize.md` 中的相关条目。

---

### Section A — Chunk Recognition

| 题号 | 答案 | 解释 |
|------|------|------|
| **A1** | **B** | `You are viewing the docs for v3.x (latest)` 是版本选择器（version selector）指示语——告诉你当前阅读的是哪个版本的文档，并提供切换到其他版本的入口。A 错在"newly released feature"——这里只是在声明版本，不是在宣布功能。C 错在"incomplete"和"fall back"——没有任何暗示 v3.x 不完整。D 错在"hard system requirement"——它不是运行依赖，而是信息标签。参考：`03_first_principles.md` Principle 5: *"版本选择器决定了你读的时间线"*；`04_must_memorize.md` Terms: *"latest / current — 最新稳定版"*。 |
| **A2** | **B** | `BREAKING` + `must include` 是双重破坏性信号——`BREAKING` 标记向后不兼容变更，`must include` 将参数从可选提升为必填。A 错在"optional enhancement"——`must include` 与 optional 相反。C 错在"temporary bug"——BREAKING 是有意的设计变更，不是 bug。D 错在"configuration shortcut"——这不是优化，是强制要求。参考：`03_first_principles.md` Principle 4: *"破坏性信息永远在最前面 — BREAKING, Breaking change, Removed"*；`04_must_memorize.md` Warning: *"BREAKING / Breaking change: 旧代码在新版里直接不 work"*。 |
| **A3** | **B** | `In under 5 minutes, you'll send your first API call` 是 Quickstart/Getting Started 页面的经典标语——强调速度（5 分钟）和结果（跑通第一个调用），目标不是解释架构，而是让用户尽快进入 working state。A 错在"lists every available endpoint"——那是 API Reference 的功能。C 错在"catalogs bugs"——那是 Troubleshooting 的内容。D 错在"version history"——那是 Changelog 的内容。参考：`03_first_principles.md` Principle 2: *"Quickstart 典型句：In under 5 minutes, you'll send your first API call — 这里的目标是让你跑通"*；`04_must_memorize.md` Chunks: *"In under [N] minutes… 快速入门的标志句"*。 |
| **A4** | **C** | `optional and defaults to 1.0` 是"可以安全跳读"的参数声明——有默认值的 Optional 参数，在默认值满足你的场景时不需要精读。A 错在"400 Bad Request"——Optional 参数省略不会报错。B 错在"required security credential"——optional 不是 required。D 错在"recently deprecated"——没有弃用信号。参考：`03_first_principles.md` Principle 3: *"Optional, defaults to ... 的参数，默认值如果满足你的场景，直接跳过"*；`04_must_memorize.md` Chunks: *"optional and defaults to [X]: 可选参数且有默认值 — 可以跳读"*。 |
| **A5** | **C** | `deprecated` + `by August 2026` = 弃用警告带截止日期。端点现在还能用，但有一个确定的退役时间——截止日期前必须完成迁移。A 错在"silently removed"和"404"——`deprecated` 不等于 `removed`，目前仍然可用。B 错在"recommended primary interface"——deprecated 的东西恰恰是不推荐的。D 错在"experimental"——deprecated 和 experimental 是相反的状态（一个要退场，一个还没正式入场）。参考：`03_first_principles.md` Principle 4: *"Deprecated: 现在还行，但倒计时开始了 — 计划迁移"*；`04_must_memorize.md` Warning: *"deprecated … by [DATE]: 弃用且带截止日期 — 必须在此之前迁移"*。 |
| **A6** | **C** | 双重信号组合题。`Note that` 是强调提示（比 `keep in mind` 更直接），`does not support` 是否定范围声明（功能排除），`is limited to 100 items` 是量化上限。三者叠加 = 带强调语气的"功能排除 + 数量约束"声明。A 错——没有推广新功能。B 错——没有操作步骤。D 错——没有性能数据。参考：`03_first_principles.md` Principle 3: *"Required = 不读就报错，Optional with default = 可以安全忽略"*——这里是 tier-gated limitation；`04_must_memorize.md` Chunks: *"note that… 请注意（强调重要信息）"*；Warning: *"limited to [N]: 有数量上限"*。 |

---

### Section B — Document Label / Structure Navigation

| 题号 | 答案 | 解释 |
|------|------|------|
| **B1** | **B** | 需要 endpoint URL、必填参数、精确类型、成功响应格式 → `API Reference`。这是 API Reference 的经典使用场景——查表模式：找具体的技术规格，不是学习概念或快速跑通。Quickstart 是让代码跑起来的最简路径，不会列出全部参数和返回 schema。Changelog 是版本变更记录。Glossary 是术语定义。参考：`03_first_principles.md` Principle 2: *"API Reference — 查表模式：只读你需要的 endpoint/param"*；`04_must_memorize.md` Document Labels: *"API Reference: 全部 API 端点/方法/参数的完整技术说明 — 查具体用法时来这里"*。 |
| **B2** | **B** | 升级前检查是否有破坏性变更（removed / mandatory changes）→ `Migration Guide / Changelog`。Principle 4 明确指出：破坏性信息永远在最前面——你扫前三行就能判断这次升级会不会炸。Features/Overview 是功能列表，FAQ 是常见问答，Getting Started 是入门路径——都不能直接回答"这次升级会不会搞坏我的生产代码"。参考：`03_first_principles.md` Principle 4: *"读 Changelog 从 BREAKING 开始往下扫。只读与你代码路径相关的条目"*；`04_must_memorize.md` Document Labels: *"Changelog / Migration Guide: 版本变更清单和迁移步骤 — 升级前必读"*。 |
| **B3** | **B** | 两个需求：(1) 错误码含义 → `API Reference` 中的 Error Codes 段；(2) 处理策略 → `Guides` 中 Rate Limiting / Best Practices 段。A 错——Overview 和 Glossary 不能解决具体错误。C 错——Roadmap 和 Contributing 与排错完全无关。D 错——License 和 Security 不涉及速率限制的处理策略。参考：`03_first_principles.md` Principle 3: *"读 Response schema 和 Error codes — 不读清楚你的 error handling 会漏"*；Principle 2: *"Guide — 理解优先：读懂设计意图和决策逻辑"*。 |
| **B4** | **C** | 想理解设计原因和架构权衡 → `Concepts > Design Decisions`。Sidebar 结构中 `Concepts` 下有 `Architecture Overview` 和 `Design Decisions`，后者直接回答"为什么这样设计"。A 错——Quickstart 的目标是跑通，不讲 why。B 错——API Reference 是查表，不讲设计哲学。D 错——Installation 是安装步骤。参考：`03_first_principles.md` Principle 2: *"Guide / Concept — 理解优先：读懂设计意图和决策逻辑"*；Principle 6: *"用 Sidebar 找相邻资源"*。 |

---

### Section C — Certainty / Intent Judgment

| 题号 | 答案 | 解释 |
|------|------|------|
| **C1** | **Definite** | `returns a JSON object … or an error object` — 无任何修饰词（no `may`/`might`/`depending on`/`should`），是硬性的、确定的 API 行为描述。它明确告诉你两个可能的结果（成功 JSON 或错误对象），没有含糊其辞。参考：`03_first_principles.md` Principle 3: *"Returns a ChatCompletion object, or an error"* 是标准 API response 描述；`04_must_memorize.md` Sentence Patterns: *"[X] returns [Y], or [Z] if [condition]: 陈述 API 的两种可能返回结果"*。 |
| **C2** | **Conditional** | `To access …, you need …` — 典型的前置条件句式。`To` 引导目标（访问 fine-tuning API），`, you need` 引导必要条件（Team plan + 付费方式）。不满足条件 → 功能不可用。虽然有 `need`（没有 `may`/`might`），但整体句子结构是条件性的——功能存在，但访问有条件。参考：`03_first_principles.md` Principle 2: 前置条件句是 Guide/Quickstart 中常见的需求声明；`04_must_memorize.md` Sentence Patterns: *"To [verb]…, you need [Y]: 陈述前置条件 — requirement statement"*。 |
| **C3** | **Breaking / Warning** | `deprecated as of v3.0` + `will be removed entirely in v4.0` + `migrate … before the upgrade` — 三层破坏/警告信号叠加：(1) 明确的弃用声明；(2) 确定的删除时间表；(3) 强制性的迁移指令。这不是不确定（没有 `may`/`might`），这是明确定义的破坏性变更时间线——现在还能用，但升级前不迁移就挂。参考：`03_first_principles.md` Principle 4: *"Deprecated: 现在还行，但倒计时开始了"* 和 *"Removed: 旧代码在新版里直接不 work"*；`04_must_memorize.md` Warning: *"deprecated … will be removed in [VERSION] — 有明确删除版本的弃用"*（红色级别）。 |
| **C4** | **Uncertain** | `may vary depending on` + `should be treated as estimates, not guarantees` — 双重不确定性信号：(1) `may vary` 声明行为因条件差异而变化；(2) `estimates, not guarantees` 明确拒绝提供确定性承诺。这不是 Conditional（没有 if-then 条件结构），不是 Breaking/Warning（没有弃用或破坏信号），这是经典的不确定/免责声明——告诉你参考数据有，但不能当作 SLA。参考：`03_first_principles.md` Principle 2: 这种句子的功能是管理读者预期——告诉你"我们给了数据，但你的实际结果可能不同"；`04_must_memorize.md` Chunks: *"may vary depending on… 因…而异 — 免责/不确定性信号"*。 |
| **C5** | **Conditional** | `If …, the SDK automatically retries … before …` — 标准的条件行为描述句式。`If` 引导触发条件（30 秒超时），主句描述 SDK 的自动响应（重试 3 次 + exponential backoff），`before` 引导兜底结果（抛出 `ConnectionError`）。没有不确定性修饰词（没有 `may retry`，而是 `automatically retries`），也没有警告语言——这是一个确定的条件-行为链条，告诉你在特定情况下会发生什么。参考：`03_first_principles.md` Principle 3: 这类信息帮助你理解 API 的"隐藏"行为；`04_must_memorize.md` Sentence Patterns: *"If [condition], [system] automatically [behavior] before [fallback]: 陈述自动重试/降级逻辑"*。 |

---

### Section D — Structure Reading

| 题号 | 答案 | 解释 |
|------|------|------|
| **D1** | **A** | 句 A 以 `This page documents` 开头，精准定义了页面的文档类型（API Reference page for an endpoint）及其信息范围（所有参数、类型、required 列、response schema、error codes）。这是典型的"页面自我介绍句"——在其他三句补充细节之前，先划定页面边界。句 B 说的是目标读者，句 C 说的是一个特定的 plan-gated 限制，句 D 说的是一个特定的参数行为。参考：`03_first_principles.md` Principle 2: *"API Reference — 查表模式"* 和 Principle 1: *"先看 sidebar 和 breadcrumb，再决定眼睛往哪放"*。 |
| **D2** | **C** | 句 C 描述了一个 plan-gated constraint：`logprobs` 参数存在但在 Free/Team plan 上被拦截——返回 `403 Forbidden`，不是参数验证错误（那会是 `400 Bad Request`）。`only available on the Enterprise plan` 是 tier gating 的典型表述，`regardless of the parameter's correctness` 强调拦截发生在权限层而非参数层。A 没有提到 plan，B 没有提到限制，D 描述的是行为切换而非 plan 约束。参考：`03_first_principles.md` Principle 3: *"Required = 不读就报错"*——但 plan-gated 参数是另一种"Required"：你读了、填对了，没买 plan 照样报错；`04_must_memorize.md` Chunks: *"only available on [PLAN]: 仅在某个付费计划中可用"*。 |
| **D3** | **D** | 句 D 描述了一个 behavioral switch：`stream: true` 切换后，响应格式从单个 JSON object 变为 SSE 流。`switches from … to …` 是行为切换的经典表述——一个 boolean 参数改变了整个传输协议。A 描述页面整体信息范围（没有提到行为切换），B 描述目标读者（没有提到任何参数行为），C 描述 plan-gated 限制（不涉及格式切换）。参考：`03_first_principles.md` Principle 3: *"选择性读 Optional — 只有当默认行为不是你想要的，才需要精读"*——`stream` 就是一个默认 `false` 但你几乎一定会改的 Optional 参数；`04_must_memorize.md` Sentence Patterns: *"[PARAM]: when enabled, [behavior] switches from [A] to [B]"*。 |

---

## Scoring Guide（评分指南）

| 分数 | 等级 | 建议行动 |
|------|------|---------|
| **14 – 18** | Ready（准备就绪） | 你对文档站的结构感知和关键信号识别已经扎实。可以进入实战练习——找 3 个从没用过的产品的文档站（推荐 Stripe、OpenAI、Vercel），每个限时 60 秒：打开只看 sidebar + 首页，写下你能判断出的页面类型和导航结构。继续完成 `05_practice_tasks.md` 中的操作任务和短输出任务。 |
| **10 – 13** | Review needed（需要复习） | 你的识别能力已有基础，但在某些文档类型或信号类别上还不稳定。回顾上面标注的答错题目类型（是 Quickstart vs API Ref 混淆？还是 Breaking vs Deprecated 分不清？还是确定性判断弱？），重新精读 `03_first_principles.md` 中对应的 Principle，然后 2 天后再做一次本测验。特别注意：如果你在 Section C 的 Conditional vs Breaking/Warning 上混淆，回去看 Principle 4 的 Changelog 信号层级表。 |
| **0 – 9** | Retake after another session（需要重新学习） | 你的文档站导航和信号识别还需要建立基础。建议：(1) 重新跟 Gemini 完成本场景的对话学习（使用 `01_gemini_tutor_pack.md`）；(2) 打开 `03_first_principles.md`，逐条阅读 6 个 Principle，每读完一条立即找一个真实文档站页面对照验证这条原理；(3) 找 2 个你日常使用的产品的文档站，用 3 色荧光笔思路标注：绿色标 page-type signal（Quickstart/API Ref/Guide），红色标 breaking/deprecated 信号，黄色标 required/conditional 信息；(4) 一周后再测一次本测验。 |

---

## 题目类型分布与诊断表

| 你错在哪类题上 | 说明你缺什么 | 重点补习 |
|---------------|-------------|---------|
| Section A 错误较多 | Chunk 识别速度慢——看到关键句不能立刻判断它在文档中的功能角色（版本标签、快速入门信号、弃用声明、可选参数标记） | 重做 `03_first_principles.md` 中每个 Principle 的"识别信号举例"，遮住解释列，只看英文句子猜功能 |
| Section B 错误较多 | 文档结构不熟——不知道什么类型的信息存在什么类型的页面上（Quickstart vs API Ref vs Changelog vs Concepts） | 重读 `03_first_principles.md` Principle 2 的三种页面类型表 + Principle 4 的 Changelog 信号层级表，然后打开任意产品文档站做 sidebar 速认练习 |
| Section C 错误较多 | 确定性判断混淆——分不清 Definite/Conditional/Breaking-Warning/Uncertain，尤其是 Conditional vs Breaking/Warning 的边界 | 精读 `03_first_principles.md` Principle 3（API 参数表的各种确定性级别）和 Principle 4（Changelog 信号层级），关注每种类型的信号词 |
| Section D 错误较多 | 结构阅读弱——能看懂单句但不习惯在段落中区分"页面类型声明""读者定位""约束声明""行为描述"的功能角色 | 练习：打开一个实际的 API Reference 页面，自行为前 4-5 个段落标注每段的功能角色（page-definition / audience / constraint / behavior / example） |
