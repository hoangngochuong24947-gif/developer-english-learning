# Teach Skill Pack：轻听力 — 开发者 AI 内容场景

## 场景说明

本场景是一个**轻量辅助轨道**：学习者听开发者 AI 相关内容（产品 demo、walkthrough 视频、会议演讲、工具教程、AI 工具解说），目标是**识别高频口语信号短语和工具/功能名称**，而非逐字听懂或口语表达。教学核心不是听力理解训练，而是建立**听觉 chunk 识别意识**——听到一句口语化表述能立刻判断"说话者在做什么类型的叙述"。

---

## 1. 产出物清单

本 skill pack 包含以下教学产出物：

| 序号 | 产出物 | 类型 | 说明 |
|------|--------|------|------|
| 1 | Lesson 1：Recognizing Content Type from Spoken Signal Phrases | HTML 课件 | 教学生通过听到的开场/过渡/收尾短语判断内容类型 |
| 2 | Lesson 2：Catching Tool Names and Feature Terms in Spoken Demos | HTML 课件 | 教学生在快速语流中识别工具名和关键功能词 |
| 3 | Light Listening Pattern Cheat Sheet | 参考文档 | 1-2 页速查表，按内容类型和叙述功能分类 |
| 4 | Quiz + Answer Key | 测验 | 10-12 题，聚焦听觉信号识别（含音频脚本片段） |
| 5 | Learning Record | 学习记录模板 | 场景专属字段 |

---

## 2. HTML Lesson 1 模板

**课题**：Recognizing Content Type from Spoken Signal Phrases

### 2.1 Hook（引子）

> 展示三段开场白文字脚本（模拟听到的内容），让学生判断各自的内容类型。

示例素材：

```
A: "Let me walk you through the new agent loop.
   So you type your prompt here, hit enter, and watch what happens."

B: "We're excited to ship model-agnostic routing today.
   Starting now, all Pro users get access."

C: "First, you'll need to set up your API key.
   Then run npm install and we'll go from there."
```

问题：Which one is an announcement? Which one is a walkthrough? Which one is a tutorial? Circle the words that gave it away.

### 2.2 Understand（概念建立）

用 ASCII 结构图拆解一段典型口语内容中的叙述层：

```
┌─────────────────────────────────────────────────────┐
│  SPOKEN DEV AI CONTENT — NARRATION LAYERS           │
│                                                     │
│  [Content-Type Signal]  ← 开场白暴露内容类型         │
│       │   "Let me walk you through …"               │
│       │   "We're excited to announce …"             │
│       │   "Today I want to show you …"              │
│       ▼                                              │
│  [Action Narration]     ← 说话者在操作/演示什么       │
│       │   "So I'm just gonna click here …"          │
│       │   "Watch what happens when I hit run …"     │
│       ▼                                              │
│  [Explanation / Aside]  ← 插入解释或补充说明          │
│       │   "Under the hood, this is using …"         │
│       │   "Quick note — this only works if …"       │
│       ▼                                              │
│  [Transition / Wrap-up] ← 过渡到下一步或收尾          │
│       │   "Alright, so that's the basics. Next up …"│
│       │   "And that's pretty much it for today."    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

关键认知：**不需要听懂每个词**。听到 `"Let me walk you through"` → walkthrough；听到 `"We're excited to announce"` → announcement；听到 `"First, you'll need to"` → tutorial。三种内容类型对应三种信息密度预期——walkthrough 重动作描写、announcement 重功能名词、tutorial 重顺序指令。

### 2.3 Memorize（记忆锚点）

内容类型信号短语速记表：

| 内容类型 | 典型开场信号短语 | 听到后预期接下来出现… |
|----------|-----------------|---------------------|
| Walkthrough / Demo | `Let me walk you through …`, `Here's how it works …`, `So check this out …` | 操作步骤、屏幕切换、结果展示 |
| Product Announcement | `We're excited to ship …`, `Starting today …`, `We just rolled out …` | 新功能名、版本号、适用范围 |
| Tutorial / How-to | `First, you'll need to …`, `Step one is …`, `Before we start, make sure you …` | 前置条件、顺序指令、代码片段 |
| Deep-dive / Technical Talk | `Under the hood …`, `The way this works is …`, `Let me break down the architecture …` | 技术名词密集、因果解释 |
| Live Coding | `So I'm just gonna … real quick`, `Alright let me fire up …`, `Oops, that's a …` | 终端命令密集、即兴旁白 |

