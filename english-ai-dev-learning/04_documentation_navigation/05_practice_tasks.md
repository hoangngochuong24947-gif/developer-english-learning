# Practice Tasks

Hands-on tasks that turn documentation-navigation recognition into fast, automatic judgment.

本文件包含 5 种任务类型，每种至少 2 道题。题干和指令用中文撰写，英文素材和输入保持原文。所有客观题附带参考答案，开放题附带评分标准（rubric）。

---

## Type 1: Recognition Tasks（识别任务）

训练对文档站板块类型、信息密度、紧急信号的快速识别——不需要翻译，只需要判断"这是什么类型的文档板块"。

---

### Task 1.1 — 文档板块分类

**题干**：以下 10 个片段均取自真实的开发者文档页面（虚构产品 "NovaDB"）。请为每个片段标注其所属的文档板块类型，从以下 7 个标签中选择：

- **Quickstart**（快速上手：最简流程、5 分钟跑通、Prerequisites → Install → First Request）
- **API Reference**（接口字典：方法签名、参数表、返回值类型、错误码）
- **Tutorial**（教程：面向任务的分步操作，带预期输出和解释段落）
- **Changelog**（变更记录：版本号 + Added/Fixed/Deprecated/Breaking 条目列表）
- **FAQ**（问答：Q&A 结构，通常以加粗问句开头）
- **Troubleshooting**（排错指南：症状 + 原因 + 解决方案的结构）
- **Migration Guide**（迁移指南：从旧版本升级的步骤对照，常用 Before/After 模式）

**注意**：部分片段可能同时带有两种类型的信号，请选择**最主导**的类型。

**时间限制**：5 分钟

---

**English Snippets:**

| # | Snippet | Your Label |
|---|---------|-------------|
| 1 | `npm install @novadb/client` — then `import { Database } from '@novadb/client'` — then `const db = new Database({ region: 'us-east-1' })` — then `await db.query('SELECT 1')`. That's it, you're connected. | |
| 2 | `POST /v2/collections/{collection_id}/documents` — Path parameters: `collection_id`, string, required. Query parameters: `embed`, boolean, optional, default `false`. Request body: `documents`, array, required. Returns: `202 Accepted` — `{ task_id: string, status: "pending" }`. | |
| 3 | **Q: Can I use full-text search on the free tier?** — A: Yes, but free-tier full-text indexes are rebuilt every 24 hours rather than in real time. For real-time indexing, upgrade to the Pro plan. | |
| 4 | ## v3.1.0 (2025-11-03) — **Breaking**: `createIndex()` now requires a `type` parameter. Previously it defaulted to `"btree"`. — **Added**: `createVectorIndex()` for embedding-based similarity search. — **Fixed**: Connection pool leak when using `batchInsert()` with more than 1000 rows. — **Deprecated**: `legacyQuery()` — migrate to `execute()` by v4.0.0. | |
| 5 | If you see `ERR_CONNECTION_REFUSED` when starting the local dev server, NovaDB is likely already running on port 6543 from a previous session. Run `lsof -i :6543` to find the process and kill it with `kill -9 <PID>`, then retry. | |
| 6 | Before (v2): `db.index({ field: 'title' })` — After (v3): `db.createIndex({ field: 'title', type: 'fulltext' })` — The old `db.index()` signature is removed. You must also update your schema file to declare index types explicitly in the `indexes` block. | |
| 7 | Now let's wire up the search endpoint. Open `routes/search.ts` and replace the placeholder with the code below. When you hit `http://localhost:3000/search?q=hello`, you should see a JSON response with an array of matching documents and their relevance scores. We'll add pagination in the next section. | |
| 8 | Step 1: Install the CLI — `brew install novadb/tap/novadb-cli`. Step 2: Authenticate — `novadb login --api-key $NOVADB_KEY`. Step 3: Create your first database — `novadb create-db my-first-db --region us-east-1`. Step 4: Insert a test document — `novadb insert --db my-first-db --data '{"hello": "world"}'`. | |
| 9 | `GET /v2/collections` — Returns a paginated list of all collections in the specified database. Query parameters: `limit`, integer, optional, default `20`, max `100`. `offset`, integer, optional, default `0`. Response: `200 OK` — `{ data: Collection[], total: number, has_more: boolean }`. Errors: `401 Unauthorized` — Missing or invalid API key. `429 Too Many Requests` — Rate limit exceeded. | |
| 10 | **Q: What happens if I exceed my storage quota?** — A: Writes are blocked but reads continue to work. You will receive an email notification at 80% and 95% usage. To increase your quota, go to Billing → Plan Settings → Adjust Storage Limit. | |

---

**Answer Key（参考答案）:**

| # | Correct Label | Reasoning（中文简释） |
|---|---------------|----------------------|
| 1 | **Quickstart** | `npm install` → `import` → `new Database()` → `await db.query()` 构成极简连接流程，结尾 `That's it, you're connected` 是 quickstart 的标志性结束句。无解释段落，无参数表格，无分步标题，是典型的 "5 分钟跑通" 风格。 |
| 2 | **API Reference** | `POST /v2/...` 方法签名 + Path parameters 表格 + Request body 声明 + `Returns: 202 Accepted` 响应描述 —— 这是 API reference 的标准四段式。信息高度公式化，没有解释性文字。 |
| 3 | **FAQ** | `**Q:** ... **A:** ...` 问答结构是 FAQ 的标志。问题涉及功能限制（free-tier 的 full-text search 行为），回答给出了替代方案（upgrade to Pro），是典型的 FAQ 信息密度。 |
| 4 | **Changelog** | 版本号 `v3.1.0` + 日期 + `**Breaking**` / `**Added**` / `**Fixed**` / `**Deprecated**` 四类标签 —— 这是 changelog 的标准条目格式。`migrate to X by vY` 进一步确认这是变更记录而非迁移指南（迁移指南会展开 Before/After 代码对照）。 |
| 5 | **Troubleshooting** | `If you see ERR_CONNECTION_REFUSED` + 原因解释 + 具体命令 fix —— 症状-原因-解决方案三段式，是 troubleshooting 的标准结构。`lsof -i :6543` 是排查命令，`kill -9 <PID>` 是解决操作。 |
| 6 | **Migration Guide** | `Before (v2): ... After (v3): ...` 是最强的迁移指南信号 —— 两个版本的代码并排对照。`is removed` + `must also update` 进一步确认这是升级步骤指导，不仅仅是变更告知。 |
| 7 | **Tutorial** | `Now let's wire up...` 是教程的叙事引导句。`When you hit X, you should see Y` 是教程的预期结果模式。`We'll add pagination in the next section` 是教程的分节预告 —— API reference 和 quickstart 不会出现这种渐进式叙事。 |
| 8 | **Quickstart** | `Step 1: Install... Step 2: Authenticate... Step 3: Create... Step 4: Insert...` 是 quickstart 的数字分步结构。每一步一个命令 + 一行解释，没有深度说明段落，是 "快速跑通" 风格的典型表现。虽然比 #1 多了步骤编号，但本质相同。 |
| 9 | **API Reference** | `GET /v2/collections` 方法签名 + Query parameters 详细说明（类型/是否必须/默认值/最大值）+ Response schema + Error codes —— 比 #2 更完整的 API reference，参数项带有 `max` 约束和多个错误码，信息密度更高。 |
| 10 | **FAQ** | `**Q:** ... **A:** ...` 问答结构。与 #3 不同的是：这个回答包含了具体操作路径（`Billing → Plan Settings → Adjust Storage Limit`），不仅是 what，还有 how-to-fix —— 这是 FAQ 中 actionable 类型的条目。 |

---

### Task 1.2 — 限时扫读 + 页面结构标注

**题干**：下面是一个约 220 词的虚构文档页面 "NovaDB — Rate Limiting"（混合了多种文档板块特征）。你有 3 分钟时间完成以下操作：

