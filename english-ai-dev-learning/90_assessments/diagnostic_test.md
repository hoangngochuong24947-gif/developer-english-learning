# Diagnostic Test: Developer-English Recognition Baseline

---

## 测试概览

**目的**：本测试测量你在开始任何学习场景**之前**的开发者英语识别能力基线。它不是"考试"——没有及格或不及格。它的作用是帮你找到最适合的起点，避免在已经掌握的技能上浪费时间，也避免跳入难度过高的内容。

**时间**：20-25 分钟（25 题）

**测量维度**：

| 维度 | 对应 Section | 题数 | 真实场景 |
|------|-------------|------|---------|
| 仓库结构识别 | A | 5 | 读 GitHub README/Issue/PR，判断文本类型和目的 |
| AI 工具语言识别 | B | 5 | 读 AI 工具文档，识别能力声明、约束、需求、警告 |
| CLI/错误信息理解 | C | 5 | 读终端输出，判断下一步该做什么 |
| 文档导航 | D | 5 | 知道什么信息在文档的哪个位置找 |
| 语块功能识别 | E | 5 | 快速判断句子片段的交际功能 |

**如何使用结果**：完成测试后，对照末尾的 Answer Key 自行批改，然后根据 Scoring Guide 找到推荐起点。

**重要提示**：
- 所有题目使用**真实的开发者英语**——来自 GitHub、官方文档、CLI 输出的实际语言，不是教科书英语。
- **题干和选项中的英语内容**保持原样；**指令和解析**使用中文。
- 如果你在某道题上需要超过 30 秒，标记它并继续——诊断的意义恰恰在于发现你的薄弱点。

---

## Section A: Repository Structure Recognition（仓库结构识别）

**说明**：阅读以下 GitHub 上的真实文本片段，判断它是什么类型的文本，以及它的主要目的。每题选择一个最佳答案。

---

### Item A1

```
## Background

In v2.4.0 we introduced the `--watch` flag for `dev` and `build` commands.
However, the current implementation relies on `chokidar` polling, which
causes high CPU usage on large monorepos (>500 packages). This RFC proposes
migrating to native `fs.watch` with a fallback layer, targeting a 60%
reduction in idle CPU consumption.

## Proposal

1. Replace `chokidar` with a thin wrapper around `fs.watch`
2. Implement recursive watching via the `recursive: true` option (Node 20+)
3. Add a `--poll` flag as an explicit opt-in for network filesystems
```

**What type of text is this?**

A. A bug report describing a performance regression
B. An RFC (Request for Comments) proposing a technical change
C. A release changelog entry for an upcoming version
D. A pull request review comment requesting changes

---

### Item A2

```
### Describe the bug

When `resolve.alias` contains an entry pointing to a directory that
does not exist, the build silently succeeds with an empty module
instead of emitting a warning or error.

### Reproduction

```js
// vite.config.js
export default {
  resolve: {
    alias: {
      '@utils': '/nonexistent/path'
    }
  }
}
```

### System Info

- Vite version: 5.4.6
- Node version: 20.11.0
- OS: macOS 14.5
```

**What type of text is this?**

A. A feature request with a proposed implementation sketch
B. A GitHub Issue using the bug report template
C. A Stack Overflow question with a self-answer
D. A documentation page for `resolve.alias` configuration

---

### Item A3

```
Closes #3842

## Summary

This PR moves the plugin resolution logic out of `src/node/plugins.ts`
(672 lines) into a dedicated `src/node/plugin-resolver/` directory with
three modules: `resolve.ts`, `load.ts`, and `transform.ts`. No behavioral
changes — pure extraction with existing test coverage passing.

## Checklist

- [x] Unit tests added / updated
- [x] Integration tests pass locally
- [x] No changeset needed (internal refactor)
```

**What is the PRIMARY purpose of this text?**

A. To document the plugin API for external contributors
B. To request feedback on a proposed architectural decision
C. To describe what a PR changes and verify it is safe to merge
D. To report a bug caused by the plugin resolution logic

---

### Item A4

```
> The `onSuccess` callback fires twice when `writeToDisk` is set to `false`.
> Is this expected behavior or a bug? I can work around it with a debounce
> but I'd like to understand the intended semantics.

This is actually by design — webpack invokes `done` once per compilation,
and in watch mode with `writeToDisk: false`, the first invocation is
the in-memory build, and the second is triggered by the asset emission
phase. You can check `stats.toJson().assetsByChunkName` to differentiate.
```

