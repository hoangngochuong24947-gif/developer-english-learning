# Quiz Bank: GitHub 仓库阅读 场景

> 测验目标：检验你是否能**快速识别** GitHub 仓库中的关键信息——安装入口、贡献方式、项目状态信号、Issue 分类、PR 审核模式——而不需要逐字翻译。
>
> 测验时长：15-20 分钟 | 总题数：18 题 | 总分：18 分

---

## 使用说明（中文）

本测验包含四个部分：

- **Section A: Chunk 识别**（6 题，每题 1 分）—— 阅读句子，判断划线部分传达了什么信息。考的是你能否一眼认出仓库 README/Issue/PR/Release 中的功能声明、安装指引、状态信号、贡献邀请、弃用警告。
- **Section B: 文档标签导航**（4 题，每题 1 分）—— 给定一个查找目标，选择应该在 GitHub 仓库的哪个位置找。考的是 README vs CONTRIBUTING vs Issues vs Releases vs CHANGELOG 的区分。
- **Section C: 意图判断**（5 题，每题 1 分）—— 阅读一句话，判断它的主要功能意图属于哪一类。标签：Setup Instruction（安装指令）/ Status Signal（状态信号）/ Invitation（邀请行为）/ Warning（警告）/ Condition（条件陈述）。
- **Section D: 结构阅读**（3 题，每题 1 分）—— 一段简短的仓库 README 描述，每句标注 [A][B][C][D]。回答哪一句提供了指定的信息。

**建议**：做题时不要查 `04_must_memorize.md`。做完后对照文末的 Answer Key 自查，重点关注答错的题目的中文解释。

---

## Section A: Chunk Recognition（Chunk 识别）

**指令**：阅读以下句子，关注**划线部分**。选择划线部分最准确的解读。每题只有一个正确答案。

---

### A1

**To get started, clone this repo and run `npm install && npm run dev`**.

What does the underlined chunk tell you?

A) The project is abandoned and the author is archiving it for historical reference only.
B) The project has a known security vulnerability that requires an immediate patch.
C) The author provides the entry-point setup commands for running the project locally.
D) The author requests that contributors format their code before submitting a pull request.

---

### A2

**Feel free to open an issue** if the installation fails at the native module compilation step, especially on Apple Silicon machines with Node.js 22+.

What does the underlined chunk tell you?

A) The author requires all users to file a formal bug report using a strict template.
B) The author invites users to report problems through the repository issue tracker.
C) The author guarantees that every reported issue will be resolved within 24 hours.
D) The author prohibits submitting issues for platform-specific compilation errors.

---

### A3

**This repository is no longer actively maintained.** Consider migrating to the successor project at `org/v2-toolchain` which receives regular updates and security patches.

What does the underlined chunk tell you?

A) The author announces a new major release with full backward compatibility.
B) The author signals that the project has been archived, halted, or superseded.
C) The author describes a temporary service outage that will be resolved shortly.
D) The author requests additional maintainers to keep the current project going.

---

### A4

**Breaking change:** The authentication middleware now expects an `Authorization` header with the `Bearer` scheme instead of the deprecated `X-API-Key` approach used in v1.x.

What does the underlined chunk tell you?

A) The author confirms full backward compatibility across all minor version upgrades.
B) The author describes an optional performance optimization that can be safely ignored.
C) The author lists the new features added in the most recent feature release cycle.
D) The author flags a non-backward-compatible change that requires migration action.

---

### A5

**PRs are welcome!** Please make sure your changes pass `cargo test` and `cargo clippy` before opening a pull request. For new features, open an issue to discuss the design first.

What does the underlined chunk tell you? (Select the *best* combined interpretation.)

A) The author invites external contributions while setting clear quality gates and a process checklist for contributors to follow before submitting.
B) The author closes the repository to all outside contributors and moves active development to a private internal fork.
C) The author guarantees that every submitted pull request will be merged regardless of code quality or test failures.
D) The author announces that the project is feature-complete and will only accept minimal documentation fixes going forward.

---

### A6

A maintainer closes an issue with the comment: **"Closing as wontfix — this is outside the intended scope of the library. You can implement it as a middleware wrapper on the consumer side."**

What does `wontfix` tell you about the maintainer's decision?

