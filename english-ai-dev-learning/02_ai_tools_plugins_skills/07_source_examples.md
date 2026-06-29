# 07 源码示例注解：AI 工具/插件/Skill 场景

> 所有示例均为虚构，仅为学习目的编写，不涉及任何真实工具或开源项目。

---

## 示例 1：完整短 README（~200 词，虚构工具 "reviewbot"）

**类型标签**：`README` / `工具文档`

```markdown
# reviewbot

> Automated code review comments for pull requests — powered by LLMs.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Python: 3.10+](https://img.shields.io/badge/python-3.10%2B-blue.svg)](#)

## What It Does

reviewbot reads your open pull requests and posts inline suggestions
for readability, naming, and error-handling issues. It does **not**
replace human reviewers — treat every suggestion as a starting point,
not a final verdict.

## Quick Start

```bash
pip install reviewbot
export REVIEWBOT_API_KEY="sk-..."          # required — Anthropic or OpenAI key
reviewbot run --repo owner/repo --pr 42
```

## Configuration

| Variable              | Required | Default       | Description                                       |
|-----------------------|----------|---------------|---------------------------------------------------|
| `REVIEWBOT_API_KEY`   | yes      | —             | LLM provider key. **Never hard-code in source.**  |
| `REVIEWBOT_MODEL`     | no       | `claude-sonnet-4-20250514` | Model to use for reviews.           |
| `REVIEWBOT_MAX_FILES` | no       | `20`          | Files per PR before review is skipped.            |

## Limitations

- Currently supports Python and TypeScript only. Ruby and Go support
  is **experimental** and may produce false positives.
- Large PRs (>200 changed lines) may receive only partial coverage.
- Review quality depends on the underlying model; always validate
  suggestions before merging.

## License

MIT — see [LICENSE](LICENSE) for details.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 一句话定位 | `Automated code review comments for pull requests — powered by LLMs.` | README 第一句就应该说清楚"做什么"和"靠什么"。这里用 `powered by LLMs` 点明 AI 依赖，是一种常见模式。 |
| 能力边界声明 | `does **not** replace human reviewers` | 主动声明工具的定位边界，是负责任的文档习惯。`does not` 是常见的约束模式。 |
| 安全提醒 | `Never hard-code in source.` | 在 API key 配置处给出安全警告，用粗体强调。这类安全短语在 AI 工具文档中是标配。 |
| 必选/可选区分 | `Required: yes / no` | 表格形式的配置说明，把必选和可选列清楚，方便读者快速判断部署门槛。 |
| 实验性功能标注 | `**experimental** and may produce false positives` | 不成熟的功能用了 **experimental** 标签，并附带 `may produce` 的不确定性语言。 |
| 模型依赖提示 | `Review quality depends on the underlying model` | 明确告知用户输出质量对模型的依赖——这是 AI 工具特有的一种免责模式。 |

**关键收获**：AI 工具 README 的核心三要素：(1) 一句话说清"做什么+靠什么AI"，(2) 清晰标出必选配置和安全提醒，(3) 用 `does not` / `may` / `depends on` 等约束语言划定能力边界。

---

## 示例 2：插件清单描述（~100 词，虚构 VS Code 插件 "AICodeHelper"）

**类型标签**：`Plugin Manifest` / `package.json`

```json
{
  "name": "aicodehelper",
  "displayName": "AI Code Helper",
  "version": "0.3.0",
  "engines": { "vscode": "^1.85.0" },
  "activationEvents": [
    "onLanguage:python",
    "onLanguage:typescript",
    "onCommand:aicodehelper.explainSelection"
  ],
  "main": "./out/extension.js",
  "contributes": {
    "commands": [
      { "command": "aicodehelper.explainSelection", "title": "AI: Explain Selected Code" },
      { "command": "aicodehelper.suggestFix",       "title": "AI: Suggest Fix" }
    ],
    "configuration": {
      "title": "AI Code Helper",
      "properties": {
        "aicodehelper.provider": {
          "type": "string",
          "default": "anthropic",
          "enum": ["anthropic", "openai"],
          "description": "LLM provider to use."
        },
        "aicodehelper.maxTokens": {
          "type": "number",
          "default": 2048,
          "description": "Maximum tokens per response. Higher values may increase latency."
        }
      }
    }
  },
  "knownIssues": [
    "Inline suggestions are not available for files larger than 5000 lines.",
    "Remote SSH sessions require the API key to be set on the remote host."
  ]
}
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 激活事件 | `"onLanguage:python"`, `"onCommand:..."` | `activationEvents` 决定了插件何时被唤醒。这里按语言和命令两种条件激活，是 VS Code 插件的关键性能设计点。 |
| 配置枚举限制 | `"enum": ["anthropic", "openai"]` | `enum` 严格限制了用户可选值，防止填错 provider 名。这是防御性配置设计。 |
| 默认值含模型名 | `"default": "anthropic"` | 默认值直接指向一个具体服务商，暗示开发者的主力测试环境。 |
| 延迟警告 | `Higher values may increase latency.` | `may increase` 是一种软约束表达——不用 `will`，因为延迟受网络和模型侧影响，不可控。 |
| 已知问题列表 | `"knownIssues": [...]` | 在清单中主动列出已知限制（文件大小、远程环境），比藏到文档深处更诚实、更实用。 |
| 版本号语义 | `"version": "0.3.0"` | 0.x 版本号暗示 API 尚未稳定，用户应预期 breaking changes。 |

