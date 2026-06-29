# Milestone 2: CLI, Docs, and Prompting — Integrated Assessment

**覆盖范围**：Scenario 03 (CLI/Config/Errors) + Scenario 04 (Documentation Navigation) + Scenario 05 (Simple English Prompting)

**时间限制**：30-35 分钟

**及格线**：70%（20 题中答对 14 题以上）

---

## 考试说明

本里程碑测试旨在检验你在三个场景中积累的**综合阅读-输出能力**，而非孤立的知识点回忆。你将面对真实的开发者英语材料——CLI 帮助文本、配置文件注释、报错信息、文档导航结构、API 参考表格——以及需要你判断和输出的提示词与英文短回复。

- **题目语言**：所有考试材料、选项和英文输出题均使用英语（因为这就是你实际工作中要面对的语言）。
- **指令语言**：题目说明和答案解析使用中文（确保你准确理解题目要求）。
- **评分方式**：选择题/判断题每题 1 分；英文输出题按评分标准给 0-1 分。满分 20 分。
- **参考资料**：本考试为**闭卷**。请勿查阅笔记、文档或使用翻译工具。

---

## Section A: CLI & Config Comprehension（6 题）

*本部分考察你阅读 CLI 帮助信息、配置文件注释和报错信息的能力。*

---

### A1. (Multiple Choice)

You run `docker build --help` and see the following excerpt:

```
Usage:  docker build [OPTIONS] PATH | URL | -

Options:
      --build-arg list      Set build-time variables
  -f, --file string         Name of the Dockerfile (Default is 'PATH/Dockerfile')
      --no-cache             Do not use cache when building the image
      --platform string      Set target platform for build
  -t, --tag list             Name and optionally a tag in the 'name:tag' format
      --target string        Set the target build stage to build
```

Which of the following is a **required** argument (not an option)?

A. `--file`
B. `--tag`
C. `PATH`
D. `--platform`

---

### A2. (Multiple Choice)

You find this comment in a `tsconfig.json` file:

```jsonc
{
  "compilerOptions": {
    // "strict": true,
    // Enables all strict type-checking options.
    // Equivalent to enabling strictNullChecks, strict bind-call-apply,
    // strictFunctionTypes, strictPropertyInitialization, noImplicitAny,
    // noImplicitThis, alwaysStrict, and useUnknownInCatchVariables.
    // If you experience too many type errors during migration from JavaScript,
    // start with "noImplicitAny": true instead and gradually enable others.
  }
}
```

According to the comment, what is the recommended approach if `strict: true` causes overwhelming errors during a JavaScript-to-TypeScript migration?

A. Set `strict` to `false` and never enable it again.
B. Remove all compiler options and start over.
C. Begin with `noImplicitAny: true` and incrementally enable other strict checks.
D. Switch back to JavaScript and abandon the migration.

---

### A3. (Multiple Choice)

You run `git push origin main` and receive:

```
 ! [rejected]        main -> main (non-fast-forward)
error: failed to push some refs to 'git@github.com:team/project.git'
hint: Updates were rejected because the remote contains work that you do
hint: not have locally. This is usually caused by another user pushing to
hint: the same ref. You may want to first integrate the remote changes
hint: (e.g., 'git pull ...') before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

What is the **root cause** of this error?

A. Your local branch is named incorrectly.
B. You do not have write permission to the remote repository.
C. The remote branch has commits that your local branch does not contain.
D. The `git push` command syntax you used is invalid.

---

### A4. (Multiple Choice)

You are configuring a CI pipeline and encounter this YAML comment:

```yaml
# trigger:
#   Define which events cause this pipeline to run.
#   Valid values for `on`: "push", "pull_request", "schedule", "workflow_dispatch".
#   `branches` accepts glob patterns (e.g., "feature/*", "release/**").
#   If `branches` is omitted, the trigger fires on ALL branches — be cautious
#   with `on: push` without `branches` filtering on repos with many contributors.
```

A teammate proposes the following configuration:

```yaml
trigger:
  on: push
  branches: "main"
