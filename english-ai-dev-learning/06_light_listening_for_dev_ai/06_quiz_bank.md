# Quiz Bank: Light Listening for Dev AI Content

> 测验目标：检验你能否在**听觉层面**快速判断一段开发者 AI 内容的类型（walkthrough? announcement? tutorial? deep-dive?），并抓住口语化的关键信号短语——而不需要听懂每个单词。
>
> 测验时长：15-20 分钟 | 总题数：18 题 | 总分：18 分

---

## 使用说明（中文）

本测验包含四个部分：

- **Section A: Chunk 识别**（6 题，每题 1 分）—— 阅读一个口语化的英文句子，关注**划线部分**。判断这个 chunk 在听觉场景中传达了什么信号（内容类型标签、过渡标记、收尾信号、Demo vs Deep-Dive 特征）。
- **Section B: 内容类型导航**（4 题，每题 1 分）—— 给定一段你听到的口语片段，判断这段内容最可能属于哪种类型：Walkthrough/Demo、Product Announcement、Technical Deep-Dive、Tutorial/How-To。考的是你能否根据口头信号词归类内容。
- **Section C: 意图判断**（5 题，每题 1 分）—— 阅读一句口语化表达，判断它的语用功能是 Announce（宣布/发布）/ Instruct（指导/教学）/ Explain-Deep（深度解释）/ Navigate（导航过渡）/ Wrap-Up（收尾）。这是听觉场景下的"这句话说者想干什么"判断。
- **Section D: 结构听力阅读**（3 题，每题 1 分）—— 一段简短的视频脚本，每句标注 [A][B][C][D]。回答哪一句提供了指定的信息。模拟你在听一段内容时定位关键句子。

**建议**：做题时不要查 `04_must_memorize.md`。做完后对照文末的 Answer Key 自查，重点关注答错的题目的中文解释。

---

## Section A: Chunk Recognition（Chunk 识别）

**指令**：阅读以下口语化句子，关注**划线部分**。选择划线部分在听觉场景中最准确的信号解读。每题只有一个正确答案。

---

### A1

Alright, **let me walk you through** the new agent loop—so you type your prompt here, hit enter, and watch what happens.

What does the underlined chunk signal to a listener?

A) The speaker is about to demonstrate a feature step by step in a live setting.
B) The speaker is announcing a new product release with version number and date.
C) The speaker is wrapping up the session and summarizing key takeaways for the audience.
D) The speaker is explaining the underlying architecture with technical implementation details.

---

### A2

**Under the hood**, it chains multiple LLM calls together using a tool-use loop, so you don't have to hand-code the orchestration yourself.

What does the underlined chunk signal to a listener?

A) The speaker is showing a visual interface element and describing what it looks like.
B) The speaker is shifting from surface-level demo into internal mechanism explanation.
C) The speaker is reading out an error message and troubleshooting a failure in real time.
D) The speaker is introducing themselves and setting the agenda for the rest of the talk.

---

### A3

**So basically what's happening is** the context window fills up, the model starts losing track of earlier messages, and the agent falls back to a default response.

What does the underlined chunk signal to a listener?

A) The speaker is about to give a simplified re-explanation or summary of a complex process.
B) The speaker is starting a new topic that is unrelated to anything previously discussed in the session.
C) The speaker is citing a specific benchmark number with statistical significance and confidence intervals.
D) The speaker is concluding the entire presentation and inviting questions from the live audience.

---

### A4

**Um, just a quick note—** this feature is still behind a feature flag, so if you're on the stable channel you won't see it yet.

What does the underlined chunk signal to a listener?

A) The speaker is wrapping up and about to end the recording or hand the mic to someone else.
B) The speaker is interjecting an important caveat or side-note that the listener should pay attention to.
C) The speaker is reading the official changelog verbatim with no additional commentary or context.
D) The speaker is introducing the main topic of the talk after a long personal anecdote or preamble.

---

### A5

**Yeah, so that's pretty much it** for the model switcher—let me know in the comments if you want a deeper dive on the evals pipeline.

What does the underlined chunk signal to a listener?

A) The speaker is beginning a new section and asking the audience to pay close attention to details.
B) The speaker is announcing a critical security vulnerability that requires immediate audience action.
C) The speaker is signaling the end of the current topic—no substantial new information will follow.
D) The speaker is challenging a competing product and listing reasons why this tool is objectively better.