A) The maintainer acknowledged the bug and will ship a patch in the next release cycle.
B) The maintainer decided the reported behavior will not be addressed within this project.
C) The maintainer needs more diagnostic information before they can reproduce the issue.
D) The maintainer marked the issue as a duplicate of another issue already being tracked.

---

## Section B: Document Label Navigation（文档标签导航）

**指令**：阅读以下场景描述，选择在 GitHub 仓库中最应该查看的位置。每题只有一个正确答案。

---

### B1

A library you depend on just released version 3.0. Before upgrading, you want to check what changed from 2.x — specifically which APIs were removed, what was renamed, and whether your code needs migration steps. Where should you look?

A) README.md — the Installation section
B) SECURITY.md — the Reporting a Vulnerability section
C) The GitHub Releases page or the project's CHANGELOG.md
D) .github/ISSUE_TEMPLATE/bug_report.yml

---

### B2

You found a project that looks useful but you are not sure whether it accepts outside code contributions. You want to know the expected workflow: how to fork, which branch to target, and what tests to run before submitting. Where is this documented?

A) CONTRIBUTING.md or a linked contributor guide referenced in the README
B) CODE_OF_CONDUCT.md in the repository root directory
C) The engines field declared in the project's package.json
D) The git commit history accessible via the git log command

---

### B3

You are evaluating whether a project is safe to depend on. You specifically want to know: how the maintainers handle vulnerability disclosures, which email or form to use for confidential reports, and their patching timeline. Which TWO files or pages are most relevant? (Select the pair.)

A) README.md and the LICENSE file
B) SECURITY.md and the GitHub Security Advisories tab
C) .gitignore and the .editorconfig file
D) The Star history chart and the fork count

---

### B4

The project's `package.json` says `"typescript": "^5.4.0"` under `peerDependencies`. You need to confirm whether your existing TypeScript 4.9 installation can still work — not at the package-manager level, but by reading what the project maintainers actually guarantee. Where would you look for this guarantee?

A) The project's devDependencies field in package.json for a typescript version override
B) The GitHub Actions CI workflow to see which TypeScript version runs in the matrix tests
C) The project's README or docs site, checking for an explicit runtime requirements section
D) The package-lock.json bundled with the repository to extract the resolved TypeScript version

---

## Section C: Intent Judgment（意图判断）

**指令**：阅读以下句子，判断它的主要功能意图属于哪一类。从以下五个标签中选择一个：

| 标签 | 含义 | 典型信号词 |
|------|------|-----------|
| **Setup Instruction** | 安装/启动指令——告诉你怎么把项目跑起来 | `clone`, `install`, `run`, `set up`, `configure` |
| **Status Signal** | 状态信号——告诉你项目的当前维护状态 | `archived`, `no longer maintained`, `stable`, `experimental`, `alpha`, `beta` |
| **Invitation** | 邀请行为——鼓励你做某事，通常是开源的参与邀请 | `feel free to`, `PRs welcome`, `contributions welcome`, `open an issue` |
| **Warning** | 警告——存在风险、不兼容、需要谨慎 | `breaking change`, `deprecated`, `not suitable for`, `use at your own risk` |
| **Condition** | 条件陈述——满足某条件后才能做某事 | `if`, `make sure… before`, `requires`, `you need… to` |

---

### C1

"This project is in the early alpha stage. Expect frequent API changes, missing documentation, and occasional instability in edge-case handling."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C2

"To contribute, fork the repository, create a feature branch off `main`, and open a PR. Make sure all existing tests pass before submitting — CI will reject PRs that break the test suite."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C3

"Before running the local dev server, copy `.env.example` to `.env` and fill in your database credentials and API keys. The server will refuse to start if any required variable is missing."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C4

"If you find this project useful, feel free to leave a star — it helps others discover the project and gives the maintainers a signal that the work is valued."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C5

"Version 2.0 introduces a breaking change to the plugin interface. Plugins written for 1.x must be updated: replace `registerPlugin()` with `createPlugin()`, and the lifecycle hook `onInit` has been renamed to `onSetup`."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

## Section D: Structure Reading（结构阅读）

**指令**：阅读以下对一个名为 "SnapDiff" 的 GitHub 仓库 README 的描述。每句前面标注了 [A][B][C][D]。回答 D1-D3 的问题，每题只填一个字母。

