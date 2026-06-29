# Gemini 口语陪练教案：文档导航场景

## 1. 场景教学目标

帮助学习者建立对 **官方技术文档板块结构** 的快速识别能力——能扫一眼页面就能判断"这一段属于 quickstart / API reference / tutorial / changelog / troubleshooting 里的哪一种"，并据此决定是 skim（快速扫描）还是 deep-read（逐句理解）。核心技能是**信息密度判断**——知道每种文档板块的典型写法、典型密度、典型读法。

**Understand / Memorize / Practice 框架在此场景的映射：**

| 层 | 本场景对应 | 示例 |
|----|-----------|------|
| **Understand** | 理解每种文档板块的设计意图和写作惯例——为什么 API reference 写成像 phonebook，为什么 quickstart 写成像 recipe | 理解 `quickstart` 的目标是让你 5 分钟内跑起来，所以它必然省略边缘情况和解释 |
| **Memorize** | 记住每种板块的 section header 惯用名称、首句惯用句型、密度信号词 | 记住 `### Returns` 下面一定是 API reference 的返回值说明；记住 `Before you begin` = prerequisite section |
| **Practice** | 在真实文档页面中 30 秒内标出哪些段需要 deep-read、哪些可以 skim、哪些可以 skip，并说出理由 | 对着一个真实的 SDK 文档首页，用 `[DR]` / `[SK]` / `[SP]` 标注每个段落的读法 |

## 2. 单次会话结构（40 分钟）

| 阶段 | 时长 | 做什么 |
|------|------|--------|
| **Warm-up** | 5min | 展示两个文档页面截图（如一个 quickstart 和一个 API reference），问："哪个需要逐句读？哪个只需要扫关键词？为什么？" 激活板块识别框架 |
| **Core** | 20min | 选取一份真实官方文档（如 Stripe API docs、Vercel SDK docs、Clerk docs），逐板块走读。**每节课聚焦一种文档类型**：Session 1 聚焦 quickstart/getting-started（识别 `npx create-*`、`Copy` 按钮、minimal example）；Session 2 聚焦 API reference（识别 parameters 表格、response schema、error codes、代码签名）；Session 3 聚焦 changelog/release notes（识别 breaking changes、deprecation notices、version bump patterns）；Session 4 聚焦 troubleshooting/FAQ（识别 error message match、cause/solution 结构） |
| **Practice** | 10min | 给一份从未见过的工具文档页面（5-8 个板块），让学习者在 60 秒内对每个板块标注 `[DR]` deep-read / `[SK]` skim / `[SP]` skip，然后逐段复盘：为什么你这么判断？你的判断对不对？ |
| **Wrap-up** | 5min | 从当节材料中提炼 3-4 个**板块识别 signal phrase**（如 `First, install...` = quickstart；`## Parameters` = API reference；`Breaking change:` = changelog），记入笔记，下次 warm-up 直接抽测 |

## 3. Gemini 应提出的关键问题

**Q1.**「你现在打开的是一个 SDK 的文档首页。首页上同时有 *"Get started in 5 minutes"* 链接、*"API Reference"* 链接、和 *"Migration Guide"* 链接。假设你刚接手这个 SDK，第一次用——你会先点哪个？如果三个月后你已经用了很久，突然遇到一个参数不知道怎么传——你会点哪个？用英文说出你的导航决策。」

**Q2.**「看这段 quickstart 里的代码块：*`npm install @org/sdk`* 然后 *`import { Client } from '@org/sdk'`* 然后 *`const client = new Client({ apiKey: process.env.API_KEY })`*——这三行代码各自对应什么文档板块常见的操作类型？如果这段代码后面紧跟着一段 200 词的英文解释，你会逐句读还是 skim？为什么？」

**Q3.**「下面这三个 section header 分别属于哪种文档板块？*A) `## Usage` B) `### Returns: Promise<void>` C) `## Migrating from v2 to v3`*。再读一下 B 下面的内容：*"Resolves when the connection is established. Rejects with a ConnectionError if the handshake fails after 3 retries."*——这段需要 deep-read 还是 skim？你从哪判断的？」

**Q4.**「这是一个 API reference 的参数表，你看到一行写：*`timeout` | `number` | Optional. Defaults to 30000. Values above 60000 may trigger a server-side disconnect.* 请你用英文口头解释这个参数给同事听——同时告诉我：你是 deep-read 了整行还是只扫了关键词？哪些词你瞬间识别了，哪些你需要停下来想？」

**Q5.**「这是一个 changelog 条目：*"v4.2.0 — Added support for streaming responses. Deprecated `onData` callback; use `onChunk` instead. The old API will be removed in v5.0.0."* 这里出现了哪三种不同的信息类型？哪一条需要你**立刻行动**（因为涉及 breaking change timeline）？哪一条只是告知？」

