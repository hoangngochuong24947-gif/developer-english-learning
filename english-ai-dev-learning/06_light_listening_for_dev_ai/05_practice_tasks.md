# Practice Tasks

Hands-on tasks that turn listening signal recognition into usable developer-English skill for AI content consumption.

本文件包含 5 种任务类型，每种至少 2 道题，共 11 道题。题干和指令用中文撰写，英文素材和输入保持原文。所有客观题附带参考答案，开放题附带评分标准（rubric）。

**场景提醒**：本任务是轻量辅助轨道——目标是抓关键信号词和判断内容类型，不是逐字听懂或口语输出。做任务时保持这个心态：你不需要"听懂每个词"，你需要"知道这段在讲什么类型的消息"和"抓到 3-5 个关键信息点"。

---

## Type 1: Recognition Tasks（识别任务）

训练对开发者 AI 音频/视频内容中**口语信号词**的快速识别——不翻译，只分类。

---

### Task 1.1 — 内容类型快速分类

**题干**：以下 8 段转录文字均取自真实的开发者 AI 英文视频/音频（虚构工具生态，但表述风格取自真实素材）。请为每段标注其**内容类型**，从以下 6 个标签中选择：

- **Walkthrough / Product Demo**（产品演示："我给你看这个东西怎么用"）
- **Product Announcement**（产品发布公告："我们上线了 X，今天起可用"）
- **Tutorial / How-To**（教学步骤："第一步装这个，第二步配那个"）
- **Technical Deep-Dive**（技术深潜："底层是这样工作的，架构上我们选择的是..."）
- **Live Coding Narration**（直播编程叙述："我先把依赖装一下，希望别炸——好，过了"）
- **Podcast / Interview**（播客访谈："我们今天请到了 X 团队的 Y，聊聊他们为什么..."）

**注意**：有些片段可能同时带有多种类型的信号（如 demo 中穿插技术解释），请选择**最主导**的类型——即这段话的主要目的是什么。

**时间限制**：5 分钟（模拟真实听力场景：每段 30 秒判断 + 10 秒标注）

---

**English Transcript Snippets:**

| # | Snippet | Your Label |
|---|---------|------------|
| 1 | "Alright, so I'm just gonna fire up a new terminal and run `agentlens init`. Hopefully I've got all the deps installed—fingers crossed. And... cool, it initialized clean. Now let me open up VS Code and see if the extension picked it up." | |
| 2 | "Starting today, AgentLens v2.0 is available to all users on the Team plan. We're shipping three major features: real-time trace visualization, multi-agent session replay, and a built-in cost dashboard. This has been our most requested update since launch." | |
| 3 | "Let me walk you through the new trace viewer. So you open up a session, click on any agent step, and boom—you see the full chain of thought, every tool call, and the exact prompt that was sent. Watch what happens when I drill into a failed step here..." | |
| 4 | "Under the hood, AgentLens hooks into the model provider's streaming API at the protocol level. Architecturally speaking, we run a sidecar process that intercepts each chunk before it hits your app, timestamps it, and buffers it locally. The key insight is we never block the main request path." | |
| 5 | "First, you'll need to install the AgentLens CLI and the VS Code extension. Step two: run `agentlens init` in your project root—this creates a `.agentlens` config directory. Step three: add your provider API key to the generated `.env` file. Once that's done, restart VS Code." | |
| 6 | "We sat down with Maya Chen, the lead engineer behind AgentLens, to talk about why they built on top of the Model Context Protocol instead of rolling their own instrumentation layer. In this episode we cover the tradeoffs, what surprised them most during the beta, and where agent observability is heading." | |
| 7 | "So here's the thing about debugging AI agents—most tools just show you the final answer, right? But with AgentLens, you can actually scrub through the entire reasoning timeline. See this scrubber bar? You drag it left and right and watch the agent's thought process unfold. It's basically a DVR for your agents." | |
| 8 | "One thing we learned the hard way: tracing overhead matters way more in production than you'd expect from local testing. We ran benchmarks across 50K agent sessions and found that naive logging added 200ms of latency per step. After switching to a ring buffer with batched writes, we got that down to under 5ms." | |

---

**Answer Key（参考答案）:**

| # | Correct Label | Reasoning（中文简释：信号词 → 类型判断） |
|---|---------------|------------------------------------------|
| 1 | **Live Coding Narration** | `I'm just gonna` + `hopefully` + `fingers crossed` + `cool, it...` 四连击是直播编程的标志性信号：准备执行 → 不确定期望 → 执行后松一口气。`let me open up` 是直播中的自我引导语，非 demo 式的引导观众。 |
| 2 | **Product Announcement** | `Starting today` + `available to all users` + `we're shipping` 是产品公告的标准开篇句式。`This has been our most requested update` 是公告文末的社区连接语。不展示操作、不教步骤、不讲架构——目的纯粹是"告诉用户新功能上线了"。 |
| 3 | **Walkthrough / Product Demo** | `Let me walk you through` 是最强的 demo 信号。`Watch what happens when I...` 是典型的"看屏幕，我要操作了"引导。穿插的 `boom` 是 demo 中的效果强调词（口语化但不影响判断）。 |
| 4 | **Technical Deep-Dive** | `Under the hood` + `architecturally speaking` + `the key insight is` 三次递进式技术信号：从宏观到微观到核心洞察。`sidecar process`、`intercepts each chunk`、`async` 等技术细节密度高，目的是解释"怎么做到的"而非"怎么用"。 |
| 5 | **Tutorial / How-To** | `First, you'll need to` + `Step two` + `Step three` + `Once that's done` 是结构化教程的骨架标记。命令用代码围栏引用（`agentlens init`），目的是让读者/听者跟着做。 |
| 6 | **Podcast / Interview** | `We sat down with [Name], the [Role] behind [Tool]` 是播客嘉宾介绍的固定模板。`In this episode we cover` 是播客内容预告的标准句式。`talk about why they chose X instead of Y` 是访谈类对话的典型话题展开。 |
| 7 | **Walkthrough / Product Demo** | `So here's the thing about [topic]` 是口语化 demo 的开场——先点出痛点再展示解决方案。`See this [UI element]? You drag it and...` 是屏幕演示的核心句式：指向界面元素 → 描述操作 → 展示效果。`It's basically a DVR for your agents` 是 demo 结尾的类比总结，帮助观众建立心智模型。 |
| 8 | **Technical Deep-Dive** | `One thing we learned the hard way` 是经验分享型技术内容的信号——讲述工程实践中的教训。`we ran benchmarks across 50K sessions` + 具体延迟数据（200ms → 5ms）是 deep-dive 的证据密度标志。即使可能出自播客，信息类型是 deep-dive 而非访谈互动。 |

