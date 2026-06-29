# 00 — Scenario Scope 与学习地图

## What This Scenario Covers

本场景训练你**快速读懂终端里吐出来的英文**——help 输出、配置文件注释、报错堆栈、warnings、troubleshooting 指引。这些都是开发者每天在终端里面对的真实文本：无上下文铺垫、格式高度压缩、但信息密度极高。

你会反复接触以下类型的原文材料：

- **CLI `--help` 输出** — Usage line、Options、Arguments、Subcommands 的格式化描述。例如 `--output, -o <PATH>  Write output to PATH instead of stdout` 和 `[default: 8080]` 这类字段。
- **Configuration 文件中的英文注释** — `.env.example` 里 `# Uncomment and set to your API key`、`.toml` 里 `# Accepted values: "json", "yaml", "toml"`、`.yaml` 里 `# Set to false to disable health checks`。
- **Environment variable 描述** — `ANTHROPIC_API_KEY`、`DEBUG`、`LOG_LEVEL` 等变量说明，典型如 "When set, overrides the config file value. Must be a valid UTF-8 string."
- **报错信息与堆栈跟踪** — `Error: EACCES: permission denied, open '/etc/nginx/nginx.conf'`、`AssertionError: expected 200 but got 403`、`ModuleNotFoundError: No module named 'torch'`、以及 stack trace 里 "at Object.<anonymous> (/app/src/index.js:42:15)" 这种定位信息。
- **Warning 消息** — "DeprecationWarning: `--legacy` is deprecated and will be removed in v3.0. Use `--standard` instead."
- **Troubleshooting guide 文本** — FAQ 式排查指引："If you see `Connection refused`, check that the service is running on port 5432. If the port is correct, verify your firewall rules."
- **Installation 和 build 输出日志** — `npm install` 的进度行、`pip install` 的 dependency resolution 输出、`make` 的编译警告和成功/失败标志。

核心训练目标：**扫一眼终端输出，能在 30 秒内定位——是配置问题？权限问题？还是代码逻辑错误？——并知道下一步该看哪。**

## What This Scenario Deliberately Excludes

- **Writing** configuration files or CLI tools（那是写代码的事，本场景只管读）
- 深入理解特定工具的内部实现（你不需要知道 `SIGTERM` 的内核机制，只需要知道 "killed by signal SIGTERM" 意味着进程被外部终止）
- Debugging 策略本身（怎么打断点、怎么加 log——这是编程技能，不是英语技能）
- 泛口语/考试英语场景

## Prerequisites

- **01_github_repository_reading** — 你已经能识别命令和参数的基本结构（`git clone <url>` 这种模式）。如果还没做，不影响开始——CLI 英语模式更固定，反而更容易上手。
- 也可以直接以此 scenario 作为起点——如果你的主要痛点是"跑命令报错，但满屏英文不知道该看哪一行"。
- 本场景难度标记为 ★★☆☆☆，是整个课程中难度最低的场景之一——CLI 文本高度公式化，模式最固定，适合建立信心。

## Feeds Into

- **05_simple_english_prompting** — 读懂了报错，才能用英文去搜索解决方案、写 Issue、或在 AI 对话里准确描述问题。
- **04_documentation_navigation** — CLI 输出的格式约定（如 `[required]`、`[default: ...]`、`Allowed values: ...`）在更长的文档中也大量出现，CLI 场景帮你先熟悉这些高频模式。

## Complements

- **02_ai_tools_plugins_skills** — 很多 AI 工具本身就是 CLI 工具。两边可以交叉练习：读到 "Set `ANTHROPIC_API_KEY` in your environment" 时刚好实践本场景的技能；读到 tool manifest 里的 `"required": ["api_key"]` 时则属于 02 的内容。
- **01_github_repository_reading** — `.env.example`、配置文件模板大量出现在 repo 根目录，CLI 场景的配置阅读能力能加速 repo 阅读。

## Exit Criteria（学完后你能做什么）

完成本 scenario 后，面对一段不熟悉的终端输出（help 文本 / 报错 / 配置注释），你能：

1. **30 秒定位问题类别**：是 `permission denied`（权限）？`not found`（缺失依赖）？还是 `assertion failed`（逻辑错误）？
2. **区分阻塞性错误 vs. 非阻塞性警告**：能判断 `Error:` vs. `Warning:` vs. `DeprecationWarning:` 各自意味着什么，以及该不该停下手上的操作。
3. **定位报错的具体位置**：能从 `at <path>:<line>:<column>` 格式中提取文件路径和行号。
4. **识别配置项的类型和约束**：看到 `Accepted values: "json", "yaml"` 知道这是枚举约束；看到 `[default: 8080]` 知道不必显式设置。
5. **读懂 help 输出的选项结构**：区分 `[OPTIONS]`（可选）、`<REQUIRED>`（必选）、`--flag`（布尔开关）、`--option <VALUE>`（带参数选项）。

## Key Text Types Covered

| 文本类型 | 典型位置 | 示例片段 |
|---|---|---|
| CLI `--help` 输出（Usage / Options / Arguments） | `tool --help` 终端输出 | `Usage: deploy [OPTIONS] <ENV>\n  --dry-run    Simulate without applying changes\n  -p, --port <PORT>  [default: 8080]` |
| 配置文件注释（`.env` / `.yaml` / `.toml` / `json` comments） | 项目根目录、`config/` 目录 | `# Database connection string. For local dev, use the\n# default below. Production must override this.\nDATABASE_URL=postgresql://localhost:5432/dev` |
| Environment variable 说明 | `README` 的 Configuration 段、`.env.example` | "`LOG_LEVEL`: Controls verbosity. One of `debug`, `info`, `warn`, `error`. Default: `info`." |
| 报错消息（permission / assertion / module / type errors） | 终端 stderr、CI/CD logs | `Error: EACCES: permission denied, mkdir '/var/log/app'\nAssertionError: expected headers['Content-Type'] to include 'application/json'` |
| Warning / Deprecation 消息 | 终端 stderr、build 输出 | `DeprecationWarning: The \`--legacy-api\` flag is deprecated and will be removed in v4.0. Migrate to the v2 API.` |
| Troubleshooting guide 条目 | `TROUBLESHOOTING.md`、FAQ 段 | "Q: \`Connection refused\` when running the dev server.\nA: Ensure PostgreSQL is running: \`pg_isready -h localhost\`." |
| Installation / build 输出日志 | `npm install`、`pip install`、`cargo build` 终端输出 | `Installed 342 packages in 12.4s\nWARN: 3 vulnerabilities (2 moderate, 1 high)` |

## Estimated Time

- **2 sessions**，每 session 约 25-30 分钟
- **30-45 分钟**课后自主练习（找 3 个你实际用的 CLI 工具，跑 `--help` 并解释 5 个 option 的含义；故意制造一个权限错误并阅读输出）
- **15-20 分钟** quiz（计时：10 段终端输出片段，每段 30 秒内判断问题类别和下一步动作）
