# Teach Skill Pack：文档站导航场景

## 场景说明

本场景训练学员在陌生产品的技术文档站中快速定位信息——识别页面类型（quickstart / API reference / tutorial / changelog）、判断区块精读/跳读优先级、提取参数表中的关键约束。教学核心不是教英语，而是**建立文档结构模式识别**——看到 sidebar 层级就能预判每个入口会包含什么类型的信息，看到页面标题和第一段就能决定"这一段需要逐字读还是扫一眼即可"。

---

## 1. 产出物清单

本 skill pack 包含以下教学产出物：

| 序号 | 产出物 | 类型 | 说明 |
|------|--------|------|------|
| 1 | Lesson 1：Recognizing Page Types and Section Functions | HTML 课件 | 教学生通过 sidebar、breadcrumb、页面标题和首段识别页面类型，判断信息功能 |
| 2 | Lesson 2：Reading Changelogs, Migration Guides, and Deprecation Notices | HTML 课件 | 教学生识别版本变更文档中的 BREAKING / Deprecated / Removed 信号，判断迁移紧迫性 |
| 3 | Documentation Navigation Cheat Sheet | 参考文档 | 1-2 页速查表，覆盖四类导航信号：页面类型识别、精读/跳读决策、版本变更模式、参数表阅读规则 |
| 4 | Quiz + Answer Key | 测验 | 12-15 题，聚焦文档结构识别和变更信号判断 |
| 5 | Learning Record | 学习记录模板 | 场景专属字段 |

---

## 2. HTML Lesson 1 模板

**课题**：Recognizing Page Types and Section Functions

### 2.1 Hook（引子）

> 展示一个文档站的 sidebar 截图或文字结构，问学生：你要找一个 API 的必填参数列表，你会点哪个链接？你要快速跑通一个 demo，你又会点哪个？

示例素材（模拟文档站 sidebar）：

```
📁 Getting Started
   ├── Introduction
   ├── Quickstart
   └── Installation
📁 Core Concepts
   ├── Authentication
   ├── Rate Limits
   └── Error Handling
📁 API Reference
   ├── Chat Completions
   ├── Embeddings
   └── Models
📁 Tutorials
   ├── Build a Chatbot
   └── Fine-tuning Guide
📁 Changelog
   └── v3 Migration Guide
```

问题：Suppose you need to find the exact list of path parameters for `POST /v1/chat/completions`. Which section would you open, and why? What if you want to understand *why* rate limits exist and how to design around them—does that change your choice?

### 2.2 Understand（概念建立）

用 ASCII 结构图拆解典型文档站的页面类型与其信息功能：

