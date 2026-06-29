# Quiz Bank: AI 工具/插件/技能 场景

> 测验目标：检验你是否能**快速识别** AI 工具文档中的关键信息——能力声明、限制条件、警告信号、稳定性标签、前置要求——而不需要逐字翻译。
>
> 测验时长：15-20 分钟 | 总题数：18 题 | 总分：18 分

---

## 使用说明（中文）

本测验包含四个部分：

- **Section A: Chunk 识别**（6 题，每题 1 分）—— 阅读句子，判断划线部分传达了什么信息。考的是你能否一眼认出功能声明、约束、警告、需求、稳定性标签。
- **Section B: 文档标签导航**（4 题，每题 1 分）—— 给定一个查找目标，选择应该打开哪个文档章节。考的是 Features vs Requirements vs Configuration vs Limitations 的区分。
- **Section C: 确定性判断**（5 题，每题 1 分）—— 阅读一句话，判断它属于 Definite（确定陈述）/ Conditional（条件陈述）/ Uncertain（不确定陈述）/ Warning（警告）中的哪一类。
- **Section D: 结构阅读**（3 题，每题 1 分）—— 一段简短的工具有描述，每句标注 [A][B][C][D]。回答哪一句提供了指定的信息。

**建议**：做题时不要查 `04_must_memorize.md`。做完后对照文末的 Answer Key 自查，重点关注答错的题目的中文解释。

---

## Section A: Chunk Recognition（Chunk 识别）

**指令**：阅读以下句子，关注**划线部分**。选择划线部分最准确的解读。每题只有一个正确答案。

---

### A1

The SmartLint extension **allows you to** detect code style violations on the fly, without manual configuration.

What does the underlined chunk tell you?

A) The tool enforces a strict usage cap that users must follow.
B) The tool describes a capability that it provides to users.
C) The tool requires additional setup before it can be used.
D) The tool warns users about potential accuracy problems.

---

### A2

The AI review agent **may produce inaccurate** suggestions for files with heavily nested logic and deeply chained function calls.

What does the underlined chunk tell you?

A) The tool guarantees precise output for all supported file types.
B) The tool describes the specific design goal it was built to achieve.
C) The tool states an uncertainty and cautions against blind reliance.
D) The tool declares a hard system requirement for correct operation.

---

### A3

The CodeSync agent **requires** Node.js 20 **or later** and a local PostgreSQL instance running on port 5432.

What does the underlined chunk tell you?

A) The tool offers an optional suggestion that may improve performance.
B) The tool describes a known bug that the team is currently investigating.
C) The tool explains how it processes data internally under the hood.
D) The tool states a hard dependency that must be satisfied before use.

---

### A4

The caching middleware **is designed for** high-throughput microservices handling millions of daily API requests across distributed clusters.

What does the underlined chunk tell you?

A) The tool promises to add a specific feature in a forthcoming release.
B) The tool limits its usage to a narrow set of deprecated platforms.
C) The tool states its intended use case and the audience it targets.
D) The tool describes a hidden configuration flag for advanced tuning.

---

### A5

**Note that** the community edition **is limited to** 3 concurrent sessions and does not include priority support or custom model fine-tuning.

What does the underlined chunk tell you? (Select the *best* combined interpretation.)

A) The tool introduces an exciting new capability with usage examples.
B) The tool states a constraint with emphatic attention-drawing language.
C) The tool provides a detailed step-by-step installation walkthrough.
D) The tool guarantees backward compatibility across all major versions.

---

### A6

The unified search endpoint is **deprecated**; users should migrate to the v2 federated search API **as soon as possible**.

What does the underlined chunk tell you?

A) The tool announces a new stable release that replaces the old version.
B) The tool states a temporary performance issue that will resolve itself.
C) The tool declares a removal warning with urgency to take action now.
D) The tool describes an optional cosmetic change that users can ignore.

---

## Section B: Document Label Navigation（文档标签导航）

