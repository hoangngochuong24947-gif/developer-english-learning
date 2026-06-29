# Practice Tasks

Hands-on tasks that turn recognition into usable developer-English skill.

本文件包含 5 种任务类型，每种至少 2 道题，共 11 道题。题干和指令用中文撰写，英文素材和输入保持原文。所有客观题附带参考答案，开放题附带评分标准（rubric）。

---

## Type 1: Recognition Tasks（识别任务）

训练对终端输出中关键信息模式的快速识别——不翻译，只分类和标注。

---

### Task 1.1 — 终端输出行分类

**题干**：以下 10 行输出均取自真实的 CLI 工具终端输出（`--help`、运行报错、`npm install` 日志、配置注释等）。请为每一行标注其输出类型，从以下 7 个标签中选择：

- **Usage**（用法说明：Usage line，展示命令语法结构）
- **Option**（选项描述：`--flag` 或 `-f` 及其说明）
- **Error**（错误消息：`Error:` 开头或包含错误码的消息）
- **Warning**（警告消息：`Warning:` 或 `DeprecationWarning:` 开头）
- **ConfigHint**（配置提示：`.env` / `.yaml` / `.toml` 注释中解释某个配置项含义的行）
- **BuildLog**（构建/安装日志：`npm install`、`pip install`、`make` 输出的进度或汇总行）
- **Troubleshoot**（排查指引：FAQ 或 troubleshooting 文档中的诊断建议）

**注意**：有些行可能混合了多种信号（如一条报错中包含 path 和 line number），选择**最主导**的类型。

**时间限制**：4 分钟

---

**English Lines:**

| # | Line | Your Label |
|---|------|-------------|
| 1 | `Usage: scaffold [OPTIONS] <PROJECT_NAME> [-- <EXTRA_ARGS>...]` | |
| 2 | `Error: EACCES: permission denied, open '/etc/nginx/conf.d/default.conf'` | |
| 3 | `DeprecationWarning: The --legacy-api flag is deprecated and will be removed in v4.0. Migrate to the v2 API endpoint at /api/v2/.` | |
| 4 | `# Database connection string. For local development, use the default below. Production environments MUST override this value with a secure connection string.` | |
| 5 | `Added 342 packages, removed 17 packages, and audited 1205 packages in 18.4s` | |
| 6 | `--timeout, -t <SECONDS>  Maximum time to wait for a response before aborting. Set to 0 to disable the timeout. [default: 30]` | |
| 7 | `WARN: 3 vulnerabilities (2 moderate, 1 high). Run \`npm audit\` for details.` | |
| 8 | `Q: My server starts but I get \`Connection refused\` when the client tries to connect.\nA: Check that the server is bound to 0.0.0.0, not 127.0.0.1. If you are inside a Docker container, \`localhost\` refers to the container, not your host machine.` | |
| 9 | `AssertionError: expected response.statusCode to be 200, but got 403 — check your API token has the \`repo\` scope enabled.` | |
| 10 | `# Accepted values: "json", "yaml", "toml". Case-insensitive.\n# OUTPUT_FORMAT=json` | |

---

**Answer Key（参考答案）:**

| # | Correct Label | Reasoning（中文简释） |
|---|---------------|----------------------|
| 1 | **Usage** | `Usage:` + 尖括号 `<PROJECT_NAME>` + 方括号 `[OPTIONS]` 是 Usage line 的标准结构。`[--` 后的 `...` 表示 variadic args，是 help 输出中的固定格式。 |
| 2 | **Error** | `Error:` 前缀 + `EACCES` 错误码 + `permission denied` 是三类信号的叠加：错误前缀、系统错误码、操作失败原因。`open '/etc/...'` 指出失败的具体文件操作，属于标准 POSIX 错误消息格式。 |
| 3 | **Warning** | `DeprecationWarning:` 是明确的 Warning 类型前缀。`will be removed in v4.0` + `Migrate to ...` 是 deprecation 消息的标准三段式：声明废弃 + 提供截止版本 + 给出迁移路径。 |
| 4 | **ConfigHint** | `#` 开头是配置文件注释。`For local development, use the default below` 是典型的配置注释引导语；`MUST override`（大写强调）说明在生产环境中此配置项是关键项。 |
| 5 | **BuildLog** | `Added ... packages, removed ... packages, and audited ... packages in 18.4s` 是 `npm install` 完成后的标准汇总行。数字 + `packages` + 耗时是构建日志的特征。 |
| 6 | **Option** | `--timeout, -t <SECONDS>` 是长选项+短选项+参数占位符的标准格式；`[default: 30]` 附带默认值。选项描述包含 `Maximum time to wait`（行为说明）+ `Set to 0 to disable`（特殊值语义），是 help 输出中 option 条目的标准写法。 |
| 7 | **Warning** | `WARN:` 前缀是 `npm audit` 汇总的标准格式。`3 vulnerabilities (2 moderate, 1 high)` 是风险汇总；后跟 `Run \`npm audit\` for details` 给出下一步操作建议。这是非阻塞性 warning——构建成功但存在已知风险。 |
| 8 | **Troubleshoot** | `Q:` / `A:` 是 FAQ/troubleshooting 文档的标准格式。`Connection refused` 是典型网络连接错误；回答中包含具体检查命令（`Check that the server is bound to 0.0.0.0`）和场景条件（`If you are inside a Docker container`）。 |
| 9 | **Error** | `AssertionError:` 是测试/断言失败的标准前缀。`expected ... 200, but got 403` 是断言错误的标准模板（expected X but got Y）。`check your API token has the \`repo\` scope enabled` 给出了可能的根因提示——这是好的 error message 的典型特征：不仅告诉你 what went wrong，还提示 why。 |
| 10 | **ConfigHint** | `# Accepted values:` 是配置注释中枚举合法值的标准引导语（`Accepted values`, `Allowed values`, `Valid values` 是三个常见变体）。`Case-insensitive` 是附加约束说明。`# OUTPUT_FORMAT=json` 是被注释掉的默认配置行——这是 `.env.example` 或 `.toml` 模板的常见写法。 |

---

### Task 1.2 — 限时扫读 CLI `--help` 输出 + 结构标注

**题干**：下面是一个虚构 CLI 工具 `dockctl` 的 `--help` 输出。你有 3 分钟时间完成以下操作：

1. **圈出**（用 `【】` 包裹）所有 section 标记（如 Usage、Options、Commands/Subcommands）。
2. **下划线**（用 `__` 包裹）所有表示"必选/约束/前置条件"的关键短语。
3. **高亮**（用 `**` 包裹）所有 `[default: ...]` 值和 `[env: ...]` 标注。
4. **在下方写出 1 句中文**：这个工具的功能是什么？如果不提供 `--image` 会发生什么？

