# Milestone 1: Repository Structure and AI Tool Literacy

## 里程碑概览

**覆盖场景：** 场景 01（GitHub 仓库阅读）+ 场景 02（AI 工具 / 插件 / Skill 描述阅读）

**测试目标：** 验证学员在进入操作型场景（03、04、05）之前，是否已建立核心的"阅读识别"能力——即能否从 GitHub 仓库页面和 AI 工具描述中快速提取关键信息、判断意图、识别约束条件。

**时间限制：** 25-30 分钟（Section D 速度轮额外限制 4 分钟）

**通过线：** 70%（20 题中答对 14 题及以上）

**题目总数：** 20 题

**重要说明：** 本测试不考察口语、不考察写作、不考察听力。所有题目均为阅读理解题，源自场景 01 和 02 中出现的真实语言模式和文档结构。请在答题时关注"开发者如何在文档中表达意图"，而非"这段话翻译成中文是什么意思"。

---

## Section A: GitHub 仓库结构掌握（6 题）

**说明：** 以下 3 个片段（A1–A3），每个片段后跟 2 道选择题。你需要判断文档类型、提取关键信息、或解读开发者意图。

---

### Item A1（2 题）

Read the following passage, then answer Q1 and Q2.

> **react-use**
>
> react-use is a collection of essential React Hooks. The library provides reusable logic for common browser APIs, sensors, and UI state — so you can focus on your component's unique behavior instead of re-implementing `useEffect` wrappers for the hundredth time.
>
> **Installation**
>
> ```bash
> npm i react-use
> ```
>
> **Usage**
>
> ```tsx
> import {useMouse} from 'react-use';
>
> const Demo = () => {
>   const ref = React.useRef(null);
>   const state = useMouse(ref);
>   return <pre>{JSON.stringify(state, null, 2)}</pre>;
> };
> ```
>
> **Documentation**
>
> Full API reference at [react-use.github.io](https://react-use.github.io)

**Q1.** What type of GitHub document is this snippet taken from?

A) A Pull Request description
B) A Release Note
C) A README
D) An Issue report

**Q2.** The phrase "for the hundredth time" conveys what developer intent?

A) The library has been installed 100 times
B) The author is frustrated and wants to quit the project
C) The library solves a repetitive, tedious problem that the author has encountered many times
D) The library only works with React 100+

---

### Item A2（2 题）

Read the following passage, then answer Q3 and Q4.

> ## v2.4.1
>
> ### Patch Changes
>
> - `useLocalStorage`: fix JSON parse error when stored value is `undefined` (#342)
> - `useMedia`: add missing `matches` field to return type (#338)
> - `useRafState`: batch state updates inside a single `requestAnimationFrame` callback instead of scheduling one per call (#336)
>
> ### Contributors
>
> Thanks to @streamich, @xobotyi, @wardoost for this release.

**Q3.** What type of GitHub document is this?

A) A Pull Request description
B) A Release Note
C) A README
D) An Issue report

**Q4.** What does the `#342` refer to in the first bullet point?

A) The version number of the patch
B) A GitHub Issue or Pull Request number
C) The line of code where the bug was found
D) The number of users affected by the bug

---

### Item A3（2 题）

Read the following passage, then answer Q5 and Q6.

> **Bug: `useAsyncFn` does not cancel on unmount when `loading` is true**
>
> **Describe the bug**
> When the component unmounts while `useAsyncFn` is still in a loading state, the callback continues to execute and attempts to call `setState` on an unmounted component. This triggers the warning: "Can't perform a React state update on an unmounted component."
>
> **To Reproduce**
> Steps to reproduce the behavior:
> 1. Call `useAsyncFn` with a promise that takes 2+ seconds to resolve
> 2. Unmount the component within 1 second
> 3. Observe the console warning
>
> **Expected behavior**
> The async function should be cancelled or its state update should be safely ignored when the component unmounts.

**Q5.** What type of GitHub document is this?