**关键收获**：插件清单不只是声明"有什么功能"，更重要的是声明激活条件（性能）、配置约束（安全）和已知问题（预期管理）。`enum`、`default`、`knownIssues` 是三个低成本高收益的文档元素。

---

## 示例 3：模型卡片节选（~150 词，虚构）

**类型标签**：`Model Card` / `HuggingFace`

```
---
language: en
license: apache-2.0
tags:
  - text-generation
  - code
model-index:
  - name: CodeLlama-3B-Instruct-Trial
    results:
      - task: text-generation
        dataset: humaneval
        metrics:
          - type: pass@1
            value: 42.7
            note: "Measured with temperature=0.2, n=1. This is a
                   snapshot — results may vary across runs."
---

# CodeLlama-3B-Instruct-Trial

A 3-billion-parameter instruction-tuned model for code generation
tasks. **This is a research preview**, not a production-ready system.

## Intended Use

- Code completion and explanation in Python, JavaScript, and Go.
- Educational settings where model limitations can be discussed.

## Out-of-Scope Use

- Production code generation without human review.
- Any use case involving personally identifiable information (PII).
- Generating code for safety-critical systems (medical, aviation).

## Limitations and Biases

- **Hallucination**: The model may produce plausible but incorrect
  API calls, especially for libraries with infrequent training data.
- **Language skew**: Performance on non-English prompts is
  substantially lower; English-only evaluation was used during
  development.
- **Stability**: Output quality is **moderately stable** (≤ 5% pass@1
  variance across three identical runs), but individual completions
  can still differ significantly.

## Ethical Considerations

This model may reflect biases present in its training data. Users
should **audit outputs for fairness** before integrating into
decision-making pipelines. Do not use this model to generate content
that could be mistaken for human-authored code in regulated contexts.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 确定性语言 | `research preview`, `not a production-ready system` | 开篇就明确这是研究预览而非生产系统。`not a production-ready` 是强否定，不给自己留歧义空间。 |
| 意图/非意图分区 | `Intended Use` / `Out-of-Scope Use` | 用两个独立章节把"该做什么"和"不该做什么"分开——HuggingFace 模型卡片的经典结构。`Out-of-Scope` 比 `Limitations` 更强硬。 |
| 安全关键排除 | `safety-critical systems (medical, aviation)` | 用具体行业举例（医疗、航空）来划定红线，比笼统说"高风险场景"更有效。 |
| 幻觉描述 | `plausible but incorrect API calls` | 不只用 `hallucination` 这个词，还用 `plausible but incorrect` 解释其表现——对非技术读者更友好。 |
| 稳定性量化 | `**moderately stable** (≤ 5% pass@1 variance)` | 稳定性用标签（moderately stable）+ 数字（≤5% variance）双重表达，比单独用形容词可靠得多。 |
| 公平性审计要求 | `**audit outputs for fairness**` | 把责任明确转移到使用者身上：你必须审计，不是我保证公平。这是 AI 伦理文档的标准免责模式。 |

**关键收获**：模型卡片的三大支柱：(1) `Intended Use` / `Out-of-Scope` 二分法划定边界，(2) 幻觉+偏见+稳定性三个维度的局限性声明，(3) 最终责任通过 `should audit` / `Do not use` 等短语转移给使用者。

---

## 示例 4：Skill/Agent 定义（~100 词，虚构 Claude Code Skill）

**类型标签**：`Skill Definition` / `YAML`

```yaml
name: pr-reviewer
description: >
  Triggered when the user asks to review a PR or mentions "code review".
  Reads the git diff, categorizes findings into bugs / style / performance,
  and posts inline comments via the GitHub API.