```

What is the problem with this configuration?

A. `branches` is not a valid field for `trigger`.
B. `branches` should be a list, not a plain string — the glob pattern won't be recognized.
C. `on: push` is not one of the valid values listed.
D. There is no problem; the configuration is valid as written.

---

### A5. (Multiple Choice)

You run `npm install` and see:

```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
npm ERR!
npm ERR! While resolving: my-app@1.0.0
npm ERR! Found: react@18.2.0
npm ERR! node_modules/react
npm ERR!   react@"^18.0.0" from the root project
npm ERR!
npm ERR! Could not resolve dependency:
npm ERR! peer react@"^17.0.0" from third-party-lib@2.3.1
npm ERR! node_modules/third-party-lib
npm ERR!   third-party-lib@"^2.3.0" from the root project
npm ERR!
npm ERR! Fix the upstream dependency conflict, or retry
npm ERR! this command with --force or --legacy-peer-deps
```

Based on the error message, which statement best describes the conflict?

A. `react` is not installed in the project at all.
B. The project requires `react@17` but `react@18` was installed instead.
C. `third-party-lib` expects `react@^17.0.0`, but the project uses `react@^18.0.0`.
D. `npm` itself needs to be upgraded before resolving the dependency tree.

---

### A6. (Multiple Choice)

A Python script outputs:

```
Traceback (most recent call last):
  File "/app/process.py", line 42, in transform
    result = _normalize(payload, encoding=config.ENCODING)
                              ^^^^^^^^^^^^^^^^^
AttributeError: 'AppConfig' object has no attribute 'ENCODING'
```

Where should you look first to fix this bug?

A. Add a `try/except` block around the call on line 42.
B. Check whether the `AppConfig` class definition includes an `ENCODING` attribute, or whether it was renamed/removed.
C. Rewrite the `_normalize` function to not require an `encoding` parameter.
D. Reinstall Python and all packages.

---

## Section B: Documentation Navigation（5 题）

*本部分考察你在文档中高效定位信息、区分 Tutorial 和 Reference 内容的能力。*

---

### B1. (Multiple Choice)

You are reading the React documentation and see this sidebar structure:

```
GETTING STARTED
  Quick Start
  Installation
  Thinking in React
  Tutorial: Tic-Tac-Toe

LEARN REACT
  Describing the UI
  Adding Interactivity
  Managing State
  Escape Hatches

API REFERENCE
  Hooks
    useState
    useEffect
    useContext
    useRef
  Components
    <Fragment>
    <Suspense>
    <Profiler>
```

You need to understand **the exact parameters and return value** of `useEffect`. Which section should you navigate to?

A. GETTING STARTED → Quick Start
B. LEARN REACT → Escape Hatches
C. API REFERENCE → Hooks → useEffect
D. LEARN REACT → Adding Interactivity

---

### B2. (Multiple Choice)

You are reading a library's Quickstart guide and encounter this section:

```
## Installation

```bash
npm install @acme/data-pipeline
```

## Quickstart

```js
import { Pipeline, FileSource, ConsoleSink } from '@acme/data-pipeline';

const pipeline = new Pipeline({
  source: new FileSource('./data/input.csv'),
  transforms: [
    (row) => ({ ...row, processed_at: Date.now() }),
  ],
  sink: new ConsoleSink(),
});

await pipeline.run();
```

Now you need to **send output to a PostgreSQL database instead of the console**. Which part of the documentation should you search for next?

A. The Quickstart guide — re-read the installation steps.
B. The API Reference — look for database-related sink classes.
C. The Troubleshooting section.
D. A blog post about the library's design philosophy.

---

### B3. (Multiple Choice)

You find this table in an API Reference page:

```
## Fields

| Field       | Type                  | Required | Default     | Description                                          |
|-------------|-----------------------|----------|-------------|------------------------------------------------------|
| `provider`  | `string`              | Yes      | —           | LLM provider: `"openai"`, `"anthropic"`, `"gemini"`. |
| `model`     | `string`              | Yes      | —           | Model identifier, e.g. `"claude-sonnet-4-20250514"`. |
| `maxTokens` | `number`              | No       | `1024`      | Maximum tokens in the response.                      |
| `retry`     | `object \| boolean`   | No       | `{ max: 3 }` | Retry config. Set to `false` to disable retries.    |
| `region`    | `string`              | No       | `"us-east"` | Cloud region for the provider endpoint.             |
```

Which fields **must** be provided by the developer when configuring this object?

A. `provider`, `model`, and `maxTokens`
B. `provider` and `model` only
C. All five fields shown in the table
D. `provider`, `model`, and `region`