---

### A6

**We ran this across 10K repos** and here's what we found: the chunking strategy matters way more than the embedding model itself.

What does the underlined chunk signal to a listener?

A) The speaker is sharing a personal opinion with no data backing and asking for audience feedback.
B) The speaker is introducing a data-backed finding—expect numbers, scale, or experimental results next.
C) The speaker is doing a live debugging session and narrating each terminal command as they type it out.
D) The speaker is reading the installation instructions from a README file with step-by-step commands.

---

## Section B: Content Type Navigation（内容类型导航）

**指令**：阅读以下你听到的口语片段，判断这段内容最可能属于哪种类型。每题只有一个正确答案。

---

### B1

"Alright, so I'm just gonna `npm install` this real quick—hopefully it doesn't break anything. Fingers crossed. And... cool, it installed clean. Now let me fire up the dev server and see if the agent loop actually works."

What type of content are you most likely listening to?

A) Product Announcement
B) Conference Keynote
C) Live Coding Narration
D) Podcast Interview

---

### B2

"We're excited to ship model-agnostic routing today. Pick any provider—OpenAI, Anthropic, Google, whatever—set your fallback chain, and you're done. All Pro and Team plans get this starting now, and Enterprise rolls out next week."

What type of content are you most likely listening to?

A) Live Coding Narration
B) Product Announcement
C) Technical Deep-Dive Talk
D) Troubleshooting Walkthrough

---

### B3

"Today I want to share three things we learned deploying RAG at scale. Number one: chunking strategy matters way more than you think. We tested five different chunking approaches across our production workload, and the difference was—honestly—shocking. Number two..."

What type of content are you most likely listening to?

A) Conference Talk / Lightning Talk
B) Live Coding Narration
C) Tool Explainer Voiceover
D) Product Announcement

---

### B4

"First, you'll need to set up your API key. Go to your dashboard, hit 'Create Key,' copy it, and paste it into your `.env` file as `AGENT_API_KEY`. Once that's done, step two is picking your default model in the config. I'll show you both steps right now."

What type of content are you most likely listening to?

A) Conference Panel Discussion
B) Product Announcement
C) Podcast Show Notes
D) Tutorial / How-To Walkthrough

---

## Section C: Intent Judgment（意图判断）

**指令**：阅读以下口语化句子，判断说话者的**语用意图**。从以下五个标签中选择一个：

| 标签 | 含义 | 典型口语信号 |
|------|------|-------------|
| **Announce** | 宣布/发布——告知新功能、新版本、新政策上线 | `We're excited to ship…`, `Starting today…`, `You can now…` |
| **Instruct** | 指导/教学——告诉听众按步骤做什么 | `First, you'll need to…`, `Go ahead and…`, `Make sure you…` |
| **Explain-Deep** | 深度解释——讲解原理、架构、底层机制 | `Under the hood…`, `The way this works is…`, `Architecturally speaking…` |
| **Navigate** | 导航过渡——告诉听众接下来要做什么、切换话题 | `Let me walk you through…`, `So here's what happens when…`, `Next up…` |
| **Wrap-Up** | 收尾——总结、结束当前话题或整个内容 | `Yeah, so that's pretty much it`, `To wrap up…`, `That covers…` |

---

### C1

"Starting today, all users on the free tier get access to the lightweight agent loop—no credit card, no waitlist, just sign in and go."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C2

"So here's what happens when you hit run—the agent reads your prompt, decides which tool to call, executes it in a sandbox, inspects the output, and either calls another tool or returns the final answer."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C3

"Architecturally speaking, we have three layers: the orchestration layer handles tool selection and retries, the execution layer runs commands in isolated sandboxes, and the observation layer streams everything back to the user with full provenance tracking."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C4

"Make sure you set `MAX_TOKENS` to at least 4096 before running the agent—otherwise the tool output gets truncated mid-stream and the model can't recover from partial results."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C5

"That covers the three ways to customize the agent loop. If you want the code samples, they're all in the repo linked below. Thanks for watching, and I'll see you in the next one."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

## Section D: Structure Reading（结构听力阅读）

**指令**：阅读以下一段视频 walkthrough 的脚本。每句前面标注了 [A][B][C][D][E]。回答 D1-D3 的问题，每题只填一个字母。

---

> **AgentLoop v2 — Walkthrough Script**

