# Teach Skill Pack：GitHub 仓库阅读场景

## 场景说明

本场景训练学员快速识别 GitHub 仓库文档的结构模式：README 分区、Issue/PR 模板与讨论约定、Release Notes 版本语言、badge 信息密度、贡献指南与行为准则的约定句式。教学核心是**建立仓库文档的结构感**——打开一个陌生仓库，能在 2 分钟内定位：这个项目做什么、怎么装、怎么用、当前处于什么阶段、社区怎么协作。

---

## 1. 产出物清单

本 skill pack 包含以下教学产出物：

| 序号 | 产出物 | 类型 | 说明 |
|------|--------|------|------|
| 1 | Lesson 1：Reading README Files — Identifying Project Identity | HTML 课件 | 教学生识别 README 分区结构、badge 含义、安装与使用声明 |
| 2 | Lesson 2：Reading Issues and Pull Requests — Discussion Patterns | HTML 课件 | 教学生识别 Issue 类型、PR review 语言、决议信号与 closing 句式 |
| 3 | GitHub Repo Reading Cheat Sheet | 参考文档 | 1-2 页速查表，覆盖 README / Issue-PR / Release / Governance 四大区域 |
| 4 | Quiz + Answer Key | 测验 | 12-15 题，聚焦结构识别与信号词匹配 |
| 5 | Learning Record | 学习记录模板 | 场景专属字段 |

---

## 2. HTML Lesson 1 模板

**课题**：Reading README Files — Identifying Project Identity

### 2.1 Hook（引子）

> 展示一个精简版 README 片段，让学生在 30 秒内圈出：这个项目是做什么的？怎么安装？

示例素材（仿真实 README 结构，license-safe 自创）：

```markdown
# [Project] RetryKit

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Python](https://img.shields.io/badge/python-3.10+-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A lightweight retry library for unreliable HTTP calls.
Handles exponential backoff, jitter, and circuit breaking out of the box.

## Installation

```bash
pip install retrykit
```

## Quickstart

```python
from retrykit import RetryClient

client = RetryClient(max_retries=3, backoff_factor=0.5)
response = client.get("https://api.example.com/data")
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.
Pull requests welcome — please open an issue first to discuss what you'd like to change.
```

问题：
1. What does RetryKit do? Which sentence tells you?
2. What do you need before you can use it? （Which badge answers this?）
3. If you want to contribute, what must you do before opening a PR?

### 2.2 Understand（概念建立）

用 ASCII 结构图拆解典型 README 的分区布局与阅读顺序：

```
┌──────────────────────────────────────────────────────────┐
│  README STRUCTURE — 阅读优先级                            │
│                                                          │
│  [Badges Row]          ← 一瞥：语言/版本/CI/许可证/下载量    │
│       │                                                  │
│       ▼                                                  │
│  [Project Title + Tagline]  ← 一句话身份声明 + 项目定位      │
│       │                                                  │
│       ▼                                                  │
│  [Installation Section] ← 约 80% 读者在此跳转执行           │
│       │                                                  │
│       ▼                                                  │
│  [Quickstart / Usage]   ← 最小可用示例，验证安装成功          │
│       │                                                  │
│       ▼                                                  │
│  [Features / Why]       ← 选读：与其他方案的区别             │
│       │                                                  │
│       ▼                                                  │
│  [Contributing / License] ← 决定是否参与/能否使用             │
│                                                          │
│  ★ 80/20 法则：Badges + 第一段 + Install + Quickstart     │
│    覆盖 80% 的仓库评估需求。其余按需深读。                    │
└──────────────────────────────────────────────────────────┘
```

### 2.3 Memorize（记忆锚点）

README 各区段常见 chunk 类型速记表：

| Chunk 类型 | 信号词/句式 | 示例 | 出现位置 |
|------------|-------------|------|---------|
| 项目身份声明 | `A … for …`, `… that …`, `… to help you …` | *A lightweight retry library for unreliable HTTP calls.* | Title 下方第一段 |
| 安装指令 | `pip install`, `npm i`, `go get`, `brew install` | *pip install retrykit* | Installation / Quickstart |
| 最小可用示例 | 代码块紧随安装指令之后 | *from retrykit import RetryClient* | Quickstart / Usage |
| Badge 信息块 | `![](...)` 序列，含颜色关键词 | *build-passing-brightgreen*, *python-3.10+-blue* | 文档最顶部 |
| 贡献约定 | `open an issue first`, `discuss before`, `PR welcome` | *Please open an issue first to discuss what you'd like to change.* | Contributing |
| 许可证声明 | `MIT`, `Apache-2.0`, `GPL-3.0` | *license-MIT-green* | Badge 行 + 底部 License |
| 状态/成熟度标记 | `alpha`, `beta`, `stable`, `WIP`, `unmaintained` | *WIP — APIs may change without notice.* | Badge 或 Title 下方 |

### 2.4 Practice（练习任务，共 4 题）

**Task 1** — 分区匹配
> 给出一个 README 的各段（顺序打乱），让学生拖入正确的分区位置：Badges / Identity / Installation / Quickstart / Contributing。

**Task 2** — Badge 解码
> 展示一行 badges（`build-failing-red`, `python-3.8+-blue`, `license-Apache--2.0-orange`, `coverage-85%25-green`），让学生回答：
> - Which badge tells you the minimum Python version?
> - Which badge indicates a problem with the current code?
> - What license does this project use?

**Task 3** — 安装语句提取
> 给出 3 个不同技术栈的 README 安装段（Python pip、Node npm、Go module），让学生提取出可直接复制执行的安装命令，并判断每个项目的运行时依赖。

**Task 4** — 贡献路径判断
> 给出一个 README 的 Contributing 段落，学生判断：
> - 可以直接提 PR 还是必须先开 Issue？
> - 有没有 CLA（Contributor License Agreement）要求？
> - 代码风格是否有强制检查（lint/format hook）？

---

## 3. HTML Lesson 2 模板

**课题**：Reading Issues and Pull Requests — Discussion and Decision Patterns

### 3.1 Hook（引子）

> 展示一个真实风格的 Issue，问学生：这个 Issue 在报告什么？作者期望的解决方案是什么？

示例素材（license-safe 自创）：

```markdown
## Bug Report: `RetryClient` hangs when timeout is 0

