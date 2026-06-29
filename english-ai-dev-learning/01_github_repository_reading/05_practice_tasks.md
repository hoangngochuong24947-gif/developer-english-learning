# Practice Tasks

Hands-on tasks that turn recognition into usable developer-English skill for GitHub repository reading.

本文件包含 5 种任务类型，每种至少 2 道题。题干和指令用中文撰写，英文素材和输入保持原文。所有客观题附带参考答案，开放题附带评分标准（rubric）。

---

## Type 1: Recognition Tasks（识别任务）

训练对 GitHub 仓库文档中关键信息的快速结构识别——README、Issue、PR、Release Notes、CONTRIBUTING.md 的文档模式。

---

### Task 1.1 — 文档功能标签分类

**题干**：以下 10 个句子均取自真实的 GitHub 仓库文档（README、Issue、PR、Release Notes、CONTRIBUTING.md）。请为每句话标注其功能类型，从以下 6 个标签中选择：

- **Feature / Capability**（功能声明：项目/功能能做什么）
- **Prerequisite**（前置条件：使用/运行前必须满足什么）
- **Breaking Change**（破坏性变更：升级后什么会不兼容、需要改什么）
- **Known Issue / Limitation**（已知问题/限制：什么场景下不工作、有什么边界）
- **Installation / Setup Step**（安装/设置步骤：具体的操作指令）
- **Governance / Community**（治理/社区：行为准则、贡献规则、支持渠道）

**注意**：有些句子可能同时带有多种类型的信号，请选择**最主导**的类型。

**时间限制**：5 分钟

---

**English Sentences:**