**Where would you MOST LIKELY find this exchange?**

A. In the "Discussions" tab of a GitHub repository
B. In a closed GitHub Issue comment thread
C. In a project's official documentation site
D. In a commit message body explaining a workaround

---

### Item A5

```
## Unreleased

### Added
- `--fail-on-warn` flag for CI pipelines (#1891)
- `.mts` / `.cts` support in `resolve.extensions` (#1923)

### Fixed
- HMR edge case when editing CSS modules imported via `?inline` (#1877)
- Incorrect sourcemap column offset with nested `@import` (#1904)

### Changed
- Deprecation warning for `transformAssetUrls` moved from `warn` to `info` level
```

**What type of text is this?**

A. A milestone description on a GitHub project board
B. A `CHANGELOG.md` entry following the Keep a Changelog format
C. A release announcement blog post draft
D. A pull request description aggregating multiple commits

---

## Section B: AI Tool Language Recognition（AI 工具语言识别）

**说明**：阅读以下来自 AI 开发工具文档的片段，判断该文本的主要交际功能——是在声明**能力（capability）**、说明**约束/限制（constraint）**、列出**前置需求（requirement）**、还是发出**警告（warning）**。每题选择一个最佳答案。

---

### Item B1

```
Codex will sometimes generate code that compiles but contains
subtle logic errors — especially for state management across
async boundaries. Always review generated code for correctness
before integrating it into your codebase.
```

**What is the primary communicative function of this text?**

A. Capability claim — describing what the tool can do
B. Constraint — describing a known limitation of the tool
C. Requirement — listing prerequisites for using the tool
D. Warning — cautioning about a risk that requires human judgment

---

### Item B2

```
To use the `/test` command in Cursor Chat, your project must have
at least one test file that matches the pattern `**/*.test.{ts,tsx,js,jsx}`
or `**/*.spec.{ts,tsx,js,jsx}`. The command infers the test framework
from your `package.json` dependencies.
```

**What is the primary communicative function of this text?**

A. Capability claim — stating the command automatically detects test frameworks
B. Requirement — specifying the conditions that must be met for the feature to work
C. Constraint — describing what the command cannot do
D. Warning — alerting that framework detection may be inaccurate

---

### Item B3

```
The agent can autonomously navigate your repository, read files,
run shell commands, and apply edits. It operates within a sandbox
that restricts network access to the endpoints explicitly listed
in your project's `.cursor/allowlist`.
```

**Which TWO communicative functions are combined in this text?**

A. Capability claim + Constraint
B. Requirement + Warning
C. Capability claim + Instruction
D. Constraint + Warning

---

### Item B4

```
Note: The inline edit feature operates on a best-effort basis. Edits
spanning more than 200 lines or crossing function boundaries may be
applied partially or not at all. For large-scale refactors, use the
apply-patch workflow instead.
```

**What is the primary communicative function of this text?**

A. Capability claim — describing what inline edit can handle
B. Requirement — conditions for using inline edit
C. Constraint — describing operational limits and offering an alternative
D. Instruction — a step-by-step guide for applying large refactors

---

### Item B5

```
GitHub Copilot's code completions are contextual up to the
neighboring ~20 tabs (files) open in your editor. Files beyond
this window, or files that haven't been recently focused, are
not included in the prompt context.
```

**What is the primary communicative function of this text?**

A. Requirement — you must open at least 20 files for Copilot to work
B. Warning — Copilot's suggestions degrade significantly for large projects
C. Capability claim — Copilot considers multiple files when generating suggestions
D. Constraint — explaining the scope limit of the context window, with no value judgment

---

## Section C: CLI/Error Message Comprehension（CLI/错误信息理解）

**说明**：阅读以下终端输出片段，判断你最可能采取的**下一步行动**。每题选择一个最佳答案。

---

### Item C1

```
$ npm run build

> my-app@1.2.0 build
> tsc --noEmit && vite build

src/components/Dashboard.tsx:47:14 - error TS2345:
  Argument of type 'string | null' is not assignable to parameter
  of type 'string'.
    Type 'null' is not assignable to type 'string'.

47     formatCurrency(props.revenue)
                    ~~~~~~~~~~~~~

Found 1 error in src/components/Dashboard.tsx:47
```

**What should you do NEXT?**