---

### B4. (Multiple Choice)

You are trying to understand a new build tool. You open the docs and see these four pages listed. Which one is **most likely** to give you a step-by-step walkthrough for building your first project?

A. `Architecture Overview` — diagrams of the build pipeline internals.
B. `Getting Started` — a guided tutorial that produces a working output in under 10 minutes.
C. `CLI Reference` — an exhaustive list of every command-line flag with type signatures.
D. `Contribution Guide` — how to set up a development environment for the tool itself.

---

### B5. (Multiple Choice)

A documentation page contains this warning at the top:

```
> ⚠️ This API is experimental and may change in minor version releases.
> For production workloads, use the stable API described in v2/events/publish.
```

You are writing code for a production system. What should you do?

A. Use this experimental API to take advantage of the latest features.
B. Ignore the warning — APIs rarely change in practice.
C. Navigate to `v2/events/publish` and use the stable API instead.
D. Wait for the experimental API to be removed before writing any code.

---

## Section C: Prompt Writing Quality Judgment（5 题）

*本部分考察你对提示词质量的判断能力——识别清晰、结构化提示词与模糊、低质量提示词的差异。*

---

### C1. (Judgment — Pick the better prompt)

Two developers are asking an AI coding assistant to implement a function. Read both prompts and choose the better one.

**Prompt X:**
> "Make a function that processes data."

**Prompt Y:**
> "Write a TypeScript function `parsePricingTiers(raw: string): Tier[]` that takes a JSON string and returns an array of `Tier` objects. Each `Tier` has `{ min: number, max: number, unitPrice: number }`. Throw a `ValidationError` if the input is not valid JSON or if any `min > max`."

Which prompt is better, and why? (Select one)

A. Prompt X is better — it gives the AI more freedom to interpret the task creatively.
B. Prompt Y is better — it specifies the input type, output type, data shape, and error handling.
C. Prompt X is better — it uses simpler language and is easier to read.
D. Both are equally good; the AI will produce the same result either way.

---

### C2. (Judgment — Pick the better prompt)

Two developers are asking an AI to explain an error. Read both:

**Prompt A:**
> "help my code is broken"

**Prompt B:**
> "I'm running Node.js 22 with Express 5. I get `TypeError: Cannot read properties of undefined (reading 'headers')` at `middleware/auth.ts:28`. Here's the function:
> ```ts
> export function requireRole(role: string) {
>   return (req: Request, res: Response) => {   // line 28
>     if (req.user.role !== role) return res.status(403).end();
>   };
> }
> ```
> What's wrong and how do I fix it?"

Which prompt is better, and why?

A. Prompt A is better — it's concise and to the point.
B. Prompt B is better — it includes the runtime environment, the exact error, the file and line number, and the code snippet.
C. Prompt A is better — the AI doesn't need all the extra context to help.
D. Both are equally good; the AI will ask for more info in either case.

---

### C3. (Multiple Choice — Pick the best English prompt)

你用中文构思了一个任务：**"帮我写一个 shell 脚本，把当前目录下所有超过 30 天没修改过的 `.log` 文件自动删除。要求脚本回显每个被删除的文件名，并在没有文件可删时打印一条提示。"**

以下四个英文提示词中，哪一个最有可能让 AI 生成正确且完整的脚本？

A. "Delete old log files."

B. "Script to clean old logs"

C. "Write a bash script that deletes all `.log` files in the current directory that haven't been modified in the last 30 days. For each file deleted, echo the filename. If no files match, print 'No old log files found.' Use `find` with `-mtime`."

D. "I need to remove all log files from my computer. Write a command."

---

### C4. (Judgment — Pick the better prompt)

Two developers want an AI to review their pull request. Read both:

**Prompt P:**
> "Review my PR."

**Prompt Q:**
> "Review this pull request for a React component library. Focus on: (1) accessibility — are all interactive elements keyboard-navigable and have proper ARIA labels? (2) bundle size — are there unnecessary imports that increase the tree-shaken output? (3) prop naming — do the component props follow consistent naming conventions? Flag anything that would break in React 19 strict mode."

Which prompt is better, and why?

