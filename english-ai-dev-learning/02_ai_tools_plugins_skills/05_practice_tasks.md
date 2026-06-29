# Practice Tasks

Hands-on tasks that turn recognition into usable developer-English skill.

本文件包含 5 种任务类型，每种至少 2 道题。题干和指令用中文撰写，英文素材和输入保持原文。所有客观题附带参考答案，开放题附带评分标准（rubric）。

---

## Type 1: Recognition Tasks（识别任务）

训练对 AI 工具 README/描述文档中关键信息的快速结构识别——不翻译，只分类。

---

### Task 1.1 — 句子标签分类

**题干**：以下 8 个句子均取自真实的 AI 工具 README 或插件描述页面。请为每句话标注其功能类型，从以下 6 个标签中选择：

- **Capability**（能力声明：这个工具能做什么）
- **Requirement**（前置条件：使用前必须满足什么）
- **Limitation**（限制：工具不能做什么、有什么边界）
- **Warning**（警告：使用中需要注意的风险或破坏性操作）
- **Configuration**（配置说明：如何设置参数、环境变量、选项）
- **Example**（示例：展示具体用法）

**注意**：有些句子可能同时带有多种类型的信号，请选择**最主导**的类型。

**时间限制**：4 分钟

---

**English Sentences:**

| # | Sentence | Your Label |
|---|----------|-------------|
| 1 | This plugin automatically generates commit messages based on your staged changes using a local LLM. | |
| 2 | Requires Python 3.10 or later and a running Ollama instance on `localhost:11434`. | |
| 3 | **Important:** This tool will overwrite your existing `.cursorrules` file without prompting. Back up your current configuration before first use. | |
| 4 | Currently only supports OpenAI-compatible APIs. Anthropic and Gemini backends are planned for v0.3. | |
| 5 | Set `CURSOR_REVIEW_MAX_TOKENS=4096` to limit the response length. Default is 2048. | |
| 6 | ```bash cursor-skill install code-review --template=typescript ``` | |
| 7 | The agent can scaffold a new project, run tests, fix lint errors, and generate PR descriptions from your commit history. | |
| 8 | This tool sends your code snippets to a third-party API. Review the privacy policy before enabling it for proprietary projects. | |

---

**Answer Key (参考答案):**

| # | Correct Label | Reasoning（中文简释） |
|---|---------------|----------------------|
| 1 | **Capability** | 描述插件"自动生成 commit message"的核心功能，动词 `generates` 是能力声明。 |
| 2 | **Requirement** | `Requires` 是前置条件信号词，指明 Python 版本和 Ollama 实例是使用前提。 |
| 3 | **Warning** | `**Important:**` + `will overwrite` + `Back up` 是典型的警告三段式：加粗强调 + 破坏性操作 + 补救建议。 |
| 4 | **Limitation** | `Currently only supports` 宣告当前能力边界（仅支持 OpenAI API），`planned for v0.3` 补充未来路线图，是典型的限制说明。 |
| 5 | **Configuration** | `Set ENV_VAR=VALUE` 是配置说明的标准句式，附带默认值信息。即便不熟悉 `CURSOR_REVIEW_MAX_TOKENS`，`Set ...` 和 `Default is` 就足以判定。 |
| 6 | **Example** | 代码块 + `cursor-skill install` 命令，是工具使用示例。即便不熟悉 shell 语法，代码围栏 ` ```bash ` 是视觉锚点。 |
| 7 | **Capability** | `can scaffold ... run ... fix ... generate` —— 四个并列动词罗列 agent 的能力范围，是典型的多能力声明 para。 |
| 8 | **Warning** | `sends your code ... to a third-party API` 指出数据外传风险，`Review the privacy policy` 是安全提醒。这是隐私类警告，非破坏性操作警告。 |

---

### Task 1.2 — 限时扫读 + 结构标注 + 摘要

**题干**：下面是一段约 200 词的 AI 工具 README（虚构）。你有 2 分钟时间完成以下操作：

1. **圈出**（用 `【】` 包裹）所有 section headers（板块标题）。
2. **下划线**（用 `__` 包裹）所有表达限制/约束/条件的关键短语（constraint phrases）。
3. **在下方写出 2 句中文摘要**：这个工具做什么？使用它的关键约束是什么？

---

**English Text (虚构工具: "DocuMentor" — an AI-powered documentation review agent):**

> DocuMentor is an AI agent that reviews your project documentation for consistency, completeness, and readability. It scans markdown files across your repository and flags outdated sections, broken links, and missing API parameters.
>
> ## Prerequisites
>
> You need a GitHub personal access token with `repo` scope. The token must be exported as `DOCUMENTOR_GITHUB_TOKEN` in your shell environment.
>
> ## Quick Start
>
> To run a review on your current project, execute:
> ```
> npx documentor review ./docs --strict
> ```
> The `--strict` flag enables spell-checking and style enforcement in addition to the default consistency checks.
>
> ## Limitations
>
> DocuMentor only analyzes markdown (.md) and text (.txt) files. It does not inspect code comments, JSDoc annotations, or inline documentation within source files. The review is limited to 500 files per run. For larger repositories, split your docs directory into batches.
>
> ## Configuration
>
> Set `DOCUMENTOR_STRICT_LEVEL` to `1` (warn only), `2` (block PR on critical issues), or `3` (block PR on any issue). The default is `1`.

---

**你的答案：**

```
（在此处完成标注和摘要）
```

---

**Answer Key — 标注后文本：**

> DocuMentor is an AI agent that reviews your project documentation for consistency, completeness, and readability. It scans markdown files across your repository and flags outdated sections, broken links, and missing API parameters.
>
> 【## Prerequisites】
>
> You need a GitHub personal access token with `repo` scope. The token __must be exported as `DOCUMENTOR_GITHUB_TOKEN`__ in your shell environment.
>
> 【## Quick Start】
>
> To run a review on your current project, execute:
> ```
> npx documentor review ./docs --strict
> ```
> The `--strict` flag enables spell-checking and style enforcement in addition to the default consistency checks.
>
> 【## Limitations】
>
> DocuMentor __only analyzes markdown (.md) and text (.txt) files__. It __does not inspect__ code comments, JSDoc annotations, or inline documentation within source files. The review __is limited to 500 files per run__. For larger repositories, split your docs directory into batches.
>
> 【## Configuration】
>
> Set `DOCUMENTOR_STRICT_LEVEL` to `1` (warn only), `2` (block PR on critical issues), or `3` (block PR on any issue). The default is `1`.

**标注说明：**
- Section headers：`## Prerequisites`, `## Quick Start`, `## Limitations`, `## Configuration`（以 `##` 开头，大写/标题大小写，构成 README 的骨架结构）
- Constraint phrases：`must be exported as`（强制性要求）、`only analyzes`（范围限制）、`does not inspect`（能力否定）、`is limited to 500 files`（数量限制）——这些短语合并表达了工具的约束边界。