---

**English Text（虚构工具 `dockctl` — a Docker container lifecycle CLI）:**

```
dockctl 0.8.3 — Manage Docker containers with zero YAML

Usage:
  dockctl <COMMAND> [OPTIONS]
  dockctl run <IMAGE> [--port <PORT>] [--name <NAME>] [--env-file <PATH>]
  dockctl stop <CONTAINER>
  dockctl logs <CONTAINER> [--follow] [--tail <N>]

Commands:
  run      Create and start a new container from an image
  stop     Stop a running container gracefully (SIGTERM then SIGKILL after 10s)
  logs     Stream or tail container logs to stdout
  ps       List all running containers with their IDs, names, and port mappings
  prune    Remove all stopped containers and dangling images — this operation is irreversible

Options:
  -p, --port <PORT>         Publish container port to host. Can be specified
                            multiple times (e.g., -p 8080:80 -p 443:443).
                            [default: no ports published]
  -n, --name <NAME>         Assign a name to the container. If not provided,
                            Docker generates a random name. Must match
                            [a-zA-Z0-9][a-zA-Z0-9_.-] and be unique.
  -e, --env-file <PATH>     Path to a .env file with environment variables.
                            Variables defined here override those in the image.
                            [env: DOCKCTL_ENV_FILE]
  -f, --follow              Follow log output in real time (like tail -f).
                            Press Ctrl+C to stop.
  -t, --tail <N>            Number of lines to show from the end of the logs.
                            Must be a positive integer. [default: 50]
      --no-color            Disable colored output. Automatically set when
                            stdout is not a TTY.
      --dry-run             Print what would be done without executing any
                            container operations. Requires a valid IMAGE.
  -h, --help                Print this help message and exit.
  -V, --version             Print version information and exit.

Environment:
  DOCKCTL_ENV_FILE          Default path to an env file. Overridden by --env-file
                            if both are set.
  DOCKCTL_DEFAULT_REGISTRY  Container registry to use when IMAGE has no registry
                            prefix. [default: docker.io]
```

---

**你的答案：**

```
（在此处完成标注和摘要）
```

---

**Answer Key — 标注后文本：**

> ```
> dockctl 0.8.3 — Manage Docker containers with zero YAML
>
> 【Usage:】
>   dockctl <COMMAND> [OPTIONS]
>   dockctl run <IMAGE> [--port <PORT>] [--name <NAME>] [--env-file <PATH>]
>   dockctl stop <CONTAINER>
>   dockctl logs <CONTAINER> [--follow] [--tail <N>]
>
> 【Commands:】
>   run      Create and start a new container from an image
>   stop     Stop a running container gracefully (SIGTERM then SIGKILL after 10s)
>   logs     Stream or tail container logs to stdout
>   ps       List all running containers with their IDs, names, and port mappings
>   prune    Remove all stopped containers and dangling images — __this operation is irreversible__
>
> 【Options:】
>   -p, --port <PORT>         Publish container port to host. Can be specified
>                             multiple times (e.g., -p 8080:80 -p 443:443).
>                             **[default: no ports published]**
>   -n, --name <NAME>         Assign a name to the container. If not provided,
>                             Docker generates a random name. __Must match
>                             [a-zA-Z0-9][a-zA-Z0-9_.-] and be unique.__
>   -e, --env-file <PATH>     Path to a .env file with environment variables.
>                             Variables defined here override those in the image.
>                             **[env: DOCKCTL_ENV_FILE]**
>   -f, --follow              Follow log output in real time (like tail -f).
>                             Press Ctrl+C to stop.
>   -t, --tail <N>            Number of lines to show from the end of the logs.
>                             __Must be a positive integer.__ **[default: 50]**
>       --no-color            Disable colored output. Automatically set when
>                             stdout is not a TTY.
>       --dry-run             Print what would be done without executing any
>                             container operations. __Requires a valid IMAGE.__
>   -h, --help                Print this help message and exit.
>   -V, --version             Print version information and exit.
>
> 【Environment:】
>   DOCKCTL_ENV_FILE          Default path to an env file. Overridden by --env-file
>                             if both are set.
>   DOCKCTL_DEFAULT_REGISTRY  Container registry to use when IMAGE has no registry
>                             prefix. **[default: docker.io]**
> ```

**标注说明：**
- Section markers：`【Usage:】`、`【Commands:】`、`【Options:】`、`【Environment:】`——help 输出的标准四大区块，`Usage:` 和 `Commands:` 告诉你"怎么用"，`Options:` 和 `Environment:` 告诉你"怎么配"。
- Constraint phrases：`this operation is irreversible`（破坏性操作警告）、`Must match [regex] and be unique`（命名格式约束）、`Must be a positive integer`（参数类型/范围约束）、`Requires a valid IMAGE`（前置条件）——这些是你不满足就报错的硬约束。
- Default values：`[default: no ports published]`、`[default: 50]`、`[default: docker.io]`——`[default: ...]` 是 help 输出中最值得注意的字段，它告诉你"不传这个参数时行为是什么"。
- Env var binding：`[env: DOCKCTL_ENV_FILE]`——表示 `--env-file` 选项也可以由环境变量控制，优先级通常是 CLI flag > env var > default。

**参考答案 — 1 句中文摘要：**

> `dockctl` 是一个管理 Docker 容器生命周期的 CLI 工具（run/stop/logs/prune），如果不提供 `--image`（即 `<IMAGE>` 参数），`dockctl run` 无法执行——`<IMAGE>` 是必选位置参数（Usage line 中用尖括号标记，不是方括号）。

---

## Type 2: Translation Triage Tasks（翻译分级决策）

训练快速判断"终端里这坨英文需要逐词精读、扫一眼结构、还是直接跳过"的能力——这是从终端输出中提取关键信息的最省时技能。

---

### Task 2.1 — 错误堆栈分级标注

**题干**：下面是一次虚构的 `deployctl` CLI 工具运行失败后的完整终端输出。请为每一段标注翻译策略，从以下 3 个级别中选择：

- **Must translate（必须精翻）**：这段包含定位问题根源的关键信息，误解会导致错误诊断。
- **Skim（略读抓结构）**：这段有信息但只需理解大意——知道"这里报错了"即可，不需要逐词理解。
- **Ignore（安全跳过）**：这段是框架噪音、重复信息、或在本次排错中无关的上下文。