**指令**：阅读以下场景描述，选择最合适的文档章节。每题只有一个正确答案。

---

### B1

You want to see the complete list of all API methods, their exact parameter names, accepted value types, and return schemas. Which section should you open?

A) Getting Started
B) API Reference
C) FAQ
D) Changelog

---

### B2

Before installing a plugin, you need to check whether it works with VS Code 1.80+ and Node.js 18+. Which section contains this information?

A) Features
B) Contributing
C) Requirements / Prerequisites
D) Roadmap

---

### B3

You encountered a persistent timeout error during batch processing. You want to find the official diagnosis steps and check whether this problem has a documented workaround. Which TWO sections are most relevant? (Select the pair.)

A) Features and Roadmap
B) Troubleshooting and FAQ
C) License and Contributing
D) Overview and Security

---

### B4

You are evaluating whether to adopt a new AI tool for your team. Before investing time, you specifically want to understand what the tool **cannot** do and where it **falls short**. Which section should you read first?

A) Features
B) Getting Started
C) Examples
D) Limitations

---

## Section C: Certainty Judgment（确定性判断）

**指令**：阅读以下句子，判断它属于哪一类确定性表达。从以下四个标签中选择一个：

| 标签 | 含义 | 典型信号词 |
|------|------|-----------|
| **Definite** | 确定陈述——硬事实，无修饰、无保留 | `supports`, `requires`, `is`, `does not support` |
| **Conditional** | 条件陈述——满足某条件后才能做某事 | `To…, you need…`, `If…, then…`, `Make sure… before…` |
| **Uncertain** | 不确定陈述——有修饰词，不保证 | `may`, `might`, `in some cases`, `can sometimes`, `experimental` |
| **Warning** | 警告——存在风险、不推荐、需要谨慎 | `not suitable for`, `breaking changes`, `deprecated`, `use at your own risk` |

---

### C1

"The VS Code extension supports TypeScript, JavaScript, Python, and Go out of the box, with zero additional configuration."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C2

"To enable real-time collaboration, you need a Team plan with at least 5 seats and an active billing account."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C3

"The experimental model evaluator may produce inconsistent scores across different runs, especially when evaluating generated code with non-deterministic outputs."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C4

"This extension is not suitable for production use and should only be deployed in isolated development or staging environments."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C5

"If the index rebuild fails with a `LOCK_TIMEOUT` error, try clearing the cache directory manually and running the indexer again with the `--force` flag."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

## Section D: Structure Reading（结构阅读）

**指令**：阅读以下对 "PromptVault" 工具的描述。每句前面标注了 [A][B][C][D]。回答 D1-D3 的问题，每题只填一个字母。

---

> **PromptVault** — An AI prompt management plugin for development teams.

> [A] PromptVault allows you to store, version, and share AI prompts across your entire development team with a single source of truth.
>
> [B] It is designed for teams that rely heavily on LLM interactions across multiple projects and need consistent, tested prompts to ensure output quality.
>
> [C] To set up PromptVault, configure the following environment variables in your project root: `PROMPTVAULT_API_KEY` and `PROMPTVAULT_WORKSPACE_ID`.
>
> [D] Keep in mind that the free tier is limited to 50 stored prompts and does not support encrypted secrets management or role-based access control.

---

### D1

Which sentence tells you about the tool's **core capability** — what it can fundamentally do?

Your answer (A/B/C/D): \_\_\_

---

### D2

Which sentence states **both a quantitative usage limit and a feature exclusion** that a paying customer might care about?

Your answer (A/B/C/D): \_\_\_

---

### D3

Which sentence describes **who the tool is built for** and what problem it solves for them?

Your answer (A/B/C/D): \_\_\_

---

## Answer Key（答案对照表）

> **格式**：正确答案 + 简洁中文解释 + 错误选项为什么错 + 参考 `04_must_memorize.md` 中的相关条目。

---

