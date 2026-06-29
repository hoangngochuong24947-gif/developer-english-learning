# Must Memorize: 文档站导航 场景

> 目标：**瞬时识别** -- 不是背拼写，不是学语法，而是在文档站中一眼认出这些词、短语、标签并立刻知道它告诉你什么信息、该精读还是跳读。
>
> 使用方式：遮住中文列，快速扫英文列，看能否脱口说出含义和它在文档站中的位置。卡住的地方就是你需要在真实文档站里反复 encounter 的。

---

## 1. Terms（术语 -- 单个高频词，打开文档站侧边栏必见）

| English Term | Chinese Explanation | Where You Will See It |
|---|---|---|
| quickstart | 快速上手：5 分钟跑通第一个示例的最简流程，比 tutorial 短得多 | 文档站左侧导航第一个入口；首页 Hero 区的按钮 "Quickstart →"；README 中 "## Quickstart" 章节 |
| tutorial | 教程/分步教学：面向任务的完整教学流程，带每步的预期输出，比 quickstart 长、比 guide 更手把手 | 文档站 "Tutorials" 二级菜单；每个教程页面标题如 "Build a chatbot in 15 minutes" |
| guide | 指南：比 tutorial 更偏概念讲解和最佳实践，不一定有明确的分步操作 | 文档站 "Guides" 章节；标题如 "Streaming Guide"、"Authentication Guide"、"Rate Limit Handling Guide" |
| overview | 概览：告诉你这个模块/产品/章节的整体面貌，信息密度低、扫读即可 | 每个文档章节的第一页；API 文档 "Overview" 段；产品页 "Product Overview" |
| reference | 参考/索引：技术细节的完整罗列，不是教程、不给解释 why、只列 what | 文档站 "API Reference" 顶级菜单；每个 endpoint 的参数表、response schema、error codes 页 |
| API | 应用程序接口：程序之间对话的协议，你在文档里读到的是"怎么调用它" | 文档站 URL 路径中的 `/docs/api-reference/`；参数表、endpoint 路径如 `POST /v1/chat/completions` |
| SDK | 软件开发工具包：封装了 API 调用的语言特定库，让你不用手写 HTTP 请求 | 文档站 "SDKs & Libraries" 页面；`npm install @acme/sdk`、`pip install acme-client` 安装指令出现的页面 |
| endpoint | 端点/接口地址：API 的具体 URL 路径，一个 API 可以有几十个 endpoint | API Reference 页面的标题如 "`POST /v1/completions`"；每个 endpoint 独占一个页面或一个段落 |
| parameter | 参数：调用 API 或函数时传入的变量，文档会告诉你它 required 还是 optional、什么类型 | API Reference 页面中 "Parameters" 表格的每一行；教程里 "pass `stream: true` as a parameter" |
| response | 响应：API 调用后服务端返回的数据结构 | API Reference 页面 "Response" 或 "Response Schema" 段落；代码示例中 `console.log(response.data)` |
| schema | 模式/结构定义：返回数据的结构描述，告诉你 response JSON 里有哪些字段、什么类型 | API Reference 中 "Response Schema" 表格；OpenAPI/Swagger 文档的 schema 区域 |
| deprecation | 弃用通知：某个功能/参数/endpoint 即将下线，给你一个期限迁移 | Changelog 中 "Deprecations" 段；API 文档里参数旁标注的 `[Deprecated]`；header warning "This endpoint is deprecated" |
| migration | 迁移：从旧版本/旧 API 换到新版本的操作指南 | 文档站 "Migration Guide" 独立章节；大版本发布博文；Breaking changes 段落的解决方案部分 |
| changelog | 变更日志：按版本号列出的所有新增、修改、修复、移除项 | 项目根目录 `CHANGELOG.md`；文档站 "Changelog" 或 "Release Notes" 页面；GitHub Releases 页 |
| glossary | 术语表：全站定义统一参照，查一个术语在本产品语境下的精确含义 | 文档站底部导航 "Glossary"；每个词条约 2-5 行，如 "Token: The basic unit of text consumed or produced by a model." |
| FAQ | 常见问题解答：问答对列表，按主题分组，每个问题一行 | 文档站 "FAQ" 页面；问题格式如 "Can I use feature X with plan Y?"；支持页 "Frequently Asked Questions" |
| sidebar | 侧边栏：文档站左侧的层级导航菜单，是你在文档站里的地图 | 每个文档页面的左侧固定导航区域；折叠/展开的章节标题；当前页高亮的链接 |
| breadcrumb | 面包屑导航：页面顶部的层级路径，告诉你在文档站结构中的当前位置 | 页面顶部 "Docs > API Reference > Chat > Completions" 这样的路径条；每个 `>` 分隔一段层级 |
| version | 版本：文档的适用版本号，决定你看的参数/行为是否和你的 SDK 版本匹配 | 文档站右上角版本下拉选择器 "v3.x / v2.x / v1.x"；页面顶部的 "You are viewing docs for v2.1" 提示条 |
| latest | 最新版：当前最新的稳定版本，文档默认展示的就是这个 | 版本选择器中 `latest` 选项；安装命令中 `@latest` 标签；changelog 第一条 "Latest: v3.2.1" |