A) A README
B) A Release Note
C) A Pull Request description
D) An Issue report

**Q6.** The phrase "attempts to call `setState` on an unmounted component" reveals:

A) The developer has already fixed the bug
B) The root cause of the observed problem — a React anti-pattern
C) The component works correctly after unmounting
D) The library deliberately supports unmounted state updates

---

## Section B: AI 工具描述精读（6 题）

**说明：** 以下 3 个片段（B1–B3），每个片段后跟 2 道选择题。考察你对工具描述中的确定性程度、约束条件、稳定性标签的判断能力。

---

### Item B1（2 题）

Read the following tool description, then answer Q7 and Q8.

> **gh CLI — `gh pr create`**
>
> Create a pull request on GitHub.
>
> ```
> gh pr create [flags]
> ```
>
> **Flags:**
> - `--title`, `-t` — Title of the pull request *(required)*
> - `--body`, `-b` — Body of the pull request
> - `--base` — The branch you want to merge into *(default: repository's default branch)*
> - `--head` — The branch that contains your commits *(default: current branch)*
> - `--draft` — Mark the pull request as a draft
> - `--web`, `-w` — Open the pull request in a web browser

**Q7.** According to the flag list, which flag is explicitly marked as required?

A) `--body`
B) `--base`
C) `--title`
D) `--draft`

**Q8.** The parenthetical `(default: current branch)` next to `--head` means:

A) The `--head` flag is required on every call
B) If you omit `--head`, the command uses your current branch as the source branch
C) You must always set `--head` to `main`
D) The `--head` flag is deprecated

---

### Item B2（2 题）

Read the following tool description, then answer Q9 and Q10.

> **skill: `debug-and-verify-workflow`**
>
> **Status:** ⚠️ Experimental
>
> **What it does:** A structured workflow that guides you through reproducing a bug, isolating the root cause, implementing a fix, and verifying the fix resolves the original issue.
>
> **⚠️ Important (Beta restriction):** This skill expects a bug report with at least partial reproduction steps. It cannot diagnose issues described only as "it doesn't work" or "the app crashed" with no additional context. If the bug description is too vague, the skill will ask clarifying questions before proceeding.
>
> **Known limitations:**
> - Requires the project to have a test suite (`npm test` or equivalent)
> - Not suitable for visual/UI bugs that require screenshot comparison
> - Maximum call depth: 3 rounds of diagnosis before asking for human input

**Q9.** The "Experimental" status label tells you that:

A) The skill is stable and production-ready
B) The skill's behavior may change, and it should be used with the understanding that it is still evolving
C) The skill has been deprecated and will be removed soon
D) The skill only works in experimental browsers

**Q10.** "Maximum call depth: 3 rounds of diagnosis before asking for human input" is an example of:

A) A recommendation for best results
B) A hard operational constraint — the skill will stop and request human input after 3 diagnostic rounds
C) A bug that may be fixed in a future version
D) An optional setting the user can configure

---

### Item B3（2 题）

Read the following tool description, then answer Q11 and Q12.

> **Plugin: Tailwind CSS IntelliSense**
>
> Tailwind CSS IntelliSense enhances the development experience by providing autocomplete, syntax highlighting, and linting for Tailwind classes.
>
> **Features:**
> - Autocomplete for utility classes — provides suggestions as you type
> - Linting — catches contradictory classes (e.g., `p-2 p-4` on the same element) and suggests removals
> - Hover preview — shows the compiled CSS for a utility class on hover
> - Color decorators — renders a small color swatch next to color-related classes
>
> **Requirements:**
> - VS Code 1.80.0 or later
> - A `tailwind.config.js` or `tailwind.config.ts` file must exist in the workspace root. The extension **will not activate** without a config file.
> - For monorepos: the config file must be discoverable from the workspace root — nested configs in sub-packages are not auto-detected.

**Q11.** The bolded phrase "will not activate" indicates:

A) The extension works slower without a config file, but still provides basic features
B) This is a hard requirement — the extension is completely non-functional without a `tailwind.config` file
C) The extension will prompt you to create a config file
D) Activation refers only to the color decorator feature