triggers:
  - pattern: "review (this |the )?(PR|pull request)"
  - pattern: "code review"
  - pattern: "(check|look at) my (changes|diff)"
requires:
  tools: [Bash, Edit, Write]
  env:
    GITHUB_TOKEN: "required — used to post review comments"
    GH_REPO:     "required — owner/repo of the target PR"
steps:
  - run: gh pr view --json number,headRefName,baseRefName
  - run: git diff origin/{{.base}}...HEAD
  - analyze: |
      Classify each finding as: bug | style | perf.
      For each bug, explain the impact in 1 sentence.
      Do NOT comment on formatting-only changes.
  - action: |
      Post each finding as a PR review comment via `gh pr review`.
      If no findings, post a single "No issues found" summary.
constraints:
  max_comments_per_run: 15
  skip_files_matching: "*.lock|*.pb.go"
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 触发模式 | `triggers: - pattern: "review (this ..."` | 用正则模式定义 Skill 的触发条件。三个 pattern 覆盖了"review PR"、"code review"、"check my changes"等常见说法。模式设计要考虑用户口语多变的特点。 |
| 工具依赖声明 | `requires: tools: [Bash, Edit, Write]` | 显式声明 Skill 需要哪些工具权限。这是安全设计的关键——Skill 不能越权使用未声明的工具。 |
| 环境变量约束 | `GITHUB_TOKEN: "required — used to..."` | 必选环境变量不仅要标 `required`，还加注释说明用途（`used to post review comments`），让用户知道为什么需要这个权限。 |
| 分析指令+约束 | `Do NOT comment on formatting-only changes.` | 在 prompt 级给分析步骤加否定约束——这是让 AI Skill 行为可控的核心技巧。 |
| 硬限制 | `max_comments_per_run: 15` | 用数字上限防止 Skill 刷屏或超过 API 限制。硬限制比软约束更适合生产环境。 |
| 文件跳过模式 | `skip_files_matching: "*.lock|*.pb.go"` | 用 glob 排除自动生成的文件，减少噪音。这是一种实用的工程防御。 |

**关键收获**：Skill 定义的四个必备层：(1) 灵活的触发模式（覆盖用户口语变化），(2) 工具+环境变量依赖声明（安全边界），(3) prompt 级行为约束（`Do NOT...`），(4) 硬限制（数量上限、文件排除）。

---

## 示例 5：CLI 工具 --help 输出（~100 词，虚构）

**类型标签**：`CLI --help` / `命令行帮助`

