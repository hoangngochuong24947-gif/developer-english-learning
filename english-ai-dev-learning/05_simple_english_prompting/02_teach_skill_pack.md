# Teach Skill Pack：Simple English Prompting 场景

## 场景说明

本场景训练学员**写出功能正确的开发者英文**——不是写作文，而是写出能让 AI 工具正确执行、让搜索返回目标结果、让协作者看懂意图的功能性英文。教学核心不是背单词，而是**建立 chunk 组装意识**——面对一个开发者产出场景（调 AI、提 Issue、写指令），能从脑内的 chunk 库里快速拼出 3-8 句可用的英文。

与 02_ai_tools_plugins_skills 的 Teach Pack 有本质差异：02 教的是**识别**（一段描述属于什么 chunk 类型），本场景教的是**组装产出**（给你一个意图，你用什么 chunk 表达）。Tutor pack 重对话引导，本 pack 重课件结构和持久化产出。

---

## 1. 产出物清单

本 skill pack 包含以下教学产出物：

| 序号 | 产出物 | 类型 | 说明 |
|------|--------|------|------|
| 1 | Lesson 1：Writing Effective AI Prompts and Search Queries | HTML 课件 | 教学员用 chunk 组装 prompt 和 search query |
| 2 | Lesson 2：Writing GitHub Issue Comments and CLI Instructions | HTML 课件 | 教学员用句型模板写出可操作的 Issue 评论和复现指令 |
| 3 | Functional English Output Cheat Sheet | 参考文档 | 1-2 页速查表，按产出场景分类的 chunk/句型速查 |
| 4 | Quiz + Answer Key | 测验 | 12-15 题，聚焦 intent→chunk 匹配和句式选择 |
| 5 | Learning Record | 学习记录模板 | 场景专属字段 |

---

## 2. HTML Lesson 1 模板

**课题**：Writing Effective AI Prompts and Search Queries

### 2.1 Hook（引子）

> 展示一个**写失败的 prompt**，让学生圈出问题所在。

示例素材（故意写坏的 prompt）：

```
help me fix the bug in my code
it doesn't work when i click the button
please tell me what to do thanks
```

对比一个**能用的 prompt**：

```
You are a senior React developer debugging a click handler.
The button's onClick fires, but the state update doesn't trigger
a re-render. Here's the component:

[code block]

Identify the most likely cause. If it could be a stale closure,
explain why and show the fix.
```

问题：两个 prompt 都要求"帮我修 bug"。第二个 prompt 多了哪些信息类别？把每个信息类别圈出来并标注（角色 / 上下文 / 具体行为 / 期望输出）。

### 2.2 Understand（概念建立）

用 ASCII 结构图拆解一个有效 prompt 的信息层次：

```
┌──────────────────────────────────────────────────────────────┐
│  PROMPT ANATOMY                                               │
│                                                               │
│  [Role/Perspective]    ← 你让 AI 以什么身份思考                 │
│       │                                                       │
│       ▼                                                       │
│  [Context/Constraints] ← 当前状态、已知限制、环境信息             │
│       │                                                       │
│       ▼                                                       │
│  [Specific Task]       ← 要做什么，越具体越好                    │
│       │                                                       │
│       ▼                                                       │
│  [Input Data]          ← 代码、日志、错误信息（如有）             │
│       │                                                       │
│       ▼                                                       │
│  [Expected Output]     ← 你期望什么格式、什么粒度的结果           │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

同样拆解一个 search query 的结构：

```
┌──────────────────────────────────────────────────────────────┐
│  SEARCH QUERY ANATOMY                                         │
│                                                               │
│  [Filter Prefixes]  ← is:issue / org: / label: / language:    │
│       +                                                       │
│  [Keywords]         ← 技术术语、错误信息片段、函数名              │
│       +                                                       │
│  [Exclusions]       ← NOT / -keyword 排除噪音                  │
│                                                               │
│  示例: is:issue label:bug "race condition" useEffect cleanup  │
└──────────────────────────────────────────────────────────────┘
```

### 2.3 Memorize（记忆锚点）

Prompt 产出的常见 chunk 类型速记表：

| Chunk 类型 | 典型句式 | 使用场景 | 示例 |
|------------|---------|---------|------|
| 角色设定 | `You are a [role].` / `Act as a [role] who …` | system prompt 开头 | *You are a senior backend engineer reviewing a PR.* |
| 任务指令 | `[Verb] + [object] + [constraint]` | user message 主体 | *List every endpoint that accepts user input. Output as a table.* |
| 约束追加 | `Focus on … not …` / `Ignore …` / `Only flag …` | 限定 AI 输出范围 | *Focus on correctness bugs, not style.* |
| 输出格式 | `Output as …` / `Return … in … format` / `Use … columns:` | 指定产出形式 | *Output as a table with columns: route, method, input fields.* |
| 上下文注入 | `Here's the …` / `Given the following …` / `Context:` | 提供代码或日志 | *Here's the stack trace from production:* |
| 搜索过滤 | `is:issue` / `org:` / `label:` / `language:` | GitHub/代码搜索 | *is:issue label:bug "race condition"* |
| 搜索关键词 | 技术名词 + 错误片段 + 函数名 | 精准匹配 | *"Cannot read properties of null" useEffect cleanup* |