```
┌──────────────────────────────────────────────────────────────┐
│  DOCS PAGE TYPE RECOGNITION                                  │
│                                                              │
│  Sidebar Label          →  [Page Type]  →  [Read Strategy]   │
│                                                              │
│  "Quickstart" / "Get       NARRATIVE       SKIM first,       │
│   Started in 5 min"    →   PROCEDURAL  →   then DO           │
│                                                              │
│  "API Reference" /         REFERENCE       SCAN for param/   │
│   "REST API"           →   DENSE       →   return value      │
│                                                              │
│  "Tutorial" / "Guide" /    TASK-ORIENTED   READ linearly     │
│   "Build a ..."        →   NARRATIVE   →   while DOING       │
│                                                              │
│  "Concepts" / "Core" /     EXPLANATORY     DEEP-READ if       │
│   "Understanding ..."  →   PROSE       →   unfamiliar        │
│                                                              │
│  "Changelog" / "Migra-     TEMPORAL        SCAN for BREAKING/│
│   tion Guide"          →   TRANSITION  →   Deprecated tags   │
│                                                              │
│  "FAQ" / "Troubleshoot-    Q&A / REMEDIAL  SKIM titles,      │
│   ing"                 →                   DEEP-READ match    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

关键认知：页面类型决定阅读策略。Quickstart 不需要逐字读——跟着步骤跑即可。API Reference 不需要从头读——直接跳到目标 endpoint 的参数表。Tutorial 需要线性阅读，边读边做。

### 2.3 Memorize（记忆锚点）

页面类型识别信号词速记表：

| 页面类型 | Sidebar 信号词 | 首段典型句式 | 阅读策略 |
|----------|---------------|-------------|---------|
| Quickstart | `Quickstart`, `Get Started`, `Your First ...` | *"In under 5 minutes, you'll ..."* / *"This guide walks you through ..."* | Skim + Do |
| API Reference | `API Reference`, `REST API`, endpoint 路径 | *"POST /v1/chat/completions — Creates a model response ..."* | Scan params & return |
| Tutorial | `Tutorial`, `Guide`, `Build ...`, `How to ...` | *"In this tutorial, you'll build a ..."* / *"By the end of this guide, you'll have ..."* | Read + Do |
| Concepts | `Concepts`, `Core`, `Understanding ...` | *"Before diving in, it helps to understand ..."* / *"This page explains how ... works under the hood."* | Deep-read if new |
| Changelog | `Changelog`, `Release Notes`, `Migration` | *"This page lists all breaking changes introduced in v4."* / *"Released on 2026-06-15"* | Scan for BREAKING |
| FAQ | `FAQ`, `Troubleshooting`, `Common Issues` | *"Can I ...?"* / *"What happens when ...?"* | Skim titles, read matches |

### 2.4 Practice（练习任务，共 4 题）

**Task 1** — 页面类型匹配
> 给出 6 个文档页面 URL/标题组合（如 `/docs/api-reference/chat` — "Chat Completions API"），让学生拖入对应的页面类型栏（Quickstart / API Reference / Tutorial / Concepts / Changelog / FAQ）。

**Task 2** — 首段判断
> 展示 4 个页面的首段文字（不显示页面标题），让学生仅从首段句式判断页面类型并说明判断依据。

**Task 3** — 阅读策略决策
> 描述 3 个场景（如 "你需要在生产环境中升级 SDK 版本，想知道是否有 breaking changes"），让学生选择正确的文档入口并说明阅读策略（skim / scan / deep-read / skip）。

**Task 4** — 参数表扫描计时
> 给出一个简化的 API reference 参数表（6-8 行），限时 15 秒，让学生回答：哪些参数是 required？哪个参数影响 billing？

---

## 3. HTML Lesson 2 模板

**课题**：Reading Changelogs, Migration Guides, and Deprecation Notices

### 3.1 Hook（引子）

> 展示一条 changelog 条目，问学生：升级到 v4 之前，你的代码里必须改哪几处？

示例素材：

```
## v4.0.0 — 2026-05-01

### Breaking Changes
- The `model` parameter is now **required** for all endpoints.
  Previously defaulted to `gpt-3.5-turbo`. Requests without `model`
  now return `400 Bad Request`.
- `v1/completions` has been **removed**. Use `v1/chat/completions` instead.
- Response field `usage.total_tokens` renamed to `usage.totalTokens`
  for consistency with the JavaScript SDK naming convention.

### Deprecated
- `max_tokens` is deprecated in favor of `max_completion_tokens`.
  `max_tokens` will continue to work until 2026-11-01, after which
  it will be silently ignored.