### 2.4 Practice（练习任务，共 4 题）

**Task 1** — 类型判定
> 给出 5 句开场白文字脚本，让学生将每句拖入对应的内容类型栏（walkthrough / announcement / tutorial / deep-dive / live coding）。

**Task 2** — 混合叙述拆解
> 给出一段 60 秒 walkthrough 文字脚本（含开场 + 操作 + 插入解释 + 收尾），让学生用不同颜色标注四层叙述：content-type signal / action narration / explanation aside / wrap-up。

**Task 3** — 信息预期匹配
> 左侧列出 4 个内容类型，右侧列出 4 个信息片段（如 "requirements and prerequisites"、"feature name and launch date"、"click-by-click screen actions"、"architectural diagram description"），让学生连线匹配：听这种内容类型时，预期抓到什么类型的信息。

**Task 4** — 快速判断（timed）
> 展示 3 段开场白脚本（每段 15-20 词），学生在 5 秒内选择内容类型。只靠开场短语判断，不依赖后续内容。

---

## 3. HTML Lesson 2 模板

**课题**：Catching Tool Names and Feature Terms in Spoken Demos

### 3.1 Hook（引子）

> 展示一段 45 秒产品 walkthrough 的文字脚本，问学生：说话者提到了几个工具名？几个功能特性词？

示例素材：

```
"So I've got Claude Code running in my terminal here,
and I'm using the new Gemini CLI as a fallback model.
The agent loop kicks in — it reads the codebase, figures out
what files to touch, and makes edits. Under the hood it's
hitting the Anthropic API with tool-use streaming enabled.
Oh and if you're on the Pro plan you also get MCP server
support — you can hook up your own tools."
```

问题：Circle all tool/product names. Underline all feature/function terms. How many did you catch on first listen vs. second read?

### 3.2 Understand（口语化工具引用的模式）

工具名在口语中有固定的引出模式。识别这些模式，即使工具名本身陌生，也能锁住关键名词：

```
HOW SPEAKERS INTRODUCE TOOL/FEATURE NAMES
│
├── [Direct Name Drop]    ← 直接说出工具名，常伴随操作
│     "So I've got [TOOL] running here …"
│     "We're using [TOOL] for this step."
│
├── [Feature-in-Action]   ← 先描述动作，再接功能名
│     "Watch — it's gonna think, call a tool, then respond.
│      That whole loop? We call that the agent loop."
│
├── [Comparison Anchor]   ← 用一个已知工具引出新工具
│     "It's basically [KNOWN_TOOL] but for [DOMAIN]."
│     "Think of it as a copilot for your database."
│
├── [Plan/Tier Context]   ← 套餐/版本锚定
│     "If you're on the Pro plan, you also get [FEATURE]."
│     "This is [FEATURE] — free tier gets 50 calls a day."
│
└── [Acronym Expansion]   ← 先缩写后全称，或反之
│     "It uses a RAG pipeline — retrieval-augmented generation."
│     "MCP — Model Context Protocol — lets you plug in tools."
```

### 3.3 Memorize（按引出模式分类记忆）

| 引出模式 | 口语信号句式 | 听到后的抓取策略 |
|----------|-------------|----------------|
| Direct Name Drop | `So I've got [X] running …`, `We're using [X] for …` | 锁住 `[X]` 这个名词——大概率是工具名 |
| Feature-in-Action | `That whole thing? We call it [X].`, `This is what we call [X].` | 等 `we call it` 后面的名词——功能定义 |
| Comparison Anchor | `It's basically [X] but for …`, `Think of it as [X] for …` | 听到 `basically X but` → X 是你可能已知道的工具 |
| Plan Gating | `If you're on [X] plan …`, `[X] tier gets …` | 听到 plan/tier 信号 → 后面是功能差异，非核心 |
| Acronym Expansion | `[ABBR] — that's [FULL_NAME] …`, `… which stands for [FULL_NAME]` | 听到缩写 + pause + 全称 → 记缩写即可 |