**易混淆提醒：**
- Snippet 1 vs 3：都有 `let me`，但 1 是 `let me [do my own thing]`（直播自言自语），3 是 `let me walk you through [show you]`（对观众演示）。
- Snippet 4 vs 8：都是技术内容，但 4 的结构是"底层架构描述"（解释设计），8 的结构是"经验教训+数据"（分享发现）。两者都是 deep-dive，只是子类型不同。
- Snippet 2 vs 其他所有：公告类不展示操作、不教步骤、不深入架构——它只传达"什么新功能上线了、谁可以用、什么时候"。信号密度低但目的单一。

---

### Task 1.2 — 信号短语定位 + 内容结构标注

**题干**：下面是一段约 280 词的视频转录文字（虚构 AgentLens 功能演示视频）。请完成以下 3 个操作：

1. **圈出**（用 `【】` 包裹）所有**内容类型转换点**——即说话者从一种内容类型切换到另一种的位置（如从寒暄→demo，从 demo→公告，从公告→结尾废话）。
2. **下划线**（用 `__` 包裹）所有**强调/重要信息信号短语**——即提示"后面是重点"的口语表达（如 `the key thing here is...`、`what's interesting is...`、`one thing to note...`）。
3. **在下方写出**：
   - 这段视频的**主导内容类型**是什么？（1 个标签）
   - 这段视频提到了哪 **4-5 个工具/功能名称**？（提取专有名词和技术术语）

**时间限制**：4 分钟扫读 + 标注

---

**English Transcript（虚构视频 "AgentLens v2.0 — What's New"）:**

> So hey everyone, welcome back to the channel. Today I want to show you the new AgentLens v2.0 collaborative debugging features—we've been heads-down on this for about three months, and I'm really excited to finally share it.
>
> Let me walk you through the core flow. You've got an agent session running, you spot a weird response in production, and instead of digging through raw logs for twenty minutes, you hit Share Session, grab the link, and send it to your teammate in Slack. They click it, and bam—they see exactly what you see: same trace timeline, same tool calls, same chain-of-thought steps. They can even drop annotations on specific reasoning steps.
>
> Okay so that's the demo. Now, the key insight behind the sharing architecture—and this took us three iterations to get right—is that we never copy the actual trace data. We only sync the session pointer plus the cursor position. The data stays on your machine. What that means in practice is no data egress costs, no GDPR compliance headaches, and sharing a session takes under 100 milliseconds even on large traces.
>
> Quick note on availability: collaborative debugging is shipping next week for all Pro and Enterprise plans. We're also rolling out team workspaces in public beta—that one's been sitting at the top of our feature request board for a while.
>
> Anyway, I think that's pretty much everything I wanted to cover today. Links in the description as always—we've got the docs, the changelog, and a migration guide for v1 users. Drop questions in the comments and we'll see you in the next one.

---

**你的答案：**

```
（在此处粘贴转录文字并完成标注，然后在下方回答问题）
```

---

**Answer Key — 标注后文本：**

> 【So hey everyone, welcome back to the channel. Today I want to show you the new AgentLens v2.0 collaborative debugging features—we've been heads-down on this for about three months, and I'm really excited to finally share it.】
>
> 【Let me walk you through the core flow.】You've got an agent session running, you spot a weird response in production, and instead of digging through raw logs for twenty minutes, you hit Share Session, grab the link, and send it to your teammate in Slack. They click it, and bam—they see exactly what you see: same trace timeline, same tool calls, same chain-of-thought steps. They can even drop annotations on specific reasoning steps.
>
> 【Okay so that's the demo. Now, __the key insight__ behind the sharing architecture—and this took us three iterations to get right—is that we never copy the actual trace data. We only sync the session pointer plus the cursor position. The data stays on your machine. __What that means in practice__ is no data egress costs, no GDPR compliance headaches, and sharing a session takes under 100 milliseconds even on large traces.
>
> 【Quick note on availability:】collaborative debugging is shipping next week for all Pro and Enterprise plans. We're also rolling out team workspaces in public beta—that one's been sitting at the top of our feature request board for a while.
>
> 【Anyway, I think that's pretty much everything I wanted to cover today. Links in the description as always—we've got the docs, the changelog, and a migration guide for v1 users. Drop questions in the comments and we'll see you in the next one.】

**标注说明：**

- **内容类型转换点（`【】`）**：
  - 段落 1：**Intro / Hook**（寒暄 + 视频主题预告）—— `welcome back to the channel`、`Today I want to show you` 是视频开场标准模板。信息密度低，但给出了视频主题（AgentLens v2.0 collaborative debugging）。
  - 段落 2 开头：**Demo 开始**—— `Let me walk you through the core flow` 是 demo 启动信号。从这里开始描述操作流程（hit Share Session → grab the link → send to Slack → they click → bam）。
  - 段落 3 开头：**Demo 结束 + 切换到 Deep-Dive**—— `Okay so that's the demo. Now, the key insight...` 是先收束上一个内容类型再开启新类型的双信号结构：`Okay so that's X` 收束前一段，`Now, ...` 开启下一段。
  - 段落 4 开头：**切换到 Announcement / Availability**—— `Quick note on availability:` 是话题切换短语，内容从"怎么工作"变成"什么时候能用、谁可以用"。
  - 段落 5：**Outro / Dead Zone**—— `Anyway, I think that's pretty much everything` + `Links in the description` + `see you in the next one` 是视频结尾的标准三件套。信息增量接近零。

- **强调/重要信息信号短语（`__`）**：
  - `the key insight` — 后面通常跟着视频最有价值的技术信息。对应文本：`we never copy the actual trace data`。
  - `What that means in practice` — 将技术决策翻译成实际收益（no egress costs, no GDPR headaches, < 100ms），是理解"这个技术选择为什么重要"的关键桥接句。

- **工具/功能名称（提取 4-5 个）**：`AgentLens v2.0`、`collaborative debugging`、`Share Session`、`trace timeline`、`tool calls`、`chain-of-thought steps`、`annotations`、`session pointer`、`team workspaces`。其中核心功能词是 `collaborative debugging`、`Share Session`、`trace timeline`、`team workspaces`——这些是视频的主题锚点。

---

**参考答案 — 主导内容类型：**

> **Walkthrough / Product Demo（产品演示）**
>
> 虽然视频中穿插了 deep-dive（段落 3）和 announcement（段落 4），但整体结构以 demo 为主轴：intro hook → walk through the flow → demo 结束并收束 → 补充信息 → 结尾。开场句 `Today I want to show you` 设定了视频的核心目的：展示一个功能怎么用。

---

## Type 2: Translation Triage Tasks（翻译分级决策）

训练快速判断"这段英文音频/转录文字需要精听每个词、略听抓大意、还是安全放空"的能力——这是听力场景下最省认知资源的技能。

---

### Task 2.1 — 转录段落分级标注

**题干**：下面是一段约 400 词的虚构开发者播客转录文字（节选自 "The AI Stack" 播客第 47 期，嘉宾是 AgentLens 的 CTO）。请为每一段标注**听力策略**，从以下 3 个级别中选择：

