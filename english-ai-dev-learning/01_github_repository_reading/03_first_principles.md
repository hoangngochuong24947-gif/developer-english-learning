# First Principles

The underlying logic a learner must understand before memorizing details.

---

## 1. Why GitHub Repos All Look the Same

每个开源仓库的首页都像按照同一份清单搭建的——这并非偶然。维护者知道扫描你仓库的人会在 5 秒内做出一个判断：**这个项目还活着吗？我能不能用？** 所有结构化元素（badge, title, description, quick start link, license indicator）都是为这个 5 秒判断服务的。

> 一个典型的 repo 顶部结构：  
> `[Build Passing] [npm v2.1.3] [License: MIT] [Downloads 12k/month]`  
> **react-query** — Hooks for fetching, caching and updating asynchronous data in React  
> `npm install @tanstack/react-query`

Badge bar 是"信号压缩"——维护者用最少的字符告诉你：build 是绿的（可以用），版本号标记了 API 承诺（semver），license 决定了法务风险。这一行你不需要"读懂"，你需要**认出 pattern**：看到红色 badge 跳过去看 issue tracker 发生了什么，看到 `License: GPL` 在公司项目里要警觉。

---

## 2. README Layout: The Scannability Contract

README 不是散文，是漏斗。维护者假设你的阅读路径是：

```
Title + one-liner → Badges → Quick Start → 回到上面仔细读 → 或者关掉标签页
```

因此 README 写作遵循一个固定的信息优先级：

| Position | What Goes There | Developer Intent |
|----------|----------------|------------------|
| Top（前 3 行） | Name + one-liner + badges | 让你在搜索引擎和 npm/pypi 列表中决定要不要点进来 |
| Above the fold（首屏） | Demo / screenshot / Quick Start | 让你 30 秒内跑出第一个结果 |
| Middle | Features, Configuration, API | 让你评估深度和灵活性 |
| Bottom | Contributing, License, Credits | 等你决定长期使用后才需要看的 |

知道这个漏斗，你就知道什么时候该停下来细读，什么时候可以继续往下滑。Quick Start 里的代码块是你最该先跑起来的东西——维护者把"最快的成功路径"放在了那里。

---

## 3. Issue/PR Templates: The Gatekeeping Function

每个 issue template 和 PR template 本质上是一个**门禁系统**。维护者靠模板筛选掉 80% 的低质量提交，只留下他们已经预设了处理流程的请求。

Issue template 的核心问题是三种英语信号：

| Signal Type | Example Chunk | What Maintainer Wants |
|-------------|---------------|----------------------|
| **环境信息索取** | `**Environment:** OS: [ ], Browser: [ ], Version: [ ]` | 复现 bug 的最小信息集 |
| **行为描述指引** | `**Expected behavior:** ... **Actual behavior:** ...` | 让你自己先把"我以为 vs. 实际发生"想清楚 |
| **范围限定** | `**Is this a feature request or a bug report?**` | 把 feature request 和 bug report 分流到不同的处理队列 |

PR template 的信号则略有不同——它要你证明你的代码值得合并：

> `**What does this PR do?**` — 一句话说清楚改动  
> `**Related issue:** closes #[ISSUE]` — 建立 traceability  
> `**Checklist:** - [ ] Tests pass - [ ] Docs updated` — 把责任从 reviewer 转移到 submitter

"Closes #[ISSUE]" 不是一句礼貌用语——这是 GitHub 的关键词触发器，PR 合并后自动关闭对应 issue。

---

## 4. Release Notes and Version Signals

Release notes 用一套高度公式化的语言编码了两个信息：**这个版本的动作有多大**，以及**你需要做什么**。

| Signal Chunk | What It Means For You |
|-------------|----------------------|
| `Breaking change:` | 你的现有代码需要修改才能继续工作 |
| `Deprecated: ... will be removed in v3.0` | 现在还能用，但你应该开始迁移了 |
| `Security fix: ...` | 升级优先级最高——不管你有没有新功能需求 |
| `Minor bug fixes and improvements` | 大概率不需要细读，除非你在追一个特定 bug |
| `Added:` / `Fixed:` / `Changed:` / `Removed:` | 标准的 changelog 分类，来自 Keep a Changelog 规范 |