1. **用 `【】` 标注** 每个 section header（板块标题）。
2. **用 `__` 标注** 所有紧急/破坏性/必须行动的关键短语（breaking/urgent signals）。
3. **在下方写出 1 句中英混用摘要**：这个页面整体属于哪种类型？包含哪些子板块？

---

**English Text:**

> ## Rate Limiting
>
> NovaDB enforces rate limits to ensure fair usage across all tenants. By default, each API key is limited to 1000 requests per minute (rpm) on the Pro plan and 100 rpm on the Free plan.
>
> ### How rate limits are applied
>
> Rate limits are tracked per API key, not per IP address. If you exceed your limit, the API returns a `429 Too Many Requests` response with a `Retry-After` header indicating how many seconds to wait before retrying. Consecutive 429s within a 5-minute window trigger a temporary 15-minute block — this is not a permanent ban, but you must reduce your request rate before the block lifts.
>
> ### Checking your current usage
>
> Use the `GET /v2/usage` endpoint to check your current-minute request count. The response includes `remaining` (requests left in this window) and `reset_at` (when the counter resets, in UTC).
>
> ### What to do if you hit the limit
>
> If you encounter a `429` error, implement exponential backoff with jitter in your retry logic. A simple approach: sleep for `retry_after * (1 + random(0, 0.5))` seconds before retrying. For sustained high-throughput workloads, consider batching requests or upgrading your plan.
>
> ### v2.x Migration Note
>
> **Breaking**: Rate limits in v3 are per API key, not per IP address as in v2.x. If you relied on IP-based limits to pool requests across multiple API keys, your effective throughput under v3 will be limited to 1000 rpm per key. **Action required**: Audit your client code to ensure each API key is used within its individual limit before upgrading.
>
> **Deprecated**: The `X-RateLimit-Reset` response header (v2 format) is replaced by the standard `Retry-After` header. `X-RateLimit-Reset` will be removed in v3.3.0.
>
> ### FAQ
>
> **Can I request a rate limit increase?** — Yes, Pro plan users can request up to 10000 rpm by contacting support with your use case and estimated peak throughput.

---

**你的答案：**

```
（在此处完成标注和摘要）
```

---

**Answer Key — 标注后文本：**

> 【## Rate Limiting】
>
> NovaDB enforces rate limits to ensure fair usage across all tenants. By default, each API key __is limited to 1000 requests per minute (rpm)__ on the Pro plan and __100 rpm on the Free plan__.
>
> 【### How rate limits are applied】
>
> Rate limits are tracked per API key, not per IP address. If you exceed your limit, the API returns a `429 Too Many Requests` response with a `Retry-After` header indicating how many seconds to wait before retrying. Consecutive 429s within a 5-minute window __trigger a temporary 15-minute block__ — this is not a permanent ban, but __you must reduce your request rate__ before the block lifts.
>
> 【### Checking your current usage】
>
> Use the `GET /v2/usage` endpoint to check your current-minute request count. The response includes `remaining` (requests left in this window) and `reset_at` (when the counter resets, in UTC).
>
> 【### What to do if you hit the limit】
>
> If you encounter a `429` error, implement exponential backoff with jitter in your retry logic. A simple approach: sleep for `retry_after * (1 + random(0, 0.5))` seconds before retrying. For sustained high-throughput workloads, consider batching requests or upgrading your plan.
>
> 【### v2.x Migration Note】
>
> **Breaking**: Rate limits in v3 are per API key, not per IP address as in v2.x. If you relied on IP-based limits to pool requests across multiple API keys, __your effective throughput under v3 will be limited to 1000 rpm per key__. __Action required__: __Audit your client code__ to ensure each API key is used within its individual limit __before upgrading__.
>
> **Deprecated**: The `X-RateLimit-Reset` response header (v2 format) is replaced by the standard `Retry-After` header. `X-RateLimit-Reset` __will be removed in v3.3.0__.
>
> 【### FAQ】
>
> **Can I request a rate limit increase?** — Yes, Pro plan users can request up to 10000 rpm by contacting support with your use case and estimated peak throughput.

**标注说明：**
- Section headers：`## Rate Limiting`、`### How rate limits are applied`、`### Checking your current usage`、`### What to do if you hit the limit`、`### v2.x Migration Note`、`### FAQ` —— 注意这个页面混合了概念说明 + API reference（`GET /v2/usage`）+ migration note + FAQ 四种文档板块类型。
- Urgent/breaking signals：`is limited to 1000 rpm`（硬限制）、`trigger a temporary 15-minute block`（违规后果）、`you must reduce`（强制要求）、`Action required`（迁移必须行动的信号词）、`will be removed in v3.3.0`（删除时间线）—— 这些是需要 deep-read 并可能立即行动的紧急信号。

**参考答案 — 1 句中英混用摘要：**

> 这个页面主体是 concept guide（概念说明页），但内部嵌套了 API reference（`GET /v2/usage`）、migration note（v2 → v3 breaking change + deprecated header + Action required）、和 FAQ —— 所以读法不能是"整页同一种策略"，而是碰到 migration note 就 deep-read、碰到 FAQ 就 skim。

---

## Type 2: Translation Triage Tasks（翻译分级决策）

训练对文档页面不同段落的阅读深度判断——不需要翻译整页，但需要知道哪一段值得停下来逐句理解。

---

### Task 2.1 — 单页多板块分级标注

**题干**：下面是一个虚构产品 "PipelineML" 的文档页面（混合了 concept overview、quickstart 片段、API reference 片段、migration warning）。请为每一个标注了 **[S1]** 到 **[S8]** 的段落分配翻译/阅读策略，从以下 3 个级别中选择：

- **Deep-read（必须精读）**：这段包含使用工具的关键信息、安全警告、breaking change、或硬件约束，误解会导致操作失败或安全问题。
- **Skim（略读抓结构）**：这段有信息，但只需理解大意（属于什么板块、讲什么主题），不需逐句翻译。
- **Skip（安全跳过）**：这段是营销性语言、纯背景叙述、或可以完全从 section header 推断内容的段落。

对每个选择，用 1-2 句中文解释你的判断理由。

---

**English Text: PipelineML Documentation**