- **Must catch every word（精听：每个词都要抓到）**：这段包含关键信息——工具的核心设计决策、使用限制、安全注意事项、或可执行的配置信息。错过可能导致误解或操作错误。
- **Skim for gist（略听：抓大意即可）**：这段有信息，但只需理解话题方向和 1-2 个关键点，无需纠结每个句子。
- **Safe to zone out（安全放空）**：这段是寒暄、重复、营销、或背景故事。注意力可以放松，不会遗漏关键信息。

对每个选择，用 1-2 句中文解释你的判断理由。

**时间限制**：8 分钟（读 + 标注 + 写理由）

---

**English Transcript（虚构播客节选 "Why AgentLens Chose Local-First Tracing"）:**

> **[P1] Host:** Maya, thanks for coming on the show. We've been following AgentLens since the early alpha, and it's been really exciting to watch the project grow from a side project into something teams actually depend on in production. How does it feel to hit the v2.0 milestone?
>
> **[P2] Maya:** Yeah, thanks for having me. It's honestly a bit surreal. When we started this, I was just trying to solve my own debugging headaches—I didn't expect it to turn into a full product with thousands of users. But here we are, and the community feedback has been incredible.
>
> **[P3] Maya:** So, the core architectural decision we made—and this is probably the thing I get asked about most—is why we went local-first instead of shipping everything to a cloud dashboard like most observability tools do. The short answer is latency and privacy. If you're tracing every single agent step, the volume of data is enormous. A single complex agent session can generate tens of thousands of trace events. Sending all of that to the cloud in real time adds latency that compounds with each step, and it creates a whole category of data residency problems that most teams don't want to deal with.
>
> **[P4] Maya:** So what we do instead: we run a lightweight sidecar process on the developer's machine that captures traces via the model provider's streaming API. The sidecar writes to a local SQLite buffer—super simple, zero configuration—and then you can choose to sync specific sessions to the cloud if you need to share them. The key takeaway is that local-first doesn't mean local-only. You get the speed of local processing with the option to push selected data to the cloud when you actually need collaboration.
>
> **[P5] Host:** That makes a lot of sense. And I think a lot of teams have been burned by observability tools that work great in dev and then fall apart in production because of the data volume. So one thing I wanted to ask about—you mentioned in the v2.0 changelog that the local buffer has a default cap of 500MB. What happens when you hit that limit?
>
> **[P6] Maya:** Good question. So by default, AgentLens uses a ring buffer—when you hit the 500MB cap, the oldest sessions get rotated out. You can configure this with the `AGENTLENS_BUFFER_SIZE` env var if you need more headroom—we have teams running at 2GB for production debugging. But one important caveat: if you're running with the buffer capped and you hit the limit mid-session, the current session's trace will be incomplete. So if you're debugging a long-running agent, either bump up the buffer or export early.
>
> **[P7] Host:** Got it. Well, we're almost out of time, but before we wrap up—where can people find the v2.0 docs and what's next for the project?
>
> **[P8] Maya:** Everything's at agentlens.dev/docs. We're working on a VS Code extension that brings the trace viewer directly into the editor, which should land in beta around August. And we're hiring—if anyone listening wants to work on agent infrastructure full-time, my DMs are open.

---

**你的答案：**

| 段落 | 策略 | 判断理由（中文） |
|------|------|-----------------|
| P1 | | |
| P2 | | |
| P3 | | |
| P4 | | |
| P5 | | |
| P6 | | |
| P7 | | |
| P8 | | |

---

**Model Answer（参考答案）:**

| 段落 | 策略 | 判断理由 |
|------|------|---------|
| P1 | **Safe to zone out** | 播客开场寒暄——`thanks for coming on`、`it's been really exciting to watch`、`how does it feel`。主持人表达对嘉宾的欢迎和项目的关注，但不包含任何关于 AgentLens 的技术决策、使用方式或限制的信息。注意力可以放松。 |
| P2 | **Safe to zone out** | 嘉宾回应寒暄——`it's a bit surreal`、`I was just trying to solve my own debugging headaches`、`community feedback has been incredible`。个人感受 + 项目起源故事，对理解工具如何使用没有贡献。纯技术目的下安全放空。 |
| P3 | **Must catch every word** | 核心架构决策——`why we went local-first` 是整段播客的主题句。`the volume of data is enormous` + `tens of thousands of trace events` 给出了决策的数据依据。`latency that compounds with each step` 和 `data residency problems` 是选择 local-first 的两个核心原因。错过了这段就错过了整场访谈最有价值的部分。 |
| P4 | **Must catch every word** | 架构实现细节 + 关键澄清——`lightweight sidecar process`、`SQLite buffer`、`zero configuration` 描述了具体实现。`the key takeaway is that local-first doesn't mean local-only` 是整段的核心句——纠正了一个常见误解（"本地优先不等于不能协作"）。如果略听可能会误以为所有数据都在本地不能共享，但精听发现可以"选择性同步"。 |
| P5 | **Skim for gist** | 主持人衔接 + 提问——前半句 `that makes a lot of sense` 是对 P4 的认同，无新信息。后半句提出具体问题：`default cap of 500MB, what happens when you hit that limit?`。问题是关键的——它引出了 P6 中重要的限制说明。不需要逐字听懂主持人的每一句，但需要捕捉到问题主题（buffer cap = 500MB，超了会怎样？），为理解 P6 做准备。 |
| P6 | **Must catch every word** | 操作关键信息——`ring buffer` + `oldest sessions get rotated out` 是 buffer 行为的精确描述。`AGENTLENS_BUFFER_SIZE` 是可配置项。`one important caveat` 后面跟着一个陷阱：`mid-session the current session's trace will be incomplete`，如果忽略可能导致生产环境丢数据。`bump up the buffer or export early` 是给出的解决方案。这类"如果 X，会出 Y 问题，请做 Z"的警告句式在听力中优先级最高。 |
| P7 | **Safe to zone out** | 结尾收束——`we're almost out of time`、`where can people find the docs`。主持人在做结尾过渡，问题较泛（"文档在哪"+"下一步计划"），不涉及操作细节。但如果你的需求是"找到官方资源入口"，则 P8 的 `agentlens.dev/docs` 值得留意。 |
| P8 | **Skim for gist** | 资源指引 + 轻量公告——`agentlens.dev/docs`（文档地址，值得记）、VS Code extension beta around August（一个时间节点，属于路透信息但非操作级）、`we're hiring`（招聘信息，与你使用工具无关）。整体信息密度低，抓 1-2 个关键点即可。 |

---

### Task 2.2 — 30 秒快速决策（听力版）

**题干**：假设你正在看一个开发者 AI 视频/听一段音频，但你时间有限，只能对每段内容做快速判断：**仔细听（Listen carefully）还是跳过/放空（Let it wash over you）？** 对于以下 5 段转录文字，请快速判断，并用 1 句中文解释判断依据。

**时间限制**：3 分钟

---