A. Run `npm install` to fix missing type definitions
B. Add a null check or type guard before passing `props.revenue` to `formatCurrency`
C. Change the TypeScript config to disable strict null checks
D. Rewrite `formatCurrency` to accept `null` as a valid argument

---

### Item C2

```
$ docker compose up
[+] Running 2/2
 ✔ Container postgres  Created                                              0.1s
 ✔ Container redis     Created                                              0.1s
 ⠋ Container api      Starting                                             5.2s
Error response from daemon: port '5432' is already in use by container
'legacy-postgres' (748f3a2b9c1d). Stop that container before reusing
the port, or map to a different host port.
```

**What should you do NEXT?**

A. Delete the `postgres` service from `docker-compose.yml`
B. Run `docker stop legacy-postgres` then retry `docker compose up`
C. Change the PostgreSQL version in your compose file
D. Run `docker system prune -a` to remove all unused containers

---

### Item C3

```
$ git push origin feature/payment-v2
To github.com:acme/payments.git
 ! [rejected]        feature/payment-v2 -> feature/payment-v2 (non-fast-forward)
error: failed to push some refs to 'github.com:acme/payments.git'
hint: Updates were rejected because the remote contains work that you
hint: do not have locally. This is usually caused by another user
hint: pushing to the same ref, or by a force-push that rewrote history.
hint: Integrate the remote changes (e.g. 'git pull ...') before pushing.
```

**What should you do NEXT?**

A. Force push with `git push --force` to overwrite the remote branch
B. Run `git pull --rebase origin feature/payment-v2`, resolve conflicts, then push
C. Delete your local branch and clone the repository fresh
D. Create a new branch with a different name and push to that instead

---

### Item C4

```
$ python train.py --config experiments/v3.yaml
Traceback (most recent call last):
  File "/home/user/train.py", line 128, in <module>
    model = build_model(cfg.model)
  File "/home/user/train.py", line 56, in build_model
    raise ValueError(f"Unknown backbone: {backbone}")
ValueError: Unknown backbone: convnext-v2-tiny
```

**What is the MOST LIKELY cause of this error?**

A. The Python version is incompatible with the training script
B. The YAML config file has a syntax error on line 56
C. The config specifies a model backbone name that isn't supported by `build_model`
D. The `convnext-v2-tiny` weights file failed to download from the internet

---

### Item C5

```
$ kubectl describe pod payment-worker-7d4f8b9c-x2kjm
...
Events:
  Type     Reason     Age                From               Message
  ----     ------     ----               ----               -------
  Normal   Scheduled  12m                default-scheduler  Successfully assigned
  Normal   Pulled     11m                kubelet            Container image already present
  Warning  Unhealthy  105s (x9 over 8m)  kubelet            Readiness probe failed:
                                                            dial tcp 10.244.3.18:8080: connect: connection refused
  Warning  BackOff    18s (x28 over 7m)  kubelet            Back-off restarting failed container
```

**What is happening with this pod?**

A. The container image is corrupted and needs to be re-pulled
B. The pod was scheduled to the wrong node and should be rescheduled
C. The application inside the container is not starting properly — its health check endpoint on port 8080 is not responding
D. The Kubernetes cluster has a network partition preventing node communication

---

## Section D: Documentation Navigation（文档导航）

**说明**：对于以下每个信息需求，判断你应该在官方文档的**哪个部分**最可能找到答案。每题选择一个最佳答案。

---

### Item D1

**You want to know whether a library's v3.0 release removed any deprecated APIs that existed in v2.x.**

Where would you find this information?

A. The "Getting Started" guide
B. The API Reference page for the current version
C. The Migration Guide or Upgrade Guide
D. The project's Contributing Guidelines

---

### Item D2

**You are evaluating whether to adopt a new open-source library. You need to check what license it uses and whether it has known security vulnerabilities.**

What document(s) should you check FIRST?

A. The `README.md` (for the license badge) and the GitHub Security tab (for advisories)
B. The API documentation and the project wiki
C. The source code of the entry point and the `package.json` scripts section
D. The project's blog and their Twitter/X announcement thread

---

### Item D3

**You encounter a `TypeError: Cannot read properties of undefined (reading 'map')` when calling `client.search()`. You want to see the EXACT return type signature of `search()` to understand whether it can return `undefined`.**

Where should you look?

A. The "Examples" section of the README
B. The API Reference or the TypeScript `.d.ts` declaration file
C. The project's GitHub Issues filtered by the "bug" label
D. The "Troubleshooting" page of the documentation

