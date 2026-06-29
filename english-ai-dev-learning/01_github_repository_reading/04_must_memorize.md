# Must Memorize: GitHub 仓库阅读 场景

> 目标：**瞬时识别** — 不是背拼写，不是学语法，而是在 GitHub 仓库页面、Issue、PR、Commit、Release 中一眼认出这些词并立刻知道它在说什么。
>
> 使用方式：遮住中文列，快速扫英文列，看能否脱口说出含义。卡住的地方就是你需要强化的。
>
> 本文件覆盖 GitHub 仓库阅读的 5 个维度：术语、高频词组、句型模板、文档标签、警告约束语。每条标注"你会在哪里看到它"，确保你建立的是场景和表达之间的直接映射，而非孤立词汇。

---

## 1. Terms（术语 — 单个高频词）

| English Term | Chinese Explanation | Where You Will See It |
|---|---|---|
| repository (repo) | 仓库：一个项目的完整存储空间，包含代码、文档、历史记录 | GitHub 首页："Create a new **repository**"；URL 格式 `github.com/owner/repo`；clone 路径 |
| fork | 复刻：把别人的仓库完整复制到自己账号下，用于独立修改或贡献回上游 | 仓库右上角 Fork 按钮（数字显示被 fork 次数）；"This branch is N commits ahead of the original **fork**" |
| star | 星标：收藏/点赞一个仓库；也是衡量项目受欢迎程度的关键社交指标 | 仓库右上角 Star 按钮；README badge：`![GitHub stars](https://img.shields.io/github/stars/...)` |
| issue | Issue/问题报告：用于报告 bug、提出功能请求、讨论问题的线程 | 仓库顶部 Issues 标签页；"Open an **issue** if you encounter bugs"；`Fixes #342` 中的 `#342` |
| pull request (PR) | 拉取请求/合并请求：提交代码变更，请求维护者把你的修改合并进目标分支 | 仓库顶部 Pull requests 标签页；"Submit a **pull request** with your changes"；"Draft **PR**" |
| merge | 合并：将一条分支的修改并入另一条分支 | PR 底部绿色 **Merge** 按钮（Create a merge commit / Squash and merge / Rebase and merge）；"**Merged** into main" |
| branch | 分支：代码的独立开发线，允许在不影响主线的情况下修改 | 仓库左上角分支选择器；"Switch **branches**/tags"；"Create a new **branch**"；"Protected **branch**" |
| commit | 提交：一次代码变更的快照，每个 commit 有唯一的 SHA hash 和 message | 仓库首页 Commits 链接；每个文件旁的 "Last **commit** message + time"；`git log` |
| release | 发布版本：一个稳定的、带版本号、带 release notes 的代码快照 | 仓库右侧 Releases 面板；"**Release** v2.1.0"；"Pre-**release**"（不稳定预览版） |
| tag | 版本标签：Git 中将某个 commit 标记为特定版本号（如 v1.0.0） | 分支选择器中 Tags 标签页；"Switch branches/**tags**"；release 自动基于 tag 创建 |
| badge | 徽章：README 顶部那些动态 SVG 小图标，显示 build 状态、覆盖率、版本号等 | README.md 顶部一排彩色图标：`![Build](https://...badge.svg)`；常见：build\|coverage\|npm\|license\|stars |
| CI/CD | 持续集成/持续部署：代码推送后自动运行测试、构建、部署的流水线 | 仓库顶部 Actions 标签页；PR 底部 checks 区域："**CI** / Build and test (pull_request)" |
| workflow | 工作流：GitHub Actions 中 `.yml` 文件定义的一条自动化流水线 | `.github/workflows/ci.yml`；Actions 页面左侧 "All **workflows**"；Badge 显示状态：`![CI](https://.../workflows/ci/badge.svg)` |
| action | GitHub Actions 的可复用单元：市场中的预置步骤或仓库中自定义的 job | workflow 中的 `uses: actions/checkout@v4`；Actions 市场 "Browse **Actions**"；"This **action** runs on push to main" |
| contributor | 贡献者：向项目提交过代码、文档、Issue 讨论的任何人 | 仓库首页右侧 **Contributors** 面板（头像网格）；"All **contributors** are listed in AUTHORS" |
| maintainer | 维护者：对仓库有写权限、负责审核 PR 和管理项目方向的人 | CODEOWNERS 文件；"Please be patient — **maintainers** review PRs in their spare time" |
| license | 开源许可证：规定他人如何使用、修改、分发该项目的法律文本 | 仓库首页右侧 License 标签；根目录 LICENSE 文件；README badge 中的 license 类型 |
| README | 仓库首页说明文档：项目是什么、怎么用、怎么参与的第一入口 | 仓库根目录 `README.md`；仓库首页自动渲染的 Markdown 区域 — 打开任何 GitHub 仓库第一眼看到的 |
| changelog | 变更日志：按版本记录的所有变更（新功能、修复、破坏性变更、弃用） | 根目录 `CHANGELOG.md`；Releases 页面 Release Notes 正文；遵循 keepachangelog.com 格式 |
| code of conduct | 行为准则：社区参与规范，规定什么行为可接受、什么不可接受 | 根目录 `CODE_OF_CONDUCT.md`；README 底部链接；通常引用 Contributor Covenant |
| .github | 仓库中存放 GitHub 特有配置的隐藏目录 | `.github/workflows/` — CI 配置；`.github/ISSUE_TEMPLATE/` — Issue 模板；`.github/PULL_REQUEST_TEMPLATE.md` — PR 模板；`.github/dependabot.yml` — 依赖更新 bot |