| # | Snippet | Decision | Reasoning |
|---|---------|----------|-----------|
| 1 | "Big shoutout to our beta testers—@alexr, @jpdev, @sarah_io and about forty others who reported bugs and suggested features during the early access period. You all rock." | | |
| 2 | "One thing to be aware of: if you're running AgentLens with a self-hosted model through a custom proxy, you need to set `AGENTLENS_PROXY_MODE=manual` or the tracing sidecar will try to auto-detect the provider and fail silently." | | |
| 3 | "We built the first prototype in a weekend hackathon back in March 2024. It was held together with duct tape and shell scripts—definitely not something you'd want to run in production. But it proved the concept, and that's what got us our seed funding." | | |
| 4 | "This release also includes a bunch of quality-of-life improvements—dark mode, better keyboard navigation, you know, the stuff that makes the tool feel more polished without changing how it actually works." | | |
| 5 | "Alright, so to recap: install the CLI, run `agentlens init`, set your API key, and you're off to the races. If you hit any issues, the `--debug` flag will dump verbose logs to stderr—that's usually enough to figure out what's going wrong." | | |

---

**Answer Key（参考答案）:**

| # | Decision | Reasoning |
|---|----------|-----------|
| 1 | **Let it wash over** | 致谢名单——`big shoutout to our beta testers` + 人名列表是社区/社交内容。不包含任何操作指令、配置要求或功能解释。听到 `shoutout` 或看到一连串 `@` 用户名就可以放松注意力。 |
| 2 | **Listen carefully** | 隐形陷阱警告——`One thing to be aware of` 是警告信号。`if you're running X with Y, you need to set ENV_VAR=value or Z will fail silently` 是"特定场景 + 必须操作 + 否则静默失败"的警告结构。`fail silently`（静默失败）是危险信号——你不会收到报错，但功能不工作，排查成本极高。此类内容在听力中优先级最高。 |
| 3 | **Let it wash over** | 项目起源故事——`first prototype in a weekend hackathon` + `duct tape and shell scripts` + `got us our seed funding` 是叙事性内容。如果听这段的目的是评估工具是否能用于生产，这段信息不提供任何判断依据。纯技术听力下可安全放空。 |
| 4 | **Let it wash over** | 次要改进列举——`quality-of-life improvements` + `dark mode, better keyboard navigation` + `you know, the stuff that...` 都是非关键功能。`without changing how it actually works` 已经自证了这些改动不影响核心行为。除非你在找"是否支持 dark mode"这个具体问题的答案，否则可以放空。 |
| 5 | **Listen carefully** | 操作总结 + 排错入口——`to recap` 后面跟着的是整个视频/教程的 TL;DR：安装 CLI → `init` → 设 API key。`--debug` flag + `dumps verbose logs to stderr` 是可执行的排错指令。操作总结 + 排错入口 = 听力中的"最后机会"信息，听完这段你可以关掉视频去操作了。 |

---

## Type 3: Operational Tasks（操作任务）

训练从英文口语叙述中提取精确的指令序列——能否在只"听"（读转录文字）的情况下还原操作步骤。

---

### Task 3.1 — 直播编程叙述 → 操作步骤

**题干**：阅读下面的虚构直播编程转录文字（约 200 词），然后写出播主依次执行的每一步操作。用中文描述操作，但命令、文件名、配置值保持英文原文。

**场景**：播主正在直播搭建一个 AgentLens + Claude Code 的本地调试环境。

---

**English Transcript:**

> "Alright chat, let's get AgentLens hooked up to Claude Code. First thing—make sure you're on Node 20 or later. I'm on 20.11, that should be fine. Let me check my Claude Code version real quick... `claude --version`—okay, 2.0.8, we're good.
>
> So step one: install the AgentLens CLI globally. I'm just gonna `npm install -g agentlens`—hopefully this doesn't take forever. Cool, it's done. Now `agentlens init` in the project directory. I'm inside my `~/projects/my-agent` folder, so let me run that... and it created a `.agentlens` directory with a config file. Let me peek at it: `cat .agentlens/config.toml`—yep, looks good, default settings.
>
> Next, I need to tell AgentLens which provider I'm using. So I'm gonna open `.agentlens/config.toml` in my editor and change the `provider` field from `openai` to `anthropic`. That's the only change I need for Claude Code.
>
> Actually, one more thing—I almost forgot. You need to set the API key so AgentLens can trace the calls. I'll export it: `export AGENTLENS_ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY`. I already have `ANTHROPIC_API_KEY` set from my Claude Code setup, so I'll just piggyback on that.
>
> And that should be it. Let me fire up Claude Code and run a quick prompt to see if traces show up. `claude "write a hello world function in Python"`—and while that's running, I'll open another terminal and run `agentlens dashboard` to bring up the trace viewer. Oh nice, I can already see the session pop up—we've got tool calls, chain of thought, everything flowing through. Ship it."

---

**你的答案：**

```
操作步骤:
步骤 1:
步骤 2:
步骤 3:
步骤 4:
步骤 5:
步骤 6 (可选验证):
```

---

**Model Answer（参考答案）:**

```
步骤 1: 确认环境 —— Node 版本 ≥ 20（播主使用 20.11），Claude Code 版本 ≥ 2.0（播主使用 2.0.8，通过 claude --version 检查）。
步骤 2: 全局安装 AgentLens CLI —— 执行 npm install -g agentlens。
步骤 3: 在项目目录 ~/projects/my-agent 中执行 agentlens init，生成 .agentlens 目录和 config.toml 配置文件。
步骤 4: 编辑 .agentlens/config.toml，将 provider 字段从 openai 改为 anthropic（适配 Claude Code）。
步骤 5: 设置环境变量 —— export AGENTLENS_ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY（复用已有的 ANTHROPIC_API_KEY 的值）。
步骤 6 (验证): 运行 Claude Code 执行一个简单 prompt（如 claude "write a hello world function in Python"），同时在另一个终端运行 agentlens dashboard 查看 trace 是否正常显示。
```

**评分关键点：**
- 步骤 4 和步骤 5 的顺序不可颠倒——先配 provider，再设 key。虽然实际执行顺序可能不影响结果，但跟随原文顺序是最安全的操作习惯。
- 步骤 5 的 `$ANTHROPIC_API_KEY` 是环境变量引用，不是字面值——学习者需理解 `export NEW_VAR=$EXISTING_VAR` 是复用已有变量的 shell 语法。
- 步骤 6 被标注为"可选验证"——原文 `and that should be it. Let me fire up...` 之后的是验证步骤而非安装步骤。区分"安装配置"与"验证是否生效"是操作英语的关键技能。
- 步骤 1 的环境检查是播主实际执行但容易被忽略的步骤——如果阅读时只关注命令（`npm install`, `agentlens init`），可能跳过前置条件检查，导致后续安装失败。

---

### Task 3.2 — 技术演讲 → 结构化信息提取

**题干**：下面是虚构技术大会闪电演讲（Lightning Talk）的转录文字节选，主题为 "Shipping AI Features Without Breaking Production"。阅读后填写表格：提取演讲者提到的具体数据、决策、和建议。

---

**English Transcript:**