### Section A — Chunk Recognition

| 题号 | 答案 | 解释 |
|------|------|------|
| **A1** | **B** | `allows you to` 是功能声明（capability claim）的核心句式：这个工具能做什么。A 错在"strict usage cap"——没有限制信号。C 错在"requires additional setup"——此处强调能力，不是前置条件。D 错在"warns about problems"——没有不确定性或警告词。参考：`04_must_memorize.md` Chunks §2: *"allows you to… 让你能够做某事（功能描述的核心句式）"*。 |
| **A2** | **C** | `may produce inaccurate` 是 AI 产品文档中高频出现的不确定性/免责信号，告诉你输出不完全可靠，关键决策不能仅依赖它。A 错——恰恰相反，它不保证精确。B 错——这不是设计目标，而是风险提示。D 错——这不是系统需求，而是输出质量的保留声明。参考：`04_must_memorize.md` Chunks §2: *"may produce inaccurate… 可能产生不准确的结果（AI 产品常见免责）"*；Warning §5: *"May produce inaccurate results: 关键决策不能仅依赖它的输出"*（黄色级别）。 |
| **A3** | **D** | `requires X or later` 是硬性依赖声明（hard dependency）——不满足则工具无法运行，不是建议、不是已知 Bug、不是内部实现解释。A 错在"optional suggestion"——`requires` 不是可选的。B 错在"known bug"——这是前置条件，不是缺陷。C 错在"under the hood"——这里没有解释内部机制。参考：`04_must_memorize.md` Chunks §2: *"requires [X] or later 要求 X 或更高版本"*；Warning §5: *"Requires [X] or later: 硬性版本要求 — 低于 X 版本绝对跑不起来"*（红色级别）。 |
| **A4** | **C** | `is designed for` 陈述设计意图和目标受众——告诉你这个工具的存在目的和适用场景。A 错在"promises a future feature"——这是在说现状，不是承诺未来。B 错在"limits to deprecated platforms"——`designed for` 划范围但不是否定性的限制。D 错在"hidden configuration flag"——与设计意图无关。参考：`04_must_memorize.md` Chunks §2: *"designed for… 专为某场景设计（暗示有适用范围）"*；Sentence Patterns §3: *"[X] is designed to [verb]… 陈述设计意图"*。 |
| **A5** | **B** | 双重信号组合题。`Note that` 是强调性提示（比 `keep in mind` 更直接），`is limited to` 是数量/范围约束。两者叠加 = 带有强调语气的约束声明。A 错——没有新功能。C 错——没有安装步骤。D 错——没有兼容性保证。参考：`04_must_memorize.md` Chunks §2: *"note that… 请注意（强调重要信息，比 keep in mind 更直接）"*；Warning §5: *"Limited to [N] items/files/users: 有数量上限"*（黄色级别）。 |
| **A6** | **C** | `deprecated` + `as soon as possible` = 弃用警告且带有紧迫感。deprecated 意味着功能即将移除，`as soon as possible` 催促立即行动。A 错——不是新版本发布公告。B 错——不是临时性能问题。D 错——不是可选的小改动，而是必须处理的破坏性变更。参考：`04_must_memorize.md` Terms §1: *"deprecated: 已弃用：还能用但不建议用，未来会删除"*；Warning §5: *"This feature is deprecated — 还能用但随时会被删掉，应该迁移到替代方案"*（红色级别）。 |

---

### Section B — Document Label Navigation