**Describe the bug**
When `timeout=0` is passed to `RetryClient.get()`, the client
hangs indefinitely instead of raising a `ValueError` as documented.

**To Reproduce**
```python
client = RetryClient(timeout=0)
client.get("https://httpbin.org/delay/5")  # hangs forever
```

**Expected behavior**
Should raise `ValueError("timeout must be > 0")` immediately.

**Environment**
- retrykit version: 1.2.0
- Python version: 3.11.4
- OS: macOS 14.2
```

问题：
1. Is this a bug report, a feature request, or a question?
2. What is the exact condition that triggers the bug?
3. What does the reporter expect to happen instead?

### 3.2 Understand（Issue/PR 结构拆解）

Issue 与 PR 的结构对比图：

```
┌──────────────────────────────────────────────────────────┐
│  ISSUE vs PULL REQUEST 结构对比                            │
│                                                          │
│  ISSUE                               PULL REQUEST         │
│  ┌──────────────────────┐           ┌──────────────────┐  │
│  │ Title (问题摘要)       │           │ Title (改动摘要)   │  │
│  │ Labels (分类标签)      │           │ Labels + Review    │  │
│  ├──────────────────────┤           │   Status           │  │
│  │ Template Sections:    │           ├──────────────────┤  │
│  │  • Describe the bug   │           │ Description:       │  │
│  │  • To Reproduce       │           │  • What changed    │  │
│  │  • Expected behavior  │           │  • Why             │  │
│  │  • Environment        │           │  • Linked Issue    │  │
│  ├──────────────────────┤           ├──────────────────┤  │
│  │ Discussion Thread     │           │ Review Comments    │  │
│  │  (排查对话)            │           │  (审查意见)         │  │
│  ├──────────────────────┤           ├──────────────────┤  │
│  │ Resolution:           │           │ Resolution:        │  │
│  │  • closed as fixed    │           │  • merged          │  │
│  │  • closed as duplicate│           │  • closed w/o merge│  │
│  │  • closed as wontfix  │           │  • draft → ready   │  │
│  └──────────────────────┘           └──────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

Issue 标签语言速查：

