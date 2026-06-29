# Quiz Bank: CLI Help, Configuration, and Error Messages

> 测验目标：检验你是否能**快速判断**终端输出中每一行英文的功能角色——是阻塞性错误还是非阻塞警告？是配置约束还是用法说明？是默认值声明还是弃用通知？——并在不逐字翻译的前提下定位关键信息和下一步动作。
>
> 测验时长：15-20 分钟 | 总题数：18 题 | 总分：18 分

---

## 使用说明（中文）

本测验包含四个部分：

- **Section A: Chunk 识别**（6 题，每题 1 分）—— 阅读句子，判断划线部分传达了什么信息。考的是你能否一眼认出默认值声明、权限错误、弃用警告、配置约束、env var 优先级、和 help 语法约定。
- **Section B: 输出结构导航**（4 题，每题 1 分）—— 给定一个查找目标，选择应该在终端输出或配置文件的哪个区域/层级寻找。考的是 Usage line vs Options section vs stack trace vs config comment 的结构感知。
- **Section C: 功能意图判断**（5 题，每题 1 分）—— 阅读一句话，判断它在终端输出中的功能角色：Blocking Error（阻塞性错误）/ Warning-Deprecation（警告弃用）/ Conditional Instruction（条件指引）/ Informational（信息陈述）。
- **Section D: 结构阅读**（3 题，每题 1 分）—— 一段模拟的终端会话输出，每句标注 [A][B][C][D]。回答哪一句提供了指定的信息。

**建议**：做题时不要查 `04_must_memorize.md`。做完后对照文末的 Answer Key 自查，重点关注答错的题目的中文解释。

---

## Section A: Chunk Recognition（Chunk 识别）

**指令**：阅读以下句子，关注**划线部分**。选择划线部分最准确的解读。每题只有一个正确答案。

---

### A1

The deploy command accepts `--port <PORT>` with **`[default: 8080]`**.

What does the underlined chunk tell you?

A) The tool uses this value automatically when the user does not provide a port number.
B) The tool requires the user to set this value to a different port before the first run.
C) The tool will pick a random available port if this value is not explicitly configured.
D) The tool warns that this port may conflict with other local services on the same host.

---

### A2

**`Error: EACCES: permission denied, open '/etc/nginx/nginx.conf'`**

What does the underlined error type and message tell you?

A) The code contains a logic bug that causes the application to crash during startup.
B) The process does not have sufficient system rights to access the specified file path.
C) A required software dependency is missing from the current installation environment.
D) The network connection to the remote configuration server was refused or timed out.

---

### A3

**`DeprecationWarning: The \`--legacy-api\` flag is deprecated and will be removed in v4.0. Migrate to the v2 API.`**

What does the underlined chunk tell you?

A) The flag is a newly introduced feature that requires additional setup to activate.
B) The flag currently functions but will cease to work in a specified upcoming release.
C) The flag has already been deleted from the codebase and triggers an immediate error.
D) The flag is an optional optimization that improves performance but is not required.

---

### A4

**`# Accepted values: "json", "yaml", "toml"`**

What does this config-file comment tell you?

A) The setting automatically infers the best format based on the input file extension.
B) The setting only permits the enumerated options and rejects any value outside them.
C) The setting lists recommended formats but allows custom extensions with a plugin.
D) The setting documents formats that were supported in previous versions but are now removed.

---

### A5

**`When set, overrides the config file value. Must be a valid UTF-8 string.`**

What does the underlined chunk tell you about this environment variable?

A) It supplements the config file by merging its value with the file-based setting.
B) It takes precedence over the equivalent entry found in the configuration file.
C) It only activates when the corresponding config file entry is missing or blank.
D) It stores a temporary runtime value that resets when the process restarts.

---

### A6

**`Usage: build [OPTIONS] <SOURCE_DIR>`**

What does the bracket and angle-bracket syntax tell you?

A) Both `[OPTIONS]` and `<SOURCE_DIR>` are mandatory for the command to execute correctly.
B) `[OPTIONS]` denotes optional flags while `<SOURCE_DIR>` denotes a required argument.
C) `<SOURCE_DIR>` is optional but at least one item inside `[OPTIONS]` must be specified.
D) Both `[OPTIONS]` and `<SOURCE_DIR>` can be omitted — the command has sensible defaults.