**Q12.** Based on the monorepo note, if your project has `apps/web/tailwind.config.ts` and your VS Code workspace is opened at the repository root `/`, what will happen?

A) The extension will auto-detect the nested config and work normally
B) The extension will not activate because nested configs in sub-packages are not auto-detected
C) The extension will prompt you to move the config file
D) The extension only works with `.js` configs, not `.ts`

---

## Section C: 综合场景题（4 题）

**说明：** 阅读下面一份虚构的 AI 工具 GitHub README，综合运用场景 01（仓库结构阅读）和场景 02（AI 工具描述阅读）的能力回答 Q13–Q16。

---

### Passage for Section C

Read the following README carefully, then answer Q13 through Q16.

> # MergeLens
>
> **An AI-powered code review assistant that runs inside your Git workflow.**
>
> [![npm version](https://img.shields.io/npm/v/mergelens.svg)](https://www.npmjs.com/package/mergelens)
> [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
> [![Status: Beta](https://img.shields.io/badge/status-beta-orange.svg)](https://github.com/mergelens/mergelens)
>
> ---
>
> ## What MergeLens Does
>
> MergeLens watches your open PRs and posts an automated review summary in the PR thread. It identifies:
>
> - **Logic gaps** — missing edge cases, null checks, and error handling
> - **Consistency issues** — deviations from the codebase's established patterns
> - **Security concerns** — hardcoded secrets, unsafe deserialization, missing input validation
> - **Test coverage gaps** — modified or new code paths that lack corresponding test cases
>
> The review is posted as a single comment thread on the PR, with findings grouped by category and ordered by severity (Critical / High / Medium / Low).
>
> ---
>
> ## Configuration
>
> ```yaml
> # .mergelens.yml
> severity_threshold: medium    # minimum severity to report (critical|high|medium|low)
> max_findings_per_pr: 15       # cap on total findings per review
> auto_approve: false           # if true, automatically approve PRs with zero findings
> ```
>
> **⚠️ Configuration note:** The `auto_approve` feature requires write access to the repository. MergeLens cannot approve PRs on repositories where the authenticated user has read-only permissions.
>
> ---
>
> ## Known Limitations
>
> | Limitation | Detail | Workaround |
> |---|---|---|
> | Language support | TypeScript/JavaScript only in the current beta. Python support is under development. | None for Python PRs — MergeLens will skip them silently. |
> | Review latency | Large PRs (>500 lines changed) may take 3–5 minutes to review. | Split large PRs into smaller ones where practical. |
> | GitLab / Bitbucket | GitHub only. | None. |
>
> ---
>
> ## FAQ
>
> **Q: Does MergeLens replace human reviewers?**
>
> No. MergeLens is designed to catch mechanical issues — the kind a linter or static analyzer would flag — so human reviewers can focus on design decisions, architecture trade-offs, and domain logic. Think of it as a pre-review filter, not a replacement.
>
> ---
>
> **Status:** Beta — stable enough for daily use, but expect occasional false positives and missing edge cases. Please [report bugs](https://github.com/mergelens/mergelens/issues) with the `bug` label.

---

### Questions for Section C

**Q13.** What type of GitHub document is the MergeLens passage?

A) A Release Note
B) An Issue report
C) A README
D) A Pull Request description

**Q14.** The phrase "stable enough for daily use, but expect occasional false positives" in the Status line means:

A) The tool is fully production-ready with no known issues
B) The tool is usable day-to-day, but not every finding will be correct
C) The tool is unstable and should not be used at all
D) The tool only produces correct results on a daily basis

**Q15.** According to the Known Limitations table, what happens when a user opens a Python PR?

A) MergeLens will crash with an error
B) MergeLens will skip the PR silently — no review will be posted
C) MergeLens will automatically convert Python code to TypeScript
D) MergeLens will request the user to rewrite the PR in TypeScript