---

## 2. Chunks（词组 -- 高频搭配，认出它们就能预测后面要说什么）

| English Chunk | Chinese Explanation | Example in Context |
|---|---|---|
| Before you begin... | 开始之前先确保以下条件满足 -- 后面通常跟 prerequisites 列表 | "**Before you begin**, make sure you have Node.js 18+ and an API key. You'll also need a basic understanding of async/await." |
| In this [GUIDE/TUTORIAL/SECTION], you will... | 本文档将教你做某事的完整流程 -- 后面列出你能学会的具体事项 | "**In this tutorial, you will** build a rate-limited API client, handle retries with exponential backoff, and write tests for edge cases." |
| See the [DOCUMENT_TYPE] for details | 详细内容在另一份文档 -- 这是一个交叉引用信号，当前段是 summary，不需要精读 | "**See the API Reference for details** on all available parameters and their default values." |
| For a complete list, refer to... | 这里只列举了部分，完整列表去某处看 -- 暗示你当前看到的不是全貌 | "The snippet above shows the most common options. **For a complete list, refer to** the Configuration Reference page." |
| The following example shows... | 接下来的代码示例展示某个具体用法 -- 这是示例的前导句 | "**The following example shows** how to enable streaming and process tokens as they arrive, rather than waiting for the full response." |
| Copy and paste the code below | 把下面代码直接复制到你的项目里就能跑 -- 这个代码是 ready-to-run 的 | "To create your first agent, **copy and paste the code below** into a file named `agent.ts`, then run `npx tsx agent.ts`." |
| You should see output similar to: | 运行后你应该看到类似下面的输出 -- 后面跟终端输出截图或文本块，用来验证你操作正确 | "Start the server and send a test request. **You should see output similar to:** `{ "status": "ok", "tokens": 42, "latency_ms": 312 }`" |
| If you encounter [ERROR_TYPE], check... | 如果你碰到某种错误，去检查某个地方 -- troubleshooting 引导句 | "**If you encounter a `401 Unauthorized` error, check** that your API key is set in the environment variable `ACME_API_KEY` and hasn't expired." |
| Supported in [PRODUCT_NAME] [VERSION] and above | 此功能从某版本开始支持 -- 低于这个版本的不能用 | "Streaming with server-sent events is **supported in SDK v2.1 and above**. Earlier versions use a polling-based approach." |
| This method accepts the following parameters: | 接下来是参数表 -- 看到这句就知道后面跟表格或参数列表，决定是否需要精读 | "**`createCompletion()` accepts the following parameters:** `model` (string, required), `messages` (array, required), `temperature` (number, optional, default 0.7)." |
| Returns a [TYPE] that resolves to... | 返回值类型及其内容描述 -- API 文档核心句，精读 | "`getModel()` **returns a Promise that resolves to** a `Model` object with `id`, `created`, and `capabilities` fields." |
| Throws an error if... | 什么情况下会抛异常/报错 -- API 文档的异常条件清单，决定你的 error handling 分支 | "`validateConfig()` **throws a `ValidationError` if** any required field is missing, or if `maxTokens` exceeds the plan limit of 4096." |
| For more information, visit... | 更多信息请访问某网址 -- 外链引导，通常指向更详细的独立页面 | "**For more information, visit** our Authentication deep-dive at https://docs.[ACME].com/guides/authentication or the OAuth 2.0 specification." |
| As of [VERSION/DATE]... | 从某版本/日期起某状态生效 -- 时间锚点，告诉你在此之前的文档描述不再准确 | "**As of v3.0**, the `completions` endpoint requires the `model` parameter. Requests omitting it will receive a `400 Bad Request`." |
| Requires [DEPENDENCY] [VERSION] or later | 硬性前置依赖声明 -- 不满足就跑不起来 | "This SDK **requires Python 3.10 or later** and `httpx>=0.25.0`. Earlier versions are not compatible with the streaming API." |
| Defaults to [VALUE] | 参数的默认值是什么 -- 如果你不传这个参数，行为如何。optional 参数必读这一句 | "The `temperature` parameter **defaults to 0.7**. Set it to 0 for deterministic outputs, or closer to 1 for more creative responses." |
| Note that... | 请注意以下重要补充信息 -- 比正文更微妙，通常是坑或边界条件 | "**Note that** the free tier caches responses for up to 1 hour. During testing, add a cache-busting parameter to ensure you're hitting the live endpoint." |
| Available in the following plans: | 此功能仅在特定付费计划中可用 -- 看到这句立刻检查你的 plan 是否在列表中 | "Fine-tuning is **available in the following plans: Pro, Team, and Enterprise**. Free-tier users do not have access to custom model training." |
| Breaking change: [DESCRIPTION] | 破坏性变更描述 -- changelog 中最高优先级信息，非读不可 | "**Breaking change**: The `model` parameter is now required for all `/v1/chat/*` endpoints. Requests sent without a model will receive a `400` error." |
| Deprecated in favor of... | 某物已被弃用，替代方案是 Y -- 告诉你应该迁移到哪 | "The `v1/completions` endpoint is **deprecated in favor of** `v1/chat/completions`, which supports multi-turn conversations and system prompts." |
| See also: [PAGE_LINK] | 相关参考页面链接 -- 文档页面底部的交叉引用块，告诉你读完后可以接着看什么 | "**See also:** Streaming Guide, Rate Limit Handling, and the Error Codes Reference for a complete list of HTTP status codes returned by this endpoint." |
| To get started, [IMPERATIVE]... | 开始上手的最简操作指令 -- quickstart 页面的第一个句子 | "**To get started**, install the CLI tool and run `acme init` in your project directory. This scaffolds a config file that you'll customize in the next step." |
| Replace [PLACEHOLDER] with your... | 把占位符替换成你自己的实际值 -- 代码块中 `export API_KEY="your-key-here"` 上面的注释行 | "**Replace `your-api-key-here` with your** actual API key from the dashboard. Never commit this key to version control -- use environment variables instead." |
| If the issue persists... | 如果按上述步骤操作后问题仍在 -- troubleshooting 的末尾句，引导你升级到正式支持渠道 | "Try clearing the cache and restarting the server. **If the issue persists**, open a support ticket with the full error log attached, or file a bug report on our GitHub repository." |
| Navigate to [PAGE_PATH] | 导航到某页面 -- 操作指令中的第一步，告诉你从文档站哪个位置开始 | "**Navigate to** Dashboard > API Keys and click 'Create New Key'. Copy the key immediately -- it won't be shown again after you dismiss the dialog." |