---

## Section B: Output Structure Navigation（输出结构导航）

**指令**：阅读以下场景描述，选择最合适的查找位置。每题只有一个正确答案。

---

### B1

You ran a CLI tool with `--help` and got a screenful of output. You need to quickly find out whether `--output` takes a file path as an argument, what its accepted formats are, and whether it has a default fallback. Which section of the help output should you scan?

A) The Usage line showing the overall command syntax at the top
B) The Options section listing each flag with its type, description, and defaults
C) The Examples section demonstrating common invocation patterns
D) The Environment section listing related environment variable overrides

---

### B2

Your `pip install` command failed with a wall of text. You need to determine whether the failure is caused by a version conflict between dependencies or a network timeout. Which line in the output should you look for first as the root cause?

A) The progress indicator showing download percentages for each package
B) The success summary listing packages that were already satisfied
C) The error line near the end beginning with `ERROR:` or the final traceback
D) The wheel-building messages showing compilation warnings for C extensions

---

### B3

You are reading a `.env.example` file to configure a new project. You see a line preceded by `# Uncomment below and replace with your actual key.`. Where does this kind of setup instruction appear?

A) In the compiled binary's embedded usage string displayed at application startup
B) In the inline comment placed directly above an environment variable declaration
C) In the stack trace generated when the application fails to read the variable
D) In the `--help` output section describing command-line argument overrides

---

### B4

Your Node.js application crashes with a stack trace containing dozens of lines. Most lines reference paths like `node:internal/modules/cjs/loader` and `node:events`. You want to find the line in **your own project code** that triggered the error. Which line in the stack trace should you scan for?

A) The very first line of the stack trace listing the error type and message
B) The lines referencing `node:internal` paths, read from top to bottom
C) The first line referencing a file path inside your own project directory
D) The last line of the entire trace, which always points to user code

---

## Section C: Function / Intent Judgment（功能意图判断）

**指令**：阅读以下句子，判断它在终端或配置上下文中的功能角色。从以下四个标签中选择一个：

| 标签 | 含义 | 典型信号词 |
|------|------|-----------|
| **Blocking Error** | 阻塞性错误——操作失败，不修复无法继续 | `Error:`, `Fatal:`, `cannot`, `failed to`, `permission denied`, `not found` |
| **Warning / Deprecation** | 非阻塞警告或弃用通知——当前能跑，但需要关注或规划迁移 | `Warning:`, `WARN`, `deprecated`, `will be removed`, `no longer supported` |
| **Conditional Instruction** | 条件性操作指引——满足条件后执行操作，或遇到 X 时尝试 Y | `If...try...`, `To enable..., set...`, `Make sure...before...`, `Run...to...` |
| **Informational** | 中性信息——状态报告、默认值说明、进度更新、描述性陈述 | `default:`, `Accepted values:`, `Successfully`, `Running on`, `Usage:` |

---

### C1

"ModuleNotFoundError: No module named 'sqlalchemy'. Please verify that the package is installed in the current Python environment."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C2

"Successfully built 12 packages and installed 87 dependencies in 24.3 seconds."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C3

"The `--single-threaded` flag is deprecated as of v2.1 and will be removed entirely in v3.0. Switch to `--workers 1` for equivalent behavior."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C4

"If the health check returns a 503 status after deployment, verify that all upstream services are reachable and retry with `--wait-for-services 30`."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

### C5

"Fatal error: cannot allocate memory — the requested buffer size of 2 GB exceeds the available system memory (512 MB free)."

Your judgment: \_\_\_\_\_\_\_\_\_\_

---

## Section D: Structure Reading（结构阅读）

**指令**：阅读以下模拟的终端会话输出。每行前面标注了 [A][B][C][D]。回答 D1-D3 的问题，每题只填一个字母。

---

> ```
> $ app deploy staging --release
> [A] Error: listen EADDRINUSE: address already in use 0.0.0.0:443
> [B] This means another process is already bound to port 443, preventing the deployment server from starting.
> [C] To resolve this, first identify the conflicting process by running `lsof -i :443`, then either stop that process or launch this app on a different port with `--port <PORT>`.
> [D] If the error persists after switching ports, check whether a system-level reverse proxy such as nginx or HAProxy is also bound to the same port, and inspect your process manager's restart policy for port-conflict loops.
> ```