---

> **SnapDiff** — Detects visual regressions by comparing screenshots of your web app across commits.

> [A] SnapDiff lets you capture full-page screenshots of your web application at any commit, compare them pixel-by-pixel against a baseline, and generate a visual diff report highlighting exactly what changed.
>
> [B] It is designed for frontend teams that ship frequent UI changes and need automated regression detection to prevent accidentally shipping broken layouts or styling regressions.
>
> [C] To use SnapDiff, install it as a dev dependency via `npm install snapdiff --save-dev`, then add a `snapdiff.config.js` at your project root with at least a `baseUrl` and an `outputDir`.
>
> [D] Note that the free tier is limited to 100 snapshots per month and does not support mobile-viewport comparisons or integrations with third-party CI platforms beyond GitHub Actions.

---

### D1

Which sentence tells you about the tool's **core capability** — what it can fundamentally do?

Your answer (A/B/C/D): \_\_\_

---

### D2

Which sentence states **both a hard usage quota and a set of missing features** that a team adopting this tool should weigh against their needs?

Your answer (A/B/C/D): \_\_\_

---

### D3

Which sentence describes **the target audience and the problem the tool solves for them**?

Your answer (A/B/C/D): \_\_\_

---

## Answer Key（答案对照表）

> **格式**：正确答案 + 简洁中文解释 + 错误选项为什么错 + 参考 `04_must_memorize.md` 中的相关条目。

---

### Section A — Chunk Recognition

| 题号 | 答案 | 解释 |
|------|------|------|
| **A1** | **C** | `To get started, clone this repo and run…` 是 GitHub README 中最核心的安装入口句式——提供拉取代码并启动项目的最小命令集。A 错在 "abandoned"——没有归档或被弃用的状态信号词。B 错在 "security vulnerability"——此句不涉及安全问题。D 错在 "contributors format their code"——这是面向使用者（user）的启动指令，不是面向贡献者的代码格式化要求。参考 `04_must_memorize.md` Chunks：*"To get started, clone this repo and run… — 安装/启动入口的核心句式"*。 |
| **A2** | **B** | `Feel free to open an issue` 是 GitHub 仓库中高频出现的邀请句式——鼓励用户通过 Issue 反馈问题。句子附加的具体场景（Apple Silicon + Node.js 22+）是典型的优质 bug report 引导。A 错在 "requires a formal template"——`feel free to` 恰好是放松语气，不强制格式。C 错在 "guarantees 24-hour fix"——句中没有任何响应时间保证。D 错在 "prohibits"——恰好相反，这是在邀请特定平台的问题报告。参考 `04_must_memorize.md` Chunks：*"Feel free to open an issue — 邀请用户反馈问题（开源项目常见句式）"*。 |
| **A3** | **B** | `This repository is no longer actively maintained` 是 GitHub 仓库最明确的归档/弃用信号——告诉访问者不要在这个仓库上继续投入时间。后半句给出迁移建议（successor project）进一步强化了"已取代"的信号。A 错在 "new major release"——这不是版本发布公告，而是项目终止声明。C 错在 "temporary service outage"——`no longer` 是永久性表述，不是临时的。D 错在 "requests additional maintainers"——没有招募维护者的措辞，而是直接引导去新项目。参考 `04_must_memorize.md` Status Signals：*"no longer actively maintained — 项目已停止维护，建议迁移到替代项目"*。 |
| **A4** | **D** | `Breaking change:` 是语义版本控制（SemVer）中的核心术语——表示此变更不向后兼容，可能导致现有代码直接无法运行。后续的技术细节（header 名称变更、认证方案替换）进一步说明了迁移需要做什么。A 错在 "backward compatibility"——`breaking change` 恰是兼容性的反义词。B 错在 "optional performance optimization"——`breaking change` 不是可选的，不处理代码会坏。C 错在 "new features"——这是破坏性变更说明，不是功能添加列表。参考 `04_must_memorize.md` Warning：*"Breaking change: — 不向后兼容的变更，必须迁移才能继续使用（红色级别）"*。 |
| **A5** | **A** | 双重信号组合题。`PRs are welcome!` 发出贡献邀请，后续 `make sure your changes pass…` 和 `open an issue to discuss the design first` 设置了明确的准入门槛——质量门（测试通过）和流程门（新功能先讨论设计思路）。B 错——与 "welcome" 含义完全相反。C 错——已明确设置了测试和 lint 的质量门槛。D 错——没有提到 "feature-complete" 或只接受文档修复的限制。参考 `04_must_memorize.md` Chunks：*"PRs are welcome! — 欢迎提交 Pull Request"*；Invitation patterns：*"make sure… before… — 贡献过程中的前置质量检查"*。 |
| **A6** | **B** | `wontfix` 是 GitHub Issue 管理系统中的标准 resolution 标签——表示维护者已判定此问题不会在这个项目中修复。后续补充 "outside the intended scope" 解释了决策原因：这超出项目设计范围，应该在消费方自行处理。A 错——`wontfix` 意味着不修复，不是下一个版本修。C 错——`wontfix` 不是"信息不足"（那应该保留 open 并请求更多细节，或用 `needs-info` 标签）。D 错——不是标记为重复（那应该用 `duplicate` 标签或引用另一个 issue 编号）。参考 `04_must_memorize.md` Terms：*"wontfix: 决定不修复——不是 bug，或属于设计决策，或超出项目范围"*。 |