```
$ reviewbot --help

Usage: reviewbot [command] [options]

Commands:
  run        Analyze a PR and post review comments
  configure  Set up API credentials and defaults
  status     Show quota usage and current model

Options:
  --repo <owner/repo>      Target GitHub repository  [REVIEWBOT_REPO]
  --pr <number>            Pull request number
  --model <name>           LLM model to use (default: claude-sonnet-4-20250514)
  --max-files <n>          Skip if PR exceeds this many files (default: 20)
  --dry-run                Preview suggestions without posting
  --severity <level>       Minimum severity to report: info|warn|error
                           (default: warn)
  --no-color               Disable colored output

Environment:
  REVIEWBOT_API_KEY        API key for the LLM provider [REQUIRED]
  REVIEWBOT_REPO           Default repository (overridden by --repo)
  REVIEWBOT_LOG_LEVEL      Log verbosity: debug|info|warn|error (default: info)

Examples:
  reviewbot run --repo alice/demo --pr 42 --dry-run
  REVIEWBOT_API_KEY=sk-... reviewbot run --repo alice/demo --pr 42
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 命令分组 | `Commands: run / configure / status` | CLI 帮助第一层是命令概览。三个命令覆盖了核心功能（run）、配置（configure）和状态查询（status）——这是 CLI 设计的常见三件套。 |
| 环境变量引用 | `[REVIEWBOT_REPO]` | 选项描述中的方括号标注了对应的环境变量，告诉用户"不想每次敲参数就设环境变量"。 |
| 默认值声明 | `(default: claude-sonnet-4-20250514)` | 每个可选参数都声明默认值。默认值直接暴露了工具绑定的具体模型版本。 |
| 枚举值 | `info|warn|error` | 用竖线分隔的枚举值告诉用户合法输入——比说 `one of: ...` 更简洁。 |
| REQUIRED 标记 | `[REQUIRED]` | 环境变量部分用大写 `[REQUIRED]` 标记必填项，比正文描述更显眼。 |
| 使用示例 | `reviewbot run --repo alice/demo --pr 42 --dry-run` | 结尾给出两个实际命令示例，包括环境变量的内联用法——`--help` 的最佳实践：至少给一个例子。 |

**关键收获**：CLI 帮助的四个关键区域：(1) 命令分组（核心/配置/状态），(2) 每个选项配默认值+环境变量映射，(3) 枚举值用竖线分隔一目了然，(4) 结尾必须有一个可复制运行的示例命令。

---

## 示例 6：GitHub Release Notes（~150 词，虚构）

**类型标签**：`Release Notes` / `Changelog`

```
## v0.4.0 — 2025-06-15

### Major Changes

- **New Reviewer**: Added `ClaudeOpusReviewer`, a higher-quality review
  backend that catches logic errors missed by the default reviewer.
  Enable it with `--reviewer claude-opus`. Note: this reviewer uses
  ~3× more tokens per PR.

### Breaking Changes

- The `--api-key` CLI flag has been **removed**. Use the
  `REVIEWBOT_API_KEY` environment variable instead. Setting the flag
  will now print a deprecation error and exit.
- The config file format changed from INI to YAML. Run
  `reviewbot migrate-config` to auto-convert your existing
  `~/.reviewbotrc`.

### Deprecations

- `reviewbot run --quick` is deprecated and will be removed in
  v0.6.0. Use `--reviewer fast` instead.

### Bug Fixes

- Fixed an issue where review comments would be posted twice on PRs
  with more than 50 files.
- The `--dry-run` flag no longer requires a valid API key (it was
  incorrectly validating before).

### Upgrade Notes

1. Remove any `--api-key` usage from scripts and CI pipelines.
2. Run `reviewbot migrate-config` to update your config file.
3. If you use `--quick`, switch to `--reviewer fast`.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 语义化版本号 | `v0.4.0` | 0.x 的 minor 版本递增暗示有功能新增但 API 仍可能变动。描述中的 `Major Changes` 和 `Breaking Changes` 是 Release Notes 最核心的两个分类。 |
| Breaking Change 加粗 | `**removed**` | 破坏性变更用粗体强调，同时给出具体的替代方案（`Use ... instead`）和失败行为描述（`will now print a deprecation error and exit`）。 |
| Breaking 行为描述 | `will now print a deprecation error and exit` | 不仅说"删掉了"，还说"如果你还用会怎样"——这让升级排查变得可行。 |
| 迁移工具 | `reviewbot migrate-config` | 提供自动迁移命令降低了升级阻力。好 Release Notes 不只是"通知变化"，还"给出过渡手段"。 |
| 弃用时间线 | `deprecated and will be removed in v0.6.0` | 弃用不是立即删除，给了一个版本号作为删除点，用户有一到两个版本的时间窗口来迁移。 |
| 升级清单 | `Upgrade Notes: 1. 2. 3.` | 编号的升级步骤清单是 Release Notes 中对用户最友好的部分——把多个 breaking change 整合成一个可执行的检查表。 |