维护者写 release notes 的时间投入暴露了他对消费者的态度：一个只有 `Commit history` 链接的 release 意味着"你自己翻 git log 吧"；一个按 Added/Fixed/Changed 分节的 changelog 意味着"我帮你整理好了，你不用猜"。你在阅读时也是在评估维护质量。

---

## 5. Contributing Signals: Decoding Maintainer Posture

`CONTRIBUTING.md` 的语言暴露了维护者对社区贡献的真正态度。这不是读字面意思，是读**开放程度**。

| Language Pattern | Actual Posture |
|-----------------|----------------|
| `"Please open an issue before submitting a PR"` | 保守。维护者想先讨论方案再接受代码 |
| `"Good first issues are tagged with 'good first issue'"` | 开放。项目有专门为新人准备的入口 |
| `"All contributions are welcome!"` 但文件夹里没有 CONTRIBUTING.md | 客套话。没有模板和指南，实际贡献门槛可能很高 |
| `"PRs must pass CI, include tests, and update docs"` | 正规。有明确的 merge bar，不是随意收代码的 |

还有一组信号藏在标签系统里：`good first issue`, `help wanted`, `beginner friendly`, `up-for-grabs`。这些标签不是写给你以为的"初学者"看的——它们是维护者在 broadcast 一句话："有人把这个入口拆好了，等你来认领。"

---

## 6. The .github/ Directory: Automation as a Contract

`.github/` 目录里的 ISSUE_TEMPLATE、PULL_REQUEST_TEMPLATE 和 workflows（Actions YAML）本质上是维护者把**人工判断**翻译成了**自动化规则**。

你在阅读这些文件时看到的 checkboxes：

> `- [ ] I have read the CONTRIBUTING guide`  
> `- [ ] My code follows the style guidelines of this project`  
> `- [ ] I have added tests that prove my fix is effective`

这不是填表——这是维护者提前把审查清单交给了你。每一个 unchecked box 都是 reviewer 有理由拒绝合并的依据。自动化规则（CI pipeline、stale bot、auto-label）用 YAML 写成，但它们的逻辑是英文条件判断：

> `if: github.event.pull_request.draft == false` — "草稿 PR 跳过 CI，正式 PR 才跑流水线"

理解 `.github/` 就是理解维护者把哪些事情"写进了规则"、把哪些事情"留给了人工"。后者的伸缩性最差，也最该被尊重。

---

## 7. Common Misconceptions

**误区一："Star 数多 = 代码质量高"**  
Star 衡量流行度和传播动量，不衡量代码质量、测试覆盖率或维护响应速度。一个 50-star 的库可能代码极好但文档差，一个 20k-star 的库可能已经两年没维护了。Star count 是一个营销指标，不是工程指标。

**误区二："README 长的项目就更靠谱"**  
README 长度反映的是维护者投入文档的时间，不是项目质量。有些团队把详细文档放在独立的 docs 站点或 wiki 里，README 只是一个导航页。判断标准不是长度，而是你在 30 秒内能否回答"这个项目是做什么的"和"我用得了吗"。

**误区三："CI badge 是绿色的就能用"**  
绿的 badge 只说明最后一次 build 通过了，不代表项目稳定、API 不变、场景匹配你的需求。相反，如果看到红色 badge 但项目 issue 里很活跃且最近有 commit，说明维护者在修复——这反而是一个项目在积极迭代的信号。

**误区四："LICENSE 文件不用看"**  
这可能是代价最高的一种"不看"。MIT / Apache 2.0 允许商用，GPL 要求衍生项目也必须开源，BUSL 限制生产环境使用。License 类型不是一个法律细节——它直接决定你团队能不能在不公开源码的前提下用这个库。一句 `"Licensed under GPL-3.0"` 比 100 行 features 列表更重要。

---

> These seven mental models aim not to teach you English — they aim to teach you how open-source maintainers communicate intent through structure, signal, and convention. Once you understand the logic that generates the language, every new repository you open reads like a map, not a mystery.