**参考答案 — 2 句中文摘要：**

> DocuMentor 是一个自动审查项目文档（markdown/txt）的 AI agent，检查一致性、完整性和可读性。使用它需要 GitHub token，且只支持 .md 和 .txt 文件，单次最多审查 500 个文件。

---

## Type 2: Translation Triage Tasks（翻译分级决策）

训练快速判断"这段英文需要深翻、略读、还是直接跳过"的能力——这是开发者日常中最省时的技能。

---

### Task 2.1 — 段落分级标注

**题干**：下面是一段约 300 词的 AI 工具完整描述（虚构工具 "PromptVault"）。请为每一段标注翻译策略，从以下 3 个级别中选择：

- **Must translate（必须精翻）**：这段包含使用工具的关键信息，误解会导致操作失败或安全问题。
- **Skim（略读抓结构）**：这段有信息，但只需理解大意即可，无需逐句翻译。
- **Ignore（安全跳过）**：这段是营销性语言、重复信息、或与你当前任务无关的内容。

对每个选择，用 1-2 句中文解释你的判断理由。

---

**English Text: PromptVault — Prompt Management CLI**

> **[P1]** PromptVault is the ultimate solution for modern AI engineers who demand precision, efficiency, and seamless collaboration in their prompt engineering workflow. Built by a team of passionate developers who believe that prompt management should be as elegant as the prompts themselves, PromptVault brings enterprise-grade reliability to your terminal.
>
> **[P2]** PromptVault stores, versions, and shares your LLM prompts across your team. It syncs with GitHub repositories and automatically resolves merge conflicts when two team members edit the same prompt template. You can tag prompts by model family (e.g., `gpt-4`, `claude-3`, `gemini-2`) and search across your entire prompt library using fuzzy matching.
>
> **[P3]** To install, clone the repository and run the setup script:
> ```bash
> git clone https://github.com/promptvault/promptvault.git
> cd promptvault && ./setup.sh
> ```
> The setup script creates a `~/.promptvault` directory and initializes a local SQLite database. You will be prompted for your GitHub credentials during setup if you enable team sync.
>
> **[P4]** **Security Note:** PromptVault encrypts prompts at rest using AES-256, but prompt content is transmitted in plaintext during GitHub sync. Do not store API keys or secrets in your prompt templates. Use environment variable substitution (`${ENV_VAR}`) instead.
>
> **[P5]** PromptVault is proudly built with Rust and React, leveraging the latest advancements in systems programming and component-based architecture to deliver a blazingly fast experience. We love our community of over 2,000 GitHub stars and counting!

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
| P1 | **Ignore** | 纯营销语言——`ultimate solution`、`passionate developers`、`enterprise-grade` 等修饰词都是信号。不包含任何工具的实际功能、安装方式或限制条件。安全跳过，不损失任何操作信息。 |
| P2 | **Must translate** | 这一段是功能核心——告诉你 PromptVault 能做什么（store/version/share prompts、sync with GitHub、resolve merge conflicts、tag by model family、fuzzy search）。这是决定"要不要用这个工具"的关键信息。 |
| P3 | **Must translate** | 安装步骤——`git clone` 和 `./setup.sh` 是必须精确执行的操作。路径 `~/.promptvault` 和数据库类型 `SQLite` 是配置和排错时需要的关键信息。命令必须逐字理解。 |
| P4 | **Must translate** | 安全警告——`Do not store API keys` 如果忽略会导致安全风险（API key 泄露）。`transmitted in plaintext` 和 `Use environment variable substitution` 是不可跳过的约束条件。警告类内容永远是 Must translate。 |
| P5 | **Ignore** | 再次营销+社区展示——`blazingly fast`、`proudly built with`、`2,000 GitHub stars` 不包含任何操作、配置或限制信息。技术栈（Rust + React）对使用工具没有影响，可以跳过。 |