**关键收获**：Release Notes 的三个质量标志：(1) `Breaking Changes` 不仅要标记，还要写明替代方案和失败行为，(2) 弃用给出版本号时间线而非模糊的"未来"，(3) 结尾的 `Upgrade Notes` 用编号清单帮助用户一条条对照执行。

---

## 示例 7：配置文件注释块（~80 词，虚构）

**类型标签**：`Config Comment Block` / `YAML Header`

```yaml
# ============================================================
# reviewbot configuration                         v0.4.0
# ============================================================
# REQUIRED — the tool will refuse to start without these:
#   provider.api_key   Your LLM provider API key.
#                      格式: "sk-..." 或 "anth-..."
#
# OPTIONAL — sensible defaults are provided:
#   provider.model     Model name (default: claude-sonnet-4-20250514).
#                      有效值: claude-sonnet-4-20250514,
#                              claude-opus-4-20250514,
#                              gpt-4o
#   review.max_files   Skip PRs exceeding this file count
#                      (default: 20, range: 1–100).
#   review.severity    Minimum issue level: info | warn | error
#                      (default: warn).
# ============================================================

provider:
  api_key: ""          # <-- 替换为你的真实 key
  model: "claude-sonnet-4-20250514"

review:
  max_files: 20
  severity: "warn"
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| REQUIRED vs OPTIONAL 分区 | `REQUIRED — the tool will refuse to start` | 配置文件的注释头把必填项和可选项分区列出。对必填项还描述了缺失后果（`refuse to start`），帮助用户调试。 |
| 格式示例 | `格式: "sk-..." 或 "anth-..."` | 对 API key 不仅说类型，还给格式示例。`anth-` 前缀暗示 Anthropic key 的特定格式。 |
| 有效值枚举 | `有效值: claude-sonnet-4-..., claude-opus-4-..., gpt-4o` | 对枚举型配置，在注释中列出全部合法值，省得用户翻文档。 |
| 默认值+范围 | `(default: 20, range: 1–100)` | 数值型配置同时给默认值和有效范围——三个数字告诉用户完整的参数画像。 |
| 占位符提示 | `# <-- 替换为你的真实 key` | `api_key: ""` 旁边的行内注释直接指导用户操作，比文档里说"请修改配置文件"更及时。 |
| 版本标注 | `v0.4.0` | 注释头标注配置格式版本——当配置结构变化时，这个版本号是迁移脚本的依据。 |

**关键收获**：配置文件的注释块应包含：(1) 必填/可选分区 + 缺失后果说明，(2) 每个键的默认值、有效值和范围，(3) 对敏感字段给出格式示例和替换提示，(4) 顶部版本号以支持未来的配置迁移。

---

## 示例 8：API 端点描述（~100 词，虚构）

**类型标签**：`API Description` / `OpenAPI`

