# Must Memorize: CLI Help / Config / Error Messages 场景

> 目标：**瞬时识别** — 不是背拼写，不是学语法，而是在终端里一眼认出这些词并立刻知道它在说什么。
>
> 使用方式：遮住中文列，快速扫英文列，看能否脱口说出含义。卡住的地方就是你需要强化的。
>
> 本场景的文本全部来自终端输出——无上下文铺垫、格式高度压缩、信息密度极高。你的目标是在 30 秒内判断：这是配置问题？权限问题？还是代码逻辑错误？

---

## 1. Terms（术语 — 单个高频词）

> 这些词是 CLI 输出中最高频的信号词。认出它们，你就知道当前在处理什么类型的信息。

| English Term | Chinese Explanation | Where You Will See It |
|---|---|---|
| flag | 标志/开关：布尔型命令行选项，后面不跟值，只表示开或关 | CLI help 中 `--verbose`、`--dry-run`、`--force` 这类不需要带参数的选项；文档中 "Pass the `--debug` **flag** to enable debug output" |
| option | 选项：命令行中可选的命名参数，通常以 `--` 或 `-` 开头 | help 输出的 `OPTIONS:` 段落；"Available **options**: `--output`, `--config`" |
| argument | 参数/位置参数：命令行中按位置传递的值，不带 `--` 前缀 | help 输出的 `ARGUMENTS:` 段落或尖括号 `<INPUT>` 标记；"Required **argument**: `<source_dir>`" |
| parameter | 参数：option 和 argument 的上位词，泛指传给命令的任何值 | 文档中 "The function accepts the following **parameters**"；config 文件中 "Each **parameter** must be a valid JSON object" |
| env var | 环境变量（environment variable 的缩写） | README 中 "Set the following **env vars** before running"；`.env.example` 文件；报错 "missing required **env var**: `DATABASE_URL`" |
| config | 配置/配置文件：控制程序行为的设置集合 | 项目根目录的 `config.toml`、`config.yaml`、`config.json`；help 输出中 "`-c, --config <PATH>`" |
| default | 默认值：你不显式设置时程序使用的值 | help 输出中每条 option 末尾的 `[default: 8080]`；文档中 "**Defaults to** `info` if not set" |
| required | 必需的/必填的：不提供程序就无法运行或会报错 | help 输出中 `<REQUIRED>` 标记或 `[required]` 标签；config schema 中 `"required": ["api_key", "model"]`；报错 "**Required** argument missing: `<OUTPUT_DIR>`" |
| deprecated | 已弃用：还能用但不建议用，未来版本会删除 | 终端 warning "**Deprecated**: `--legacy-api` is **deprecated** as of v2.0"；Changelog 中 "**Deprecated** `--old-format` in favor of `--new-format`" |
| verbose | 详细输出模式：让程序输出更多运行时信息 | `--verbose` 或 `-v` flag；文档中 "Run in **verbose** mode to see per-file processing details" |
| debug | 调试：比 verbose 更细粒度的诊断输出级别 | log level 选项 `--log-level debug`；env var `DEBUG=*`；文档中 "Set `DEBUG=true` to enable stack traces in error responses" |
| trace | 追踪：最细粒度的日志级别，记录每一步执行 | log level 中的 `trace` 级别（比 debug 更细）；"Set `LOG_LEVEL=trace` for full request/response logging" |
| silent | 静默模式：完全不输出，连正常信息也不打印 | `--silent` 或 `-q` flag；文档中 "Use `--silent` to suppress all output except errors" |
| quiet | 安静模式：只输出错误，不输出进度/信息 | `--quiet` flag（比 silent 略宽松）；"Run with `--quiet` to skip progress bars and info messages" |
| stdout | 标准输出：程序的正常输出流，默认打印到终端 | help 中 "Write output to **stdout** instead of a file"；shell 重定向 `> /dev/null 2>&1` 中的 `1` 就是 stdout |
| stderr | 标准错误：程序的错误输出流，默认也打印到终端但与 stdout 分开 | 报错总是写到 stderr；文档中 "Error messages are written to **stderr**, not stdout" |
| exit code | 退出码：进程结束时的返回值，0 表示成功，非 0 表示失败 | shell 中 `echo $?` 查看上一个命令的 exit code；文档中 "Returns **exit code** 1 on configuration errors, 2 on network errors" |
| stack trace | 堆栈跟踪：报错时打印的函数调用链，从最外层到出错位置 | 终端报错 "**Stack trace**: at Server.start (/app/server.js:42:15) at Object.<anonymous> (/app/index.js:10:1)" |
| fatal | 致命错误：程序无法继续运行，立即终止 | 终端报错 "**Fatal** error: cannot open configuration file"；syslog 中的 `FATAL` 级别 |
| warning | 警告：有问题但不阻止程序运行，提醒你注意 | 终端黄色/`WARN` 前缀的输出；"**Warning**: config file not found, using defaults" |
| info | 信息：正常运行中的状态消息，既不报错也不警告 | 终端 `INFO` 前缀的输出；"**Info**: server listening on port 8080" |
| permission denied | 权限被拒绝：当前用户没有对应文件/端口的读写或执行权限 | 终端报错 "EACCES: **permission denied**, open '/etc/nginx/nginx.conf'"；端口绑定报错 "**permission denied** binding to port 80" |
| timeout | 超时：操作在规定时间内没有完成，程序放弃等待 | 终端报错 "**Timeout**: request to https://api.example.com took longer than 30000ms"；config 中 `REQUEST_TIMEOUT=30` |
| retry | 重试：失败后自动再次尝试 | 终端输出 "Connection failed, **retry** 1/3 in 5 seconds…"；config 中 `MAX_RETRIES=3` |
| fallback | 回退/备用方案：首选方案失败后使用的替代方案 | 文档中 "**Fallback** to local cache if the remote API is unreachable"；config 注释 "`# Fallback language when detection fails`" |