---

## 2. Chunks（词组 — 高频搭配）

| English Chunk | Chinese Explanation | Example in Context |
|---|---|---|
| Fixes #[ISSUE_NUMBER] | 修复某 Issue — PR 描述或 commit message 中的关键词，合并后 GitHub 自动关闭该 Issue | "**Fixes #342** — handle null pointer in user profile lookup when avatar is missing" |
| Closes #[ISSUE_NUMBER] | 关闭某 Issue — 语义侧重"完成需求"而非"修复 bug"，触发相同的自动关闭行为 | "**Closes #189** — add pagination controls to the search results page" |
| Resolves #[ISSUE_NUMBER] | 解决某 Issue — 与 Fixes/Closes 同族关键词，三者 GitHub 都识别，选一个用即可 | "**Resolves #501** by introducing a TTL-based cache for the expensive aggregation query" |
| This PR adds [FEATURE] | 这个 PR 添加了某功能 — PR description 开篇的标准句式 | "**This PR adds** dark mode support across all dashboard components with a system preference detector." |
| This PR fixes [BUG_DESCRIPTION] | 这个 PR 修复了某 bug — 与 adds 并列的最常见 PR 开头句式 | "**This PR fixes** a race condition where two concurrent WebSocket reconnects could create duplicate session entries." |
| Please review [CHANGES] | 请审阅某变更 — PR author 请求 reviewer 看代码的礼貌用语 | "**Please review** the refactored authentication middleware when you get a chance — I tried to keep each commit self-contained." |
| LGTM | Looks Good To Me — 代码审阅通过的口语化表述，比 Approved 更随意但意思相同 | "**LGTM**! Just one small nit about the variable name and we're good to merge." |
| I suggest we [PROPOSAL] | 我建议做某事 — review 中提出替代方案的委婉句式，比 "You should" 更友好 | "**I suggest we** extract this date-formatting logic into a shared utility since it's now used in three places." |
| What do you think about [TOPIC] | 你怎么看某件事 — 发起技术讨论、征求意见的非强制性提问 | "**What do you think about** bumping the minimum Node.js version to 20? It would let us drop several polyfills." |
| This addresses [ISSUE_OR_CONCERN] | 这个处理了某问题 — 比 Fixes 含义更宽，也可指架构或设计层面的改进 | "**This addresses** the cold-start latency problem identified in the load-testing report, though further optimization is possible." |
| Related to #[ISSUE_NUMBER] | 与某 Issue 相关 — 弱关联，不会自动关闭 Issue，只是提供上下文 | "**Related to #278** — this refactor was prompted by the same underlying serialization inconsistency." |
| Merged into [BRANCH] | 已合并到某分支 — PR 被合并后 GitHub 自动生成的评论内容 | "**Merged into** main via squash merge. All checks passed and 3 reviewers approved." |
| Released v[X.Y.Z] | 发布了某个版本 — Release 标题或 changelog 条目的标准格式 | "**Released v2.3.0** with improved TypeScript generics inference and a fix for the memory leak in the connection pool." |
| Check out the [DEMO/DOCS/EXAMPLES] | 去看看某资源 — README 中引导用户去看更多内容的链接语 | "**Check out the** live Storybook demo or the API reference docs for detailed parameter descriptions." |
| Star this repo if you find it useful | 觉得有用就点 Star — README 结尾的常见 CTA，是开源项目的"点赞求关注" | "If this project saves you time on a daily basis, **star this repo if you find it useful** — it helps others discover it too!" |
| Open an issue if you encounter [BUGS/PROBLEMS] | 遇到问题请提 Issue — README 或 CONTRIBUTING 中的求助引导 | "**Open an issue if you encounter** unexpected behavior, missing documentation, or have a feature request." |
| Contributions welcome | 欢迎贡献 — README 中的简短声明，表明项目接受外部 PR | "This is a community-maintained project — **contributions welcome**! Please read CONTRIBUTING.md before submitting." |
| Before submitting a PR, make sure to [STEPS] | 提交 PR 前请确保做某事 — CONTRIBUTING.md 或 PR template 中的 checklist 引导句 | "**Before submitting a PR, make sure to** run `npm run lint && npm test`, add tests for new behavior, and update relevant docs." |
| bump version to [X.Y.Z] | 把版本号升到 X.Y.Z — 发版前常见 commit message，通常配合 `npm version` 或类似命令 | "chore(release): **bump version to 1.5.0**" |
| cc @[USERNAME] | 抄送给某人 — 在 Issue/PR 讨论中 at 有决策权或相关背景的人 | "**cc @maintainer** for visibility — this affects the public API surface we discussed last week." |
| request changes | 请求修改 — reviewer 的审批决定之一，表示必须改后才能重新请求 review | "Review status: **Changes requested** — see the inline comments for specifics, happy to re-review after the update." |
| ready for review | 准备好被审阅 — Draft PR 转为正式 PR 的标记，通知 reviewer 可以开始看了 | "Converted from draft — marked as **ready for review** after addressing the initial round of self-review feedback." |
| resolve merge conflicts | 解决合并冲突 — 当目标分支有新的不兼容修改时，必须手动解决冲突 | "This PR cannot be merged due to **merge conflicts** with the latest main. Please **resolve merge conflicts** locally and force-push." |
| as described in [DOC_OR_SPEC] | 如某文档所述 — PR 描述中引用现有设计文档或规范来支撑技术决策 | "The error response format follows RFC 9457 **as described in** our API design guide." |
| see [LINK] for context | 参见某链接了解背景 — 为 reviewer 提供 PR 之外的相关讨论或设计文档 | "The original API design was debated at length — **see #402 for context** on why we chose cursor-based pagination over offset." |

