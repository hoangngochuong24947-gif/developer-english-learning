# First Principles

The underlying logic a learner must understand before memorizing details.

---

## 1. 导航结构是对信息类型的空间编码

打开任何技术文档站，你看到的第一层信息不是文字，而是**空间布局**——sidebar 的层级关系、breadcrumb 的路径、页面顶部的 section header。这套结构在你不认识任何一个术语之前，就已经告诉了你**这页是干嘛的**和**你应该用什么姿势读**。

Sidebar 的层级不是随意排列的——它反映的是开发者对你阅读路径的预期：

> "Getting Started" → "Quickstart" → "Installation" → "Send Your First Request"

这组层级翻译成阅读策略就是：**先让你跑通，再让你理解**。当 sidebar 出现 "API Reference" 作为一级节点时，开发者在说"以下内容是查的，不是读的"。

Breadcrumb 补了一维信息——你此刻在哪：

> Docs > API Reference > Chat > Completions > `POST /v1/chat/completions`

看到 `API Reference > Chat > Completions` 你就知道：这一页是接口规格，不是教程，不需要逐句理解，需要的是快速定位参数表。

**核心规则：先看 sidebar 和 breadcrumb，再决定眼睛往哪放。**

---

## 2. 三种文档页，三种阅读姿势

文档站的页面大致落在三个轴上，各自的阅读策略完全不同：

| 页面类型 | Sidebar 信号词 | 阅读姿势 |
|----------|---------------|---------|
| **Quickstart / Tutorial** | `Quickstart`, `Getting Started`, `Your First`, `Tutorial`, `Walkthrough` | 线性执行——每一步都做，不跳步。预期结果是代码能跑。 |
| **Guide / Concept** | `Guide`, `Overview`, `How-to`, `Concepts`, `Best Practices` | 理解优先——读懂设计意图和决策逻辑。已知部分可以跳读。 |
| **API Reference** | `API Reference`, `Endpoints`, `Methods`, `REST API`, `SDK` | 查表模式——只读你需要的 endpoint/param。菱形扫读（见 Principle 3）。 |

识别信号举例：

- **Quickstart 典型句**：`"In under 5 minutes, you'll send your first API call."` → 这句话在告诉你：这里的目标是**让你跑通**，不是让你理解架构。
- **Guide 典型句**：`"Before diving into the code, let's understand how the model processes your input."` → 这一页要讲 why。
- **API Ref 典型句**：`"POST /v1/chat/completions — Creates a model response for the given conversation."` → 主语是 endpoint + HTTP method，宾语是功能——这是规格书，不是故事。

**核心规则：先判断页面类型，再选择阅读姿态。把 Quickstart 当 Guide 读会陷入细节，把 API Ref 当 Quickstart 读会迷失在参数海里。**

---

## 3. API 参数表的菱形阅读法

API Reference 页面的核心是参数表。但你不需要读每一个参数——你需要的是**菱形扫读**：先广扫定位关键列，再聚焦到必读行，最后散开看可跳行。

参数表典型的 4 列结构：

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `model` | string | **Required** | ID of the model to use. |
| `messages` | array | **Required** | A list of messages comprising the conversation so far. |
| `temperature` | number | Optional | Defaults to `1`. What sampling temperature to use. |
| `user` | string | Optional | A unique identifier representing your end-user. |

阅读路径：

1. **扫 `Required` 列**——标记为 `Required` / `must be provided` / `required unless` 的参数，弄错一个请求就挂。这些是必须精读的行。
2. **扫 `Type` 列**——判断数据类型：`string` / `integer` / `array[object]` / `enum["a","b"]`。类型本身就能回答一半问题。
3. **选择性读 Optional**——`Optional, defaults to ...` 的参数，默认值如果满足你的场景，直接跳过。只有当默认行为不是你想要的，才需要精读这一行。
4. **读 Response schema 和 Error codes**——`Returns a ChatCompletion object, or an error if the request is malformed.` 下面列出的 `200` / `400` / `401` / `429` / `500` 各代表什么，不读清楚你的 error handling 会漏。

`Required` vs `Optional` 不是语法问题——是**信息优先级**问题。Required = 不读就报错，Optional with default = 可以安全忽略。

---

## 4. Changelog 的破坏性信号前置

Changelog 和 Migration Guide 的写作遵循一个铁律：**破坏性信息永远在最前面**。这不是写作偏好，是开发者对读者安全的承诺——你扫前三行就能判断这次升级会不会炸。

典型的 Changelog 信号层级：

| 优先级 | 信号词 | 含义 | 你的动作 |
|--------|-------|------|---------|
| **最高** | `BREAKING`, `Breaking change`, `Removed` | 旧代码在新版里直接不 work | 必须读，必须改 |
| **高** | `Deprecated`, `will be removed in` | 现在还行，但倒计时开始了 | 计划迁移 |
| **中** | `Changed`, `Modified`, `Updated` | 行为变了，但不一定影响你 | 扫一眼 |
| **低** | `Added`, `Fixed`, `Improved` | 新增或修复，旧代码不受影响 | 可以后看 |