---

## 2. Chunks（词组 — 高频搭配）

> 这些是终端输出中反复出现的固定或半固定表达。认出它们，你就能在满屏英文中快速抓到主干信息。
>
> `[PLACEHOLDER]` 标记的是会变化的填充部分——实际输出中会被替换为具体值。

| English Chunk | Chinese Explanation | Example in Context |
|---|---|---|
| Usage: `[COMMAND]` `[OPTIONS]` | 用法/语法：命令行工具的调用格式说明 | "**Usage: deploy [OPTIONS] <ENV>**" — 告诉你 deploy 命令后面可以跟选项，必须跟一个环境名 |
| Run with `--help` for more information | 运行 `--help` 获取更多信息（help 输出的收尾句式） | "**Run with --help for more information**" — 终端输出的最后一句话，告诉你还有更多细节可查 |
| Required argument missing: `[ARG]` | 缺少必选参数（CLI 报错高频） | "**Required argument missing: <OUTPUT_DIR>**" — 你没传必需的输出目录参数 |
| Unknown option: `[OPTION]` | 无法识别的选项（拼错或不存在） | "**Unknown option: --verbos**" — 你拼错了，应该是 `--verbose` |
| Unrecognized argument: `[ARG]` | 无法识别的参数（传了多余或错误的位置参数） | "**Unrecognized argument: ./wrong/path**" — 程序不认识这个参数 |
| Permission denied | 权限被拒绝（最常见阻塞性错误之一） | "Error: EACCES: **permission denied**, mkdir '/var/log/app'" — 没有权限创建目录 |
| Command not found | 命令未找到（系统里没装这个工具或不在 PATH 里） | "zsh: **command not found**: docker-compose" — 你输的命令名不对或没装 |
| To fix this, run `[COMMAND]` | 这样修复（error message 内嵌的修复指引） | "**To fix this, run** `npm install` to install missing dependencies" — 报错信息直接告诉你修法 |
| If the problem persists, `[ACTION]` | 如果问题持续存在则执行某动作（troubleshooting 标准句式） | "**If the problem persists,** check your firewall settings or contact your system administrator" — 前面的步骤没解决就做这个 |
| Set the following environment variables | 设置以下环境变量（配置段落的引导句） | "**Set the following environment variables** before starting the server: `API_KEY`, `DB_URL`, `LOG_LEVEL`" |
| Defaults to `[VALUE]` | 默认值为某值（help 输出高频，告诉你不用显式设置） | "`--port <PORT>`  **Defaults to** `8080`" — 你不传端口就用 8080 |
| Valid values are: `[LIST]` | 合法取值为以下选项（枚举约束声明） | "`--format <FORMAT>`  **Valid values are:** `json`, `yaml`, `toml`" — 只能从这三个里选 |
| Must be one of: `[LIST]` | 必须是以下之一（与 Valid values are 同义，语气更强） | "`log_level` **Must be one of:** `debug`, `info`, `warn`, `error`" — 必须是其中之一，其他值会被拒绝 |
| See logs for details | 查看日志获取详细信息（报错信息省略细节时的指针） | "Configuration validation failed. **See logs for details**" — 终端只告诉你失败了，具体原因在日志文件里 |
| Run in verbose mode with `-v` | 用 `-v` 运行详细模式（排查问题时最常收到的建议） | "If the build fails silently, **run in verbose mode with `-v`** to see each step's output" |
| Aborting due to `[REASON]` | 由于某原因中止（进程主动退出的标准措辞） | "**Aborting due to** configuration error: missing required field 'api_key'" — 程序检测到问题后主动退出 |
| Retrying in `[N]` seconds… | N 秒后重试（网络/连接类报错高频） | "Connection refused. **Retrying in 5 seconds…** (attempt 2/3)" — 程序在自动重试，不是卡住了 |
| Overrides the value in `[SOURCE]` | 覆盖某来源的值（配置优先级说明的高频句式） | "Setting this environment variable **overrides the value in** `config.toml`" — env var 优先级高于配置文件 |
| Expected `[X]` but got `[Y]` | 期望 X 但得到了 Y（断言/校验类报错标准格式） | "AssertionError: **Expected** status 200 **but got** 403" — 程序期望一个值却拿到了另一个 |
| Failed to `[VERB]` | 做某事失败（错误消息的万能开头） | "**Failed to** parse config file: unexpected token at line 12"；"**Failed to** connect to database: connection refused" |
| Could not `[VERB]` | 无法做某事（比 Failed to 语气稍轻，但同样是阻塞性） | "**Could not** resolve host `api.example.com`"；"**Could not** read file: No such file or directory" |
| No such file or directory | 文件或目录不存在（最常见的文件系统错误） | "Error: ENOENT: **no such file or directory**, open './config/production.yaml'" — 路径写错了或文件确实不存在 |
| Is `[SERVICE]` running? | 某服务在运行吗？（排查连接失败时的建议检查） | "Connection refused — **is the database running?** Check with `pg_isready`" — 暗示你可能忘了启动依赖服务 |
| Try increasing `[PARAMETER]` | 尝试增加某参数值（超时/内存不足类问题的标准建议） | "Request timeout — **try increasing** `REQUEST_TIMEOUT` in your config" |
| Set to `[VALUE]` to disable | 设为某值来禁用功能（配置注释高频表达） | "`# ENABLE_CACHE=true`  `# Set to false to disable` response caching" — 布尔型配置的典型注释 |
| See `[DOC]` for more details | 参见某文档获取更多细节 | "For a complete list of environment variables, **see** `.env.example` **for more details**" |
| Must be a valid `[TYPE]` | 必须是合法某类型（参数校验报错） | "`PORT` **must be a valid** integer between 1 and 65535" |
| Values above `[THRESHOLD]` are not recommended | 超过某阈值的值不建议使用 | "**Values above** 4096 **are not recommended** and may cause performance degradation" |