---

## 3. Sentence Patterns（句型 -- 可套用的句子结构，掌握后能快速解析长句信息优先级）

| Pattern Template | When It Is Used | Real Example |
|---|---|---|
| [SECTION_NAME] covers [TOPIC] including [SUBTOPICS] | 章节覆盖范围声明 -- 出现在文档段落的开头，告诉你这一段讲什么、要不要读 | "**This guide covers** authentication flows **including** API key setup, OAuth 2.0 with PKCE for single-page apps, and service-account tokens for server-to-server communication." |
| You can [ACTION] by [METHOD] | 陈述你可以通过某方法实现某目标 -- how-to 段落的标准句式 | "**You can** enable request logging **by** setting the `LOG_LEVEL=debug` environment variable and restarting the server." |
| [X] is required unless [CONDITION] | 陈述某参数在某个条件下不是必须的 -- API 文档中参数约束的核心句式 | "The `api_key` parameter **is required unless** you have configured the `ACME_API_KEY` environment variable or are running in a trusted execution environment." |
| [X] applies only to [SCOPE] | 某限制/规则仅适用于特定范围 -- 精读信号，判断你的用例是否在范围内 | "The 60-request-per-minute rate limit **applies only to** the free tier. Team and Enterprise plans have configurable rate limits set in the dashboard." |
| [X] was removed in [VERSION] | 某物在某版本中被移除了 -- 迁移指南中最高频的陈述之一 | "The `model_id` query parameter **was removed in v3.2**. Use the path parameter `{model}` instead, as shown in the updated endpoint signature above." |
| [X] takes precedence over [Y] | X 的优先级高于 Y，当两者都设置时用 X -- 配置冲突解决规则，看到时认真读 | "The environment variable `ACME_BASE_URL` **takes precedence over** the `baseUrl` field in `acme.config.json`. If both are set, the environment variable is used." |
| [X] must be [CONSTRAINT] | 某参数的硬性约束 -- 违反会导致请求被拒绝 | "The `messages` array **must be** non-empty and contain at most 100 entries. Each message **must have** a `role` field set to one of `system`, `user`, or `assistant`." |
| Once [CONDITION], you can [ACTION] | 一旦满足某条件即可执行某操作 -- 教程中"阶段完成"的信号句 | "**Once** the index build completes and you see `Index ready` in the terminal, **you can** start sending semantic search queries." |
| If [X], then [Y]. Otherwise, [Z]. | 条件分支逻辑 -- API 行为描述中的分情况说明，阅读时先判断自己的 case 走哪个分支 | "**If** the `stream` parameter is `true`, **then** the response body uses Server-Sent Events format with `data:` prefixes. **Otherwise**, the response is a single JSON object containing the complete generation." |
| [X] includes the following fields: | 某个对象/response 包含以下字段 -- 后面跟字段列表，schema 描述的标志句 | "Each `Message` object **includes the following fields:** `role` (string), `content` (string or array of ContentBlocks), `name` (string, optional), and `function_call` (object, optional, deprecated)." |
| To upgrade from [OLD_VERSION] to [NEW_VERSION]... | 升级操作指南的标题句型 -- 迁移指南的标准开篇 | "**To upgrade from v2.x to v3.0**, first update the SDK package (`npm install @acme/sdk@latest`), then review the breaking changes listed below and update your code to match the new signatures." |
| When [EVENT], the [COMPONENT] will [BEHAVIOR] | 触发条件和系统响应 -- 描述系统行为的标准句式 | "**When** a rate limit is exceeded, **the API** will **return** a `429 Too Many Requests` response with a `Retry-After` header indicating how many seconds to wait before retrying." |
| [X] does not support [FEATURE/BEHAVIOR] | 明确声明某物不支持某功能 -- limitation statement，精读后决定是否换方案 | "The free tier **does not support** custom fine-tuned models, streaming with more than 10 concurrent connections, or batch processing of more than 100 requests." |
| This feature is available starting in [VERSION] | 某功能从某版本开始可用 -- 版本门控声明 | "Function calling with structured outputs **is available starting in SDK v2.4**. Check your installed version with `npm list @acme/sdk` before proceeding with this tutorial." |
| As a best practice, [RECOMMENDATION] | 最佳实践建议 -- 不是强制要求，但作者强烈建议你这么做 | "**As a best practice**, set a low `temperature` value (0--0.3) for classification and extraction tasks, and a higher value (0.7--1.0) for creative writing tasks." |