---

### Task 2.2 — 30 秒快速决策

**题干**：假设你正在浏览一个 AI 插件的 README，但你只有 30 秒时间快速定位关键信息。对于以下 5 句话，请快速判断：**应该仔细读（Read carefully）还是跳过（Skip）？** 每题用 1 句中文解释判断依据。

**时间限制**：2 分钟

---

| # | Sentence | Decision | Reasoning |
|---|----------|----------|-----------|
| 1 | We'd like to thank our amazing beta testers — @alice, @bob, @carol, and 23 others who provided invaluable feedback during early development. | | |
| 2 | This skill requires a valid Anthropic API key set as `ANTHROPIC_API_KEY` in your environment. | | |
| 3 | This tool is designed for local development workflows and is not suitable for production CI/CD pipelines where sandboxing guarantees are required. | | |
| 4 | We started this project in March 2024 after struggling with existing solutions that didn't quite fit our team's unique workflow requirements. | | |
| 5 | Run `mcp-server --validate-config` before starting the server; an invalid config will cause silent failures that are difficult to debug. | | |

---

**Answer Key（参考答案）:**

| # | Decision | Reasoning |
|---|----------|-----------|
| 1 | **Skip** | 感谢名单——`thank our amazing beta testers` + 人名列表是社交/社区内容。不包含任何操作信息、配置要求或限制说明。 |
| 2 | **Read carefully** | 前置条件——`Requires` + 环境变量名 `ANTHROPIC_API_KEY` 是使用工具的必要条件。缺了这个 API key，工具可能根本无法运行。 |
| 3 | **Read carefully** | 场景限制——`not suitable for production CI/CD pipelines` 明确告知工具的适用边界。如果在生产环境误用，可能有安全或稳定性后果。`where sandboxing guarantees are required` 给出了具体的判断标准。 |
| 4 | **Skip** | 项目背景故事——`We started this project in March 2024` + `struggling with existing solutions` 是叙事性内容。不提供功能信息、不告知限制、不影响使用决策。如果正在评估工具是否成熟，这个信息可能有用；但 30 秒快速扫读下优先级最低。 |
| 5 | **Read carefully** | 操作警告——`--validate-config` 是必须执行的预检步骤，`silent failures that are difficult to debug` 说明了跳过的后果。这类"做 A，否则 B 会很难排查"的句式（if-not-then-pain）在操作英语中优先级最高。 |

---

## Type 3: Operational Tasks（操作任务）

训练从英文操作说明中提取精确的指令序列——能否在不查词典的情况下执行正确的操作。

---

### Task 3.1 — 安装指南 → 操作步骤

**题干**：阅读下面的虚构 AI 插件安装指南（约 150 词），然后写出你会依次执行的每一步操作（键入什么命令、点击什么、修改什么文件）。用中文描述操作，但命令和配置值保持英文。

---

**English Instructions:**

