# Must Memorize: 轻量听力-开发者 AI 内容 场景

> 目标：**瞬时听觉/视觉识别** — 不是背拼写，不是学语法，不是练听力逐字理解。而是在视频字幕、播客 shownotes、演讲转写稿中**一眼认出这些词**，听到音频时**一耳朵抓住信号**，立刻知道当前在讲什么类型的消息、什么阶段的内容。
>
> 本文件是这个场景**最重要的文件**。先扫一遍五个表格建立类别框架感，再每天遮住中文列快速过一遍英文列。
>
> 使用方式：
> 1. 遮住中文列，扫英文列，看能否脱口说出含义和它在什么场景出现
> 2. 听一段 3 分钟开发者 AI 视频/音频，暂停，对照本表格勾出你听到了哪些
> 3. 卡住的地方就是你需要强化的信号盲区

---

## 1. Terms（术语 — 内容类型/功能/动作高频词）

这些词告诉你**这段内容在干什么**——是 demo 还是 deep dive，是产品发布还是技术拆解。听到这几个词，你就知道自己在什么类型的叙事里。

| English Term | Chinese Explanation | Where You Will See It |
|---|---|---|
| demo | 演示：现场展示产品/功能怎么用，核心是"让你看，不是让你读" | 视频标题："Live demo of the new agent loop"；主播开口："Here's a quick demo of..." |
| walkthrough | 逐步导览：带你从头到尾走一遍某个功能或流程，节奏比 demo 慢，有讲解 | 字幕："In this walkthrough, I'll show you how to set up a RAG pipeline from scratch" |
| tutorial | 教程：有明确的学习目标，通常配合代码/操作步骤，可以跟着做 | 标题："Tutorial: Build a chatbot with function calling"；语音："Pause the video here and try it yourself" |
| overview | 概览：高层面的鸟瞰，不讲具体实现细节，告诉你这个东西是什么、解决什么问题 | 产品视频开头："First, a quick overview of what we built" |
| deep dive | 深度剖析：钻进技术细节，讲架构、实现、踩坑，面向有基础的开发者 | 播客 shownotes："Deep dive into the tokenization pipeline"；主播："Now let's do a deep dive into how chunking actually works" |
| keynote | 大会主题演讲：通常是方向性、愿景性的内容，不涉及具体代码 | 会议议程："Keynote: The Future of Developer AI" |
| lightning talk | 闪电演讲：5-10 分钟短演讲，聚焦一个具体点，节奏快 | 字幕："I only have five minutes, so let me jump straight to the benchmark results" |
| workshop | 工作坊：参与者动手实操，有明确的步骤和产出 | 活动描述："Bring your laptop — this is a hands-on workshop" |
| hands-on | 动手实操型的：区别于纯听/纯看的被动消费，强调你自己也要操作 | 标题："Hands-on with the new fine-tuning API" |
| live coding | 现场写代码：主播一边写一边解释，常有 typo、调试、意外报错 | 直播标题："Live coding: Building an AI agent from scratch" |
| Q&A | 问答环节：演讲结束后观众提问，通常放在视频/录音的最后一段 | 字幕时间戳："Q&A (starts at 42:30)"；主播："We have time for a few questions" |
| panel | 圆桌讨论：多人（通常 3-5 人）同台讨论一个话题，不是单人独白 | 播客标题："Panel: What we learned shipping LLM features in 2025" |
| launch / ship / roll out | 发布/上线/推出：产品/功能从不可用到可用的那个动作 | 公告脚本："We're launching model-agnostic routing today"；"We shipped this to all Pro users last week"；"We're rolling out the new UI over the next two weeks" |
| announcement | 公告/宣布：正式通知某个新东西来了，语气偏正式，常用"excited to announce" | 视频标题："Announcement: Claude Code is now available on Windows" |
| release | 版本发布：一个具体的版本号上线，通常配合 changelog/release notes | 字幕："This release includes three major improvements to the agent loop" |
| preview / beta / experimental | 预览版/测试版/实验性：不是完整产品，功能可能残缺、行为可能变化 | 主播口头插播："Just a heads-up — this feature is still in preview, so the API might change" |
| deprecate / EOL (end of life) | 弃用/停止支持：某个功能/API 不再维护，你该迁移了 | 字幕："We're deprecating the v1 endpoint; migration guide linked below" |
| setup / configure | 安装配置：教程/workshop 的第一步，讲怎么把环境搭起来 | 旁白："Setup is straightforward — just pip install and set your API key" |
| deploy / scale | 部署/扩容：把代码放到服务器上跑，处理更多流量 | 深度剖析："The tricky part isn't building the prototype — it's deploying and scaling it" |