---

## 4. Document Labels（文档标签 -- 章节标题和 UI 标签，在文档站中快速定位信息类型）

| English Label | Where It Appears | What It Tells You |
|---|---|---|
| Getting Started | 文档站侧边栏顶级菜单 / 首页 Hero 按钮 | 新手总入口 -- 包含安装、配置、第一个 API 调用的完整最小路径。如果你是第一次接触这个产品，点这里 |
| Quickstart | 侧边栏 "Getting Started" 下的第一个子项 | 比 Getting Started 更短的最简流程 -- 5 分钟内跑通。通常直接丢给你一段完整可运行的代码，不解释原理 |
| Installation | 侧边栏 "Getting Started" 下的子项 | 各平台/包管理器的安装命令 -- `npm install`、`pip install`、Docker pull 等。快速扫到你的环境对应的命令即可 |
| Configuration | 侧边栏独立章节 / Getting Started 下的子项 | 所有可配置项的完整列表 -- 环境变量、配置文件字段、CLI flags。不需要一次读完，需要改某个配置时回来查 |
| Authentication | 侧边栏独立章节 / Getting Started 下的子项 | 如何证明你是谁 -- API key 获取方式、OAuth 流程、service account 配置。所有 API 调用的前置阅读 |
| Core Concepts | 侧边栏 "Guides" 之前 / 独立顶级章节 | 理解产品思维模型必须懂的核心概念 -- 例如 "Agent"、"Tool"、"Memory"、"Streaming"。先读这个再读 API Reference，否则参数表看不懂 |
| API Reference | 侧边栏顶级菜单（通常是文档站最长的章节） | 所有 endpoint/method 的技术规格书 -- 只看你需要的那个 endpoint，不要从头读到尾。查具体用法时来，当作辞典用 |
| Endpoints | API Reference 下的二级菜单标题 | 列出所有可用的 HTTP endpoint -- 点进去看该 endpoint 的 method、path、parameters、request body、response schema、error codes |
| Parameters | 每个 API endpoint 页面内的子标题 / 表格标题 | 该 endpoint 接受的所有参数及其约束 -- 表格通常有 Name / Type / Required / Default / Description 列。先扫 Required 列，optional 列可以跳读 |
| Request Body | API endpoint 页面内的子标题 / 代码块 | POST/PUT 请求需要提交的 JSON 结构 -- 你要往 API 里塞什么数据，就在这里看 |
| Response / Response Schema | API endpoint 页面内的子标题 / 代码块 | 请求成功后 API 返回的 JSON 结构 -- 你在代码里解包 response 时参照这个。注意 `nullable`、`optional`、`array of X` 这些标记 |
| Error Codes | API Reference 末尾 / 独立页面 | API 可能返回的所有错误码及其含义 -- `400`、`401`、`429`、`500` 等。写 error handling 时精读，平时知道有这个页面即可 |
| Examples | 侧边栏独立章节 / API Reference 的每个 endpoint 页底部 | 可运行的代码片段 -- 理解用法的最佳入口。先看代码展示的 what，再看注释/解释段的 why |
| Guides | 侧边栏独立顶级章节 | 面向任务或主题的深入文章 -- 不是 API 的逐条罗列，而是 "How to build X" 的形式。不按字典序排列，按学习路径排列 |
| Tutorials | 侧边栏独立章节 / 博客区 | 分步教学，每一步有预期输出 -- 跟着做会得到可运行的项目。时间投入比读 Guide 大，但产出物完整 |
| Changelog / Release Notes | 侧边栏底部 / 顶部导航 "Versions" 下拉 / GitHub Releases | 每个版本的变更清单 -- 升级 SDK 版本前必读。先扫 Breaking Changes，再扫新功能，最后扫 Bug Fixes |
| Migration Guide | 大版本升级时出现在侧边栏醒目位置 / 文档顶部 banner | 从旧版本升级到新版本需要改什么 -- 看到 "Migration" 标签意味着有破坏性变更，按步骤改代码即可 |
| Limitations | 侧边栏独立章节 / Overview 页面底部 / FAQ 中 | 当前版本做不到的事 -- 判断这个产品是否适合你需求的必经页面。不要跳过，避免做到一半发现不支持 |
| Troubleshooting | 侧边栏独立章节 / FAQ 附近 | 常见问题的诊断和解决方法 -- 出问题时先来这里搜关键词。通常按症状（"Error: Connection refused"）而非按原因组织 |
| FAQ | 侧边栏独立章节 / 文档站底部 | 问答对列表 -- 按主题分组。扫标题快速定位你的问题，不相关的问题跳过。注意 FAQ 的答案通常比 API Reference 浅，如果答案不够用，跟链接去 deeper docs |
| Glossary | 侧边栏底部 / 独立页面 | 全站术语定义参照 -- 读到一个不懂的术语时，命令行 Ctrl+F 先查 Glossary 页的定义，再看上下文。每个词条约 2-5 行 |
| Search Results | 文档站内置搜索弹窗 / `/search` 页面 | 你输入关键词后返回的匹配页面列表 -- 每个结果包含页面标题 + 摘要 snippet + 所在章节路径。先扫路径判断页面类型（API vs Guide vs FAQ），再决定点哪个 |
| Sidebar Navigation | 每个文档页面的左侧固定区域 | 整个文档站的目录树 -- 通过折叠/展开的箭头和层级缩进来表达章节包含关系。当前页高亮，告诉你 "你在这里"。顶级章节数量在 5-10 个之间 |