---

## 3. Sentence Patterns（句型 — 可套用的句子结构）

> 这些是 CLI help、配置注释和报错信息中反复出现的完整句子骨架。把 `[PLACEHOLDER]` 替换成具体内容，就是一条真实的终端输出。

| Pattern Template | When It Is Used | Real Example |
|---|---|---|
| `[ERROR_TYPE]: [EXPLANATION]` | 报错的标准格式：错误类型在前，解释在后 | "**Error: EACCES: permission denied**, open '/etc/config.yaml'" |
| `[COMMAND] [OPTIONS] <REQUIRED_ARG> [OPTIONAL_ARG]` | help 输出的 Usage 行：描述命令如何调用 | "**Usage: migrate [OPTIONS] <SOURCE_DB> [TARGET_DB]**" — 尖括号是必选，方括号是可选 |
| `-o, --output <PATH>  [DESCRIPTION]  [default: [VALUE]]` | help 输出中 option 条目的标准格式 | "**`-p, --port <PORT>  Listening port  [default: 8080]`**" |
| `[X] requires [Y] to be set` | 声明硬性依赖：缺少 Y 则 X 不工作 | "**The `--push` flag requires `REMOTE_URL` to be set** in your environment" |
| `[X] must be set when [Y] is enabled` | 声明条件必填：启用 Y 时 X 也必须设置 | "**`CACHE_TTL` must be set when `ENABLE_CACHE` is enabled**" |
| `If [X] is not set, [Y] is used as the default` | 声明默认回退逻辑：X 未设置时用 Y | "**If `DATABASE_URL` is not set, `sqlite:///./dev.db` is used as the default**" |
| `[X] is ignored when [Y] is set` | 声明参数互斥/覆盖：设了 Y 则 X 被忽略 | "**The `--config` flag is ignored when `CONFIG_PATH` is set** in the environment" |
| `[X] will be removed in [VERSION]. Use [Y] instead.` | Deprecation 警告标准句式 | "**`--legacy-api` will be removed in v4.0. Use `--v2-api` instead.**" |
| `[X] is deprecated and scheduled for removal` | 声明弃用计划（比上一句更正式的写法） | "**The `sync` subcommand is deprecated and scheduled for removal in the next major release**" |
| `[ACTION] before [ACTION]` | 声明操作顺序（先做 A 再做 B） | "**Run `init` before `start`** to generate the required configuration files" |
| `Make sure [CONDITION] before [ACTION]` | 声明前置检查 | "**Make sure the database is running before** executing the migration scripts" |
| `[TOOL] supports the following [FORMATS/PLATFORMS/...]` | 声明支持范围 | "**This exporter supports the following output formats**: JSON, CSV, Parquet, and Avro" |
| `[X] can be specified multiple times` | 声明可重复使用的 option/flag | "**`--include` can be specified multiple times** to add several search paths" |
| `This may take [DURATION]` | 提示操作耗时（不要让用户以为是卡住了） | "Indexing the repository for the first time. **This may take several minutes** for large codebases" |
| `The value of [X] must satisfy [CONSTRAINT]` | 声明值的约束条件 | "**The value of `MAX_CONNECTIONS` must satisfy**: greater than 0 and less than or equal to 65535" |

