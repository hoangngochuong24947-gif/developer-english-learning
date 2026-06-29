# Teach Skill Pack：AI 工具/插件/技能场景

## 场景说明

本场景训练学员快速阅读 AI 工具的功能描述、约束说明与依赖声明，识别其中的关键信息块（chunk），从而在选型、配置与排错时做出准确判断。教学核心不是背单词，而是**建立 chunk 识别意识**——看到一段描述能立刻定位“这句话在说什么类型的信息”。

---

## 1. 产出物清单

本 skill pack 包含以下教学产出物：

| 序号 | 产出物 | 类型 | 说明 |
|------|--------|------|------|
| 1 | Lesson 1：Reading AI Tool Capability Descriptions | HTML 课件 | 教学生识别工具描述中的功能声明块 |
| 2 | Lesson 2：Understanding Constraints, Warnings, and Requirements | HTML 课件 | 教学生识别约束、警告与需求声明块 |
| 3 | AI Tool Description Pattern Cheat Sheet | 参考文档 | 1-2 页速查表，覆盖四大类别 |
| 4 | Quiz + Answer Key | 测验 | 12-15 题，聚焦 chunk 识别 |
| 5 | Learning Record | 学习记录模板 | 场景专属字段 |

---

## 2. HTML Lesson 1 模板

**课题**：Reading AI Tool Capability Descriptions

### 2.1 Hook（引子）

> 展示一段真实工具描述，让学生圈出“这个工具到底能做什么”。

示例素材：
```
Claude Code is an agentic coding tool that lives in your terminal.
It understands your codebase, can edit files, run commands,
and coordinate across multiple agents to complete complex tasks.
```

问题：Which sentences tell you what the tool **does** (capability), and which tell you **how** it is deployed (environment)?

### 2.2 Understand（概念建立）

用 ASCII 结构图拆解一段典型工具描述：