> ## Installing the CodeLens AI Plugin
>
> CodeLens is a VS Code extension that adds AI-powered code explanations inline. To install it, open VS Code's Extensions panel by pressing `Cmd+Shift+X` on macOS (or `Ctrl+Shift+X` on Windows/Linux). Search for "CodeLens AI" and click the **Install** button next to the entry published by "codelens-team".
>
> After installation, open your VS Code settings (`Cmd+,`) and add the following line to your `settings.json`:
> ```json
> "codelens.backend": "openai"
> ```
>
> Next, create a `.env` file in your project root and add your OpenAI API key:
> ```
> CODELENS_OPENAI_KEY=sk-your-key-here
> ```
>
> Reload the VS Code window by opening the Command Palette (`Cmd+Shift+P`) and running the `Developer: Reload Window` command. Once reloaded, open any `.py` or `.ts` file — you should see CodeLens annotations appear above each function definition.
>
> If the annotations don't appear, check the Output panel (`View` → `Output`) and select "CodeLens" from the dropdown. This will show any authentication or configuration errors.

---

**你的答案：**

```
步骤 1:
步骤 2:
步骤 3:
步骤 4:
步骤 5:
步骤 6（如果遇到问题）:
```

---

**Model Answer（参考答案）:**

```
步骤 1: 在 VS Code 中按 Cmd+Shift+X（macOS）或 Ctrl+Shift+X（Windows/Linux）打开 Extensions 面板。
步骤 2: 搜索 "CodeLens AI"，找到发布者为 "codelens-team" 的条目，点击 Install。
步骤 3: 按 Cmd+, 打开设置，在 settings.json 中添加 "codelens.backend": "openai"。
步骤 4: 在项目根目录创建 .env 文件，写入 CODELENS_OPENAI_KEY=sk-your-key-here（替换为实际 API key）。
步骤 5: 按 Cmd+Shift+P 打开 Command Palette，运行 Developer: Reload Window，重载后打开任意 .py 或 .ts 文件查看效果。
步骤 6（如果遇到问题）: 检查 Output 面板：View → Output → 下拉选择 "CodeLens"，查看认证或配置错误信息。
```

**评分关键点：**
- 步骤 3 和步骤 4 的顺序不可颠倒（先配 backend，再设 key，虽然实际可能无关，但跟随原文顺序是最安全的操作习惯）
- `sk-your-key-here` 必须被识别为占位符，学习者应注明"替换为实际 key"
- 步骤 6 是故障排除步骤，不是必须执行的——标注了"如果遇到问题"即为正确

---

### Task 3.2 — 配置项提取与表格化

**题干**：下面是虚构工具 "AgentForge" 的配置章节。阅读后填写下面的表格：提取每个环境变量的名称、是否必须设置、它控制什么行为、合法值是什么。

---

**English Text:**

> ## Environment Variables
>
> AgentForge uses the following environment variables to control agent behavior. All variables are optional unless marked **Required**.
>
> `AGENTFORGE_MODEL` (**Required**)
> The LLM model to use for all agent operations. Must be a model identifier supported by your backend provider. Example: `gpt-4o`, `claude-sonnet-4-20250514`, `gemini-2.5-pro`.
>
> `AGENTFORGE_MAX_STEPS`
> The maximum number of reasoning steps an agent can take before it must produce a final answer. Defaults to 20. Set to 0 to disable the step limit (not recommended for production).
>
> `AGENTFORGE_LOG_LEVEL`
> Controls the verbosity of agent logs. Accepted values: `debug`, `info`, `warn`, `error`. Default: `info`.
>
> `AGENTFORGE_SANDBOX`
> Enable or disable sandboxed execution for code-writing agents. Set to `true` to prevent agents from writing to disk outside the project directory. Set to `false` to allow unrestricted file access. Default: `true`.
>
> `AGENTFORGE_TIMEOUT_SECONDS`
> How long to wait (in seconds) for a single agent step to complete before aborting. Must be an integer between 5 and 300. Default: 60.

---

**你的答案：**

| Variable Name | Required? | What It Controls | Valid Values |
|---------------|-----------|------------------|--------------|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

---

**Answer Key（参考答案）:**

| Variable Name | Required? | What It Controls | Valid Values |
|---------------|-----------|------------------|--------------|
| `AGENTFORGE_MODEL` | Yes | 指定 agent 使用的 LLM 模型 | 任何后端支持的 model identifier（如 `gpt-4o`, `claude-sonnet-4-20250514`, `gemini-2.5-pro`） |
| `AGENTFORGE_MAX_STEPS` | No | agent 在必须给出最终答案前的最大推理步数 | 整数 ≥ 0；0 = 无限制；默认 20 |
| `AGENTFORGE_LOG_LEVEL` | No | 控制 agent 日志的详细程度 | `debug`, `info`, `warn`, `error`；默认 `info` |
| `AGENTFORGE_SANDBOX` | No | 启用/禁用代码 agent 的沙盒执行（控制文件写入权限） | `true`（仅允许项目目录内写入）或 `false`（无限制）；默认 `true` |
| `AGENTFORGE_TIMEOUT_SECONDS` | No | 单个 agent 步骤的超时时间（秒），超时后中止 | 5–300 的整数；默认 60 |