---

## 2. Chunks（词组 — 高频信号搭配）

这些词组是你在听力/字幕中用来**判断当前内容类型和阶段**的信号。不需要逐词分析，听到开头几个词就应该条件反射——"哦，这是一个 transition"、"哦，这是一个 caveat"、"哦，这是在解释原理"。

| English Chunk | Chinese Explanation | Example in Context |
|---|---|---|
| "Let me show you how to [VERB] [THING]" | 我演示给你看怎么做某件事 —— 信号：进入 demo 展示环节，后面跟随屏幕操作 | "**Let me show you how to** switch between models without touching your code." |
| "As you can see [RESULT / SCREEN]" | 正如你所见 —— 信号：主播正在指着屏幕/图表解释观察到的结果 | "**As you can see**, the agent calls three tools in sequence before returning a final answer." |
| "What I'm going to demonstrate is [TOPIC]" | 我将演示的是 —— 信号：demo/talk 的开场白，告诉观众接下来具体演示什么 | "**What I'm going to demonstrate is** how the tool-use loop handles a multi-step research task." |
| "Let's dive into [TOPIC]" | 让我们深入某话题 —— 信号：从 overview 切换到 deep dive 部分的过渡 | "Enough high-level — **let's dive into** the tracing infrastructure." |
| "In this talk, we'll cover [LIST]" | 在这个演讲中我们将覆盖 —— 信号：演讲结构预告，帮你建立心理预期 | "**In this talk, we'll cover** three key design decisions, two surprises, and one thing we'd do differently." |
| "Stay tuned for [UPCOMING]" | 敬请期待 —— 信号：预告/广告，告诉你有后续内容 | "**Stay tuned for** the deep dive on chunking strategies, dropping next week." |
| "Check it out at [URL]" | 去某地址查看 —— 信号：资源指引，通常指向 GitHub/文档/试用链接 | "The code is open source — **check it out at** github.com/[ORG]/[REPO]." |
| "You can find the link in the description" | 链接在描述区 —— 信号：YouTube/视频平台的资源指引，说明你不会拼 URL，去看视频描述 | "All the resources I mentioned — **you can find the link in the description** below." |
| "Let me walk you through [PROCESS / FLOW]" | 让我带你逐步过一遍 —— 信号：walkthrough 模式的标志性开场 | "**Let me walk you through** the new agent loop from prompt to final response." |
| "Here's a quick demo of [FEATURE]" | 快速演示一下某功能 —— 信号：短 demo 开始，暗示几分钟内看完 | "**Here's a quick demo of** how the model switcher handles provider fallbacks." |
| "Any questions? Feel free to [ACTION]" | 有问题吗？欢迎做某事 —— 信号：Q&A 环节开启或鼓励互动 | "**Any questions? Feel free to** drop them in the chat or find me after the session." |
| "Today I'm excited to announce [THING]" | 今天很兴奋地宣布 —— 信号：announcement 的标准开场白，语气积极 | "**Today I'm excited to announce** that we're open-sourcing our evaluation framework." |
| "Here's how it works under the hood" | 这是它底层的工作原理 —— 信号：从使用展示切换到原理解释 | "I just showed you the output. Now **here's how it works under the hood** — the model actually spawns a sub-agent for each file." |
| "So basically, what's happening is [EXPLANATION]" | 所以基本上发生的是 —— 信号：主播在用口语简化刚才讲的技术细节，这是复述/总结 | "**So basically, what's happening is** the prompt gets chunked, embedded, and matched against a vector index before the model ever sees it." |
| "I'm just gonna [ACTION] real quick" | 我快速做一下某事 —— 信号：live coding 的口语 filler，暗示夹带了一个即时操作 | "**I'm just gonna** `pip install` this **real quick** — hopefully the dependencies are clean." |
| "Without further ado, let's [ACTION]" | 话不多说，让我们做某事 —— 信号：跳过寒暄直接进入正题，演讲/直播的正式开场 | "**Without further ado, let's** fire up a new Claude Code session and see what happens." |
| "The TL;DR is [ONE-LINER]" | 太长不读版的一句话总结 —— 信号：播客/talk 里给注意力不够的观众的浓缩信息 | "If you only remember one thing from this talk, **the TL;DR is**: chunking strategy matters more than embedding quality." |
| "Here's what that looks like in practice" | 这是它在实践中的样子 —— 信号：从概念/理论过渡到具体示例/演示 | "We keep talking about 'agent loops' in the abstract. **Here's what that looks like in practice** with an actual prompt." |
| "We sat down with [PERSON / TEAM] to talk about [TOPIC]" | 我们和某人坐下来聊了某话题 —— 信号：播客/采访的标准开场 | "**We sat down with the Cursor team to talk about** how they think about model routing and latency budgets." |
| "A quick note before we continue" | 继续之前的一个快速提示 —— 信号：重要的 caveat/补丁来了，这部分不能走神 | "**A quick note before we continue** — I'm running this on a staging instance, so the latency numbers won't match production." |
| "Coming up next: [TOPIC]" | 接下来是 —— 信号：章节过渡/预告，帮你的注意力做切换 | "**Coming up next**: we'll benchmark the same prompt across five different models." |
| "And that's a wrap for [TOPIC]" | 到此结束 —— 信号：结束语，后面没有实质内容了 | "**And that's a wrap for** the tool-use deep dive. Full write-up linked below." |
| "We're rolling out [FEATURE] to [AUDIENCE]" | 我们正向某用户群推出某功能 —— 信号：announcement 的具体实施描述，暗示灰度发布 | "**We're rolling out** the new context-window management **to** all Team plan users starting next week." |
| "If you look at [UI ELEMENT / LINE], you'll notice [OBSERVATION]" | 如果你看某处，你会注意到 —— 信号：demo 里主播引导视线+解释观察 | "**If you look at** line 42, **you'll notice** the agent made a second tool call before the first one resolved." |