```
LABEL LANGUAGE FAMILY
│
├── [Type Labels]          ← 这条 Issue 的性质
│     bug, enhancement, feature-request, question, docs
│
├── [Priority / Severity]  ← 紧急程度
│     critical, high, medium, low, P0, P1, P2
│
├── [Status Labels]        ← 处理状态
│     triaged, in-progress, blocked, needs-repro, waiting-for-author
│
├── [Area Labels]          ← 影响范围
│     area:cli, area:api, area:docs, area:ci
│
└── [Resolution Labels]    ← 如何关闭
│     wontfix, duplicate, invalid, stale, completed
```

### 3.3 Memorize（按 Issue/PR 交互阶段分类记忆）

| 交互阶段 | 典型信号词/句式 | 真实场景示例 |
|----------|---------------|-------------|
| 报告问题 | `Describe the bug`, `To Reproduce`, `Expected behavior`, `Actual behavior` | *When timeout=0 is passed, the client hangs indefinitely.* |
| 请求功能 | `Feature request`, `It would be great if`, `I wish … could`, `Proposal:` | *It would be great if RetryClient supported async context managers.* |
| 排查对话 | `Could you try …?`, `What version of …?`, `I can reproduce this on …`, `This seems related to …` | *Could you try with the latest main branch? The timeout handling was refactored last week.* |
| PR 审查-批准 | `LGTM`, `Looks good to me`, `Approved`, `:+1:`, `Ship it` | *LGTM — just one minor nit about the docstring and we're good.* |
| PR 审查-修改请求 | `nit:`, `suggestion:`, `Could we …?`, `What about …?`, `I wonder if …` | *nit: could we rename `retry` to `retries` for consistency with the stdlib?* |
| PR 审查-阻塞 | `blocking:`, `This will break …`, `We need to handle … first` | *blocking: this will break users on Python 3.8 because of the walrus operator.* |
| 关闭/决议 | `Closed as …`, `Fixed in …`, `Resolved by #…`, `Duplicate of #…`, `Stale — closing` | *Closed as fixed in v1.3.0 via #247.* |

### 3.4 Practice（练习任务，共 4 题）

**Task 1** — Issue 分类
> 给出 5 个 Issue 标题，让学生拖入对应类型栏：Bug Report / Feature Request / Question / Documentation / Support。
> 示例标题：*"Add support for async context managers"* → Feature Request

**Task 2** — PR Review 语言判断
> 展示 6 条 PR review comment，让学生标注每条属于哪个审查动作：Approval / Nit / Suggestion / Blocking Concern / Question。

**Task 3** — Closing 信号提取
> 给出 4 条 Issue 关闭 comment，让学生提取：
> - 关闭原因（fixed / duplicate / wontfix / stale）
> - 是否有替代方案（"use X instead"）
> - 是否关联了其他 Issue/PR（"Resolved by #..."）

**Task 4** — 模板填空
> 给出一个不完整的 Issue 报告（缺少 Environment 和 Expected behavior），让学生补充完整，并用英文写出简短的排查回应（如 *Could you share the full traceback?*）。

---

## 4. 参考文档：GitHub Repo Reading Cheat Sheet

**定位**：紧凑 1-2 页速查表，学员可在阅读任何 GitHub 仓库文档时对照使用。

### 四大区域

#### 4.1 README 结构语言

| Pattern | Signal Words | 回答的问题 |
|---------|-------------|-----------|
| 身份声明 | `A … for …`, `… that lets you …`, `… to [verb] …` | 这个项目是做什么的？ |
| 技术栈 Badge | `![](...-blue)`, `![](...-python-...)` | 用什么语言/版本？ |
| CI/CD 状态 | `build-passing`, `build-failing`, `coverage-N%` | 代码是否健康？ |
| 安装指令 | `pip install`, `npm i`, `go get`, `cargo add` | 怎么装？ |
| 最小示例 | 紧跟 "## Usage" 的代码块 | 怎么用第一行？ |
| 贡献入口 | `CONTRIBUTING.md`, `open an issue first`, `PR welcome` | 我能参与吗？ |
| 许可证 | `MIT`, `Apache-2.0`, `GPL-3.0`, `BSL` | 能商用吗？ |

#### 4.2 Issue 与 PR 语言

