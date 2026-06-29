# Teach Skill Pack：CLI 帮助、配置与报错场景

## 场景说明

本场景训练学员快速阅读终端输出——命令帮助（`--help`）、配置文件（`.env`、`.yaml`、`.toml`、`.json`）、报错信息、警告与排错输出。目标是建立对 CLI 指令结构、配置语法和错误诊断的**快速识别能力**——看到终端输出能立刻定位"这段话在说哪类信息"。

与 Gemini tutor pack（重在对话引导学习）不同，Teach skill 产出**可持久化的课件**：HTML 课程、速查表、测验与学习记录。所有产出物应为结构化模板，方便弱模型继续生成同类内容。

---

## 1. 产出物清单

本 skill pack 包含以下教学产出物：

| 序号 | 产出物 | 类型 | 说明 |
|------|--------|------|------|
| 1 | Lesson 1：Reading CLI --help and Configuration Files | HTML 课件 | 教学生识别命令行帮助和配置文件中的关键信息块 |
| 2 | Lesson 2：Understanding Error Messages, Warnings, and Troubleshooting | HTML 课件 | 教学生解析报错结构、警告层级和排错线索 |
| 3 | CLI & Config & Errors Cheat Sheet | 参考文档 | 1-2 页速查表，覆盖 CLI help、配置语法、报错/警告三大类别 |
| 4 | Quiz + Answer Key | 测验 | 12-15 题，聚焦 chunk 识别与场景判断 |
| 5 | Learning Record | 学习记录模板 | 场景专属字段 |

---

## 2. HTML Lesson 1 模板

**课题**：Reading CLI --help and Configuration Files

### 2.1 Hook（引子）

> 展示一段 `--help` 输出，让学生圈出"哪些参数是必须填的？哪些是可选的？"

示例素材：

```
Usage: deploy [OPTIONS] --env <ENV> --app <APP_NAME>

Deploy an application to the specified environment.

Required:
  --env <ENV>        Target environment [values: staging, production]
  --app <APP_NAME>   Application name defined in app.yaml

Options:
  --dry-run          Simulate the deployment without applying changes
  --timeout <SECS>   Max wait time in seconds [default: 300]
  --region <REGION>  Cloud region [default: us-east-1]
  -v, --verbose      Enable verbose logging
  -h, --help         Show this help message and exit

Environment variables:
  DEPLOY_API_KEY     API key for the deploy service (required if --env=production)
```

问题：Which items MUST you provide? Which have fallback values? Where does the deploy target get defined?

### 2.2 Understand（概念建立）

用 ASCII 结构图拆解 CLI --help 输出的典型结构：

```
┌──────────────────────────────────────────────────────────────┐
│  CLI HELP OUTPUT STRUCTURE                                   │
│                                                              │
│  [Usage Line]          ← 命令骨架：尖括号=必填，方括号=可选     │
│       │                                                     │
│       ▼                                                     │
│  [Description]         ← 一句话概括命令作用                     │
│       │                                                     │
│       ▼                                                     │
│  [Required Args]       ← 缺少则命令拒绝执行                    │
│       │               ← 信号词: Required, mandatory, must     │
│       ▼                                                     │
│  [Options / Flags]     ← 可选，有默认值或开关行为               │
│       │               ← 信号词: Optional, default:, [default: X]│
│       ▼                                                     │
│  [Env Vars]            ← 外部注入配置，优先级通常高于文件配置    │
│       │                                                     │
│       ▼                                                     │
│  [Examples / See Also] ← 快速上手路径与关联命令                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

配置文件结构的补充视角（`.env` / `.yaml` / `.toml` 共性）：

```
┌──────────────────────────────────────────────────────────────┐
│  CONFIG FILE STRUCTURE                                       │
│                                                              │
│  [Comments]            ← # 或 // 开头，说明意图或警告          │
│       │                                                     │
│       ▼                                                     │
│  [Sections / Blocks]   ← [section] 或 section: 组织层级       │
│       │                                                     │
│       ▼                                                     │
│  [Key-Value Pairs]     ← KEY=VALUE 或 key: value             │
│       │                                                     │
│       ▼                                                     │
│  [Inline Comments]     ← 行尾注释，常标注默认值或可选性         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### 2.3 Memorize（记忆锚点）

CLI help 和配置文件中的常见 chunk 类型速记表：