### Added
- Streaming now supports Server-Sent Events (SSE) alongside WebSocket.
```

问题：If your codebase calls `v1/completions` and sets `max_tokens` on every request, what exact changes do you need to make before upgrading to v4?

### 3.2 Understand（版本变更信号语言家族）

```
VERSION CHANGE SIGNAL LANGUAGE
│
├── [BREAKING]        ← 不处理则代码无法运行
│     is now required, has been removed, renamed to,
│     no longer supports, returns … instead of …
│
├── [Deprecated]      ← 现在仍可用，但将来会移除
│     deprecated, will be removed in, will continue to work until,
│     use … instead, replaced by
│
├── [Behavior Change] ← 不会报错，但行为不同
│     now returns, defaults changed to, previously … now,
│     no longer automatically
│
├── [Added]           ← 新功能，可选升级
│     added, new, now supports, introduces, you can now
│
└── [Fixed/Security]  ← 值得关注的 bug 修复
│     fixed, resolved, patched, addressed an issue where
```

### 3.3 Memorize（按变更严重程度分类记忆）

| 严重度 | 典型信号词 | 真实示例 | 用户行动 |
|--------|-----------|---------|---------|
| 致命 — 不处理则崩 | `removed`, `no longer available`, `must now` | *v1/completions has been removed.* | 必须在升级前修改代码 |
| 高危 — 可能导致异常 | `is now required`, `renamed to`, `returns … instead of` | *The `model` parameter is now required.* | 检查所有调用点 |
| 中危 — 有截止日期 | `deprecated`, `will be removed in v…`, `use … instead` | *`max_tokens` is deprecated. Migrate to `max_completion_tokens` by 2026-11-01.* | 排入迁移计划 |
| 低危 — 行为微调 | `no longer automatically`, `defaults changed to`, `previously … now` | *Requests no longer automatically retry on 429.* | 确认是否依赖旧行为 |
| 信息 — 无操作必要 | `added`, `new`, `now supports` | *Streaming now supports SSE.* | 了解即可 |

### 3.4 Practice（练习任务，共 4 题）

**Task 1** — 严重度分级
> 给出 8 条 changelog 摘录语句，让学生按严重度拖入四栏：致命 / 高危 / 中危 / 信息。

**Task 2** — 迁移路径提取
> 给出一条 breaking change 描述，让学生写出升级前必须修改的代码点清单（用中文列出即可，关键是对原文信号词的理解准确）。

**Task 3** — 截止日期判断
> 给出 3 条 deprecation notice（有的给明确截止日期，有的只说 "in a future release"，有的说 "will continue to work but new projects should avoid"），让学生判断迁移紧迫度：立即 / 本季度 / 有空再改。

**Task 4** — 版本升级影响评估
> 描述一个假设项目的技术栈（如 "项目使用 `v1/completions`、设置 `max_tokens=2000`、不启用 streaming"），对照 v4 changelog，让学生写出升级 checklist。

---

## 4. 参考文档：Documentation Navigation Cheat Sheet

**定位**：紧凑 1-2 页速查表，学员打开任何陌生产品文档站时可对照使用。

### 4.1 Page Type Recognition（页面类型识别）

| Sidebar Label Pattern | Page Type | First-Paragraph Signal | Your Strategy |
|----------------------|-----------|----------------------|---------------|
| `Quickstart` / `Get Started` / `Your First …` | Hands-on quickstart | *"In under N minutes"* / *"you'll send your first"* | Skim steps, follow along |
| `API Reference` / `REST API` / endpoint paths | Reference | HTTP method + path + short description | Scan params, skip narrative |
| `Tutorial` / `Guide` / `Build a …` / `How to …` | Task tutorial | *"In this tutorial you'll build"* / *"By the end"* | Read linearly while coding |
| `Concepts` / `Core` / `Understanding …` / `How … works` | Conceptual overview | *"Before diving in"* / *"This page explains"* | Deep-read if new to you |
| `Changelog` / `Release Notes` / `Migration` | Version history | Date-stamped entries / *"Breaking changes"* | Scan for BREAKING/Deprecated |
| `FAQ` / `Troubleshooting` / `Common Issues` | Q&A | Question-form headers / *"Can I"* / *"What happens"* | Skim titles, deep-read match |

### 4.2 Deep-Read vs. Skim Decision Rules（精读/跳读决策）

| When to DEEP-READ | When to SKIM |
|-------------------|-------------|
| 段落包含 `required` / `must` / `note that` | 段落开头是 `For example` 且你不需要那个例子 |
| API param 的 `type` + `required` + `description` 行 | API param 的 `default` 值就是你要的值 |
| Changelog 条目标记 `BREAKING` 或 `Removed` | Changelog 条目标记 `Added` 且与你的使用无关 |
| Error code 列表中对应当前 endpoint 的条目 | Error code 列表中标记 `Deprecated` 的条目 |
| FAQ 条目标题与你的问题匹配 | FAQ 条目标题明显是另一个 topic |

### 4.3 Changelog / Version Note Patterns（版本变更模式）

| Pattern | Signal Phrase | Action Required |
|---------|--------------|----------------|
| Hard removal | `has been removed`, `no longer available` | Replace before upgrading |
| New requirement | `is now required`, `must now be provided` | Add to all call sites |
| Rename | `renamed to`, `formerly known as` | Find-and-replace |
| Deprecation | `deprecated in favor of`, `will be removed in` | Schedule migration |
| Default change | `defaults changed from … to`, `no longer defaults to` | Check if you relied on old default |
| New capability | `now supports`, `introduces`, `you can now` | Optional adoption |

### 4.4 Parameter Table Reading（参数表阅读规则）

| 关注点 | 看哪一列 | 信号 |
|--------|---------|------|
| 必填性 | `Required` / `Optional` 列 | `required` = 必须传，`optional` = 有默认值 |
| 参数类型 | `Type` 列 | `string` / `integer` / `boolean` / `array` / `object` |
| 默认行为 | `Default` 列 | 如 `null` / `false` / `20` — 不传时的行为 |
| 约束限制 | `Constraints` 列或 Description 内 | `must be between` / `max length` / `one of` |
| 计费影响 | Description 内的 inline note | *"Each image costs N tokens"* / *"billed per request"* |

---

## 5. 测验生成

**范围**：覆盖页面类型识别、精读/跳读决策、版本变更信号判断、参数表必填项识别四大块。

**题型分布**：
- 选择题（单选）：6 题 — 给出文档页面标题/首段/URL 组合，选出页面类型或正确阅读策略
- 判断题：4 题 — 给出一个文档场景描述，判断正误（如 "看到 sidebar 有 'Quickstart' 入口，你应该逐字精读 → 对/错"）
- 简答/匹配题：3-5 题 — 给 changelog 片段，按严重度排序或写出迁移动作

**样例题目**：

> **Q1.** You open a docs page. The sidebar highlights "API Reference > Chat", the URL ends in `/api-reference/chat`, and the first line reads: *"POST /v1/chat/completions — Creates a model response for the given conversation."* What page type is this, and what should your reading strategy be?
> A. Quickstart — skim and follow the steps
> B. API Reference — scan parameters and return schema, skip narrative
> C. Tutorial — read linearly while coding
> D. Concepts — deep-read to understand the underlying model
>
> **Answer:** B — HTTP method + path + one-line description 是 API reference 页面的典型首段。阅读策略是 scan 参数表和返回 schema，不是从头精读。

> **Q2.** True or False: A changelog entry that says *"`max_tokens` is deprecated in favor of `max_completion_tokens`. It will continue to work until 2026-11-01."* means you can safely ignore this change until the deadline.
>
> **Answer:** True — 但需要在截止日期前排入迁移计划。"will continue to work until" 表示旧参数在 deadline 之前依然有效。

> **Q3.** Read this parameter table row and decide: would you skip or deep-read it?
> ```
> | Parameter    | Type    | Required | Default | Description                          |
> |-------------|---------|----------|---------|--------------------------------------|
> | temperature | number  | optional | 1.0     | Higher values produce more random    |
> |             |         |          |         | outputs. Range: 0.0 – 2.0.           |
> ```
> You're building a chatbot that needs deterministic, predictable responses. Your reading strategy for this row should be:
> A. Skip — it's optional with a default
> B. Skim — glance at the range
> C. Deep-read — the Description tells you how to tune for your use case
> D. Skip — temperature is a standard concept you already know
>
> **Answer:** C — 虽然参数是 optional 且有默认值，但 Description 中包含对你场景关键的信息（"deterministic" 对应低 temperature）。当 default 值不匹配你的需求时，不能按 optional 规则跳读。

**Answer Key 要求**：每题附中文解释，说明为什么正确/错误，并指出判断依据（页面首段信号词、sidebar 标签、changelog 严重度标记、参数表 required 列）。

---

## 6. 学习记录

场景专属字段（在通用 Learning Record 基础上追加）：

| 字段 | 说明 |
|------|------|
| `scenario` | `"documentation-navigation"` |
| `page_types_mastered` | 学生能准确识别的页面类型列表（Quickstart / API Reference / Tutorial / Concepts / Changelog / FAQ） |
| `navigation_speed_30s` | 30 秒内成功定位目标页面的正确率（来自限时练习） |
| `reading_strategy_accuracy` | 精读/跳读决策正确率（来自 Quiz） |
| `change_severity_recognition` | 版本变更严重度分级正确率（致命/高危/中危/信息） |
| `param_table_scan_speed` | 参数表必填项识别计时（秒，目标 < 15s / 6 行） |
| `practical_tasks_completed` | 完成的 Practice 任务数（共 8 题，两课各 4 题） |
| `cheat_sheet_used` | 学生是否在测验中参考了 Cheat Sheet（boolean） |
| `common_errors` | 高频错误类型记录（如 "常把 API Reference 当 Tutorial 线性阅读" / "把 Deprecated 当 Breaking 处理"） |
| `recommended_review` | 是否建议重练某课（基于 Quiz 正确率阈值 < 70%） |

---

## 附录：给 Teach Skill 的生成指令摘要

当 Teach skill 被调用时，按以下顺序生成产出物：

1. 读取本 skill pack 文档，解析各产出物模板
2. 生成 `lesson_1_page_type_recognition.html` — 填充 Lesson 1 模板，使用场景素材（sidebar 结构、页面首段示例必须来自 `00_scope.md` 或 `07_source_examples.md` 中定义的文档文本类型）
3. 生成 `lesson_2_changelog_reading.html` — 填充 Lesson 2 模板，changelog 示例必须包含 BREAKING / Deprecated / Added 三类条目
4. 生成 `reference_navigation_cheat_sheet.html` — 独立可打印速查表，四类表格完整呈现
5. 生成 `quiz.html` + `quiz_answer_key.html` — 12-15 题，含中文解释
6. 生成 `learning_record.json` — 预填场景字段，留空学生表现字段

**素材使用规则**：
- Lesson 1 的 sidebar 结构和页面首段必须来源于 `00_scope.md` 中 "Key Text Types Covered" 表的示例片段，或从 `07_source_examples.md` 提取
- Lesson 2 的 changelog 示例必须模拟真实 changelog 格式：版本号 + 日期 + 分类标题（Breaking / Deprecated / Added / Fixed）
- Cheat Sheet 中的 Parameter Table Reading 规则来源于 `00_scope.md` 中 API reference 的格式描述
- 所有练习中的素材文本必须是本场景特有的文档站文本——不复用场景 02（AI 工具描述）或场景 01（GitHub README）的素材

**HTML 技术要求**：
- 所有 HTML 产出物包含内联样式，确保浏览器直接打开时排版正常
- Practice 任务使用交互式元素（点击高亮、拖拽匹配），但必须提供纯静态回退方案（如可打印的填空版本）
- Cheat Sheet 设计为打印友好（A4 纵向，单页或双页，表格不跨页断裂）
- Lesson 页面包含 "Open in Browser" 按钮提示