---

## 5. Warning / Constraint Phrases（警告约束语 -- 文档中的红绿灯，决定你接下来的行动）

| English Phrase | What It Actually Means | Seriousness |
|---|---|---|
| This is a breaking change | 这是破坏性变更 -- 你升级到这个版本后，现存的代码如果不修改，会直接报错或产生错误结果 | 红色 |
| This endpoint is deprecated and will be removed on [DATE] | 这个接口已被弃用，将在某日期后彻底删除 -- 你必须在截止日期前迁移，否则服务中断 | 红色 |
| [PARAMETER] is required | 这个参数是必填的 -- 不传请求会被拒绝（400 Bad Request），没有默认值兜底 | 红色 |
| Must be one of: [ENUM_VALUES] | 这个字段的值必须从给定选项中选一个 -- 传了不在列表里的值会直接报错 | 红色 |
| Cannot exceed [N] [UNIT] | 有硬上限 -- 超过了就会被截断或拒绝，不是性能建议而是硬限制 | 红色 |
| Not available in the free tier | 免费版没有这个功能 -- 如果你在用的是免费计划，这个功能对你来说不存在，跳过这段，不要浪费时间调试 | 红色 |
| Requires [PERMISSION_LEVEL] access | 需要特定权限级别才能用 -- 普通 API key / user token 调不了，需要管理员或特定角色 | 红色 |
| Removing in the next major version | 下一大版本将移除 -- 现在还能用，但你的代码已经有了过期日。优先安排迁移 | 红色 |
| Use at your own risk | 风险自负 -- 这个功能没有官方保证，生产环境别用，出了问题官方不管 | 红色 |
| Not recommended for production use | 不建议用于生产 -- 可能是实验性功能、性能不达标、或安全审计未完成。开发环境可以玩，别上线 | 黄色 |
| Subject to change without notice | 可能随时改变且不另行通知 -- 不要依赖这个行为写自动化脚本，不要 hardcode 这个返回值 | 黄色 |
| May return incomplete results under high load | 高负载下可能返回不完整的结果 -- AI/API 产品高频警告。生产环境中要有重试和校验逻辑 | 黄色 |
| There is a known issue where... | 这是已知问题 -- 不是你代码的 bug，暂时只能用 workaround。看描述找到 compatible version 或绕过方案 | 黄色 |
| This operation may take several minutes | 这个操作会很慢 -- 不是卡住了，耐心等。如果是脚本里调用，注意设足够的 timeout | 绿色 |
| This is the default behavior | 这是默认行为 -- 你不需要做任何事，除非你想要非默认行为。看到这句可以跳读，因为你已经知道会发生什么 | 绿色 |
| Optional. Defaults to [VALUE] | 这个参数是可选的，不传就用默认值 -- 如果你的需求正好是默认值，可以跳过不读。如果你的需求不是默认值，再往下看怎么改 | 绿色 |
| For most use cases, [RECOMMENDATION] | 对大多数场景的推荐做法 -- 如果你没有特殊需求，照做就行，不用读其他选项 | 绿色 |
| Equivalent to [ALTERNATIVE_EXPRESSION] | 等价于另一种写法 -- 帮助理解但不影响行为。看懂一个即可，不需要两个都记 | 绿色 |
| See [PAGE] for advanced configuration | 高级配置见某页面 -- 当前页只覆盖 basic/fast-path 用法。如果你需求不复杂，不用点开 | 绿色 |
| For a complete list of supported [ITEMS], see... | 完整支持列表在别处 -- 当前页只列高频项。快速扫一下自己的是否在列表里，不在的话跟链接去找 | 黄色 |

---

## 自检清单：学完本文件后你应该能做到的事

1. 打开任意文档站左侧 sidebar，能在 5 秒内指出哪个是 **API Reference**（最长、按 endpoint 排列）、哪个是 **Getting Started**（通常第一个）、哪个是 **Guides**（任务导向标题如 "Build a chatbot"）
2. 读到 `This method accepts the following parameters:` 这句话时，立刻知道后面是参数表，眼睛自动去找 **Required** 列
3. 在 changelog 页面，眼睛能自动锁定 `Breaking change:` 和 `Deprecated` 这些关键词，不跟 `Bug fixes` 混在一起读
4. 看到 `Note that...` 时放慢速度精读 -- 这通常是坑
5. 看到 `Defaults to [VALUE]` 时快速判断：你的需求是不是默认值？是则跳过，不是则精读
6. 看到 `Optional.` 前缀时快速判断：对你的用例是否重要？不重要则跳过
7. 能把文档页面中的 "red" 警告（Breaking/Deprecated/Required/Cannot exceed）和 "yellow" 警告（Subject to change/Not recommended for production/May return incomplete）和 "green" 提醒（This is the default/Defaults to/Optional）区分开，并据此决定行动优先级