| # | Sentence | Your Label |
|---|----------|-------------|
| 1 | This package parses semantic version strings and compares them according to the semver 2.0.0 specification. | |
| 2 | You'll need Node.js 18+ and pnpm 8+ installed before running the development server. | |
| 3 | The `authenticate()` method now throws an `AuthError` instead of returning `null`. Update your catch blocks to handle this new error type. | |
| 4 | The CSV exporter silently truncates cells longer than 32,767 characters — this is an upstream limitation of the underlying library and we cannot fix it on our end. | |
| 5 | Run `pip install -r requirements-dev.txt` to install the test dependencies, then execute `pytest --cov=src` to run the full test suite. | |
| 6 | We enforce a Code of Conduct to ensure a harassment-free experience for everyone. Report unacceptable behavior to conduct@projectname.dev — all complaints will be reviewed and investigated. | |
| 7 | The plugin automatically detects broken internal links in your markdown docs and suggests fixes in a PR comment. | |
| 8 | macOS users must install Xcode Command Line Tools (`xcode-select --install`) before building from source. | |
| 9 | Starting with v2.0, the `--config` flag is no longer supported. Use a `project.config.json` file at the project root instead. | |
| 10 | Dark mode toggle does not respond when the system color scheme is set to "Auto" on Linux with GTK-based desktop environments [#342]. | |

---

**Answer Key（参考答案）:**

| # | Correct Label | Reasoning（中文简释） |
|---|---------------|----------------------|
| 1 | **Feature / Capability** | `parses` + `compares` 是两个动作动词描述核心功能，`according to` 给出了标准依据。这是 README 第一段常见的"这个库做什么"句式。 |
| 2 | **Prerequisite** | `You'll need ... before running` 是前置条件的经典句式。`Node.js 18+` 和 `pnpm 8+` 是版本约束，`before running` 明确了时间顺序。 |
| 3 | **Breaking Change** | `now throws ... instead of returning` 宣告行为变化，`Update your catch blocks` 是迁移指令。这些信号合在一起指向破坏性变更——不更新代码就会崩。 |
| 4 | **Known Issue / Limitation** | `silently truncates` 描述了一个潜在的数据丢失 bug，`cannot fix it on our end` 表明这是已知的边界限制。Issue 或 Limitations 段落的标准写法。 |
| 5 | **Installation / Setup Step** | `Run ... to install` + `then execute ... to run` 是两步操作的指令序列。具体的命令字符串是安装步骤的视觉锚点。 |
| 6 | **Governance / Community** | `Code of Conduct`、`harassment-free`、`Report ... to`、`reviewed and investigated` 是治理文档的关键词。描述了社区规范和违规处理流程。 |
| 7 | **Feature / Capability** | `automatically detects` + `suggests fixes` 是功能声明，与 #1 模式一致。`in a PR comment` 补充了功能的发生位置。 |
| 8 | **Prerequisite** | `macOS users must install ... before building` 是平台特定的前置条件。`must install` 的强制语气 + `before building` 的时间约束 = Prerequisite。 |
| 9 | **Breaking Change** | `is no longer supported` + `Use ... instead` 是破坏性变更的标准两段式：宣告旧方式失效 + 给出新方式。`Starting with v2.0` 标记了变更的生效版本。 |
| 10 | **Known Issue / Limitation** | `does not respond` 描述了功能在特定条件下的失效，`[#342]` 是 GitHub Issue 编号——这是将已知问题记录在 Issue tracker 中的交叉引用模式。 |

---

### Task 1.2 — 限时扫读 + 结构标注 + 摘要

**题干**：下面是一个虚构开源项目的 RELEASE NOTES（约 200 词）。你有 2 分钟时间完成以下操作：

1. **圈出**（用 `【】` 包裹）所有 section headers（板块标题，包括版本号行）。
2. **下划线**（用 `__` 包裹）所有 breaking change 的描述短语（宣告破坏性变更的关键句）。
3. **在下方写出 2 句中文摘要**：这个版本新增了什么最重要的东西？升级时需要注意什么？

---

**English Text（虚构项目: "SchemaLens v2.0.0 Release Notes"）:**

> ## v2.0.0 — 2025-03-15
>
> This is a major release with breaking changes to the public API and several long-requested features.
>
> ### Highlights
>
> - **Custom validators**: Define validation rules as plain functions — no more subclassing `BaseValidator`.
> - **Async pipeline**: The entire validation pipeline now supports async/await end-to-end, including custom error messages resolved at runtime.
> - **TypeScript inference from schemas**: `schema.infer<typeof schema>` now returns precise literal types instead of widened primitives.
>
> ### Breaking Changes
>
> - `Schema.validate()` now returns a `Result<T, ValidationError>` tuple instead of throwing on the first error. You must destructure the return value — existing try/catch blocks around `validate()` will silently stop working.
> - The `Field.string()` and `Field.number()` shorthand builders have been removed. Use `Field.of(String)` and `Field.of(Number)` instead.
> - Node.js 16 is no longer supported. The minimum runtime is now Node.js 18 LTS.
>
> ### Bug Fixes
>
> - Nested object schemas with optional fields no longer produce false-positive "missing required field" errors when the parent key is absent ([#512]).
> - Date strings with timezone offsets (`2024-01-01T00:00:00+08:00`) are now correctly parsed on all platforms.

---

**你的答案：**

```
（在此处完成标注和摘要）
```

---

**Answer Key — 标注后文本：**

> 【## v2.0.0 — 2025-03-15】
>
> This is a major release with breaking changes to the public API and several long-requested features.
>
> 【### Highlights】
>
> - **Custom validators**: Define validation rules as plain functions — no more subclassing `BaseValidator`.
> - **Async pipeline**: The entire validation pipeline now supports async/await end-to-end, including custom error messages resolved at runtime.
> - **TypeScript inference from schemas**: `schema.infer<typeof schema>` now returns precise literal types instead of widened primitives.
>
> 【### Breaking Changes】
>
> - __`Schema.validate()` now returns a `Result<T, ValidationError>` tuple instead of throwing on the first error.__ __You must destructure the return value — existing try/catch blocks around `validate()` will silently stop working.__
> - __The `Field.string()` and `Field.number()` shorthand builders have been removed.__ Use `Field.of(String)` and `Field.of(Number)` instead.
> - __Node.js 16 is no longer supported.__ The minimum runtime is now Node.js 18 LTS.
>
> 【### Bug Fixes】
>
> - Nested object schemas with optional fields no longer produce false-positive "missing required field" errors when the parent key is absent ([#512]).
> - Date strings with timezone offsets (`2024-01-01T00:00:00+08:00`) are now correctly parsed on all platforms.

**标注说明：**
- Section headers：`## v2.0.0 — 2025-03-15`、`### Highlights`、`### Breaking Changes`、`### Bug Fixes`。Release Notes 的标准四段结构：版本标识 → 亮点 → 破坏性变更 → Bug 修复。
- Breaking change phrases：三条 breaking change 分别用 `now returns ... instead of`、`have been removed`、`is no longer supported` 表达。这些是破坏性变更的典型信号词。每条 breaking change 附带迁移指引（`Use ... instead`、`The minimum runtime is now ...`），这是 Release Notes 的写作惯例。

**参考答案 — 2 句中文摘要：**

> v2.0.0 最重要的更新是异步验证管道和自定义验证器，不再需要子类化 BaseValidator。升级时要注意 `Schema.validate()` 的返回值从 throw 变成了 tuple `[Result, Error]`，原有的 try/catch 会静默失效，需要改为解构赋值。

---

### Task 1.3 — Issue 类型快速判定

**题干**：下面是 6 条 GitHub Issue 的标题和前两行正文。请快速判断每条 Issue 的类型，从以下 4 个标签中选择：

- **Bug Report**（缺陷报告）
- **Feature Request**（功能请求）
- **Question / Support**（使用问题/支持请求）
- **Documentation**（文档问题）

**时间限制**：3 分钟

---

| # | Title + First Lines | Your Label |
|---|---------------------|-------------|
| 1 | **Title:** `validate()` hangs indefinitely on large arrays **Body:** When I pass an array with more than 10,000 elements to `schema.validate()`, the process CPU spikes to 100% and never returns. I've let it run for 5+ minutes with no response. | |
| 2 | **Title:** Add support for Zod schema interop **Body:** It would be great if SchemaLens could accept a Zod schema as input and convert it to the internal representation. This would make migration from Zod much smoother. | |
| 3 | **Title:** How do I validate a field that depends on another field's value? **Body:** I have a form where `endDate` must be after `startDate`. The examples in the README only show single-field validation. Is there a way to express cross-field rules? | |
| 4 | **Title:** The "Custom Validators" section has a broken code example **Body:** On the README, the Custom Validators example uses `validateSync()` but that function doesn't exist in the public API — it should be `validate()`. New users are copy-pasting this and getting runtime errors. | |
| 5 | **Title:** TypeScript: `schema.infer` returns `any` when schema contains `.optional()` **Body:** Repro: `const s = Schema.of({ name: Field.of(String).optional() }); type T = schema.infer<typeof s>;` — `T` resolves to `any` instead of `{ name?: string }`. This worked correctly in v1.4.2. | |
| 6 | **Title:** Please expose `ValidationContext` as a public export **Body:** I'm building a custom reporter that formats validation errors for a logging pipeline. I need access to `ValidationContext` to get the field path and raw input value, but it's not exported from the package index. | |

---

**Answer Key（参考答案）:**

| # | Correct Label | Reasoning（中文简释） |
|---|---------------|----------------------|
| 1 | **Bug Report** | `hangs indefinitely` + `CPU spikes to 100%` + `never returns` 描述了功能异常行为。`When I pass ...` 提供了复现条件——Bug Report 的标志性句式。 |
| 2 | **Feature Request** | `Add support for` + `It would be great if` + `would make migration ... smoother` 是功能请求的标准表达。描述的是还不存在的功能及其价值。 |
| 3 | **Question / Support** | `How do I ... ?` 直接以问句开头，`Is there a way to ... ?` 再次发问。描述的是使用方式困惑，不是功能失效。没有"应该工作但没工作"的 Bug 信号。 |
| 4 | **Documentation** | `broken code example` + `doesn't exist in the public API` + `should be` 表明问题出在文档本身而非代码行为。Bug 在 README，不在 runtime。 |
| 5 | **Bug Report** | `returns any instead of` + `Repro:` + `This worked correctly in v1.4.2` 是 Bug Report 三段式：观测到的错误行为 + 复现步骤 + 回归标注。`This worked correctly in` 是回归 bug 的典型信号（暗示 bisect 可能）。 |
| 6 | **Feature Request** | `Please expose ... as a public export` + `I need access to` + `it's not exported` 表达了"我需要某个内部 API 公开出来"。描述的是 API 设计层面的缺失，不是 bug，是功能缺口。 |

**区分 Bug Report vs Feature Request 的关键信号：**
- Bug Report 说"X 应该工作但没工作/坏了/挂了"。关键动词：`fails`, `hangs`, `throws`, `returns wrong`, `worked in vX but not in vY`。
- Feature Request 说"如果能做 X 就好了/我需要 X"。关键表达：`It would be great if`, `Please add`, `I need`, `is not exported/supported`。

---

## Type 2: Translation Triage Tasks（翻译分级决策）

训练快速判断"这段英文需要深翻、略读、还是直接跳过"的能力——GitHub 仓库页面信息密度高，分级阅读是关键效率技能。

---

### Task 2.1 — README 段落分级标注

**题干**：下面是一个虚构开源项目 "TaskLoom" 的完整 README。请为每一段标注翻译策略，从以下 3 个级别中选择：

- **Must translate（必须精翻）**：这段包含使用该库的关键信息（安装、配置、限制、破坏性变更），误解会导致操作失败。
- **Skim（略读抓结构）**：这段有信息，但只需理解大意即可（功能列表、模块结构、支持范围），不需要逐句翻译。
- **Ignore（安全跳过）**：这段是 badge 行、社区徽章、感谢名单、许可证声明等纯元信息。

对每个选择，用 1-2 句中文解释你的判断理由。

---

**English Text: TaskLoom — README**

> **[P1]**
> ![npm version](https://img.shields.io/npm/v/taskloom)
> ![build status](https://img.shields.io/github/actions/workflow/status/taskloom/taskloom/ci.yml)
> ![license](https://img.shields.io/github/license/taskloom/taskloom)
>
> **[P2]** TaskLoom is a zero-dependency task runner for Node.js projects. Define your build, test, and deploy pipelines as composable tasks in a `loomfile.ts` and run them with a single command — no YAML, no plugins, no global daemons.
>
> **[P3]** - **Composable tasks**: Chain tasks with `taskA.pipe(taskB).pipe(taskC)` — each task receives the output of the previous one.
> - **Parallel execution**: Run independent tasks concurrently with `loom.parallel(taskA, taskB, taskC)`.
> - **Watch mode**: Re-run tasks automatically when source files change, with debouncing and incremental rebuild support.
> - **Plugin-free**: Everything is TypeScript. You import what you need — no plugin ecosystem to maintain.
>
> **[P4]** TaskLoom supports Node.js 18, 20, and 22. The project is tested on macOS, Linux, and Windows (via GitHub Actions). Bun and Deno runtimes are not currently supported — see [#84](https://github.com/taskloom/taskloom/issues/84) for the Deno tracking issue.
>
> **[P5]** ```bash
> npm install -g taskloom
> ```
> Create a `loomfile.ts` in your project root:
> ```ts
> import { task, sh } from 'taskloom';
>
> export const build = task('build', async () => {
>   await sh('tsc --project tsconfig.build.json');
> });
>
> export const test = task('test', async () => {
>   await sh('vitest run --coverage');
> });
> ```
> Run your tasks:
> ```bash
> loom build test
> ```
>
> **[P6]** TaskLoom is MIT-licensed. We welcome contributions — please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR. If TaskLoom saves you time, consider [sponsoring the project](https://github.com/sponsors/taskloom) to help us keep it zero-dependency and sustainably maintained. Shoutout to our top sponsors @devops_jane, @typescript_dan, and the team at AcmeCorp for their ongoing support.

---

**你的答案：**

| 段落 | 策略 | 判断理由（中文） |
|------|------|-----------------|
| P1 | | |
| P2 | | |
| P3 | | |
| P4 | | |
| P5 | | |
| P6 | | |

---

**Model Answer（参考答案）:**

| 段落 | 策略 | 判断理由 |
|------|------|---------|
| P1 | **Ignore** | Badge 行——Shields.io 徽章图片的 Markdown 链接。这些是机器可读的状态指示器，对开发者有视觉价值但无文本翻译价值。`npm version`、`build status`、`license` 三个标签已经暗示了它们的内容。跳过，不损失任何操作信息。 |
| P2 | **Must translate** | 项目的一句话定义——`zero-dependency task runner`、`composable tasks`、`loomfile.ts`、`no YAML, no plugins, no global daemons`。这一段回答了"这是什么、和别的工具有什么不同"。是决定"要不要用"的核心判断依据。 |
| P3 | **Skim** | 功能列表——四个 bullet points 各自描述一个功能。扫读动词（`Chain`、`Run`、`Re-run`、`Everything is TypeScript`）即可理解能力范围。不需要逐句翻译，但需要知道它支持哪些操作模式。 |
| P4 | **Must translate** | 运行时支持矩阵——包含使用边界的硬信息：支持什么 Node 版本、什么平台、明确不支持什么（`Bun and Deno runtimes are not currently supported`）。`not currently supported` 是约束声明，`#84` 是跟踪 Issue——这些都是使用决策的关键输入。 |
| P5 | **Must translate** | 安装和 Quick Start 代码——命令需要逐字执行，代码示例需要在上下文中理解。`npm install -g` 的 `-g` 是全局安装标志，`loom build test` 展示了命令调用格式。这些是"怎么用"的核心信息。 |
| P6 | **Ignore** | 许可证 + 贡献指南 + 赞助宣传——`MIT-licensed` 已知（P1 badge 已显示），`CONTRIBUTING.md` 是链接，赞助和感谢名单不包含使用信息。如果正在考虑贡献可以回头细读 CONTRIBUTING.md，但在快速扫读 README 阶段可以安全跳过。 |

---

### Task 2.2 — 30 秒快速决策

**题干**：假设你正在评估是否要在项目中使用一个 GitHub 开源库，你只有 30 秒快速定位关键决策信息。对于以下 6 句话/段落，请快速判断：**Read carefully（仔细读）还是 Skip（跳过）？** 每题用 1 句中文解释判断依据。

**时间限制**：2 分钟

---

| # | Sentence / Snippet | Decision | Reasoning |
|---|---------------------|----------|-----------|
| 1 | ![GitHub stars](https://img.shields.io/github/stars/example/example) ![GitHub forks](https://img.shields.io/github/forks/example/example) ![Discord](https://img.shields.io/discord/12345) | | |
| 2 | **Important:** This library mutates the input array in-place for performance reasons. If you need to preserve the original array, pass a shallow copy (`[...arr]`) to all functions. | | |
| 3 | We'd like to thank everyone who participated in the Hacktoberfest 2024 event — 47 contributors across 12 countries submitted 131 PRs. Check out our [contributor wall](https://example.com/wall) for the full list. | | |
| 4 | This library has not been tested with React 19. The API surface that the library depends on (`createRoot`, `hydrateRoot`) was stable in React 18 but has changed significantly in React 19. We recommend pinning to React 18 until we complete the compatibility audit (tracked in [#567]). | | |
| 5 | Benchmarks (run on a MacBook Pro M3, Node.js 22): parsing 100KB JSON — 3.2ms; stringifying 100KB object — 1.8ms; validating 10K-item array — 12.4ms. | | |
| 6 | We believe that great developer tools come from great developer communities. Join our monthly community call — the second Tuesday of every month at 16:00 UTC. Everyone is welcome, from first-time contributors to core maintainers. | | |

---

**Answer Key（参考答案）:**

| # | Decision | Reasoning |
|---|----------|-----------|
| 1 | **Skip** | Stars/Forks/Discord 徽章——社区热度指标。不影响技术决策，不影响能否正常运行。安全跳过。 |
| 2 | **Read carefully** | `mutates the input array in-place` 是行为警告——如果你不知道这个库会原地修改数组，会产生难以排查的副作用 bug。`pass a shallow copy` 是补救方案。这类"库做了什么你意料之外的事"的警告永远值得仔细读。 |
| 3 | **Skip** | Hacktoberfest 活动回顾——社交/社区内容。包含具体数字但都与库的技术能力无关。如果在评估社区活跃度，这些数字有一定参考价值但不影响使用决策。 |
| 4 | **Read carefully** | 兼容性警告——`has not been tested with React 19` + `has changed significantly` + `recommend pinning to React 18` 是直接影响技术选型的关键信息。如果你的项目在用 React 19，这个库可能根本不能工作。`tracked in [#567]` 也值得点进去了解进展。 |
| 5 | **Skim**（读数字即可） | Benchmark 数据——具体数字（3.2ms、1.8ms、12.4ms）是性能参考。不需要逐句翻译，但需要扫到数量级（毫秒级）和测试条件（M3、Node 22）。如果性能对你很重要，可以回头仔细比较；否则扫过即可。注意：本题答案也可以接受 **Read carefully**，如果你正在为性能敏感场景选库——关键在于说出决策理由。 |
| 6 | **Skip** | 社区活动邀请——`community call`、`Everyone is welcome` 是社区建设内容。不包含技术信息、不包含使用约束、不影响库的选择或使用。如果决定长期使用该库才需要考虑参与。 |

---

## Type 3: Operational Tasks（操作任务）

训练从 GitHub 文档中提取精确的指令序列——CONTRIBUTING.md、PR 模板、Issue 模板的操作步骤。

---

### Task 3.1 — CONTRIBUTING.md → 操作步骤

**题干**：阅读下面的虚构项目 "DataDiff" 的 CONTRIBUTING.md（约 180 词），然后写出你依次需要执行的每一步操作。用中文描述操作，但命令、分支名和配置值保持英文。

---

**English Instructions:**

> # Contributing to DataDiff
>
> Thanks for your interest in contributing! Here's how to get set up.
>
> ## Prerequisites
>
> - Python 3.10 or later
> - `uv` package manager (install via `curl -LsSf https://astral.sh/uv/install.sh | sh`)
> - A GitHub account with SSH keys configured
>
> ## Development Setup
>
> 1. Fork the repository on GitHub and clone your fork:
>    ```bash
>    git clone git@github.com:YOUR_USERNAME/datadiff.git
>    cd datadiff
>    ```
> 2. Add the upstream remote so you can keep your fork in sync:
>    ```bash
>    git remote add upstream git@github.com:datadiff/datadiff.git
>    ```
> 3. Create a branch for your change. Use the convention `feat/short-description` for features and `fix/short-description` for bug fixes:
>    ```bash
>    git checkout -b feat/add-csv-diff
>    ```
> 4. Install dependencies and set up pre-commit hooks:
>    ```bash
>    uv sync --group dev
>    uv run pre-commit install
>    ```
> 5. Make your changes, write tests, and ensure all checks pass locally:
>    ```bash
>    uv run pytest --cov=src --cov-report=term-missing
>    uv run ruff check src/ tests/
>    ```
> 6. Push your branch and open a Pull Request against the `main` branch. In the PR description, include a summary of your changes and reference any related issues (e.g., `Closes #42`).
>
> ## Before You Push
>
> - Run `uv run pre-commit run --all-files` to trigger all hooks manually. The CI pipeline runs the same hooks — catching issues locally saves a round-trip.
> - If your change affects the public API, update the type stubs in `datadiff/py.typed` and add a note in the PR about the API surface change.

---

**你的答案：**

```
步骤 1（前置准备）:
步骤 2（Fork 和 Clone）:
步骤 3（添加上游 remote）:
步骤 4（创建分支）:
步骤 5（安装依赖和 hooks）:
步骤 6（开发 + 本地验证）:
步骤 7（Push + 创建 PR）:
步骤 8（Push 前的额外检查）:
```

---

**Model Answer（参考答案）:**

```
步骤 1（前置准备）: 确认本地有 Python 3.10+、安装 uv 包管理器（通过 curl 命令）、确认 GitHub 账号已配好 SSH keys。

步骤 2（Fork 和 Clone）: 在 GitHub 网页上 Fork datadiff/datadiff 仓库，然后 git clone git@github.com:YOUR_USERNAME/datadiff.git，cd datadiff 进入目录。

步骤 3（添加上游 remote）: 执行 git remote add upstream git@github.com:datadiff/datadiff.git，后续可通过 git fetch upstream 同步上游更新。

步骤 4（创建分支）: 按功能类型创建分支——功能用 feat/short-description（如 feat/add-csv-diff），bug 修复用 fix/short-description。执行 git checkout -b feat/xxx。

步骤 5（安装依赖和 hooks）: 执行 uv sync --group dev 安装开发依赖，然后 uv run pre-commit install 安装 pre-commit hooks（提交前自动检查）。

步骤 6（开发 + 本地验证）: 写代码、写测试。然后跑两条检查命令——uv run pytest --cov=src --cov-report=term-missing（测试覆盖率），uv run ruff check src/ tests/（代码风格检查）。

步骤 7（Push + 创建 PR）: 将分支 git push 到自己的 Fork，在 GitHub 上创建 Pull Request，目标分支为 main。PR 描述中写清楚改动摘要，并用 Closes #42 引用相关 Issue。

步骤 8（Push 前的额外检查）: Push 前手动运行 uv run pre-commit run --all-files 触发所有 hooks（和 CI 跑的 hooks 一致，本地先跑省去 CI 反馈往返时间）。如果改动影响了 public API，更新 datadiff/py.typed 类型存根并在 PR 里标注 API 变更。
```

**评分关键点：**
- 步骤 4 的分支命名约定（`feat/` vs `fix/`）必须从原文提取出来——这不是可选的建议，是项目的贡献规范。
- 步骤 6 的两条检查命令必须都列出（测试 + lint），只写一条为不完整。
- 步骤 8 是 Push 前的额外检查，和步骤 6 的"开发中验证"不同阶段——学习者需要区分这两个检查节点。
- `uv sync --group dev` 中的 `--group dev` 标志不能省略——它指定了安装 dev 依赖组，不装 dev group 就没有 pytest 和 ruff。

---

### Task 3.2 — Issue 模板信息提取与表格化

**题干**：下面是虚构项目 "DataDiff" 的 Bug Report Issue 模板。阅读后填写下面的表格：提取模板中每个字段的含义、是否必填、以及每个字段的信息价值（为什么维护者需要这个信息）。

---

**English Text:**

> ---
> name: Bug Report
> about: Report a bug to help us improve DataDiff
> title: "bug: "
> labels: ["bug", "triage"]
> assignees: ""
> ---
>
> **Describe the bug**
> A clear and concise description of what the bug is.
>
> **To Reproduce**
> Steps to reproduce the behavior:
> 1. Use this input data: `...`
> 2. Call this function with these arguments: `...`
> 3. Observe this error: `...`
>
> **Expected behavior**
> A clear description of what you expected to happen instead.
>
> **Environment (please complete the following):**
> - DataDiff version: [e.g. 0.8.3]
> - Python version: [e.g. 3.11.4]
> - OS: [e.g. macOS 15.1, Ubuntu 24.04]
> - Installation method: [e.g. pip, uv, poetry]
>
> **Additional context**
> Add any other context about the problem here — screenshots, stack traces, related issues, or workarounds you've tried.

---

**你的答案：**

| Field | Required? | What It Captures | Why Maintainers Need It |
|-------|-----------|------------------|--------------------------|
| Describe the bug | | | |
| To Reproduce | | | |
| Expected behavior | | | |
| Environment | | | |
| Additional context | | | |

---

**Answer Key（参考答案）:**

| Field | Required? | What It Captures | Why Maintainers Need It |
|-------|-----------|------------------|--------------------------|
| Describe the bug | Yes (没有它无法开始分类) | bug 的一句话摘要——什么现象 | 让维护者 5 秒内判断严重程度和归属模块，决定是马上修还是排队。 |
| To Reproduce | Yes (没有复现步骤的 bug report 几乎无法处理) | 复现路径：输入数据 → 函数调用 → 观测到的错误 | 维护者需要在自己的环境复现才能定位根因。`Steps to reproduce` + 具体代码让复现从"猜测"降为"执行"。"Use this input data:" 和 "Call this function with these arguments:" 的填空引导很有价值——引导报告者给出具体值而非模糊描述。 |
| Expected behavior | Yes (区分 bug 和 feature request 的关键字段) | 用户期望的正确行为 | 帮助维护者判断"用户是不是误解了 API 文档"还是"代码确实和设计意图不符"。如果 Expected 和文档描述一致但代码行为不符 → bug；如果 Expected 在文档中不存在 → 可能是 feature request。 |
| Environment | Yes (不同环境的 bug 表现完全不同) | DataDiff 版本 + Python 版本 + OS + 安装方式 | 版本信息是第一排查变量——bug 可能已经在最新版修了。Python 版本和 OS 影响依赖行为和系统调用差异。安装方式（pip vs uv vs poetry）可能影响依赖解析和包路径。 |
| Additional context | No (但高质量的附加信息能大幅加速修复) | 截图、stack trace、关联 Issue、尝试过的 workaround | `workarounds you've tried` 告诉维护者哪些方向已经探过且无效。`related issues` 帮助去重和关联。stack trace 提供了精确的错误位置，不用猜。 |

**评分关键点：**
- `To Reproduce` 必须标注为 Yes——没有复现步骤的 bug report 在开源维护实践中几乎等同于无法处理。
- `Environment` 的数据价值解释必须提到版本是第一排查变量——这是开源维护者的标准工作流。
- `Expected behavior` 的解释需要体现区分 bug vs feature request 的判断逻辑，这是 Issue triage 的核心技能。

---

## Type 4: Short English Output Tasks（短英文输出）

训练从中文需求出发，写出最小可用英文——Issue 报告、PR 描述、Release Notes 条目。

---

### Task 4.1 — Bug Report（Issue 报告）

**题干**：假设你在使用开源库 "DataDiff" 时遇到了一个 bug。请用英文写一条 Issue 报告。用中文提供的 bug 信息：

> **Bug 描述：** DataDiff v0.8.3，Python 3.11.4，macOS 15。当两个 DataFrame 都有 MultiIndex 列时，`datadiff.compare(df1, df2)` 会抛出 `KeyError`。当列是普通单层 Index 时，同样的数据比较正常。错误信息是 `KeyError: "None of ['level_0', 'level_1'] are in the columns"`。我怀疑是 MultiIndex 列名解析逻辑有问题——DataDiff 可能在用单层 Index 的名字查找方式去处理多层列名。

**要求：**
1. 3-5 句英文，直接进入主题。
2. 包含：版本/环境、触发条件、预期行为 vs 实际行为、错误信息。
3. 使用 Issue 报告的惯用表达（`throws`, `works fine when`, `I suspect`, `steps to reproduce` 等）。
4. 不要写"你好""谢谢"等寒暄。

---

**你的答案：**

```
（3-5 句英文 Issue 报告）
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **信息完整性** | 覆盖全部要素：版本号/环境/触发条件（MultiIndex）/正常对比（单层 Index）/实际错误/推测根因 | 覆盖 4-5 个要素 | 覆盖 2-3 个要素 | 只描述"报错了" |
| **Issue 惯例** | 使用 `throws`、`works fine when`、`I suspect`、`steps to reproduce` 中的至少 3 个，自然不生硬 | 使用 1-2 个惯例表达 | 句子结构偏中文直译 | 无法判断问题性质 |
| **可复现性** | 维护者读后能精确复现：知道什么条件下触发、什么条件下不触发、错误信息完整 | 维护者大概能复现但条件不够精确 | 维护者无法复现 | 信息严重缺失 |

**Model Answer（参考示例）:**

> On DataDiff v0.8.3 / Python 3.11.4 / macOS 15, `datadiff.compare(df1, df2)` throws a `KeyError` when both DataFrames have MultiIndex columns — `KeyError: "None of ['level_0', 'level_1'] are in the columns"`. The same comparison works fine when the columns use a single-level Index. I suspect the column-name resolution logic is treating MultiIndex levels as if they were flat column names.

**句式分析：**
- `On VERSION / ENV / OS, FUNCTION throws ERROR when CONDITION` — 一句覆盖版本、环境、触发条件、错误。`On` 前置环境信息的用法是 Issue 报告的高密度开篇句式。
- `The same comparison works fine when ...` — 对比正常行为 vs 异常行为，帮维护者缩小排查范围。`works fine when` 暗示问题不是全局的，而是特定条件下的。
- `I suspect ...` — 给出推测而非断言（`is`），保留被纠正的空间。这是开源交流的惯例。

---

### Task 4.2 — Release Notes 条目（Breaking Change）

**题干**：DataDiff v1.0.0 引入了一个破坏性变更。请用英文写一段 3-4 句的 Release Notes 条目。中文描述如下：

> v1.0.0 中 `datadiff.compare()` 函数的签名变了：原来接受两个位置参数 `(left, right)`，现在改为接受一个配置对象 `(options: CompareOptions)`，其中 `left` 和 `right` 是这个对象的属性。此外，返回类型从 `DiffResult` 变成了 `Promise<DiffResult>`——现在对比操作是异步的，因为 v1.0.0 支持了远程数据源对比。老代码必须加 `await` 并把参数打包成对象才能继续工作。

**要求：**
1. 用 Release Notes 的风格（`## Breaking Changes` section 下的条目）。
2. 说明：旧行为 → 新行为 → 迁移方法。
3. 使用 `now accepts`、`is now async`、`migrate existing code` 等惯用表达。

---

**你的答案：**

```
（3-4 句英文 Release Notes 条目）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Breaking Change 三段式** | 清晰呈现"旧签名 → 新签名 → 迁移代码示例"，三段顺序正确 | 有 breaking change 描述但缺少迁移指引 | 只说了改了但没有具体信息 |
| **Release Notes 风格** | 使用 `now accepts`、`is now async`、函数签名变化用 `(options: CompareOptions)` 表示 | 风格基本正确，有一处口语化 | 使用了 Issue 报告的口吻而非 Release Notes 的宣告式语气 |
| **代码示例准确性** | 迁移示例语法正确，before/after 对比清晰 | 示例语法正确但 before/after 不清晰 | 代码有语法错误或无示例 |

**Model Answer（参考示例）:**

> **`datadiff.compare()` signature change.** The function now accepts a single `CompareOptions` object instead of two positional arguments. The return type is now `Promise<DiffResult>` instead of `DiffResult` — comparison is now async to support remote data sources. To migrate existing code, replace `compare(left, right)` with `await compare({ left, right })`.

**句式分析：**
- `The function now accepts X instead of Y` — Release Notes 描述签名变化的标准句式。`now` + 新行为 + `instead of` + 旧行为。
- `is now async` — 宣告语义变化（同步 → 异步），比 `returns a Promise` 更直接地传达"你需要 `await`"。
- `To migrate existing code, replace X with Y` — 迁移指引的标准句式。`To migrate` 是 Release Notes 的动作信号词，告诉读者"这就是你需要改的"。
- before/after 代码 inline 在句子中（`compare(left, right)` → `await compare({ left, right })`），在 Release Notes 中比单独代码块更紧凑。

---

### Task 4.3 — PR Description（Pull Request 描述）

**题干**：你给 DataDiff 修了一个 bug，现在要提交 PR。请用英文写一段 PR 描述（3-4 句）。中文描述如下：

> 修复了当两个 DataFrame 列顺序不同但列名相同时，`compare()` 函数错误报告列不匹配的问题。根因是列比较逻辑直接比较了 `df.columns` 的列表，没有先排序。这个 PR 在比较前对两个列列表做了 `sorted()` 处理，并添加了一个测试用例覆盖列乱序场景。Closes #183。

**要求：**
1. 使用 PR 描述的惯用结构：What / Why / How / Closes。
2. 简洁，3-4 句，不写无关信息。
3. 使用 `Fixes` / `Root cause` / `This PR` / `Closes` 等 PR 常用词。

---

**你的答案：**

```
（3-4 句英文 PR 描述）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **结构完整性** | What/Why/How/Closes 四要素全部覆盖，顺序自然 | 覆盖 2-3 个要素 | 只说了修了什么 |
| **技术精确度** | 正确描述根因（`column comparison was comparing lists without sorting`），修复方法具体（`applies sorted()`），测试覆盖明确 | 根因或修复方法描述大致正确 | 技术细节模糊或错误 |
| **PR 惯例** | 使用 `Fixes`、`Root cause`、`This PR`、`Closes #183` 等表达，自然融入句子 | 使用 1-2 个惯例表达 | 中文直译句式 |

**Model Answer（参考示例）:**

> Fixes a false column-mismatch error when comparing DataFrames with identical columns in different order. Root cause: the column comparison logic was comparing `df.columns` lists directly without sorting, so `['b', 'a'] != ['a', 'b']` was treated as a column mismatch. This PR applies `sorted()` to both column lists before comparison and adds a regression test for out-of-order column scenarios. Closes #183.

**句式分析：**
- `Fixes a false X when Y` — 动词开头，省略主语的命令式总结句。PR 描述第一句通常是 `Fixes` / `Adds` / `Refactors` 开头。
- `Root cause: ...` — 解释原因的标准格式。冒号后直接跟技术描述，不需要 `The root cause is that we were ...` 的完整从句。
- `before comparison` / `so ... was treated as` — 说明"修之前的行为"和"为什么它不对"，维护者在 review 时需要这个上下文。
- `Closes #183` — GitHub 自动链接 Issue 的关键词。`Closes`、`Fixes`、`Resolves` + Issue 编号会在 PR 合并时自动关闭对应 Issue。

---

## Type 5: Reflection / Self-Explanation Tasks（反思与自我解释）

训练元认知能力——不仅会读 GitHub 仓库文档，还要能分析自己"漏掉了哪个 section""为什么读错了""下次怎么更快定位关键信息"。

---

### Task 5.1 — 学习过程反思

**题干**：在完成一次 GitHub 仓库阅读学习后（无论是 Gemini Tutor 会话还是 Teach skill 课件自学），请用中文完成以下反思。每个回答 1-3 句即可。

**反思问题：**

```
1. 本次学习中最清晰的 1 个 GitHub 文档结构模式是什么？
   例如：README 的 Badge → Description → Installation → Usage → Contributing → License 六段结构、
   Release Notes 的 Highlights → Breaking Changes → Bug Fixes 三段式、
   Issue 模板的 Describe → Reproduce → Expected → Environment 字段顺序、
   PR 描述总是第一个动词开头（Fixes/Adds/Refactors）等。

2. 本次阅读中你漏识别或误判的 1-2 个信号词是什么？当时为什么会漏掉/误判？
   例如：把 Release Notes 中的 "is no longer supported" 当成了普通描述而非 breaking change warning、
   把 Issue 标题中的 "How do I ..." 当成了 bug report（其实它在求助，不是在报告缺陷）、
   在 README 中扫过了 Badge 行的详细内容而浪费了时间等。

3. 下次打开一个新的 GitHub 仓库页面时，你会改变哪 1 个具体的阅读习惯？
   例如：先扫 badges 判断项目活跃度再决定是否深读（stars/ last commit/ CI status）、
   直接跳到 Installation 和 Limitations 而不是从头开始逐段读、
   看到 "## Breaking Changes" 段时减速阅读并逐条检查是否影响自己的项目等。
```

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Pattern 识别** | 命名了一个具体的 GitHub 文档结构模式（如"Release Notes 的三段式：Highlights → Breaking Changes → Bug Fixes"），能描述其特征和出现的文档类型 | Pattern 描述大致正确但不够精确（如只说"README 有结构"） | 只说"学会了一些单词"或"知道了 GitHub 有 README" |
| **信号词漏识分析** | 说出了具体漏掉的信号词（如"没识别出 `is no longer supported` = breaking change"），并分析了漏掉的语境原因（如"因为它在 Bug Fixes 段附近，我以为它也是一个 bug fix"） | 说出了漏掉的内容但原因模糊（如"英语不够好"） | 没说漏掉了什么，或归因于"不认识的单词太多" |
| **习惯改进** | 提出了具体的、可执行的阅读策略改变（如"先跳到 Release Notes 看 Breaking Changes 段"），可立刻在下次阅读中应用 | 有改进意愿但策略不够具体（如"以后读慢一点"） | 未提出可执行的改进，或改变建议与 GitHub 阅读无关 |

**Model Answer（参考示例，仅展示结构，不作为标准答案）:**

```
1. 最清晰的 pattern：Issue 模板的字段顺序不是随机的——Describe → Reproduce → Expected → Environment
   这个顺序背后是 triage 逻辑：先理解问题是什么 → 能不能复现 → 是不是真 bug → 在什么环境。
   理解了"维护者怎么用这些字段"之后，我自己填 Issue 的思路也变了——不再把每个字段当"必填项"，
   而是理解每个字段在维护者的排查流程中扮演什么角色。

2. 漏掉的信号词：在读 CONTRIBUTING.md 时，我把 "Run pre-commit run --all-files" 当成了
   可选的建议而不是强制步骤。原文写的是 "Before You Push" 而不是 "Optional"——
   但我的注意力在 "Development Setup" 的步骤编号上（1-6），对没有编号的 "Before You Push" 段
   降低了优先级。实际上 "Before You Push" 才是我最需要读的部分——它告诉我 push 前必须跑什么检查。

3. 下次的改变：打开新仓库时，第一个动作不是读 README 的第一段，而是用眼睛扫描
   全部 ## 级标题（浏览器中 Ctrl+F "## " 或直接扫页面左边栏的目录），
   快速建立这个 README 的"骨架地图"——有哪些 section、哪个 section 最长（通常是 API docs 或 Usage）、
   有没有 Breaking Changes 或 Limitations。有了骨架再决定从哪里开始读。
```

---

### Task 5.2 — 结构对比与改进分析

**题干**：下面是同一个 Pull Request 的两个描述版本（虚构 PR）。版本 A 是结构清晰的 PR 描述，版本 B 是结构混乱的 PR 描述。请阅读两者后，用中文回答以下问题：

```
1. 版本 B 比版本 A 差在哪里？从信息组织、信号词使用、维护者 review 效率三个角度分析。
2. 如果你来改进版本 B，你会做哪 3 个具体的改动？请按优先级排序。
```

---

**Version A（结构清晰）:**

> ## Summary
>
> Adds CSV export support for comparison results. Users can now export diff output as `.csv` with configurable delimiters and column selection.
>
> ## What changed
>
> - Added `exportCsv(result, options)` to the public API
> - CSV delimiter defaults to `,` but supports `;`, `\t`, and `|` via the `delimiter` option
> - Added `--format csv` flag to the CLI
> - Added 8 unit tests covering delimiter variants, empty results, and large output (10K+ rows)
>
> ## Why
>
> Several users requested CSV export for integrating DataDiff into data pipeline tooling (Airflow, dbt) where CSV is the lingua franca. See #234 and #267 for context.
>
> ## How to test
>
> ```bash
> # CLI
> datadiff compare before.csv after.csv --format csv
>
> # API
> const csv = exportCsv(result, { delimiter: ';' });
> ```
>
> ## Notes for reviewer
>
> The CSV serialization uses a streaming writer to avoid buffering the entire output in memory for large comparisons. This is the same pattern used by the existing JSON exporter — see `src/export/json.ts` for reference.
>
> Closes #234

---

**Version B（结构混乱）:**

> I added CSV export — you just pass `--format csv` and it works. We needed this for our pipeline at work. The delimiter is customizable. I also wrote tests. It exports comparison results, and you can do it from the CLI too. Oh, the writer uses streaming like the JSON exporter so we don't run out of memory on large files. There's a `delimiter` option. People have been asking for CSV, look at #234. Also #267. Just install this branch and try it. I used the same streaming pattern from the JSON exporter. The API is `exportCsv(result, options)`. Column selection is also possible.

---

**你的答案：**

```
1. 版本 B 的问题分析：
   - 信息组织：
   - 信号词使用：
   - 维护者 review 效率：

2. 改进版本 B 的 3 个具体改动（按优先级排序）：
   - 改动 1：
   - 改动 2：
   - 改动 3：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **信息组织分析** | 指出 B 缺少 section headers、信息散落各处、测试说明混在功能描述中、API 签名出现在叙述流末尾而非顶部 | 大致指出结构混乱但未具体到信号词或 header | 只说"B 很乱" | 未区分两者差异 |
| **信号词分析** | 指出 B 使用了口语化表达（`just pass`、`oh`、`I also`），缺少 `Fixes`/`Adds`、`Closes #`、`## Summary`、`## What changed` 等结构化信号 | 指出部分信号词问题 | 未提及信号词 | 未进行信号词分析 |
| **Review 效率分析** | 从维护者视角分析：B 迫使 reviewer 在全文中搜索分散的技术细节，A 用 section header 将信息分块让 reviewer 可以按需跳读 | 提到 review 效率但不具体 | 未从维护者视角分析 | 未提及 review |
| **改进建议** | 3 个具体可执行的改动，按合理优先级排序，每个改动对应 B 的一个具体问题 | 3 个改动但优先级不清晰或不够具体 | 1-2 个模糊改动 | 无实质建议 |

**Model Answer（参考示例）:**

```
1. 版本 B 的问题分析：

   - 信息组织：
     版本 B 将 API 签名（exportCsv(result, options)）、功能描述、实现细节（streaming writer）、
     Issue 引用（#234, #267）、测试说明全部混在一个无结构的段落中。
     维护者无法在 5 秒内找到"这个 PR 改了哪些文件"或"怎么测试这个改动"。
     版本 A 用 ## Summary → ## What changed → ## Why → ## How to test → ## Notes for reviewer
     五个 section header 将信息分层，每段有单一职责。

   - 信号词使用：
     版本 B 缺少 PR 描述的标准信号词——没有 "Fixes" 或 "Adds" 开头的一行摘要、
     没有 "Closes #" 的 Issue 链接（#234 埋在了叙事流中）、
     没有 "## How to test" section 帮 reviewer 快速跑验证。
     使用口语化表达（"I added"、"you just pass"、"oh"、"just install this branch"）
     降低了技术文档的精确度和严肃性。

   - 维护者 review 效率：
     版本 B 的信息结构要求 reviewer 从头到尾读完一整段才能拼凑出"这个 PR 到底做了什么"。
     版本 A 让 reviewer 可以：先读 Summary 判断价值（3 秒）→ 读 What changed 看变更范围（5 秒）→
     跳过 Why 或深入读 Notes for reviewer（取决于是否熟悉相关代码）。
     版本 A 的"Notes for reviewer" 段主动告诉 reviewer "这个实现复用了 JSON exporter 的
     streaming pattern"，减少了 reviewer 问"为什么这样实现"的往返时间。

2. 改进版本 B 的 3 个具体改动（按优先级排序）：

   - 改动 1（最高优先）：添加 section headers —— 将信息分为 Summary / What changed / Why / How to test。
     这是成本最低但收益最大的改动：添加 4-5 个 ## header 就能让 PR 描述从不可扫描变为可扫描。

   - 改动 2：将 Summary 句改为动词开头的一行摘要（"Adds CSV export support for comparison results"），
     把 Closes #234 放在末尾独立一行（而非埋在段落中间），在 What changed 中
     用 bullet points 列出每个具体变更（API 函数、CLI flag、测试数量）。

   - 改动 3：把实现细节（streaming writer）从自由叙述中提取到一个 "Notes for reviewer" 段，
     并主动说明"复用了 JSON exporter 的模式，参考 src/export/json.ts"——
     帮 reviewer 减少上下文切换成本。
```

---

## 任务使用指南

### 建议使用顺序

1. **先做 Recognition（Type 1）**：建立对 GitHub 仓库文档结构信号词的快速识别能力。Task 1.1 做文档标签分类（10 题），Task 1.2 做 Release Notes 扫读标注，Task 1.3 做 Issue 类型判定。这三道题覆盖了 GitHub 仓库阅读的三种核心文档类型（README、Release Notes、Issue）。
2. **再做 Translation Triage（Type 2）**：在有了结构识别基础后训练阅读决策——不是所有 GitHub 文档段落都值得逐句翻译。Task 2.1 训练完整 README 的分级阅读，Task 2.2 训练 30 秒快速决策。
3. **接着做 Operational（Type 3）**：把识别能力转化为操作能力——能从 CONTRIBUTING.md 提取贡献步骤，能从 Issue 模板理解字段含义。Task 3.1 的操作步骤提取和 Task 3.2 的字段分析是互补的：一个练"怎么做"，一个练"为什么这么设计"。
4. **然后做 Short Output（Type 4）**：从输入转向输出——写 Issue 报告（Task 4.1）、写 Release Notes 条目（Task 4.2）、写 PR 描述（Task 4.3）。这三道题覆盖了开发者在 GitHub 上最常写的三种英文文本。
5. **最后做 Reflection（Type 5）**：在学习会话结束后做，培养持续改进的元认知习惯。Task 5.1 适合独自反思，Task 5.2 可以与另一个学习者互相批改来获得不同视角——不同开发者对 PR 描述的"好"可能有不同标准，讨论过程本身就是学习。

### 时间估算

| 任务 | 预计时长 | 类型 |
|------|---------|------|
| Task 1.1 | 5 min 做题 + 3 min 对答案 | 个人 |
| Task 1.2 | 2 min 扫读 + 3 min 对答案 | 个人/配对 |
| Task 1.3 | 3 min 做题 + 3 min 对答案 | 个人 |
| Task 2.1 | 8 min 做题 + 3 min 对答案 | 个人 |
| Task 2.2 | 2 min 做题 + 2 min 对答案 | 个人 |
| Task 3.1 | 6 min 做题 + 3 min 对答案 | 个人 |
| Task 3.2 | 6 min 填表 + 3 min 对答案 | 个人 |
| Task 4.1 | 5 min 写作 + 3 min 自评对照 rubric | 个人 |
| Task 4.2 | 4 min 写作 + 2 min 对照 | 个人 |
| Task 4.3 | 4 min 写作 + 2 min 对照 | 个人 |
| Task 5.1 | 5 min 反思写作 | 个人 |
| Task 5.2 | 8 min 分析写作 + 5 min 讨论（如有同伴） | 个人/配对 |
| **总计** | **约 82-92 min** | |

### 与 Gemini Tutor / Teach Skill 的配合

- **Gemini Tutor 对话学习后**：做 Type 1 + Type 2（刚学完的场景内容还新鲜，识别和分级决策最有效）。Gemini 对话中已经接触过 README/Issue/PR 的实例，此时做标签分类和略读判断是最佳时机。
- **Teach skill 课件自学后**：做 Type 3 + Type 4（课件提供了结构化参考，操作和写作输出有据可查）。Teach skill 的课件本身就包含结构化的文档模板，此时做 CONTRIBUTING.md 步骤提取和 Issue/PR 写作可以直接套用课件中的 pattern。
- **每次学习会话末尾**：做 Type 5（反思和元认知在 learning episode 刚结束时效果最好）。Task 5.2 特别适合在读完几个真实 GitHub 仓库之后做——有了真实的阅读体验，对比分析的层次会更丰富。
- **间隔复习时**：随机抽取 Type 1 中的 3-4 题快速重做（特别是 Task 1.3 的 Issue 类型判定），检查速度和准确率是否提升。Type 2.2 的 30 秒快速决策也适合作为热身练习。
- **实战练习建议**：完成本文件的全部任务后，可以去真实的 GitHub trending 页面找 2-3 个不熟悉的项目，用 Type 2 的策略快速扫读 README，然后对照 Type 3 的框架尝试理解 CONTRIBUTING.md，最后找一个 open issue 尝试理解其结构和关键信息——把 task 中训练的能力迁移到真实 GitHub 仓库上。

### 场景覆盖对照

| GitHub 文档类型 | Type 1 Recognition | Type 2 Triage | Type 3 Operational | Type 4 Output |
|-----------------|-------------------|---------------|--------------------|---------------|
| README | Task 1.1 (#1, #7) | Task 2.1 (P1-P6) | — | — |
| Release Notes | Task 1.2 | Task 2.2 (#4) | — | Task 4.2 |
| Issue | Task 1.3 | Task 2.2 (#3) | Task 3.2 | Task 4.1 |
| Pull Request | — | Task 2.2 (#2) | — | Task 4.3 |
| CONTRIBUTING.md | Task 1.1 (#6) | — | Task 3.1 | — |
| Badges | Task 1.1 (implicit) | Task 2.1 (P1), Task 2.2 (#1) | — | — |