---

## 4. Document Labels（文档标签 — CLI help / Config / Error 中的结构标记）

> 这些是终端输出和配置文件中反复出现的段落标题、字段标记和结构提示。认出它们，你就能在满屏英文中快速跳到你需要的段落。

| English Label | Where It Appears | What It Tells You |
|---|---|---|
| USAGE / Usage | CLI `--help` 输出的第一段 | 命令的调用语法概览 — 先看这里确认命令的基本结构：哪些是必选、哪些是可选、参数顺序是什么 |
| OPTIONS / Options | CLI `--help` 输出的主要段落 | 所有可选参数的完整列表，每条包含短名 `-x`、长名 `--xxx`、参数类型 `<VALUE>`、描述和默认值 |
| ARGUMENTS / Arguments | CLI `--help` 输出中紧随 Usage 的段落 | 位置参数列表 — 不带 `--` 前缀、必须按顺序传递的参数，通常用尖括号 `<REQUIRED>` 和方括号 `[OPTIONAL]` 区分 |
| SUBCOMMANDS / Commands | CLI `--help` 输出中（多子命令工具） | 子命令列表 — 像 `git` 这种有 `git add`、`git commit` 的工具会列出所有子命令 |
| ENVIRONMENT / Environment Variables | CLI help 或 README 的配置段 | 可通过环境变量控制的参数列表 — 通常比命令行 option 更全，包含只在环境变量层面暴露的内部配置 |
| EXAMPLES / Examples | CLI help 末尾或 README | 实际使用示例 — 理解命令用法的捷径，比读 option 列表更快掌握常见场景 |
| CONFIGURATION / Configuration File | README 或文档导航 | 配置文件的位置、格式、完整参数列表和说明 |
| `#` (comment) | `.env` / `.yaml` / `.toml` / `Dockerfile` 中以 `#` 开头的行 | 配置项说明注释 — 解释这个配置项的作用、取值范围和默认值；`#` 后面的文字就是文档 |
| `# Required` / `# Optional` | 配置文件注释中 | 标记某个配置项是必需还是可选 — `# Required` 意味着不设置程序会报错 |
| `# Default: [VALUE]` | 配置文件注释中 | 默认值声明 — 你不取消注释或修改，程序就用这个值 |
| `# Example: [VALUE]` | 配置文件注释中 | 示例值 — 展示一个合法的配置值长什么样，用来对照你的配置是否正确 |
| `[default: ...]` | CLI `--help` 输出的每条 option 描述末尾 | 该 option 的默认值 — 看到这个就知道不需要显式传 |
| `[env: ...]` | CLI `--help` 输出的每条 option 描述末尾 | 对应的环境变量名 — 告诉你也可以通过这个环境变量设置，优先级通常在命令行 option 之后 |
| `[possible values: ...]` | CLI `--help` 输出的每条 option 描述末尾 | 枚举合法值列表 — 参数只能从这些值中选一个 |
| Error: / ERROR: | 终端 stderr 输出行首 | 错误信息前缀 — 后面跟的是阻塞性错误，意味着操作没有成功执行 |
| Warning: / WARN: / WARNING: | 终端 stderr 或日志行首 | 警告信息前缀 — 后面跟的是需要注意的问题，但程序还能继续运行 |
| DeprecationWarning: | 终端 stderr（Python 等语言运行时） | 弃用警告 — 你或你的依赖在用即将被删除的旧 API，不修的话下次升级会炸 |
| Stack trace / Traceback | 终端报错输出中的代码定位块 | 函数调用链的完整回溯，从入口函数一路追到出错的那一行，最底部（或最顶部，依语言不同）是真正的错误源头 |
| `at [PATH]:[LINE]:[COLUMN]` | Stack trace 的每一行 | 代码定位信息 — 错误发生在哪个文件、第几行、第几列，让你可以直接跳过去看 |
| Caused by: | Stack trace 中（Java / Rust / Node.js 常见） | 错误链的根因层 — 表面错误是由这个更深层的错误导致的，修这个才是根本 |
| Exit code: `[N]` | 进程终止信息或 CI 输出 | 进程的返回值 — `0` 表示成功，非 `0` 表示失败；非零值的具体含义通常需要查该工具的文档 |
| signal: `[SIGNAME]` | 进程被杀死的消息（如 Docker / k8s / shell） | 进程收到了什么终止信号 — `SIGTERM`（被要求正常退出）、`SIGKILL`（被强制杀掉通常是 OOM）、`SIGSEGV`（段错误，通常是代码 bug） |
| TROUBLESHOOTING | README 或文档章节标题 | 排错指南 — 常见问题和对应的解决步骤，遇到报错先搜这里 |