---

## 3. Sentence Patterns（句型 — 可套用的句子结构）

| Pattern Template | When It Is Used | Real Example |
|---|---|---|
| When I [ACTION], [UNEXPECTED_BEHAVIOR] happens. | Issue 报告 bug 的核心句式 — 描述触发条件和异常后果 | "**When I** click the Save button with an empty title field, **the page refreshes silently and all entered form data is lost**." |
| Steps to reproduce: 1. [STEP] 2. [STEP] 3. [OBSERVE] | Issue 中给出复现步骤的标准格式 — 缺少复现步骤的 bug report 通常会被 bot 或维护者要求补充 | "**Steps to reproduce:** 1. Open the settings panel. 2. Toggle dark mode on. 3. Navigate to the dashboard. Observe that the sidebar and header remain in light mode while the main content switches correctly." |
| Expected behavior: [X]. Actual behavior: [Y]. | Issue 中对比预期与实际行为 — 帮助维护者快速定位"哪里出错了" | "**Expected behavior:** The modal closes and focus returns to the trigger button. **Actual behavior:** The modal closes but focus is lost entirely, breaking keyboard navigation." |
| This PR introduces [CHANGE] by [METHOD]. | PR description 中陈述变更内容及其实现方式 | "**This PR introduces** request deduplication **by** adding an in-flight promise cache layer to the base API client, keyed on URL + serialized params." |
| Before this change, [OLD_BEHAVIOR]. After this change, [NEW_BEHAVIOR]. | PR description 中对比变更前后的行为 — 对 reviewer 理解动机和验收变更至关重要 | "**Before this change,** the search endpoint returned results in insertion order. **After this change,** results are ranked by a relevance score computed from TF-IDF and recency." |
| Could we [SUGGESTION] instead? | Review comment 中提出替代方案 — 问句形式比祈使句更礼貌，常用于 code review 讨论 | "**Could we** use a `Map<string, Promise<T>>` instead of a plain object for this cache? It avoids prototype pollution and has clearer iteration semantics." |
| Nit: [MINOR_OBSERVATION] | Review 中的小挑剔 — nit = nitpick, 表示不改也行但改了更好，降低 review 的攻击性 | "**Nit:** consider extracting the magic number `5000` into a named constant like `CONNECTION_POOL_TIMEOUT_MS` for readability." |
| I'm not sure about [THING]. What if [EDGE_CASE]? | Review 中对某个实现的边界情况提出疑问 — 表明 reviewer 在认真思考而不是挑刺 | "**I'm not sure about** the optimistic cache update here. **What if** the server rejects the mutation — do we have a rollback path for the UI state?" |
| [TYPE]([SCOPE]): [SHORT_DESCRIPTION] | Conventional Commits 格式 — commit message 的结构化写法，机器可解析用于自动生成 changelog | "**feat(search):** add fuzzy matching with configurable threshold" / "**fix(auth):** handle expired JWT tokens without crashing the session middleware" / "**docs(api):** add OpenAPI annotations to all public endpoints" |
| What's Changed in v[X.Y.Z] | Release notes 的标准章节标题 — 用列表概述本版本的变更 | "**What's Changed in v2.1.0:** Added: batch processing API — up to 100 items per request. Fixed: memory leak in WebSocket reconnection loop. Deprecated: legacy `/v1/export` endpoint." |
| To install [PROJECT], run: [COMMAND] | README 中安装说明的标准句式 — 最直接的 copy-paste 指令 | "**To install, run:** `npm install mypackage` or `yarn add mypackage`. Requires Node.js 18 or later." |
| Here's a quick example of how to use [PROJECT]: | README 中引导 code example 的前置句 — 暗示后面的代码块是最小可运行示例 | "**Here's a quick example of how to use the query builder:**" 紧接着是一个 TypeScript 代码块 |
| We follow [STANDARD] for [ASPECT]. See [FILE] for details. | CONTRIBUTING.md 中声明项目遵守的规范 | "**We follow** Conventional Commits **for** all commit messages. **See** our CONTRIBUTING.md for full guidelines on branch naming and PR title format." |
| Closing this as [REASON]. Feel free to reopen if [CONDITION]. | Issue/PR 关闭时的礼貌用语 — 说明关闭原因并给重新打开的路径 | "**Closing this as** stale due to 60 days of inactivity. **Feel free to reopen if** you can reproduce the issue with the latest release and provide updated steps." |
| Please fill out the [SECTIONS] before submitting. | Issue/PR template 页首提示 — 确保提交者提供了维护者做决策所需的全部信息 | "**Please fill out** all required sections **before submitting.** Bug reports without reproduction steps and environment details may be closed as incomplete." |