| Pattern | Signal Words | 回答的问题 |
|---------|-------------|-----------|
| Bug 模板字段 | `Describe the bug`, `To Reproduce`, `Expected behavior`, `Environment` | 问题是什么/怎么复现？ |
| Feature 请求 | `Feature request`, `Proposal:`, `It would be great if` | 要加什么功能？ |
| 排查对话 | `Could you …?`, `I can reproduce …`, `What version …?` | 在排查什么问题？ |
| PR 批准 | `LGTM`, `Approved`, `Ship it`, `:+1:` | 审查通过了吗？ |
| PR 修改建议 | `nit:`, `suggestion:`, `Could we …?` | 需要改什么？ |
| 修复关闭 | `Fixed in …`, `Resolved by #…` | 怎么解决的？ |

#### 4.3 Release Notes 语言

| Pattern | Signal Words | 回答的问题 |
|---------|-------------|-----------|
| 新功能 | `Added`, `New:`, `Introducing`, `Support for …` | 加了什么？ |
| 修复 | `Fixed`, `Resolved`, `Patched` | 修了什么 bug？ |
| 破坏性变更 | `BREAKING`, `Breaking change`, `Removed`, `Deprecated` | 需要改我的代码吗？ |
| 安全补丁 | `Security`, `CVE-`, `Vulnerability` | 有安全风险吗？ |
| 依赖升级 | `Bump … from … to …`, `Upgraded`, `Updated dependency` | 依赖变了吗？ |
| 版本号约定 | `x.y.z`, `major.minor.patch`, `semver` | 这次升级有多大？ |

#### 4.4 治理与社区文档标签

| 文档类型 | 典型内容块 | 信号词 |
|---------|-----------|--------|
| CONTRIBUTING.md | 开发环境搭建 + 代码风格 + PR 流程 | `Set up`, `Run tests`, `Code style`, `Pull request process` |
| CODE_OF_CONDUCT.md | 行为准则 + 举报渠道 | `Expected behavior`, `Unacceptable behavior`, `Enforcement`, `Reporting` |
| SECURITY.md | 漏洞报告流程 | `Reporting a Vulnerability`, `Supported versions`, `Disclosure policy` |
| CHANGELOG.md | 按版本排列的变更条目 | `[x.y.z] - YYYY-MM-DD`, `Added`, `Changed`, `Fixed`, `Removed` |
| LICENSE | 许可证全文 | `Permission is hereby granted`, `THE SOFTWARE IS PROVIDED "AS IS"` |

---

## 5. 测验生成

**范围**：覆盖 README 结构识别、badge 解码、Issue 分类、PR review 语言判断、Release Notes 语义识别、治理文档导航六大块。

**题型分布**：
- 选择题（单选）：6 题 — 给出一段仓库文档摘录，选出其分区类型或隐含信息
- 判断题：4 题 — 给出一句摘录，判断其功能（如 *"Fixed a race condition in the connection pool" 这句话来自 Release Notes 的 bug fix 部分 → 对/错*）
- 匹配题：3-5 题 — 将信号词/句式与对应的文档区域或语义类型配对

**样例题目**：

> **Q1.** A badge says `![Python](https://img.shields.io/badge/python-3.10+-blue)`. What does `3.10+` tell you?
> A. The project only works on Python 3.10 exactly
> B. The project requires Python 3.10 or newer
> C. The project was built with Python 3.10
> D. The project supports Python up to version 3.10
>
> **Answer:** B — `X.X+` 在依赖声明中表示"最低版本为 X.X，兼容更高版本"。A 错在 only/exactly，C 混淆了 built-with 和 requires，D 混淆了上限和下限方向。

> **Q2.** True or False: In a PR review comment, `nit:` signals a blocking concern that must be addressed before merging.
>
> **Answer:** False — `nit:` 是 nitpick 的缩写，表示微小的、可选的改进建议，不是阻塞性问题。Blocking concern 通常用 `blocking:` 或直接说 `This will break …`。

> **Q3.** Match each Release Notes entry to its semantic type:
> | Entry | Type |
> |-------|------|
> | `Added support for Python 3.12` | New Feature |
> | `BREAKING: removed the legacy sync API` | Breaking Change |
> | `Fixed a memory leak in connection pooling` | Bug Fix |
> | `Bump requests from 2.28.0 to 2.31.0` | Dependency Upgrade |
> | `CVE-2024-1234: patched XML parsing vulnerability` | Security Fix |

