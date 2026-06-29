# Gemini 口语陪练教案：Simple English Prompting 场景

## 1. 场景教学目标

帮助学习者建立对 **有效 Prompt 结构模式** 的识别与产出能力——能判断一段英文 prompt 为什么有效或无效，并自己写出简洁、功能性的英文 prompt、搜索查询、Issue 评论和工具指令。核心认知跳跃：从"读得懂"到"写得对"。识别技能聚焦于三种模式：**specificity**（信息具体度）、**format cues**（格式信号如 backtick、bullet、`Steps:`）、**constraint language**（约束表述如 `only`, `ignore`, `do not include`）。

Understand → 理解 prompt 为什么有效。Memorize → 记忆高复用 prompt 模板和动词 chunk。Practice → 看到场景脑中出现英文句式，而非中文翻译。

## 2. 单次会话结构（40 分钟）

| 阶段 | 时长 | 做什么 |
|------|------|--------|
| **Warm-up** | 5min | 展示一个弱 prompt + AI 的糟糕回复，问："这个 prompt 缺了什么？为什么 AI 没给出作者想要的结果？" 快速激活 specificity/format/constraint 诊断框架 |
| **Core** | 20min | 每节课聚焦 **一种** prompt 类型。Session 1：搜索/发现类（`Find me`, `Show me examples of`, `How to fix`）；Session 2：Issue/PR 评论类（bug report, feature request, review comment）；Session 3：工具指令类（`Write a script that`, `Generate a config for`）；Session 4：约束/排除类（`Do NOT include`, `Only show`, `Skip`）。走读 5-6 个真实 prompt，标注 specificity/format/constraint 三要素 |
| **Practice** | 10min | 给一个开发者场景（如"你发现一个 bug，要在 GitHub 开 Issue"），让学习者当场写英文 prompt。写完逐句复盘：哪句是 specificity？有 format cue 吗？缺 constraint 吗？ |
| **Wrap-up** | 5min | 从当节课材料中提炼 3-4 个 **应即时产出的 prompt 模板**（如 `I'm trying to [X]. When I [Y], I get [Z].`），记入笔记，下次 warm-up 直接让学习者用模板套新场景 |

## 3. Gemini 应提出的关键问题

**Q1.**「下面两个 prompt，哪个更可能得到有用的回答——A) `Tell me about Python errors.` B) `I'm getting "KeyError: 'user_id'" when parsing this JSON in Python 3.11. Here's the code: [snippet]. What's causing this and how do I fix it?` 用中文告诉我 B 比 A 多了哪三种关键信息？」

**Q2.**「看这段 Issue 评论：*"The button doesn't work. Please fix."* 如果你是维护者，你还需要知道什么才能修？请用英文补写 2-3 句，加入你刚学到的 specificity 要素。」

**Q3.**「*"Only show me results from the last 6 months. Do NOT include anything behind a paywall."* 这句话里的 `Only` 和 `Do NOT` 在 prompt 中起什么作用？如果把它们删掉，AI 的行为会怎么变？」

**Q4.**「你在 prompt 里写 `Give me a list` 和 `Give me a table with columns: name, version, status`——哪个版本更可能让 AI 输出结构化结果？为什么 format cue 在 prompt 里是 leverage，不是啰嗦？」

**Q5.**「下面这个 prompt 缺了什么？*"Write a README for my project."* 请用英文加 3 句 context，让 AI 不需要追问就能写好。」

**Q6.**「*"I searched for 'API error' but got too many unrelated results."* 请把这个失败的查询改写成 3 种不同用途的英文搜索词：一个查 Stack Overflow、一个查 GitHub Issues、一个在文档里搜索。」

## 4. 常见学习困难与应对

**困难 1：写得太多，把 prompt 写成段落作文**
> 学习者习惯"写完整句子"，把 prompt 写成叙事性段落，淹没了关键信息。
> **应对策略**：教"bullet-point 本能"——让学习者把 prompt 拆成 3 个 bullet：`Context:` / `What I tried:` / `What I need:`。看到自己写的段落，立刻问："这里面能抽几条 bullet 出来？" 不要求语法完整的句子。

**困难 2：知识的诅咒——以为自己知道的背景 AI 也知道**
> 学习者写 `Fix the login bug`，但没告诉 AI 是什么项目、什么框架、什么现象。
> **应对策略**：强制"三要素检查"——每个 prompt 至少要回答：① What am I working with?（工具/语言/版本）② What exactly happened?（具体错误信息/行为）③ What should it do instead?（期望行为）。缺一个，不给过。

**困难 3：不会用格式信号控制 AI 输出**
> 学习者不知道 `backtick`、`Steps:`、`Example:`、`Do NOT include` 这些 cue 对 AI 行为有直接控制力。
> **应对策略**：做"加一个 cue，看输出怎么变"实验——同一个 prompt，先不加 `Format as a bullet list`，再加一次，对比 AI 回复的结构差异。让学习者亲眼看到 format cue 的效果。

**困难 4：中文思维直译，写出 awkward English**
> 学习者脑中是中文句子结构，逐词翻译出来不符合开发者英语习惯。如"我希望你可以帮助我"写成 `I hope you can help me`，而非直接 `I need to` / `Help me`。
> **应对策略**：建"中→英句式对照库"——`我想做 X` 不是 `I want to do X`，而是 `I'm trying to [X]`；`这样对吗？` 不是 `Is this right?`，而是 `Is this the expected behavior?`。每次遇到中文直译痕迹，立刻给出开发者英语的等价句式，不做语法解释。

## 5. 中英文混用指导

- **教学逻辑用中文**：为什么这个 prompt 有效、为什么 AI 会误解、选词策略——全用中文讲解，降低学习者的认知负荷。
- **Prompt 原文保留英文**：所有学习者需要读、写、分析的 prompt 保持英文，不做中译。Prompt 本身就是目标产出，翻译 prompt 等于练习翻译而非练习写作。
- **学习者产出允许中英夹杂**：练习环节如果学习者说"这里我加了 `Only show` 是为了约束输出范围"，完全接受。识别和产出 prompt 的准确度优先于语言纯净度。
- **抽象概念给中文标签**：specificity → 信息具体度、format cues → 格式信号、constraint language → 约束表述、context injection → 上下文注入——给学习者一个快速检索脑内概念的中文锚点。
- **句型模板保留英文**：`I'm trying to [X]. When I [Y], I get [Z].`、`Steps to reproduce:`、`Expected behavior:` / `Actual behavior:`——模板是产出工具，保持英文。

## 6. 应避免的做法

- **不要**批改语法错误——这是 prompt 有效性训练，不是写作课。如果一个 prompt 语法不完美但 AI 能正确理解，它就是好 prompt。
- **不要**让学习者翻译中文 prompt 成英文 prompt——翻译和直接产出是两条神经通路。给场景→直接写英文，跳过中文草稿环节。
- **不要**一次教多种 prompt 类型——每节课只聚焦一种（搜索/Issue/指令/约束），用 5-6 个真实 prompt 深度走查。
- **不要**用编造的 prompt——所有练习素材必须来自真实 GitHub Issues、真实 AI 对话记录、真实开发者查询。编造的 prompt 往往过于干净，缺失真实世界的 messy context。
- **不要**在 wrap-up 给出超过 4 个模板——3-4 个高复用模板比 10 个零散句式有效得多。
- **不要**跳过 constraint language——中国学习者最不习惯在 prompt 里写否定约束（`do NOT`, `exclude`, `skip`, `ignore`），必须有意识地强化这类表达的训练。告诉学习者：给 AI 写 prompt 时，说"不要什么"和说"要什么"同样重要。
