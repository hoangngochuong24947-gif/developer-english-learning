# Spaced Repetition Review Plan -- 全部 6 个 Scenario 的间隔复习计划

> 目标：每个 scenario 学完后，用 **10-15 分钟/次** 的轻量复习防止遗忘。不是重学一遍，是在遗忘曲线的关键节点上"碰一下"核心内容，把短期记忆焊进长期记忆。
>
> 使用方式：每完成一个 scenario，在下面的 Review Tracking Table 里记下完成日期，然后按 Master Review Schedule 的时间节点执行对应动作。

---

## 1. Spaced Repetition Principles -- 为什么要复习

**遗忘曲线（Forgetting Curve）**：学完新知识后，24 小时内遗忘约 50%，一周后剩约 20%。但每次主动回忆（不是重读！）会在脑中重建更强的神经连接。每次复习后，遗忘曲线变平——间隔可以拉长。

本计划使用 **扩展间隔（Expanding Intervals）**：
```
学完当天 → 1 天后 → 3 天后 → 7 天后 → 14 天后 → 30 天后
```

每次复习只需 **10-15 分钟**。如果你在某个节点发现自己对核心 chunks 反应变慢或答错 self-check，就退回到上一个间隔频率重新来——这不是考试，是给自己做"记忆健康检查"。

---

## 2. Per-Scenario Review Cards

### Scenario 01 -- GitHub Repository Reading

**Core Chunks to Review** (遮住中文，3 秒内反应)：
1. `Fixes/Closes/Resolves #[N]` -- PR 自动关闭 Issue 的关键词
2. `LGTM` / `Nit:` / `I suggest we...` -- Code review 的三个语调级别
3. `BREAKING CHANGE:` / `This repository has been archived` -- 红色警报
4. `This PR adds/introduces...` -- PR description 的标准开头
5. `Steps to reproduce:` / `Expected behavior:` / `Actual behavior:` -- Issue 三段式
6. `Draft pull request` / `Ready for review` -- PR 状态信号
7. `Contributions welcome` / `Before submitting a PR, make sure to...` -- 贡献门槛

**Quick Self-Check** (Yes/No，卡住就回去翻 `04_must_memorize.md`)：
- [ ] Can I identify the 3 main sections of any GitHub README in 10 seconds? (Description / Installation / Usage)
- [ ] Can I tell an Issue from a PR just by the first line?
- [ ] Can I spot `BREAKING CHANGE` or `archived` warnings in under 3 seconds?

**Re-test Trigger**：当你打开一个陌生 repo 首页，60 秒后说不出它干什么、怎么装、是否还在维护 —— 重做 scenario 01 的 quiz (`06_quiz_bank.md`)。

---

### Scenario 02 -- AI Tools / Plugins / Skills

**Core Chunks to Review**：
1. `allows you to...` / `designed for...` / `built on top of...` -- 功能描述三件套
2. `requires [X] or later` / `depends on...` -- 硬性依赖
3. `may produce inaccurate...` / `not suitable for...` -- AI 产品免责
4. `This is experimental` / `Not suitable for production use` -- 红色警告
5. `configure the following environment variables` -- 配置段落入口
6. `out of the box` / `under the hood` -- 两个最常用的技术口语表达
7. `currently in beta` / `deprecated` / `Available as a separate plugin` -- 状态标签