---

### Item D4

**A CLI tool has a flag `--output-format` that accepts values like `json`, `table`, and `csv`. You want to know whether a fourth format, `yaml`, is supported.**

Where is this information MOST LIKELY documented?

A. In the CLI's `--help` output or the man page under the option's description
B. In the project's release blog posts
C. In the source code's test fixtures directory
D. In the GitHub Discussions under the "Ideas" category

---

### Item D5

**Before contributing a pull request to a large project, you need to know whether they require signed commits, a specific branch naming convention, and whether you need to add a changeset file.**

Where is this information MOST LIKELY found?

A. In the project's `CONTRIBUTING.md` or `.github/CONTRIBUTING.md` file
B. In the project's `SECURITY.md` file
C. In the `package.json` under the `contributing` field
D. In the project's `CODE_OF_CONDUCT.md` file

---

## Section E: Chunk Recognition Speed（语块功能识别）

**说明**：以下每题包含一个句子，其中有一个**下划线标记的部分**。在 30 秒内判断这个划线部分的**交际功能**——它是在声明能力（capability claim）、表达限制（constraint）、发出警告（warning）、给出指令/步骤（instruction/step）、说明需求（requirement）、还是提供解释/理由（explanation/rationale）。每题选择一个最佳答案。

**计时建议**：整个 Section E 限时 2 分 30 秒（平均每题 30 秒）。如果某题卡住了，先猜一个答案并标记，继续下一题。

---

### Item E1

```
Cline can autonomously execute shell commands in your terminal,
<u>but it will always prompt for confirmation before running any
command classified as destructive</u> — including `rm`, `git push --force`,
and `DROP TABLE`.
```

**Function of the underlined chunk:**

A. Capability claim
B. Constraint (safety guardrail)
C. Requirement
D. Instruction

---

### Item E2

```
The `--output-dir` option specifies where compiled assets are written;
<u>if the directory does not exist, the build will create it
automatically</u> rather than failing with an error.
```

**Function of the underlined chunk:**

A. Warning about a potential gotcha
B. Explanation of fallback behavior
C. Requirement for using the option
D. Instruction for manual setup

---

### Item E3

```
<u>You MUST set the `ANTHROPIC_API_KEY` environment variable
before initializing the client.</u> The SDK will throw an
`AuthenticationError` at construction time if the variable
is missing or empty.
```

**Function of the underlined chunk:**

A. Warning about an error condition
B. Explanation of internal SDK behavior
C. Hard requirement with consequences for non-compliance
D. Capability claim about environment variable detection

---

### Item E4

```
When `stream: true` is set, the response object implements the
AsyncIterable interface, <u>allowing you to iterate over chunks
with a `for await...of` loop</u> instead of awaiting the full response.
```

**Function of the underlined chunk:**

A. Requirement — you must use `for await...of` to consume the stream
B. Warning — other iteration patterns will cause memory leaks
C. Capability claim — describes what the streaming interface enables
D. Instruction — a step-by-step procedure to follow

---

### Item E5

```
<u>Be aware that the `/compact` command works by summarising the
conversation history,</u> so details from earlier turns — especially
code snippets, error traces, and specific file paths — may be lost
or approximated in the compressed context.
```

**Function of the underlined chunk:**

A. Capability claim about the compact command
B. Requirement for using the compact command
C. Explanation of mechanism, followed by an implied warning about information loss
D. Instruction for how to preserve important details

---

## Answer Key（答案）

### Section A: Repository Structure Recognition

| Item | 答案 | 解析 |
|------|------|------|
| A1 | **B** | 典型 RFC 结构：Background + Proposal 分段，讨论对现有行为的架构级变更（`chokidar` → `fs.watch`）。Bug report 不会有 "Proposes migrating" 这种提议性语言。Changelog 不会包含详细的方案讨论。PR review comment 远短于此且格式不同。 |
| A2 | **B** | 这是标准的 GitHub Bug Report Issue 模板：`### Describe the bug`、`### Reproduction`（含代码块）、`### System Info`（含版本号）。Feature request 不会用这些标题。Stack Overflow 不会有 System Info 表。文档页面不会以 "Describe the bug" 开头。 |
| A3 | **C** | "Closes #3842" 开头 + Summary 描述变更内容 + Checklist 验证完成——这是经典的 PR description。关键线索：refactor-only、tests pass、no changeset。不是文档（A）、不是 proposal/Discussion（B）、不是 bug report（D）。 |
| A4 | **B** | 一问一答的格式，回答方解释了技术细节（compilation phases、`stats.toJson()`），这是 closed issue thread 中典型的维护者回复。Discussions 通常更开放。官方文档不会用 Q&A 格式。Commit message 不会包含对话。 |
| A5 | **B** | "## Unreleased" + Added/Fixed/Changed 三段式，完全匹配 Keep a Changelog 格式。Milestone description 不会区分 Added/Fixed/Changed。Blog post 有叙述性段落。PR description 不会用 Changelog 的分组格式。 |