> [A] Hey everyone, today I'm gonna show you the new AgentLoop v2—we completely rewrote the tool-calling layer and added streaming support, so let's dive right in.

> [B] So here's what happens: you type a prompt, the agent enters a think-act-observe loop—it reasons about what tool to call, calls it, gets the result, and decides whether to keep going or return the final answer.

> [C] Now, before you try this yourself, you'll need Node.js 20 or later and an API key from our dashboard—go to Settings, hit "Generate Key," and drop it into your `.env` file as `AGENTLOOP_KEY`.

> [D] One thing to keep in mind—the streaming feature is still experimental, so you might see partial output flicker when the model switches between tools during a multi-step task.

> [E] Alright, that's the core loop. If you want to go deeper, we've got a full architecture doc linked in the description. Thanks for watching, and I'll catch you in the next one.

---

### D1

Which sentence describes the **step-by-step internal mechanism** of the tool—what actually happens under the hood when you use it?

Your answer (A/B/C/D/E): \_\_\_

---

### D2

Which sentence states a **setup requirement** that the user must satisfy before they can try the tool themselves?

Your answer (A/B/C/D/E): \_\_\_

---

### D3

Which sentence contains an **uncertainty/experimental caveat**—telling the listener not to expect perfectly polished output in every scenario?

Your answer (A/B/C/D/E): \_\_\_

---

## Answer Key（答案对照表）

> **格式**：正确答案 + 简洁中文解释 + 错误选项为什么错 + 参考 `04_must_memorize.md` 中的相关条目。

---

### Section A — Chunk Recognition

| 题号 | 答案 | 解释 |
|------|------|------|
| **A1** | **A** | `let me walk you through` 是 walkthrough/demo 的经典开场信号——说者即将**逐步演示**一个功能。听到这个短语，你立刻知道接下来是 "first I click here, then you see this..." 的叙事节奏。B 错：announcement 的典型信号是 `We're excited to ship…`，不是 `walk you through`。C 错：收尾信号是 `yeah, so that's pretty much it`。D 错：深度技术解释的信号是 `Under the hood…`。参考：`04_must_memorize.md` Chunks §2: *"let me walk you through… 让我带你过一遍（Walkthrough/Demo 开场信号——接下来是逐步演示）"*。 |
| **A2** | **B** | `Under the hood` 是 Demo 到 Deep-Dive 的切换信号——说者从"你看这个界面"切换到"底层是怎么实现的"。这是区分肤浅浏览和深度内容的关键听觉标记。A 错：视觉界面描述不会用 `under the hood`。C 错：错误排查的口语信号是 `oops, that's a typo` 或 `let me check the logs`。D 错：自我介绍是 `hey everyone, I'm…`。参考：`04_must_memorize.md` Chunks §2: *"under the hood… 在底层/在内部机制上（从表面演示切换到深度解释的信号词）"*。 |
| **A3** | **A** | `So basically what's happening is` 是口语化的**简化重述**信号——说者意识到刚才讲的比较复杂，现在用更通俗的方式再说一遍。这是抓重点的好时机：后面通常是核心机制的一句话总结。B 错：这不是新话题信号，而是重述信号。C 错：没有数据引用（数字、百分比、benchmark 名）。D 错：不是收尾（收尾信号如 `to wrap up`）。参考：`04_must_memorize.md` Chunks §2: *"so basically what's happening is… 简单来说就是（简化重述信号——后面是核心机制的口语化总结）"*。 |
| **A4** | **B** | `Um, just a quick note—` 是口语中的**重要补丁插入信号**——说者在主线叙事中途插入一个关键的限制条件或注意事项。`um` 和 `just a quick note` 组合看似随意，但后面跟的通常是"这个功能有坑"或"这里有个例外"。A 错：收尾不会用 `just a quick note` 开头。C 错：口语中直接读 changelog 不会有 `um` 这种口语 filler。D 错：介绍主题不会以 `just a quick note` 开始——那是一个旁注插入。参考：`04_must_memorize.md` Chunks §2: *"um, just a quick note— 插一句（口语中的重要补丁/注意事项插入信号——后面通常有限制条件或例外说明）"*。 |
| **A5** | **C** | `Yeah, so that's pretty much it` 是口语中最常见的**话题收尾信号**——相当于书面语的 "In conclusion"，但更随意。听到这个，后面不会再有关于当前主题的实质性新信息。A 错：新内容开始的信号是 `let me show you` 或 `next up`。B 错：安全漏洞公告会用 `important security notice` 而不是随意的收尾语。D 错：竞品对比是 `compared to X, we…`，这里没有竞品引用。参考：`04_must_memorize.md` Chunks §2: *"yeah, so that's pretty much it 差不多就是这样（话题收尾信号——后面没有实质性新信息了）"*。 |
| **A6** | **B** | `We ran this across [N] repos and here's what we found` 是**数据驱动的发现预告**——说者即将分享有统计规模支撑的结论。"10K repos" 给出了量级信号，`here's what we found` 预告了结论。A 错：`we ran this across` 表明有数据，不是纯个人意见。C 错：没有 `let me just` 或命令行的实时执行。D 错：不是在读安装说明——"10K repos" 和 "here's what we found" 是研究口吻。参考：`04_must_memorize.md` Chunks §2: *"we ran this across [N] repos/samples/users 我们在 [N] 个仓库/样本/用户上跑了一遍（数据驱动结论的预告信号）"*；Sentence Patterns §3: *"[Action verb] across [scale] and here's what we found: 陈述实验规模和发现"*。 |