---

### D1

Which sentence gives you the **specific error type** and the **exact resource** in conflict (port number)?

Your answer (A/B/C/D): \_\_\_

---

### D2

Which sentence provides the **primary diagnostic command** and the **two direct resolution paths** (stop the conflicting process OR switch ports)?

Your answer (A/B/C/D): \_\_\_

---

### D3

Which sentence describes **deeper investigation steps** — what to check when the straightforward fix does not resolve the problem?

Your answer (A/B/C/D): \_\_\_

---

## Answer Key（答案对照表）

> **格式**：正确答案 + 简洁中文解释 + 错误选项为什么错 + 参考 `04_must_memorize.md` 中的相关条目。

---

### Section A — Chunk Recognition

| 题号 | 答案 | 解释 |
|------|------|------|
| **A1** | **A** | `[default: 8080]` 是 CLI help 输出中声明默认值的固定格式：用户不传参数时，工具自动使用该值，无需手动设置。B 错在"requires the user to change"——默认值不等于强制修改。C 错在"random available port"——默认值是固定值，不是随机。D 错在"warns about conflict"——这里是声明默认值，不是警告。参考：`04_must_memorize.md` Chunks §2: *"[default: N]: 默认值声明——不传参数时自动使用该值"*。 |
| **A2** | **B** | `EACCES: permission denied` 是操作系统返回的权限错误码，表明进程没有足够的系统权限访问目标文件。这是权限问题，不是逻辑错误、不是缺少依赖、不是网络问题。A 错在"logic bug"——代码逻辑错误会抛 `AssertionError` 或 `TypeError`。C 错在"missing dependency"——缺少依赖是 `ModuleNotFoundError` 或 `ImportError`。D 错在"network connection refused"——网络问题是 `ECONNREFUSED`。参考：`04_must_memorize.md` Terms §1: *"EACCES: 权限不足，常见于文件读写/端口绑定/目录创建操作"*；Warning §5: *"Permission denied: 操作被系统拒绝——先检查文件所有者和权限位，不要改代码"*（红色级别）。 |
| **A3** | **B** | `deprecated ... will be removed in v4.0` 是弃用警告的标准句式：功能目前还能用，但在指定的未来版本中会被删除。`Migrate to` 告诉你替代方案。A 错在"newly introduced"——deprecated 是旧的即将删除，不是新的。C 错在"already been deleted"——deprecated 意味着还能用但不再推荐。D 错在"optional optimization"——deprecated 意味着应该停止使用，不是性能优化建议。参考：`04_must_memorize.md` Terms §1: *"deprecated: 已弃用——还能用但不建议，未来会被删除"*；Warning §5: *"This feature is deprecated — 还能用但随时可能被删掉，应该迁移到替代方案"*（红色级别）。 |
| **A4** | **B** | `# Accepted values:` 是配置文件注释中定义枚举约束的固定句式——这个配置项只接受列出的值，输入其他任何值都会被拒绝或导致未定义行为。A 错在"automatically infers"——枚举约束意味着必须手动选择，不会自动推断。C 错在"allows custom extensions"——`Accepted values` 通常表示封闭列表，不是开放扩展。D 错在"previous versions"——这里描述的是当前版本的有效值，不是历史记录。参考：`04_must_memorize.md` Chunks §2: *"Accepted values: ... 声明枚举约束——只能从列表中选择"*；Sentence Patterns §3: *"[Config key] accepts [list]: 陈述配置项的合法取值空间"*。 |
| **A5** | **B** | `When set, overrides the config file value` 是环境变量文档中的优先级声明——env var 的值会覆盖配置文件中的同名设置。env var > config file > default 是常见的配置优先级链。A 错在"supplements ... by merging"——override 是覆盖，不是合并。C 错在"only activates when missing"——override 意味着只要设置了就会覆盖，不管 config file 里有没有。D 错在"resets when the process restarts"——env var 的生命周期是进程级别，但句子说的是优先级，不是说生命周期。参考：`04_must_memorize.md` Chunks §2: *"overrides the config file value: 环境变量的优先级高于配置文件"*；Sentence Patterns §3: *"When set, overrides [X]: 陈述 env var 对配置文件的覆盖关系"*。 |
| **A6** | **B** | `[OPTIONS]` 方括号和 `<SOURCE_DIR>` 尖括号是 CLI help 输出的通用语法约定：方括号 = 可选，尖括号 = 必选。`Usage:` 行用这种格式在一行内传达命令的完整调用结构。A 错——方括号里的不是必选。C 错——尖括号里的是必选，且 OPTIONS 可以不传任何值。D 错——尖括号里的参数不能省略。参考：`04_must_memorize.md` Terms §1: *"`[OPTIONS]` 方括号 = 可选，`<ARG>` 尖括号 = 必选——CLI help 的通用语法约定"*；Document Labels §4: *"Usage line: 一行展示命令的完整调用语法——[可选] 和 <必选> 一眼区分"*。 |