> **[S1]** PipelineML is the data engineering platform that thousands of teams trust to orchestrate their most demanding ML pipelines. From Fortune 500 enterprises to fast-growing startups, PipelineML delivers reliability at scale. Our mission is to make data engineers 10x more productive.
>
> **[S2]** A pipeline in PipelineML is a directed acyclic graph (DAG) of tasks. Each task is a unit of work — a Python function, a SQL query, or a shell command. Tasks are connected by dependencies: if task B depends on task A, PipelineML runs A first, and only starts B when A succeeds. This ensures reproducibility and makes failures easy to isolate.
>
> **[S3]** ## Quick Start
>
> **[S4]** To run your first pipeline, install the PipelineML SDK and initialize a project:
> ```bash
> pip install pipelineml
> pipelineml init my-first-pipeline
> cd my-first-pipeline
> ```
> Open `pipeline.py` and replace the placeholder with a simple DAG:
> ```python
> from pipelineml import Pipeline, task
>
> @task
> def extract():
>     return fetch_data("https://api.example.com/events")
>
> @task(depends_on=[extract])
> def transform(data):
>     return clean(data)
>
> pipeline = Pipeline("etl-demo", tasks=[extract, transform])
> ```
> Run it with `pipelineml run` — you should see each task's status printed to the terminal.
>
> **[S5]** ## Environment Variables
>
> `PIPELINEML_API_KEY` (**Required**) — Your PipelineML API key. Create one at dashboard.pipelineml.com/settings.
>
> `PIPELINEML_EXECUTOR` — Where to execute tasks. Accepted values: `local` (default), `docker`, `kubernetes`. Note: `kubernetes` requires PipelineML Enterprise and a pre-configured kubeconfig.
>
> `PIPELINEML_MAX_RETRIES` — How many times to retry a failed task before marking the pipeline as failed. Must be an integer between 0 and 10. Default: 3.
>
> `PIPELINEML_TIMEOUT_MINUTES` — Maximum runtime for the entire pipeline. Pipelines exceeding this are terminated and marked as `TIMED_OUT`. Must be between 1 and 1440 (24 hours). Default: 60.
>
> **[S6]** ## Breaking Changes in v2.0
>
> `@task` decorator now requires an explicit return type annotation for all tasks that pass data to downstream tasks. Without the annotation, PipelineML cannot infer the data schema and will raise a `SchemaInferenceError` at parse time.
>
> **Before (v1.x):**
> ```python
> @task
> def extract():
>     return fetch_data()
> ```
> **After (v2.0):**
> ```python
> @task
> def extract() -> pd.DataFrame:
>     return fetch_data()
> ```
> All pipelines must be updated before upgrading — v2.0 will refuse to parse v1.x-style tasks without type annotations. The `pipelineml migrate` command can auto-insert basic annotations, but you should review and refine them.
>
> **[S7]** ## Error Codes
>
> | Code | Meaning |
> |------|---------|
> | `E001` | Invalid API key — check `PIPELINEML_API_KEY` |
> | `E002` | Pipeline not found — verify the pipeline ID exists in your project |
> | `E003` | Task dependency cycle detected — your DAG contains at least one circular dependency |
> | `E101` | Executor unavailable — the configured executor (`docker`/`kubernetes`) is not reachable |
> | `E102` | Pipeline timed out — pipeline exceeded `PIPELINEML_TIMEOUT_MINUTES` |
> | `E200` | SchemaInferenceError — a task is missing a return type annotation (see Breaking Changes) |
>
> **[S8]** We'd like to thank our community contributors — @datajane, @mlmax, @pipeline_pete, and everyone who filed issues, improved docs, and shared their workflows. You make PipelineML better for everyone.

---

**你的答案：**

| 段落 | 策略 | 判断理由（中文） |
|------|------|-----------------|
| S1 | | |
| S2 | | |
| S3 | | |
| S4 | | |
| S5 | | |
| S6 | | |
| S7 | | |
| S8 | | |

---

**Model Answer（参考答案）:**

| 段落 | 策略 | 判断理由 |
|------|------|---------|
| S1 | **Skip** | 纯营销段落 —— `thousands of teams trust`、`Fortune 500`、`10x more productive` 是典型的 marketing-speak。不包含功能说明、操作步骤、配置项或限制。从 "Our mission" 开始更是公司愿景，对使用产品零信息量。 |
| S2 | **Deep-read** | 概念核心 —— 这一段定义了 PipelineML 的核心抽象（DAG、task、dependency）和工作原理（execution order）。如果不懂这段，后面所有操作都会缺乏概念锚点。`directed acyclic graph`、`depends_on`、`only starts B when A succeeds` 是理解整个工具的关键。 |
| S3 | **Skim** | `## Quick Start` 是 section header，本身已经传达了信息（接下来是快速上手）。header 本身不需要精读 —— 扫一眼即可确认板块类型，然后决定是否 deep-read 下面的内容。 |
| S4 | **Deep-read** | Quickstart 的操作步骤 —— `pip install`、`pipelineml init`、需要替换的代码、`pipelineml run` 的预期输出。这些都是必须精确执行的操作。代码块中的 `@task` 装饰器用法和 `depends_on` 参数是首次使用时必须理解的核心 API。 |
| S5 | **Deep-read** | 环境变量配置 —— `PIPELINEML_API_KEY` 标记为 **Required**，属于前置条件，必须先设置才能用。`PIPELINEML_EXECUTOR` 的 `kubernetes` 需要 Enterprise 版是限制信息。`PIPELINEML_MAX_RETRIES` 和 `PIPELINEML_TIMEOUT_MINUTES` 的数值范围约束影响 pipeline 的行为 —— 如果不读而用了默认值外的设置，可能误操作。但可以只扫 `Required` 标记和约束范围，Description 的句子可以 skim。 |
| S6 | **Deep-read** | Breaking Changes —— `will raise a SchemaInferenceError` + `All pipelines must be updated before upgrading` + `v2.0 will refuse to parse` 三个递增的紧急信号。如果你正在从 v1.x 升级到 v2.0，这一段必须逐句理解，否则升级后所有 pipeline 都会中断。Before/After 代码对照也必须逐行对比 —— 这不是 skim 的内容。 |
| S7 | **Skim** | Error Codes 表格 —— 这是查阅型内容，不是阅读型内容。不需要把 6 个错误码全部记住。扫一眼了解有哪些类别（E0xx = 配置问题，E1xx = 运行时问题，E2xx = schema 问题），然后在实际遇到错误时回来精确匹配。除非你正在排查一个具体的错误码，否则这个表格不值得 deep-read。 |
| S8 | **Skip** | 社区感谢名单 —— 与 Task 1.2 中的 "thank our amazing beta testers" 同理，不包含功能、配置、限制、警告任何操作信息。人名列表可以直接跳过。 |

---

### Task 2.2 — 30 秒快速决策

**题干**：假设你正在浏览一个陌生产品 "QueueForge" 的文档站，左侧导航栏很长，你只有 30 秒时间快速决定每个区块的阅读深度。对于以下 6 个你在页面上看到的片段，请快速判断：**应该 Deep-read（DR）还是 Skim/Skip（SS）？** 每题用 1 句中文解释判断依据。

**时间限制**：2 分 30 秒

---

| # | What You See on the Page | Decision | Reasoning |
|---|--------------------------|----------|-----------|
| 1 | Sidebar item: **"Rate Limits and Quotas"** — you hover and see the first sentence in the preview: "QueueForge applies the following per-account limits to ensure platform stability..." | | |
| 2 | A banner at the top of the page: **"You are viewing the docs for QueueForge v4.x. Switch to v3.x docs here."** | | |
| 3 | API reference row: `max_batch_size` \| `integer` \| Optional. Defaults to 100. Values above 500 require Enterprise plan. | | |
| 4 | A code example captioned **"Example 3: Retry with exponential backoff"** — the code is 40 lines of Python with intermittent comments like `# Add jitter to avoid thundering herd`. | | |
| 5 | A section titled **"## Architecture Overview"** with a ASCII diagram of services and arrows — you don't need to understand QueueForge's internals, you just need to send messages to a queue. | | |
| 6 | **"## Migrating from RabbitMQ"** — you are coming from a RabbitMQ background and want to understand how QueueForge concepts map to what you already know. | | |

---

**Answer Key（参考答案）:**

| # | Decision | Reasoning |
|---|----------|-----------|
| 1 | **DR (至少 skim 数量级)** | Rate Limits 页面包含硬约束 —— 如果不读，可能在生产环境被限流拦截。preview 里的 `per-account limits` 确认了这一点。但如果你只是评估产品而非生产使用，可以 skim 数量级（如 1000 req/s 还是 100 req/s），不必精读每个 limit 的触发条件。 |
| 2 | **SS** | 版本切换横幅 —— 如果你知道自己要用 v4.x，这一行确认你在正确版本即可，不需要精读。只有在"文档内容与你的实际行为不符"的排查场景下（比如 API 返回了文档没有的参数），这条横幅才需要特别关注 —— 检查你是不是看错了版本。 |
| 3 | **DR** | 参数行中的 `Optional. Defaults to 100` 看起来可以 skim，但 `Values above 500 require Enterprise plan` 是一个隐藏的价格/权限约束 —— 如果你在 Free 版上把 `max_batch_size` 设成 600，会在某个时刻被拒绝。这种藏在 Optional 参数里的 constraint 是 API reference 中最容易漏掉的信息，必须 DR。 |
| 4 | **SS** | 代码示例 —— 如果你的任务场景恰好需要 exponential backoff，那这篇示例非常相关，应该 DR。但如果你当前不需要实现重试逻辑，扫一眼 caption 和代码结构（知道有这个 example 存在，以后可以回来找）就够了。代码示例的默认策略是 skim-then-decide（先扫 caption/注释判断相关性，再决定是否 DR）。 |
| 5 | **SS** | Architecture Overview —— 你的需求是 "send messages"，architecture 图对你的任务没有直接帮助。你可以安全跳过整段，除非后续操作中被一个 `Service X must be running` 的错误卡住，这时再回来参考 architecture。 |
| 6 | **DR** | 迁移对照指南 —— 你来自 RabbitMQ 背景，这种 "Concepts in QueueForge vs. concepts in the tool you already know" 的页面对你而言是最高效率的学习路径。你不需要从头学概念，只需要建立映射关系 —— 这种页面的信息密度对你最高，必须 DR。 |

