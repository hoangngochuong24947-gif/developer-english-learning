# 00 — Scenario Scope 与学习地图

## What This Scenario Covers

本场景训练你**在大型技术文档站里快速找路**——知道不同类型的信息存在哪、用什么姿势读、什么时候精读什么时候跳读。

你会反复接触以下类型的原文材料：

- **文档站导航结构** — sidebar 层级菜单（"Getting Started / Core Concepts / API Reference"）、section headers、breadcrumb 路径。例如 "You are viewing the docs for v3.x — switch to v2.x here"。
- **Quickstart guides** — 极简上手流程，典型结构是 "Prerequisites → Install → Configure → Run your first request"。典型句子："In under 5 minutes, you'll send your first API call."
- **Tutorial step descriptions** — 面向任务的分步说明，每步带预期结果。典型句式："Next, you'll add error handling"、"At this point, you should see..."
- **API reference pages** — 方法签名、参数表、response schema、error codes。典型片段："`POST /v1/chat/completions` — `messages`: array, required. A list of messages comprising the conversation so far." 以及 "Returns a `ChatCompletion` object, or an error if the request is malformed."
- **Code examples with explanations** — 带行内注释和解释段落的代码块，解释层在代码之上补充 why 而非重复 what。例如 "// Use `stream: true` to receive tokens as they're generated rather than waiting for the full response."
- **Changelog / migration guides** — 版本变更清单和迁移步骤。"Breaking: the `model` parameter is now required."、"Deprecated: `v1/completions` — migrate to `v1/chat/completions` by August 2026."
- **FAQ pages** — 问答对结构，"Can I use feature X with plan Y?"、"What happens when I exceed my rate limit?"
- **Glossary entries** — 术语定义的简短条目，如 "Agent: a system that uses an LLM to choose and execute a sequence of actions."
- **Search results pages** — 文档内搜索结果列表，标题 + 摘要片段，训练从 snippet 快速判断是否命中目标。

核心训练目标：**打开一个陌生产品的文档站，30 秒内定位目标页类型（quickstart / API ref / tutorial / troubleshooting），并决定当前区块是精读还是跳读。**

## What This Scenario Deliberately Excludes

- **写**技术文档（那是 scenario 05 的事）
- 阅读文档中的架构设计论文、白皮书等长篇论述文（这类材料的 rhetoric structure 完全不同）
- 评估文档质量或社区活跃度（那是 scenario 01/02 的延续）
- 非英文文档的翻译或对照阅读
- OpenAPI/Swagger 规范的 YAML/JSON schema 直接阅读（虽然 API reference 页面渲染自这些 schema，但本场景只看渲染后的页面文本）

## Prerequisites

- **01_github_repository_reading** — 你已经有 README 各段落的识别能力（Description / Installation / Usage 这些模式）。文档站本质上是仓库 README 的展开版本——结构识别的底层能力直接迁移。
- **02_ai_tools_plugins_skills** — 你已经训练过 2 分钟扫读工具描述页。文档站上的 quickstart 和 API overview 就是这类材料的升级版。
- 也可以**直接以此 scenario 为起点**——如果你的主要痛点是 "文档站侧边栏几十个链接，完全不知道先点哪个"。

## Feeds Into

- **05_simple_english_prompting** — 读完文档后写 prompt 引用文档内容，需要能从文档中准确提取约束声明和能力描述。
- **06_light_listening_for_dev_ai** — 很多技术 talk 的开头是 "If you look at the docs..." 或 "The quickstart shows..."，听到这类引述需要脑中还原文档结构。
- **07_reading_papers_blogposts** — API reference 的 dense 信息密度 → 论文摘要/结论段的精读能力是同一根技能树的延伸。

## Complements

- **03_cli_config_errors** — 很多配置问题的答案就在文档的 Configuration / Troubleshooting 段。两条线交叉练习：读 CLI error → 在文档里定位对应章节 → 找到解法。
- **02_ai_tools_plugins_skills** — 工具描述页和文档站是"海报"和"说明书"的关系。海报告诉你买不买，说明书告诉你怎么用——两个场景并行训练，互为 context switch 练习。

## Exit Criteria（学完后你能做什么）

完成本 scenario 后，面对一个从没用过的产品的英文文档站，你能：

1. **30 秒导航决策**：仅看 sidebar 和首页标题就能判断哪个入口是你的目标（quickstart / API reference / tutorial / troubleshooting）
2. **段落级跳读判断**：对 API reference 页面，能区分 "必须精读的参数（required, 影响 behavior）" 和 "可以跳读的参数（optional, default values are sane）"
3. **识别 breaking vs. non-breaking 信号**：在 changelog/migration guide 中秒定位 `BREAKING`、`Deprecated`、`Removed` 关键词，并读懂迁移路径
4. **FAQ 命中定位**：在 FAQ 列表中只看标题就能筛出与你问题相关的条目，跳过不相关项
5. **搜索结果快速过滤**：面对文档搜索返回的 20 条 snippet，10 秒内排除明显不相关项，点开 1-2 条高概率命中
6. **代码示例的双层阅读**：先扫 code 本身理解 what，再看注释/解释段落理解 why——两层分开处理，不混读

## Key Text Types Covered

| 文本类型 | 典型位置 | 示例片段 |
|---|---|---|
| Sidebar menu / section headers | 文档站左侧导航 | "Getting Started > Quickstart > Installation > API Reference > Completions" |
| Quickstart step-by-step | `/docs/quickstart` | "Step 1: Install the SDK — `npm install @acme/api-client`. Step 2: Set your API key — `export ACME_KEY="sk-..."`. Step 3: Send your first request..." |
| Tutorial with expected outputs | `/docs/tutorials/*` | "Add the following to `server.js`. When you restart the server, you should see `Connected to database` in the terminal." |
| API reference — method signature + param table | `/docs/api-reference/*` | "`GET /v2/models/{model_id}` — Path parameters: `model_id`, string, required. The ID of the model to retrieve. Query parameters: `include_details`, boolean, optional, default `false`." |
| API response schema / error codes | `/docs/api-reference/*` | "Response: `200 OK` — `{ id: string, object: "model", created: number, owned_by: string }`. Errors: `404 Not Found` — No model exists with the given ID." |
| Code example with explanation | `/docs/guides/*`, `/docs/examples/*` | "The snippet below batches requests to stay under the rate limit. Notice the `sleep(1.1)` call — we add a 100ms buffer beyond the documented 1-second minimum to account for clock skew." |
| Changelog / Migration guide | `CHANGELOG.md`, `/docs/migration/*` | "**Breaking**: `max_tokens` is now capped at 4096 for all plans. Requests exceeding this will receive a `400 Bad Request`." |
| FAQ entry | `/docs/faq` | "**Can I use streaming with the free tier?** — Yes, but free-tier streams are limited to 10 messages per minute and may terminate early under high load." |
| Glossary entry | `/docs/glossary` | "**Token**: The basic unit of text consumed or produced by a model. Roughly 4 characters of English text, or about 0.75 words." |
| Search result snippet | 文档内搜索弹窗/页面 | "**Authentication — ...include your API key in the `Authorization` header usi...** — Quickstart / Authentication" |

## Estimated Time

- **2-3 sessions**，每 session 约 30 分钟（Gemini 引导实时文档站导航练习）
- **30-45 分钟**课后自主练习（打开陌生产品的文档站，计时完成 3 个定位任务 + 2 个精读判断）
- **15-20 分钟** quiz（含：30 秒导航定位、sidebar 层级推理、changelog 关键句判断、API param 表必须/可选区分）