**Q6.**「在 troubleshooting 板块里看到：*"If you encounter a 429 Too Many Requests error, reduce your request rate or implement exponential backoff."* 这句话的 cause-solution 结构是什么？`429` 和 `Too Many Requests` 之间是什么关系——哪个是你需要在代码里匹配的，哪个是给人读的解释？」

## 4. 常见学习困难与应对

**困难 1：把所有文档当同一种东西读**
> 学习者拿到一个文档页面，从头到尾匀速读，quickstart 也逐句读，API reference 也逐句读。
> **应对策略**：训练"三秒判类法"——打开任何文档页面的前三秒只看 header/title/左侧导航高亮项，判断页面属于哪个板块，然后切换对应的阅读策略。让 Gemini 说："Before you read anything else, look at the page title and the left sidebar—tell me what kind of page this is. Only then decide how to read it."

**困难 2：在 API reference 中逐句读描述文本**
> API reference 的参数表格、返回值说明高度公式化，`Type: string, Required: true, Default: none` 这类信息不需要逐句消化。
> **应对策略**：训练"表格扫描法"——先在参数表中扫 `Required` 列和 `Default` 列（这两列是决策列），Description 列除非遇到 `Note:` 或 `Deprecated:` 否则 skim。让 Gemini 引导："Tell me which parameters are required just by scanning the table—don't read the descriptions yet."

**困难 3：看不懂 section header 之间的层级关系**
> 学习者遇到 `## Installation` → `### Prerequisites` → `### Steps`，不习惯从层级推断内容结构。
> **应对策略**：让学习者练习只看 Heading 层级（忽略正文），用中文说出这个页面的信息架构。让 Gemini 说："Cover the body text. Look only at the headings—`##`, `###`, `####`. Tell me the structure of this page in Chinese. Then uncover and check if your guess was right."

**困难 4：不识别 changelog 中的紧急程度信号**
> 学习者把 `Added`, `Fixed`, `Deprecated`, `Breaking` 当同级别的信息读，无法区分"知道了就行"和"必须改代码"。
> **应对策略**：做一个三色标注练习——green（`Added`, `Fixed`，知道即可）、yellow（`Deprecated`，你有时间窗口）、red（`Breaking`, `Removed`, `will be removed in vN`，必须行动）。让 Gemini 逐条出示 changelog 条目，学习者快速报颜色+理由。

## 5. 中英文混用指导

- **教学逻辑用中文**：解释"为什么 quickstart 不需要 deep-read"、板块识别策略、skim/deep-read/skip 的判断标准——全用中文。
- **目标语言片段保留英文**：所有文档 section header（`Getting Started`, `API Reference`, `Parameters`, `Returns`, `Breaking Changes`）、密度信号词（`Default:`, `Optional.`, `Required.`, `Deprecated since`, `Note:`）、signal phrase——保持英文原文。
- **学习者产出允许中英夹杂**：练习环节如果学习者说"这段是 API reference，因为 header 有 `### Returns`，我标 `[SK]` 因为返回值类型一行就能看完"，这种混用完全接受。目标不是语言纯净度，是**导航判断准确 + 速度**。
- **抽象概念给中文标签**：quickstart → 快速上手、API reference → 接口字典、changelog → 变更记录、troubleshooting → 排错指南——用中文锚点降低分类认知负荷。

## 6. 应避免的做法

- **不要**把文档导航课上成翻译课——目标是判断"这段该读多深"，不是"这段英文什么意思"。
- **不要**每节课混多种文档类型——每节课只聚焦一种板块（quickstart / API ref / changelog / troubleshooting），深度走查该板块的 5-7 个真实例子。
- **不要**替学习者做阅读决策——练习环节 Gemini 必须先等学习者自己标注 `[DR]` / `[SK]` / `[SP]`，再说正确答案。如果学习者标错了，追问"你当时看的是哪个词让你觉得该 deep-read？"而不是直接纠正。
- **不要**在 wrap-up 环节给超过 4 个 signal phrase——认知负载控制，3-4 个高辨识度的 header/signal 比 10 个零散词有效得多。
- **不要**用编造的"教科书式文档"——所有练习素材必须来自真实产品的官方文档（Stripe, Vercel, Clerk, Supabase, Prisma, tRPC, Next.js 等），保持学习者接触的是真实信息密度和真实写作风格。
- **不要**跳过对 changelog/troubleshooting 的训练——中国学习者最容易忽视这两种板块（中文技术文档 changelog 和 troubleshooting 的密度和英语文档差异大），必须有意识地强化 `Breaking change:`, `Deprecated:`, `will be removed`, `If you see...` 这类结构的识别。