对每个选择，用 1-2 句中文解释你的判断理由。

---

**English Text: `deployctl` deployment failure output**

> **[S1]**
> ```
> $ deployctl push production --tag v2.3.1
> ```
>
> **[S2]**
> ```
> Deploying to production environment...
> [1/4] Validating configuration... OK
> [2/4] Building artifacts... OK (3.2s)
> [3/4] Pushing to registry... OK (412 MB in 8.7s)
> [4/4] Applying infrastructure changes... FAILED
> ```
>
> **[S3]**
> ```
> Error: Failed to apply Terraform plan at module 'api_gateway'
>
> Caused by:
>   0: resource provisioning error in aws_api_gateway_stage.production
>   1: throttle_settings.burst_limit must be between 1 and 5000, got 10000
> ```
>
> **[S4]**
> ```
> Location:
>   terraform/modules/api_gateway/main.tf:142
>     resource "aws_api_gateway_stage" "production" {
>       throttle_settings {
>         burst_limit = var.api_burst_limit  # <-- current value: 10000
>         rate_limit  = var.api_rate_limit
>       }
>     }
> ```
>
> **[S5]**
> ```
> Stack trace (run with RUST_BACKTRACE=full for a verbose trace):
>    0: deployctl::terraform::apply_plan
>            at src/terraform/executor.rs:287
>    1: deployctl::push::execute_push
>            at src/commands/push.rs:94
>    2: deployctl::main
>            at src/main.rs:42
>    3: std::rt::lang_start
>            at library/std/src/rt.rs:85
> ```
>
> **[S6]**
> ```
> Deployment partially applied. Rollback may be required for affected modules.
> Run `deployctl rollback production --plan tf-plan-20260629-143022` to revert.
> Run `deployctl diagnose production` for a detailed impact analysis.
> ```

---

**你的答案：**

| 段落 | 策略 | 判断理由（中文） |
|------|------|-----------------|
| S1 | | |
| S2 | | |
| S3 | | |
| S4 | | |
| S5 | | |
| S6 | | |

---

**Model Answer（参考答案）:**

| 段落 | 策略 | 判断理由 |
|------|------|---------|
| S1 | **Ignore** | 命令回显——`$ deployctl push production --tag v2.3.1` 是 shell 的 PS1 prompt + 用户输入的命令，已经在终端里执行过了，不需要翻译。如果命令本身是你手打的，你更不用"读"它。 |
| S2 | **Skim** | 进度指示器——`[1/4]` 到 `[4/4]` 这几个阶段的状态。前三个 OK，第四个 FAILED。你只需要扫一眼知道"部署在 stage 4 炸了"，不需要理解每个 `[X/4]` 后面那行具体是什么——因为问题不在前面的步骤。 |
| S3 | **Must translate** | 错误核心——`Error: Failed to apply Terraform plan at module 'api_gateway'` + `Caused by:` 给出直接原因和根因链。`throttle_settings.burst_limit must be between 1 and 5000, got 10000` 明确告诉你：值配超了。这就是你需要修复的东西。`Caused by:` 链条中 `0:` 和 `1:` 逐层展开错误，逐个精读。 |
| S4 | **Must translate** | 错误位置——`terraform/modules/api_gateway/main.tf:142` 告诉你精确文件和行号，`var.api_burst_limit` 指给你要修改的变量名，注释 `# <-- current value: 10000` 确认了当前的错误值。这三者（where / what / current value）是修复错误需要的最小信息集。 |
| S5 | **Ignore** | 框架级堆栈跟踪——`src/terraform/executor.rs:287` 和 `src/main.rs:42` 是工具内部实现细节（而且 `std::rt::lang_start` 是 Rust 标准库，跟你的配置没关系）。除非你是 `deployctl` 的开发者，否则这些 frame 对解决问题没有帮助。注意区分：S4 是你自己的 Terraform 文件，S5 是 CLI 工具本身的代码——前者是你该修的，后者不是你该修的。 |
| S6 | **Must translate** | 恢复指令——`Deployment partially applied`（操作未完全失败，可能留下了半应用状态）是关键信息。`Run \`deployctl rollback production --plan ...\` to revert` 是必须执行的恢复命令。`diagnose` 命令是进一步排查的入口。如果跳过这一段，你可能不知道需要回滚，留下一个半破损的生产环境。 |

---

### Task 2.2 — 30 秒快速决策：报错扫描

**题干**：假设你正在排查一个 CI pipeline 失败的原因，终端输出有 200+ 行。你只有 30 秒时间快速定位关键行。对于以下 6 行终端输出，请快速判断：**仔细读（Read carefully）还是跳过（Skip）？** 每题用 1 句中文解释判断依据。

**时间限制**：2 分钟

---

| # | Line | Decision | Reasoning |
|---|------|----------|-----------|
| 1 | `node:internal/modules/cjs/loader:1080\n  throw err;\n  ^` | | |
| 2 | `Error: Cannot find module '@/components/Sidebar'\nRequire stack:\n- /app/src/pages/Dashboard.tsx\n- /app/src/App.tsx` | | |
| 3 | `at Module._compile (node:internal/modules/cjs/loader:1198:14)\nat Object.Module._extensions..js (node:internal/modules/cjs/loader:1257:10)\nat Module.load (node:internal/modules/cjs/loader:1074:32)` | | |
| 4 | `    LOG_LEVEL=debug               # Set to debug for verbose output during troubleshooting` | | |
| 5 | `TypeError: Cannot read properties of undefined (reading 'map')\n    at processEntries (/app/src/utils/parser.ts:47:22)` | | |
| 6 | `npm notice New major version of npm available! 9.8.1 -> 10.2.0\nnpm notice Changelog: https://github.com/npm/cli/releases/tag/v10.2.0` | | |

---

**Answer Key（参考答案）:**