---

## 4. Document Labels（文档标签 — 章节标题和 UI 标签）

| English Label | Where It Appears | What It Tells You |
|---|---|---|
| Description | README 顶部（repo 名称下方的一行文字）；Issue/PR template 第一个字段 | 项目的功能摘要（一句话说清楚），或你提交的 Issue/PR 的概述 — 先读这个判断是否相关 |
| Installation | README 必含章节；docs 导航 | 如何把项目装到你的环境里 — `npm install` / `pip install` / `go get` / `docker pull` 命令 |
| Usage | README 核心章节 | 如何使用 — 最少代码示例通常在这，是理解项目 API 面目的最快入口 |
| Features | README 中的常见章节；项目官网首页 | 核心功能列表，用 bullet 列出 — 一眼判断项目能不能覆盖你的需求场景 |
| Getting Started | README 或 docs 首页入口 | 从零到跑通的快速流程 — 包含首次配置，比 Installation 更完整 |
| Quick Start | README 中比 Getting Started 更简短的变体 | 5 分钟内跑起来的最短路径 — 只有核心命令和代码，不含解释性文字 |
| Prerequisites | Installation 前面；docs 中独立区块 | 运行前环境必须满足的条件：运行时版本（Node 18+）、系统工具（git, docker）、外部服务 token |
| Configuration | README 或 docs 中的章节 | 如何通过配置文件（.rc / .config / .yaml）、环境变量（`.env`）、CLI flags 来控制行为 |
| API Reference | docs 目录或独立文档站点 | 所有公开 API、类型、接口的完整技术说明 — 查某个方法的具体签名和参数时来这 |
| Examples | README 中或仓库 `examples/` 目录 | 可运行的、有上下文的代码示例 — 比 API Reference 更容易上手，展示的是"组合用法"而非单点 API |
| FAQ | README 底部或 docs 独立页面 | 反复被问到的问题的标准答案 — 碰到困惑先搜这里，避免提重复 Issue |
| Troubleshooting | README 或 docs 中 | 碰到报错或异常行为时的诊断步骤 — 常见错误列表 + 对应的解决方法 |
| Contributing | CONTRIBUTING.md 文件；README 中 Contributing 章节 | 参与贡献的完整规则：开发环境搭建、代码风格、commit 格式、PR 流程、CLA/DCO 要求 |
| License | 根目录 LICENSE 文件；README 底部 license badge；仓库首页右侧 License 标签 | 开源许可证类型（MIT/Apache-2.0/GPL-3.0 等）— 决定你能不能商用、需不需要保留版权声明、修改后要不要开源 |
| Changelog | CHANGELOG.md 文件；Releases 页面的 Release Notes | 按版本号组织的完整变更记录：Added / Changed / Deprecated / Removed / Fixed / Security 六大分类 |
| Security Policy | SECURITY.md 文件；README 中 Security 章节 | 如何私密报告安全漏洞、支持哪些版本的安全更新、补丁发布时间线 |
| Code of Conduct | CODE_OF_CONDUCT.md 文件 | 社区行为准则 — 参与 Issue 讨论、PR review、社区聊天时必须遵守的底线规则 |
| Roadmap | README 中或 docs 中；GitHub Projects 面板 | 项目未来打算做什么、近期优先做什么、明确不做的是什么 |
| Acknowledgments | README 底部 | 致谢：依赖的重要第三方库、灵感来源项目、赞助方、核心贡献者 |
| Support | README 或 `.github/SUPPORT.md` | 获取帮助的渠道列表：社区 Discord、GitHub Discussions、Stack Overflow 标签、商业支持联系方式 |
| Table of Contents | README 开头（文档超过 3 屏时几乎必出现） | 文章结构的可点击导航 — 了解 README 覆盖哪些话题，直接跳转到感兴趣的部分 |
| Commit Message Convention | CONTRIBUTING.md 中的子章节 | 项目强制要求的 commit message 格式（如 Conventional Commits）— 不遵守的 commit 会在 review 时被要求 amend |
| Issue Template | `.github/ISSUE_TEMPLATE/` 目录中的 `.yml` 或 `.md` 文件 | Issue 创建页面的预填表单结构 — Bug Report 和 Feature Request 通常用不同模板，保证提交信息完整 |
| Pull Request Template | `.github/PULL_REQUEST_TEMPLATE.md` | 创建 PR 时自动填入 description 区域的 checklist — 提醒你写清楚改了啥、为什么改、怎么测试 |