---

## Type 3: Operational Tasks（操作任务）

训练从英文文档中完成实际的导航和提取操作——不是"看懂文档写了什么"，而是"用文档完成一个任务"。

---

### Task 3.1 — 导航决策树

**题干**：阅读下面 3 个独立的使用场景（中文描述）。对于每个场景，你需要：

1. **选择首先打开的文档板块**（从：Quickstart / API Reference / Tutorial / Changelog / FAQ / Troubleshooting / Migration Guide / Concepts 中选择）。
2. **用 1 句英文说明你的导航理由**（模仿你对自己说 "I should go to X because..."）。
3. **写出你预期在该板块中看到的关键英文 section header 或搜索词**（至少 2 个）。

---

**Scenario A:**
> 你第一次使用一个叫 "EventBus" 的消息队列 SDK。你需要最快速度把 SDK 跑起来——在你的 Python 脚本里发送第一条消息、收到第一条消息。你现在什么都不知道：不知道包名、不知道怎么初始化 client、不知道需要什么凭证。

**Scenario B:**
> 你已经用 EventBus 三个月了，项目跑在 v2.1.0 上。今天你打算升级到 v3.0.0（刚发布）。你很担心升级会破坏现有的消息投递逻辑——你的生产环境不能承受消息丢失。

**Scenario C:**
> 你在 EventBus 的 Python SDK 中调用 `client.publish(topic="orders", message=payload)` 时返回了 `EventBusError: Topic quota exceeded`。你知道 `orders` topic 是活跃的，但不确定这个错误意味着什么、如何解决。

---

**你的答案：**

```
Scenario A:
  板块选择：
  英文理由（1 句）：
  预期看到的 section headers / 搜索词：

Scenario B:
  板块选择：
  英文理由（1 句）：
  预期看到的 section headers / 搜索词：

Scenario C:
  板块选择：
  英文理由（1 句）：
  预期看到的 section headers / 搜索词：
```

---

**Model Answer（参考答案）:**

```
Scenario A:
  板块选择：Quickstart
  英文理由（1 句）：I should check the Quickstart because I need the fastest path from zero to a working publish-subscribe loop — package name, install command, credentials setup, and a minimal code example.
  预期看到的 section headers / 搜索词：
    - "Prerequisites" 或 "Before you begin"
    - "Installation" 或 "Install the SDK"
    - "Initialize the client" 或 "Create a client instance"
    - "Send your first message" 或 "Publish a message"
    - "Receive messages" 或 "Subscribe to a topic"

Scenario B:
  板块选择：Migration Guide
  英文理由（1 句）：I should read the v2.x → v3.0 migration guide first because I need to know every breaking change that could affect message delivery before I touch the upgrade — the Changelog will list what changed, but the Migration Guide will show me exactly what code I need to rewrite.
  预期看到的 section headers / 搜索词：
    - "Breaking Changes" 或 "Breaking changes in v3.0"
    - "Before (v2.x) / After (v3.0)" 代码对照
    - "Deprecated APIs" 或 "Removed in v3.0"
    - "Message delivery changes" 或 "Publish/Subscribe API changes"
    - "Action required" 或 "You must update"

Scenario C:
  板块选择：Troubleshooting + API Reference（并行）
  英文理由（1 句）：I should first search the Troubleshooting page for "Topic quota exceeded" to find the cause and fix pattern, then cross-check the `publish()` method in the API Reference to see the documented constraints on topic creation and quota limits.
  预期看到的 section headers / 搜索词：
    在 Troubleshooting 中：
    - "\"Topic quota exceeded\" error" 或 "Topic quota"
    - "If you encounter..." + 错误码匹配
    - "Cause" / "Solution" / "Workaround"
    在 API Reference 中：
    - "POST /v1/topics" 或 "publish()"
    - "Rate limits / Quotas" 子章节
    - "Limits" block → "Maximum topics per account" 或 "Topic quota"
```

**评分关键点：**
- Scenario A 必须选 Quickstart 而非 Tutorial —— quickstart 是最短路径（5 分钟跑通），tutorial 是面向任务的分步深入。第一次使用 SDK 先 quickstart 再根据需要点进 tutorial。
- Scenario B 必须选 Migration Guide 而非 Changelog —— changelog 是"发生了什么变更"的清单，migration guide 是"你需要做什么"的操作手册。升级前的 actionable 信息在 migration guide 里。
- Scenario C 的 Troubleshooting + API Reference 并行策略是关键 —— 只去 troubleshooting 可能找到模式但不知道限制上限，只去 API reference 可能查到 `publish()` 的行为但不理解 `Topic quota exceeded` 的触发条件和解决路径。两个板块交叉阅读是成熟的文档使用习惯。

---

### Task 3.2 — API Reference 参数提取与判断

**题干**：下面是虚构产品 "VaultStack" 的 Secrets Management API 的部分 API Reference 页面。阅读后完成两个操作：

1. **填写参数提取表**：从 Request Body 中提取每个参数 —— 名称、类型、是否 Required、默认值、约束/注意事项。
2. **标注精读优先级（P1/P2/P3）**：P1 = 不理解这个参数会导致调用失败或安全问题；P2 = 影响行为但不影响调用成败；P3 = 可以暂时用默认值，以后再看。每个优先级标注用 1 句中文解释理由。

---

**English Text:**

> ## POST /v3/secrets
>
> Creates a new secret in the specified vault. The secret value is encrypted at rest using AES-256-GCM.
>
> ### Path Parameters
>
> `vault_id` — string, required. The UUID of the target vault. Obtain this from the `GET /v3/vaults` response.
>
> ### Request Body
>
> `name` — string, required. A human-readable name for the secret. Must be unique within the vault. Maximum 128 characters. Allowed characters: alphanumeric, hyphens, and underscores. Names are case-sensitive — `API_KEY` and `api_key` are distinct secrets.
>
> `value` — string, required. The secret value to store. Maximum 65536 bytes (64 KiB). Value must be base64-encoded if it contains non-UTF-8 bytes. This value is encrypted before storage and never appears in plaintext in logs or audit trails.
>
> `ttl` — integer, optional. Time-to-live in seconds. When TTL expires, the secret is automatically soft-deleted and recoverable for 7 days. If omitted, the secret never expires. Minimum: 3600 (1 hour). Maximum: 31536000 (1 year). Note: Soft-deleted secrets still count toward your vault's secret quota.
>
> `rotate_on_expiry` — boolean, optional, default: `false`. If `true` and `ttl` is set, VaultStack will attempt to call your configured rotation webhook (`POST <your-webhook-url>`) when TTL expires to generate a new secret value. If the webhook is unreachable or returns a non-2xx response, the secret is soft-deleted instead. Requires a Pro plan or higher.
>
> `metadata` — object, optional. Arbitrary key-value pairs for tagging and filtering. Keys must be strings, values must be strings or numbers. Maximum 20 key-value pairs. Metadata is not encrypted — do not store sensitive data in this field.
>
> `access_policy` — object, optional. An IAM-style access control block. If omitted, the secret inherits the vault's default policy. See the Access Control guide for the full policy schema. Warning: An incorrectly configured policy can make the secret inaccessible to legitimate services — validate in a test vault before applying in production.