| # | Decision | Reasoning |
|---|----------|-----------|
| 1 | **Skip** | Node.js 内部模块框架代码——`node:internal/modules/cjs/loader:1080` 是 Node 的 CJS 模块加载器实现。`throw err` 只是抛出动作，不告诉你任何关于你代码的信息。这里唯一的作用是告诉你"下面才是真正的错误"。 |
| 2 | **Read carefully** | 真正的错误信息——`Cannot find module '@/components/Sidebar'` 告诉你是模块解析失败，路径是 `@/components/Sidebar`；`Require stack` 的导入链 `Dashboard.tsx → App.tsx` 告诉你谁引入了这个缺失的模块。这两个信息是修复的入口：文件存在与否？路径别名配置对了吗？ |
| 3 | **Skip** | 框架堆栈的尾段——`Module._compile`、`Module._extensions..js`、`Module.load` 全是 Node 内部的模块加载流程。如果你的报错不是 Node 本身的 bug（基本不可能是），这些行对你的排查零帮助。关注你的文件路径（如 S2 中的 `Dashboard.tsx`），忽略 Node 内部的 `internal/modules/...`。 |
| 4 | **Read carefully** | 配置调整提示——`LOG_LEVEL=debug` 及其注释 `Set to debug for verbose output during troubleshooting` 是排查时的实用信息。设置 `LOG_LEVEL=debug` 往往是很多工具排查文档的第一步——看到这类建议立即记下并执行。 |
| 5 | **Read carefully** | 运行时错误 + 你的代码位置——`TypeError: Cannot read properties of undefined (reading 'map')` 是最常见的 JS 运行时错误之一，但关键是后半段：`at processEntries (/app/src/utils/parser.ts:47:22)` 告诉你在你自己的代码中的哪个函数 (`processEntries`)、哪个文件 (`parser.ts`)、哪一行 (`47`)。这个位置信息是唯一能让你开始修的东西。 |
| 6 | **Skip** | npm 版本更新通知——`New major version of npm available!` 是 npm 每次运行时的常规通知，与 CI 失败无关。如果你不需要升级 npm，这条信息完全无价值。注意：`npm notice` 和 `npm WARN` 是不同级别的输出——前者是消息性通知，后者是潜在问题信号。 |

---

## Type 3: Operational Tasks（操作任务）

训练从英文 CLI 和配置文件中提取精确指令并付诸操作的能力——能否在不查词典的情况下正确执行。

---

### Task 3.1 — `--help` 输出 → 命令行构建

**题干**：下面是虚构工具 `secretary` 的 `--help` 输出片段。阅读后，为以下 3 个场景写出你会执行的**精确命令**。命令保持英文，操作描述可用中文。

**场景 A**：你想用 `gpt-4o` 模型、temperature 设为 0.3、将输出保存到 `prod-secrets.env` 文件中，从 `.env.template` 生成一个 `.env` 文件。

**场景 B**：你想列出当前 vault 中所有 secrets 的名称（不查看值），按最近更新排序。

**场景 C**：你想加密整个 `config/` 目录（嵌套递归），跳过 `.git` 和 `node_modules` 目录，使用 `aes-256-gcm` 算法。

---

**English Help Output:**

```
secretary 1.4.0 — Secrets management for teams that hate secrets management

Usage:
  secretary <COMMAND> [OPTIONS]

Commands:
  generate  Create an .env file from a template, filling in secrets from a vault
  list      List secrets in the vault
  encrypt   Encrypt a file or directory
  decrypt   Decrypt a file or directory
  rotate    Rotate a secret and update all references to it

Options for `generate`:
  -m, --model <MODEL>        LLM model for secret generation. [default: gpt-4o-mini]
  -t, --temperature <FLOAT>  Creativity level for generated secrets (0.0–2.0).
                             Lower values produce more predictable secrets.
                             [default: 0.7]
  -o, --output <PATH>        Path to write the generated .env file.
                             If not specified, prints to stdout.
  -f, --force                Overwrite the output file if it already exists.
                             Without this flag, secretary refuses to overwrite.

Options for `list`:
  -n, --names-only           Show only secret names, not their values.
  -s, --sort-by <FIELD>      Sort secrets by: name, created, updated.
                             [default: name]
  -r, --reverse              Reverse the sort order.

Options for `encrypt`:
  -a, --algorithm <ALGO>     Encryption algorithm. Accepted: aes-256-gcm,
                             aes-256-cbc, chacha20-poly1305. [default: aes-256-gcm]
  -r, --recursive            Encrypt directories recursively.
  -x, --exclude <PATTERN>    Exclude files/directories matching this glob.
                             Can be specified multiple times.
  -k, --key-file <PATH>      Path to the encryption key file. [env: SECRETARY_KEY]

Common options (available on all commands):
      --dry-run              Preview the operation without making changes.
  -q, --quiet                Suppress all non-error output.
      --json                 Output in JSON format (where applicable).
  -h, --help                 Show this help and exit.
```

---

**你的答案：**

```
场景 A:
场景 B:
场景 C:
```

---

**Answer Key（参考答案）:**

```
场景 A:
secretary generate -m gpt-4o -t 0.3 -o prod-secrets.env .env.template
→ 解释：generate 命令接受模板文件作为参数（.env.template）；-m 设模型为 gpt-4o（注意只需写 gpt-4o 即可）；-t 0.3 设 temperature；-o prod-secrets.env 指定输出文件。

场景 B:
secretary list --names-only --sort-by updated --reverse
→ 解释：--names-only 只列名称不列值（对应"不查看值"）；--sort-by updated 按更新时间排序；--reverse 反转排序使最近更新的排在最前面。

场景 C:
secretary encrypt -r -x .git -x node_modules -a aes-256-gcm config/
→ 解释：encrypt 接受路径参数 config/；-r 递归加密目录；-x .git 和 -x node_modules 各排除一个目录（--exclude 支持多次指定）；-a aes-256-gcm 指定算法。
   注意：--algorithm 是 -a 的长格式，但 -a aes-256-gcm 就够了。
   你可以加 --dry-run 先预览，但题干要求"加密"，所以不加 --dry-run。
```

**评分关键点：**
- 场景 A：必须包含 `-o` 指定输出文件（不能漏掉）；`-m gpt-4o` 写入模型名而不是搞笑内容；`.env.template` 作为位置参数放在命令末尾。
- 场景 B：`--reverse` 不能漏——"最近更新"需要降序，而 `--sort-by updated` 默认升序。
- 场景 C：`-x` 用了两次而非 `-x ".git,node_modules"`（后者是常见错误——CLI 工具的多次指定模式通常不是逗号分隔）；`-r` 不能漏（没有递归标志只会加密目录本身而非内容）。
- 注意：所有场景中 `=` 的使用是可选的——`-t 0.3` 和 `-t=0.3` 都可以，但大多数 help 输出不带 `=`。

---

### Task 3.2 — 配置文件提取与决策表

**题干**：下面是一个虚构项目的 `.env.example` 文件。阅读后将每个环境变量的信息填入下表：变量名、是否必填（Required?）、数据类型/格式约束、在生产环境中是否可以留空。

---

**English Text: `.env.example` from `sentry` project**