---

### Section B — Content Type Navigation

| 题号 | 答案 | 解释 |
|------|------|------|
| **B1** | **C** | `I'm just gonna npm install this real quick` + `hopefully it doesn't break anything` + `Fingers crossed` + 终端输出叙述 → 典型的 **Live Coding Narration**。关键信号：(1) 实时命令执行 (`npm install`)；(2) 不确定性口语表达 (`hopefully`, `fingers crossed`)；(3) 观察命令结果的叙述 (`cool, it installed clean`)。A 错：没有发布声明 (`we're excited to ship`)。B 错：没有 "today I want to share" 的演讲开场。D 错：没有问答对话结构。参考：`04_must_memorize.md` Document Labels §4: *"Live Coding Narration: 实时编码叙述——命令行执行 + 口语化反应 + 不确定性表达；典型信号：I'm just gonna [command], oops, fingers crossed, ship it"*。 |
| **B2** | **B** | `We're excited to ship` + `starting now` + `rolls out next week` + 分 plan 说明 → 典型的 **Product Announcement**。关键信号：(1) 发布动词 `ship` + 情感词 `excited`；(2) 时间生效词 `starting now`；(3) 分 tier 的 rollout 计划 (`Pro and Team`, `Enterprise next week`)。A 错：没有命令行或代码。C 错：没有架构解释（`under the hood`）。D 错：没有错误场景。参考：`04_must_memorize.md` Document Labels §4: *"Product Announcement: 产品发布——发布动词 (ship/roll out/launch) + 时间生效词 (starting today/as of now) + Tier/Plan 分述"*。 |
| **B3** | **A** | `Today I want to share [N] things we learned` + `we tested [N] different approaches` + `across our production workload` → 典型的 **Conference Talk / Lightning Talk**。关键信号：(1) 演讲结构预告 (`three things` + `Number one…`)；(2) 第一人称复数 + 过去经验 (`we learned`, `we tested`)；(3) 生产环境规模 (`production workload`)。B 错：没有命令行执行。C 错：不是产品功能解释，而是经验分享。D 错：没有 `we're excited to ship` 式发布语言。参考：`04_must_memorize.md` Document Labels §4: *"Conference/Lightning Talk: 技术演讲——结构化预告 (N things/lessons/insights) + 经验总结 (we learned/found/discovered)"*。 |
| **B4** | **D** | `First, you'll need to…` + `step two is…` + `I'll show you both steps right now` → 典型的 **Tutorial / How-To Walkthrough**。关键信号：(1) 序列化指令 (`First…`, `step two`)；(2) 第二人称 `you`；(3) `I'll show you` 的教学承诺。A 错：Panel 是多对多对话，不是单人的 step-by-step。B 错：没有发布声明。C 错：Show notes 是摘要性文字，不是 "I'll show you right now" 的实时教学。参考：`04_must_memorize.md` Document Labels §4: *"Tutorial/How-To Walkthrough: 教学演示——序列化指令 (First/Next/Finally) + 第二人称 + 实时展示承诺"*。 |

---

### Section C — Intent Judgment