**Answer Key 要求**：每题附中文解释，说明为什么正确答案是对的、错误选项为什么错，并指出关键信号词。

---

## 6. 学习记录

场景专属字段（在通用 Learning Record 基础上追加）：

| 字段 | 说明 |
|------|------|
| `scenario` | `"github-repository-reading"` |
| `repo_sections_mastered` | 学员已掌握的仓库文档区域列表（README / Issue / PR / Release / Contributing / Security / Changelog） |
| `badge_decoding_accuracy` | Badge 解码正确率（来自 Quiz 的 badge 相关题目） |
| `issue_classification_accuracy` | Issue 类型分类正确率（Bug / Feature / Question / Docs） |
| `pr_review_language_recognition` | PR review 语言识别正确率（Approval / Nit / Suggestion / Blocking） |
| `practical_tasks_completed` | 完成的 Practice 任务数（共 8 题，两课各 4 题） |
| `cheat_sheet_used` | 学员是否在测验中参考了 Cheat Sheet（boolean） |
| `common_errors` | 高频错误类型记录（如"常把 Breaking Change 当成 Bug Fix""分不清 nit 和 blocking"） |
| `recommended_review` | 是否建议重练某课（基于 Quiz 正确率阈值 < 70%） |
| `structure_scan_speed` | 30 秒扫读后能否正确说出仓库用途和安装方式（boolean，由 Gemini 对话验证或 Teach lesson 自评） |

---

## 附录：给 Teach Skill 的生成指令摘要

当 Teach skill 被调用时，按以下顺序生成产出物：

1. 读取本 skill pack 文档，解析各产出物模板
2. 读取 `07_source_examples.md` 和 `04_must_memorize.md` 获取本场景的素材与记忆条目
3. 生成 `lesson_1_reading_readme.html` — 填充 Lesson 1 模板：
   - 素材取自 `07_source_examples.md` 中标注 `source_type: README` 的示例
   - Chunk 表取自 `04_must_memorize.md` 中 README 相关条目
   - 练习任务中的 README 片段须与本场景素材一致，不得跨场景借用
4. 生成 `lesson_2_reading_issues_prs.html` — 填充 Lesson 2 模板：
   - 素材取自 `07_source_examples.md` 中标注 `source_type: Issue` 或 `source_type: PR` 的示例
   - Review 语言示例须覆盖 approval / nit / suggestion / blocking 四种动作
5. 生成 `reference_cheat_sheet.html` — 独立可打印的速查表：
   - 布局紧凑，四大区域各占一个视觉分区
   - 包含 badge 颜色含义速查（如 green=passing, red=failing, blue=version, orange=license）
   - Section header 使用英文原文，解释性文字使用中文
6. 生成 `quiz.html` + `quiz_answer_key.html` — 12-15 题：
   - 素材片段取自本场景的 `07_source_examples.md`，不得凭空编造
   - 选择题选项长度相近，正确选项分布均匀（A/B/C/D 各约 25%）
   - Answer Key 含中文解释 + 信号词标注
7. 生成 `learning_record.json` — 预填场景字段，留空学生表现字段

**素材使用规则**：
- 所有英文示例优先取自 `07_source_examples.md`；仅当该文件未覆盖某类素材时，可自创 license-safe 示例
- 自创示例必须标注 `<!-- synthetic -->` 注释，且必须符合真实 GitHub 仓库文档的语言风格
- Chunk/pattern 条目优先取自 `04_must_memorize.md`，不可凭空发明不存在的术语

**HTML 产出物技术要求**：
- 内联样式（`<style>` 标签在 `<head>` 中），确保浏览器直接打开时排版正常
- Practice 任务优先使用交互式元素（radio/checkbox 选择、拖拽区域 placeholder），但每道题必须提供纯静态回退方案（如 `<details><summary>Show answer</summary>…</details>`），确保打印或离线阅读时可用
- Lesson 页面顶部包含面包屑导航：`Scenario 01: GitHub Repository Reading > Lesson N`
- 不使用外部 CSS/JS 依赖，单文件自包含