A. Prompt P is better — it lets the AI decide what matters most.
B. Prompt Q is better — it defines the review scope with specific criteria and a compatibility concern.
C. Prompt P is better — shorter prompts always produce faster responses.
D. Both are equally good — the AI will do a thorough review regardless.

---

### C5. (Multiple Choice — Diagnose the prompt)

A developer writes the following prompt to an AI:

> "Create a button."

They receive a generic HTML `<button>Click me</button>` but actually needed a Tailwind-styled React component that accepts `variant`, `size`, and `disabled` props. What is the **primary** problem with the original prompt?

A. The prompt is written in English instead of Chinese.
B. The prompt lacks specificity — it does not mention the framework, styling system, expected props, or use case.
C. The AI model being used is too old to generate React components.
D. The word "Create" is ambiguous; the developer should have used "Generate" instead.

---

## Section D: Short Output（4 题）

*本部分要求你用英语写出简短的输出（1-2 句话）。评分标准：语法正确、语境恰当、信息完整。*

---

### D1. GitHub Issue Comment

You are using a CLI tool called `deployctl`. You ran:

```bash
deployctl release --env production --app api-server
```

You received this error:

```
Error: ENOENT: no such file or directory, open '.deploy/config.yaml'
    at Object.openSync (node:fs:578:3)
    at readConfig (/usr/local/lib/deployctl/src/config.ts:67:20)
    at main (/usr/local/lib/deployctl/src/index.ts:12:10)
```

**Task**: Write a 1-2 sentence GitHub issue comment (in English) reporting this error. Include: (a) what command you ran, (b) the error you received.

*(Write your answer below.)*

---

### D2. Documentation Search Query

You are reading the documentation for a Python library called `fastquery`. The docs have a search box. You want to find out **how to configure connection pooling for PostgreSQL connections**. However, the library supports MySQL, PostgreSQL, SQLite, and MongoDB — so the results may include pages for all of them.

**Task**: Write the search query (in English) you would type into the docs search box to get the most relevant results — targeting PostgreSQL connection pooling specifically, not the other databases.

*(Write your answer below.)*

---

### D3. Prompt Instruction

You want to ask an AI to **explain a piece of code to you**, but as your prompt you simply pasted the code. The AI responded with a rewritten version of the code instead of an explanation.

**Task**: Write a one-sentence prompt instruction (in English) to prepend before the code snippet so the AI explains it rather than rewriting it.

*(Write your answer below.)*

---

### D4. Error Help Prompt

You are working on a Go project and see this compilation error:

```
./service/user.go:34:5: cannot use userService (variable of type *UserService) as Service value in return statement: *UserService does not implement Service (missing method ValidateToken)
```

**Task**: Write a one-sentence prompt (in English) that you would send to an AI to get help understanding and fixing this error. Include the key details from the error message.

*(Write your answer below.)*

---

## STOP HERE

**请在完成所有题目后再查看答案部分。**

---

---

---

---

---

---

---

---

## 答案与解析

---

### Section A: CLI & Config Comprehension — 答案解析

**A1. 答案：C — `PATH`**

**解析**：
在 CLI 语法中，`[OPTIONS]` 表示可选项，`PATH | URL | -` 没有方括号包裹，是**位置参数（positional argument）**，为必填项。方括号 `[ ]` 包裹的内容是可选的，所以 `--file`、`--tag`、`--platform` 都是选项（options），可以省略。`PATH` 是 `docker build` 的构建上下文路径，必须提供。

---

**A2. 答案：C — Begin with `noImplicitAny: true` and incrementally enable other strict checks.**

**解析**：
注释明确说：*"If you experience too many type errors during migration from JavaScript, start with `"noImplicitAny": true` instead and gradually enable others."* 这是一个典型的渐进式迁移策略——先启用最基础的严格检查，再逐步叠加。A 是错误的（直接放弃严格模式），B 和 D 不实际。

---

**A3. 答案：C — The remote branch has commits that your local branch does not contain.**

**解析**：
错误信息的关键词是 **"non-fast-forward"** 和 **"the remote contains work that you do not have locally"**。这表示远程分支有你本地没有的提交，Git 拒绝直接推送以防止覆盖他人的工作。解决方案如 hint 所述是 `git pull`（先拉取再合并）。A、B、D 与错误信息不匹配。

---

**A4. 答案：B — `branches` should be a list, not a plain string.**