---

### Section B — Output Structure Navigation

| 题号 | 答案 | 解释 |
|------|------|------|
| **B1** | **B** | 要找某个具体 flag 的类型（是否接受参数）、约束（accepted values）和默认值（default）→ 应该扫描 **Options section**。这是 help 输出中每个 flag 的详细说明段。A 错——Usage line 只展示整体语法骨架，不列具体 flag 的默认值和约束。C 错——Examples 演示典型用法，但不系统性地列出每个 flag 的约束和默认值。D 错——Environment section 列出环境变量覆盖，不描述 CLI flag 的类型和默认值。参考：`04_must_memorize.md` Document Labels §4: *"Options section (in --help output): 每个 flag 的类型、默认值和约束的详细描述——查具体 flag 用法时来这里"*。 |
| **B2** | **C** | 安装失败时，要找根因 → 直接定位 `ERROR:` 行或最后的 traceback。安装输出虽然有很多行（进度、编译、警告），但根因总是在最后的错误输出中。A 错——进度条只显示下载状态，不报告错误原因。B 错——"already satisfied" 是正常信息，不是错误信号。D 错——编译警告（compilation warnings）通常是非阻塞的，不会导致 install 失败。参考：`04_must_memorize.md` Document Labels §4: *"Error line (in build/install output): 带 `ERROR:` 或 `Error:` 前缀的行，或最后的 traceback——是排查安装失败根因的入口"*；Warning §5: *"Error: [TYPE]: [message]: 阻塞性错误——后面的 message 说明具体原因，先读这一行再决定下一步"*（红色级别）。 |
| **B3** | **B** | `# Uncomment below...` 这类指令出现在配置文件（`.env.example`、`.yaml`、`.toml`）的**行内注释**中，紧挨在配置项上面，指导用户如何填写。A 错——编译后的二进制不会包含配置教程文本。C 错——stack trace 记录运行时的错误调用链，不包含配置填写指令。D 错——`--help` 输出描述 CLI flag 用法，不描述配置文件内部如何填写。参考：`04_must_memorize.md` Document Labels §4: *"Config file inline comment: 配置文件中以 `#` 开头的注释行——解释该配置项的作用、合法值、默认行为，或指导用户如何填写"*；Chunks §2: *"Uncomment and set... 去掉注释并设置...（配置模板中的高频引导句式）"*。 |
| **B4** | **C** | 在混合了框架内部路径和用户代码路径的 stack trace 中，要定位**自己的代码** → 扫描 stack trace，找到**第一个引用你项目目录路径**的行。`node:internal` 和 `node_modules` 都是第三方/运行时代码，你的代码通常在 `src/`、`app/`、`lib/` 等自己创建目录下。A 错——第一行只说错误类型，不一定是你的代码行。B 错——`node:internal` 是 Node.js 运行时内部，不是你的代码。D 错——最后一行不一定是用户代码：在异步调用链中最后一行可能是事件循环触发点。参考：`04_must_memorize.md` Document Labels §4: *"Stack trace user-code line: `at <function> (<project-path>:<line>:<col>)`——在 stack trace 中找第一个引用自己项目目录的行，这是错误触发点"*。 |

---

### Section C — Function / Intent Judgment