实际片段：

> **Breaking**: `max_tokens` is now capped at 4096 for all plans. Requests exceeding this will receive a `400 Bad Request`.

读这句你立刻知道：如果你一直在发 8192 token 的请求，升级后直接挂，错误码 `400`，不是超时不是限流——是参数非法。

> **Deprecated**: `v1/completions` — migrate to `v1/chat/completions` by August 2026.

这句在说：现在还能用，但 8 月之后没了。`by August 2026` 是截止日期，不是建议日期。

**核心规则：读 Changelog 从 `BREAKING` 开始往下扫。只读与你代码路径相关的条目。新增功能（Added）在你有空的时候再看。**

---

## 5. 版本选择器决定了你读的"时间线"

技术文档站顶部或 sidebar 常见的版本选择器，是信息准确性的第一道闸门：

> "You are viewing the docs for **v3.x (latest)** — [switch to v2.x]"

版本标签的文化内涵：

| 版本标签 | 含义 | 使用决策 |
|----------|------|---------|
| **Latest / Current** | 最新稳定版 | 新项目用这个 |
| **Stable / LTS** | 长期支持版 | 生产环境首选 |
| **Beta / RC (Release Candidate)** | 快发了但还能变 | 提前适配用，生产别碰 |
| **Legacy / Archived** | 不再维护 | 只在你被旧项目绑死的时候看 |
| **Next / Canary** | 开发中的下个版本 | 贡献代码或提前发现 breaking 用 |

如果你在用 `v2.3` 但打开了 `v3.x` 的文档页——API endpoint 名字可能变了、参数可能有增删、`Deprecated` 的东西可能已经 `Removed`。你会花 20 分钟 debug 一个在正确版本文档里根本不存在的问题。

**核心规则：先确认页面上的版本号和你的项目依赖的版本一致，再信任你读到的东西。版本不匹配的文档比没文档更危险——它会给你错误的信心。**

---

## 6. 导航三层叠加：breadcrumb + sidebar + page TOC

大型文档站在一个页面上同时给了你三套导航系统，各自回答不同粒度的问题：

| 导航层 | 回答的问题 | 例子 |
|--------|-----------|------|
| **Breadcrumb** | "我在哪？" | `Docs > API Reference > Chat > Completions` |
| **Sidebar** | "还有什么？" | 展开的层级告诉你整个文档站的结构 |
| **Page TOC (右侧目录)** | "这一页有什么？" | 页面内的 H2/H3 标题列表 |

三者叠加使用的策略：

1. **用 Breadcrumb 确认页面类型**——`API Reference > ...` 告诉你这是查表页，`Guides > ...` 告诉你这是理解页。
2. **用 Sidebar 找相邻资源**——当你在读 `Completions` 的 API ref，sidebar 告诉你隔壁还有 `Embeddings`、`Models`、`Fine-tuning`。不需要搜索就能发现相关 endpoint。
3. **用 Page TOC 跳转到目标段落**——一个 3000 行的 API ref 页面，TOC 里 "Request Body" → "Response Format" → "Error Codes" 让你直接跳到需要的部分，不需要滚动。

**核心规则：三套导航系统不是冗余设计——它们各自解决不同粒度的问题。先 Breadcrumb 判断页面类型，再 Sidebar 找相邻资源，最后 Page TOC 定位到段落。**

---

## 7. Common Misconceptions

**误区一："API Reference 应该从头读到尾"**

API Reference 是查的，不是读的。就像你不会把字典从 A 读到 Z。正确姿势：根据你的需求定位到具体 endpoint，只读那个 endpoint 的 method + path params + required body params + response schema + error codes。其他 endpoint 等你需要的时候再回来。

**误区二："文档里所有内容都同等重要"**

Required params 和 Breaking changes 比 Optional params 和 Added features 重要一个数量级。前者弄错 = 代码挂掉，后者不知道 = 顶多少用一个新功能。先读能让你挂的，再读能让你更好的。

**误区三："Quickstart 跑通就代表我会用了"**

Quickstart 是 happy path——输入干净、环境正确、一切按预期走。真正的边缘情况在 Guides 的 "Error Handling" 段和 API Reference 的 "Error Codes" 里。Quickstart 让你有信心，但不代表你准备好了。

**误区四："一个产品的文档只有一套"**

大多数产品有多个版本文档共存——`v2.x`、`v3.x`、`latest`、`beta`。读错版本的后果：你照着文档写的代码可能调用了一个已经被 `Removed` 的 endpoint，或者用了一个在旧版不存在的参数。版本号不对，读得越仔细浪费的时间越多。

---

> These six mental models (plus misconceptions) target the root cause of documentation disorientation: not knowing what type of page you're on, and therefore not knowing how to read it. Once you can read the spatial signals — sidebar hierarchy, breadcrumb path, version selector, parameter table structure, changelog signal words — the English on the page becomes navigable, because you already know where the important information lives.
