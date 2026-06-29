# 阅读与翻译策略：写英文 Prompt 时的高效处理

本场景的核心动作是**产出英文**（写 prompt、发 comment、组 search query），但这不意味着你不需要读英文——你需要先读懂 tool output、读懂已有的 issue 讨论、读懂 AI 返回的建议，才能写出对的英文。策略与读文档场景不同：你的阅读目标是**提取可复用的 chunks 和 patterns，判断自己该写什么**，而非理解工具的完整功能。

---

## 1. 快速浏览的内容（Skim）

**规则：如果一段英文不影响你接下来要写的 3-8 句内容，就浏览它。**

| 内容类型 | 示例 | 为什么可以浏览 |
|---|---|---|
| 他人 issue 的客套话 | "Thanks for reporting this! We really appreciate..." | 不影响你对 bug 本身的判断，直接跳到技术细节 |
| AI 返回的礼貌前缀 | "I'd be happy to help you with that! Here's a suggested approach:" | 跳过，只看 `Here's a suggested approach:` 之后的结构化输出 |
| 搜索结果的 snippet 摘要 | Google/GitHub 搜索结果下的小字预览 | 快速扫关键词判断相关性，逐词翻译浪费时间 |
| 长 issue 的跑题讨论 | 有人在 issue 里讨论一个不相关的 feature request | 除非你要参与那条分支讨论，否则跳过 |
| 已有 comment 中的重复确认 | N 条 `+1, same issue here` 评论 | 确认是同一个问题即可，每条都读是噪声 |

**练习**：打开一个活跃的 GitHub issue，看前 10 条评论。盖住所有非技术性语句——你仍然知道这个 issue 的结论吗？如果是，那些被盖住的内容就属于浏览范畴。

---

## 2. 精读翻译的内容（Deep Translate）

**规则：如果你需要基于这段英文写回复、改 query、或决定是否采取操作，就精确理解它。**

| 必须精读的内容 | 英文信号词 | 风险 |
|---|---|---|
| AI 对 prompt 的误解信号 | "I notice you said X. Did you mean...?" 或 AI 输出明显偏离预期 | AI 误解了你的某个词，不改 prompt 下次还会跑偏 |
| 维护者/协作者的技术追问 | "Can you share...", "What version of...", "Does this happen when..." | 漏掉一个问号等于无视对方，issue 可能被直接关掉 |
| 复现步骤中的精确指令 | "To reproduce, run...", "Steps: 1)... 2)..." | 你照着写但漏了一个环境变量，对方复现不了 |
| 错误信息的核心短语 | `Error: Cannot find module 'xxx'` — `Cannot find module 'xxx'` 就是搜索关键词 | 你搜错关键词，半小时找不到解决方案 |
| 搜索结果标题行 | 标题原文，不是 snippet | 标题决定你点不点进去，误判等于白花一次往返 |
| 你打算在 comment 中引用的原文 | 你想引用对方某句话作为你的论据 | 引用错了原文，你的整条回复建立在错误前提上 |

**示例**：AI 返回 `"The error suggests that PORT is not set. You can fix this by adding PORT=8080 to your .env file."` ——你必须精确读懂 `PORT is not set`（不是端口被占用，是根本没设），以及 `to your .env file`（不是 shell export），否则你写的 fix instruction 是错的。

---

## 3. 暂时忽略的内容（Ignore Temporarily）

**规则：如果它在接下来一小时内不影响你写出正确、够用的英文，就跳过。**

- **AI 输出的备选方案（Alternative approaches）**：先确认主方案能用，备选方案以后再看
- **完整 error stack trace 中非你代码的部分**：你的代码路径以上/以下的 frame 暂时跳过，先定位到你的文件 + 行号
- **长的 code block 中无关的配置样板**：一个 80 行的 `docker-compose.yml` 里只有两行跟你有关——直接跳到那两行
- **过长 issue 讨论（>30 条评论）**：先读 OP（原帖）、看 closing comment（如果已关闭）、扫 maintainer 的评论——中间 25 条 "我也有同样问题" 先跳过
- **搜索结果分页第 3 页以后**：先调整 query——大概率是你 query 没写好，不是答案不存在

**记忆口诀**："写英文之前，只读够用的英文。"

---

## 4. 结构优先阅读法（Structure-First Reading）

在逐句阅读之前，先识别文本的结构模式——不同类型的内容有固定结构，学会识别它们可以在 15-30 秒内定位关键信息。

**四步操作**：

1. **15 秒文本类型判断**：这是 issue？AI response？search result page？error log？——不读内容，先判断体裁
2. **定位固定锚点**：每种文本类型都有固定锚点位置——
   - **Issue**：OP（Original Post）→ maintainer 第一条回复 → 最后一条 closing/status comment
   - **AI response**：跳过第一句礼貌语 → 找第一个 code block 或 numbered list
   - **Error log**：找到你的文件名 → 看行号和 error type
   - **Search results**：只看标题行，snippet 扫关键词
