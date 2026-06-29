# First Principles

The underlying logic a learner must understand before memorizing details.

---

## 1. Information Priority: Why the Actionable Instruction Goes First

你写 prompt 时面对的不是一个人——面对的是一个 token 序列，模型对序列不同位置的关注度不同。开发者发现：**把最核心的约束放在最前面和最靠近指令末尾的位置，模型的执行准确率最高**。中间段落是"信息衰减区"。

对比两段 prompt：

> "I need you to look at some code for me. It's a Node.js backend and I'm worried there might be bugs. Can you help me find them?"

> "You are a senior backend engineer reviewing a PR. Flag only correctness bugs and security issues. Ignore formatting changes."

第二段开头的两句话已经定义了角色 + 任务 + 边界。第一段说了四句，模型还不知道你要它干什么——**信息优先级错了，token 燃烧了但没有产出**。

这条原则在 GitHub Issue comment 里同样成立：先说结论（"I can reproduce this on v2.4.1"），再给复现步骤，最后贴环境信息。**你的读者（人和 AI）都用前 3 秒决定继续读还是跳过——把判决结果放到最前面。**

---

## 2. Constraint Density Determines Output Quality

决定 prompt 输出质量的第一变量不是你的英文词汇量，而是**约束的数量和精度**。

| 约束等级 | 示例 | 输出质量 |
|---------|------|---------|
| **No constraint** | "Find bugs in this code." | 随机方向，不可预测 |
| **One constraint** | "Find bugs in this code. Focus on null pointer errors." | 方向对，但格式不可控 |
| **Multi-constraint** | "Find bugs in this code. Focus on null pointer and race condition errors. Output each finding as: FILE — LINE — SEVERITY — EXPLANATION. If no findings, return `No issues found.`" | 方向 + 格式 + fallback 都定义了 |

约束类型并不等权。按优先级排序：**output format > scope boundary > role framing > tone/style**。Format 是最强的约束——你告诉模型"Output as JSON with keys: file, line, severity"，它几乎一定会产出结构化数据。Tone 是最弱的约束——即使你写了"be friendly"，模型也不会因为你没写就自动变得 unfriendly，但 format 你不写就没人替你定义。

---

## 3. The Prompt-Response Contract

每一条 prompt 都在隐式地签订一份**输出契约**。你定义了 expected output shape；模型用训练分布里最接近的 pattern 去填充。当返回结果不对时，不是模型"不懂英文"——是你的契约缺少关键条款。

契约的四个核心条款：

1. **Role clause** — 划定输出口径：`"You are a senior backend engineer"` 和 `"You are a junior intern learning the codebase"` 产出的回答质量、假设前提、谨慎程度完全不同。
2. **Scope clause** — 划定搜寻空间：`"Only check files in src/api/ for authentication bypass risks."`
3. **Format clause** — 划定输出结构：`"Output as a single JSON object. Do not wrap in markdown code fences."`
4. **Fallback clause** — 划定空结果行为：`"If no issues found, respond with exactly: No issues detected."`

签好这四条，你的 prompt 从"希望模型做某事"升级为"要求模型在指定空间内产出指定形状的结果"——这是 **prompt engineering 的本质**，跟英文好不好没有直接关系。

---

## 4. Search Query as Deconstructed Intent

搜索框里的英文是一个**信息密度最大化游戏**。GitHub search、Stack Overflow、Google 的 tokenizer 都会自动丢掉 stop words（a, the, is, of, to）。你写完整句子只是浪费了字符配额。

| 自然语言 | 搜索 query |
|---------|-----------|
| "How do I pass custom headers in a fetch POST request in JavaScript?" | `fetch POST custom headers JavaScript` |
| "I'm getting an error that says 'Cannot find module' when I run my Next.js build" | `"Cannot find module" next.config.ts build` |
| "Is there an issue about the async race condition bug in the login flow?" | `is:issue label:bug async race condition login` |