**Q16.** The `auto_approve` configuration option has a hidden constraint described outside the config table. What is it?

A) It only works on Mondays
B) It requires write access to the repository — the authenticated user must have permission to approve PRs
C) It automatically approves PRs regardless of findings
D) It only works when `severity_threshold` is set to `low`

---

## Section D: 速度轮（4 题）

**说明：** 本轮限时 4 分钟，共 4 题。请在 1 分钟内完成每道题，快速判断文档类型或定位关键信息。

---

### Item D1

> **v3.0.0 — BREAKING CHANGES**
>
> - Removed the deprecated `useAsync` hook. Migrate to `useAsyncFn` — see [migration guide](https://example.com/migrate).
> - `useLocalStorage` now throws on quota exceeded instead of silently failing.
> - Dropped support for React 16. React 17+ is now the minimum.

**Q17.** This snippet is from a:

A) README
B) Release Note
C) Issue report
D) Pull Request description

---

### Item D2

> **`gh issue list`**
>
> List issues in a GitHub repository.
>
> ```
> gh issue list [flags]
> ```
>
> - `--assignee` — Filter by assignee
> - `--label` — Filter by label (comma-separated)
> - `--limit` — Maximum number of issues to fetch *(default: 30)*
> - `--state` — Filter by state: `open`, `closed`, or `all` *(default: open)*

**Q18.** What is the default value for `--limit`?

A) 10
B) 20
C) 30
D) 50

---

### Item D3

> This skill is currently in **alpha**. Its interface and behavior are subject to change without notice. It may produce incomplete or incorrect results. **Do not rely on it for production workflows.** Feedback is welcome via GitHub Issues.

**Q19.** What is the risk level communicated by this block?

A) Stable and production-ready
B) Experimental but approaching stability
C) Highly unstable — not suitable for production, behavior may change unpredictably
D) Deprecated and scheduled for removal

---

### Item D4

> ### Reproduce
>
> 1. `git clone https://github.com/example/repo.git`
> 2. `cd repo && npm install`
> 3. `npm run build`
> 4. Observe: the build hangs at 74% indefinitely
>
> ### Environment
>
> - OS: macOS 14.5
> - Node: 20.11.0
> - npm: 10.2.4

**Q20.** The numbered steps followed by an observation pattern identifies this as:

A) A README's installation guide
B) An Issue report's reproduction steps
C) A Release Note's upgrade instructions
D) A Pull Request's testing checklist

---

## 参考答案与解析（Answer Key）

### Section A: GitHub 仓库结构掌握

| 题号 | 答案 | 解析 |
|------|------|------|
| Q1 | C | 该片段包含项目简介、安装命令、用法示例和文档链接——这是 README 的经典结构。场景 01 源包中明确指出 README 通常以项目名称/简介开头，随后是 Installation、Usage 等标准化小节。PR description 以变更摘要为核心（"This PR..."），Release Note 以版本号和小节标题为核心（"v2.4.1 / Patch Changes"），Issue 以 bug 描述/复现步骤为核心。 |
| Q2 | C | "for the hundredth time" 是开发者常见的夸张表达，用于强调某个问题已被反复遇到、令人厌倦。"the hundredth time" 表明"又双叒叕要写一遍这段代码"——这正是库存在的原因：封装重复劳动。选项 A 是对数字的字面误解。此类"强调减少 boilerplate"的语言模式在场景 01 的 README 源包中反复出现。 |
| Q3 | B | 关键特征：`v2.4.1` 版本号、`Patch Changes` 小节标题、`Contributors` 致谢块。场景 01 源包中 Release Note 的典型结构："版本号 → 变更类型小节 → 具体条目（带 Issue/PR 编号）→ Contributors"。README 不会有版本号小标题堆叠；Issue 不会有 Contributors 列表。 |
| Q4 | B | `#342` 是 GitHub 的 Issue/PR 编号惯例。场景 01 的 Release Note 源包中大量使用 `(#NNN)` 或 `#NNN` 来追溯变更对应的 Issue 或 PR。这不是版本号（v2.4.1 才是），不是代码行号，也不是用户数量。 |
| Q5 | D | 关键结构信号：`Bug:` 前缀标题、`Describe the bug` / `To Reproduce` / `Expected behavior` 小节划分。这是 GitHub Issue 的 Bug Report 模板结构，场景 01 源包中有详细示例。README 不会有"To Reproduce"小节；Release Note 不会有"Expected behavior"对比。 |
| Q6 | B | "attempts to call `setState` on an unmounted component" 描述的是 React 中的经典反模式——组件卸载后仍试图更新状态。这句话直接指出了 bug 的根因。选项 A 错误，原文未描述修复；C 和 D 与语义相反。场景 01 的 Issue 源包中，bug 报告的 Describe the bug 小节常精确描述技术根因。 |

