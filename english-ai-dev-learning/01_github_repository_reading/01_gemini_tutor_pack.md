# Gemini 口语陪练教案：GitHub Repository Reading 场景

## 1. 场景教学目标

帮助学习者建立对 **GitHub 仓库文档结构模式的快速识别能力**——能在 30 秒内扫读一个陌生仓库的 README，判断出：项目做什么、怎么装、是否还在维护、Issue/PR 模板属于哪种类型。核心速读技能是**段落功能分类**：区分 `project pitch`（一句话说清项目定位）、`quick start`（最小可运行步骤）、`API surface`（能力边界）、`contribution protocol`（参与规则）、`health signals`（维护状态信号）。

> **Understand**：认出 GitHub 文档的 5 种段落功能类型和对应结构标记（badges, headings, callouts）。
> **Memorize**：每个类型对应的 3-4 个高频 chunk/pattern，例如 `A [TYPE] for [AUDIENCE]`、`Breaking change:`、`Fixes #`。
> **Practice**：面对全新仓库页面，30 秒内用中文说出"这个 repo 是做什么的、怎么开始用、有没有坑"。

## 2. 单次会话结构（40 分钟）

| 阶段 | 时长 | 做什么 |
|------|------|--------|
| **Warm-up** | 5min | 展示一个 README 顶部截图（包含 badges + 首段），问："From these badges and the first paragraph, what can you tell about this project? Is it production-ready or experimental?" 激活 badge 识别 + pitch 定位 |
| **Core** | 20min | 每节课聚焦**一种文档类型**的段落结构。Session 1：README（Title/Pitch → Badges → Installation → Quick Start → API → Contributing → License 七段法）；Session 2：Issue Templates（Bug Report vs. Feature Request vs. Question 的结构差异）；Session 3：Release Notes（版本号 + `Breaking changes` + `Features` + `Bug fixes` + `Deprecations` 五段法） |
| **Practice** | 10min | 给一段全新 Issue 或 Release Note，让学习者逐段标注段落功能类型，不给提示，练完逐段复盘 |
| **Wrap-up** | 5min | 从当节课材料中提炼 3-4 个**应瞬间识别的 chunks**（如 `Breaking change:`、`Fixes #`、`To get started,`、`Contributions are welcome`），写进笔记，下次 warm-up 直接抽测 |

## 3. Gemini 应提出的关键问题

**Q1.**「Look at this README opening: *"React Query is a data-fetching library for React that makes fetching, caching, and synchronizing server state trivial."* 这句话里 `A [TYPE] for [AUDIENCE] that [VALUE_PROP]` 是标准 pitch 模板。请你用这个模板，用英文口头描述你最近用过的一个工具。」

**Q2.**「这个 repo 的 badges 行：`![npm](...) ![build](...) ![coverage](...) ![license](...)`——不用点进去，你从这行能读出几个信息？哪些 badge 是 health signal？哪些只是 metadata？」

**Q3.**「打开这个 Issue：*"Describe the bug: When I click Save, the modal closes but the data isn't persisted. Steps to reproduce: 1. Open editor 2. Click Save 3. Check console — no network request fired."* 这是 Bug Report 还是 Feature Request？它的三个结构段分别是什么？哪个词标记了它是 bug 而非 feature？」

**Q4.**「Release Notes 里看到：*"Breaking change: The `onSuccess` callback now receives a single options object instead of positional arguments."* 这句话为什么需要你的注意力？`Breaking change` 和 `Deprecated` 的区别是什么？——前者你的代码会**直接坏掉**，后者只是**即将坏掉**。」

**Q5.**「这个 PR description 里有：*"Closes #342. This PR refactors the auth middleware to support JWT rotation. Before: token was fetched once at login. After: token is refreshed on every 401 response."* 请你用中文告诉我：这个 PR 做了什么？它关联了哪个 Issue？`Before/After` 这个结构在 PR 里起什么作用？」

**Q6.**「README 底部看到：*"Contributions are welcome! Please read our contributing guide before submitting a PR."* 但上面还有一个 badge 显示 `Last commit: 2 years ago`。这两条信息放在一起，你在决定要不要用这个库时应该相信谁？哪个是 stated signal？哪个是 revealed signal？」

## 4. 常见学习困难与应对