| 题号 | 答案 | 解释 |
|------|------|------|
| **C1** | **Blocking Error** | `ModuleNotFoundError` 是 Python 的硬错误——缺少依赖，程序无法启动或继续执行。虽然后半句有 `Please verify...` 的指引语气，但错误类型本身是阻塞性的：没有装这个包，代码跑不了。注意不要把后面的建议句当成这句话的主要功能角色——先判断句子前半段（错误声明）的优先级。参考：`04_must_memorize.md` Terms §1: *"ModuleNotFoundError: 缺少 Python 包——不是代码逻辑问题，是环境没配好"*；Warning §5: *"ModuleNotFoundError / ImportError: 硬错误——必须先安装对应包，否则不可能跑通"*（红色级别）。 |
| **C2** | **Informational** | `Successfully built ... and installed ...` 是安装/构建完成后的状态报告——纯信息性陈述，没有错误信号（无 `Error:`）、没有警告信号（无 `WARN`/`deprecated`）、没有操作指令（无 `Run`/`Try`/`Make sure`）。这是一条告诉你"事情做完了，一切正常"的消息。参考：`04_must_memorize.md` Chunks §2: *"Successfully installed/built [N] packages: 安装/构建完成的状态报告——一切正常"*；Sentence Patterns §3: *"[Past-tense verb] + [count] + [object]: 陈述已完成操作的典型句式"*。 |
| **C3** | **Warning / Deprecation** | `deprecated as of v2.1` + `will be removed entirely in v3.0` 是标准的弃用警告双信号：当前版本已标记弃用，未来版本将彻底删除。`Switch to ... for equivalent behavior` 提供了迁移路径。这不是阻塞性错误（当前还能用），也不是纯信息陈述（有 urgency），而是带时间压力的警告。参考：`04_must_memorize.md` Terms §1: *"deprecated: 已弃用——还能用但不建议用，未来会删除"*；Warning §5: *"This feature is deprecated — 还能用但随时可能被删掉，应该迁移到替代方案"*（红色级别）。 |
| **C4** | **Conditional Instruction** | `If the health check returns a 503 ..., verify ... and retry with ...`——标准的三段式条件排错指令：(1) 触发条件 `If ...`；(2) 诊断动作 `verify that ...`；(3) 修复命令 `retry with ...`。这不是错误（句子本身不是一个错误消息），不是警告（无 `deprecated`/`will be removed`），不是纯信息（有明确的行动指令）。参考：`04_must_memorize.md` Sentence Patterns §3: *"If [symptom], [diagnostic-action] and [fix-command]: 条件排错指引——troubleshooting guide 的核心句式"*；Chunks §2: *"verify that... 验证/确认...（排错指引中的检查步骤）"*。 |
| **C5** | **Blocking Error** | `Fatal error: cannot allocate memory`——`Fatal` 是比 `Error` 更严重的级别，表示进程不可恢复地将要终止。后半句的数值对比（2 GB requested vs 512 MB available）解释了为什么失败。这是最硬的错误类型——不是能暂时忽略的警告，不是条件性的排查指引，不是中性的状态信息。参考：`04_must_memorize.md` Terms §1: *"Fatal error: 致命错误——进程无法继续运行，比普通 Error 更严重"*；Warning §5: *"Fatal: 不可恢复的致命错误——进程即将终止，必须解决才能继续"*（红色级别）。 |

---

### Section D — Structure Reading

| 题号 | 答案 | 解释 |
|------|------|------|
| **D1** | **A** | 句 A 包含错误类型 `EADDRINUSE`（address already in use）和冲突资源 `0.0.0.0:443`（IP + 端口）。这是错误输出的第一行——kernel-level error code + human-readable message + 具体的资源标识符。句 B 解释了这个错误的含义，但没有给出具体端口号。句 C 提供修复步骤。句 D 提供深入排查方向。参考：`04_must_memorize.md` Terms §1: *"EADDRINUSE: 端口已被占用——Address already in use"*；Document Labels §4: *"Error line: 第一行给出错误类型 + 冲突资源的标识"*。 |
| **D2** | **C** | 句 C 以 `To resolve this` 引导修复动作，包含：(1) 诊断命令 `lsof -i :443`（找出谁占用了端口）；(2) 两条解决路径——`stop that process` 或 `launch this app on a different port with --port <PORT>`。这是典型的 troubleshooting guidance 结构。句 A 只是报错，句 B 只是解释，句 D 是深层排查——都不是主要修复步骤。参考：`04_must_memorize.md` Chunks §2: *"To resolve this, ... 要解决此问题，...（troubleshooting 中的修复引导句式）"*；Sentence Patterns §3: *"either [action-A] or [action-B]: 提供二选一的解决方案"*。 |
| **D3** | **D** | 句 D 以 `If the error persists after switching ports` 开头——假设主要修复（换端口）已经尝试过但无效，然后引导更深层的排查：检查反向代理（nginx/HAProxy）和进程管理器的重启策略。`persists after` + `check whether` 构建的是"after the obvious fix fails"的二级排查逻辑。句 A/B/C 都不具备这种"主要方案无效后的备选路径"的功能——A 是报错，B 是解释，C 是主要修复。参考：`04_must_memorize.md` Sentence Patterns §3: *"If the problem persists after [primary-fix], check [deeper-cause]: 主要修复无效后的二级排查路径"*。 |