```
┌─────────────────────────────────────────────────────┐
│  TOOL DESCRIPTION STRUCTURE                         │
│                                                     │
│  [Deployment Context]  ← 在哪运行、怎么接入           │
│       │                                              │
│       ▼                                              │
│  [Core Capability]     ← 核心能力（一句话概括）        │
│       │                                              │
│       ▼                                              │
│  [Capability Details]  ← 具体功能点（可并列多项）      │
│       │                                              │
│       ▼                                              │
│  [Constraints / Notes] ← 限制条件与注意事项            │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 2.3 Memorize（记忆锚点）

能力声明常见 chunk 类型速记表：

| Chunk 类型 | 信号词/句式 | 示例 |
|------------|-------------|------|
| 直接功能声明 | `can + V`, `supports + N`, `allows you to + V` | *It can edit files and run commands.* |
| 能力范围限定 | `from … to …`, `including …`, `such as …` | *…from simple scripts to full applications.* |
| 自动化声明 | `automatically + V`, `auto- + N` | *automatically detects the language* |
| 集成声明 | `integrates with`, `works with`, `built on` | *integrates with GitHub Copilot* |
| 输出声明 | `generates`, `produces`, `outputs` | *generates a summary report* |

### 2.4 Practice（练习任务，共 4 题）

**Task 1** — 圈出能力块
> 给一段混合描述，让学生用不同颜色标注：绿色=能力声明，蓝色=环境/部署信息。

**Task 2** — 匹配信号词
> 左侧列出 5 个句子片段，右侧列出 chunk 类型名称，连线匹配。

**Task 3** — 补全句式
> 给出信号词前半部分（如 `It can _____`），让学生从工具描述原文中提取功能补全。

**Task 4** — 对比判断
> 给出两个工具的简短描述，让学生快速判断：哪个工具支持批量处理？哪个需要手动配置？

---

## 3. HTML Lesson 2 模板

**课题**：Understanding Constraints, Warnings, and Requirements

### 3.1 Hook（引子）

> 展示一段包含约束信息的描述，问学生：安装这个工具之前，你必须确认哪三件事？

示例素材：
```
Requires Python 3.10+. Does NOT support Windows.
Free tier is limited to 100 requests/day.
```

### 3.2 Understand（约束语言家族）

约束/警告类语言有固定的句式家族，识别这些句式即可快速定位风险点：

```
CONSTRAINT LANGUAGE FAMILY
│
├── [Hard Requirement]     ← 不满足则不可用
│     requires …, must have …, only works with …
│
├── [Soft Requirement]     ← 建议满足，否则体验下降
│     recommended …, for best results …, ideally …
│
├── [Exclusion / Limitation] ← 明确不支持
│     does NOT support …, cannot …, unavailable …
│
├── [Rate / Quota Limit]   ← 用量上限
│     limited to …, up to …, capped at …
│
└── [Stability Label]      ← 成熟度标记
│     experimental, beta, preview, deprecated
```

### 3.3 Memorize（按约束类型分类记忆）

| 约束类型 | 典型信号词 | 真实示例 |
|----------|-----------|---------|
| 硬性依赖 | `requires`, `must have`, `prerequisite` | *Requires Node.js 18+* |
| 平台限制 | `only on`, `not available on`, `supports … only` | *only on macOS and Linux* |
| 用量配额 | `limited to`, `up to N … per …`, `capped at` | *limited to 50 requests per minute* |
| 功能排除 | `does NOT`, `cannot`, `unavailable` | *Does NOT support streaming mode* |
| 稳定度标签 | `experimental`, `beta`, `preview`, `deprecated`, `stable` | *This feature is in beta.* |
| 安全警告 | `caution`, `warning`, `note that` | *Note that API keys are stored in plaintext.* |

### 3.4 Practice（练习任务，共 4 题）

**Task 1** — 约束分类
> 给出 6 条摘录的约束语句，让学生拖入对应的约束类型栏（硬性依赖 / 用量配额 / 功能排除 / 稳定度标签）。

**Task 2** — 风险排序
> 给出一个工具的全部约束列表，让学生按“不处理会导致什么后果”从严重到轻微排序。

**Task 3** — 改写练习
> 给出一条用中性语言写的限制（如 *Works best with Chrome*），让学生改写为明确的警告句式（*Recommended: Chrome. May have layout issues on other browsers.*）。

**Task 4** — 场景决策
> 描述一个使用场景（如“学生在 Windows 笔记本上做课后练习”），给出三个工具的约束描述，让学生判断哪个工具最适合该场景，并说明理由。

---

## 4. 参考文档：AI Tool Description Pattern Cheat Sheet

**定位**：紧凑 1-2 页速查表，学员可在阅读任何 AI 工具文档时对照使用。

### 四大类别

#### 4.1 Capability Language（能力语言）

| Pattern | Signal Words | What It Tells You |
|---------|-------------|-------------------|
| Direct Claim | `can`, `supports`, `allows … to` | 工具能做什么 |
| Scope | `from … to`, `including`, `such as` | 能力覆盖范围 |
| Automation | `automatically`, `auto-` | 无需手动干预 |
| Integration | `integrates with`, `works with`, `built on` | 与什么系统协作 |
| Output | `generates`, `produces`, `outputs`, `returns` | 产出什么 |

#### 4.2 Constraint Language（约束语言）

| Pattern | Signal Words | What It Tells You |
|---------|-------------|-------------------|
| Hard Requirement | `requires`, `must have`, `prerequisite` | 缺了就不能用 |
| Platform Lock | `only on`, `not available on` | 操作系统/环境限制 |
| Quota | `limited to N`, `up to N per …` | 免费/付费额度 |
| Exclusion | `does NOT support`, `cannot` | 明确不支持的功能 |
| Stability | `experimental`, `beta`, `deprecated` | 能不能用于生产 |

#### 4.3 Stability Labels（稳定度标签）

| Label | Meaning | Production-Ready? |
|-------|---------|-------------------|
| `experimental` / `alpha` | 早期测试，API 可能大变 | No |
| `beta` / `preview` | 功能较完整，仍可能有 bug | With caution |
| `stable` / `GA` (General Availability) | 正式发布 | Yes |
| `deprecated` | 即将移除，尽快迁移 | No — migrate away |
| `legacy` | 仍可用但不推荐新项目使用 | Avoid for new work |

#### 4.4 Dependency Language（依赖语言）

| Pattern | Signal Words | What It Tells You |
|---------|-------------|-------------------|
| Runtime Dep | `requires … installed`, `depends on` | 需要预装什么 |
| Version Pin | `version X.Y+`, `>=`, `between … and …` | 版本要求 |
| Config Prereq | `must be configured`, `set up … before` | 需要前置配置 |
| Account/Key | `requires an API key`, `sign up for` | 是否需要注册/付费 |

---

## 5. 测验生成

**范围**：覆盖能力声明识别、约束分类、稳定度标签判断、依赖识别四大块。

**题型分布**：
- 选择题（单选）：6 题 — 给出一句工具描述，选出其 chunk 类型
- 判断题：4 题 — 给出一句描述，判断正误（如 "*Requires Python 3* 这句话在告诉你这个工具能做什么 → 对/错"）
- 匹配题：3-5 题 — 将信号词与 chunk 类型配对

**样例题目**：

> **Q1.** Read this sentence: *"The plugin automatically generates a dependency graph and outputs it as a JSON file."* Which TWO chunk types appear in this sentence?
> A. Automation + Output
> B. Integration + Constraint
> C. Scope + Platform Lock
> D. Hard Requirement + Quota
>
> **Answer:** A — *automatically generates* = Automation，*outputs it as* = Output。

> **Q2.** True or False: The phrase *"limited to 100 requests per day"* is a capability claim.
>
> **Answer:** False — 这是用量配额约束（Quota constraint），不是能力声明。

> **Q3.** Match the signal word to its chunk type:
> | Signal | Chunk Type |
> |--------|-----------|
> | `requires` | Hard Requirement |
> | `beta` | Stability Label |
> | `integrates with` | Integration |
> | `does NOT support` | Exclusion |
> | `up to 1,000 … per hour` | Quota |

**Answer Key 要求**：每题附中文解释，说明为什么正确/错误，并指出信号词。

---

## 6. 学习记录

场景专属字段（在通用 Learning Record 基础上追加）：

| 字段 | 说明 |
|------|------|
| `scenario` | `"ai-tools-plugins-skills"` |
| `chunk_types_mastered` | 学生已掌握的 chunk 类型列表（Capability / Constraint / Stability / Dependency） |
| `signal_word_recognition_rate` | 信号词识别正确率（来自 Quiz） |
| `practical_tasks_completed` | 完成的 Practice 任务数（共 8 题，两课各 4 题） |
| `cheat_sheet_used` | 学生是否在测验中参考了 Cheat Sheet（boolean） |
| `common_errors` | 高频错误类型记录（如“常把 Quota 当成 Capability”） |
| `recommended_review` | 是否建议重练某课（基于 Quiz 正确率阈值 < 70%） |

---

## 附录：给 Teach Skill 的生成指令摘要

当 Teach skill 被调用时，按以下顺序生成产出物：

1. 读取本 skill pack 文档，解析各产出物模板
2. 生成 `lesson_1_reading_capabilities.html` — 填充 Lesson 1 模板
3. 生成 `lesson_2_understanding_constraints.html` — 填充 Lesson 2 模板
4. 生成 `reference_cheat_sheet.html` — 独立可打印的速查表
5. 生成 `quiz.html` + `quiz_answer_key.html` — 12-15 题，含中文解释
6. 生成 `learning_record.json` — 预填场景字段，留空学生表现字段

**注意**：所有 HTML 产出物应包含内联样式，确保在浏览器中直接打开时排版正常。Practice 任务使用交互式元素（点击高亮、拖拽匹配等），但应提供纯静态回退方案（如打印填空版）。