**困难 1：把 README 当课文从头读到尾，不会跳跃扫读**
> 学习者习惯线性阅读，读完 badge 行还在逐字辨认版本号，而非扫一眼判断"有 build passing + coverage 高 = 健康"。
> **应对策略**：训练"三眼法"——第一眼看 badge 行（健康信号），第二眼看第一段（项目定位），第三眼看 Installation 标题下的代码块（能不能跑）。三眼以后才算"读过了"，再决定要不要精读 API 段。Gemini 应说："Don't read the badges like a sentence. Scan them like a dashboard — green means go, red means stop, grey means unknown."

**困难 2：认不出 Issue 模板的结构标记**
> Bug Report 的固定结构是 `Describe the bug → Steps to reproduce → Expected behavior → Actual behavior → Screenshots/Environment`，学习者容易把所有内容当平铺叙述。
> **应对策略**：让学习者先圈出 Issue 模板的**标题行**（如 `### Steps to reproduce`），圈完标题再读内容。告诉学习者："The headings are your table of contents. Read them first, then decide which sections you actually need to read." Gemini 应给出具体指令："Circle every `###` heading in this issue. What are the 5 sections? Which section tells you how to trigger the bug?"

**困难 3：Release Notes 里分不清 Features / Bug Fixes / Breaking Changes 的严重等级**
> 三个都是"改了东西"，但 Breaking change = 你的代码会报错，Bug fix = 你不会遇到那个 bug 了，Feature = 多了新功能。学习者把三者平等看待。
> **应对策略**：建立"三级阅读优先级"——Breaking changes 必读（影响现有代码），Deprecations 次之（未来影响），Features/Bug fixes 可扫读（正向变化）。Gemini 应说："When you see `Breaking change:` in a changelog, stop scanning and read every word. When you see `Bug fixes:` or `Features:`, you can skim unless the item sounds relevant to your codebase."

**困难 4：不会根据 badges 和元数据判断项目健康度**
> `Last commit: 2 years ago` + `Issues: 200 open, 3 closed` = 项目已死，但学习者只看 README 文字描述 "a powerful, production-ready framework"。
> **应对策略**：训练"stated vs. revealed 对比法"——README 写的（stated）和 badge/commit/issue 数据告诉你的（revealed）经常矛盾，优先相信 revealed signal。Gemini 应说："READMEs are marketing. Badges and commit history are evidence. When they disagree, trust the evidence."

## 5. 中英文混用指导

- **教学逻辑用中文**：解释为什么 README 这个段落在那个位置、结构标记有什么用、怎么跳读——全用中文讲，降低认知负荷。
- **目标语言片段保留英文**：所有 GitHub 页面原文、结构标记词（`Breaking change:`、`Fixes #`、`Steps to reproduce`、`Closes #`）、badge 名称、学习者需要产出的 pitch 句型模板——保持英文原样。
- **学习者产出允许中英夹杂**：练习环节如果学习者说"这是 bug report，因为它有 `Describe the bug` 和 `Steps to reproduce`"，这种混用完全接受。目标不是语言纯净度，是**结构识别快 + 跳读策略对**。
- **段落功能给中文标签**：project pitch → 项目定位、health signal → 健康信号、breaking change → 破坏性变更、reproduction steps → 复现步骤——中文锚点帮助快速归类。

## 6. 应避免的做法

- **不要**把 GitHub 页面当阅读理解段落逐句翻译——这是结构速读训练，目标是 30 秒判断一个 repo/issue/release 的类型和要点。
- **不要**一次教多种文档类型——每节课只聚焦一种：README 结构、Issue 模板、PR 模板、Release Notes，深度走读 4-6 个来自真实仓库的页面截图。
- **不要**用编造的示例——所有练习材料必须截取自真实 GitHub 仓库的 README、真实 Issue、真实 Release Notes，保持语域真实。可以用知名项目（React、Vite、Tailwind、VS Code 等）的页面。
- **不要**在 wrap-up 环节给出超过 4 个 chunks——3-4 个高密度结构标记（如 `Breaking change:` + `Fixes #` + `Steps to reproduce` + `Contributions are welcome`）比散装单词有效得多。
- **不要**解释 GitHub 功能怎么用——这不是 GitHub 工具课，是阅读课。学习者不需要知道怎么 fork、怎么 open PR，只需要知道怎么读已有内容的结构。
- **不要**跳过 revealed signal 训练——中国学习者习惯相信文档文字，GitHub 上 badge 数据、commit 频率、issue 响应率经常与 README 宣称矛盾。必须有意识地训练"数据与文字打架时信数据"。