---

### Section B: AI 工具描述精读

| 题号 | 答案 | 解析 |
|------|------|------|
| Q7 | C | 原文中 `--title` 后面标注了 `*(required)*`——这是唯一带有此标注的 flag。场景 02 的 CLI 工具描述源包中，required 标记通常以斜体/加粗/星号包围的形式出现，与 optional/default 形成明确对比。 |
| Q8 | B | 原文 `*(default: current branch)*` 的含义是：如果你不传 `--head`，命令自动使用当前所在分支。场景 02 源包中大量使用 `(default: ...)` 语法来标记可选参数的自动行为。选项 A、C、D 均与此语义不符。 |
| Q9 | B | "Experimental" 是场景 02 源包中定义的稳定性标签之一，表示功能处于早期阶段，API 和行为可能发生变化，不保证向后兼容。与 Stable（生产就绪）、Deprecated（即将移除）、Alpha（可能不完整）形成层级对比。选项 C 描述的是 Deprecated 状态，并非 Experimental。 |
| Q10 | B | "Maximum call depth: 3 rounds" 是一个带有具体数值的硬性操作约束（hard operational constraint），不是建议。场景 02 源包中区分"推荐（recommended）"与"限制（limitation/constraint）"的关键在于：限制有明确的阈值和触发后的行为描述。这里的行为是"asking for human input"，是一个具体的程序行为，而非使用建议。 |
| Q11 | B | "will not activate" 使用了绝对的否定将来时态，表达硬性需求而非建议。场景 02 的插件描述源包中，类似 "will not work"、"requires"、"must" 等绝对性语言标志着不可协商的约束条件。选项 A 将绝对条件弱化为性能降级，C 添加了原文没有的交互行为，D 是范围缩小的误读。 |
| Q12 | B | 原文明确："nested configs in sub-packages are not auto-detected"。VS Code workspace 开在根目录时，`apps/web/tailwind.config.ts` 在子包中而非根目录，因此不会被自动检测到。场景 02 的 monorepo 注意事项是常见的"隐性约束"考点——表面上支持 monorepo，实际上有严格的路径限制。 |

---

### Section C: 综合场景题

| 题号 | 答案 | 解析 |
|------|------|------|
| Q13 | C | 综合信号：项目名称 `# MergeLens` 开头 → 徽章（npm version, License, Status）→ 功能介绍 → Configuration → Known Limitations → FAQ → Status。这是 GitHub README 的完整结构。Release Note 以版本号为核心，Issue 以 bug 描述为核心，PR 以变更摘要为核心。场景 01 的 README 源包中提供了完整的结构模板。 |
| Q14 | B | "stable enough for daily use" 肯定了日常可用性；"but expect occasional false positives" 添加了限定条件——不是 100% 准确。场景 02 源包中，Beta 状态的典型描述就是"可用但不完美"（usable but imperfect），与 Experimental（不稳定）、Stable（无已知问题）形成对比。 |
| Q15 | B | Known Limitations 表格中 Python 行明确："Workaround: None for Python PRs — MergeLens will skip them silently." "skip silently" 意味着不会有任何输出——不报错、不崩溃、不提示，静默跳过。场景 02 源包强调"静默行为（silent behavior）是最容易被忽略的约束类型"，因为用户可能意识不到工具什么都没做。 |
| Q16 | B | 原文在 Configuration 下方有专门的 ⚠️ 块："The `auto_approve` feature requires write access to the repository. MergeLens cannot approve PRs on repositories where the authenticated user has read-only permissions." 这个约束独立于配置表格之外，属于"隐藏条件"。场景 02 源包强调"关键约束常常藏在正文段落中，而非表格或列表中"。 |