---

**你的答案：**

**Part 1 — 参数提取表：**

| Parameter | Type | Required? | Default | Constraints / Notes |
|-----------|------|-----------|---------|---------------------|
| `vault_id` (path) | | | | |
| `name` | | | | |
| `value` | | | | |
| `ttl` | | | | |
| `rotate_on_expiry` | | | | |
| `metadata` | | | | |
| `access_policy` | | | | |

**Part 2 — 精读优先级标注：**

| Parameter | Priority | 理由 |
|-----------|----------|------|
| `vault_id` | | |
| `name` | | |
| `value` | | |
| `ttl` | | |
| `rotate_on_expiry` | | |
| `metadata` | | |
| `access_policy` | | |

---

**Answer Key（参考答案）:**

**Part 1 — 参数提取表：**

| Parameter | Type | Required? | Default | Constraints / Notes |
|-----------|------|-----------|---------|---------------------|
| `vault_id` (path) | string | Yes | N/A | Must be a valid UUID from `GET /v3/vaults` |
| `name` | string | Yes | N/A | Unique within vault; max 128 chars; alphanumeric + hyphens + underscores only; case-sensitive |
| `value` | string | Yes | N/A | Max 65536 bytes (64 KiB); base64-encode if non-UTF-8; encrypted at rest; never logged in plaintext |
| `ttl` | integer | No | (no expiry) | Range: 3600–31536000 seconds (1 hour–1 year); expired secrets are soft-deleted, recoverable for 7 days; soft-deleted secrets still count toward quota |
| `rotate_on_expiry` | boolean | No | `false` | Requires `ttl` to be set; requires a configured rotation webhook; if webhook fails → secret soft-deleted instead; **Pro plan required** |
| `metadata` | object | No | (none) | Max 20 key-value pairs; keys = strings, values = strings or numbers; **not encrypted — do not store sensitive data here** |
| `access_policy` | object | No | (vault default) | IAM-style access control; incorrect config can make secret inaccessible; **validate in a test vault before production use** |

**Part 2 — 精读优先级标注：**

| Parameter | Priority | 理由 |
|-----------|----------|------|
| `vault_id` | **P1** | Required path parameter —— 没有 vault_id 请求直接 404。必须理解这是 UUID 格式且需要先从 `GET /v3/vaults` 获取，不能自己编一个。 |
| `name` | **P1** | Required 且有多个约束（128 字符上限、字符白名单、case-sensitive、vault 内唯一）—— 如果忽略 case-sensitive 规则，可能创建 "重复" secret 而覆盖或报错；如果使用非法字符，请求直接 400。 |
| `value` | **P1** | Required 且有编码约束 —— 如果传了非 UTF-8 的二进制数据但没有 base64-encode，请求可能被拒或数据损坏。64 KiB 上限如果不注意，传大文件会失败。 |
| `ttl` | **P2** | Optional 且有合理默认值（不过期）—— 如果你是临时 secret，需要设 TTL，但不是每个调用都需要。但软删除仍占配额的约束值得注意 —— 如果你频繁创建短期 secret，配额会意外耗尽。 |
| `rotate_on_expiry` | **P2** | 功能强大但适用场景窄 —— 只有需要自动轮换 secret 的团队才需要精读。Pro plan 限制可能使这个参数在很多场景下不可用（直接跳过）。依赖 `ttl` 的前提也限制了它的适用范围。 |
| `metadata` | **P2** | Optional 但有安全约束 —— `not encrypted — do not store sensitive data` 是安全红线。如果你打算在 metadata 里放密码或 token，不读这一句会导致安全问题。但如果你只用 metadata 做简单标签（如 `env: production`），可以 skim 剩下的。 |
| `access_policy` | **P3** | Optional 且跳过时使用 vault default —— 如果你刚开始使用 VaultStack，vault 的默认策略大概率够用。只有在你需要细粒度权限控制时才需要去读 Access Control 的独立指南。但 Warning 里 `validate in a test vault` 是一个值得记住的信号 —— 等你需要配 access_policy 时，回来 review 这一段的 constraints。 |

**评分关键点：**
- `value` 的 base64 编码约束不能漏 —— 这是实际开发中最容易忽略的细节（"为什么我的二进制数据存进去读出来是坏的？"）。
- `metadata` 的 "not encrypted" 是安全警告 —— 虽然不是 `**Warning**` 加粗格式，但 `do not store sensitive data` 的效果等同于 warning，提取表必须捕获。
- `access_policy` 的优先级是 P3 而非 P1 —— 虽然 Warning 语气强烈，但它有合理默认值（inherit vault default），且使用门槛高（需要理解 IAM policy schema）。首次使用的开发者可以跳过，后续再回来精读。

---

## Type 4: Short English Output Tasks（短英文输出）

训练在文档使用场景中写出最小可用英文——搜索查询、changelog 摘要、文档反馈。

---

### Task 4.1 — 文档搜索查询

**题干**：你正在开发中使用一个叫 "StreamPulse" 的实时数据流产品。你遇到以下 3 个场景，你打算打开 StreamPulse 的文档站搜索框查找答案。请为每个场景写一个**英文搜索查询**（5-15 词）。要求：

1. 不是随便丢几个关键词 —— 查询要包含文档中可能出现的精确术语和短语。
2. 考虑文档可能的 section header 和术语风格（API reference 用 `POST /v1/...` 格式，troubleshooting 用错误消息原文）。
3. 每个查询后面用 1 句中文解释你为什么选择这个查询策略。

---

**Scenario 1:** 你的 `POST /v1/streams` 请求返回了 HTTP 403，body 是 `{"error": "insufficient_scope", "required": "streams:write"}`。你想知道 `streams:write` 这个 scope 在哪里配置。

**Scenario 2:** 你需要在 Python 代码里批量发送 10000 条消息到 stream，担心同步发送太慢。你想找官方推荐的 batch/bulk 发送方式。

**Scenario 3:** 你从 StreamPulse v1.3 升级到 v2.0 后，之前能工作的 `stream.listen()` 方法报 `AttributeError`。你怀疑是 breaking change，但不确定替代 API 是什么。

---

**你的答案：**

```
Scenario 1 查询：

策略解释：

Scenario 2 查询：

策略解释：

Scenario 3 查询：

策略解释：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **术语精确度** | 查询包含文档中会出现的确切术语（错误码原文、方法签名、产品特有名词），查询风格匹配目标文档板块 | 包含大部分正确术语，但个别词过于泛化 | 术语模糊（如用 "error" 代替具体错误码，用 "send many" 代替 "batch" 或 "bulk"） | 查询无法区分目标文档和无关页面 |
| **查询策略** | 策略解释展示了清晰的文档定向思维（如 "用错误码原文搜索 troubleshooting"、"用方法名搜索 changelog breaking changes"） | 策略逻辑基本正确但不够精确 | 策略解释模糊（如只说 "搜关键词"） | 未提供策略解释 |
| **板块定向** | 查询能准确命中目标文档板块（troubleshooting / API reference / migration guide / changelog） | 板块定向大体正确 | 查询可能命中多种不相关板块 | 未考虑板块定向 |

**Model Answer（参考示例）:**

```
Scenario 1 查询：
"insufficient_scope streams:write" OR "OAuth scopes" OR "API authentication scopes"

策略解释：用错误码原文 "insufficient_scope" 和 scope 名 "streams:write" 作为精确匹配词 —— 文档的 troubleshooting 或 authentication 页面大概率用了完全相同的字符串。加 "OAuth scopes" 作为扩展查询，覆盖认证配置文档的可能标题。

Scenario 2 查询：
"batch publish" OR "bulk send messages Python SDK" OR "publish_many"

