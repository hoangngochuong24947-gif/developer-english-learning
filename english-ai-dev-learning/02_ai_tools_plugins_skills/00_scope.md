# 00 — Scenario Scope 与学习地图

## What This Scenario Covers

本场景训练你**快速读懂 AI 工具的"自我介绍"**——那些决定你用不用、能不能用、以及会不会踩坑的关键信息。

你会反复接触以下类型的原文材料：

- **AI tool README sections** — Features, Limitations, Requirements, Quick Start。例如 "This tool supports streaming responses via SSE" 和 "Currently only available for Python 3.10+"。
- **Plugin / skill / agent definition files** — manifest 里的 `capabilities`, `constraints`, `inputs`, `outputs`, `triggers` 等字段描述，典型如 "This skill requires access to the user's workspace"。
- **Tool constraints, rate limits, usage conditions** — "Rate limit: 60 requests per minute", "Free tier supports up to 10K tokens per request", "This endpoint is in beta and subject to change"。
- **Model card language** — 那种谨慎的表达方式："this model may produce factually incorrect information", "not suitable for use in high-stakes decision-making", "may exhibit biases present in training data"。
- **Version requirements and dependency declarations** — "Requires Node.js >= 18", "Compatible with Claude 3.5 Sonnet and later", "Depends on `zotero-mcp-server >= 0.8.0`"。
- **Configuration option descriptions** — 环境变量、config file 字段的解释，比如 "Set `DEBUG=true` to enable verbose logging. Defaults to `false`."

核心训练目标：**2 分钟内扫完一个工具/插件/能力的描述页，能准确回答——它干什么、不干什么、要什么。**

## What This Scenario Deliberately Excludes

- **Writing** plugins/skills（那是 scenario 05 的事）
- 深度 API reference 阅读（那归 scenario 04）
- Evaluating AI model quality / benchmarks
- 泛 AI 理论

## Prerequisites

- **01_github_repository_reading** — 你已经有基本的 repo README 结构感（sections, badges, installation, usage 这些模式）。如果还没做，不影响开始，但做完会让你更快识别模式。
- 也可以直接以此 scenario 作为起点——如果你的主要痛点是"打开一个 AI 工具页面，满眼英文不知道重点在哪"。

## Feeds Into

- **04_documentation_navigation** — 会读工具描述之后，再学如何在大文档里找路。
- **05_simple_english_prompting** — 理解了工具的能力边界，才能写出有效的 prompt。

## Complements

- **03_cli_config_errors** — 很多 AI 工具本身就是 CLI 工具。两边可以交叉练习：读到 "Requires API key set via `ANTHROPIC_API_KEY` environment variable" 这种描述时，刚好实践 CLI 配置场景的技能。

## Exit Criteria（学完后你能做什么）

完成本 scenario 后，面对一个没见过的 AI 工具/插件/能力描述页，你能：

1. **2 分钟判断**：what it does, what it cannot do, what it needs
2. **识别确定性语言 vs. 模糊语言**："guarantees" vs. "may" vs. "experimental"——这三个词在决策时重量完全不同
3. **区分能力描述与约束描述**：知道 "supports streaming" 和 "max 4096 tokens per chunk" 不是同一类信息
4. **识别版本依赖与兼容性声明**："Requires Python 3.10+" 和 "Compatible with" 是两个不同的承诺级别

## Key Text Types Covered

| 文本类型 | 典型位置 | 示例片段 |
|---|---|---|
| AI tool README (Features/Limitations/Requirements) | GitHub repo, 官网文档 | "Features: batch processing, retry with backoff. Limitations: does not support WebSocket connections." |
| Plugin/skill manifest descriptions | `manifest.json`, skill definition YAML | `"capabilities": ["file_read", "web_search"]`, `"constraints": ["max_input_tokens": 4000]` |
| Model capability & constraint statements | Model card, API docs | "This model may produce inaccurate information. Not suitable for medical diagnosis." |
| Configuration / env var descriptions | `.env.example`, config reference | "`LOG_LEVEL`: One of debug, info, warn, error. Default: info." |

## Estimated Time

- **2-3 sessions**，每 session 约 30 分钟
- **30-60 分钟**课后自主练习（扫真实工具页面）
- **15-20 分钟** quiz（计时：每个工具描述 2 分钟，判断 4 个核心问题）