**评分关键点：**
- `AGENTFORGE_MODEL` 必须标注为 Required（原文用 `**Required**` 明确标注，这是唯一一个）
- `AGENTFORGE_MAX_STEPS` 的合法值不能只写 `integer`——必须包含 `0 = 无限制` 这个特殊语义
- `AGENTFORGE_SANDBOX` 的控制列不能只写 `启用/禁用沙盒`，必须说明 `true` 和 `false` 分别对应什么行为
- `AGENTFORGE_TIMEOUT_SECONDS` 如未标注 `5-300` 的范围限制则为不完整

---

## Type 4: Short English Output Tasks（短英文输出）

训练从中文需求出发，写出最小可用英文描述——3-4 句功能描述、限制声明、Issue 评论。

---

### Task 4.1 — 功能描述（Capability Description）

**题干**：假设你开发了一个叫 "TestHound" 的 AI 测试工具。它的功能如下（中文描述）：

> TestHound 是一个 CLI 工具，当你用自然语言描述一个功能时，它自动生成对应的单元测试代码。它通过分析你的项目代码结构来确定应该使用什么测试框架。目前支持 Jest（JavaScript/TypeScript）和 pytest（Python）。它可以将生成的测试代码直接插入到项目中对应的测试文件中。

请用 3-4 句英文为 TestHound 写一段 capability description。要求：

1. 面向开发者，简洁直白，不使用营销语言。
2. 包含以下语块至少 2 个（可参考 `04_must_memorize.md` 中的 chunks，允许适度变形）：
   - `automatically generates ... based on ...`
   - `analyzes [something] to determine [something]`
   - `embeds [something] directly into [something]`
   - `supports [Framework A] and [Framework B]`
3. 不要逐字翻译中文——用开发者 README 的自然句式。

---

**你的答案：**

```
（3-4 句英文）
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **信息完整性** | 覆盖全部 4 个信息点：自述身份（CLI tool）/核心功能（自然语言→测试代码）/框架检测机制/支持范围和插入方式 | 覆盖 3 个信息点 | 覆盖 1-2 个信息点 | 未传达工具的基本用途 |
| **语块使用** | 自然嵌入至少 2 个指定 chunk，无生硬拼接 | 使用至少 1 个指定 chunk，有轻微拼凑感 | 未使用指定 chunk | 中文直译痕迹明显 |
| **开发者风格** | 句式简洁、无修饰词、符合 README 英语的特征（主动语态、动作动词前置） | 基本简洁，偶有冗余词 | 有明显口语化或营销化表述 | 不可读或高度误导 |

**Model Answer（参考示例）:**

> TestHound is a CLI tool that automatically generates unit tests from natural-language feature descriptions. It analyzes your project structure to determine which test framework to use, currently supporting Jest for JavaScript/TypeScript and pytest for Python. Generated tests are embedded directly into the corresponding test files in your project.

**语块使用说明**：
- `automatically generates ... from ...`（变形自 `automatically generates ... based on ...`，`from` 更贴合"从自然语言描述"的语义）
- `analyzes ... to determine ...`
- `embedded directly into`

---

### Task 4.2 — 限制声明（Limitations Section）

**题干**：TestHound 有以下限制（中文描述）：

> TestHound 目前无法为异步函数（async/await）生成测试。它只能为纯函数和有明确输入输出的同步方法生成测试。此外，TestHound 假设你的测试文件遵循项目框架的标准命名约定（如 `*.test.ts` 或 `test_*.py`），如果你使用了非标准命名，工具无法找到对应的测试文件。

请为 TestHound 的 README 写一段 2 句英文的 Limitations section。要求：

1. 第一句聚焦功能边界（不能做什么）。
2. 第二句聚焦使用约束（用户必须满足什么条件）。

---

**你的答案：**

```
（2 句英文）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **句 1 功能边界** | 精确说明不支持的类型（async functions），并给出支持范围的正面描述（pure functions, synchronous methods） | 只说明不支持什么，未提及支持范围 | 模糊或误导（如只说 `doesn't support all types`） |
| **句 2 使用约束** | 明确指出命名约定的条件，用具体示例说明（`*.test.ts`, `test_*.py`） | 提到命名约定但未给出示例 | 只说"需要标准命名"，信息密度不足 |
| **语言质量** | 无语法错误，使用 `currently`、`assumes`、`cannot locate` 等准确的限制性表达 | 1-2 处小错误不影响理解 | 语法错误影响可读性 |