### 2.4 Practice（练习任务，共 4 题）

**Task 1** — 信息层次补全
> 给出一个只有 [Specific Task] 的 prompt（如 *"fix my useEffect"*），要求学员补充 [Role]、[Context]、[Expected Output] 三个层次，使 prompt 可执行。

**Task 2** — 句式匹配
> 左侧列出 5 个产出意图（如"限定 AI 只检查安全问题"、"要求表格输出"），右侧列出 chunk 句式，连线匹配。

**Task 3** — 坏 prompt 诊断
> 给出 3 个真实风格的坏 prompt，让学员标注每个缺少哪种信息类别，并用一句中文说明"加了什么就能用"。

**Task 4** — search query 重构
> 给出一段自然语言描述（如"我想找 React 仓库里跟 useEffect 无限循环相关的已关闭 bug issue"），让学员写出对应的 GitHub search query。

---

## 3. HTML Lesson 2 模板

**课题**：Writing GitHub Issue Comments and CLI Instructions

### 3.1 Hook（引子）

> 展示一个 Issue 评论，只有一句话："Same here, please fix this." 问学生：如果你是 maintainer，你接下来会做什么？你需要追问哪些信息？

对比一个**完整的 Issue 评论**：

```
I'm seeing the same error on v2.4.1 (Node 20.11, macOS 15).

Steps to reproduce:
1. Clone the repo and run `pnpm install`
2. Set `DEBUG=1` in `.env`
3. Run `pnpm dev -- --port 3001`
4. Navigate to /api/users?role=admin

Expected: returns filtered user list
Actual: 500 Internal Server Error

Stack trace:
[error block]

The issue goes away if I remove the `role` query param.
```

问题：这个评论包含了哪几类信息？如果缺少其中一类，会发生什么？

### 3.2 Understand（回复意图结构图）

Issue 评论和 CLI 指令的意图层次：

```
ISSUE COMMENT ANATOMY
│
├── [Context]        ← 版本、环境、触发条件
│     I'm on … / Running … / After upgrading to …
│
├── [Reproduction]   ← 最小复现步骤（numbered steps + commands）
│     1. …  2. …  3. …
│
├── [Expected vs Actual] ← 期望行为 vs 实际行为
│     Expected: … / Actual: … / Instead, I get …
│
└── [Additional Clues]   ← 已尝试的方案、workaround、相关 issue 链接
      I tried … / The issue goes away if … / Related: #1234

CLI INSTRUCTION BLOCK ANATOMY
│
├── [Prerequisites]  ← 目录、环境变量、前置安装
│     From the repo root, … / Make sure … is installed.
│
├── [Command]        ← 完整可复制粘贴的命令
│     `DEBUG=1 node index.js --config ./test/fixtures.json`
│
└── [Expected Result] ← 正常执行后应该看到什么（可选）
      You should see … / If successful, …
```

### 3.3 Memorize（按产出类型分类记忆）

**Issue 评论高频句型**：

| 意图 | 句型模板 | 示例 |
|------|---------|------|
| 声明版本 | `I'm on [version] ([platform/arch])` | *I'm on v2.4.1 (Node 20, macOS 15)* |
| 描述复现 | `Steps to reproduce:` + numbered list | *1. Clone the repo … 2. Run …* |
| 期望 vs 实际 | `Expected:` / `Actual:` / `Instead, I get …` | *Expected: 200 OK. Actual: 500 Internal Server Error.* |
| 附加上下文 | `The issue goes away if …` / `I tried … but …` | *The issue goes away if I remove the query param.* |
| 功能请求 | `Would it be possible to …? Use case: …` | *Would it be possible to support custom headers? Use case: passing auth tokens from a proxy.* |

