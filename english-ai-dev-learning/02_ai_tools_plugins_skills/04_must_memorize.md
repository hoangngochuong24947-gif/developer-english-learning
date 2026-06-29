# Must Memorize: AI 工具/插件/技能 场景

> 目标：**瞬时识别** — 不是背拼写，不是学语法，而是在文档中一眼认出这些词并立刻知道它在说什么。
>
> 使用方式：遮住中文列，快速扫英文列，看能否脱口说出含义。卡住的地方就是你需要强化的。

---

## 1. Terms（术语 — 单个高频词）

| English Term | Chinese Explanation | Where You Will See It |
|---|---|---|
| plugin | 插件：挂载到主程序上扩展功能的模块 | VS Code / Chrome / Obsidian 的扩展市场；`plugins:` 配置段 |
| extension | 扩展/扩展程序：与 plugin 近义，更强调“延伸”而非“插入” | 浏览器扩展（Browser Extension）；VS Code 中 extension 和 plugin 经常混用 |
| skill | 技能：AI Agent 的可调用能力单元，通常封装了一个完整工作流 | Claude Code 的 `/skill-name` 命令；AI 平台的能力描述 |
| agent | 智能体/代理：能自主规划、调用工具、执行多步任务的 AI 程序 | AI 产品文档：“Agent 模式”、“multi-agent system” |
| capability | 能力/功能点：一个工具或系统能做什么 | 产品首页的 Capabilities 列表；API 文档的 capability 声明 |
| constraint | 约束/限制：你必须遵守的规则或上限 | 配置文档：“The following constraints apply…” |
| dependency | 依赖：你的项目运行前必须先安装的东西 | `package.json` 的 `dependencies`；报错 `missing dependency` |
| prerequisite | 前置条件：开始之前必须满足的条件 | 教程开头：“Prerequisites: Node.js 18+, npm 9+” |
| configuration | 配置：通过文件或环境变量设置参数的行为和结果 | `config.json`、`settings.yaml`、`Configuration` 文档章节 |
| endpoint | 端点/接口地址：API 的具体 URL 路径 | API 文档：“POST /v1/chat/completions endpoint” |
| token | 令牌/词元：双重含义 — (1) API 鉴权密钥 (2) LLM 计费/上下文长度单位 | (1) `Authorization: Bearer <token>` (2) “This model has a 128K token context window” |
| rate limit | 速率限制：单位时间内允许的请求次数上限 | API 文档：“Rate limit: 60 requests per minute” |
| model | 模型：AI 模型本身（如 GPT-4, Claude 3.5） | 产品选择器；API 参数 `model: "claude-3-5-sonnet-20241022"` |
| inference | 推理：模型根据输入生成输出的计算过程 | 技术文档：“inference speed”、“inference cost”、“batch inference” |
| deployment | 部署：将代码/模型放到服务器上让它跑起来 | 运维文档：“Deployment guide”、“one-click deployment” |
| manifest | 清单文件：描述插件/扩展元信息的声明文件 | Chrome 扩展的 `manifest.json`；VS Code 扩展的 `package.json` 中 `contributes` 字段 |
| compatibility | 兼容性：一个东西能否和另一个东西一起工作 | 文档：“Compatibility: Works with VS Code 1.80+” |
| deprecated | 已弃用：还能用但不建议用，未来会删除 | API 文档中标记 `[Deprecated]` 的参数；Changelog 中 “Deprecated X in favor of Y” |
| stable | 稳定版：经过验证、可用于生产的版本 | Release 页面的 “Stable” vs “Beta” 标签；API 版本号 |
| experimental | 实验性：功能可用但不保证稳定，API 可能随时变 | 文档警告：“This is an experimental feature” |

---

## 2. Chunks（词组 — 高频搭配）