| 题号 | 答案 | 解释 |
|------|------|------|
| **C1** | **Announce** | `Starting today` + `all users on the free tier get` → 典型的发布/宣布句式。时间生效词（`starting today`）是 Announce 最可靠的信号，配合受益对象（`all users`）和新能力描述（`get access to`）。不是 Instruct（没有 `you'll need to`），不是 Explain-Deep（没有架构解释），不是 Navigate（没有 `let me show you`）。参考：`04_must_memorize.md` Sentence Patterns §3: *"Starting today, [audience] get [feature]: 产品宣布句式——新功能即时生效"*。 |
| **C2** | **Navigate** | `So here's what happens when you…` 是讲解过渡信号——说者在引导听众注意力到下一个要解释的行为流程上。这句话本身不给出深层原理（不是 Explain-Deep），不给操作指令（不是 Instruct），不宣布新功能（不是 Announce），不结束（不是 Wrap-Up）。它是把听众从"这是什么"带到"它怎么运行"的桥梁。参考：`04_must_memorize.md` Sentence Patterns §3: *"So here's what happens when you [action]: 讲解过渡句式——引导听众进入行为流程解释"*。 |
| **C3** | **Explain-Deep** | `Architecturally speaking` + 三层结构分解（`orchestration layer`, `execution layer`, `observation layer`）+ 技术细节（`sandboxes`, `provenance tracking`）→ 深度技术解释。`Architecturally speaking` 是 Explain-Deep 的强烈信号词。不是 Announce（没有发布），不是 Instruct（没有 `you need to`），不是 Navigate（不是过渡），不是 Wrap-Up（没有收尾语）。参考：`04_must_memorize.md` Chunks §2: *"architecturally speaking… 从架构层面来讲（深度技术解释的前导信号——后面是系统设计/架构分解）"*。 |
| **C4** | **Instruct** | `Make sure you set [X] to [Y] before [action]` + `otherwise [consequence]` → 典型的前置条件指令。`Make sure you…` 是最强的 Instruct 信号之一，`before` 建立了时间条件，`otherwise` 给出了不遵守的后果。不是 Explain-Deep（没有 `under the hood` 或架构词汇），不是 Announce（没有发布），不是 Wrap-Up。参考：`04_must_memorize.md` Sentence Patterns §3: *"Make sure you [action] before [condition] — otherwise [consequence]: 条件指令句式——前置要求 + 不遵守的后果"*。 |
| **C5** | **Wrap-Up** | `That covers the three ways to…` + `Thanks for watching` + `I'll see you in the next one` → 多层收尾信号叠加。`That covers…` 是总结性收尾，`Thanks for watching` 是结束语，`see you in the next one` 是系列内容的告别公式。所有三个信号都指向内容结束。参考：`04_must_memorize.md` Chunks §2: *"that covers… 以上就是（收尾信号——后面是感谢和告别，没有新信息）"*；Sentence Patterns §3: *"That covers [topic]. Thanks for [action], and I'll see you [next time]: 视频/播客收尾公式"*。 |

---

### Section D — Structure Reading

| 题号 | 答案 | 解释 |
|------|------|------|
| **D1** | **B** | 句 B 以 `So here's what happens:` 开头，随后是 `think-act-observe loop` 的逐步分解——`it reasons about what tool to call, calls it, gets the result, and decides whether to keep going or return the final answer`。这是对内部机制的完整描述。句 A 是开场和话题引入，句 C 是配置要求，句 D 是实验性限制，句 E 是收尾。参考：`04_must_memorize.md` Chunks §2: *"So here's what happens… 接下来是这样运行的（行为流程解释信号——后面跟着逐步的内部机制描述）"*。 |
| **D2** | **C** | 句 C 以 `before you try this yourself, you'll need` 开头，明确列出了安装前置条件：Node.js 版本要求和 API Key 获取/配置步骤。`you'll need` 是 requirement statement 的典型口语表达。句 A/B/D/E 均不包含配置要求。参考：`04_must_memorize.md` Chunks §2: *"before you try this yourself, you'll need… 在你亲自尝试之前需要（口语化的前置条件声明）"*；Sentence Patterns §3: *"You'll need [X] and [Y] before… 陈述必要条件"*。 |
| **D3** | **D** | 句 D 包含双重不确定性信号：(1) `experimental`——功能状态标签；(2) `you might see partial output flicker`——具体的不可靠行为描述。`One thing to keep in mind` 是注意事项前置信号，和书面语中的 `Note that` 功能对应。句 B 是机制解释（确定的），句 C 是要求（确定的），句 A/E 不含不确定性。参考：`04_must_memorize.md` Terms §1: *"experimental: 实验性——功能可用但不保证稳定"*；Chunks §2: *"one thing to keep in mind… 有一点要注意（注意事项前置信号——后面通常跟着限制或例外）"*；Warning §5: *"This feature is experimental: 功能不稳定，行为可能改变或出错"*。 |