> "Hi everyone, I'm Jordan from the AgentLens team, and I've got five minutes to convince you that tracing your AI agents in production is not optional—it's table stakes.
>
> So here's a number that still surprises me: across the 200+ teams we've worked with, over 60% of production AI incidents were traced back to a prompt change that nobody documented. Not a model upgrade. Not an infra failure. A prompt tweak that someone made on a Friday afternoon and forgot to tell anyone about.
>
> The fix we landed on is what we call prompt locking—every prompt template gets hashed, and the agent won't execute if the hash doesn't match what was last reviewed. It sounds draconian, but teams that turned this on saw their prompt-related incidents drop by about 80% within the first month.
>
> Another thing we've seen work really well: cost anomaly detection. Most teams don't realize they have a cost problem until the monthly bill arrives and someone in finance starts asking questions. We recommend setting a per-session token budget and triggering a Slack alert if any single agent session exceeds 2x the average. This catches runaway loops and prompt injection attempts before they do real damage.
>
> The last thing I'll say is about rollout strategy. If you're adding tracing and guardrails to an existing production agent, do not turn everything on at once. Start with passive tracing only—just observe, don't block. Run that for at least a full business week so you understand your baseline. Then layer on the guardrails one at a time: first prompt locking, then token budgets, then behavioral assertions. Teams that skip this phased rollout almost always wake up to a flood of false positives that erode trust in the whole observability setup.
>
> That's my five minutes—thanks. The slides and a written version of these recommendations are at agentlens.dev/lightning-talks."

---

**你的答案：**

| 信息类别 | 提取内容（英文原文或中文概括） |
|----------|------------------------------|
| 演讲者引用的关键统计数据（数字） | |
| "Prompt locking" 的机制描述 | |
| "Prompt locking" 的效果数据 | |
| "Cost anomaly detection" 的建议做法 | |
| 演讲者推荐的 rollout 策略（分几步？每步做什么？） | |
| 为什么不能一次性打开所有 guardrail？ | |

---

**Answer Key（参考答案）:**

| 信息类别 | 提取内容 |
|----------|---------|
| 演讲者引用的关键统计数据（数字） | **60%** 的生产 AI 事故溯源到一个无人记录的 prompt 修改（`over 60% of production AI incidents were traced back to a prompt change that nobody documented`），涉及 **200+** 个团队（`200+ teams`）。 |
| "Prompt locking" 的机制描述 | 每个 prompt template 被哈希——如果哈希值与上次审核通过的不匹配，agent 拒绝执行（`every prompt template gets hashed, and the agent won't execute if the hash doesn't match what was last reviewed`）。 |
| "Prompt locking" 的效果数据 | 启用后，prompt 相关事故在第一个月内下降约 **80%**（`prompt-related incidents drop by about 80% within the first month`）。 |
| "Cost anomaly detection" 的建议做法 | 设置每个 session 的 token 预算（`per-session token budget`），当单个 agent session 超过平均值的 **2 倍**（`exceeds 2x the average`）时触发 **Slack 告警**。这可以在死循环或 prompt injection 造成实际损失之前发现问题。 |
| 演讲者推荐的 rollout 策略（分几步？每步做什么？） | **三步渐进式上线**：① **Passive tracing only**（仅被动追踪——观察不阻断），跑至少一个完整工作周以了解基线（`a full business week so you understand your baseline`）；② **Prompt locking**（第一个 guardrail）；③ **Token budgets + behavioral assertions**（后续 guardrail）。核心原则：**每次只加一层**（`one at a time`）。 |
| 为什么不能一次性打开所有 guardrail？ | 团队几乎总是会遇到大量误报（`a flood of false positives`），这会破坏整个可观测性体系的可信度（`erode trust in the whole observability setup`）。先建立基线，再逐层加防护，可以避免"狼来了"效应。 |

**评分关键点：**
- 统计数字（60%, 80%, 200+, 2x）必须准确——演讲中数据是核心说服力。
- Rollout 策略的三个阶段必须按顺序且说明每阶段目的——`passive tracing → prompt locking → token budgets + behavioral assertions`，顺序是演讲者的核心建议，不可颠倒或省略。
- "为什么不能一次性全开"的解释必须抓住 `false positives` + `erode trust` 这个因果链——这是演讲者留给听众的最重要的操作性建议。

---

## Type 4: Short English Output Tasks（短英文输出）

训练针对听力场景的极简英文输出：用口语化的开发者英语写演示叙述、公告口播稿、播客 show notes。

---

### Task 4.1 — 写一段 Demo 演示叙述（Demo Narration Script）

**题干**：假设你在为虚构工具 "DiffBuddy"（一个 AI 驱动的 code review diff 解释器）录制产品演示短视频。DiffBuddy 的功能如下（中文描述）：

> DiffBuddy 是一个 VS Code 扩展，当你选中一段 git diff 时，它自动用自然语言解释这段改动做了什么。它会在 diff 旁边显示一个注释气泡，告诉你"这个函数被重构了，原来是一个 30 行的 if-else 链，现在改成了策略模式"。它支持 Python、TypeScript、Go、Rust 四种语言。你的演示重点是：选中 diff → 弹出解释 → 解释不仅说"改了什么"，还给出上下文（"为什么这个改动可能很重要"）。

请用 3-4 句英文为这个 demo 视频写一段开场的 demo 叙述。要求：

1. 使用口语化的 demo 句式（`let me show you...`、`watch what happens when I...`、`see that?`、`check this out` 等），但不要全部堆砌。
2. 包含至少 2 个功能相关的 chunk/pattern（来自听力场景的高频表达，如 `automatically explains`、`breaks down`、`gives you context on`、`flags [something] so you can [something]`）。
3. 不要逐字翻译中文——对着镜头说话的语气，自然、直接。

---

**你的答案：**

```
（3-4 句英文 demo 叙述）
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **信息完整性** | 覆盖全部关键点：选中 diff / 自动弹出解释 / 解释内容（改了什么 + 为什么重要）/ 支持的语言 | 覆盖 3 个关键点 | 覆盖 1-2 个关键点 | 未传达工具的基本用途 |
| **口语 demo 风格** | 使用自然的 demo 引导句式（如 `let me show you`、`watch what happens`），读起来像对着屏幕说话 | 有 demo 风格尝试但部分句子过于书面 | 完全是书面 README 风格，不像在演示 | 不可读或高度误导 |
| **功能 chunk 嵌入** | 自然嵌入至少 2 个场景相关的功能表达 | 嵌入 1 个功能表达 | 未使用功能 chunk | 中文直译痕迹明显 |

**Model Answer（参考示例）:**

> "Alright, let me show you DiffBuddy in action. I've got a pull request here with a pretty chunky refactor—select any diff block, and DiffBuddy automatically breaks down what changed and why it matters. See that? It's not just telling me the function was renamed—it's giving me context: the old version was a 200-line if-else chain, and now it's a strategy pattern. Works across Python, TypeScript, Go, and Rust."

**语块/句式分析：**
- `let me show you X in action` — 标准的 demo 开场句式，"看看它实际怎么跑的"
- `automatically breaks down what changed and why it matters` — 功能性 chunk 变体（从 `explains` 换成 `breaks down` 更口语）
- `See that? It's not just telling me X—it's giving me context: Y` — 演示者指向屏幕的核心句式：先展示表面效果，再强调深度信息
- `Works across A, B, C, and D` — 支持范围声明，list 式收尾
- `I've got a [thing] here` — 直播/demo 中介绍当前屏幕内容的惯用表达

