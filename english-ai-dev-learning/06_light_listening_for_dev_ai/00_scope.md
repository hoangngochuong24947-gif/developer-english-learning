# 00 — Scenario Scope 与学习地图

## What This Scenario Covers

本场景是一个**轻量辅助轨道**——目标是当你听开发者 AI 相关内容时，能**识别高频短语和工具/功能名称**，而非逐字听懂或口语表达。

你接触的素材形式包括文字脚本和音频本身：

- **Video transcripts（demo / walkthrough / tutorial）** — "Let me walk you through the new model switcher", "I'm gonna go ahead and fire up a new session", "So here's what happens when you hit run"
- **Talk subtitles（conference talks, lightning talks）** — "Today I want to show you how we ship AI features at scale", "The key insight here is...", "We ran this across 10K repos and here's what we found"
- **Product announcement audio / text** — "We're excited to ship...", "Starting today, all users on the Pro plan get...", "This has been one of our most requested features"
- **Tool explanation voiceovers** — "Under the hood, this uses a RAG pipeline", "You can think of it as a copilot for your database"
- **Podcast show notes / interview excerpts** — "In this episode we sat down with the team behind...", "We cover why they chose fine-tuning over prompting"
- **Live coding narration** — "So I'm just gonna `npm install` real quick", "Oops, that's a typo—let me fix that", "And... it works. Ship it."
- **Conference slides with spoken commentary** — slide bullet + speaker elaboration 并行结构："Benchmarks across 5 models（slide）→ So we tested Claude, GPT, Gemini, Llama, and Mistral on the same eval set"

核心训练目标：**听一段 3 分钟开发者 AI 视频/音频，能说出这段内容在做什么类型的演示（walkthrough? announcement? tutorial?），并抓到 3-5 个关键功能词或工具名。**

## What This Scenario Deliberately Excludes

- **Full listening comprehension** — 不要求听懂每个句子，只要求抓关键信号
- **Oral fluency / speaking practice** — 不做跟读、朗读、复述、shadowing
- **Pronunciation / accent training** — 不区分美式英式，不练发音
- **Meeting note-taking / standup English** — 非通用职场听力，限开发者 AI 内容
- **General English listening**（新闻、非技术播客、日常对话）
- **Transcription skills** — 不要求听写

## Prerequisites

- **02_ai_tools_plugins_skills** — 如果你已经能快速扫读 AI 工具描述页，识别 `features`, `limitations`, `requirements` 这些文本模式，听的时候会更快对号入座。推荐先做完，但不强制。
- 也可以直接以此 scenario 作为起点——如果你的痛点是"打开一个 AI 产品视频/播客，听到一堆术语和产品名，但不知道他们在讲什么类型的消息"。

## Feeds Into

- 本场景为辅助轨道，**不作为任何其他 scenario 的硬前置**。但它能降低进入后续场景的心理摩擦——当你对"开发者怎么聊 AI"的口语模式有基本听觉记忆后，读 `05_simple_english_prompting` 里的 prompt 示例时会更自然。

## Complements

- **02_ai_tools_plugins_skills** — 书面工具描述的模式识别 + 听觉信号识别 = 双重覆盖。读到 "This feature is currently in beta" 之后再听到 "we're still in beta for this one"，大脑自动对齐。
- **05_simple_english_prompting** — prompt 写作的核心之一是理解"别人怎么描述想要的东西"。听力素材里大量开发者口语化地描述他们想让 AI 做什么，和 prompt 写作是同一套表达逻辑。

## Exit Criteria（学完后你能做什么）

完成本 scenario 后，面对一段 3-5 分钟的开发者 AI 英文视频/音频，你能：

1. **10 秒判断内容类型**：这是一个 walkthrough（"let me show you..." / "here's how it works"）还是 announcement（"we're excited to..." / "starting today..."）还是 tutorial（"first, you'll need to..." / "step one is..."）
2. **抓 3-5 个关键信号词**：工具名（"Claude Code", "Copilot", "Gemini CLI"）、功能词（"agent loop", "context window", "tool use", "streaming"）、动作词（"ship", "roll out", "deprecate", "fine-tune"）
3. **识别口语 filler + signal phrase 组合**：知道 "so basically what's happening is..." 和 "um, just a quick note—" 之后通常是解释或重要补丁，而 "yeah, so that's pretty much it" 后面没什么新信息了
4. **区分 demo 叙事和 technical deep-dive**：demo 大量 "look at this" / "see how it..."；deep-dive 大量 "under the hood" / "the way this works is" / "architecturally speaking"

## Key Text Types Covered

| 文本类型 | 典型位置 | 示例片段 |
|---|---|---|
| Video transcript (walkthrough/demo) | YouTube transcript, 产品官网视频 | "Let me walk you through the new agent loop. So you type your prompt here, hit enter, and watch—it's gonna think, call a tool, then come back with an answer." |
| Talk subtitle (conference/lightning talk) | Conference recording, 技术大会回放 | "Today I want to share three things we learned deploying RAG at scale. Number one: chunking strategy matters way more than you think." |
| Product announcement (audio/text) | Changelog 视频, 产品 blog 配音版 | "We're shipping model-agnostic routing today. Pick any provider, set your fallback chain, and you're done." |
| Tool explanation voiceover | 产品 landing page 视频, 功能介绍短片 | "Under the hood it chains multiple calls together—so you don't have to prompt-engineer every step yourself." |
| Podcast show notes / interview excerpt | 开发者播客 episode description | "We talked about why they moved from fine-tuning to in-context learning, the infra tradeoffs, and what surprised them most in production." |
| Live coding narration | 直播回放, 教学视频 | "Alright, so I'm just gonna `pip install` this real quick—hopefully it doesn't break anything. Fingers crossed. And... cool, it installed clean." |

## Estimated Time

- **2-3 sessions**，每 session 约 25 分钟
- **20-30 分钟**课后自主练习（听 3-5 段真实开发者 AI 短视频，做信号词识别）
- **15 分钟** quiz（计时：每段音频/文字脚本 30 秒判断类型 + 抓关键信号词）