| Chunk 类型 | 信号词/句式 | 示例 |
|------------|-------------|------|
| 必填参数声明 | `<ARG>`, `REQUIRED`, `must be set` | `--env <ENV>  Target environment` |
| 可选标志 | `[OPTIONS]`, `--flag`, `[default: X]` | `--dry-run  [default: false]` |
| 默认值声明 | `default:`, `defaults to`, `falls back to` | *defaults to 300 seconds* |
| 枚举值约束 | `[values: A, B]`, `one of:`, `possible values:` | `[values: staging, production]` |
| 环境变量引用 | `$VAR`, `ENV_VAR`, `${VAR}` | `DEPLOY_API_KEY  API key for deploy` |
| 文件引用 | `defined in`, `see ... for`, `configured via` | *defined in app.yaml* |
| 版本声明 | `since v`, `requires ... >=`, `compatible with` | *requires Node.js >= 18* |

### 2.4 Practice（练习任务，共 4 题）

**Task 1** — 必填 vs 可选分类
> 给出一段 `docker run --help` 或 `aws s3 cp help` 的实际输出（约 15-20 行），让学生用两种颜色标注：红色 = 必须填的参数，绿色 = 有默认值的可选参数。

**Task 2** — 配置片段解读
> 给出一个 `.env` 片段（含注释），让学生回答三个问题：
> (a) Which variables have defaults?  
> (b) Which one, if misconfigured, would break the app?  
> (c) What does the comment on line X warn you about?

**Task 3** — 缺失检测
> 给出一条命令和一个报错信息（如 `Error: missing required argument --region`），让学生回溯到 --help 输出中定位缺失的参数，并写出正确的调用方式。

**Task 4** — 对比判断
> 给出同一工具在两个版本中的 `--help` 片段（如一个标记了 `--old-flag [deprecated]`），让学生识别哪个是当前版本、哪个标志已经从 Optional 变成了 Required。

---

## 3. HTML Lesson 2 模板

**课题**：Understanding Error Messages, Warnings, and Troubleshooting

### 3.1 Hook（引子）

> 展示一条真实的多层报错输出，问学生：这条报错的第一现场在哪里？根因是什么？

示例素材：

```
ERROR: failed to connect to database at postgresql://localhost:5432/mydb
  Caused by: Connection refused (os error 61)
    at src/db/connection.rs:47: connect()
    at src/main.rs:12: init_db()

WARNING: .env file not found at /home/user/project/.env
  Falling back to default config (in-memory database).
  Set DATABASE_URL to override.
```

问题：What is the root cause? Where in the code did it happen? Is the warning related to the error?

### 3.2 Understand（报错语言家族）

报错/警告类语言有固定的层次结构，识别这些层级即可快速定位根因：

```
ERROR LANGUAGE HIERARCHY
│
├── [Severity Level]      ← 严重程度标签
│     FATAL > ERROR > WARNING > INFO > DEBUG
│
├── [Error Type / Code]   ← 错误分类
│     ConnectionError, EACCES, 404, exit code 1
│
├── [Immediate Cause]     ← 直接原因（发生了什么）
│     failed to …, unable to …, missing …, permission denied
│
├── [Root Cause]          ← 根因（为什么发生）
│     Caused by:, because, due to, reason:
│
├── [Location]            ← 发生位置
│     at …, in …, line X, column Y, file path
│
└── [Suggestion / Fix]    ← 建议修复方式
      Did you mean…?, Try running…, See docs at…
```

警告级别速查：

```
WARNING ANATOMY
│
├── [DeprecationWarning]  ← 功能即将移除
│     … is deprecated, will be removed in vX.Y, use … instead
│
├── [ConfigWarning]       ← 配置问题（使用回退值）
│     … not found, falling back to …, set … to override
│
├── [RuntimeWarning]      ← 运行时降级（不影响运行但值得注意）
│     … is not recommended for production, consider …
│
└── [SecurityWarning]     ← 安全隐患
│     … is world-readable, stored in plaintext, exposed in logs
```

### 3.3 Memorize（按报错层级分类记忆）

| 报错层级 | 典型信号词 | 真实示例 |
|----------|-----------|---------|
| 严重度标记 | `FATAL:`, `ERROR:`, `panic:`, `WARNING:` | *ERROR: failed to parse config* |
| 连接/网络错误 | `connection refused`, `timed out`, `unreachable` | *Connection to 0.0.0.0:8080 timed out* |
| 权限错误 | `permission denied`, `EACCES`, `not allowed` | *Permission denied: /var/run/docker.sock* |
| 文件/路径错误 | `not found`, `no such file`, `ENOENT` | *Error: app.yaml not found in current directory* |
| 格式/解析错误 | `invalid`, `malformed`, `unexpected token`, `cannot parse` | *invalid TOML: unexpected token at line 12* |
| 版本不匹配 | `requires … but found`, `incompatible`, `>=` | *requires Python >=3.10, but found 3.8* |
| 重试/超时 | `retrying in …`, `attempt X of Y`, `giving up` | *Retrying in 5s (attempt 3 of 5)* |
| 修复建议 | `Did you mean`, `Try`, `See … for`, `Run … to` | *Did you mean: deploy --env staging?* |
| 弃用警告 | `deprecated`, `will be removed`, `use … instead` | *--legacy-mode is deprecated, use --native instead* |

