# First Principles

The underlying logic a learner must understand before memorizing details.

---

## 1. Why AI Tool Descriptions Look the Way They Do

每个 AI 工具的介绍页，都是开发者在一对矛盾中博弈的结果：**吸引用户 vs. 管理预期**。开发者想让自己的工具看起来足够强大，吸引你试用；但也不想你用了之后发现不对劲，去 GitHub 开 issue 骂人。

这条矛盾塑造了一种**可预测的语言节奏**：

> "X generates high-quality Y from Z in seconds." （先亮肌肉）  
> "Note: X works best when input is clean and structured." （然后补前提）  
> "See `config.md` for all available options." （最后交给文档）

这不是随意为之——开发者知道你会先扫一眼、决定要不要继续读下去。所以最精彩的部分永远在前面，而读得最不仔细的 Limitations 部分，往往藏着最关键的边界条件。

---

## 2. The Hidden Structure of Every AI Tool README

几乎所有 AI 工具的 README 都遵循同一个模板，顺序高度固定。即使某个具体项目缺了某一段，空缺的位置也是可预测的：

| Order | Section | What It Answers |
|-------|---------|-----------------|
| 1 | **Title + One-liner** | "这是什么？" |
| 2 | **Features / Capabilities** | "能干嘛？" |
| 3 | **Quick Start / Installation** | "怎么跑起来？" |
| 4 | **Requirements / Prerequisites** | "我需要先装什么？" |
| 5 | **Configuration** | "我能怎么调？" |
| 6 | **Limitations / Known Issues** | "什么情况下会挂？" |

教你一个阅读策略：**先读 Requirements 和 Limitations，再回头读 Features**。因为 Features 告诉你理想情况，Requirements 告诉你最低门槛，Limitations 告诉你一定会碰到的墙。三者拼在一起才是完整图景。

---

## 3. Certainty Spectrum in Capability Language

开发者描述能力时用词的笃定程度，是一个连续的光谱。学会分辨信号的强弱，你就能判断一个工具的功能是"已经做到了"还是"想做到"。

| Level | Signal Words | Meaning |
|-------|-------------|---------|
| **Definite** | `generates`, `creates`, `builds`, `produces` | 已验证的功能，事实陈述 |
| **Capable** | `can`, `allows you to`, `enables`, `supports` | 能做，但有前提条件或适用范围 |
| **Aspirational** | `aims to`, `designed to`, `intended to` | 设计目标是这样，实际可能在路上 |
| **Experimental** | `experimental`, `beta`, `alpha`, `may`, `might` | 不保证结果，你的测试本身就是贡献 |

关键判断：`"generates X"` 和 `"aims to generate X"` 之间的差距，比你想象的大得多。前者是功能已完成，后者是方向是对的但效果不稳定。

---

## 4. Constraint Language is Your Friend

新手读者往往跳过约束性描述，直奔功能列表——这是最昂贵的阅读习惯。实际上，**约束性语言是文档里最有信息量的部分**，因为它直接划定了一个工具的"可用边界"。

| Constraint Type | Signal Words | Why You Should Care |
|-----------------|-------------|---------------------|
| **Requirements** | `requires`, `depends on`, `must have` | 没有这些，工具根本跑不起来 |
| **Limitations** | `does not support`, `cannot`, `limited to`, `up to` | 功能天花板，改不了的 |
| **Warnings** | `note that`, `be aware`, `caution`, `⚠️` | 已知雷区，踩了就是你的锅 |

一句 `"Currently limited to 4096 tokens"` 意味着：如果你丢进去一个 10000 token 的输入，不是会"慢一点"，而是直接截断或报错。这些句子值得你停下来，再读一遍。

---

## 5. Version Numbers and Dependency Language

版本表述习惯各异，但答案只有一个：

| Expression | Meaning |
|------------|---------|
| `Python 3.10 or later` | >= 3.10 |
| `Python 3.10+` | >= 3.10 |
| `Python >= 3.10` | >= 3.10 |

依赖强度词要看清楚：

- **`Requires`** = 必装，没有就报错
- **`Recommended`** = 不装也能跑，但某些功能可能不工作或很慢
- **`Optional`** = 锦上添花，不装不影响核心功能

举例：`"Requires CUDA 12.4 or later, recommended 32GB+ VRAM"` → 12.4 是硬门槛，32GB 是建议。你拿一张 8GB 的卡跑也不是不行，只是开发者已经暗示了你可能不会开心。

---

## 6. Stability Labels Are a Developer Culture Thing

这些标签没有法定标准，但在开源社区的共识中，它们大致落在以下区间：

| Label | What Developers Mean |
|-------|---------------------|
| **Stable / Production-ready** | API 不会随便变，Bug 会修，你敢用在生产环境 |
| **Beta** | 大功能 OK，但 API 可能在下一个版本变，边缘 case 可能挂 |
| **Experimental / Alpha** | 刚写出来，随时可能被删掉或重写 |
| **Preview** | 给你看看效果，不保证任何东西 |
| **Deprecated** | 还能用，但即将被移除——你现在就该开始迁移 |
| **Legacy** | 不再维护，纯历史遗留，不要在新项目里用 |

理解这套文化的好处是：当你看到 `"This feature is experimental"`，你不会去 Slack 里问"为什么它有时候不 work"——因为开发者已经诚实地告诉了你。

---

## 7. Common Misconceptions

**误区一："文档看一遍就够了"**  
AI 工具迭代极快，上个月的 README 可能已经过期。养成看 Changelog / Release Notes 的习惯，尤其是 major version 升级时。

**误区二："英文差不影响读技术文档"**  
影响的是阅读效率，不是能不能读懂。技术文档的句型和词汇高度重复，正是这章要帮你建立模式识别的初衷——让你用更少的查词次数，更快定位关键信息。

**误区三："先看 Features 再决定要不要深入"**  
更好的顺序：Requirements（我能用吗？）→ Limitations（有硬伤吗？）→ Features（值得用吗？）。先排除不能用的，再看好不好用——省时间。

**误区四："Open source = free to use"**  
开源不等于免费商用。注意 license 类型：MIT / Apache 2.0 宽松，GPL 有传染性，BUSL / Elastic License 有限制。License 通常在仓库根目录的 `LICENSE` 文件中，读工具描述时顺手看一眼。

---

> These seven mental models aim not to teach you English — they aim to teach you how developers think when they write. Once you understand the logic that generates the language, the language itself becomes predictable.