---

## 5. Warning / Constraint Phrases（警告约束语）

> 终端和配置文件中的这些短语，每一个都自带紧迫度标签。绿色可以继续跑不用停，黄色需要注意但不一定现在修，红色意味着当前操作已经失败或即将失败。
>
> 学会区分别让黄色让你 panic，也别让绿色让你错过真正的坑。

| English Phrase | What It Actually Means | Seriousness |
|---|---|---|
| This is deprecated and will be removed in `[VERSION]` | 这个东西在指定版本会被删掉——你现在还能用，但你的脚本/配置/代码在升级后一定会挂 | 红色 |
| `[X]` is required | X 是必填的——不提供程序直接报错退出，没有默认值兜底 | 红色 |
| Permission denied | 权限不够——进程试图访问/修改无权触碰的文件或端口。这不是代码错误，是运行环境权限问题 | 红色 |
| Command not found | 系统里找不到这个命令——要么没装，要么 PATH 不对。不解决就无法继续 | 红色 |
| Connection refused | 连接被拒绝——目标端口没有服务在监听。通常是目标服务没启动，或端口号写错了 | 红色 |
| Aborting due to `[REASON]` | 程序检测到无法恢复的错误，主动退出——还没开始做的事都被跳过了 | 红色 |
| Failed to `[VERB]` | 某项操作失败——这是阻塞性错误，程序在告诉你它没能完成你要求的事 | 红色 |
| No such file or directory | 路径不存在——最常见但也是最容易修的错误之一。检查拼写和相对路径 | 红色 |
| Unknown option: `[OPTION]` | 你不小心传了一个不存在的选项——多半是拼写错误或把 option 名和别的工具搞混了 | 红色 |
| `[X]` cannot be used with `[Y]` | X 和 Y 互斥，不能同时使用——你得二选一 | 红色 |
| Values above `[N]` may cause `[PROBLEM]` | 超过 N 可能导致问题——暗示有已知的性能/稳定性边界，越界不一定会炸，但官方这么写了就别试 | 黄色 |
| This may take several minutes | 这个操作需要几分钟——不是卡住了，耐心等。如果超过合理时长还没完成，那才是真的挂了 | 绿色 |
| Using default value for `[X]` | 你没设置 X，程序用了默认值——这是信息提示，不一定是问题，除非默认值不是你想要的 | 黄色 |
| `[X]` is not set; `[Y]` will be used | X 没设置，会使用 Y 作为回退——同上一句，知道会用 Y 就行，确认 Y 是不是你能接受的 | 黄色 |
| Ignoring `[X]` because `[Y]` is also set | 程序忽略了你设置的 X，因为有更高优先级的 Y——你的配置不是最终生效的，心里要有数 | 黄色 |
| `[X]` is experimental and may change | X 是实验性功能——现在可以尝鲜，但别在自动化脚本里依赖它，API 随时会变 | 黄色 |
| This feature is not yet available on `[PLATFORM]` | 这个功能在你的平台上还没上线——不是你不会用，是官方还没支持 | 黄色 |
| `[X]` should be set to `[Y]` in production | 生产环境中 X 应该设为 Y——这是一个推荐配置，暗示当前默认值对生产环境不够好 | 黄色 |
| Unexpected `[VALUE]`: expected `[EXPECTED]` | 程序拿到了意料之外的值——可能是不合法的输入，也可能是前置步骤的输出格式发生了变化 | 黄色 |
| Fix planned for `[VERSION]` | 已知问题，计划在某个版本修复——你暂时只能 work around，等升级 | 黄色 |
| Unknown fields found: `[LIST]` | 配置文件中出现了程序不认识的字段——不一定是配置错误，可能是拼错了字段名，也可能是不小心混入了另一个工具的配置 | 黄色 |
| Retrying… (attempt `[N]`/`[M]`) | 第 N 次重试，总共 M 次——程序在自动重试，还没放弃，不用立刻介入 | 绿色 |
| Done / Successfully / Finished | 操作成功完成——这就是你等的信号，可以继续下一步了 | 绿色 |
| Skipping `[X]` because `[REASON]` | 跳过了某个步骤或文件——不一定会影响最终结果，但需要确认跳过的是否是你关心的东西 | 绿色 |
| Tip: `[SUGGESTION]` | 使用建议——不是错误也不是警告，而是提示更好的用法 | 绿色 |