### 3.4 Practice（练习任务，共 4 题）

**Task 1** — 报错层级解析
> 给出一条多层报错（3-4 层嵌套，如 Rust `anyhow` 或 Python traceback），让学生填写表格：Severity | Error Type | Immediate Cause | Root Cause | Location | Suggested Fix。

**Task 2** — 严重度排序
> 给出 6 条混在一起的终端输出行（2 FATAL、2 ERROR、1 WARNING、1 INFO），让学生按应处理的优先级排序，并说明排序理由。

**Task 3** — 警告决策
> 给出 3 条不同警告（deprecation / config fallback / security），描述一个使用场景（如"在 deadline 前快速上线原型"），让学生判断哪些警告可以暂时忽略、哪些必须立刻处理，并写一句英文理由。

**Task 4** — 修复命令重构
> 给出一条报错信息（如 *Error: flag --region is required when --env=production*）和原始命令，让学生写出修复后的正确命令，并解释修改了哪一部分。

---

## 4. 参考文档：CLI & Config & Errors Cheat Sheet

**定位**：紧凑 1-2 页速查表，学员在终端前阅读任何 help 输出、配置文件或报错时均可对照使用。

### 三大类别

#### 4.1 CLI Help 语言

| Pattern | Signal Words | What It Tells You |
|---------|-------------|-------------------|
| Usage 骨架 | `Usage:`, `<REQUIRED>`, `[OPTIONAL]` | 命令的调用格式 |
| 必填标记 | `Required:`, `REQUIRED`, `mandatory` | 不填则命令失败 |
| 默认值 | `[default: X]`, `defaults to`, `falls back to` | 省略时的行为 |
| 枚举值 | `[values: A, B]`, `one of`, `possible values` | 合法取值范围 |
| 文件引用 | `defined in`, `see … for`, `configured via` | 去哪个文件找更多信息 |
| 环境变量 | `$VAR`, `ENV_VAR`, `export …` | 外部注入的配置入口 |

#### 4.2 配置文件语言

| Pattern | Signal Words | What It Tells You |
|---------|-------------|-------------------|
| 键值赋值 | `KEY=VALUE`, `key: value`, `key = "value"` | 配置项的定义方式 |
| 行内注释 | `# …`, `// …`, `/* … */` | 说明、警告或默认值提示 |
| 区块标记 | `[section]` (TOML), `section:` (YAML) | 配置的层级组织结构 |
| 必填标记 | `# REQUIRED`, `must be set`, `(required)` | 删除或留空会导致启动失败 |
| 可选标记 | `# optional`, `# defaults to`, `(optional)` | 可以省略的配置项 |
| 占位符 | `<YOUR_KEY>`, `your-…-here`, `change-me` | 需要替换为实际值 |
| 布尔标志 | `true/false`, `yes/no`, `on/off`, `enabled:` | 功能开关 |

#### 4.3 报错与警告语言

| Pattern | Signal Words | What It Tells You |
|---------|-------------|-------------------|
| 严重度 | `FATAL`, `ERROR`, `WARNING`, `INFO`, `DEBUG` | 信息的紧急程度 |
| 直接原因 | `failed to`, `unable to`, `cannot`, `missing` | 发生了什么 |
| 根因 | `Caused by:`, `because`, `due to`, `reason:` | 为什么发生 |
| 位置 | `at …:line`, `in …:column`, `…/file.ext:N` | 出错的代码或文件位置 |
| 权限 | `permission denied`, `EACCES`, `not permitted` | 缺少访问权限 |
| 缺失 | `not found`, `no such file`, `does not exist` | 文件/路径/资源不存在 |
| 格式 | `invalid`, `malformed`, `unexpected`, `cannot parse` | 输入格式不符合预期 |
| 版本 | `requires … >=`, `incompatible`, `found … expected` | 版本不匹配 |
| 弃用 | `deprecated`, `will be removed`, `use … instead` | 功能即将移除 |
| 建议 | `Did you mean`, `Try`, `See … for`, `Run … to` | 修复路径 |

---

## 5. 测验生成

**范围**：覆盖 CLI help 结构识别、配置文件 chunk 分类、报错层级解析、警告决策判断四大块。

**题型分布**：
- 选择题（单选）：6 题 — 给出一行终端输出或配置片段，选出其 chunk 类型
- 判断题：4 题 — 给出一句描述，判断正误（如 "*`[default: 300]` means this argument is required* → True / False"）
- 简答/匹配题：3-5 题 — 给出一段完整 help 输出或报错，回答 2-3 个定位问题；或将信号词与 chunk 类型配对