### Section B: AI Tool Language Recognition

| Item | 答案 | 解析 |
|------|------|------|
| B1 | **D** | 关键词 "will sometimes generate code that compiles but contains subtle logic errors" + "Always review"——这是典型警告：指出风险并要求人类判断。不是能力声明（没在说能做什么），不是需求（不是前置条件），不单纯是约束（含风险提示和行为建议）。 |
| B2 | **B** | "your project must have..." 是经典的前置条件句式。文本描述的是 `/test` 命令工作的必要条件（存在匹配模式的测试文件），以及框架检测的机制。不是能力声明、不是约束、不是警告。 |
| B3 | **A** | 前半句 "The agent can autonomously navigate..." 是能力声明（can do X, Y, Z）。后半句 "operates within a sandbox that restricts..." 是约束（能力的使用边界）。两者结合，没有 requirement、没有 warning、没有 instruction。 |
| B4 | **C** | "operates on a best-effort basis" + "may be applied partially or not at all" 定义了操作限制。"For large-scale refactors, use..." 是提供替代方案——典型的 constraint + alternative 结构。 |
| B5 | **D** | 中性的范围说明——Copilot 的上下文窗口是 ~20 个 tab，超出部分不包括。没有说这是好是坏（不是 warning），没有说"你必须开 20 个文件"（不是 requirement），也没有宣称能力有多强（不是 capability claim）。纯粹的约束/局限说明。 |

### Section C: CLI/Error Message Comprehension

| Item | 答案 | 解析 |
|------|------|------|
| C1 | **B** | TypeScript 错误 `TS2345: Type 'string | null' is not assignable to type 'string'` 是最经典的 null 检查问题。`props.revenue` 的类型是 `string | null`，但 `formatCurrency` 只接受 `string`。正确做法是在传递前加 null guard（`if (props.revenue !== null)`）或使用 non-null assertion。A 无关、C 治标不治本、D 可能合理但 B 是最直接的修复。 |
| C2 | **B** | 错误信息明确说 port 5432 已被容器 `legacy-postgres` 占用，并给出了两个选项："Stop that container" 或 "map to a different host port"。B 执行了第一个选项。A 过度反应、C 无关、D 会删掉所有未用容器（不属于本错误的针对性修复）。 |
| C3 | **B** | Non-fast-forward 错误 + hint 建议 `git pull`——标准的远程分支比你本地新的场景。`--rebase` 保持线性历史是最佳实践。Force push（A）会覆盖他人的工作。删除分支重来（C）和改分支名（D）都不是合理的标准操作。 |
| C4 | **C** | `ValueError: Unknown backbone: convnext-v2-tiny` 直接说明 `build_model` 函数不认识这个 backbone 名称。错误发生在 config 解析之后（line 128 → line 56），说明 YAML 语法没问题（B 错）。Python 版本和下载问题都不是此错误的直接原因。 |
| C5 | **C** | `Readiness probe failed: dial tcp ... connection refused` 表示应用没有在 8080 端口监听——即容器内的进程未正常启动或其 health endpoint 未就绪。这会触发 `BackOff` 循环重启。不是镜像损坏（A）、不是调度问题（B）、不是网络分区（D）。 |

### Section D: Documentation Navigation