| 题号 | 答案 | 解释 |
|------|------|------|
| **B1** | **B** | 要找所有 API 方法的完整参数和返回类型 → `API Reference`。Getting Started 是最简入门流程；FAQ 是常见问答，不会列出所有参数；Changelog 是版本变更记录。参考：`04_must_memorize.md` Document Labels §4: *"API Reference: 全部 API 端点/方法/参数的完整技术说明 — 查具体用法时来这里"*。 |
| **B2** | **C** | 运行前的兼容性检查（OS、运行时版本）→ `Requirements / Prerequisites`。Features 是功能列表；Contributing 是贡献指南；Roadmap 是未来计划。参考：`04_must_memorize.md` Document Labels §4: *"Requirements / Prerequisites: 运行前必须满足的条件（OS、运行时、依赖）"*。 |
| **B3** | **B** | 遇到错误，需要诊断步骤和工作方案 → `Troubleshooting`（诊断和解决步骤）+ `FAQ`（常见问题，可能已有 workaround）。A 对：Features 是功能列表，Roadmap 是未来计划——都不解决当前错误。C 对：License 和 Contributing 与排错完全无关。D 对：Overview 是整体介绍，Security 是安全策略——不对口。参考：`04_must_memorize.md` Document Labels §4: *"Troubleshooting: 常见问题的诊断和解决步骤"*；*"FAQ: 遇到困惑时先搜这里"*。 |
| **B4** | **D** | 评估工具适用性，想先知道工具的不足和做不到的事 → `Limitations`。Features 告诉你它能做什么（不是不能做什么）；Getting Started 是安装入门；Examples 是用法示例——都不能直接回答"有什么短板"。这是关键学习点：评估工具时的阅读顺序应该是先 Limitations 再 Features——先知道坑在哪里，再看功能是否匹配。参考：`04_must_memorize.md` Document Labels §4: *"Limitations: 当前版本做不到的事 — 决定是否适用前必读"*。 |

---

### Section C — Certainty Judgment

| 题号 | 答案 | 解释 |
|------|------|------|
| **C1** | **Definite** | `supports ... out of the box, with zero additional configuration`——无任何修饰词（no `may`/`might`/`if`/`should`），是硬性的、确定的兼容性声明。参考：`04_must_memorize.md` Chunks §2: *"out of the box: 开箱即用（不需要额外配置就能用）"*；Sentence Patterns §3: *"[X] supports [Y]" 的确定形式。* |
| **C2** | **Conditional** | `To enable …, you need …`——典型的前置条件句式。"To" 引导目标，", you need" 引导必要条件。不满足条件 → 功能不可用。虽然有 `need`（看起来像 Definite），但整体句子结构是条件性的。参考：`04_must_memorize.md` Sentence Patterns §3: *"To [verb]…, you need [Y]: 陈述前置条件 — requirement statement"*。 |
| **C3** | **Uncertain** | `experimental` + `may produce inconsistent scores` + `especially when`——三层不确定性信号叠加：(1) 实验性标签；(2) `may` 表示可能性而非确定性；(3) `especially when` 指出特定条件下更不稳定。参考：`04_must_memorize.md` Terms §1: *"experimental: 实验性：功能可用但不保证稳定，API 可能随时变"*；Chunks §2: *"may produce inaccurate…"*；Warning §5: *"This is experimental and may change"*（红色级别）。 |
| **C4** | **Warning** | `not suitable for production use` + `should only be deployed in`——双重警告信号：第一个短语明确否决生产用途，第二个短语严格限制使用范围。这不是不确定（没有 `may`/`might`），这是明确的红线。参考：`04_must_memorize.md` Warning §5: *"Not suitable for production use: 明确告诉你不要用在生产环境"*（红色级别）。 |
| **C5** | **Conditional** | `If …, try …`——标准的排错（troubleshooting）条件句式。虽然有错误情景（`LOCK_TIMEOUT`），但没有不确定性修饰词（没有 `may`/`might`），也没有警告语言（没有 `not suitable for`/`deprecated`）。这是一条条件指令：如果 X 发生，执行 Y。参考：`04_must_memorize.md` Sentence Patterns §3: *"If you encounter [X], try [Y]: 陈述排错步骤 — troubleshooting"*。 |

---

### Section D — Structure Reading