---

### Task 4.2 — 写一条产品公告口播稿（Announcement Soundbite）

**题干**：DiffBuddy 今天发布了 v1.0。请用 2 句英文为这个发布视频写一条口播公告。要求：

1. 第一句宣布发布（使用 `starting today`、`we're shipping`、`now available` 等公告信号词之一）。
2. 第二句说明核心功能 + 一个简短的价值点（为什么要装这个扩展）。
3. 保持口语化——这是视频中对着镜头说的话，不是博客公告。

---

**你的答案：**

```
（2 句英文公告口播稿）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **公告信号词** | 使用自然的公告句式（`starting today` / `we're shipping` / `now available`），符合口语公告的语气 | 有公告意图但句式偏书面（如 `We are excited to announce`——过于正式） | 不像公告——更像功能描述或教程开头 |
| **功能 + 价值** | 一句内同时传达功能（是什么）和价值（为什么重要），信息密度高但自然 | 只覆盖功能或只覆盖价值 | 功能和价值都模糊或缺失 |
| **口语化** | 读起来像对着镜头即兴说话，不僵硬 | 略有书面感但不影响理解 | 读起来像复制粘贴了博客第一段 |

**Model Answer（参考示例）:**

> "Starting today, DiffBuddy v1.0 is live on the VS Code marketplace—select any diff and it explains the change in plain English, no more deciphering refactors at 11pm. It's like having a senior engineer walk you through every pull request, right inside your editor."

**句式分析：**
- `Starting today, X is live on Y marketplace` — 公告标准模板 + 发布渠道
- `no more deciphering refactors at 11pm` — 价值点的口语化表达（痛点 + 时间的具体化 = 共鸣）。不是 `improves code review efficiency`（泛泛的书面价值陈述），而是 `no more doing X at [specific bad time]`（痛点场景）。
- `It's like having a senior engineer walk you through every PR` — 口语化类比，`walk you through` 是听力场景的高频表达。

---

### Task 4.3 — 写播客 Show Notes（Podcast Episode Description）

**题干**：假设 DiffBuddy 的创建者 Sarah 参加了一期开发者播客。根据以下信息，请用 2 句英文为这一期播客写一段 show notes（节目简介）。

**已知信息：**
- 播客名：The Dev Toolbox
- 嘉宾：Sarah Kim，DiffBuddy 的创建者
- 讨论主题：Sarah 为什么选择 VS Code 扩展而非独立 app、如何处理不同编程语言的 diff 解析、v1.0 开发中最大的意外教训（解析 C++ 模板元编程代码的 diff 比预期难很多）
- 面向读者：想了解 AI 开发工具背后设计决策的开发者

**要求：**
- 使用播客 show notes 的惯用句式（`we sat down with`、`we cover`、`we dig into`、`Sarah walks us through` 等）。
- 2 句内覆盖：嘉宾身份、讨论的主要话题、一个具体的钩子（勾起收听兴趣的细节）。
- 面向开发者的专业平实语气，不营销化。

---

**你的答案：**

```
（2 句英文 show notes）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Show notes 句式** | 使用 1-2 个播客 show notes 惯用表达（`we sat down with` / `we cover` / `walks us through`），自然融入 | 使用 show notes 句式但拼接感明显 | 不像 show notes——更像推文或公告 |
| **信息覆盖** | 嘉宾身份 + 主要话题 + 具体钩子，三者都在 2 句内 | 覆盖 2 项 | 只覆盖 1 项或全部模糊 |
| **钩子质量** | 钩子具体（如 C++ 模板解析的意外困难），而非泛泛（如 `she shares her journey`） | 钩子存在但不够具体 | 无钩子或钩子纯营销 |

**Model Answer（参考示例）:**

> "This week we sat down with Sarah Kim, the creator of DiffBuddy, to talk about why she built an AI diff explainer as a VS Code extension instead of a standalone app, and how the tool parses diffs across four languages. Sarah walks us through the biggest surprise of the v1.0 build: parsing diffs for C++ template metaprogramming turned out to be orders of magnitude harder than she expected."

**句式分析：**
- `This week we sat down with [Name], the creator of [Tool], to talk about...` — 播客 show notes 的标准开场句式
- `Sarah walks us through the biggest surprise of the v1.0 build:` — `walks us through` 是听力场景高频表达，show notes 中用于指出一个具体的亮点
- 钩子：`parsing diffs for C++ template metaprogramming turned out to be orders of magnitude harder` — 具体的技术点 + 意外性 + 程度表达（`orders of magnitude harder`），给听众一个具体的收听理由
- 不是 `we cover how she overcame challenges`（泛泛）而是 `we cover [specific technical challenge]`（具体）

---

## Type 5: Reflection / Self-Explanation Tasks（反思与自我解释）

训练元认知能力——不仅会抓信号词，还要能分析自己"这段我听懂了多少""我为什么听漏了关键信息""下次怎么改进策略"。

---

### Task 5.1 — 听力策略反思

**题干**：在完成一次听力练习后（无论是看了一段 AI 产品 demo 视频、听了一段播客、还是阅读了一段转录文字），请用中文完成以下反思。每个回答 1-3 句即可，不需要长篇大论。

**反思问题：**

```
1. 这段内容中，你最先识别到的信号是什么（内容类型信号 / 强调信号 / 警告信号）？
   例如：听到 "Let me walk you through" 立刻知道这是一个 demo 演示；
   听到 "one thing to be aware of" 立刻竖起耳朵准备接收警告信息；
   听到 "Anyway, I think that's pretty much it" 立刻知道后面的内容可以放空。

2. 这段内容中，有没有你事后才意识到的重要信息——在听/读的时候你错过了，
   但回头看才发现是关键信息？是什么原因导致你当时没抓住？
   例如：被一段技术术语吸引了注意力从而错过了后面的配置警告；
   把 "currently only supports" 当成了功能描述而没意识到它是限制声明；
   因为说话者说得太快/句式复杂而整句放弃。

3. 下次听/读类似的开发者 AI 内容时，你会改变哪 1 个具体的策略？
   例如：先判断内容类型再分配注意力深度（demo = 抓操作流程，deep-dive = 抓架构决策词）；
   在听到 "one caveat" / "one thing to note" / "keep in mind" 时强制暂停并精听后续内容；
   跳过所有 "we started this project because" / "it's been an amazing journey" 类的叙事段落。