---

### Section D: 速度轮

| 题号 | 答案 | 解析 |
|------|------|------|
| Q17 | B | 最快判断信号：`v3.0.0` 版本号 + `BREAKING CHANGES` 大写标题（语义版本号中 MAJOR 版本变更 = 不兼容变更）。Release Note 的速度识别特征：版本号 + 大写变更类别。场景 01 源包中 BREAKING CHANGES 是独立的醒目小节。 |
| Q18 | C | `*(default: 30)*` 直接给出了默认值。速度题无需理解上下文，只需定位关键词 `default`。场景 02 的 CLI 选项描述中，`(default: N)` 是固定的信息定位模式。 |
| Q19 | C | "alpha" + "subject to change without notice" + "Do not rely on it for production workflows" 综合判断为最高风险等级。场景 02 源包中定义了稳定性标签的层级：Stable > Beta > Experimental > Alpha > Deprecated。Alpha 的特征是"接口和行为可能无通知变化" + "不可用于生产"。 |
| Q20 | B | 三段式结构：Reproduce（编号步骤）→ Observation（观察现象，以"Observe:"开头）→ Environment（环境信息）。这是 Issue report 的 Bug 复现模板，场景 01 的 Issue 源包中有标准示例。速度识别关键词："Reproduce" + "Observe" + 环境版本号。 |

---

## 评分与行动指南（Scoring and Action Guide）

### 分数计算

每题 1 分，满分 20 分。按以下区间执行后续计划：

| 分数区间 | 等级 | 后续行动 |
|----------|------|----------|
| 16–20 | **通过** | 可直接进入场景 03（Operational GitHub）、04（Tool Configuration）、05（Tool Integration）。基础阅读技能已就位，操作场景中可以专注于操作本身而非术语理解。 |
| 11–15 | **有条件通过** | 具备基本意识，但部分阅读技能不够稳定。在进入场景 03 之前，根据下方"技能诊断表"定位薄弱点，回到场景 01 或 02 的源包中针对性复习相关小节（见下方复习目标）。建议复习时间不超过 1 小时。 |
| 0–10 | **未通过** | 核心阅读识别技能尚未建立。建议使用 Gemini 辅导模式（/tutor 功能），加载薄弱场景的源包材料进行逐段辅导和即时问答练习。重新辅导完成后再进行本测试。不建议跳过辅导直接进入操作场景——操作场景假设你已具备基础阅读能力，不会重新解释术语和文档结构。 |

### 复习目标（针对 11–15 分区间的学员）

- **Section A 正确率低于 4/6：** 回到场景 01 源包，重新阅读"GitHub 文档类型识别指南"部分，重点训练"看结构信号判断文档类型"的能力（版本号 vs 项目标题 vs Bug 描述模板 vs 变更摘要）。
- **Section B 正确率低于 4/6：** 回到场景 02 源包，重新阅读"约束 vs 建议的语言模式"和"稳定性标签体系"，重点区分 "required" / "must" / "will not"（硬约束）vs "recommended" / "should" / "consider"（建议）的语言差异。
- **Section C 正确率低于 3/4：** 这是综合应用能力的薄弱信号。回到场景 01 和 02 源包，练习在长文档中跨小节定位信息和交叉比对不同的描述来源（功能介绍 vs 配置说明 vs 已知限制 vs FAQ）。
- **Section D 正确率低于 3/4：** 速度轮低分说明识别模式尚未自动化。使用场景 01 和 02 源包中的示例进行闪卡式训练——看片段后 15 秒内说出文档类型和关键信息。