**样例题目**：

> **Q1.** Read this --help fragment:
> ```
> --timeout <SECS>   Max wait time in seconds [default: 300]
> ```
> What does `[default: 300]` tell you?
> A. This flag is required and must be set to 300
> B. If you don't pass --timeout, the command uses 300 seconds
> C. The maximum allowed value is 300
> D. This flag has been deprecated and defaults to 300
>
> **Answer:** B — `[default: X]` 声明省略该标志时的回退值，不是约束上限或必填标记。

> **Q2.** True or False: `WARNING: .env file not found, falling back to defaults` is an error that will stop the program.
>
> **Answer:** False — WARNING 级别不会停止程序执行。程序使用了回退值继续运行。只有 FATAL 和未处理的 ERROR 才会导致退出。

> **Q3.** Read this error, then answer:
> ```
> ERROR: invalid TOML: unexpected token at line 14, column 5
>   --> config.toml:14:5
>     |
>  14 |   port = "8080
>     |       ^
>  15 |
>     |
>     = help: strings must be closed with a matching quote
> ```
> (a) Which file has the problem?  
> (b) Which line?  
> (c) What is the fix?
>
> **Answer:** (a) `config.toml` (b) line 14 (c) 在第 14 行 `"8080` 后面补上闭合引号 `"`。

**Answer Key 要求**：每题附中文解释，说明为什么正确/错误，并指出信号词或 chunk 类型。

---

## 6. 学习记录

场景专属字段（在通用 Learning Record 基础上追加）：

| 字段 | 说明 |
|------|------|
| `scenario` | `"cli-config-errors"` |
| `chunk_types_mastered` | 学生已掌握的 chunk 类型列表（CLI Help / Config Syntax / Error Levels / Warning Types） |
| `help_output_proficiency` | 是否能独立从 --help 输出中提取必填参数和默认值（实测通过 Task 1-2） |
| `error_diagnosis_proficiency` | 是否能从多层报错中定位根因、位置和建议修复（实测通过 Task 1, 4） |
| `signal_word_recognition_rate` | 信号词识别正确率（来自 Quiz） |
| `practical_tasks_completed` | 完成的 Practice 任务数（共 8 题，两课各 4 题） |
| `cheat_sheet_used` | 学生是否在测验中参考了 Cheat Sheet（boolean） |
| `common_errors` | 高频错误类型记录（如"常把 WARNING 当成 FATAL""分不清 required 和 optional 标记"） |
| `recommended_review` | 是否建议重练某课（基于 Quiz 正确率阈值 < 70%） |

---

## 附录：给 Teach Skill 的生成指令摘要

当 Teach skill 被调用时，按以下顺序生成产出物：

1. 读取本 skill pack 文档，解析各产出物模板
2. 生成 `lesson_1_reading_cli_help_config.html` — 填充 Lesson 1 模板，素材优先从 `07_source_examples.md` 取真实片段；如果素材不足，自创符合场景的 CLI help / 配置文件片段（标注 `[synthetic]`）
3. 生成 `lesson_2_error_messages_warnings.html` — 填充 Lesson 2 模板，报错示例优先用多层嵌套真实 error trace（如 Rust anyhow、Python traceback、Node.js stack trace），确保包含 severity / cause / location / suggestion 四要素
4. 生成 `reference_cheat_sheet.html` — 独立可打印的速查表，按 CLI Help / Config Syntax / Errors & Warnings 三栏布局，使用内联样式
5. 生成 `quiz.html` + `quiz_answer_key.html` — 12-15 题，题型分布符合第 5 节规则，每题附中文解释
6. 生成 `learning_record.json` — 预填场景字段，留空学生表现字段

**HTML 样式要求**：
- 所有 HTML 产出物包含内联样式（`<style>` 标签），确保浏览器直接打开时排版正常
- Practice 任务提供交互式版本（使用 `<details>` / `<summary>` 折叠答案，或 JavaScript 点击高亮），同时提供无 JavaScript 的静态回退方案
- ASCII 图表用 `<pre>` 标签包裹，保持等宽字体渲染
- 速查表使用 `<table>` 排版，避免 CSS Grid / Flexbox 在打印时的兼容问题

**素材使用规则**：
- 优先从本场景 `07_source_examples.md` 取真实素材（标注来源）
- 若 `07_source_examples.md` 中无对应类型素材，自创符合该类型的 synthetic 片段，在注释中标注 `<!-- synthetic -->`
- 所有英文示例必须来自或模仿 CLI --help 输出、真实配置文件格式、真实报错信息风格——不允许使用课文例句或口语化表达
- 配置文件示例需覆盖至少两种格式（`.env` + `.yaml`，或 `.env` + `.toml`），避免单一格式过拟合