---

## 3. Sentence Patterns（句型 — 可套用的信号模板）

这些句型模板在听力中是**内容类型的判断锚点**。当你听到某个句型结构，你应该立刻判断出"这属于 announcement"或"这属于 caveat/限制说明"。不需要理解每个词，只需要从句型的 [PLACEHOLDER] 中抓关键词。

| Pattern Template | When It Is Used | Real Example |
|---|---|---|
| Today I'm going to [VERB] [TOPIC] | 演讲/教程开场 — 预告内容的骨架结构，说完这句后面通常是结构列表 | "**Today I'm going to walk through** three ways to reduce hallucination in your RAG pipeline: better retrieval, better prompting, and better evaluation." |
| The key thing to understand is [CONCEPT] | 关键概念解释 — 说这句话时主播认为前面铺垫够了，现在给出最核心的信息 | "**The key thing to understand is** that the model doesn't 'remember' your codebase — every tool call is a fresh stateless request." |
| We built [TOOL] because [PROBLEM] | 动机/背景声明 — 解释产品存在的理由，通常在 demo 或 announcement 的引子部分 | "**We built the parallel-agent dispatcher because** we kept seeing teams run `claude` on one file at a time and it was painfully slow." |
| So here's the workflow: you [STEP 1], then [STEP 2], and [RESULT] | 教程/workshop 核心流程 — "So here's the workflow" 是信号，后面跟随可操作步骤 | "**So here's the workflow**: you define your agents in a YAML file, **then** run the orchestrator with a high-level goal, **and** it fans out, collects, and merges." |
| We ran [EXPERIMENT] on [DATA] and here's what we found | 数据/实验结果分享 — 演讲/deep-dive 的实证环节，暗示后面有 benchmark 数据或图表 | "**We ran the same 100 prompts on GPT-4, Claude, and Gemini and here's what we found**: Claude called fewer tools but got better results on multi-step reasoning." |
| If you look at [UI / CODE / CHART], you'll notice [OBSERVATION] | 演示画面引导 — demo/解说中引导观众注意力的典型句式，你看到主播鼠标移到某个区域 | "**If you look at the trace on the right, you'll notice** the agent spent 2.3 seconds in tool calls and only 0.4 seconds in model inference." |
| One thing I want to highlight is [DETAIL] | 强调特定细节 — talk/解说中用来提示"注意这里，这是一个容易错过的关键点" | "**One thing I want to highlight is** that we're not doing naive RAG — the retriever returns chunks with their parent context windows attached." |
| The way we think about [CONCEPT] is [FRAMEWORK / METAPHOR] | 给出思维模型 — 不是讲实现细节，而是讲"应该怎么理解这件事"，通常伴随一个比喻 | "**The way we think about** prompt caching **is** pay-once, reuse-many: you pay the compute cost once, then every subsequent call that hits the cache prefix costs nearly nothing." |
| This used to require [OLD WAY], but now you can just [NEW WAY] | 新旧对比 — announcement/tutorial 中的进化叙事，暗示"以前很麻烦但现在很简单" | "**This used to require** manual chunk stitching with a separate script, **but now you can just** set `include_parent_context: true` in your config." |
| Let me know in the comments if [QUESTION] | 互动引导 — vlog/教育向视频的结尾或夹带，不是技术内容而是 CTA | "**Let me know in the comments if** you want a follow-up video on vector database selection — if enough people ask, I'll do a comparison matrix." |
| A quick caveat before we continue: [LIMITATION] | 限制/前提说明 — 极其重要的信号词。听到 "caveat" 或 "caveat" 的变体（just a note / keep in mind），后面跟的是前面展示内容的限定条件 | "**A quick caveat before we continue**: this benchmark only covers single-turn queries — agentic multi-turn performance tells a different story." |
| In the next section, we'll cover [TOPIC] | 章节过渡 — talk/tutorial 中的导航信号，帮你重置注意力准备接收下一段新内容 | "**In the next section, we'll cover** how to evaluate your RAG pipeline beyond simple accuracy metrics." |
| I'm going to share my screen and [ACTION] | 屏幕分享开始 — live coding/live demo 的标志性过渡，说完这句后主播操作会在画面上实时出现 | "**I'm going to share my screen and** run the agent on a real codebase — let's see how it handles a 200-file TypeScript repo." |
| We've been using this in production for [DURATION] and [FINDING] | 生产实践分享 — deep-dive/分享中的 credibility 建立片段，暗示"这不是实验室玩具，是真的在跑" | "**We've been using this in production for about six months and** the biggest surprise was how much variance there is between model versions on the same task." |
| That's a great question — [ANSWER] | Q&A 回复开场 — 演讲/panel 的问答环节，常见口语化的缓冲过渡，给说话人一两秒组织思路 | "**That's a great question** — whether fine-tuning actually beats good prompting on structured extraction. Short answer: it depends on your schema complexity." |