**CLI 指令高频句型**：

| 意图 | 句型模板 | 示例 |
|------|---------|------|
| 定位目录 | `From the [directory], run:` | *From the repo root, run:* |
| 设置环境变量 | `Set [VAR]=[value] to …` | *Set DEBUG=1 to see verbose output.* |
| 完整命令 | `` `[cmd]` `` (inline code block) | `` `pnpm install && pnpm test -- --grep 'auth'` `` |
| 预期结果 | `You should see …` / `This will …` | *You should see "Listening on port 3000".* |

### 3.4 Practice（练习任务，共 4 题）

**Task 1** — 信息块排序
> 给出一个打乱顺序的 Issue 评论的信息块（版本信息、复现步骤、期望/实际、日志），让学员拖拽排列成标准顺序，并说明每个块放这个位置的理由。

**Task 2** — 差评论改写
> 给出 3 条真实风格的"差评论"（如 "it broke after update"），让学员改写为包含 Context + Reproduction + Expected/Actual 的完整评论。

**Task 3** — CLI 指令组装
> 给出散落的信息（目录：`/app`，环境变量：`NODE_ENV=test`，命令：`jest --coverage`），让学员组装成一条完整的 CLI instruction block。

**Task 4** — 场景选择
> 描述一个场景（如"你要在陌生仓库提 feature request，但不确定 maintainer 的偏好"），给出 3 种评论风格选项（过于简短 / 适中 / 过于冗长），让学员选择最佳版本并说明判断依据。

---

## 4. 参考文档：Functional English Output Cheat Sheet

**定位**：紧凑 1-2 页速查表，学员在写任何开发者英文产出时对照使用。

### 四大产出场景

#### 4.1 Prompt Writing（写 Prompt）

| 信息层 | 核心句式 | 何时必填 |
|--------|---------|---------|
| Role | `You are a [role].` / `Act as [role].` | 需要特定视角时（review、debug、explain） |
| Task | `[Verb] the [object] that [condition].` | 始终必填 |
| Constraint | `Focus on … not …` / `Ignore …` / `Only …` | 输出容易跑偏时 |
| Output Format | `Output as [format].` / `Return [structure].` | 需要结构化结果时 |
| Context | `Here's the [thing]:` / `Given:` | 有代码或日志需要分析时 |

#### 4.2 Issue Comment Writing（写 Issue 评论）

| 信息块 | 核心句式 | 不写会怎样 |
|--------|---------|-----------|
| Version/Env | `I'm on [ver] ([os], [runtime]).` | maintainer 无法复现 |
| Steps | `1. …` `2. …` `3. …` | 别人猜你的操作路径 |
| Expected vs Actual | `Expected: … Actual: …` | 无法判断是不是 bug |
| Clues | `I tried …` / `This started after …` | 排查方向缺失 |

#### 4.3 CLI Instruction Writing（写操作指令）

| 要素 | 核心句式 | 位置 |
|------|---------|------|
| Working directory | `From the [dir], run:` | 指令块第一行 |
| Env vars | `Set [VAR]=[value].` | 命令前单独一行 |
| Command | `` `[cmd]` `` with full flags | 代码块内 |
| Expected output | `You should see …` | 命令后可选追加 |

#### 4.4 Search Query Writing（写搜索查询）

| 语法元素 | 格式 | 示例 |
|---------|------|------|
| Issue/PR 过滤 | `is:issue` / `is:pr` / `is:open` | `is:issue is:open` |
| 标签过滤 | `label:[name]` | `label:bug label:"good first issue"` |
| 组织/仓库 | `org:[name]` / `repo:[owner/repo]` | `org:vercel` |
| 精确短语 | `"[exact phrase]"` | `"Cannot find module"` |
| 排除词 | `-[keyword]` / `NOT [keyword]` | `-deprecated` |

---

## 5. 测验生成

**范围**：覆盖 prompt 信息层识别、Issue 评论信息块排序、chunk 句式匹配、search query 语法四大块。

**题型分布**：
- 选择题（单选）：6 题 — 给出一个产出意图，选出最合适的 chunk 句式
- 判断题：4 题 — 判断一个 prompt/comment 是否"功能完备"（如 *"help me fix bug" 这个 prompt 缺少 Role 和 Context 信息层 → 对/错*）
- 匹配题：3-5 题 — 将产出意图与 chunk 句式配对