**Model Answer（参考示例）:**

> TestHound cannot yet generate tests for async functions — it is designed for pure functions and synchronous methods with clear inputs and outputs. Additionally, TestHound assumes your test files follow standard naming conventions for your framework (e.g., `*.test.ts` or `test_*.py`); the tool cannot locate test files with non-standard naming.

**句式分析：**
- `cannot yet` — 比 `does not support` 更柔和，暗示未来可能支持，是 limitation 而非 permanent inability
- `it is designed for` — 正面说明设计意图，比单纯说"不能"更专业
- `assumes` — 引出前置假设，是约束说明的标准动词
- `; the tool cannot locate` — 分号连接条件-后果，是 developer docs 中常见的因果表达

---

### Task 4.3 — Issue 评论（GitHub Issue Comment）

**题干**：你在使用一个叫 "SkillSync" 的 AI 工具时遇到了以下问题。请用 1-2 句英文写一条 GitHub Issue 评论，描述你遇到的问题。

**中文问题描述：**

> 我按照 README 的步骤安装了 SkillSync v0.7.2，Python 3.11 环境。但是运行 `skillsync init` 时报错 `ModuleNotFoundError: No module named 'yaml'`。我已经确认 PyYAML 已安装（`pip list` 能看到），但是报错仍然出现。可能是 v0.7.2 的依赖声明有问题？

**要求：**
- 用英文写，面向开源项目维护者。
- 包含版本号、环境、命令、错误信息。
- 不要写"你好""谢谢"等寒暄——Issue 评论直接进入主题。

---

**你的答案：**

```
（1-2 句英文）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **信息密度** | 一句话内覆盖：版本/环境/命令/错误/已尝试的排查/推测 | 覆盖 3-4 个要素 | 只覆盖 1-2 个要素 |
| **Issue 风格** | 无寒暄、直接陈述事实、使用 `I'm seeing`/`I've confirmed`/`It seems` 等惯用表达 | 基本直接但略啰嗦 | 包含中文直译的社交用语 |
| **可操作性** | 维护者可以根据评论复现问题（版本号、命令、错误信息都在） | 维护者大概知道问题但没有足够细节 | 维护者无法复现 |

**Model Answer（参考示例）:**

> After installing SkillSync v0.7.2 on Python 3.11, `skillsync init` fails with `ModuleNotFoundError: No module named 'yaml'` even though PyYAML is installed (`pip list` confirms it). It seems the dependency declaration in v0.7.2 may be incorrect.
>
> — 或更紧凑的版本 —
>
> `skillsync init` on v0.7.2 / Python 3.11 throws `ModuleNotFoundError: No module named 'yaml'` despite PyYAML being installed — could be a packaging issue in this release.

**句式分析：**
- `After installing X on Y, Z fails with E` — 环境 + 版本 + 命令 + 错误，一句搞定
- `even though / despite ... being installed` — 说明已经排查过
- `It seems / could be` — 提出推测但不用 `It must be`（不确定时保持推测语气，这是开源交流的惯例）
- 紧凑版用破折号替代从句——Issue 评论多用简洁结构而非复杂从句

---

## Type 5: Reflection / Self-Explanation Tasks（反思与自我解释）

训练元认知能力——不仅会用英语操作，还要能分析自己"看懂了吗""漏掉了什么""下次怎么改进"。

---

### Task 5.1 — 学习过程反思

**题干**：在完成一次 Tutoring 会话后（无论是 Gemini 对话学习还是 Teach skill 课件自学），请用中文完成以下反思。不需要对每个问题长篇大论，每个回答 1-3 句即可。

**反思问题：**

```
1. 本次学习中最清晰的 1 个 pattern（识别模式）是什么？
   例如：Warning 段的 XML 结构（加粗 + 破坏性动词 + 补救方案）、
   Configuration 段的 KEY=VALUE+DEFAULT 模板、Limitations 段的
   "currently/only/not yet" 句式等。

2. 本次学习中你漏识别的 1-2 个 chunk 是什么？当时为什么会漏掉？
   例如：把 "depends on" 当成了普通表述而没识别为 Requirement 信号、
   把 "in addition to" 后面的内容当成主要功能而非附加功能等。

3. 下次阅读 AI 工具 README 时，你会改变哪 1 个具体的阅读习惯？
   例如：先扫 Prerequisites 和 Limitations 再决定要不要继续读、
   跳过所有感叹号和 "ultimate solution" 类表述、
   在 Installation 段逐字读而在 Feature list 只扫动词等。