策略解释：先用 "batch publish" 和 "bulk send" 搜概念指南和教程 —— 产品文档在描述批量操作时大概率用 batch 或 bulk。再加 "publish_many" 猜测可能的 SDK 方法名（很多 Python SDK 用 `_many` 后缀表示批量操作），直接命中 API reference 的方法签名。

Scenario 3 查询：
"stream.listen deprecated" OR "migrating from v1.3 to v2.0" OR "listen AttributeError v2.0"

策略解释：三个查询分别定向三种文档板块 —— ① `deprecated` 定向 changelog 的 Deprecated 条目；② `migrating from v1.3 to v2.0` 定向 migration guide（"Migrating from X to Y" 是迁移指南标题的高频格式）；③ `AttributeError` 定向 troubleshooting 或 GitHub Issues。三路并行搜索比单查询更快命中。
```

---

### Task 4.2 — Changelog 操作摘要（Action Summary）

**题干**：下面是虚构产品 "GridFS" 的 v4.0.0 changelog 片段。假设你正在维护一个使用 GridFS v3.x 的生产项目，你需要判断哪些条目需要你**立刻行动**（升级前必须改代码），哪些只是**知晓即可**（不影响升级决策）。

请用英文写一段 3-4 句的 "Upgrade Action Summary"，格式如下：
- 第 1 句：用 `Before upgrading, you must...` 开头，列出必须行动的 breaking changes。
- 第 2 句：用 `You should also...` 开头，列出建议行动但不阻塞升级的 changes（如果有）。
- 第 3 句：用 `The following are safe to ignore for most projects:` 开头，列出可以跳过的事项（如果有）。

---

**GridFS v4.0.0 Changelog:**

> ## v4.0.0 (2025-12-15)
>
> **Breaking**:
> - `GridFS.upload()` now returns a `Promise<UploadResult>` instead of a raw file ID string. The `UploadResult` object includes `fileId`, `checksum`, and `uploadedAt`. All callers must destructure `result.fileId` instead of using the return value directly.
> - The `chunk_size` parameter has been removed from `GridFS.download()`. Chunk size is now determined automatically based on file type. Any code explicitly passing `chunk_size` to `download()` will throw a `TypeError: Unexpected keyword argument`.
> - `GridFS.connect()` now requires a `region` parameter. Previously it defaulted to `us-east-1`. You must explicitly pass the region.
>
> **Deprecated**:
> - `GridFS.find()` is deprecated in favor of `GridFS.search()`. `find()` will continue to work through v4.x but will be removed in v5.0.0. The new `search()` method supports full-text queries and metadata filtering.
> - The `files` collection schema v1 is deprecated. Migrate to schema v2 using the `gridfs migrate-schema` CLI command. Schema v1 reads will still work but new features (encryption, compression) require schema v2.
>
> **Added**:
> - `GridFS.bucket()` introduces object storage-backed file buckets, enabling automatic replication across regions.
> - `GridFS.transform()` applies server-side image and video transformations before download. Available on Pro and Enterprise plans.
>
> **Fixed**:
> - Fixed a memory leak in `GridFS.watch()` that caused unbounded heap growth during long-lived file watches.

---

**你的答案：**

```
（3-4 句英文 Upgrade Action Summary）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Breaking changes 准确性** | 准确列出全部 3 个 breaking changes，并说明每个需要改什么（而非只列名字） | 列出了 breaking changes 但不完整，或未说明具体需要改什么 | 遗漏关键 breaking change 或把 deprecated 误标为 breaking |
| **优先级分级** | 清晰区分 must-act-now（3 个 breaking）、should-act-soon（deprecated items）、safe-to-ignore（added/fixed） | 分级基本正确但边界模糊 | 未区分优先级 |
| **英文质量** | 指令句式准确（`must destructure`, `must explicitly pass`），无语法错误 | 1-2 处小错误不影响理解 | 语法错误导致指令不可执行 |

**Model Answer（参考示例）:**

> Before upgrading, you must update all `GridFS.upload()` call sites to destructure `result.fileId` instead of using the return value directly, remove every `chunk_size` argument from `GridFS.download()` calls, and add an explicit `region` parameter to every `GridFS.connect()` invocation. You should also plan a migration from `find()` to `search()` and from schema v1 to v2 before v5.0.0, though neither blocks the v4.0.0 upgrade. The following are safe to ignore for most projects: `bucket()` and `transform()` (new features you can adopt later) and the `watch()` memory leak fix (applied automatically on upgrade).

**句式分析：**
- `Before upgrading, you must...` 是 migration guide 的标准首句模板 —— 把阻塞项放在最前面，不给阅读者留悬念。
- `destructure ... instead of ...` / `remove every ... from ...` / `add an explicit ... to every ...` —— 三个 breaking change 各用一个动词 + 操作对象的精确结构，维护者可以直接对照改代码。
- `though neither blocks the v4.0.0 upgrade` —— 明确告知非阻塞，是成熟的 changelog summary 的标志。
- `(new features you can adopt later)` 和 `(applied automatically on upgrade)` —— 括号注释解释了为什么 safe to ignore，不给读者留疑问。

---

### Task 4.3 — 文档反馈评论（Doc Feedback）

**题干**：你在阅读 GridFS 的 API reference 时，发现 `POST /v4/buckets` 的 Request Body 中 `region` 参数的描述存在歧义。文档写的是：

> `region` — string, required. The geographic region for the bucket.

你实际测试发现：`region` 不支持 `ap-northeast-2`（Seoul），但你看到的有效 region 列表在另一个页面 `Available Regions` 里。而当前 API reference 页面没有提到任何不支持的 region，也没有链接到 `Available Regions` 页面。

请用 1-2 句英文写一段文档反馈。你可以选择以下任一形式：

- **Option A**：在文档页面的 "Was this page helpful? Yes / No" 反馈框中写的评论。
- **Option B**：GitHub Issue 标题 + 一句话描述（假设 GridFS 的文档在 GitHub 上接受 Issue）。

**要求：**
- 直接描述问题，不需要寒暄（"Hi"、"Thanks for the great docs" 等）。
- 包含具体参数名、不支持的 region 值、你建议的改进。
- 使用 `Expected` vs `Actual` 或 `Suggested fix` 等开发者文档反馈的惯用结构。

---

**你的答案（选择一个 Option）：**

```
Option [A/B]:

（1-2 句英文）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **问题精确度** | 明确指出参数名（`region`）、不支持的值（`ap-northeast-2`）、缺失的交叉引用（`Available Regions` 页面） | 指出了问题但缺少具体值或引用 | 只说 "文档不清楚" 未指出具体问题 |
| **建议可行性** | 建议可以立刻被文档维护者执行（如 "link to Available Regions page" 或 "list supported values or link to the region catalog"） | 建议大致可行但不够具体 | 未提供建议或建议不可操作 |
| **英文惯用性** | 使用了 doc feedback 的惯用结构（`Expected / Actual`，`Suggested fix:`）和简洁句式 | 基本清晰但有冗余 | 包含寒暄、模糊表达或无关客套话 |

**Model Answer（参考示例）:**

**Option A（文档反馈框）:**

> The `region` parameter only accepts a subset of regions — `ap-northeast-2` is rejected — but the page doesn't link to `Available Regions` or list supported values. Suggested fix: add "See Available Regions for the full list of supported values" with a link.

**Option B（GitHub Issue）:**

> **Title**: `POST /v4/buckets`: `region` parameter missing supported-values list and cross-link
>
> The `region` param description only says "The geographic region for the bucket" with no indication that not all regions are supported. Passing `ap-northeast-2` throws an error with no pointer to which regions are valid. Expect either an inline `enum` of supported values or a link to the `Available Regions` page.

**句式分析：**
- `only accepts a subset of regions — ap-northeast-2 is rejected — but the page doesn't...` 用破折号压缩三个信息点（约束事实 + 具体证据 + 文档缺失），一句完成问题陈述。
- `Suggested fix:` + 具体可执行的修改建议 —— 文档维护者不需要追问 "你想让我们怎么改？"。
- GitHub Issue 标题用 `API端点: 具体问题描述` 格式，是 API reference issue 的标准标题模板。
- `Expect either X or Y` 提供了两个可选的解决方案，给维护者余地而非命令式 "you must do X"。