---

## 4. Document Labels（文档/内容类型标签 — 界面元素和结构标记）

这些标签出现在视频界面、播客页面、会议议程、字幕文件等地方。它们告诉你**你正在看的东西**是什么格式、什么位置、什么性质。12 分理解：它们是你扫读内容清单和定位目标片段的导航系统。

| English Label | Where It Appears | What It Tells You |
|---|---|---|
| Transcript | 视频下方的文字记录、YouTube 三点菜单里的 "Show transcript" | 视频的完整文字转写，可以搜索关键词跳到对应时间点 — 听不懂时读这个 |
| Subtitles / CC (Closed Captions) | 视频播放器右下角的 CC 按钮 | 字幕 — Subtitles 通常只显示对话，CC 还标注音效和环境音 "[applause]" "[music]" |
| Voiceover | 产品介绍视频旁白标注 | 画外音旁白 — 视频画面是产品截图/动画，声音是录制的讲解，不是说给现场观众听的 |
| Show Notes | 播客 episode 页面、描述栏 | 播客节目说明 — 包含本期话题摘要、嘉宾介绍、提到资源的链接、时间戳章节 |
| Timestamps / Chapters | 视频进度条上的小标记、描述栏里的时间点列表 | 时间戳/章节 — 点击直接跳到对应段落，不用拖动进度条瞎找 |
| Speaker Label | 字幕/transcript 中每段文字前的标识（如 `[Sarah]:`、`>> Sarah:`） | 说话人标注 — 多人在说话时帮你区分谁在说，panel/圆桌讨论尤其重要 |
| Slide Deck | 会议视频的描述或 shownotes | 幻灯片文件 — 通常说话人会说 "I'll share the slide deck after the talk" 或 "slides linked below" |
| Description | YouTube/视频下方展开区域 | 视频描述区 — 通常包含资源链接、时间戳、作者简介，是听完后找相关资源的第一站 |
| Demo Reel | 短视频合集标题 | 演示集锦 — 多个短 demo 拼接成一个视频，每个片段展示不同功能 |
| Teaser / Trailer | 产品发布前/大会前放出的预告短内容 | 预告/预告片 — 长度短（30 秒到 2 分钟），核心目标是制造期待，不包含实质教程内容 |
| Full Talk / Full Session | 视频标题后缀 | 完整演讲/完整场次 — 和 "clip" 相对，告诉你这是完整版不是剪辑片段 |
| Clip / Snippet | 视频标题/播客片段标题 | 片段/剪辑 — 从完整内容中剪出的一部分，适用于只想看某个具体话题的情况 |
| Livestream / Live / Streaming | 视频平台标签、标题前缀 | 直播中 — 内容是实时的，有聊天区互动，可能会有直播翻车（"Oops, my WiFi dropped"） |
| Recording / Replay | 视频标题（直播结束后） | 录播/回放 — 直播结束后保存的版本，聊天区的实时互动看不到了但内容完整 |
| Session | 会议议程、多日活动的某一场 | 会议场次 — 一场具体的演讲/workshop/panel，通常有明确的开始结束时间和演讲者 |
| Track | 多轨会议的分论坛标签（如 "LLMs in Production track"） | 会议分论坛/主题轨道 — 一个大会通常有多个并行 track，按主题划分 |
| Q&A Segment | 视频时间戳标注 | 问答环节 — 演讲结束后的问答部分，如果只对内容感兴趣不想听互动可以在这里停止 |
| Lightning Talk | 会议议程中的短演讲类型 | 闪电演讲 — 通常 5-10 分钟，信息密度高，不讲废话，直奔核心 |
| Keynote Address | 大会议程第一天上午的场次 | 主题演讲 — 通常是大会最重要的演讲，方向性内容居多，由核心人物主讲 |