---

## 技能诊断表（Skills Diagnostics）

下表帮助你将每道错题映射到具体的阅读技能缺口。如果你答错了某道题，查看对应的"暴露能力"列，回到场景源包中针对该能力进行补强。

| 题号 | 所属能力维度 | 答错说明什么 | 对应场景源包小节 |
|------|-------------|-------------|-----------------|
| Q1, Q3, Q5, Q13, Q17 | **文档类型识别** — 通过结构信号判断文档类型 | 尚未建立基本的文档类型视觉模式：版本号=Release Note，Bug标题+复现步骤=Issue，项目标题+安装+用法=README | 场景 01 / GitHub 文档类型识别指南 |
| Q2, Q6 | **开发者意图解读** — 理解开发者社区常见的修辞和语言习惯 | 对夸张表达（"the hundredth time"）、技术反模式描述（"setState on unmounted component"）等语言习惯不够敏感，容易按字面意思误解 | 场景 01 / Issue 和 README 中的开发者语言模式 |
| Q4 | **GitHub 平台惯例** — 理解 `#NNN` Issue/PR 引用和 `Closes #NNN` 关闭关键字 | 不熟悉 GitHub 平台的 Issue/PR 编号引用惯例 | 场景 01 / GitHub 跨文档引用惯例 |
| Q7, Q8, Q18 | **CLI 选项描述阅读** — 从命令行工具的参数表中提取 required/default 信息 | 对 `*(required)*` 和 `*(default: N)*` 标记不敏感，尚未建立快速扫描参数表的自动化模式 | 场景 02 / CLI 工具描述的阅读策略 |
| Q9, Q14, Q19 | **稳定性标签解读** — 理解 Experimental/Beta/Alpha/Stable 的确切含义和风险等级 | 将稳定性标签当作装饰性文字而非功能性信息，未能区分各标签的风险等级和行为承诺 | 场景 02 / 工具稳定性标签体系 |
| Q10, Q11, Q12 | **约束 vs 建议的区分** — 从描述文案中精确判断硬性约束（不满足则无法工作）vs 软性建议 | 对"will not activate"、"maximum call depth: 3 rounds"、"not auto-detected"等绝对性语言不够警觉，将其与"recommended"等软建议混为一谈 | 场景 02 / 约束与建议的语言模式 |
| Q15 | **隐性约束发现** — 从 Known Limitations 表格的 Workaround 列发现"静默跳过"行为 | "skip silently"意味着工具不会报错也不会产生任何输出——这类静默行为容易被忽略，但却是最危险的约束类型 | 场景 02 / 隐性与显性约束的区分 |
| Q16 | **表格外隐藏条件** — 发现独立于表格/列表之外的约束陈述 | 关键约束（"requires write access"）隐藏在 ⚠️ 段落中，而非配置表格内。仅阅读表格会遗漏此信息 | 场景 02 / 隐性与显性约束的区分 |
| Q20 | **Issue 结构理解** — 识别 Reproduce → Observe → Environment 三段式模板 | 对环境信息栏的意义和 Issue 的 Bug 复现模板结构（编号步骤 + 观察现象 + 环境信息）不够熟悉 | 场景 01 / Issue 的结构与阅读策略 |

---

## 附录：答题纸（Answer Sheet）

```
姓名：_______________  日期：_______________

Section A: GitHub 仓库结构掌握
Q1: ____    Q2: ____    Q3: ____    Q4: ____
Q5: ____    Q6: ____

Section B: AI 工具描述精读
Q7: ____    Q8: ____    Q9: ____    Q10: ____
Q11: ____   Q12: ____

Section C: 综合场景题
Q13: ____   Q14: ____   Q15: ____   Q16: ____

Section D: 速度轮
Q17: ____   Q18: ____   Q19: ____   Q20: ____

总分：____ / 20    正确率：____%
```