```

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **信号识别** | 命名了具体的信号短语，能描述听到它之后的反应或应做出的应对 | 信号短语描述大致正确但不够具体（如只说"听到了一些提示词"） | 只说"听懂了大致内容"或"有些单词不认识" |
| **漏识分析** | 说出具体漏掉的内容 + 分析了漏掉的原因（注意力分配、信号误判、术语干扰等） | 说出了漏掉的内容但原因模糊 | 归因于"词汇量不够"或"语速太快"且无进一步分析 |
| **策略改进** | 提出具体的、可执行的听力策略改变（如"遇到 X 信号时做 Y"），而非泛泛的"多听多练" | 有改进意愿但策略不够具体 | 未提出可执行的改进 |

**Model Answer（参考示例，仅展示结构，不作为标准答案）:**

```
1. 最先识别的信号：视频开场 3 秒就听到 "Today I want to show you..."，
   立刻判断这是 demo/walkthrough 类型，所以把注意力模式从
   "理解每个词"调整为"跟着屏幕操作走，抓步骤和命令"。
   后续听到 "Quick note on availability" 时意识到内容切换到公告模式，
   开始抓计划类型（Pro/Enterprise plan）和时间（next week）。

2. 漏掉的关键信息：在讨论 local-first tracing 的那一段，
   我把注意力全放在了 "sidecar process" 和 "SQLite buffer" 这些技术术语上，
   结果错过了后面紧跟着的 "the key takeaway is that local-first
   doesn't mean local-only"——这句话其实是整段最重要的信息，
   因为它纠正了一个常见的误解（"本地优先 = 不能协作"）。
   漏掉的直接原因是：我被不熟悉的术语（sidecar）卡住了，
   大脑在理解这个词的时候，说话者已经讲到了核心澄清句。

3. 下次的策略改变：在听到 "the key takeaway is..." /
   "the important thing to understand is..." /
   "what that means in practice is..." 这组信号词时，
   强制自己暂停并集中注意力——不管上一句有没有完全听懂。
   这种 "TL;DR 信号" 后面通常是前面所有技术细节的翻译和总结，
   就算术语没全懂，听懂这一句也能抓到大意。
```

---

### Task 5.2 — 转录文字质量对比与改进分析

**题干**：下面是同一段产品演示内容的两个版本。版本 A 是结构清晰、信号明确的转录文字（好的演讲者）；版本 B 是结构混乱、信号缺失的转录文字（差的演讲者——跳跃、缺少引导、技术术语没有铺垫）。请阅读两者后，用中文回答以下问题：

```
1. 版本 B 比版本 A 差在哪里？从内容结构、口语信号词使用、听众友好度三个角度分析。
2. 如果你来帮版本 B 的演讲者重新组织这段 demo，你会做哪 3 个具体的改动？请按优先级排序。
```

---

**Version A（结构清晰 — 好的演讲者）:**

> "Today I want to show you how AgentLens helps you debug AI agents in production—specifically, a new feature we're calling Session Replay. Let me walk you through it.
>
> So imagine this scenario: your support team reports that the customer-facing agent is giving weird answers to billing questions. Instead of digging through server logs, you open the AgentLens dashboard, find the session in question, and hit Replay. What you'll see is a step-by-step reconstruction of exactly what the agent thought, what tools it called, and what data it received at each step. You can scrub back and forth through the timeline—almost like watching a recording of the agent's brain.
>
> Now, one caveat: Session Replay currently only works with OpenAI and Anthropic providers. Gemini support is in the pipeline for v2.1, but it's not there yet. Also, replays are stored locally by default—they don't leave your machine unless you explicitly share them.
>
> So to recap: Session Replay gives you a time-travel debugger for your AI agents, it's available today for Pro and Enterprise plans, and it works with the two most common providers. Check the docs for setup instructions."

---

**Version B（结构混乱 — 差的演讲者）:**

> "Okay so we have this new thing—Session Replay. It's basically for debugging agents. You know how sometimes agents just do weird stuff and you don't know why? Yeah, this solves that. Um, so you go to the dashboard and there's this button. It replays the session. It shows you what happened step by step. It's really useful actually. Oh, by the way, it doesn't work with Gemini yet, we're working on that. And the data is local, which is good I guess for privacy or whatever. But you can share it too. So yeah, it's on Pro and Enterprise. Check it out."

---

**你的答案：**

```
1. 版本 B 的问题分析：
   - 内容结构：
   - 口语信号词使用：
   - 听众友好度：

2. 改进版本 B 的 3 个具体改动（按优先级排序）：
   - 改动 1：
   - 改动 2：
   - 改动 3：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **内容结构分析** | 指出版本 B 缺少清晰的内容分段（intro → demo → caveat → recap）、信息跳跃、限制条件散落在功能描述中等具体问题 | 大致指出结构混乱，提到了部分具体问题 | 只说"B 很乱"但未具体化 | 未区分两者差异 |
| **信号词分析** | 指出版本 B 缺少 `let me walk you through`（demo 启动信号）、`one caveat`（警告信号）、`to recap`（总结信号）等关键信号词，且用 `um`、`you know`、`or whatever` 等模糊表达替代了精确表述 | 指出部分信号词缺失或口语 filler 过多 | 未提及信号词层面 | 未进行信号词分析 |
| **改进建议** | 3 个具体可执行的改动，按合理优先级排序，且改动彼此不重叠。改动应涉及：添加结构信号词、信息分层、删除模糊表达 | 3 个改动但部分不够具体或优先级不当 | 1-2 个模糊改动 | 无实质建议 |

**Model Answer（参考示例）:**

```
1. 版本 B 的问题分析：

   - 内容结构：
     版本 B 将功能描述（"it replays the session"）、限制条件（"doesn't work with Gemini"）、
     隐私说明（"data is local"）、和可用性（"Pro and Enterprise"）全部混在一个段落里，
     没有按照 demo 的逻辑流分层：场景设定 → 功能展示 → 限制提醒 → 总结收束。
     听众无法判断哪些信息比其他信息更重要，因为所有信息都以同样的语调抛出。

   - 口语信号词使用：
     版本 B 缺少所有关键的信号词——没有 "let me walk you through" 开启 demo、
     没有 "one caveat" 标注限制、没有 "to recap" 总结收束。
     相反，使用了大量的弱信号和模糊表达：`um`（犹豫）、`you know`（假设听众已经知道）、
     `it's really useful actually`（空洞的价值陈述）、`I guess for privacy or whatever`（不确定的态度）。
     这些表达不仅不帮助听众导航，还削弱了信息的可信度（"or whatever" 让隐私说明听起来像个后补的借口）。

   - 听众友好度：
     版本 B 不给听众任何心理准备——开场就是 "we have this new thing"，
     没有说明为什么听众应该关心、这个功能解决什么问题。
     `You know how sometimes agents just do weird stuff?` 虽然是口语化的 hook 尝试，
     但过于模糊（什么样的 weird stuff？多严重？），无法像版本 A 的具体场景
     （"customer-facing agent giving weird answers to billing questions"）那样建立紧迫感。
     `Check it out` 的结尾没有告诉听众去哪里看、怎么开始——是一个"听起来像结尾但没有任何操作价值"的结尾。