**解析**：
注释中说明 `branches` 接受 **glob patterns**（如 `"feature/*"`），且使用了复数形式 `branches`，暗示这应该是一个列表（如 `branches: ["main"]`）。在 YAML 中，单字符串和列表类型不同，写成 `branches: "main"` 可能不会按预期匹配。这考察你在阅读注释时推断类型要求的能力。

---

**A5. 答案：C — `third-party-lib` expects `react@^17.0.0`, but the project uses `react@^18.0.0`.**

**解析**：
错误信息的关键行是：
```
peer react@"^17.0.0" from third-party-lib@2.3.1
```
而项目声明了 `react@"^18.0.0"`。peer dependency 冲突的基本结构是：某个第三方库需要某个版本的 peer 依赖，但项目中安装的是不兼容的版本。A 错误（react 已安装），B 颠倒了因果关系，D 无关。

---

**A6. 答案：B — Check whether the `AppConfig` class definition includes an `ENCODING` attribute.**

**解析**：
错误类型是 `AttributeError: 'AppConfig' object has no attribute 'ENCODING'`。这意味着 `config.ENCODING` 访问了一个不存在的属性。Python 的 `AttributeError` 几乎总是表示你访问了一个对象上不存在的属性名——要么拼错了，要么该属性从未被定义或被删除了。Stack trace 已经精确指出了位置（line 42），不需要 try/except 掩盖问题或重写函数。

---

### Section B: Documentation Navigation — 答案解析

**B1. 答案：C — API REFERENCE → Hooks → useEffect**

**解析**：
题目要求的是 **exact parameters and return value**——这是典型的 API Reference 内容。Tutorial（教程）会教你如何用，但不会逐项列出参数类型和返回值。Reference 则提供精确的签名和契约。Sidebar 中 `API REFERENCE > Hooks > useEffect` 正是这个位置。

---

**B2. 答案：B — The API Reference — look for database-related sink classes.**

**解析**：
Quickstart 展示了最基础的用法（ConsoleSink），但你需要**替换具体组件**（换成 Postgres sink）。Quickstart 不会列出所有可用的 sink 类——那是 API Reference 的工作，其中应该有一个 Sinks 分类。Troubleshooting（C）是排查问题用的，不是找功能用的。

---

**B3. 答案：B — `provider` and `model` only**

**解析**：
表格中 `Required` 列明确标了 `Yes` 的只有 `provider` 和 `model`。其他三个字段 `maxTokens`、`retry`、`region` 都有默认值（Default 列非空），表示它们是可选的。这是一种在 API Reference 中非常常见的表格格式——阅读时首先注意 Required 列。

---

**B4. 答案：B — `Getting Started`**

**解析**：
"Getting Started" 是几乎所有技术文档中用于提供 **step-by-step walkthrough** 的标准章节名。它的特点是引导用户在短时间内产出可运行的结果（通常是 5-15 分钟）。Architecture Overview（A）讲内部设计，CLI Reference（C）是命令列表，Contribution Guide（D）是给贡献者的——均不匹配"第一个项目"的需求。

---

**B5. 答案：C — Navigate to `v2/events/publish` and use the stable API instead.**

**解析**：
警告明确指出：**For production workloads, use the stable API described in `v2/events/publish`**。题目场景是"production system"，因此必须遵循这个指引。A 直接违背警告，B 是赌运气的心态，D 过于极端（并不需要等待 API 被移除，因为已有稳定的替代品）。

---

### Section C: Prompt Writing Quality Judgment — 答案解析

**C1. 答案：B — Prompt Y is better. It specifies the input type, output type, data shape, and error handling.**

**解析**：
优质提示词的核心特征是**具体性（specificity）**。Prompt Y 明确了：
- 语言（TypeScript）
- 函数签名（`parsePricingTiers(raw: string): Tier[]`）
- 数据类型结构（`Tier` 的三个字段及其类型）
- 错误处理行为（`ValidationError` 的条件）

Prompt X 仅说 "Make a function that processes data"——数据和处理的定义完全空白，AI 只能猜测。

---

**C2. 答案：B — Prompt B is better. It includes the runtime environment, the exact error, the file and line number, and the code snippet.**

