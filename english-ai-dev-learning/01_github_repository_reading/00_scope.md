# 00 — Scenario Scope 与学习地图

## What This Scenario Covers

本场景训练你**快速读懂 GitHub 仓库的"门面"**——README、Issues、PRs、Release Notes 这些你不是在读代码、而是在读"人"的内容。

你会反复接触以下类型的原文材料：

- **README 各标准段落** — Description, Installation, Usage, Contributing, License。例如 "A lightweight CLI tool for managing multiple Git worktrees" 和 "Install via `pip install git-worktree-manager`"。
- **Issue 报告与讨论** — bug report 的结构（"Steps to reproduce", "Expected behavior", "Actual behavior"），feature request 的话术（"It would be great if..."），maintainer 的回应模式（"Thanks for reporting this. I can reproduce on v2.1.0 but not on v2.0.5."）。
- **PR 描述和 Review 评论** — "Closes #123", "This PR introduces a breaking change", "LGTM, just one nit: could you extract this into a helper?"。
- **Release Notes / Changelog** — "Added support for Python 3.12", "Fixed a race condition in the connection pool", "Deprecated: the `--legacy` flag will be removed in v3.0"。
- **Commit 消息** — 约定俗成的写法：`fix: handle null pointer in auth middleware`, `feat: add retry with exponential backoff`, `chore: bump dependencies`。
- **Badge 和仓库元数据** — `![Build Status](...)`, `![npm version](...)`, `![License: MIT](...)` 等一行图标传达了 build 是否通过、最新版本号、License 类型。
- **项目结构文件** — CONTRIBUTING.md（怎么提 PR）、CODE_OF_CONDUCT.md（行为准则）、SECURITY.md（漏洞报告流程）这些文件的固定开头模式和关键信息点。

核心训练目标：**60 秒内扫完一个陌生仓库的首页，能准确回答——这项目干什么的、怎么装、还在维护吗。**

## What This Scenario Deliberately Excludes

- **写** Issues / PRs / Release Notes（那是 scenario 05 的事）
- 深入阅读源代码（这是英文阅读训练，不是代码阅读训练）
- Git 操作本身（CLI 命令英语归 scenario 03）
- Review 代码质量或逻辑正确性
- 开源社区运营策略

## Prerequisites

- **无硬依赖**——这是整个 curriculum 的入口场景。你只需要能打开 GitHub 网页。
- 如果已经能认出 `git clone`, `npm install`, `pip install` 这些高频命令，你会更快上手——但不是必须。
- 也可以从 **02_ai_tools_plugins_skills** 开始，如果你的主要痛点是"看不懂 AI 工具的说明页"。

## Feeds Into

本场景是所有后续场景的基础——后续每个场景都假设你具备快速扫读仓库文档的能力：

- **02_ai_tools_plugins_skills** — 多数 AI 工具以 GitHub repo 形式发布，README 模式已熟。
- **03_cli_config_errors** — repos 里到处是 CLI 安装和配置指令。
- **04_documentation_navigation** — README 是迷你文档，结构识别能力直接迁移。
- **05_simple_english_prompting** — Issue/PR 的写作模式来自阅读积累。
- **06_light_listening_for_dev_ai** — 演示视频中常出现 "as you can see in the README" 这类引用。

## Complements

- **03_cli_config_errors** — 很多仓库 README 的 Installation 段就是 CLI 命令集合。两边交叉练习效果好。
- **04_documentation_navigation** — 从 README 结构感到大型文档站导航，是自然延伸。

## Exit Criteria（学完后你能做什么）

完成本 scenario 后，面对一个没见过的 GitHub 仓库首页，你能：

1. **60 秒扫读**：what the project does, how to install it, whether it looks maintained
2. **10 秒区分 Issue vs. PR**：只看标题和第一行就能判断是问题报告还是代码变更提案
3. **定位贡献门槛**：在 CONTRIBUTING.md 中快速找到 "Before submitting a PR, make sure to..." 这类前置要求
4. **识别状态信号**：badge 的颜色和文字、last commit 日期、release 频率——判断项目是活跃的还是休眠的
5. **分辨社区沟通语调**：formal vs. informal，direct vs. diplomatic——例如 "We welcome contributions!" vs. "Please ensure all tests pass before submitting."

## Key Text Types Covered

| 文本类型 | 典型位置 | 示例片段 |
|---|---|---|
| README sections (Description/Installation/Usage) | repo 首页 `README.md` | "A fast, opinionated formatter for Python code. Install: `pip install black`." |
| Issue report (bug/feature) | Issues tab | "**Describe the bug** A clear and concise description... **To Reproduce** Steps: 1. ..." |
| PR description + review comment | Pull Requests tab | "This PR adds retry logic for timeout errors. Closes #42." / "LGTM! Just one minor thing—could you add a test for the edge case where `response` is null?" |
| Release notes / Changelog | Releases tab, `CHANGELOG.md` | "## v2.1.0 (2025-06-15) ### Added - Support for custom templates ### Fixed - Crash on empty config file" |
| Commit message | commit history | `fix(auth): handle expired tokens gracefully` |
| Badge bar | README 顶部 | `[![CI](https://github.com/.../actions/workflows/ci.yml/badge.svg)](...)` |
| CONTRIBUTING.md excerpt | `CONTRIBUTING.md` | "All contributions must pass `cargo fmt` and `cargo clippy` before review." |

## Estimated Time

- **2-3 sessions**，每 session 约 30 分钟（Gemini 对话引导 + 实时仓库扫读练习）
- **30-45 分钟**课后自主练习（扫陌生仓库首页并口头总结）
- **15-20 分钟** quiz（计时：每个仓库 60 秒扫读，回答 4 个核心判断问题）