---

### Section B — Document Label Navigation

| 题号 | 答案 | 解释 |
|------|------|------|
| **B1** | **C** | 版本升级前要查 API 废弃、重命名、迁移步骤 → **GitHub Releases 页面或 CHANGELOG.md**。Releases 页面按版本号组织变更条目，CHANGELOG 通常遵循 [Keep a Changelog](https://keepachangelog.com/) 格式（Added / Changed / Deprecated / Removed / Fixed），是版本间差异信息的首选来源。README Installation 告诉你安装方法但不告诉你版本间的具体变化；SECURITY.md 只管漏洞报告不管 API 变更；Issue 模板文件与版本升级完全无关。参考 `04_must_memorize.md` Document Labels：*"CHANGELOG.md / Releases page: 每个版本的新增、变更、弃用、移除和修复条目——升级决策前必读"*。 |
| **B2** | **A** | 贡献流程——fork 方式、目标分支、测试要求 → **CONTRIBUTING.md**。这是 GitHub 社区标准文件之一，定义外部贡献者的操作协议。README 中通常也有简短的贡献入口链接指向 CONTRIBUTING.md。CODE_OF_CONDUCT.md 只管理行为准则（禁止骚扰、歧视等），不涉及技术流程；`package.json engines` 管运行时版本不管贡献流程；`git log` 是提交历史记录，不能代替结构化的贡献说明文档。参考 `04_must_memorize.md` Document Labels：*"CONTRIBUTING.md: 贡献指南——如何 fork、分支策略、PR 要求、测试步骤"*。 |
| **B3** | **B** | 安全检查——漏洞披露方式、报告加密渠道、修复时间线 → **SECURITY.md + GitHub Security Advisories tab**。SECURITY.md 定义报告流程和私密联络方式，Security Advisories tab 展示历史上已处理和修复的漏洞。README + LICENSE 与安全流程无直接关系；`.gitignore` + `.editorconfig` 是开发工具链配置文件；Stars/forks 是社区关注度指标，不反映安全实践。这是关键学习点：评估依赖安全性时，要同时检查"报告入口"（SECURITY.md）和"处理历史"（Security Advisories），二者缺一不可。参考 `04_must_memorize.md` Document Labels：*"SECURITY.md: 安全漏洞的报告渠道、加密通信方式和响应策略声明"*。 |
| **B4** | **C** | 要验证项目维护者**实际保证支持的** TypeScript 版本，而非 npm 解析出的语义范围 → **README 或 docs 中的 Runtime Requirements 声明**。`peerDependencies` 里的 `^5.4.0` 是 npm 的语义范围表示（>=5.4.0 <6.0.0），在 TypeScript 社区的语义版本实践下暗示 4.9 不被支持——但 `package.json` 字段是给包管理器看的，README 中明确的版本要求才是给开发者看的真实承诺。A 错：devDependencies 是项目自身的开发依赖，不说明对用户的最低版本承诺。B 错：CI matrix 展示测试覆盖的版本范围，但不等于维护者的正式支持声明。D 错：lockfile 是冻结的精确解析版本，不能代替人读的版本策略说明。参考 `04_must_memorize.md` Document Labels：*"Requirements / Prerequisites: 明确声明的运行时版本和依赖——这是维护者的人类可读承诺，不是机器解析结果"*。 |

---

### Section C — Intent Judgment

| 题号 | 答案 | 解释 |
|------|------|------|
| **C1** | **Status Signal** | `early alpha stage` + `Expect frequent API changes, missing documentation, occasional instability`——这是典型的项目生命周期阶段声明。没有任何安装步骤、没有邀请性语言、也没有警告词——`alpha` 本身是客观的状态标签（描述现在是什么阶段），维护者在此陈述的是事实而非风险。参考 `04_must_memorize.md` Status Signals：*"alpha / beta / stable / experimental — 项目成熟度阶段标签"*。 |
| **C2** | **Condition** | `To contribute, fork… create… open a PR. Make sure… before submitting — CI will reject…`——前半句设定一个条件目标（要贡献），后半句给出达成目标必须执行的操作序列（fork → branch → PR）和附加约束（测试必须通过，不通过会被 CI 拒绝）。虽然有 `open a PR` 看似靠近 Invitation，但句子的骨架是条件性操作流程，不是邀请性鼓励语气。参考 `04_must_memorize.md` Sentence Patterns：*"To [verb]…, [sequence of steps]: 陈述前置操作流程（条件性指令）"*。 |
| **C3** | **Setup Instruction** | `Before running…, copy .env.example to .env and fill in your database credentials…`——虽然开头有 `Before`（条件标记），但句子的主体内容是**具体的安装配置步骤**：明确告诉你要复制哪个模板文件、填写哪些字段。条件词只是为步骤划定执行时机。后半句 `The server will refuse to start` 是跳过此步骤的后果说明，强化了"这一步不能省略"。参考 `04_must_memorize.md` Chunks：*"copy [file] to [file] and fill in… — 环境配置文件设置的经典安装步骤句式"*。 |
| **C4** | **Invitation** | `feel free to leave a star`——这是 GitHub 社交生态中最标准的轻量鼓励句式。`feel free to` 是邀请信号的标志词，语气轻松不强制。后半句 `it helps others discover the project` 解释了 star 行为的社交价值。没有任何前置条件、没有警告、也不是安装指令——纯粹的社会化邀请。参考 `04_must_memorize.md` Invitation：*"feel free to… — 轻松邀请句式（比 PRs welcome 更社交化，不涉及代码贡献行为）"*。 |
| **C5** | **Warning** | `breaking change` + `must be updated` + 具体的 API 名称替换 (`registerPlugin`→`createPlugin`, `onInit`→`onSetup`)——三层警告信号叠加：(1) `breaking change` 明确声明不兼容；(2) `must be updated` 是无选择余地的强制要求；(3) 逐行列出需要替换的 API 名称，不留模棱两可的空间。虽然给出了迁移操作（replace / renamed），但句子的核心意图是**警告你必须立即行动**，否则代码在新版本下无法运行。参考 `04_must_memorize.md` Warning：*"Breaking change + must be updated: 强制迁移警告——不处理的后果是代码直接坏掉（红色级别）"*。 |

---

### Section D — Structure Reading

| 题号 | 答案 | 解释 |
|------|------|------|
| **D1** | **A** | 句 A 以 `SnapDiff lets you capture… compare… and generate…` 开头——这是工具核心能力的经典声明句式。`lets you` 是 capability claim 的标志词（与 `allows you to` 同义），句内列出三个具体操作动词（capture / compare / generate），直接定义了工具能做什么。句 B 说的是目标受众和他们的痛点，句 C 说的是安装配置步骤，句 D 说的是免费版的量化和功能限制。参考 `04_must_memorize.md` Chunks：*"lets you… — 让你能够做某事（能力声明的核心句式，与 allows you to 功能等同）"*。 |
| **D2** | **D** | 句 D 包含两条独立信息：(1) 量化使用上限——`limited to 100 snapshots per month`；(2) 功能缺失清单——`does not support mobile-viewport comparisons or integrations with third-party CI platforms beyond GitHub Actions`。`Note that` 是注意力提请信号，`is limited to` 是硬约束，`does not support` 是明确的功能排除。句 A 是能力描述，句 B 是受众定位，句 C 是安装指引——这三句都不涉及任何上限或功能缺失。参考 `04_must_memorize.md` Warning：*"Limited to [N] items/files/users: 有数量上限"*；Sentence Patterns：*"does not support [X]: 明确的功能不支持清单"*。 |
| **D3** | **B** | 句 B 以 `It is designed for frontend teams that ship frequent UI changes and need automated regression detection…` 开头——这是设计意图/目标受众声明的经典结构。`ship frequent UI changes` 描述了用户画像（高频率发布 UI 变更），`need automated regression detection to prevent accidentally shipping broken layouts` 描述了这些用户的核心痛点和工具如何解决它。句 A 陈述的是"能做什么"（能力），句 C 是"怎么装"（安装），句 D 是"有什么限制"（约束）。参考 `04_must_memorize.md` Chunks：*"designed for… — 专为某场景/某类用户设计（暗示目标受众和使用范围）"*；Sentence Patterns：*"It is designed for [audience] that [pain point] — 陈述目标用户画像和工具解决的核心问题"*。 |

---

## Scoring Guide（评分指南）

| 分数 | 等级 | 建议行动 |
|------|------|---------|
| **14 – 18** | Ready（准备就绪） | 你对 GitHub 仓库关键信息的识别能力已经扎实。可以进入实战练习——找 3 个陌生的 GitHub 仓库，30 秒扫读 README 后写下它们的用途、安装方式、贡献入口和项目状态。继续完成 `05_practice_tasks.md` 中的操作任务和短输出任务。 |
| **10 – 13** | Review needed（需要复习） | 你的识别能力已有基础，但在某些类型上还不稳定。回顾上面标注的答错题目类型（是 chunk 识别弱？还是 GitHub 文档结构不熟？还是意图判断混淆？），重新精读 `04_must_memorize.md` 中对应的小节，然后 2 天后再做一次本测验。特别注意：如果你在 Section C 的 Setup Instruction vs Condition 上混淆，回去看 Sentence Patterns 中 `To [verb]…, [steps]` vs `Before [verb]…, [setup steps]` 的语境差别——前者强调条件-步骤关系，后者强调配置操作本身。 |
| **0 – 9** | Retake after another session（需要重新学习） | 你对 GitHub 仓库英语的基本识别还需要建立基础。建议：(1) 重新跟 Gemini 完成本场景的对话学习（使用 `01_gemini_tutor_pack.md`）；(2) 打开 `04_must_memorize.md`，用遮住中文列的方式逐行速扫，直到每个英文条目能在 2 秒内脱口说出它的功能类别；(3) 打开 3 个热门 GitHub 仓库的 README（推荐 react、vscode、tailwindcss），用荧光笔标出所有 Setup Instruction / Status Signal / Invitation / Warning / Condition 句子；(4) 一周后再测一次本测验。 |

---

## 题目类型分布与诊断表

| 你错在哪类题上 | 说明你缺什么 | 重点补习 |
|---------------|-------------|---------|
| Section A 错误较多 | Chunk 识别速度慢——看到 `To get started`、`Breaking change`、`wontfix` 等信号词不能立刻判断它在文档中的功能角色 | 重做 `04_must_memorize.md` Chunks 和 Status Signals 速扫训练 |
| Section B 错误较多 | GitHub 仓库结构不熟——不知道什么信息在什么文件或页面 | 重读 `04_must_memorize.md` Document Labels，然后打开 3 个真实仓库，对照其 README / CONTRIBUTING / CHANGELOG / SECURITY 做结构匹配练习 |
| Section C 错误较多 | 意图判断混淆——分不清 Setup Instruction / Status Signal / Invitation / Warning / Condition 的意图类别 | 精读 `04_must_memorize.md` Sentence Patterns + Warning + Invitation，关注每种意图的信号词和整体语气差异 |
| Section D 错误较多 | 结构阅读弱——能看懂单句但不习惯在短文中定位每句话的信息功能角色（能力描述 vs 受众定位 vs 安装步骤 vs 约束限制） | 练习：找 3 个仓库的 README 第一段，自己标注每句话的功能角色（capability / design-intent / requirement / constraint / invitation），然后对比文末的 Answer Key 验证 |