**解析**：
调试类提示词的黄金公式：**环境 + 精确错误信息 + 相关代码**。Prompt B 包含了：
- 运行时（Node.js 22, Express 5）
- 完整错误信息（`TypeError: Cannot read properties of undefined...`）
- 文件位置（`middleware/auth.ts:28`）
- 问题代码片段

Prompt A（"help my code is broken"）几乎为零信息，AI 不知从何帮起。

---

**C3. 答案：C**

**解析**：
原文中文需求包含了多个明确约束：bash 脚本、当前目录、`.log` 文件、30 天、`mtime`、回显文件名、无文件时的提示语。只有 C 将所有约束都翻译进了英文提示词。A 和 B 丢失了关键细节，D 改变了需求（"remove all log files from my computer" 范围完全不同）。

---

**C4. 答案：B — Prompt Q is better. It defines the review scope with specific criteria and a compatibility concern.**

**解析**：
好的 Code Review 提示词需要告诉 AI **关注什么标准**。Prompt Q 定义了三个明确的审查维度：accessibility、bundle size、prop naming——外加一个技术约束（React 19 strict mode）。Prompt P 仅有三个词，AI 可能关注风格、性能、可读性或其他任何方面，无法保证覆盖你真正关心的点。

---

**C5. 答案：B — The prompt lacks specificity.**

**解析**：
"Create a button" 是所有可能的按钮需求中最模糊的描述。框架（React/Vue/Svelte/原生 HTML？）、样式系统（Tailwind/CSS Modules/styled-components？）、所需功能（variant/size/disabled？）——全部缺失。这不是用词选择（"Create" vs "Generate"）的问题，也不是语言选择或模型版本的问题，根本原因是缺乏具体性（specificity）。

---

### Section D: Short Output — 评分标准与样例答案

---

#### D1. GitHub Issue Comment

**评分标准（0-1 分）**：
- 1 分：包含执行的命令、收到的错误、语法正确、语气专业。
- 0 分：遗漏关键信息、语法错误影响理解、或语气不当。

| 等级 | 样例答案 |
|------|----------|
| **1分** | "I ran `deployctl release --env production --app api-server` and got `ENOENT: no such file or directory, open '.deploy/config.yaml'`. It seems the command expects a config file at `.deploy/config.yaml` but it does not exist in my project root." |
| **1分** | "When running `deployctl release --env production --app api-server`, the tool fails with: `Error: ENOENT: no such file or directory, open '.deploy/config.yaml'`. Is this config file supposed to be created manually, or is there an `init` command I missed?" |
| **0.5分** | "`deployctl release --env production --app api-server` fails with ENOENT error. config.yaml missing." — 信息完整但缺乏语气（不是完整句子，更像是笔记）。 |
| **0分** | "deployctl not working — config file problem" — 没有提供命令和错误细节。 |

---

#### D2. Documentation Search Query

**评分标准（0-1 分）**：
- 1 分：查询关键词精确且目标数据库明确，能有效过滤不相关结果。
- 0 分：查询过于宽泛，会匹配到其他数据库的内容。

| 等级 | 样例答案 |
|------|----------|
| **1分** | `connection pooling PostgreSQL` |
| **1分** | `PostgreSQL connection pool config` |
| **1分** | `pool_size postgresql` |
| **0.5分** | `connection pooling` — 能搜到相关页面，但会返回所有数据库的结果，需要用户二次筛选。 |
| **0分** | `database` — 过于宽泛，几乎不可能定位到具体功能页面。 |

---

#### D3. Prompt Instruction

**评分标准（0-1 分）**：
- 1 分：指令明确要求"解释"（explain），且自然英语流畅。
- 0 分：指令模糊，AI 仍可能执行其他任务。

| 等级 | 样例答案 |
|------|----------|
| **1分** | `Explain what this code does, line by line:` |
| **1分** | `Walk me through this code — describe what each section is doing:` |
| **1分** | `Please explain the logic of the following code. Do not rewrite it:` |
| **0.5分** | `What does this do?` — 意图表达了，但 AI 仍可能给出重写而非解释。 |
| **0分** | No instruction at all — 直接贴代码，等同于重复原始错误。 |

---

#### D4. Error Help Prompt

**评分标准（0-1 分）**：
- 1 分：包含错误类型、涉及的接口/类型名称、明确请求理解原因和修复方案。
- 0 分：缺少关键细节（如未提到 `ValidateToken`）、或过于模糊。