| Item | 答案 | 解析 |
|------|------|------|
| D1 | **C** | Migration Guide / Upgrade Guide 的专门目的就是列出 breaking changes 和被移除的 API。Getting Started 只讲入门、API Reference 描述当前版本、Contributing Guidelines 讲如何贡献代码。 |
| D2 | **A** | README badge 通常直接显示 license 类型，GitHub Security tab 聚合了 Dependabot 和 code scanning 发现的漏洞。API docs 不包含 license、wiki 可能过时、源码和 blog 不是查找这些信息的标准路径。 |
| D3 | **B** | API Reference 或 TypeScript 声明文件 `.d.ts` 定义了精确的函数签名和返回类型，可以查明 `search()` 是否返回 `T | undefined`。Examples 只展示用法不展示完整签名、Issues 不保证有答案、Troubleshooting 针对常见问题不针对具体 API 签名。 |
| D4 | **A** | `--help` 输出和 man page 是 CLI 工具的权威参考——每个选项的可接受值都在这里枚举。Release blog 只提变更、test fixtures 不面向用户、GitHub Discussions 是社区讨论而非官方规范。 |
| D5 | **A** | `CONTRIBUTING.md` 是专门告诉贡献者如何提交代码的文档：分支命名、commit 签名要求、changeset 流程等都在此文件中。`SECURITY.md` 讲漏洞报告流程、`CODE_OF_CONDUCT.md` 讲行为规范、`package.json` 没有 `contributing` 标准字段。 |

### Section E: Chunk Recognition Speed

| Item | 答案 | 解析 |
|------|------|------|
| E1 | **B** | "but it will always prompt for confirmation before running any command classified as destructive"——划线部分描述的是安全护栏（safety guardrail），即工具能力的使用边界。这是 constraint，不是能力声明（不是"能做什么"）、不是要求（不是"必须满足的条件"）、不是指令（不是"你应该怎么做"）。 |
| E2 | **B** | "if the directory does not exist, the build will create it automatically"——描述的是当条件不满足时的自动后备行为（fallback），解释了为什么不必手动创建目录。不是警告（不是坏结果）、不是需求、不是指令。 |
| E3 | **C** | "You MUST set..." + 大写 MUST + "The SDK will throw..." 说明不遵守的后果——这是硬性需求（hard requirement）。虽然提到了错误，但主要功能是表达"必须做 X 否则 Y"，所以 requirement 比 warning 更准确。 |
| E4 | **C** | "allowing you to iterate over chunks with a `for await...of` loop"——描述流式接口**使能**的能力（可以怎么用），没有强制（不是 requirement）、没有警告风险、没有给出步骤（不是 instruction）。 |
| E5 | **C** | "works by summarising the conversation history" 解释机制，后续 "details...may be lost" 暗示信息丢失风险——解释 + 隐含警告的复合功能。不是纯能力声明（没在说"能做到什么"）、不是需求、不是指令。 |

---

## Scoring Guide（评分与起点建议）

**计分**：每题 1 分，满分 25 分。对照 Answer Key 批改后，找到你的分数区间：

| 分数区间 | 等级 | 建议起点 | 说明 |
|---------|------|---------|------|
| **20-25** | 高基线 | **从 Scenario 04（文档导航）开始**，或直接跳到 Scenario 05（Prompt 写作） | 你的开发者英语识别能力已经很强。仓库结构、AI 工具语言、CLI 错误都难不倒你。时间花在文档快速定位技巧和 Prompt 工程上回报最高。Scenario 01-03 可以跳过或快速浏览（30 分钟内扫一遍确认没有知识盲区即可）。 |
| **14-19** | 中基线 | **标准路径：从 Scenario 01 开始**（仓库阅读 → AI 工具文档 → CLI 诊断） | 你有不错的基础，但部分维度可能需要加强（见 Diagnostic Map）。按标准顺序学习，遇到已经熟练的场景可以加速（1.5x 速度），把时间集中在你得分低的维度对应的场景上。 |
| **8-13** | 发展中基线 | **从 Scenario 03（CLI 诊断）开始** → Scenario 01 → Scenario 02 | CLI 错误信息通常有最清晰的模式（路径+行号+错误类型），容易建立信心。掌握 CLI 后，回到仓库阅读（Scenario 01），再过渡到 AI 工具文档（Scenario 02）。这个顺序让你先获得快速成功体验，再挑战更难的内容。 |
| **8 分以下** | 基础基线 | **先用 Gemini tutor 辅助学习 Scenario 03**，建立基本模式识别能力 | 如果得分很低，说明你对开发者英语中的关键信号词（"must"、"will throw"、"deprecated"、"non-fast-forward" 等）还不敏感。先用 Gemini 作为 tutor，让它帮你逐行解释 CLI 错误输出和 AI 工具文档片段，建立"看信号词 → 判断意图"的反射。等能独立理解 Scenario 03 的内容后，再按标准路径前进。 |

---

## Diagnostic Map（诊断热力图）