---

## Scoring Guide（评分指南）

| 分数 | 等级 | 建议行动 |
|------|------|---------|
| **14 – 18** | Ready（准备就绪） | 你的听觉信号识别能力已经扎实。可以进入实战练习——找 3 段真实的开发者 AI YouTube 视频（不看画面），每段 30 秒内判断内容类型，然后列出你抓到的 3-5 个关键信号短语。继续完成 `05_practice_tasks.md` 中的识别和操作任务。 |
| **10 – 13** | Review needed（需要复习） | 你的信号识别已有基础，但在某些内容类型或意图判断上还不稳定。回顾上面标注的答错题目类型（是 Chunk 信号识别弱？还是内容类型分类混淆？还是意图判断把 Announce 当成了 Instruct？），重新精读 `04_must_memorize.md` 中对应的小节，然后 2 天后再做一次本测验。特别注意：如果你在 Section C 的 Navigate vs Explain-Deep 上混淆，回去看每个标签的典型口语信号词。 |
| **0 – 9** | Retake（需要重新学习） | 你对口语化的开发者 AI 内容信号还不够敏感。建议：(1) 重新跟 Gemini 完成本场景的对话学习（使用 `01_gemini_tutor_pack.md`）；(2) 打开 `04_must_memorize.md`，遮住中文列，逐行速扫每个口语 chunk，直到每个能在 2 秒内脱口说出它的信号类型（开场？过渡？解释？收尾？）；(3) 找 2 个真实的 AI 工具产品视频，只听不看，每 20 秒暂停一次，写下"刚才那段是什么类型的内容（walkthrough/announcement/deep-dive/tutorial）"并标注你听到的信号词；(4) 一周后再测一次本测验。 |

---

## 题目类型分布与诊断表

| 你错在哪类题上 | 说明你缺什么 | 重点补习 |
|---------------|-------------|---------|
| Section A 错误较多 | Chunk 识别速度慢——看到/听到一个口语短语不能立刻判断它在说什么类型的信息 | 重做 `04_must_memorize.md` Chunks §2 速扫训练，特别注意 walkthrough / deep-dive / announce / wrap-up 四类信号的区分 |
| Section B 错误较多 | 内容类型分类意识弱——听到一段口语不知道它在哪种场景下被说出 | 重读 `04_must_memorize.md` Document Labels §4，然后找 4 个真实开发者 AI 视频，各听 30 秒并分类，检验分类准确率 |
| Section C 错误较多 | 意图判断混淆——分不清 Announce / Instruct / Explain-Deep / Navigate / Wrap-Up | 精读 `04_must_memorize.md` Sentence Patterns §3 + Chunks §2，关注每种意图的典型口语信号词，用真实视频做逐句意图标注练习 |
| Section D 错误较多 | 结构定位弱——能看懂单句但在一段连贯的脚本中定位信息的功能角色困难 | 练习：拿一段 3-5 句的视频脚本，自己标注每句话是 setup / mechanism / requirement / caveat / wrap-up，和标准答案比对 |

---

## 自学扩展

完成本测验后，用以下方法巩固：

1. **无声→有声**：先在 YouTube 上找一个 AI 工具的视频，**关闭声音看字幕**——你能从字幕文本中识别出信号短语吗？再**只听不看字幕**——同样的信号短语在听觉中识别速度如何？
2. **变速训练**：把一段 3 分钟的 AI 产品 walkthrough 加速到 1.5x，看还能否抓住 `let me walk you through`、`under the hood`、`that's pretty much it` 等信号词。
3. **信号词笔记**：每次看/听开发者 AI 内容时，拿一张纸分五列：Announce / Demo-Navigate / Explain-Deep / Instruct / Wrap-Up。每听到一个信号短语就在对应列下画正字。5 段内容下来，你会发现每种内容类型的信号分布模式。