```
# =============================================================================
# Sentry — Environment Configuration
# =============================================================================
# Copy this file to .env and adjust the values for your environment.
# Never commit .env to version control — add it to .gitignore.
# =============================================================================

# --- Required ---

# PostgreSQL connection string. Must use the postgresql:// scheme.
# For production, always use a dedicated database user with minimal privileges.
DATABASE_URL=postgresql://sentry:sentry@localhost:5432/sentry

# Secret key for session signing and CSRF tokens. Generate with:
#   python -c "import secrets; print(secrets.token_hex(32))"
# Must be at least 64 hex characters. Rotating this key invalidates all sessions.
SECRET_KEY=

# --- Optional: Feature Toggles ---

# Enable the experimental AI triage feature. This routes incoming errors
# through an LLM-based classifier before they hit the human inbox.
# Set to "true" to enable. Default: false.
SENTRY_AI_TRIAGE_ENABLED=false

# --- Optional: Integrations ---

# Slack webhook URL for incident notifications. Format:
# https://hooks.slack.com/services/T.../B.../xxxx
# Leave empty to disable Slack notifications.
SLACK_WEBHOOK_URL=

# --- Optional: Performance ---

# Maximum number of concurrent background jobs. Must be an integer
# between 1 and 64. Default: 4.
SENTRY_MAX_CONCURRENT_JOBS=4

# Cache backend. Accepted values: "redis", "memcached", "memory".
# "memory" is only suitable for development — it is not shared across
# processes and data is lost on restart.
SENTRY_CACHE_BACKEND=redis
```

---

**你的答案：**

| Variable Name | Required? | Type / Format Constraints | Can Be Left Empty in Production? |
|---------------|-----------|--------------------------|----------------------------------|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

---

**Answer Key（参考答案）:**

| Variable Name | Required? | Type / Format Constraints | Can Be Left Empty in Production? |
|---------------|-----------|--------------------------|----------------------------------|
| `DATABASE_URL` | Yes | `postgresql://` scheme；格式为完整连接字符串；生产环境应用专用最小权限用户 | No — 无数据库连接，应用无法启动 |
| `SECRET_KEY` | Yes | 至少 64 个 hex 字符；可通过 `python -c "import secrets; print(secrets.token_hex(32))"` 生成 | No — 留空意味着没有加密密钥，session/CSRF 保护失效 |
| `SENTRY_AI_TRIAGE_ENABLED` | No | `"true"` 或 `"false"`（字符串，不是布尔值）；默认 `false` | Yes — 这是一个 feature toggle，不启用不影响核心功能 |
| `SLACK_WEBHOOK_URL` | No | `https://hooks.slack.com/services/T.../B.../xxxx` 格式的完整 URL | Yes — 留空仅禁用 Slack 通知，属于可选集成 |
| `SENTRY_MAX_CONCURRENT_JOBS` | No | 1–64 的整数；默认 4 | Yes — 有默认值 4，留空使用默认值 |
| `SENTRY_CACHE_BACKEND` | No | `"redis"`, `"memcached"`, `"memory"` 之一；`"memory"` 仅限开发环境 | Technically yes（有默认值），但 `"memory"` 不适用于生产。生产环境必须设为 `"redis"` 或 `"memcached"` |

**评分关键点：**
- `SECRET_KEY` 不能只写 `Required`——必须补充 `至少 64 hex 字符` 这个格式约束。如果生成一个短 key 也不报错，但不满足安全要求。
- `SENTRY_CACHE_BACKEND` 的"生产环境可留空"不能答简单 yes——有默认值不会报错，但 `"memory"` 在生产环境是错误配置（注释明确指出 `only suitable for development`）。这是一个"技术上可留空但业务上不该留空"的 case，考查是否能识别配置注释中的**环境条件约束**。
- `SENTRY_AI_TRIAGE_ENABLED` 的类型不能写 `boolean`——配置文件里它是字符串 `"true"` 或 `"false"`，不是 JSON 的布尔值。这是 `.env` 文件的 common gotcha。
- `DATABASE_URL` 的生产环境特殊性在于注释中提到 `dedicated database user with minimal privileges`——说明不光要设值，还要注意安全性。

---

## Type 4: Short English Output Tasks（短英文输出）

训练从中文需求出发，写出最小可用英文——CLI 选项描述、配置文件注释、故障修复说明。

---

### Task 4.1 — 为 CLI 选项写 `--help` 描述

**题干**：假设你的工具 `archivist` 新增了两个 CLI 选项。以下是中文功能说明，请为每个选项写出 2-3 句英文 `--help` 描述。要求：

- 遵循 help 输出的标准格式：`-s, --long-name <PLACEHOLDER>  Description text.`
- 如果选项有默认值，在末尾标注 `[default: VALUE]`。
- 如果选项有约束条件（合法值范围、格式要求），在描述中说明。
- 如果选项绑定环境变量，在末尾标注 `[env: ENV_VAR_NAME]`。

**选项 A（中文）：**
> `--backup-dir`（短选项 `-b`）指定归档备份文件的存放目录。如果不指定，备份文件写入当前工作目录（`./`）。该路径必须是一个已存在且可写的目录——archivist 不会自动创建目录。

**选项 B（中文）：**
> `--retention`（短选项 `-r`）设置备份保留天数。超过这个天数的旧备份会被 `archivist prune` 自动删除。接受 1 到 365 的整数。默认值是 30 天。也可以通过环境变量 `ARCHIVIST_RETENTION_DAYS` 来设置——命令行参数优先。

---

**你的答案：**

```
选项 A:
选项 B:
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **格式正确** | 完全遵循 `-s, --long <ARG>` + 描述 + `[default:]` / `[env:]` 的 help 输出标准格式 | 格式大体正确，缺一项元信息 | 格式混乱，缺少关键元信息 | 未遵循 help 输出格式 |
| **约束说明** | 精确传达了所有约束：目录必须已存在且可写（选项 A）；1–365 整数范围且 CLI flag 优先于 env var（选项 B） | 传达了主要约束但遗漏一个次要约束 | 约束描述模糊 | 未提约束 |
| **语言质量** | 无语法错误，使用 `must be`、`accepts`、`takes precedence`、`Defaults to` 等标准 help 用词 | 1-2 处小错误，不影响理解 | 语法错误影响可读性 | 无法理解 |

**Model Answer（参考示例）:**

```
选项 A:
  -b, --backup-dir <PATH>   Directory to store archived backup files.
                            Defaults to the current working directory (./).
                            The path must be an existing, writable directory —
                            archivist does not create directories automatically.

选项 B:
  -r, --retention <DAYS>    Number of days to retain backups before they are
                            eligible for automatic removal by `archivist prune`.
                            Accepts integers from 1 to 365. [default: 30]
                            [env: ARCHIVIST_RETENTION_DAYS]