```
POST /v1/reviews

Initiate an AI-powered code review on a pull request.

Request Body (JSON):
  repo       string   required   Owner/repo (e.g. "alice/demo").
  pr_number  integer  required   Pull request number.
  reviewer   string   optional   One of: fast, default, claude-opus.
                                 Defaults to "default".
  max_files  integer  optional   Skip if PR exceeds this count.
                                 Range: 1–100. Default: 20.

Response 202:
  { "review_id": "rev_8a7b", "status": "queued",
    "eta_seconds": 45 }

Response 429:
  { "error": "rate_limit_exceeded",
    "message": "You have exceeded the limit of 10 requests per
                minute. Retry after 13 seconds.",
    "retry_after_seconds": 13 }

Rate Limits:
  - 10 requests per minute per API key.
  - 100 requests per hour per repository.
  - Burst allowance: 3 concurrent reviews per key.

Notes:
  - This endpoint is asynchronous. Use GET /v1/reviews/{review_id}
    to poll for results.
  - The review may take 30–120 seconds depending on PR size and
    reviewer choice.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Method + Path | `POST /v1/reviews` | 端点描述的第一行就是 HTTP 方法 + 路径。`/v1/` 前缀表明 API 版本化——这是生产 API 的标配。 |
| 参数四要素 | `repo string required Owner/repo (e.g. ...)` | 每个参数给出四要素：名称、类型、是否必填、一句话描述+示例。`e.g.` 后面的示例值对理解帮助最大。 |
| 枚举+默认值 | `One of: fast, default, claude-opus. Defaults to "default".` | 可选枚举参数同时给出合法值和默认值，两行覆盖了用户需要的全部信息。 |
| 202 异步响应 | `Response 202: "status": "queued"` | 用 HTTP 202 表示请求已接受但未完成，且返回 `review_id` 供轮询——异步 API 的标准设计模式。 |
| 429 限流响应 | `rate_limit_exceeded`, `retry_after_seconds` | 限流错误不仅告知原因，还给出精确的重试秒数 (`retry_after_seconds: 13`)，比只返回 `Retry-After` 头更友好。 |
| 限流规则三行 | `per API key` / `per repository` / `concurrent` | 限流规则区分了三个维度：按 key、按仓库、按并发数。粒度清晰，用户能合理规划调用频率。 |

**关键收获**：API 端点描述的最佳实践：(1) 每个参数给四要素（名+类型+必填+示例），(2) 非 200 响应要写清楚——尤其是 429 的 `retry_after_seconds`，(3) 限流规则按维度分层说明，(4) 异步端点要告诉用户如何获取结果（轮询端点）。

---

## 示例 9：AI 工具错误消息（~80 词，虚构）

**类型标签**：`Error Message` / `CLI stderr`

```
Error: reviewbot cannot process this pull request.

  Cause: The PR contains 347 files, which exceeds the maximum
         allowed (--max-files=100).

  Constraint: reviewbot enforces a file-count cap to prevent
              excessive API usage and incomplete reviews.

  Suggestions:
    • Re-run with --max-files=350 to override the limit.
    • Split the PR into smaller, focused changes.
    • Use --reviewer fast for quicker processing at higher limits.

  Reference: https://reviewbot.dev/docs/limits#file-count-cap
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 错误分类前缀 | `Error: reviewbot cannot process ...` | `Error:` 前缀让日志采集工具能快速分类。后面紧跟一句人类可读的摘要，不丢原始细节。 |
| Cause 字段 | `Cause: The PR contains 347 files, which exceeds...` | 把表面现象（cannot process）和根本原因（347 > 100）分开写。`347 vs. 100` 给出具体数字对比。 |
| Constraint 字段 | `Constraint: reviewbot enforces a file-count cap to prevent...` | 不仅说"超限了"，还解释 **为什么** 有这个限制（防止 API 滥用和不完整审查）——让用户理解而非抗拒。 |
| 多项修复建议 | `Suggestions: • • •` | 用项目符号给出三条可操作的建议，按推荐程度排列（升高限制→拆分 PR→换更快的 reviewer）。每条建议都是可执行的命令或操作。 |
| 文档链接 | `Reference: https://...` | 给一个指向详细文档的链接——错误消息是引导入口，不是终点。 |
| 约束违反语言 | `exceeds`, `enforces`, `maximum allowed` | 这些词构成清晰的约束违反模式：exceeds（发生了什么）→ maximum（边界值）→ enforces（规则来源）。 |

**关键收获**：优秀的 AI 工具错误消息 = (1) `Cause` 解释发生了什么（含具体数值对比），(2) `Constraint` 解释为什么有这个限制，(3) `Suggestions` 给出可执行的操作（而非笼统的"请重试"），(4) 附带文档链接让用户深入理解。

---

## 示例 10：功能对比表（~100 词，虚构）