---

## Type 5: Reflection / Self-Explanation Tasks（反思与自我解释）

训练元认知能力——不仅会导航文档，还要能分析"我是怎么找到答案的""为什么那次找不到""下次怎么更快"。

---

### Task 5.1 — 学习过程反思

**题干**：在完成一次文档导航的训练会话后（无论是 Gemini 引导的实时文档站导航，还是 Teach skill 的课件学习），请用中文完成以下反思。每个回答 1-3 句即可。

**反思问题：**

```
1. 本次训练中，你识别最准的 1 种文档板块是哪种？
   例如：Quickstart / API Reference / Changelog / Troubleshooting / FAQ / Migration Guide / Tutorial。
   你是根据文档的哪个具体特征一眼认出来的？
   （不是根据 "header 标题"，而是内容的写作模式——比如 Troubleshooting 的
   "If you see X → do Y" 模式，API Reference 的 "Type/Required/Default" 表格模式等。）

2. 本次训练中，你在哪个板块的判断上出过错？错误的根因是什么？
   例如：把 Changelog 里的 Deprecated 条目当成了 Migration Guide 的升级步骤、
   把 Tutorial 里的代码块当成了 Quickstart 的最简示例、
   在 API Reference 里逐句读了 Optional 参数的描述文本。

3. 下次打开一个陌生产品的文档站，你会改变哪 1 个具体的导航习惯？
   例如：先扫 sidebar 的完整层级再点任何链接、
   在 API Reference 页面先定位 Required 列再扫 Description 列、
   在 Changelog 页面先搜索 "Breaking" 关键词再从头读。
```

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Pattern 识别** | 命名了一个具体的写作模式特征，不依赖 section header 而是依赖内容结构信号（如 "API Reference 的参数表格永远是 Type/Required/Default 三列，Description 列可有可无"） | Pattern 描述大致正确但依赖 header 标题 | 只说 "根据标题判断" 或 "看内容感觉像" |
| **错误分析** | 说出具体的误判案例 + 分析了错误的认知根源（如 "我以为有代码块就是 API Reference，忽略了 Quickstart 也有代码块"） | 说出了错误内容但根因模糊 | 只说 "有些板块不好判断" |
| **习惯改进** | 提出了具体的、可执行的阅读策略改变（如 "现在每次打开 API Reference 页面，我先纵向扫 Required 列，只读有 Y 的行的 Description"） | 有改进意愿但策略不够具体 | 未提出可执行的改进 |

**Model Answer（参考示例，仅展示结构，不作为标准答案）:**

```
1. 识别最准的板块：API Reference。不是因为标题里有 "API Reference" 这几个词——
   而是因为 API Reference 页面的内容结构几乎总是 "HTTP Method + URL path →
   Parameters table（Type / Required / Default 三列）→ Response schema → Error codes table"。
   我现在打开页面 2 秒就能通过 "有没有参数表格" 来判断是不是 API Reference，
   而不需要看页面标题。

2. 出错的地方：在 Changelog 页面看到 "Before (v1) ... After (v2) ..." 代码对照时，
   我以为这是 Migration Guide。但实际上那是 Changelog 里的一个小型 migration note，
   没有完整的升级步骤。我错误的原因是：我以为 "Before/After 代码 = Migration Guide"，
   但 Changelog 里也可以包含简略版的 Before/After —— 区别在于 Migration Guide 会有
   "Step 1 / Step 2 / Step 3" 的完整操作流程，而 Changelog 只有代码片段对比。

3. 下次的改变：打开文档站先花 5 秒扫 sidebar 的完整层级（不是只看当前展开的项）。
   之前我总是点进第一个看起来相关的链接，但后来发现 sidebar 的层级已经告诉了我
   信息架构 —— 比如 "Getting Started > Quickstart" 和 "API Reference > REST API >
   Messages" 这两个路径揭示了完全不同的文档深度，先看 sidebar 全貌再决定点哪个
   比盲点快得多。
```

---

### Task 5.2 — 文档可用性分析（Doc Usability Critique）

**题干**：下面是同一个产品 "CacheForge" 的两个文档站首页布局（文本描述，非截图）。布局 A 和布局 B 来自两个不同的真实文档站的设计模式。请阅读两者后，用中文回答以下问题：

```
1. 从 "快速定位目标信息" 的角度，布局 A 和布局 B 各有什么优势和劣势？
2. 如果你是一个第一次使用 CacheForge 的开发者，你更希望看到哪种布局？为什么？
3. 布局 B 缺失了哪 2 个你认为是关键的文档板块？为什么这两个板块对开发者至关重要？
```

---

**Layout A（模块化卡片布局）:**

> ## CacheForge Documentation
>
> Choose your path:
>
> | 🚀 **Quickstart** — Get caching in 5 minutes | 📖 **Guides** — In-depth walkthroughs for common workflows |
> |---|---|
> | 📘 **API Reference** — Every endpoint, parameter, and error code | 🔧 **Troubleshooting** — Diagnose and fix common issues |
> | 📦 **SDKs** — Client libraries for Python, Node.js, Go, Java | 🔄 **Migration** — Upgrade guides for each major version |
> | ❓ **FAQ** — Quick answers to frequent questions | ⚠️ **Changelog** — What's new, fixed, and breaking in each release |

**Layout B（按技术主题的导航树）:**

> ## CacheForge Docs
>
> - **Caching Concepts**
>   - How CacheForge Works
>   - Cache Invalidation Strategies
>   - Consistency Models
> - **Setup & Configuration**
>   - Installing the CacheForge Daemon
>   - Cluster Topology
>   - TLS and mTLS Configuration
> - **Data Operations**
>   - Key-Value Operations
>   - TTL and Expiration
>   - Pub/Sub Channels
> - **Integrations**
>   - Redis-Compatible Mode
>   - Memcached-Compatible Mode
>   - Framework Plugins (Django, Spring, Express)
> - **Reference**
>   - Configuration Reference
>   - CLI Command Reference
>   - Metrics and Monitoring

---

**你的答案：**

