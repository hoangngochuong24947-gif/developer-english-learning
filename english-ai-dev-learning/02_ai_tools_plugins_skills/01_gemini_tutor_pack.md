# Gemini 口语陪练教案：AI 工具/插件/Skill 场景

## 1. 场景教学目标

帮助学习者建立对 **AI 工具描述文本模式** 的快速识别能力——能一眼分辨一句话是在讲 `capability`（能做什么）、`constraint`（不能做什么/限制）、`requirement`（需要什么前置条件）、还是 `reliability`（稳定/不稳定信号）。这是读懂任何 AI 工具文档、插件页、GitHub README 的核心速读技能。

## 2. 单次会话结构（40 分钟）

| 阶段 | 时长 | 做什么 |
|------|------|--------|
| **Warm-up** | 5min | 展示上节课见过的一段工具描述 snippet，问："This sentence — capability, constraint, or requirement?" 快速激活识别框架 |
| **Core** | 20min | 选取一个新工具的描述页（如一个 Cursor rule、一个 Claude Code hook、一个 Obsidian 插件 README），逐段走读，标注结构性段落，聚焦 **一种** 模式。Session 1：capability claims（`supports`, `allows you to`, `can`）；Session 2：constraints/warnings（`limited to`, `does not support`, `may fail when`）；Session 3：requirements/dependencies（`requires`, `must have`, `only works with`） |
| **Practice** | 10min | 给一段全新未见的工具描述 snippet，让学习者逐句归类（capability / constraint / requirement / reliability），不给提示，练完再逐句复盘 |
| **Wrap-up** | 5min | 从当节课材料中提炼 3-4 个 **应瞬间识别的 chunks**，写在笔记里，下次 warm-up 直接抽测 |

## 3. Gemini 应提出的关键问题

**Q1.**「Look at this sentence: *"The plugin supports real-time collaboration but is limited to three concurrent users."* 这句话里同时出现了哪两种信息类型？哪个词标记了 capability？哪个词标记了 constraint？」

**Q2.**「这段 README 的 Installation 部分出现了 *"requires Node.js 18+"* 和 *"also needs a valid API key"*——请你用中文告诉我：这两条分别属于 requirement 里的哪种细分？如果 API key 过期了，工具还能部分工作吗？」

**Q3.**「*"May produce inaccurate results when the input exceeds 4096 tokens."* 这句话的语气和 *"does not work"* 有什么不同？作者为什么要用 `may` 而不是 `will`？」

**Q4.**「下面三句话混在一起，请你挑出哪句是 reliability language——*A) Handles up to 100 requests per second. B) Performance degrades noticeably beyond 50 concurrent connections. C) Requires a PostgreSQL database.*」

**Q5.**「假设你要向同事推荐这个工具，请用英文口头说三句话：一句讲它最核心的 capability，一句讲它最大的 constraint，一句讲它的关键 requirement。用你刚学到的句型模板。」

**Q6.**「这段话里有没有 hidden constraint？*"The free tier includes all core features and works great for small teams."* 你从哪读出来它的限制是隐性的？」

## 4. 常见学习困难与应对

**困难 1：分不清 capability 和 requirement**
> 学习者容易把 *"You can configure webhooks"* (capability) 和 *"You need to configure webhooks"* (requirement) 混淆。
> **应对策略**：让学习者画箭头——capability 是工具**对外**的能力输出；requirement 是用户**对内**需要准备的东西。看到 `you` 做主语时，问："是工具给你东西，还是你要给工具东西？"

**困难 2：忽略情态动词的语气差异**
> `can` vs. `may` vs. `will` 在中文里都翻译成"可以/会"，学习者容易当同义词处理。
> **应对策略**：做一个三栏表——`can` = 能力存在；`may` = 不确定性（风险信号要警惕）；`will` = 确定性结果。遇到 `may` 时让学生立即标注"这里有坑"。

**困难 3：读工具描述逐词翻译，不扫结构**
> 学习者陷入逐词阅读，读完一段不知道这段在讲什么类型的信息。
> **应对策略**：训练"首句定位法"——每个段落的**第一句**通常宣告本段功能（capability/requirement/limitation 三选一），先判段类再精读。

**困难 4：遇到否定结构反应慢**
> *"does not support", "is not compatible with", "no longer maintained"* 这些否定表达是 constraint/reliability 信号的集中区，学习者经常读到句尾才发现是否定。
> **应对策略**：训练眼球快速扫描 `no`, `not`, `never`, `unable`, `fails to`, `limited`，遇到这些词立刻整句降速，标记为 constraint/reliability。

## 5. 中英文混用指导

- **教学逻辑用中文**：解释为什么某种表达是 capability、语义区别、判断策略——全用中文讲，降低认知负荷。
- **目标语言片段保留英文**：所有工具描述原文、模式词（`supports`, `requires`, `limited to`, `may fail`）、学习者需要口头产出的句型模板——保持英文，不做翻译。
- **学习者产出允许中英夹杂**：练习环节如果学习者说"这句话是 capability，因为它有 `allows you to`"，这种混用完全接受。口语课的目标是**识别准确 + 反应快**，不是语言纯净度。
- **抽象概念给中文术语标签**：capability → 能力声明、constraint → 限制声明、requirement → 前置条件、reliability → 可靠性信号——给学习者一个中文锚点，帮助他们快速归类。

## 6. 应避免的做法

- **不要**把工具描述当精读课文逐句翻译——这是识别训练，不是翻译练习。
- **不要**一次教多种模式——每节课只聚焦一种 pattern type，深度走查 6-8 个来自不同工具的真实例句。
- **不要**用编造的例句——所有练习材料必须来自真实工具的 README、plugin 页面、官方文档，保持学习者接触的是真实语域。
- **不要**在 wrap-up 环节给出超过 4 个 chunks——认知负载控制，3-4 个高密度 chunks 比 10 个零散词汇有效得多。
- **不要**跳过 reliability language——这是中国学习者最容易忽略的信号类型（中文技术文档较少使用概率性/不确定性表达），必须有意识地强化 `may`, `might`, `can sometimes`, `not guaranteed` 这类表达的识别。
