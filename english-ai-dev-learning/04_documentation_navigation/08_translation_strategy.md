# 阅读与翻译策略：技术文档的高效导航

面对官方技术文档（quickstart, user guide, API reference, tutorial, examples, changelog），你不是来学英语的，你是来找答案的。文档导航的核心能力不是精读，而是**判断"这一页/这一段需要多少注意力"**。以下五个策略帮你建立从"全部精读"到"分层处理"的决策框架。

---

## 1. 快速浏览的内容（Skim）

**规则：文档区块的"信息密度"越低，越可以浏览。** 信息密度 = 每个句子包含的可操作信息的比例。

| 内容类型 | 文档中的典型示例 | 为什么可以浏览 |
|---|---|---|
| Quickstart 的叙述性引导 | "In this guide, you'll build a simple to-do app using React and Firebase. By the end, you'll understand..." | 知道目标即可，操作步骤在紧跟的代码块里 |
| 概念性概述段落 | "A middleware is a function that sits between the request and the response, inspecting or modifying..." | 如果你是来找 API 用法的，概念解释可以跳过 |
| 示例代码块 | 完整的 `app.js` / `server.py` 样板文件 | 扫一遍文件结构，复制关键片段即可跑通 |
| Tutorial 步骤编号和标题 | "Step 1: Set up your project\nStep 2: Install dependencies\nStep 3: Create your first route" | 步骤标题是路标，不需要翻译，跟着做就行 |
| 页面侧边栏/目录树 | Sidebar: "Getting Started > Installation > Quickstart > Core Concepts > ..." | 这是导航工具本身，不是阅读对象 |

**练习**：打开任意框架的 Getting Started 页面。只读代码块和每个段落的最后一句——90% 的情况下，你仍然能完成 setup。

---

## 2. 精读翻译的内容（Deep Translate）

**规则：如果误解这句话会导致你用错 API、选错版本或忽略关键约束，必须精确翻译。**

| 必须精读的内容 | 英文信号词/句式 | 误解风险 |
|---|---|---|
| 版本/环境要求 | "This guide assumes you are using v4.x or later", "Requires Node.js 18+" | 版本不匹配，整篇 tutorial 的代码跑不起来 |
| API 方法签名 | `getUser(id: string, opts?: Options): Promise<User \| null>` | 参数类型/顺序搞错，调用直接报错 |
| 弃用/迁移说明 | "Deprecated since v3. Use `fetchData` instead", "This method will be removed in the next major release" | 代码上线后用到被移除的方法，静默报错 |
| 已知限制/边界条件 | "Note: this endpoint has a rate limit of 100 requests per minute", "Does not support streaming responses" | 功能设计时没考虑限制，后期重构代价巨大 |
| Changelog 中的 Breaking Changes | "BREAKING: `onSuccess` callback signature changed — now receives `{data, meta}` instead of `data`" | 升级后回调参数变了，整个功能静默失效 |

**示例**：API reference 中看到 `"Returns null if the resource is not found, does NOT throw."` ——每个词都关系到你的错误处理逻辑。返回 `null` 意味着你必须写 null check，不抛异常意味着 try-catch 不会捕获这个情况，漏掉这一点 bug 就埋下了。

---

## 3. 暂时忽略的内容（Ignore Temporarily）

**规则："接下来一小时"法则——如果一段内容不影响你接下来一小时的任务推进，现在就跳过。**

| 暂时忽略的内容 | 忽略的原因 | 什么时候回来看 |
|---|---|---|
| 贡献指南（Contributing Guidelines） | 你不是来提交 PR 的 | 决定长期使用此项目后再看 |
| 社区行为准则（Code of Conduct） | 不影响你调用 API | 参与社区讨论前扫一眼 |
| 完整 Changelog 历史（v0.1 ~ 当前） | 你只需要你用的那个版本区间的变更 | 计划升级版本时查对应版本段 |
| 高级配置选项（Advanced: custom serializers, custom transport layer...） | 默认配置能跑起来就先不折腾 | 遇到性能瓶颈或特殊需求时再回溯 |
| 底层架构说明（"Under the hood, we use a custom B-tree implementation..."） | 不影响 API 调用方式 | Debug 诡异行为时可能需要理解底层 |

**记忆口诀**："如果它不在接下来一小时的任务路径上，就不值得读。"

---

## 4. 结构优先阅读法（Structure-First Reading）

技术文档不是线性读物——它是网状信息。结构优先的意思是在读任何一句话之前，先建立"信息地图"。

**四步操作（针对文档导航场景定制）**：

1. **10 秒判断文档类型**：看 URL 路径或页面标题——这是 quickstart? tutorial? API reference? changelog? 不同类型对应完全不同的阅读深度。
   - Quickstart/Tutorial → 跟着代码走，文字是辅助
   - API Reference → 只看你需要的 endpoint/method，其余是字典
   - Changelog → 只读你当前版本到目标版本之间的条目
   - User Guide → Concept 部分浏览，How-to 部分精读