3. **30 秒锚点扫描**：只看定位到的锚点区域，判断是否需要精读
4. **决定读写关系**：问自己「读完这个锚点后，我要写什么？」——写 reply？改 prompt？换搜索词？如果不需要产出，就不继续读

**本场景文本类型的结构规律**：

- **AI response 前半是解释（Why），后半是可执行内容（What to do）**——写 prompt 纠偏时，跳到 Why 部分找 AI 误解了你的哪个词
- **GitHub issue 的信号在最前和最后**：OP 定义问题本质，最后一条告诉你问题是否解决、怎么解决的
- **Error message 的关键信息在冒号后面**：`TypeError: x is not a function` ——冒号后的 `x is not a function` 就是你的搜索关键词

**练习**：拿一个你刚刚写的 prompt 和 AI 的真实回复。遮住回复的第一句话——你仍然知道 AI 是否按你预期执行了吗？如果不知道，说明你的 prompt 缺少明确的输出约束。

---

## 5. AI 辅助精准翻译（AI-Assisted Targeted Translation）

本场景的 AI 辅助翻译与读文档场景不同：你的目标不是理解整个段落，而是**确认一段英文对你接下来要写的英文意味着什么**。

**不要**把整个 issue 页面粘贴进翻译工具。你不需要翻译 whole thread——你只需要理解与你产出相关的 2-3 条关键信息。

**正确做法**：你识别锚点，AI 做语言精准确认，你产出可用的英文。

| 步骤 | 你的动作 | AI 的动作 |
|---|---|---|
| 1 | 结构扫描后，定位到需要回复/引用的那段英文 | —— |
| 2 | 提问："This comment asks for two things — what exactly are they?" 或 "Does 'not supported on Windows' mean it won't work at all, or just not tested?" | 精准解析语言含义，不添加多余信息 |
| 3 | 基于 AI 解析写出你的英文回复/prompt | —— |
| 4 | 把你写的英文发给 AI："Is this response technically correct and clear?" | 检查你的英文是否功能正确 |

**示例对话**：
- 你读到 maintainer 回复：*"We don't plan to add this in the near term, but PRs welcome if you need it sooner."*
- 你 → AI：*"Does this mean I can implement it myself and submit, or should I wait?"*
- AI 解释了隐含态度（不反对你实现，但团队不做）
- 你判断并写下回复：*"Understood. I'll open a draft PR this week — early direction would be great."*

**本场景 AI 使用原则**：
- **翻译 → 确认 → 产出**：不是一步完成，是三步流程。核心是第 2 步之后你脑中的判断和第 3 步的产出质量
- **不要问 "这段英文是什么意思"**——要问 "根据这段话，我这样回复是否准确？"

---

## 决策速查表

| 场景 | 行动 |
|---|---|
| 打开一个 issue，准备写 comment | 15 秒文本类型判断 → 读 OP + maintainer 最后一条 → 写回复 |
| AI 回复很长，你只需要知道是否按预期执行 | 跳到 AI 输出的最后一段（通常有结论），检查是否匹配你的意图 |
| 搜索结果前 5 条全是无关内容 | 不看内容详细描述，回搜索框改 query 关键词 |
| 看到 maintainer 问 "What version...?" 或 "Can you share...?" | 精读整条 comment，确认问了几件事，逐件回复 |
| 看到 error log，冒号后面有英文描述 | 精读冒号后的内容，用这段原文作为搜索 query 的一部分 |
| 准备引用别人的 comment 来支持你的论点 | 精读要引用的那两句，确认原文含义，避免基于错误理解引用 |
| 搜索结果标题包含你的关键词但 snippet 很奇怪 | 点击进去，快速定位到关键词出现的段落，只精读那一段 |
| Issue 讨论超过 30 条，你没时间从头读 | 不要全读。读 OP → maintainer 带 `✅` / `closed` 标记的评论 → 决定是否参与 |

---

## 核心原则

1. **读是为了写，不是为了读完。** 你读英文的唯一目的是产出下一句英文（prompt / comment / query）。能满足这个目标的阅读量就是对的阅读量。
2. **你的大脑负责判断——"要不要读""读完写什么"；AI 负责确认——"这句话的意思是不是我想的那样"。** 不要把判断外包给翻译工具，也不要把语言确认硬靠自己。
3. **结构优先，内容按需。** 15 秒判断文本类型 + 30 秒锚点扫描 = 你不会在错误的地方精读。在 AI 时代，定位信息比消化信息更重要。

应用这套策略后，你从「打开 issue 页面」到「发出第一条有效 comment」的时间应从 8-10 分钟（读完整个 thread + 纠结怎么写）压缩到 2-3 分钟（读 3 条关键 comment + 写出 3-5 句功能英文），同时回复准确度更高——因为你把注意力集中在了真正需要回复的信息上，而不是被 25 条 `+1, same here` 带偏。