### 3.4 Practice（练习任务，共 4 题）

**Task 1** — 工具名/功能词区分
> 给出一段文字脚本，让学生用绿色标注工具名（Claude Code, Gemini CLI, MCP server），用黄色标注功能术语（agent loop, tool-use streaming, fallback model）。

**Task 2** — 引出模式识别
> 给出 5 句话（如 *"It's basically Copilot but runs in your terminal"*, *"If you're on the Enterprise tier you also get audit logging"*），让学生选择每句的引出模式：Direct Name Drop / Comparison Anchor / Plan Gating / Feature-in-Action / Acronym Expansion。

**Task 3** — 抓取填空
> 展示一段 30 秒的 walkthrough 脚本，留出工具名和功能词的空白位置，让学生从听到的内容中填入。示例：*"So I've got ______ running here, and it's using ______ to handle the context."*

**Task 4** — 噪音过滤
> 给出一段包含大量口语 filler（*um*, *you know*, *like*, *basically*, *pretty much*）的文字脚本，让学生划掉 filler，只保留功能性词和工具名。训练目标：耳朵自动过滤口语噪音。

---

## 4. 参考文档：Light Listening Pattern Cheat Sheet

**定位**：紧凑 1-2 页速查表，学员听任何开发者 AI 内容时对照使用。分三大板块。

### 4.1 Content Type Recognition（内容类型识别）

| 你听到的开场信号 | 内容类型 | 预期接下来的内容密度 |
|-----------------|---------|-------------------|
| `Let me walk you through …` | Walkthrough / Demo | 屏幕操作密集，动作动词多 |
| `We're excited to announce …` / `Starting today …` | Product Announcement | 功能名词密集，版本号/套餐名多 |
| `First, you'll need to …` / `Step one …` | Tutorial / How-to | 条件句密集，命令式动词多 |
| `Under the hood …` / `Architecturally …` | Technical Deep-dive | 技术名词密集，因果解释多 |
| `So I'm just gonna … real quick` / `Alright let me fire up …` | Live Coding | 终端命令密集，即兴旁白多 |

### 4.2 Narration Function Phrases（叙述功能短语）

| 叙述功能 | 典型口语信号短语 | 听到后你该做什么 |
|---------|----------------|---------------|
| Starting a section | `Alright, so …`, `Okay, next up …`, `Moving on to …` | 重置注意力——新话题开始 |
| Showing a result | `See how it …`, `Watch what happens when I …`, `Check this out …` | 眼睛（或注意力）跟上屏幕 |
| Adding a caveat | `Quick note — …`, `One thing to keep in mind …`, `Just a heads-up …` | 重要补充信息，别错过 |
| Explaining why | `The reason this works is …`, `So basically what's happening is …` | 接下来是核心解释 |
| Wrapping up | `And that's pretty much it.`, `So yeah, that covers …`, `To wrap up …` | 新信息结束，可做总结笔记 |
| Admitting a mistake | `Oops, that's a …`, `Hang on, let me fix …`, `That's not quite right — ` | 不影响理解——说话者在纠错 |

### 4.3 Tool/Feature Name Catch Patterns（工具/功能名抓取模式）

| 引出模式 | 信号句式 | 抓取优先级 |
|---------|---------|-----------|
| Direct Name Drop | `I've got [X] running …`, `Using [X] here …` | HIGH — 必须抓到 |
| Comparison Anchor | `Basically [X] but …`, `Think of it as [X]` | HIGH — [X] 是已知参照物 |
| Feature Definition | `We call that [X].`, `That's the [X].` | MEDIUM — 术语定义 |
| Acronym Intro | `[AB] — that stands for …` | MEDIUM — 记缩写即可 |
| Plan Gating | `On the [X] plan you get …` | LOW — 套餐区分，非核心 |

---

## 5. 测验生成

**范围**：覆盖内容类型判定、叙述功能短语识别、工具/功能名抓取三大块。所有题目基于文字脚本片段（模拟"听到的内容"），无需真实音频文件。