| 等级 | 样例答案 |
|------|----------|
| **1分** | "My Go code fails with: `*UserService does not implement Service (missing method ValidateToken)`. What does this error mean, and how should I add the missing `ValidateToken` method to `UserService`?" |
| **1分** | "I'm getting a Go compilation error at `service/user.go:34` — `*UserService does not implement Service (missing method ValidateToken)`. Explain what's happening and show me how to fix it." |
| **0.5分** | "Go interface error: missing method. How to fix?" — 提到了 interface 和 missing method，但丢失了具体类型名和方法名。 |
| **0分** | "Help me fix my Go error." — 没有任何诊断信息。 |

---

## 评分与行动指南

### 总分换算

| 分数区间 | 等级 | 下一步行动 |
|----------|------|------------|
| **16–20** | 达标（Proficient） | **进入 Scenario 06（AI编程实战：听懂与纠正）**，并开始在日常工作中主动阅读英文开发者文档和编写英文提示词。你的 CLI、文档、提示词三项基础能力已具备实战条件。 |
| **11–15** | 接近达标（Developing） | **针对性复习薄弱章节**。根据以下分析定位你需要强化的部分，复看对应 Scenario 的核心材料，1-2 周后重考。 |
| **0–10** | 需要巩固（Foundational） | **重新学习最薄弱的一个 Scenario**，完成其中所有练习后再重考。不必全部重学——聚焦短板效率更高。 |

### 章节弱点诊断

| 章节 | 你的得分 | 满分 | 薄弱点分析 |
|------|----------|------|------------|
| A: CLI & Config | __ / 6 | 6 | 得分低于 4 → 重点复习 Scenario 03 中 help 文本解析和报错信息分析部分。 |
| B: Documentation Navigation | __ / 5 | 5 | 得分低于 3 → 重点复习 Scenario 04 中 `sidebar` 结构导航和 Tutorial vs. Reference 区分。 |
| C: Prompt Quality Judgment | __ / 5 | 5 | 得分低于 3 → 重点复习 Scenario 05 中 specificity 概念和提示词结构对比。 |
| D: Short Output | __ / 4 | 4 | 得分低于 2 → 重点练习在真实开发场景中写出简洁的英文问题陈述和搜索查询。 |

### 重考规则
- 首次不达标后，复习至少 **3 天** 方可重考。
- 重考使用 **同一份试卷**（目标是真正学会，而非靠新题蒙对）。
- 最多重考 **2 次**。两次不达标后，建议与学习伙伴或导师讨论具体障碍。

---

## 实战准备度评估（Readiness for Real-World Practice）

无论你的分数如何，请根据以下 self-check 对照自己的实际能力：

**你可以自信地说"我能独立做到以下事情"吗？**

1. 打开一个陌生 CLI 工具的 `--help` 输出，在 30 秒内区分必选参数（required）和可选选项（optional）。
2. 阅读配置文件（JSON/YAML/TOML）中的英文注释，理解推荐的配置策略。
3. 看到终端报错时，能从英文错误信息中提取根本原因（root cause）而不被堆栈跟踪吓到。
4. 在技术文档网站上，根据导航结构判断应该去 Tutorial 还是 API Reference 找答案。
5. 使用文档搜索功能时，能构造精确的英文搜索查询来定位特定功能页面。
6. 给 AI 写提示词时，能写出包含语言/框架、输入输出类型、边界条件的具体指令。
7. 在 GitHub Issue 中用 1-2 句英文简洁报告一个 bug（命令 + 错误信息 + 期望行为）。
8. 看到一个英文编译/运行时错误后，能据此写出一个让 AI 能准确定位的求助提示词。

**如果你对以上 8 项中的至少 6 项回答了"是"**，则你已经具备了在真实开发场景中使用英文阅读和输出的基础能力。剩下的差距可以通过实际项目中的刻意练习来弥补。

**如果你对不足 4 项回答了"是"**，建议在进入 Scenario 06 之前先用 1 周时间在实际开发中刻意练习这些技能——例如：每次遇到报错时先不翻译，直接用英文阅读和诊断；每次打开文档时不必全文翻译，练习直接导航到目标区域。

---

*Milestone 2 考试结束。祝你在英文AI编程的学习道路上持续进步。*