```

**句式分析：**
- 选项 A：`Defaults to`（对应"默认值"）→ `must be an existing, writable directory`（对应"必须已存在且可写"）→ `does not create directories automatically`（对应"不会自动创建"），否定式约束放在最后，形成"默认行为 → 前置条件 → 边界声明"的三层信息结构。
- 选项 B：`Accepts integers from X to Y` 是 help 输出中最标准的范围描述句式；`takes precedence over` 是表达"命令行参数优先于环境变量"的标准表述（此处用在答案注释中说明理由，但 help 文本本身不需要显式写这句话——`[env:]` 和 CLI flag 的存在本身就隐含了这个优先级）。

---

### Task 4.2 — 写配置文件注释

**题干**：你的项目 `webhook-relay` 有三个配置项。参考以下中文说明，为 `.env.example` 文件写一段英文注释。要求：

- 每条配置项用 `#` 注释说明其用途、格式、合法值、默认行为。
- 注释和被注释的默认值行（`# VAR=default`）配合呈现——让用户知道"取消注释即可启用，且知道默认值"。
- 如果某些配置与环境有关（开发 vs. 生产），在注释中标注。

**三个配置项（中文说明）：**

1. `RELAY_RATE_LIMIT`：每个 IP 每分钟允许转发的最大 webhook 数量。必须为正整数。如果你不确定设多少，50 是合理的起点。默认值是 0，表示无限制（不推荐生产环境使用）。
2. `RELAY_RETRY_MAX`：webhook 投递失败后的最大重试次数。接受 0 到 10。0 表示不重试。默认 3。重试间隔为 exponential backoff（1s, 2s, 4s, 8s...）。
3. `RELAY_SIGNING_SECRET`：用于验证 webhook 来源的 HMAC 签名密钥。生成方式：`openssl rand -hex 32`。长度必须至少 32 字符。此值在生产环境必须设置，否则所有 webhook 请求将被拒绝。

---

**你的答案：**

```
（写一段 .env.example 风格的英文注释 + 默认值行）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **信息完整性** | 每个配置项的注释包含：用途、格式/合法值、默认行为、环境差异（如有） | 每个配置项覆盖 2-3 个信息点 | 信息严重缺失 |
| **格式规范** | 使用 `#` 注释 + 被注释掉的 `# VAR=value` 行，注释在变量之前，逻辑分组清晰 | 格式基本正确 | 缺少被注释的默认值行，或格式混乱 |
| **语言质量** | 使用 `Must be`、`Set to 0 to disable`、`Required for` 等标准配置注释用语 | 1-2 处措辞不当 | 多处语法错误 |

**Model Answer（参考示例）:**

```
# --- Rate Limiting ---

# Maximum webhook deliveries allowed per IP address per minute.
# Must be a positive integer. If you are unsure, 50 is a reasonable
# starting point. Default: 0, which disables rate limiting entirely
# — this is not recommended for production deployments.
# RELAY_RATE_LIMIT=50

# --- Retry Behavior ---

# Maximum number of retry attempts after a webhook delivery fails.
# Accepts integers from 0 to 10. Set to 0 to disable retries.
# Retries use exponential backoff (1s, 2s, 4s, 8s, ...).
# Default: 3.
# RELAY_RETRY_MAX=3

# --- Security ---

# HMAC signing secret used to verify the authenticity of incoming
# webhooks. Generate with: openssl rand -hex 32
# Must be at least 32 characters. Required for production — if left
# empty in production, all incoming webhook requests will be rejected.
# RELAY_SIGNING_SECRET=
```

**注释结构分析：**
- 每条配置项用 `# --- Section ---` 分组标题分隔，形成"区域 → 用途 → 格式 → 默认行为 → 环境警告 → 被注释的默认值"的信息层级。这个层级是 `.env.example` 中最常见的注释结构。
- `RELAY_RATE_LIMIT` 的注释使用 `not recommended for production deployments`——这是配置注释中"不建议生产环境使用"的标准表达。
- `RELAY_RETRY_MAX` 的注释包含 `exponential backoff` 并附具体间隔示例 `(1s, 2s, 4s, 8s, ...)`——当行为涉及算法名称时，附上 concrete example 是好的注释习惯。
- `RELAY_SIGNING_SECRET` 不提供默认值（`=` 后为空），因为这是必须由用户生成的密钥——注释中明确告知生成命令和最低长度要求。

---

### Task 4.3 — 写一段 Troubleshooting 排查指引

**题干**：你的 CLI 工具 `warpctl` 的用户经常遇到一个启动失败的问题。以下中文描述了问题症状、根因、和两种修复方案。请用英文写一段 Troubleshooting FAQ 条目（`Q:` + `A:` 格式），包含：

- 问题症状（用户看到了什么错误信息）
- 根因（为什么会这样）
- 修复方案 A（命令行修复，可直接复制执行）
- 修复方案 B（配置文件修复，持久方案）

**中文问题描述：**

> 用户在首次运行 `warpctl dev` 时看到以下错误：
>
> ```
> Error: Cannot bind to port 3000 — address already in use.
> ```
>
> 这是因为端口 3000 被另一个进程（通常是之前没关闭的 `warpctl` 实例，或者系统服务如 `grafana`）占用了。
>
> **修复方案 A（立即修复）**：杀掉占用端口的进程。运行 `lsof -ti :3000 | xargs kill -9`。
>
> **修复方案 B（持久修复）**：在 `~/.warpctl/config.yaml` 中将 dev server 端口改为一个未被占用的端口：
> ```yaml
> dev_server:
>   port: 3001
> ```

---

**你的答案：**

```
（Q: / A: 格式的英文 troubleshooting 条目）
```

---

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Q 部分** | 用用户视角描述看到什么（`When I run X, I get error Y`），引用完整错误信息 | 描述了症状但缺少具体命令或错误信息 | 症状描述太模糊 |
| **A 部分结构** | 三段式：根因（`This happens because...` 或 `This usually means...`）+ 方案 A（labeled as immediate/quick fix）+ 方案 B（labeled as permanent fix） | 有解答但结构扁平，方案未区分优先级 | 缺少根因或只有一种方案 |
| **可执行性** | 方案 A 的命令可以直接复制粘贴；方案 B 给出具体文件路径和正确的 YAML 片段 | 命令可执行但缺少文件路径等上下文 | 命令需要用户自己补全 |
| **语言质量** | 使用 `This usually means`、`You can either... or...`、`A more permanent fix is to...` 等 troubleshooting 惯用表达 | 基本正确 | 有误导性措辞 |