---

## 5. Warning / Constraint Phrases（警告约束语）

| English Phrase | What It Actually Means | Seriousness |
|---|---|---|
| This repository has been archived by the owner. It is now read-only. | 仓库已归档，代码可读但不能再提 PR、不能开 Issue、不会有新 release — 这个项目死了，找替代品 | 红色 |
| This project is no longer actively maintained. | 项目不活跃维护了 — 可能有严重的未修复 bug 和安全漏洞，用之前想清楚 | 红色 |
| Please open an issue to discuss the change before submitting a PR. | 不先开 Issue 讨论设计方向就直接提 PR 会被直接关掉 — 你的代码可能白写了，先开 Issue 确认维护者同意你的方案 | 红色 |
| BREAKING CHANGE: [DESCRIPTION] | 这个版本包含不兼容的破坏性变更 — 升级后你现有代码中依赖旧 API/旧行为的逻辑必须修改 | 红色 |
| This is a work in progress (WIP). Do not use in production. | 还在开发中，API 随时变、功能不全、可能有严重 bug — 生产环境用这个等于自己给自己埋雷 | 红色 |
| Not production-ready. Use at your own risk. | 不适合生产使用 — 包括但不限于数据丢失、安全漏洞、服务崩溃，维护者不承担任何责任 | 红色 |
| Merge blocked: required status checks have not passed. | 合并被阻止 — CI 检查失败（测试挂了、lint 报错、构建失败），修好才能合并，维护者也绕不过去 | 红色 |
| This branch is [N] commits ahead, [M] commits behind [BASE]. | 你的分支/复刻与上游不同步 — ahead 是你多出来的 commit，behind 是上游更新了但你还没同步，太多 behind 会导致合并冲突 | 黄色 |
| All commits must be signed / Signed commits required. | 本仓库强制要求 GPG 或 S/MIME 签名提交 — 没签名的 commit 推送会被拒绝，需要先配置 GPG key | 黄色 |
| Stale issue. This issue will be automatically closed in [N] days if no further activity. | 长期无活动的 Issue 将被 bot 定时关闭 — 如果问题对你仍然存在，去评论区留一句 "still relevant" 阻止自动关闭 | 黄色 |
| Marked as duplicate of #[ISSUE_NUMBER]. | 你的 Issue 被判定为已有 Issue 的重复 — 去那个 Issue 里看已有的讨论、复现步骤和可能的 workaround | 黄色 |
| Draft pull request. This PR is not ready for review. | 这是草稿 PR — 作者还在开发中，暂时不要花时间去 review，等它转成 Ready for review 再说 | 绿色 |
| This PR is too large to review effectively. Consider splitting it. | PR 改动量太大（通常 >400 行 diff），审阅者难以高质量 review — 拆成多个小 PR 会让 review 更快更深入，大 PR 容易被搁置 | 黄色 |
| This license does not permit commercial use. | 许可证不允许商用（如 CC BY-NC 4.0）— 如果你做的是公司项目或打算收费的产品，立刻换库 | 红色 |
| Please report security vulnerabilities privately via [CONTACT] — do not open a public issue. | 发现安全漏洞请通过私密渠道报告，绝对不要在公开 Issue 里讨论 — 公开漏洞细节等于给攻击者发邀请函 | 红色 |
| This action requires `[PERMISSION]` scope on your repository. | 这个 GitHub Action 需要访问你仓库的特定权限（如 write、secrets）— 使用前确认你信任这个 Action 的作者，第三方 Action 可能读取你的源码和密钥 | 黄色 |
| Protected branch — requires pull request reviews before merging. | 目标分支（通常是 main）受保护 — 不能直接 push，必须走 PR + 至少 N 人 approve + CI 全绿 | 黄色 |
| You must sign the CLA before your contribution can be accepted. | 你必须签署 Contributor License Agreement（贡献者许可协议）— 没签的 PR 会一直挂在那里，bot 会自动在 PR 里提醒你 | 黄色 |
| This package contains critical security vulnerabilities. | 依赖审计（Dependabot / npm audit / Snyk）发现该包有严重安全漏洞 — 立即升级或找替代品，攻击者可能已经利用这些漏洞 | 红色 |
| These checks are required and cannot be skipped by maintainers. | 这个 CI 检查是硬性要求 — 即使维护者想帮你绕过也不行，老老实实修好再 push | 黄色 |