| English Chunk | Chinese Explanation | Example in Context |
|---|---|---|
| allows you to… | 让你能够做某事（功能描述的核心句式） | “This plugin **allows you to** generate code snippets from natural language.” |
| designed for… | 专为某场景设计（暗示有适用范围） | “This extension is **designed for** developers working with large monorepos.” |
| built on top of… | 基于某物之上构建（说明技术栈层级） | “The skill is **built on top of** the Claude API and filesystem tools.” |
| requires [X] or later | 要求 X 或更高版本 | “**Requires Node.js 18 or later** and npm 9+.” |
| supports the following… | 支持以下内容（后面通常跟列表） | “This plugin **supports the following** file formats: .md, .mdx, .txt.” |
| may produce inaccurate… | 可能产生不准确的结果（AI 产品常见免责） | “The model **may produce inaccurate** information about people, places, or facts.” |
| not suitable for… | 不适合于某用途（告诉你别用在什么地方） | “This tool is **not suitable for** production environments with high throughput requirements.” |
| configure the following environment variables | 配置以下环境变量 | “Before running, **configure the following environment variables**: `API_KEY`, `MODEL_NAME`, `MAX_TOKENS`.” |
| run the following command | 运行以下命令（教程中最高频指令） | “To install dependencies, **run the following command** in your terminal: `npm install`.” |
| make sure you have… | 确保你已经有某物（前置检查） | “**Make sure you have** Python 3.10+ installed before proceeding.” |
| if the issue persists… | 如果问题持续存在（troubleshooting 标准句式） | “Try restarting the extension. **If the issue persists**, please file a bug report on GitHub.” |
| for more details, see… | 更多细节参见某处（交叉引用的标准写法） | “**For more details, see** the API Reference section and the example configurations.” |
| currently in beta | 当前处于 Beta 阶段 | “This feature is **currently in beta** and may have limited functionality.” |
| available as a plugin | 以插件形式提供（说明获取方式） | “Advanced linting rules are **available as a separate plugin** in the marketplace.” |
| works with… | 与某物兼容/协同工作 | “This extension **works with** any language server that implements the LSP protocol.” |
| depends on… | 依赖于某物（依赖声明） | “This skill **depends on** the `codebase-memory` MCP server being configured.” |
| out of the box | 开箱即用（不需要额外配置就能用） | “Syntax highlighting works **out of the box** for TypeScript, Python, and Go.” |
| under the hood | 在底层/在内部（解释实现原理） | “**Under the hood**, the agent uses a ReAct loop to plan and execute tool calls.” |
| keep in mind that… | 请记住/请注意（温和的提醒，后面通常跟限制或注意事项） | “**Keep in mind that** larger repositories will take longer to index on the first run.” |
| check out the… | 去看看某资源（引导用户去读某个文档/示例） | “For a complete walkthrough, **check out the** quickstart guide in our docs.” |
| in a nutshell | 简而言之（一句话总结） | “**In a nutshell**, this plugin turns your editor into an AI-powered writing assistant.” |
| note that… | 请注意（强调重要信息，比 keep in mind 更直接） | “**Note that** the free tier is limited to 100 requests per day.” |
| set up / setup | 设置/安装配置（动词短语/名词） | “Follow these steps to **set up** the development environment.” / “The initial **setup** takes about 5 minutes.” |
| on the fly | 即时/动态地（不重启、不中断地在运行中做某事） | “The linter fixes minor style issues **on the fly** as you type.” |
| at the time of writing | 在撰写本文时（文档中的时间锚点，暗示后续可能变化） | “**At the time of writing**, the latest stable version is 2.1.0.” |

---

## 3. Sentence Patterns（句型 — 可套用的句子结构）

| Pattern Template | When It Is Used | Real Example |
|---|---|---|
| [X] allows you to [verb]… | 陈述能力/功能 — 最基础的 capability claim | “The **Agent SDK** allows you to **build multi-step AI workflows** with minimal boilerplate.” |
| [X] is designed to [verb]… | 陈述设计意图 — 解释这个东西存在的目的 | “**The caching layer** is designed to **reduce latency** for repeated API calls.” |
| To [verb]…, you need [Y] | 陈述前置条件 — requirement statement | “**To use the semantic search feature**, you need **to run the indexer first**.” |
| [X] requires [Y] | 陈述硬性依赖 — 缺少 Y 则 X 不工作 | “**This extension** requires **a running instance of the language server**.” |
| [X] does not support [Y] | 陈述不支持的功能 — limitation statement | “The free tier **does not support** custom model fine-tuning.” |
| [X] is limited to [number/scope] | 陈述数量/范围限制 — constraint statement | “Each API key **is limited to** 500 requests per hour.” |
| [X] may [verb] in some cases | 陈述不确定性/不稳定性 — stability caveat | “The experimental parser **may fail** in some edge cases with nested templates.” |
| [X] is currently only available for [Y] | 陈述当前可用范围 — scope limitation | “This feature **is currently only available for** Python and TypeScript projects.” |
| To configure [X], set the following… | 陈述配置方式 — configuration instruction | “**To configure the proxy**, set the `HTTP_PROXY` environment variable.” |
| If you encounter [X], try [Y] | 陈述排错步骤 — troubleshooting | “**If you encounter a timeout error**, try increasing the `REQUEST_TIMEOUT` value.” |
| Make sure [X] before [Y] | 陈述操作顺序 — sequencing instruction | “**Make sure** all tests pass **before** opening a pull request.” |
| We recommend [X] for [Y] | 陈述推荐做法 — recommendation | “We recommend using a virtual environment for isolating project dependencies.” |
| See [document] for more information | 交叉引用 — pointer to detailed docs | “See the Migration Guide for more information on breaking changes in v3.” |
| As of [version/date], [X] is [status] | 陈述版本状态 — version-gated statement | “As of v2.5, the legacy API is deprecated and will be removed in v3.0.” |

---

## 4. Document Labels（文档标签 — 章节标题和 UI 标签）