**Model Answer（参考示例）:**

```
Q: When I run `warpctl dev` for the first time, it fails with:
   Error: Cannot bind to port 3000 — address already in use.

A: This usually means another process is already listening on port 3000 —
   most commonly a previous `warpctl` instance that was not shut down, or a
   system service such as Grafana.

   Quick fix — kill whatever is using the port:
     lsof -ti :3000 | xargs kill -9

   Permanent fix — change the dev server port in your config file
   (~/.warpctl/config.yaml):
     dev_server:
       port: 3001
```

**句式分析：**
- `This usually means` — 引入根因，`usually` 保持推测语气（你不是在用户的机器上，不能 100% 确定根因——好的 troubleshooting 文本保留这种不确定性）。
- `most commonly` — 列举最常见原因但留出其他可能性，防止误导用户。
- `Quick fix` vs `Permanent fix` — 用 label 区分两种方案的适用场景：一个又快又脏，一个慢但持久。这是 troubleshooting guide 中区分方案的标准做法。

---

## Type 5: Reflection / Self-Explanation Tasks（反思与自我解释）

训练元认知能力——不仅会用英语读取终端输出，还要分析自己"看懂了吗""遗漏了什么模式""下次怎么更快"。

---

### Task 5.1 — 终端英语模式反思

**题干**：在完成一次 Tutoring 会话后（无论是 Gemini 对话学习还是 Teach skill 课件自学），请用中文完成以下反思。每个回答 1-3 句即可。

**反思问题：**

```
1. 本次学习中最清晰的 1 个 terminal 输出 pattern 是什么？
   例如：help 输出的 [default: ...] 位置固定、Error 消息的 `Caused by:` 链式展开、
   配置文件注释的 `# Must be / Accepted values / Default / Set to ... to disable` 四段式、
   或 stack trace 中区分"你的代码"（src/）vs."框架代码"（node_modules/, node:internal/）

2. 本次学习中你漏识别或误判的 1-2 个模式是什么？当时为什么会漏掉？
   例如：把 DeprecationWarning 当成了 Error 而停下了操作（其实 warning 不阻塞运行）、
   漏掉了 [env: VAR_NAME] 标注导致后续排查时没想到去检查环境变量、
   在 stack trace 里花时间读了框架代码行而不是跳到第一个属于你项目的文件。

3. 下次面对一段不熟悉的终端输出时，你会改变哪 1 个具体的扫读习惯？
   例如：先看最后 5 行而非从头读起（因为报错的关键信息通常在末尾）、
   遇到 `Caused by:` / `Source:` / `Reason:` 时按链条倒序读（最深层的原因在最底部）、
   看到 `Error:` 后暂停往下翻而先确认错误类别（permission / not found / assertion / timeout）。
```

**Rubric（评分标准）:**

| 维度 | 3分（优秀） | 2分（合格） | 1分（需改进） |
|------|-----------|-----------|-------------|
| **Pattern 识别** | 命名了一个具体的终端输出结构模式，描述了其特征和识别线索 | Pattern 描述大致正确但不够精确（如只说"报错模式"没区分 Error/Warning/Deprecated） | 只说"知道了一些单词的意思" |
| **漏识分析** | 说出了具体漏掉的模式 + 分析了漏掉的原因（如"因为急着看报错内容，跳过了 `[env:]` 标注"） | 说出了漏掉的内容但原因模糊 | 没说出具体的遗漏，或归因于"词汇量不够" |
| **习惯改进** | 提出了具体的、可执行的扫读策略改变（如"先定位第一个你自己项目的文件路径"） | 有改进意愿但策略不够具体 | 未提出可执行的改进 |

**Model Answer（参考示例，仅展示结构，不作为标准答案）:**

```
1. 最清晰的 pattern：错误消息里的 "Caused by:" 链——Error 告诉你 what failed，
   Caused by: 一层层展开 why。每一层缩进一格，从表层问题一直追踪到根因。
   以前我看报错一行行往下扫，现在我知道先找到 Caused by: 的最深一层——
   那通常是修改配置就能解决的东西。

2. 漏掉的模式：help 输出中的 [env: VAR_NAME] 标注。当时注意力集中在 --flag
   本身的长短选项上，忽略了方括号里的 [env:] 信息。后果是排查时反复改命令行
   参数却发现行为没变——因为环境变量在另一边悄悄地 override 了。

3. 下次的改变：面对 CI log 或 deploy 输出时，不再从头扫——先拉到最底部，
   找 "Error:" 或 "FAILED" 行；如果底部没有，再往上找 "Caused by:" 或
   "Source:"。绝大多数终端工具把最终结论放在输出末尾。
```

---

### Task 5.2 — 好报错 vs. 坏报错：结构对比与诊断分析

**题干**：下面是同一类问题（配置文件格式错误）的两条报错消息。版本 A 来自一个设计良好的 CLI 工具，版本 B 来自一个设计粗糙的工具。请阅读两者后，用中文回答以下问题：

```
1. 版本 B 比版本 A 差在哪里？从以下四个角度分析：
   - 错误定位（是否指出了问题发生的精确位置）
   - 根因说明（是否解释了"为什么这是错误的"）
   - 修复指引（是否给了用户下一步该做什么的线索）
   - 信息颗粒度（信息量是太多还是有噪音）

2. 如果你只能给版本 B 加上一样东西来改进，你会加什么？为什么这是最重要的？
```

---

**Version A（好报错）:**

```
Error: Invalid configuration file at /home/user/.config/tasker/config.yaml

  × Unexpected value for field `retry_policy.max_attempts` at line 28, column 15.
  │ expected: an integer between 1 and 10
  │ got: "unlimited" (type: string)

  Hint: `max_attempts` requires a number, not a word. Did you mean to set
  `retry_policy.unlimited = true` instead? See the example config at
  /usr/share/doc/tasker/config.example.yaml for valid values.
```

**Version B（坏报错）:**

```
Error: YAML parsing failed
```

---

**你的答案：**

```
1. 版本 B 的问题分析：
   - 错误定位：
   - 根因说明：
   - 修复指引：
   - 信息颗粒度：