---

## 速查清单（遮住右侧自测）

使用方式：打印此页或双屏。用手指/卡片遮住"速记信号"列，只看左边的英文，尝试在 2 秒内说出：

1. 它是什么意思？
2. 这是哪个类别的信息？（术语/配置注释/报错模板/...）
3. 它属于什么严重程度？（如果来自第 5 节）

卡住的部分标记出来，下次只需复习这些——这就是你终端英语的薄弱点。

| Quick Scan (English) | 速记信号 (Chinese) |
|---|---|
| Usage: `[CMD]` `[OPTIONS]` | 命令调用格式 |
| `[default: 8080]` | 默认值，不传就用这个 |
| `[env: API_KEY]` | 对应的环境变量名 |
| `[possible values: json, yaml]` | 只能从这些值里选 |
| Required argument missing | 必选参数没传 —— 红色 |
| Unknown option | 不存在的选项 —— 红色 |
| Permission denied | 权限不够 —— 红色 |
| Command not found | 系统里没这个命令 —— 红色 |
| Connection refused | 连不上，目标服务没跑 —— 红色 |
| No such file or directory | 路径/文件不存在 —— 红色 |
| Failed to… / Could not… | 操作失败 —— 红色 |
| Aborting due to… | 因某原因中止 —— 红色 |
| Deprecated; will be removed | 快被删了，现在就得迁 —— 红色 |
| Overrides the value in… | 优先级高于另一个配置源 —— 黄色 |
| Ignoring X because Y is set | 你的配置没生效 —— 黄色 |
| This may take several minutes | 耐心等，不是卡住了 —— 绿色 |
| Retrying in N seconds | 自动重试中，还没挂 —— 绿色 |
| Done / Successfully | 成功了，继续下一步 —— 绿色 |
| See logs for details | 细节在日志里，终端不展开了 |
| `at [PATH]:[LINE]:[COLUMN]` | 报错的精确位置 |
| Must be one of: `[LIST]` | 枚举约束，只能选列表里有的 |
| Set to `[VALUE]` to disable | 设为某值关闭功能 |
| If the problem persists… | 前面几步没修好就做这个 |
| Run with `--help` for more info | 这是摘要，完整版跑 --help |