```

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Pattern 识别** | 命名了一个具体的结构模式，能描述其特征和出现场景 | Pattern 描述大致正确但不够精确 | 只说"记住了一些单词"或"学会了语法" |
| **Chunk 漏识分析** | 说出具体漏掉的 chunk 并分析了漏掉的原因（如"因为前文在讲功能，所以我把条件当成了功能描述"） | 说出了漏掉的内容但原因模糊 | 没说漏掉了什么，或归因于"词汇量不够" |
| **习惯改进** | 提出了具体的、可执行的阅读策略改变（如"先读 X 再读 Y"），而非泛泛的"多读多练" | 有改进意愿但策略不够具体 | 未提出可执行的改进 |

**Model Answer（参考示例，仅展示结构，不作为标准答案）:**

```
1. 最清晰的 pattern：Limitations 段几乎总是 "only/does not/limited to" 三件套，
   而且局限声明后面通常会跟一个 workaround（"For larger repos, split into batches"）。
   现在我一眼扫过去就能定位 Limitations 段。

2. 漏掉的 chunk：在 Prerequisites 段里把 "must be exported as ENV_VAR" 当成了普通的配置说明，
   没有意识到 "must" 是强制条件的信号。当时的思维是"环境变量嘛，知道就行"，
   但后来发现如果没有 export 这个 token，工具确实跑不起来。所以不是"知道就行"，
   是"必须做"。

3. 下次的改变：先扫一眼 README 里有没有 Security Note 或 Warning 段——
   如果有，先读那一段再读功能描述。因为安全问题比功能列表更重要。
```

---

### Task 5.2 — 结构对比与改进分析

**题干**：下面是两个 AI 工具描述版本（虚构工具 "MetaSkill"）。版本 A 是结构清晰的描述，版本 B 是结构混乱的描述。请阅读两者后，用中文回答以下问题：

```
1. 版本 B 比版本 A 差在哪里？从信息组织、信号词使用、开发者友好度三个角度分析。
2. 如果你来改进版本 B，你会做哪 3 个具体的改动？请按优先级排序。
```

---

**Version A（结构清晰）:**

> ## MetaSkill
>
> MetaSkill manages your Claude Code custom slash commands, enabling you to share, version, and sync skills across projects.
>
> ### Prerequisites
>
> Requires Claude Code v2.0+ and Node.js 18 or later.
>
> ### Installation
>
> ```bash
> npm install -g metaskill
> metaskill init
> ```
>
> ### Key Features
>
> - **Skill sharing**: Push and pull skills between your local `.claude/skills/` and a remote registry.
> - **Versioning**: Each skill tracks its own version, and MetaSkill warns you when a local skill is out of sync with the registry.
> - **Team sync**: Share a skill across your team by linking it to a shared GitHub repo.
>
> ### Limitations
>
> MetaSkill does not sync skill execution logs or session history. It only manages the skill definition files (`.md`). Remote registry access requires an API token — free tier limited to 10 skills.
>
> ### Quick Start
>
> To share your first skill:
> ```
> metaskill publish ./my-skill --name "code-reviewer"
> ```
> Your teammates can then install it with:
> ```
> metaskill pull code-reviewer
> ```

---

**Version B（结构混乱）:**

> MetaSkill is awesome! It helps you manage your skills. We all know how annoying it is when you have different versions of skills floating around. You need Node.js. It's really powerful and can do a lot of cool things. To install, run `npm install -g metaskill` and `metaskill init`. Oh, and you also need Claude Code v2.0+. There's a free tier but it only lets you have 10 skills. You can share skills with your team — just push and pull them. Also, it doesn't sync logs or history, only the `.md` files. To publish a skill, use `metaskill publish ./my-skill --name "code-reviewer"`. Your team can pull it with `metaskill pull code-reviewer`. Did we mention it tracks versions too? It warns you when things are out of sync. You'll need an API token for the remote registry.

---

**你的答案：**

```
1. 版本 B 的问题分析：
   - 信息组织：
   - 信号词使用：
   - 开发者友好度：

2. 改进版本 B 的 3 个具体改动（按优先级排序）：
   - 改动 1：
   - 改动 2：
   - 改动 3：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **信息组织分析** | 指出版本 B 缺少 section headers、前置条件散落各处、限制混在功能描述中等具体问题 | 大致指出结构混乱，但未具体到信号词 | 只说"B 很乱" | 未区分两者差异 |
| **信号词分析** | 指出版本 B 缺失 `Prerequisites`、`Limitations` 等 section header，缺少 `Requires`、`does not` 等信号词 | 指出部分信号词问题 | 未提及信号词 | 未进行信号词分析 |
| **改进建议** | 3 个具体可执行的改动，按合理优先级排序，且改动彼此不重叠 | 3 个改动但优先级或不具体 | 1-2 个模糊改动 | 无实质建议 |