2. 给版本 B 加一样东西：
```

---

**Rubric（评分标准）:**

| 维度 | 4分（优秀） | 3分（合格） | 2分（需改进） | 1分（未达标） |
|------|-----------|-----------|-------------|-------------|
| **错误定位分析** | 指出版本 A 提供了文件路径 + 行号 + 列号 + 字段路径，版本 B 全无 | 指出定位信息差异但不全 | 只说"版本 A 信息更多" | 未进行对比 |
| **根因分析** | 指出 A 用 `expected` vs. `got` 对比模式让用户一眼看懂差异，B 没有 | 分析到 expected/got 但未提 type mismatch | 未做根因层面的对比 | 未分析 |
| **修复指引分析** | 指出 A 的 `Hint:` 和 `Did you mean...?` 是被动诊断 → 主动建议的升级，B 无 | 提到 Hint 但未分析其价值 | 只说"A 有建议" | 未分析 |
| **改进建议** | 提出的单点改进是"最小干预、最大收益"的选择（如加文件路径+行号），并有清晰的"为什么" | 改进合理但优先级偏低 | 建议含糊 | 无实质建议 |

**Model Answer（参考示例）:**

```
1. 版本 B 的问题分析：

   - 错误定位：
     版本 A 给出了四个层级的位置信息：文件路径（/home/user/.config/tasker/config.yaml）、
     字段路径（retry_policy.max_attempts）、行号（line 28）、列号（column 15）。
     用户可以直接 `vim +28 config.yaml` 跳到出错位置。版本 B 只说 "YAML parsing failed"
     ——不告诉你哪个文件、哪一行、哪个字段。YAML 文件可能有几百行，
     用户需要盲扫整个文件。

   - 根因说明：
     版本 A 使用 "expected / got" 对比模式告诉用户：工具期望什么（integer 1-10）、
     实际收到了什么（"unlimited" string）。这个对比让用户立即理解——
     原来我把字符串写进了一个需要数字的字段。版本 B 的 "YAML parsing failed"
     没有告诉用户期望 vs. 实际的差异，用户甚至不知道是自己的字段写错了类型。

   - 修复指引：
     版本 A 的 "Hint:" + "Did you mean...?" 是优秀的修复指引范例——
     它不仅指出错误，还猜测用户可能想做什么，提供了替代方案和参考文件路径。
     版本 B 没有任何修复指引，用户只能去 Google "YAML parsing failed"——
     而这会返回上百万个无关结果。

   - 信息颗粒度：
     版本 A 的信息多但每条都有用：位置让你找到错误、期望值让你理解规则、
     Hint 让你修复。版本 B 的信息少但还带了噪音："YAML parsing" 是一个实现细节——
     作为用户，你不需要知道解析器是怎么工作的，你只需要知道你的配置哪里写错了。

2. 给版本 B 加一样东西：

   加文件路径和行号：`Error: Invalid config at config.yaml:28`

   这是最重要的，因为：（1）它把"不知道问题在哪"变成了"知道去哪里修"，
   是最小的信息增量换取最大的行动力提升；（2）带行号的编辑器可以直接跳转；
   （3）就算不解释为什么（暂时缺少根因分析），用户至少可以看到那个位置的
   YAML 片段自己判断——一个位置信息值一个完整的排错 session。
```

---

## 任务使用指南

### 建议使用顺序

1. **先做 Recognition（Type 1）**：建立对终端输出中结构信号词和格式约定的快速识别能力。Task 1.1 适合检查后立即对答案，Task 1.2 的标注可以和同伴对比讨论——`[default:]`、`[env:]`、`Caused by:`、`must be` 这些模式是后续所有任务的基础。
2. **再做 Translation Triage（Type 2）**：在有结构识别基础后训练翻译决策——终端输出往往很长（stack trace 几十行、build log 几百行），不是所有英文都值得逐句翻译。省时间的核心能力是"知道哪 3 行值得精读"。
3. **接着做 Operational（Type 3）**：把识别能力转化为操作能力——能在不看翻译的情况下从 `--help` 输出组合出正确命令，能从配置文件中提取变量的类型和约束条件。
4. **然后做 Short Output（Type 4）**：从输入转向输出——写 CLI help 描述、配置文件注释、troubleshooting 条目。这是从"看懂终端"到"自己能产出清晰终端输出"的关键一步。
5. **最后做 Reflection（Type 5）**：在学习会话结束后做，培养持续改进的元认知习惯。Task 5.2 可以与另一个学习者互相批改来获得不同视角——一个人觉得理所当然的信息组织方式，可能另一个人完全没注意到。

### 时间估算

| 任务 | 预计时长 | 类型 |
|------|---------|------|
| Task 1.1 | 4 min 做题 + 3 min 对答案 | 个人 |
| Task 1.2 | 3 min 扫读标注 + 3 min 对答案 | 个人/配对 |
| Task 2.1 | 8 min 做题 + 4 min 对答案 | 个人 |
| Task 2.2 | 2 min 做题 + 2 min 对答案 | 个人 |
| Task 3.1 | 5 min 做题 + 3 min 对答案 | 个人 |
| Task 3.2 | 6 min 填表 + 4 min 对答案 | 个人 |
| Task 4.1 | 6 min 写作 + 3 min 自评对照 rubric | 个人 |
| Task 4.2 | 6 min 写作 + 3 min 对照 | 个人 |
| Task 4.3 | 5 min 写作 + 3 min 对照 | 个人 |
| Task 5.1 | 5 min 反思写作 | 个人 |
| Task 5.2 | 8 min 分析写作 + 5 min 讨论（如有同伴） | 个人/配对 |
| **总计** | **约 78-88 min** | |

### 与 Gemini Tutor / Teach Skill 的配合

- **Gemini 对话学习后**：做 Type 1 + Type 2（刚学完的终端输出模式还新鲜，识别和分级决策最有效——特别是 `Caused by:` 链和 `[default:]` / `[env:]` 格式刚练习过）。
- **Teach skill 课件自学后**：做 Type 3 + Type 4（课件提供了结构化的 CLI 输出和配置文件模板，操作和写作输出有据可查——例如课件里有很多 help 输出和 `.env.example` 范例可以参考）。
- **每次学习会话末尾**：做 Type 5（反思和元认知在 learning episode 刚结束时效果最好——尤其是刚排了一个 bug 或跑完一次失败的 deploy 后，反思"哪些行我没看但该看"）。
- **间隔复习时**：随机抽取 Type 1 + Type 2 中的 2-3 题快速重做，检查速度和准确率是否提升。Target：Task 1.1 在 2 分钟内正确率 > 90%；Task 2.2 在 1 分钟内 5/5 全对。
- **实战强化**：每次在实际工作中遇到终端报错时，拿 30 秒做 Task 2.2 式的快速分类（哪行是 Error、哪行是框架噪音、哪行是你的文件），然后对照自己"该读的读了没、该跳的跳了没"。