规则很简单：**保留信息载体词（名词、动词、错误信息原文），删除功能词，用引号锁定精确匹配的 error message，用 filter 语法（`is:issue`, `label:`, `org:`）替代描述性文字**。这不是"英文不对"——这是搜索引擎的方言，是一种更高效的英文。

---

## 5. The "Enough Context to be Actionable" Principle

GitHub Issue comment 和 CLI instruction block 有一个共同的底层逻辑：**消除往返**。你每漏掉一个关键信息，对方就要回一条 `"What version are you on?"` 或 `"Can you share the full error log?"`——每一轮往返至少一天。

一个"可行动"的 Issue comment 模板是固定的三个部分：

```
I can reproduce this on [VERSION] with [ENVIRONMENT].

Steps:
1) [COMMAND or ACTION]
2) [COMMAND or ACTION]
3) [COMMAND or ACTION]

Expected: [WHAT YOU EXPECTED]
Actual: [WHAT HAPPENED — paste the exact error output]
```

三个部分各对应一个缺失就会触发追问的变量：环境、复现路径、期望和实际的差距。这不是"写作格式要求"——这是**分布式协作的最低通信协议**。少一个字段就多一次往返。

---

## 6. Few-Shot as Pattern Induction

当你描述一段输出格式时，你用的是 rules；当你贴一个输出示例时，你用的是 pattern。开发者反复验证了一条经验：**一个 example 的约束力超过三段 format description**。

> "Output as JSON." （弱约束——模型可以产出任何 JSON 结构）

> "Output as JSON. Example: `{"route": "/api/login", "method": "POST", "auth_required": true}`" （强约束——模型有了具体的 shape 可以模仿）

这不是英语教学理论，是 **inductive bias at inference time**——你提供的 example 把输出空间从一个"所有可能的 JSON"压缩到"所有像这个 example 的 JSON"。两个 example（few-shot）再压缩一次；三个 example 通常足够锁定格式。超过五个 example 后改进幅度骤降——**diminishing returns at 5+ shots**。

Zero-shot（不给 example）适合格式自由的回答型任务，few-shot（给 2-3 个 example）适合格式要求精确的提取/分类/结构化输出任务。选择的关键词不是"我的英文够不够好"，而是"输出格式的宽容度有多大"。

---

## 7. Common Misconceptions

**误区一："好英文 = 好 prompt"**
语法完美的 prompt 可以产出完全没用的结果，语法粗糙但约束精确的 prompt 可以一次命中。Prompt 质量的第一变量是**约束设计和信息排序**，不是语法正确度。`"Show every route that takes user input. Table. Columns: route, method, input fields."` 这种破碎英文的 prompt，执行效果远超一段语法完美但什么都没指定的长段落。

**误区二："prompt 越长越好"**
Prompt 写到一定程度后，每追加一段新约束，旧约束的被关注度就降低——这是 **context window 内的注意力稀释效应**。如果你的 prompt 超过 2000 个 token 还没说清楚核心任务，不是细节不够，是你还没想清楚要什么。先把任务拆成多个单一目标的 prompt，比在一个 prompt 里堆砌所有要求更可靠。

**误区三："AI 理解自然语言，直接聊天就行"**
人类对话依赖大量共享上下文（你知道我在说什么项目，我知道你昨天改了什么代码）。AI 没有这些——它只有你当前对话窗口里的文本。你省略的每一个关键前提，模型都会用训练分布的最常见情况去填补，而那个填补可能跟你的实际情况毫无关系。**写 prompt 的原则是"过度解释"，不是"点到为止"**。

**误区四："Search query 写完整句子搜得更准"**
搜索引擎的索引建立在 tokenization 之上，function words 在索引阶段就已经被丢弃。你的完整句子被拆成 tokens 之后，`the`, `is`, `a` 这些词不参与匹配——它们在结果排序时权重为零。写完整句子不会让你搜得更准，只会让你输入更慢。

---

> These six mental models and four misconception checks aim not to teach you English vocabulary or grammar. They aim to teach you how information flows through prompts, search queries, and developer comments — why certain patterns emerge and why certain forms succeed. Once you see the logic, the English itself becomes a tool, not a subject.