**Model Answer（参考示例）:**

```
1. 版本 B 的问题分析：

   - 信息组织：
     版本 B 将前置条件（Node.js, Claude Code v2.0+）与功能描述、安装命令、限制条件混在同一段中，
     没有按照 Prerequisites → Installation → Features → Limitations → Quick Start 的逻辑分层。
     开发者无法在 5 秒内定位到自己需要的信息类型。

   - 信号词使用：
     版本 B 缺少 section headers（## Prerequisites, ## Limitations 等），导致扫描时没有视觉锚点。
     关键信号词被弱化——"need" 替代了 "Requires"、"only lets you have 10 skills" 替代了
     "limited to 10 skills"、"doesn't sync" 出现在了叙述流中而非独立的 Limitations header 下。

   - 开发者友好度：
     版本 B 的营销感叹号（"is awesome!"、"really powerful"、"cool things"）稀释了信息密度。
     功能描述被"Did we mention..."等口语打断，不符合开发者 README 的冷静直给风格。
     开发者需要的信息（我能用吗？怎么装？有什么坑？）被噪音压到了段落各处，检索成本极高。

2. 改进版本 B 的 3 个具体改动（按优先级排序）：

   - 改动 1（最高优先）：添加 section headers —— Prerequisites、Installation、Features、Limitations。
     这是成本最低但收益最大的改动，让文档立刻变成可扫描的结构。

   - 改动 2：删除所有营销/口语内容 —— "is awesome!"、"really powerful"、"Did we mention" 全部去掉。
     替换为简单的主动语态声明（"MetaSkill manages...", "MetaSkill supports..."）。

   - 改动 3：将散落的条件和约束集中到专门的 sections —— 前置条件移入 Prerequisites，
     10-skill 限制和 .md-only 限制移入 Limitations，API token 要求放在 Prerequisites 和
     Limitations 中分别提及。
```

---

## 任务使用指南

### 建议使用顺序

1. **先做 Recognition（Type 1）**：建立对 AI 工具文档结构信号词的快速识别能力。Task 1.1 适合检查后立即对答案，Task 1.2 的标注可以和同伴对比讨论。
2. **再做 Translation Triage（Type 2）**：在有结构识别基础后训练翻译决策——不是所有英文都值得逐句翻译，省时间的核心能力。
3. **接着做 Operational（Type 3）**：把识别能力转化为操作能力——能在不看翻译的情况下执行安装和配置。
4. **然后做 Short Output（Type 4）**：从输入转向输出——写短功能描述、限制声明、Issue 评论。这是从"看懂"到"能用"的关键一步。
5. **最后做 Reflection（Type 5）**：在学习会话结束后做，培养持续改进的元认知习惯。Task 5.2 可以与另一个学习者互相批改来获得不同视角。

### 时间估算

| 任务 | 预计时长 | 类型 |
|------|---------|------|
| Task 1.1 | 4 min 做题 + 3 min 对答案 | 个人 |
| Task 1.2 | 2 min 扫读 + 3 min 对答案 | 个人/配对 |
| Task 2.1 | 8 min 做题 + 3 min 对答案 | 个人 |
| Task 2.2 | 2 min 做题 + 2 min 对答案 | 个人 |
| Task 3.1 | 5 min 做题 + 2 min 对答案 | 个人 |
| Task 3.2 | 6 min 填表 + 3 min 对答案 | 个人 |
| Task 4.1 | 5 min 写作 + 3 min 自评对照 rubric | 个人 |
| Task 4.2 | 3 min 写作 + 2 min 对照 | 个人 |
| Task 4.3 | 3 min 写作 + 2 min 对照 | 个人 |
| Task 5.1 | 5 min 反思写作 | 个人 |
| Task 5.2 | 8 min 分析写作 + 5 min 讨论（如有同伴） | 个人/配对 |
| **总计** | **约 68-78 min** | |

### 与 Gemini Tutor / Teach Skill 的配合

- **Gemini 对话学习后**：做 Type 1 + Type 2（刚学完的场景内容还新鲜，识别和分级决策最有效）
- **Teach skill 课件自学后**：做 Type 3 + Type 4（课件提供了结构化参考，操作和写作输出有据可查）
- **每次学习会话末尾**：做 Type 5（反思和元认知在 learning episode 刚结束时效果最好）
- **间隔复习时**：随机抽取 Type 1 + Type 2 中的 2-3 题快速重做，检查速度和准确率是否提升