2. **30 秒标题扫描**：快速扫所有 `h2` / `h3`，在心里给每个章节打标签：**BROWSE**（浏览）/ **READ**（精读）/ **SKIP**（跳过）

3. **1 分钟定位入口点**：问自己——"我现在需要什么？"
   - 需要跑起来 → 跳 Quickstart
   - 需要具体方法的参数 → 跳 API Reference 中该方法的 signature + Parameters 表格
   - 需要升级版本 → 跳 Changelog 对应版本段 + Migration Guide
   - 遇到报错 → 跳 Troubleshooting / Known Issues / Common Mistakes

4. **定向精读**：只对打了 **READ** 标签的章节逐句处理，其余章节不分配注意力。

**练习**：找三个不同类型的文档页面（一个 quickstart，一个 API reference 章节，一个 changelog），给每个页面的每个 h2 打 BROWSE / READ / SKIP 标签。对比你的标记——API reference 的 SKIP 率应该远高于 quickstart 的 SKIP 率，如果差不多，说明你还在"全部精读"模式。

---

## 5. AI 辅助精准翻译（AI-Assisted Targeted Translation）

文档导航场景中，AI 的最大价值不是翻译，而是**帮你定位**——你要找的信息藏在文档的哪个角落，哪一段值得精读。

**三种正确用法**：

| 场景 | 你对 AI 说的话 | AI 的输出 |
|---|---|---|
| 在 navigation sidebar 里迷路了 | "I'm trying to find how authentication middleware works in this framework. The docs have sections: 'Getting Started', 'Guide', 'API Reference', and 'Advanced'. Which section should I look in first?" | AI 告诉你先去 Guide > Middleware，必要时再查 API Reference 中对应方法的签名 |
| API reference 太长不想全读 | "Here's a method from the API reference: `createClient(config?: ClientConfig): Client`. What are the required fields inside `ClientConfig`, and what do they control?" | AI 帮你从大段文字中提取必填字段列表及其作用 |
| Changelog 条目太多无从下手 | "I'm upgrading from v2.1 to v3.0. Here's the relevant changelog section [paste]. Which breaking changes affect me if I only use the `query` and `mutate` methods?" | AI 帮你筛选出你实际用到的方法的 breaking changes |

**不要做的事**：把整个 API reference 页面丢给 AI 说"帮我翻译"——翻译出来的 3000 字你还是要自己读。**定位 → 提取 → 验证** 三步走，比全页翻译高效 10 倍。

**示例对话**：
- 你 → AI：*"I'm reading the React Router v7 migration guide. One entry says: 'The `element` prop on `<Route>` now accepts `ReactNode` instead of `ReactElement`, which means you can pass fragments without a wrapper.' Confirm: does this mean I can now do `<Route element={<>Hello</>}>` without wrapping it in a `<div>`?"*
- AI 给出确认和说明
- 你判断：「好的，这意味着之前在 Route 外包 div 的写法现在可以简化了」

---

## 决策速查表

| 场景 | 行动 |
|---|---|
| 刚打开一个陌生的文档站 | 先看 URL 路径判断文档类型（/docs/getting-started, /reference/api, /changelog）→ 切换对应阅读模式 |
| 看到一个 "## Quickstart" 章节 | 跟着代码走，文字是辅助说明，不需要逐句翻译 |
| 看到 API reference 中一个方法的 Parameters 表格 | 只看 Name / Type / Required 三列，Description 列快速浏览了解即可 |
| 看到 Changelog 条目以 "BREAKING:" 开头 | 停住逐词精读，确认你的代码是否需要修改 |
| 看到 "Note:", "⚠️ Important:", "Caution:" 前置标记 | 先判断是 warning（必须处理）还是 supplementary note（知道就好），前者精读后者浏览 |
| 文档 sidebar 有 50+ 个页面 | 用第 4 节的"定位入口点"逻辑定向跳转，绝对不要按顺序读 |
| Tutorial 步骤里跳出大段解释文字 | 先看代码块能不能跑通，能跑就跳过解释文字 |
| 在文档内搜索关键词没找到想要的内容 | 换一种表述再搜（如 `auth` → `authenticate` → `login` → `session`），仍找不到就用 AI 帮你定位 |

---

## 核心原则

1. **文档是工具，不是教材。** 不要抱着"读完这一章"的心态——抱着"找到这一个问题的答案"的心态进来。
2. **不同的文档类型对应不同的阅读深度。** Quickstart 投入 10% 的注意力跟代码走即可；API reference 是字典式查用；Changelog 的 BREAKING 条目必须 100% 精读。
3. **你的大脑负责判断"读什么"，AI 负责帮你找到"在哪里"。** 不要把定位的权力也外包出去——AI 不知道你当前的任务优先级，你先判断方向，AI 再帮你清除语言障碍。

应用这套策略后，面对一个陌生项目的文档站，你应该能在 1 分钟内定位到需要的那一页，在 2-3 分钟内从那一页提取出可操作的信息。关键是：**你读的英文总量减少了 70%，但找到了 100% 的答案。**