```
1. 布局对比分析：
   - 布局 A 的优势：
   - 布局 A 的劣势：
   - 布局 B 的优势：
   - 布局 B 的劣势：

2. 你更希望看到的布局及理由：

3. 布局 B 缺失的关键板块：
   - 缺失板块 1：
     为什么重要：
   - 缺失板块 2：
     为什么重要：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **布局 A 分析** | 指出卡片式布局的入口速度优势（5 类入口一眼可见），也指出其劣势（每个卡片是黑箱，你不知道点开 Quickstart 卡片后里面有多长） | 大致正确但缺一个维度 | 有分析但不够具体 | 只说 "A 好" 或 "A 不好" |
| **布局 B 分析** | 指出树状导航的深度可见性优势（能看到每个板块的内容结构），也指出其劣势（层级深时迷失，没有任务导向的入口） | 大致正确但缺一个维度 | 分析模糊 | 未区分两布局 |
| **首次使用偏好** | 选择有清晰理由（如 "需要快速跑通，所以选 A 因为有 Quickstart 卡片" 或 "需要了解产品和找到 Redis 兼容模式，所以选 B 因为能看到具体主题"） | 选择合理但理由不充分 | 选择摇摆 | 无实质选择 |
| **缺失板块识别** | 准确指出 2 个关键缺失（如 Troubleshooting、API Reference、Migration Guide、Changelog 等），并给出开发者视角的理由（而非 "这些是文档应有的" 泛泛之说） | 指出 2 个板块但理由不够开发者视角 | 只指出 1 个板块 | 未指出缺失板块 |

**Model Answer（参考示例）:**

```
1. 布局对比分析：

   - 布局 A 的优势：
     面向任务的入口 —— 开发者不需要理解 CacheForge 的内部概念，直接根据 "我要做什么"
     选择卡片。Quickstart / API Reference / Troubleshooting / Migration 四种入口
     覆盖了开发者 90% 的到访意图。3 秒内可以决定点哪张卡片。

   - 布局 A 的劣势：
     每个卡片是黑箱 —— 你不知道 Quickstart 卡片里是 50 行的最简示例还是 500 行的
     完整教程。如果 Quickstart 里嵌套了太多子章节，从首页看不出深度。FAQ 和
     Troubleshooting 有功能重叠（都是 "遇到问题后看"），开发者可能犹豫 "我该点哪个？"。

   - 布局 B 的优势：
     深度可见 —— 展开前的顶级节点已经展示了 CacheForge 的完整概念地图。
     你不需要点进去就能知道 "一致性模型" 是一个独立话题，Redis 兼容模式在
     "Integrations" 下面。适合 "我已经知道我要找什么，但不确定它在文档里的确切位置"。

   - 布局 B 的劣势：
     没有任务导向入口 —— "我想 5 分钟跑通" 的开发者在布局 B 面前完全不知道该点哪个
     顶级节点。Quickstart 根本不存在（可能需要从 Setup & Configuration 开始自己摸索）。
     层级深时容易迷失 —— "TTL and Expiration" 在 Data Operations 下，但如果我是从
     CLI 配置 TTL，我应该去 Reference 还是 Data Operations？跨层级的主题归属不明确。

2. 更希望看到的布局：
   第一次接触 CacheForge 时，我更希望看到布局 A。因为我的首要需求是 "这个产品能不能
   解决我的缓存问题？用起来复不复杂？"—— 布局 A 的 Quickstart + API Reference + FAQ
   三个入口回答这三个问题最快。布局 B 更适合第二次、第三次访问时的 "我知道我要找
   特定主题，给我概念地图让我自己定位"。

3. 布局 B 缺失的关键板块：

   - 缺失板块 1：Troubleshooting（排错指南）
     为什么重要：开发者在文档站上的第二个最高频行为是排查错误（仅次于 "查 API 签名"）。
     布局 B 完全依赖开发者自己理解错误的原因并从 "Caching Concepts" 或 "Data Operations"
     中推导解决方案 —— 这要求开发者已经理解产品内部机制。Troubleshooting 板块通过
     症状 → 原因 → 解决的直接匹配，让开发者在不知道产品内部原理的情况下也能修好问题。

   - 缺失板块 2：Changelog / Migration Guide（变更记录和升级指南）
     为什么重要：CacheForge 作为缓存中间件，版本升级时缓存行为的变化会直接影响
     数据一致性。没有 Changelog 或 Migration Guide，开发者在升级前不知道哪些
     breaking changes 可能影响生产环境。这个缺乏对 "已经在用的用户" 是致命的信息缺口。
```

---

## 任务使用指南

### 建议使用顺序

1. **先做 Recognition（Type 1）**：建立对文档板块类型和紧急信号的快速识别。Task 1.1 的板块分类建立 7 类板块的心理模型，Task 1.2 的标注练习训练在混合文档中分层识别。这两个任务做完后，你应该能在 3 秒内判断一个文档页面的板块类型。

2. **再做 Translation Triage（Type 2）**：在有板块识别基础后，训练每段的阅读深度决策。Task 2.1 要求你在一整页混合文档中对 8 个段落逐一决策，是之前板块识别能力的实战应用。Task 2.2 的 30 秒快速决策模拟了真实浏览文档站时的场景 —— 你很忙，必须快速决定哪些值得停下来读。

3. **接着做 Operational（Type 3）**：把识别和决策转化为实际的导航行为。Task 3.1 的导航决策树要求你从场景出发选择文档入口 —— 这是最接近 "打开文档站实际干活" 的任务。Task 3.2 的 API Reference 参数提取是开发者最日常的操作 —— 从参数表格里快速区分 required/optional 和识别隐藏约束。

4. **然后做 Short Output（Type 4）**：从 "输入" 转向 "输出"。Task 4.1 训练文档搜索查询的构造能力（很多开发者搜文档的效率低是因为查询词不精准）。Task 4.2 训练 changelog 到操作摘要的转化 —— 这是 "读懂了 → 能告诉同事要做什么" 的关键一步。Task 4.3 训练文档反馈的书写 —— 从消费者变为贡献者。

5. **最后做 Reflection（Type 5）**：在学习会话结束后做，培养对自己导航行为的元认知监控。Task 5.1 适合每次训练后独立反思，Task 5.2 适合和其他学习者一起讨论 —— 不同的文档布局偏好揭示了不同的学习风格和信息消费习惯。

### 时间估算

| 任务 | 预计时长 | 类型 |
|------|---------|------|
| Task 1.1 | 5 min 做题 + 3 min 对答案 | 个人 |
| Task 1.2 | 3 min 扫读 + 3 min 对答案 | 个人 |
| Task 2.1 | 10 min 做题 + 4 min 对答案 | 个人 |
| Task 2.2 | 2.5 min 做题 + 3 min 对答案 | 个人 |
| Task 3.1 | 6 min 做题 + 3 min 对答案 | 个人 |
| Task 3.2 | 8 min 填表 + 4 min 对答案 | 个人 |
| Task 4.1 | 5 min 写作 + 3 min 对照 rubric | 个人 |
| Task 4.2 | 5 min 写作 + 3 min 对照 rubric | 个人 |
| Task 4.3 | 4 min 写作 + 2 min 对照 rubric | 个人 |
| Task 5.1 | 5 min 反思写作 | 个人 |
| Task 5.2 | 10 min 分析写作 + 5 min 讨论（如有同伴） | 个人/配对 |
| **总计** | **约 81-91 min** | |

### 与 Gemini Tutor / Teach Skill 的配合

- **Gemini 对话学习后（Session 1-2: Quickstart + API Reference 板块）**：做 Type 1（Task 1.1 + 1.2）+ Type 3（Task 3.2）。刚学完两种板块的识别模式和阅读策略，识别和操作输出有据可查。
- **Gemini 对话学习后（Session 3: Changelog + Troubleshooting 板块）**：做 Type 2（Task 2.1 + 2.2）+ Type 4（Task 4.2）。changelog 和 troubleshooting 需要最多的阅读深度决策训练，changelog summary（Task 4.2）直接对应刚学的 "绿色/黄色/红色标注法"。
- **Teach skill 课件自学后**：做 Type 3（Task 3.1）+ Type 4（Task 4.1 + 4.3）。课件提供了结构化的板块识别框架，导航决策和搜索查询是 "用框架解决问题" 的直接产物。
- **每次学习会话末尾**：做 Type 5（Task 5.1）。反思和元认知在 learning episode 刚结束时效果最好 —— 你对 "哪个板块识别最顺、哪个判断出过错" 的记忆还新鲜。
- **间隔复习时**：随机抽取 Type 1（Task 1.1 中的 5 题碎片）和 Type 2（Task 2.2 中的 3 题碎片），检查板块识别速度和阅读深度判断的准确率是否提升。也可以重做 Task 4.1 的三个搜索查询场景，对比初次和复习时的查询质量变化。

### 教学声明

本文件中的所有产品名（NovaDB、PipelineML、QueueForge、VaultStack、StreamPulse、GridFS、CacheForge、EventBus）和对应的文档内容均为虚构，旨在模拟真实文档站的写作模式和信息密度。所有任务素材均为教学目的创作 —— 学习者在练习过程中接触的板块结构、section header 命名惯例、参数表格式、changelog 标签体系均反映真实产品的技术文档写作惯例。