**样例题目**：

> **Q1.** You want the AI to list all API routes and ignore any CSS files. Which prompt is most likely to work?
> A. "show me the routes"
> B. "List every API route in this codebase. Ignore CSS and style files. Output as a table with columns: method, path, file."
> C. "Can you help me understand the routing structure of this project including all the different files?"
> D. "find routes pls"
>
> **Answer:** B — 包含了 Specific Task（List every API route）、Constraint（Ignore CSS）、Output Format（table with columns）。A 和 D 过于模糊，C 太开放且没有约束。

> **Q2.** True or False: *"Same here"* is a sufficient GitHub Issue comment.
>
> **Answer:** False — 缺少版本信息、复现步骤和实际行为，maintainer 无法据此排查。

> **Q3.** Match the intent to the correct chunk pattern:
> | Intent | Chunk Pattern |
> |--------|-------------|
> | 告诉 AI 只关注安全问题 | `Focus on … not …` |
> | 告诉别人怎么复现 | `Steps to reproduce: 1. …` |
> | 设置 AI 角色 | `You are a …` |
> | 要求表格输出 | `Output as … with columns: …` |
> | 排除某个关键词的搜索结果 | `-[keyword]` |

**Answer Key 要求**：每题附中文解释，说明为什么正确选项能工作、错误选项缺了什么信息层，并指出关键 chunk。

---

## 6. 学习记录

场景专属字段（在通用 Learning Record 基础上追加）：

| 字段 | 说明 |
|------|------|
| `scenario` | `"simple-english-prompting"` |
| `output_types_attempted` | 学员已尝试产出的类型列表（prompt / search_query / issue_comment / cli_instruction / config_comment / review_comment） |
| `chunk_assembly_accuracy` | chunk 组装正确率（来自 Quiz 的 intent→chunk 匹配题） |
| `practical_tasks_completed` | 完成的 Practice 任务数（共 8 题，两课各 4 题） |
| `real_prompts_tested` | 学员是否用自己写的 prompt 在真实 AI 工具上测试过（boolean） |
| `real_comments_posted` | 学员是否在真实 GitHub Issue 中发过评论（boolean） |
| `cheat_sheet_used` | 学员是否在产出中参考了 Cheat Sheet（boolean） |
| `common_gaps` | 高频缺失的信息层记录（如"常漏掉 Output Format""常漏掉 Expected vs Actual"） |
| `recommended_review` | 是否建议重练某课（基于 Quiz 正确率阈值 < 70%） |

---

## 附录：给 Teach Skill 的生成指令摘要

当 Teach skill 被调用时，按以下顺序生成产出物：

1. 读取本 skill pack 文档，解析各产出物模板
2. 读取 `04_must_memorize.md` 获取本场景的 chunk/句型/术语素材，用于填充课件示例
3. 读取 `07_source_examples.md` 获取真实风格的 prompt、comment、query 示例，用作 Practice 任务的输入素材
4. 生成 `lesson_1_writing_prompts_queries.html` — 填充 Lesson 1 模板
5. 生成 `lesson_2_writing_issues_instructions.html` — 填充 Lesson 2 模板
6. 生成 `reference_cheat_sheet.html` — 独立可打印的速查表，包含四大产出场景
7. 生成 `quiz.html` + `quiz_answer_key.html` — 12-15 题，含中文解释
8. 生成 `learning_record.json` — 预填场景字段，留空学生表现字段

**素材使用规则**：
- Lesson 的 Hook 示例优先从 `07_source_examples.md` 选取，如该文件尚无足够素材，使用本 pack 中内嵌的示例
- Memorize 表格中的 chunk 和句型必须与 `04_must_memorize.md` 保持一致（不允许 Teach skill 自行发明新 chunk）
- Practice 任务的输入素材优先从 `07_source_examples.md` 选取未经加工的原始片段

**HTML 要求**：所有 HTML 产出物应包含内联样式，确保在浏览器中直接打开时排版正常。Practice 任务使用交互式元素（拖拽排序、点击高亮、连线匹配），但必须提供纯静态回退方案（如打印填空版）。每个 HTML 课件包含足够的教学上下文，让 FLASH 级别模型仅读此文件 + `00_scope.md` 即可为其他场景生成风格一致的课件。