2. 改进版本 B 的 3 个具体改动（按优先级排序）：

   - 改动 1（最高优先）：添加结构信号词，将内容分成清晰的三段——
     开头加 "Let me walk you through Session Replay"（demo 启动信号），
     限制部分前加 "Now, one caveat:"（警告信号），
     结尾前加 "So to recap:"（总结信号）。
     这是成本最低但收益最大的改动——不改变任何信息内容，只改变信息框架。

   - 改动 2：把模糊表达替换为精确表达——
     "agents just do weird stuff" → "your customer-facing agent is giving incorrect answers to billing questions"
     （具体场景比模糊描述更有说服力）；
     "I guess for privacy or whatever" → "replays are stored locally by default—they don't leave your machine"
     （精确陈述 + 默认行为 = 可信度）；
     去掉所有 `um`、`you know`、`actually`（非功能性 filler）。

   - 改动 3：在结尾添加可操作信息——
     "Check it out" → "It's available today for Pro and Enterprise plans.
     Check the docs at agentlens.dev/docs for setup instructions."
     （具体计划 + 具体行动入口 = 听众知道下一步该做什么）。
```

---

## 任务使用指南

### 本 Scenario 的核心心态

本场景是**轻量辅助轨道**——目标是"听一段 AI 开发者内容，能判断类型、抓到关键信号词"。**不需要逐字听懂**，更**不需要复述或口语输出**。做以下所有任务时，始终保持这个心态：

- 你是一个**信号词猎人**，不是一个翻译官。
- 你的注意力是**有梯度的**：精听关键段落，略听背景叙述，安全放空寒暄和营销。
- 你的输出是**识别和理解**，不是翻译和产出。

### 建议使用顺序

1. **先做 Type 1 Recognition（Task 1.1 + 1.2）**：建立对开发者 AI 音频/视频中**口语信号词和内容类型**的快速识别能力。这两个任务不需要任何听力输入——全部是阅读转录文字，先练"识别文本中的口语信号"。Task 1.1 适合计时做完后立即对答案，Task 1.2 的标注可以和同伴对比讨论"你标记的信号词和我有哪些不同"。

2. **再做 Type 2 Translation Triage（Task 2.1 + 2.2）**：有信号识别基础后训练听力注意力分配——不是所有英文都值得精听，省认知资源的核心技能。Task 2.1 的播客转录较长，适合在安静环境下做完后对照参考答案反思"我的分级哪里和答案不同、为什么不同"。Task 2.2 适合快速刷——练的就是 30 秒决策肌肉记忆。

3. **接着做 Type 3 Operational（Task 3.1 + 3.2）**：把信号识别转化为操作能力——从口语叙述中提取可执行的命令序列（Task 3.1），从技术演讲中提取结构化信息（Task 3.2）。这两道题模拟的是真实场景："我看完了一个 demo 视频/技术 talk，现在我要自己去操作/做决策了——我需要什么信息？"

4. **然后做 Type 4 Short Output（Task 4.1 + 4.2 + 4.3）**：从输入转向极简输出——写 demo 叙述、公告口播稿、播客 show notes。这三种输出对应听力场景中常见的"说话者视角"：当你看别人 demo 时你识别的是什么信号，换你来做 demo 你就用同样的信号。Task 4.3 可以选做（如果你不消费播客内容，优先级低于 4.1 和 4.2）。

5. **最后做 Type 5 Reflection（Task 5.1 + 5.2）**：在学完本场景的内容后做——培养对"我到底听懂了多少"的元认知。Task 5.1 建议在实际听了一段真实 AI 开发者视频/音频后做（不只是读转录文字），效果最好。Task 5.2 可以在没有实际听力输入的情况下完成——纯粹的结构分析训练。

### 时间估算

| 任务 | 预计时长 | 类型 |
|------|---------|------|
| Task 1.1 | 5 min 做题 + 5 min 对答案 + 核对信号词解释 | 个人 |
| Task 1.2 | 4 min 扫读标注 + 3 min 对答案 | 个人/配对 |
| Task 2.1 | 8 min 做题 + 4 min 对答案 + 反思分级差异 | 个人 |
| Task 2.2 | 3 min 做题 + 2 min 对答案 | 个人 |
| Task 3.1 | 6 min 做题 + 3 min 对答案 | 个人 |
| Task 3.2 | 8 min 读 + 填表 + 4 min 对答案 | 个人 |
| Task 4.1 | 5 min 写作 + 3 min 自评对照 rubric | 个人 |
| Task 4.2 | 3 min 写作 + 2 min 对照 rubric | 个人 |
| Task 4.3 | 4 min 写作 + 2 min 对照 rubric | 个人（选做） |
| Task 5.1 | 5 min 反思写作（建议在听真实内容后） | 个人 |
| Task 5.2 | 8 min 分析写作 + 5 min 讨论（如有同伴） | 个人/配对 |
| **总计** | **约 75-90 min** | |

### 与 Gemini Tutor / Teach Skill 的配合

- **Gemini 对话学习后**：做 Type 1 + Type 2（刚学完的场景内容还新鲜，信号识别和注意力分级决策最有效）。如果 Gemini 对话中覆盖了一段具体的音频或转录文字，直接拿来做 Task 1.2 或 Task 2.1 的素材效果更佳。
- **Teach skill 课件自学后**：做 Type 3 + Type 4（课件提供了结构化的信号词分类和内容类型标签，操作提取和输出练习有据可查）。
- **每次学习会话末尾**：做 Type 5 Reflection（反思和元认知在 learning episode 刚结束时效果最好——你还记得"当时听到 X 的时候，我以为...但实际是..."的具体感受）。
- **间隔复习时**：随机抽取 Type 1 + Type 2 中的 2-3 题快速重做（不重新读任务说明，直接看英文素材然后做判断），检查速度和准确率是否提升。目标是：**5 秒判断内容类型、10 秒定位关键信号词**。

### 与真实内容的对接

本文件中的所有英文素材均为虚构（AgentLens、DiffBuddy 等虚构工具），但句式、信号词、内容结构均取自真实的开发者 AI 视频/音频。完成本文件后，建议找 2-3 段**真实的** AI 开发者视频（YouTube 上搜索 `Claude Code walkthrough`、`AI agent tutorial`、`LLM tool announcement` 等），用以下方式验证所学：

1. 打开视频，**不要开字幕**，先听 30 秒并判断内容类型（用 Task 1.1 的 6 个标签）。
2. **再听 1 分钟**，抓 3-5 个信号词/功能词（用 Task 1.2 的标注思路）。
3. **然后开字幕**（如有），检查你的判断是否正确、抓到的信号词是否准确。
4. 如果判断错了——是哪种信号误导了你？（类似 Task 5.1 的反思）。

这个"30 秒判断 → 1 分钟抓词 → 字幕验证 → 反思"的循环，每次不超过 5 分钟，可以嵌入日常的碎片时间。