---

## 5. Warning / Constraint Phrases（警告/限制语 — 听出"别全信"的信号）

听力场景中，说话人会用口语化的方式插播限制、免责、前提条件。这些信号往往被自然语速夹带而过，**漏掉它们你会对内容形成过于乐观的理解**。下面这些短语出现时，后面的内容是对当前信息的修正/限制/撤回。

| English Phrase | What It Actually Means | Seriousness |
|---|---|---|
| "This is still in beta, so expect some rough edges" | 这功能还在测试阶段，会有 bug 和不完善的地方 — 别在生产环境依赖它 | 黄色 |
| "Your mileage may vary depending on your setup" | 我展示的效果不一定在你机器上复现 — 取决于你的数据、硬件、配置差异 | 黄色 |
| "I should mention — this only works if you're on [VERSION/PLAN]" | 这个功能有版本/套餐限制 — 如果你用的是免费版/旧版本，你根本看不到我演示的东西 | 红色 |
| "Full disclosure: I work at [COMPANY] / we're a [COMPANY] partner" | 提前声明利益相关 — 我讲的偏向这个产品，对竞品的评价可能不完全客观 | 黄色 |
| "This is not production-ready yet — we're showing you a prototype" | 这不是能上线用的东西 — 我现在演示的是原型，稳定性、安全性、性能都没打磨过 | 红色 |
| "Keep in mind that we're running this on a [HARDWARE/SCALE] that most people don't have" | 我这个实验环境普通人没有 — 我用了特殊硬件/大规模集群，你在自己笔记本上跑不出这个效果 | 黄色 |
| "This demo is pre-recorded, so no live bugs today" | 这不是实时操作，是提前录好的 — 真实操作中可能有更多报错和意外，视频是精修过的 | 黄色 |
| "I'm going to skip over [TOPIC] for the sake of time" | 因为时间限制这部分我不讲 — 但这不是说它不重要，是你需要课后自己补的 | 绿色 |
| "This is a simplified version — the real pipeline has many more moving parts" | 当前展示的是简化版 — 实际工程中更复杂，我把不重要的部分省略了 | 黄色 |
| "One thing we haven't solved yet is [PROBLEM]" | 诚实承认局限 — 不是谦虚，是真的有这个坑，是我们目前的技术瓶颈 | 红色 |
| "Your setup might look different if you're on [ALTERNATIVE PLATFORM]" | 平台差异声明 — 如果你跟我不是同一个操作系统/包管理器/云平台，我的步骤不直接适用于你 | 黄色 |
| "We're optimizing for [GOAL], not for [TRADEOFF]" | 你在做取舍的时候要清楚这个工具的定位 — 它不是全能的，在另一个维度上做了让步 | 黄色 |
| "This number might change once we ship — these are internal benchmarks" | 我现在给的数字是内部测试数据，正式发布后可能变 — 别在计划里用这个数字做硬承诺 | 黄色 |
| "We're under NDA, so I can't share the exact numbers" | 保密协议限制，我不能给具体数据 — 我接下来的信息是模糊的/方向性的，不是精确的 | 黄色 |
| "This is just my opinion, not [COMPANY]'s official stance" | 这是我个人看法，不代表公司 — 别引用这段话作为官方消息，别去社交媒体上说我宣布了什么 | 黄色 |
| "Take these benchmarks with a grain of salt" | 这些跑分数据有水分/有局限性 — 别直接用这些数字做采购决策，自己测 | 红色 |
| "The API might change before GA (general availability)" | API 在正式发布前还可能变 — 如果你现在写代码依赖这个 API，未来可能得改 | 红色 |
| "We haven't tested this on [SCENARIO], so proceed with caution" | 我们没有在某个场景下测试过 — 你在那个场景下用可能出 bug，出了问题别意外 | 黄色 |
| "Apologies in advance — my setup might be slow today" | 直播免责 — 接下来的操作可能会卡，演示可能不流畅，不是产品的问题是我网络/电脑的问题 | 绿色 |