**使用方法**：找到每个 Section 你的得分，阅读对应解读，了解该维度弱时意味着什么，以及哪个场景能帮你提升。

### Section A: Repository Structure Recognition（满分 5）

| 你的得分 | 诊断 | 对应场景 |
|---------|------|---------|
| 4-5 | 能熟练区分 GitHub 上的不同文本类型（Issue/PR/RFC/Changelog），理解各自的目的和阅读策略 | 可跳过 Scenario 01 |
| 2-3 | 能识别常见文本但有时混淆边界（如把 Issue 当成 Discussion，或分不清 RFC 和 PR description） | **Scenario 01** |
| 0-1 | 对 GitHub 协作文本的基本结构不敏感，可能难以判断一段文本是"提出问题"还是"提出方案" | **Scenario 01（重点）+ Gemini tutor 辅助** |

### Section B: AI Tool Language Recognition（满分 5）

| 你的得分 | 诊断 | 对应场景 |
|---------|------|---------|
| 4-5 | 能准确区分 AI 工具文档中的能力声明、约束、需求、警告——知道"工具能做什么"和"工具不能做什么"的语言标志 | 可跳过 Scenario 02 |
| 2-3 | 大致理解但有时误判——如将警告当约束，或将能力声明当需求。对 "must"、"may"、"will" 等情态动词的精确含义不够敏感 | **Scenario 02** |
| 0-1 | 对 AI 工具文档的功能性语言几乎没有识别框架，可能把警告当成可忽略的备注 | **Scenario 02（重点）+ Gemini tutor 辅助** |

### Section C: CLI/Error Message Comprehension（满分 5）

| 你的得分 | 诊断 | 对应场景 |
|---------|------|---------|
| 4-5 | 能快速从 CLI 错误输出中定位关键信息（文件路径、行号、错误类型）并推导修复动作 | 可跳过 Scenario 03 |
| 2-3 | 能读懂大部分错误但有时定位不精确，或知道"出了什么错"但不知道"该做什么" | **Scenario 03** |
| 0-1 | CLI 输出看起来像"信息墙"，难以分辨正常输出和错误，也不知道从哪里开始排查 | **Scenario 03（重点）+ Gemini tutor 辅助** |

### Section D: Documentation Navigation（满分 5）

| 你的得分 | 诊断 | 对应场景 |
|---------|------|---------|
| 4-5 | 理解开源项目文档的标准文件布局（README / CONTRIBUTING / CHANGELOG / API Reference / Migration Guide），知道每种信息去哪里找 | 可跳过 Scenario 04 |
| 2-3 | 大致知道但要花时间翻找，可能先去 Google 而不是从项目自身的文档结构出发 | **Scenario 04** |
| 0-1 | 依赖搜索引擎而非直接阅读源文档，可能不知道 CHANGELOG、Migration Guide 等标准文件的存在 | **Scenario 04（重点）+ Gemini tutor 辅助** |

### Section E: Chunk Recognition Speed（满分 5）

| 你的得分 | 诊断 | 对应场景 |
|---------|------|---------|
| 4-5 | 能快速（<30秒/题）判断句子片段的交际功能，阅读文档时能高效提取关键信息 | 此能力分散于各场景中，无需单独强化 |
| 2-3 | 判断正确但速度偏慢，或在情态动词（can/must/may/will）的功能识别上有模糊地带 | **贯穿 Scenario 01-04**，特别注意每个场景中"语言功能识别"环节 |
| 0-1 | 阅读技术英语时逐词翻译而非按功能理解，导致信息提取速度慢且容易误解意图 | **所有场景 + Gemini tutor 辅助**，建议每个场景都先让 tutor 示范如何按功能分析段落 |

---

## 结果记录表

| Section | 满分 | 你的得分 | 薄弱点标注 |
|---------|------|---------|-----------|
| A: 仓库结构识别 | 5 | /5 | |
| B: AI 工具语言识别 | 5 | /5 | |
| C: CLI/错误信息理解 | 5 | /5 | |
| D: 文档导航 | 5 | /5 | |
| E: 语块功能识别 | 5 | /5 | |
| **总分** | **25** | **/25** | |

**你的起点**（根据 Scoring Guide）：____________________

**下一步行动**：____________________

---

*本测试设计用于 /english-ai-dev-learning 学习路径的入口诊断。建议每完成 3 个 Scenario 后重测一次，对比分数变化。*