**题型分布**：
- 选择题（单选）：5 题 — 给出 1-3 句口语脚本，选出内容类型或叙述功能
- 判断题：3 题 — 给出脚本片段 + 判断陈述（如 *"听到 'We're excited to ship ...' 说明这是一个 tutorial → 对/错"*）
- 匹配题：2-4 题 — 将信号短语与内容类型或叙述功能配对

**样例题目**：

> **Q1.** 你听到这段开场白：*"Alright, so I've got the new model switcher set up. Let me walk you through what happens when you flip between providers."* 这段内容最有可能是：
> A. Product Announcement
> B. Walkthrough / Demo
> C. Tutorial
> D. Live Coding
>
> **Answer:** B — `Let me walk you through` 是 walkthrough 的经典开场信号。

> **Q2.** True or False：听到 *"Quick note — this only works if you have the API key set up"* 时，说话者在做产品 Announcement。
>
> **Answer:** False — `Quick note` 是 caveat/aside 信号，说话者在插入补充说明，不是 announcement。

> **Q3.** 将信号短语与其叙述功能配对：
> | 信号短语 | 叙述功能 |
> |---------|---------|
> | `And that's pretty much it.` | Wrapping up |
> | `Watch what happens when I hit run.` | Showing a result |
> | `Quick note — ` | Adding a caveat |
> | `Alright, moving on to …` | Starting a new section |

**Answer Key 要求**：每题附中文解释，说明信号词/短语如何暴露内容类型或叙述功能，而非解释单词意思。

---

## 6. 学习记录

场景专属字段（在通用 Learning Record 基础上追加）：

| 字段 | 说明 |
|------|------|
| `scenario` | `"light-listening-dev-ai"` |
| `content_types_recognized` | 学生能稳定识别的内容类型列表（walkthrough / announcement / tutorial / deep-dive / live coding） |
| `signal_phrase_recognition_rate` | 信号短语识别正确率（来自 Quiz） |
| `tool_name_catch_rate` | 工具名/功能词抓取正确率（来自 Lesson 2 练习） |
| `listening_sessions_completed` | 完成的听力练习次数（含课后自主听的次数） |
| `cheat_sheet_used` | 学生在测验中是否参考了 Cheat Sheet（boolean） |
| `common_errors` | 高频错误类型记录（如"常把 tutorial 开头当成 walkthrough"、"常把 plan gating 信号当成核心功能词"） |
| `recommended_review` | 是否建议重练某课（基于 Quiz 正确率阈值 < 70%） |

---

## 附录：给 Teach Skill 的生成指令摘要

当 Teach skill 被调用时，按以下顺序生成产出物：

1. 读取本 skill pack 文档，解析各产出物模板
2. 生成 `lesson_1_content_type_signals.html` — 填充 Lesson 1 模板（内容类型识别）
3. 生成 `lesson_2_tool_feature_names.html` — 填充 Lesson 2 模板（工具名/功能词抓取）
4. 生成 `reference_listening_cheat_sheet.html` — 独立可打印速查表（按内容类型 + 叙述功能 + 抓取模式三栏布局）
5. 生成 `quiz.html` + `quiz_answer_key.html` — 10-12 题，含中文解释，所有素材来自文字脚本片段（模拟听觉输入）
6. 生成 `learning_record.json` — 预填场景字段，留空学生表现字段

**素材使用规则**：
- 所有英文脚本片段优先从 `07_source_examples.md` 的本场景素材域提取
- 信号短语和 chunk 必须来自 `04_must_memorize.md` 的分类体系
- 若对应文件为空或素材不足，Teach skill 应自行生成符合本场景真实度的开发者口语脚本——要求：自然口语节奏，包含 filler（um, so, alright, basically），不写成"朗读稿"

**HTML 产出物规范**：
- 内联样式，浏览器直接打开时排版正常
- Practice 任务尽量使用交互式元素（点击听脚本播放按钮、拖拽分类、颜色标注），同时提供纯静态回退版本（打印版填空/划线）
- Lesson 页面顶部标注场景名和课程序号，底部标注参考文件来源（`04_must_memorize.md` / `07_source_examples.md`）
- 所有注释和教学指令用中文，英文内容保持原样