---

## 教学元指令（Teaching Logic — 给 Gemini/Tutor/后续维护者）

本文件的设计逻辑：

1. **五个类别的认知梯度**：学习者应先按本条扫一遍建立类别框架，再回到每个类别逐个击破。不要从第一条开始背到第一百条。

2. **听力识别的核心原则**：不求听懂，但求听出"类型"。Section 1（Terms）和 Section 4（Document Labels）帮助识别内容类型；Section 2（Chunks）和 Section 3（Sentence Patterns）帮助识别内容阶段（开场？demo？caveat？过渡？）；Section 5（Warning Phrases）帮助识别"哪些信息不可全信"。

3. **Chunks 的教学策略**：教的时候强调"这不是单词，这是信号"。学习者在听到 "Let me walk you through" 的瞬间就应该自动预判"接下来是一段逐步演示"，而不需要听完整个句子。训练目标是**超前预判**而非**滞后理解**。

4. **Patterns 的教学策略**：重点训练 [PLACEHOLDER] 位置的抓取能力 — 听到句型自动忽略结构词，专注抓占位符位置的关键名词和动词。例如听到 "Today I'm going to walk through [X]" 时，耳朵自动锁定 [X] = "three ways to reduce hallucination"，其余结构词不浪费注意力。

5. **Warning Phrases 的教学策略**：最容易被初学者忽略的类别。学习者倾向于关注"这里有什么新东西"，而忽略"这个东西有什么限制"。教学时强调：听到这 19 个短语中的任何一个，都是切换认知模式（从"接收信息"切换为"评估信息可靠性"）的信号。

6. **与 02_ai_tools 场景的差异**：02 的 `04_must_memorize` 面向**阅读** — 你可以在文档上停留、反复看、查词典。本文件面向**听力** — 信息是线性流过的，不能暂停（直播），需要瞬时识别。因此本文件的 chunks 和 patterns 更侧重"口语信号"（filler、transition、caveat marker），而非"文档结构信号"。

7. **自包含检查**：如果后续维护者仅阅读本文件 + `00_scope.md`，应能理解：
   - 这个场景训练的是什么技能（瞬时听觉/视觉信号识别）
   - 为什么选择这些具体条目（每个条目都是听力中判断内容类型/阶段的信号锚点）
   - 如何继续生成该场景的其他文件（练习任务应基于本表条目设计"听信号判断类型"类题目；quiz 应测试信号识别速度而非词汇拼写）

---

## 快速自检清单

遮住本文件的 "Chinese Explanation" 列，逐条扫英文列：

- [ ] 能说出每个 Term 对应的中文场景解释，并能举例在什么视频标题/字幕中会出现
- [ ] 能瞬间反应每个 Chunk 是什么"信号"（开场？demo 展示？caveat？过渡？结束？）
- [ ] 能根据 Pattern 模板中的 [PLACEHOLDER] 位置抓取关键信息，忽略结构词
- [ ] 能区分 Document Label 的外观位置（视频界面 vs 播客页面 vs 会议议程）
- [ ] 对每个 Warning Phrase 能说出：为什么这句话后面的内容不能全信？

以上五条全部 "是" 后，你再打开一段 3 分钟开发者 AI 视频（不开字幕），你会发现自己能**在听到信号词的瞬间画出一张内容结构图**——而不仅仅是"听到一些单词"。