| 题号 | 答案 | 解释 |
|------|------|------|
| **D1** | **A** | 句 A 以 `allows you to store, version, and share` 开头——这是工具的核心能力声明。`allows you to` 是 capability claim 的经典句式。句 B 说的是目标受众，句 C 说的是配置方法，句 D 说的是限制。参考：`04_must_memorize.md` Chunks §2: *"allows you to… 让你能够做某事（功能描述的核心句式）"*。 |
| **D2** | **D** | 句 D 包含两个信息：(1) 量化上限——`limited to 50 stored prompts`；(2) 功能排除——`does not support encrypted secrets management or role-based access control`。`Keep in mind that` 是提醒信号，`is limited to` 是约束信号，`does not support` 是否定声明。参考：`04_must_memorize.md` Chunks §2: *"keep in mind that… 请记住/请注意"*；Warning §5: *"Limited to [N] items: 有数量上限"*；Sentence Patterns §3: *"[X] does not support [Y]: 陈述不支持的功能"*。 |
| **D3** | **B** | 句 B 以 `It is designed for teams that…` 开头——这是设计意图/目标受众声明。`rely heavily on LLM interactions across multiple projects` 描述了用户画像，`need consistent, tested prompts` 描述了他们要解决的问题。参考：`04_must_memorize.md` Chunks §2: *"designed for… 专为某场景设计"*；Sentence Patterns §3: *"[X] is designed to [verb]… 陈述设计意图"*。 |

---

## Scoring Guide（评分指南）

| 分数 | 等级 | 建议行动 |
|------|------|---------|
| **14 – 18** | Ready（准备就绪） | 你对 AI 工具文档的关键信息识别能力已经扎实。可以进入实战练习——找 3 个陌生的 AI 工具 README，30 秒扫读后写下它们的能力、限制和前置条件。继续完成 `05_practice_tasks.md` 中的操作任务和短输出任务。 |
| **10 – 13** | Review needed（需要复习） | 你的识别能力已有基础，但在某些类型上还不稳定。回顾上面标注的答错题目类型（是 chunk 识别弱？还是文档结构不熟？还是确定性判断混淆？），重新精读 `04_must_memorize.md` 中对应的小节，然后 2 天后再做一次本测验。特别注意：如果你在 Section C 的 Uncertain vs Conditional 上混淆，回去看 §3 Sentence Patterns 和 §5 Warning 中的典型句式对比。 |
| **0 – 9** | Retake after another session（需要重新学习） | 你的 chunk 识别和文档结构感知还需要建立基础。建议：(1) 重新跟 Gemini 完成本场景的对话学习（使用 `01_gemini_tutor_pack.md`）；(2) 打开 `04_must_memorize.md`，用遮住中文列的方式逐行速扫，直到每个英文条目能在 2 秒内脱口说出它的功能类别；(3) 找 2 个真实的 AI 工具文档页面，用荧光笔标出所有 capability claim / warning / constraint / requirement 句子；(4) 一周后再测一次本测验。 |

---

## 题目类型分布与诊断表

| 你错在哪类题上 | 说明你缺什么 | 重点补习 |
|---------------|-------------|---------|
| Section A 错误较多 | Chunk 识别速度慢——看到划线部分不能立刻判断它在文档中的功能角色 | 重做 `04_must_memorize.md` Chunks §2 速扫训练 |
| Section B 错误较多 | 文档结构不熟——不知道什么信息在什么章节 | 重读 `04_must_memorize.md` Document Labels §4，然后用真实文档页面做章节匹配练习 |
| Section C 错误较多 | 确定性判断混淆——分不清 Definite/Conditional/Uncertain/Warning | 精读 `04_must_memorize.md` Sentence Patterns §3 + Warning §5，关注每种句型的信号词 |
| Section D 错误较多 | 结构阅读弱——能看懂单句但不习惯在短文中定位信息的功能角色 | 练习：拿一段工具描述，自己标注每句话是 capability/design-intent/requirement/constraint/warning |