| English Label | Where It Appears | What It Tells You |
|---|---|---|
| Overview | 文档第一页/README 顶部 | 产品/项目的整体介绍 — 先读这个判断是不是你要找的东西 |
| Getting Started | 文档导航/教程入口 | 新手入门指南 — 从零到跑通第一个示例的步骤 |
| Quick Start | 文档或 README 中 | 比 Getting Started 更短、更快的最简流程 — 5 分钟跑起来 |
| Features | 产品首页/README | 核心卖点列表 — 这个工具能做什么 |
| Installation | 文档导航 | 安装方法 — 不同平台/包管理器的安装命令 |
| Requirements / Prerequisites | 安装页开头 | 运行前必须满足的条件（OS、运行时、依赖） |
| Configuration | 文档导航/设置页 | 如何配置参数、环境变量、配置文件 |
| Environment Variables | Configuration 子章节 | 通过环境变量控制行为的完整列表和说明 |
| API Reference | 文档导航 | 全部 API 端点/方法/参数的完整技术说明 — 查具体用法时来这里 |
| Examples | 文档中/独立章节 | 可运行的代码示例 — 理解用法的最佳入口 |
| FAQ | 文档末尾/独立页面 | 常见问题与回答 — 遇到困惑时先搜这里 |
| Limitations | 文档中/独立章节 | 当前版本做不到的事 — 决定是否适用前必读 |
| Known Issues | GitHub Issues / 文档 | 已知但尚未修复的 bug — 踩坑前先看这个 |
| Changelog | Release 页/文档 | 每个版本的变更记录（新功能、修复、破坏性变更） |
| Contributing | GitHub 仓库/文档 | 如何参与贡献代码、提 issue、提交 PR 的规则 |
| License | GitHub 仓库根目录/文档末尾 | 开源许可证类型 — 决定你能不能用、怎么用 |
| Troubleshooting | 文档/README | 常见问题的诊断和解决步骤 |
| Migration Guide | 文档（大版本更新时） | 从旧版本升级到新版本需要改什么 |
| Roadmap | 项目首页/文档 | 未来计划 — 哪些功能在路上、哪些不考虑 |
| Security | 文档/独立页面 | 安全相关：如何报告漏洞、安全策略、已知 CVE |

---

## 5. Warning / Constraint Phrases（警告约束语）

| English Phrase | What It Actually Means | Seriousness |
|---|---|---|
| This is experimental and may change | 这个功能是实验性的，API 和行为未来随时可能变 — 不要在生产代码中依赖它 | 红色 |
| Not suitable for production use | 明确告诉你不要用在生产环境 — 可能不稳定、不安全、或性能不达标 | 红色 |
| Requires [X] or later | 硬性版本要求 — 低于 X 版本绝对跑不起来 | 红色 |
| Currently only supports [X] | 目前只支持 X — 你要用的东西如果不在列表里就别指望它 | 红色 |
| May produce inaccurate results | 可能产生不准确的结果（AI 产品高频）— 关键决策不能仅依赖它的输出 | 黄色 |
| Rate limited to [N] requests per [time] | 有速率上限 — 超过 N 次请求就会被拒绝，需要等下一段时间窗口 | 黄色 |
| This feature is deprecated | 这个功能已被弃用 — 还能用但随时会被删掉，应该迁移到替代方案 | 红色 |
| Available as a separate plugin | 你要的功能不在核心里，需要单独安装一个插件 | 黄色 |
| For development purposes only | 仅供开发使用 — 不要把开发模式的配置带到生产环境 | 红色 |
| Compatible with [X] and above | 兼容 X 及以上版本 — 比 X 低的版本不保证能工作 | 黄色 |
| Breaking changes in this release | 此版本有不兼容的破坏性变更 — 升级后你的现有代码可能需要修改 | 红色 |
| Use at your own risk | 风险自负 — 没有任何保证，出了事别找作者 | 红色 |
| This may take several minutes | 这个操作会很慢 — 需要几分钟，不是卡住了，耐心等 | 绿色 |
| Ensure you have backed up your data | 操作前备份数据 — 有数据丢失风险 | 红色 |
| Limited to [N] items/files/users | 有数量上限 — 免费版/基础版的硬限制，超了要付费或升级 | 黄色 |
| Subject to change without notice | 可能随时变更且不另行通知 — 别把它写进你的自动化脚本里 | 黄色 |
| Alpha / Beta / Pre-release | 测试阶段的版本 — 功能不全、可能有严重 bug、不适合严肃使用 | 黄色 |
| Known issue; fix planned for [version] | 已知问题且修复在计划中 — 暂时只能 work around，等下一个版本 | 黄色 |
| Please read the documentation before use | 用之前先把文档读一遍 — 暗示有坑，不读文档直接上手容易翻车 | 黄色 |
| Not recommended for large projects | 不适合大项目 — 性能或架构在规模上去后会出问题 | 黄色 |