**类型标签**：`Comparison Table` / `Pricing/Feature Matrix`

```
| Feature                       | Free          | Pro ($12/mo)    | Team ($29/mo/seat) |
|-------------------------------|---------------|-----------------|---------------------|
| PR reviews / month            | 10            | 100             | 500 per seat        |
| Supported languages           | Python, TS    | + Go, Ruby      | + Java, Rust, Kotlin |
| Reviewer backends             | Default only  | Default + Fast  | All (incl. Opus)    |
| Review history retention      | 7 days        | 90 days         | Unlimited           |
| Custom rules (.reviewbot.yml) | —             | ✓               | ✓                   |
| Priority support              | —             | —               | ✓ (Slack + email)   |
| API access                    | —             | ✓               | ✓                   |
| SSO / SAML                    | —             | —               | ✓                   |

> **Note**: Free tier reviews may experience queue delays during peak
> hours (UTC 12:00–20:00). Language support marked "+ X, Y" means
> those languages are **beta quality** — expect occasional false positives.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 三档分层 | `Free / Pro / Team` | 三档是最常见的 SaaS 分层（个人免费→专业→团队）。每列用不同价格锚点区分用户群。 |
| 数量递进 | `10 → 100 → 500 per seat` | 核心限制（review 次数）的数值递进展示了各档的用量边界。`per seat` 表明 Team 按人头计费。 |
| 功能开关 | `— / ✓` | 用破折号（无）和勾号（有）来表示布尔型功能。比 `Yes/No` 更一目了然。 |
| Beta 语言标注 | `**beta quality** — expect occasional false positives` | 表格下的 Note 解释了 `+ X, Y` 的语言支持是 beta 质量。`expect occasional` 是一种主动设定期望的措辞。 |
| 峰值限制说明 | `may experience queue delays during peak hours` | Free 层在表格之外还有隐性限制（高峰期排队）。`may experience` 是软约束，给服务端留了弹性。 |
| Team 专属功能 | `SSO / SAML` | Team 档独有的企业级功能（单点登录）——这是吸引付费转化的关键差异点。 |

**关键收获**：功能对比表的设计要点：(1) 从"限制最大"到"功能最全"排列（左→右或上→下），(2) 布尔功能用 `— / ✓` 符号化表达，(3) 对非全量支持的功能（beta 语言、高峰排队）在表格外的 Note 中做诚实声明。

---

## 总结

这 10 个示例覆盖了 AI 工具/插件/Skill 场景中最常见的英文技术文档类型。核心阅读和写作要点：

| 文档类型 | 核心信号词/模式 | 重点关注 |
|----------|-----------------|----------|
| README | `powered by`, `does not`, `may` | 一句话定位 + 必选配置 + 能力边界 |
| Plugin Manifest | `activationEvents`, `enum`, `knownIssues` | 激活条件 + 配置约束 + 已知问题 |
| Model Card | `Intended Use`, `Out-of-Scope`, `hallucination` | 二分法边界 + 局限性量化 + 伦理转移 |
| Skill Definition | `triggers: pattern`, `requires: tools`, `max_*` | 触发模式 + 工具依赖 + 硬限制 |
| CLI --help | `--flag`, `(default: ...)`, `[REQUIRED]` | 默认值 + 环境变量映射 + 示例命令 |
| Release Notes | `Breaking Changes`, `deprecated`, `Upgrade Notes` | 破坏性变更的替代方案 + 迁移工具 + 版本时间线 |
| Config Comment | `REQUIRED`, `OPTIONAL`, `range: X–Y` | 必填/可选分区 + 有效值枚举 + 格式示例 |
| API Description | `POST /v1/...`, `Rate Limits`, `Response 429` | 参数四要素 + 限流维度 + 异步轮询指引 |
| Error Message | `Cause:`, `Constraint:`, `Suggestions:` | 结构化三段式 + 数值对比 + 可执行建议 |
| Comparison Table | `Free / Pro / Team`, `— / ✓`, `beta quality` | 分层递进 + 隐性限制 + beta 诚实声明 |