---

## Scoring Guide（评分指南）

| 分数 | 等级 | 建议行动 |
|------|------|---------|
| **14 – 18** | Ready（准备就绪） | 你对终端输出、配置注释、报错信息的关键信号识别能力已扎实。可以进入实战——找 3 个你实际使用的 CLI 工具，跑 `--help` 后遮住输出，凭记忆写出 5 个 option 的默认值和类型；故意触发一个权限错误并 30 秒内说出根因。继续完成 `05_practice_tasks.md` 中的操作任务和短输出任务。 |
| **10 – 13** | Review needed（需要复习） | 你的识别能力已有基础，但在某些类型上还不稳定。回顾上面标注的答错题目类型（是 chunk 识别弱？还是输出结构导航不熟？还是 Error vs Warning vs Instruction 混淆？），重新精读 `04_must_memorize.md` 中对应的小节，然后 2 天后再做一次本测验。特别注意：如果你在 Section C 的 Blocking Error 和 Warning/Deprecation 上混淆，回想规则——能继续跑的是 Warning，不修就跑不了的是 Error。 |
| **0 – 9** | Retake after another session（需要重新学习） | 你的终端输出阅读基础还需要加强。建议：(1) 重新跟 Gemini 完成本场景的对话学习（使用 `01_gemini_tutor_pack.md`）；(2) 打开 `04_must_memorize.md`，用遮住中文列的方式逐行速扫，直到每个英文条目能在 2 秒内脱口说出它的功能类别；(3) 打开 3 个实际项目的 `.env.example` 文件，用荧光笔标出所有约束声明（`Accepted values`）、默认值声明（`default:`）、优先级声明（`overrides`）；(4) 跑 3 个不同的 CLI 工具的 `--help`，圈出所有 `[default:]`、`[required]`、`[OPTIONS]`、`<ARG>` 标记；(5) 一周后再测一次本测验。 |

---

## 题目类型分布与诊断表

| 你错在哪类题上 | 说明你缺什么 | 重点补习 |
|---------------|-------------|---------|
| Section A 错误较多 | Chunk 识别速度慢——看到 `[default: 8080]`、`Accepted values:`、`deprecated` 不能立刻判断它在终端输出中的功能角色 | 重做 `04_must_memorize.md` Chunks §2 速扫训练；在真实终端输出中标注每个 chunks 的功能类别 |
| Section B 错误较多 | 输出结构感弱——不知道 help 的 Usage line vs Options section 分别回答什么问题，不熟悉 stack trace 的内外代码分层 | 重读 `04_must_memorize.md` Document Labels §4；拿 5 个真实 CLI 的 `--help` 输出，用不同颜色标注 Usage line / Options / Arguments / Environment 区域 |
| Section C 错误较多 | 功能意图判断混淆——分不清 Blocking Error / Warning-Deprecation / Conditional Instruction / Informational | 精读 `04_must_memorize.md` Sentence Patterns §3 + Warning §5 + Terms §1，关注每种类型的信号词和场景上下文 |
| Section D 错误较多 | 结构阅读弱——能看懂单句，但不习惯在连续终端输出中追踪信息的功能流（报错 → 解释 → 修复 → 深层排查） | 练习：找真实 troubleshooting guide，标注每句话的功能角色；注意终端输出的"信息流"有固定顺序：error → cause → fix → fallback |