**Quick Self-Check**：
- [ ] Can I distinguish "what it does" from "what it cannot do" in a tool page within 2 minutes?
- [ ] When I see `may produce inaccurate results`, do I know this is yellow-level (caution, not fatal)?
- [ ] Can I spot the difference between `deprecated` (red — migrate now) and `experimental` (yellow — try but don't depend on it)?

**Re-test Trigger**：读完一个 AI 工具页面后，说不清它的 capabilities / limitations / requirements 三个维度的任何一个 —— 重做 quiz。

---

### Scenario 03 -- CLI Help / Config / Error Messages

**Core Chunks to Review**：
1. `Usage: [CMD] [OPTIONS] <REQUIRED_ARG>` -- help 输出的第一行，命令骨架
2. `[default: VALUE]` / `[env: VAR]` / `[possible values: ...]` -- option 的三个关键标记
3. `Permission denied` / `Command not found` / `No such file or directory` -- 最常见阻塞性错误
4. `Failed to...` / `Could not...` / `Aborting due to...` -- 错误信息万能开头
5. `Error:` vs `Warning:` vs `DeprecationWarning:` -- 严重程度三档
6. `at [PATH]:[LINE]:[COLUMN]` -- Stack trace 定位
7. `Retrying in N seconds` / `This may take several minutes` -- 别慌，不是卡住了

**Quick Self-Check**：
- [ ] Can I tell an `Error:` (blocking) from a `Warning:` (non-blocking) in one glance?
- [ ] When I see `Permission denied`, do I know it's a permissions problem, not a code bug?
- [ ] Can I locate the file path and line number from a stack trace in under 5 seconds?

**Re-test Trigger**：终端报错后花了超过 30 秒还没判断出是配置问题、权限问题还是代码错误 —— 重做 quiz。

---

### Scenario 04 -- Documentation Navigation

**Core Chunks to Review**：
1. Sidebar 结构：`Getting Started` / `API Reference` / `Guides` / `Quickstart` -- 四个文档站入口
2. `This method accepts the following parameters:` -- 参数表前导句，眼睛自动找 Required 列
3. `Breaking change:` / `Deprecated in favor of...` -- Changelog 最高优先级信息
4. `Note that...` (精读信号) / `Defaults to [VALUE]` (跳读信号)
5. `See the [DOC] for details` / `For a complete list, refer to...` -- 交叉引用，当前段是摘要
6. `Optional.` / `Required.` / `Must be one of:` -- 参数约束关键词
7. `As of [VERSION], [X] is [STATUS]` -- 版本门控声明

**Quick Self-Check**：
- [ ] Can I point to the API Reference section in a sidebar within 5 seconds?
- [ ] When I see `Note that...`, do I automatically slow down to read carefully?
- [ ] Can I scan a changelog and pick out only `Breaking change:` lines in 10 seconds?

**Re-test Trigger**：打开一个陌生产品的文档站，30 秒内没找到目标页面类型（quickstart? API ref? tutorial? troubleshooting?）—— 重做 quiz。

---

### Scenario 05 -- Simple English Prompting

**Core Chunks to Review**：
1. `You are a [ROLE]. Your task is to [VERB] [TARGET].` -- 角色+任务双句开篇
2. `Given the following [INPUT], [TASK].` -- 先给材料，再说任务
3. `I expect [OUTCOME]. Instead, [ACTUAL].` -- Issue 报告的灵魂二句
4. `Output as [FORMAT] with columns: [COLUMNS].` -- 强制结构化输出
5. `Do NOT include [CONTENT].` / `Only show [CRITERIA] -- skip [CONTENT].` -- 约束语句
6. `Steps to reproduce:` / `Environment: [DETAILS]` -- 让别人能复现你的问题
7. `If you're unsure about [ASPECT], ask for clarification rather than guessing.` -- 防幻觉指令

**Quick Self-Check**：
- [ ] Can I write a 3-sentence prompt that tells an AI: role, task, and output format?
- [ ] Can I write a bug report with Steps / Expected / Actual / Environment without looking at a template?
- [ ] Do I remember to add `Do NOT include...` constraints when the output needs to be machine-parsed?

**Re-test Trigger**：写了 prompt 但 AI 输出跑偏两次以上，且你无法定位自己漏了哪个约束 —— 重做练习 (`05_practice_tasks.md`)。

---

### Scenario 06 -- Light Listening for Dev AI

**Core Chunks to Review**：
1. `"Let me show you how to..."` / `"Let me walk you through..."` -- demo/walkthrough 信号，进入操作演示
2. `"Today I'm excited to announce..."` -- announcement 标准开场
3. `"Let's dive into..."` / `"Here's how it works under the hood"` -- 切换到 deep dive
4. `"So basically, what's happening is..."` -- 口语简化解释，讲完这段你就能理解核心
5. `"A quick caveat before we continue..."` -- 限制/前提来了，注意力收紧
6. `"This is still in beta..."` / `"This is not production-ready yet"` -- 可靠性降级信号
7. `"And that's a wrap for..."` / `"Coming up next:..."` -- 结构导航信号（结束/过渡）

**Quick Self-Check**：
- [ ] Can I tell a walkthrough ("Let me show you...") from an announcement ("We're excited to...") within 10 seconds of audio?
- [ ] When I hear "A quick caveat," does my attention automatically sharpen?
- [ ] Can I catch 3-5 tool/feature names from a 3-minute product video?

**Re-test Trigger**：听了一段 3 分钟开发者 AI 音频后，说不清内容类型（walkthrough? announcement? tutorial?），或抓不到 3 个关键信号词 —— 重做 quiz。

---

## 3. Master Review Schedule

完成某个 scenario 当天记为 **Day 0**。以下时间节点从 Day 0 起算。

| Days After Completion | Action | Time |
|---|---|---|
| **Day 1** | Speed-scan the scenario's `04_must_memorize.md` -- 只扫你标记过的薄弱点，不要通读 | 5 min |
| **Day 3** | Pick 3 random items from the scenario's `06_quiz_bank.md` + do 1 practice task from `05_practice_tasks.md` | 10 min |
| **Day 7** | Full quiz retake, timed -- 用 `06_quiz_bank.md` 的全部题目，严格计时 | 15 min |
| **Day 14** | Read a **new, unseen** source example from `07_source_examples.md` (or find a real one online) and annotate it with the patterns you learned | 15 min |
| **Day 30** | Open a Gemini conversation. Explain the scenario's core patterns **in your own English**. Let the Gemini tutor from `01_gemini_tutor_pack.md` correct or confirm you | 15 min |

> 如果你同时在学多个 scenario，各自的复习时间线独立计算。不要试图在同一天做多个 scenario 的 Day 7 复习——每个 scenario 的复习应该独立完成，保持大脑的"场景隔离"。

---

## 4. Cross-Scenario Review Sessions

学完全部 6 个 scenario 后，安排 4 次跨场景综合复习。每次 15 分钟。

| Session | Week | Scenarios | Activity |
|---|---|---|---|
| **Session A** | 1 | 01 + 02 | Repository 与 AI Tools 交叉：打开一个 AI 工具的 GitHub repo，用 01 的技能读其结构，用 02 的技能判断 capabilities/limitations。口头总结 2 分钟 |
| **Session B** | 2 | 03 + 04 | CLI/Config 与 Docs Navigation 交叉：找一个 CLI 工具的文档站，先读它的 Configuration 页面，再在终端跑它的 `--help`——对比文档描述和 help 输出的异同 |
| **Session C** | 3 | 05 + 06 | Prompting 与 Listening 交叉：找一段 3 分钟的工具 announcement 视频，看完后写一个 prompt，让 AI 帮你总结这个工具的功能和限制 |
| **Session D** | 4 | All 6 | Full random quiz: 从每个 scenario 的 `06_quiz_bank.md` 中各抽 2 题，共 12 题，计时 15 分钟完成 |

---

## 5. Review Tracking Table

打印或用 Markdown 维护此表。每一行记录一次复习。

| Date | Scenario | Activity | Time Spent | Chunks Flagged for Re-review | Notes |
|---|---|---|---|---|---|
| 2026-07-01 | 01 | Day 3 — 3 quiz items + 1 practice task | 12 min | `LGTM` 语感仍需强化，review 中不确定它是 approve 还是 neutral | |
| | | | | | |
| | | | | | |

> **Chunks Flagged for Re-review** 这列是关键——不是记"总体感觉还行/不太好"，而是精确到"哪个 chunk 没反应过来"。下次复习优先处理这些。

---

## 6. When to Graduate -- 从 Source Pack 到真实世界的标准

当你满足以下所有条件时，这个 scenario 的 source pack 阶段就结束了：

1. **Quick Self-Check 全部 Yes**：每个 scenario 对应的 3 个 self-check 问题都能脱口而出 Yes。
2. **Day 7 复习的 quiz 得分 >= 85%**：在计时条件下完成 quiz，正确率达标。
3. **Day 30 的 Gemini 对话中，你能用自己组织的英文讲清楚核心模式**：不需要背原文，而是用自己的话讲出来，Gemini tutor 确认你理解了。
4. **在真实场景中"用到了"**：例如读了一个陌生 repo 并做出了判断，或写了一个 prompt 且 AI 一次就按预期执行——哪怕只有一次。

达到标准后，把这个 scenario 的 `04_must_memorize.md` 放进"仅每季度回顾"文件夹。**不是在学完那一刻毕业，是在你能不靠提示独立用出来那一刻毕业。**

---

> 本计划的核心原则：轻量（每次 10-15 分钟）、精准（只碰薄弱 chunk，不重复已知内容）、可追踪（每次复习记录 Flagged chunks）。如果你发现自己每次都"全对、没 flag 任何东西"，说明间隔可以拉大——你不是在偷懒，你是记性好。把时间花在真正有遗忘风险的 chunk 上。
