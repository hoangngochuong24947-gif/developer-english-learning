# Gemini 口语陪练教案：CLI Help、配置文件与错误信息场景

## 1. 场景教学目标

帮助学习者建立对 **终端输出文本模式** 的快速解析能力——能扫一眼就判断这段终端输出属于哪种信息类型：是命令用法说明（usage/syntax）、配置要求（config requirement）、运行错误（runtime error）、还是诊断提示（diagnostic hint）。这是开发者在终端里高效工作的核心速读技能：不需要逐行读懂，但必须瞬间定位"这条输出在要求我做什么"。

**Understand / Memorize / Practice 框架**贯穿整节会话：
- **Understand**：建立终端输出的信息分类模型——先判段类，再精读关键参数。
- **Memorize**：植入选段识别所需的信号词/句式 chunk（`required field`, `unrecognized option`, `deprecated: use … instead`, `permission denied` 等），不按词汇表记忆，按错误场景和响应动作分类。
- **Practice**：用真实 CLI help 片段、config 报错、stack trace 做快速归类 + 诊断推理练习。

## 2. 单次会话结构（40 分钟）

| 阶段 | 时长 | 做什么 |
|------|------|--------|
| **Warm-up** | 5min | 展示上节课见过的一段 CLI 错误输出（如 `ERROR: unrecognized option '--port'`），问："这一行里几个信息块？哪个是错误类型？哪个是触发参数？" 快速激活分类框架 |
| **Core** | 20min | 选取一种终端输出类型深度走读——Session 1：CLI `--help` 与 Usage 行（`usage:`, `positional arguments`, `optional arguments`, `required` vs `[optional]`）；Session 2：配置文件错误信息（`invalid value`, `duplicate key`, `missing required field`, `expected type X, got Y`）；Session 3：运行时错误与诊断输出（`Traceback`, `cause:`, `suggestion:`, exit codes, signal words like `connection refused`, `timed out`, `permission denied`） |
| **Practice** | 10min | 给一个混合终端输出片段（包含 usage + warning + error），让学习者逐行归类（usage / config-error / runtime-error / warning / hint），不给提示，练完逐条复盘，要求说出每条的"响应动作"（install something? fix a typo? check permissions?） |
| **Wrap-up** | 5min | 从当节课材料中提炼 3-4 个 **应瞬间识别的高频 chunk**（如 `fatal:` = 立即停止、`invalid value:` = 检查对应字段的类型、`missing required argument` = 补充参数），写进笔记，下次 warm-up 直接抽测 |

## 3. Gemini 应提出的关键问题

**Q1.**「看这条 usage 行：*`usage: deploy [--env ENV] [--dry-run] [--force] <target>`*——请你用中文告诉我：哪些参数是可选的（optional）？哪个参数是必须的（required）？`<target>` 和 `[--env ENV]` 的标记差异意味着什么？」

**Q2.**「这段 terminal 输出有三行——*`ERROR: invalid configuration value for 'port': expected integer, got "3000a"`* / *`WARNING: 'deprecated_key' is no longer supported, use 'new_key' instead`* / *`INFO: listening on 0.0.0.0:3000`*——这三行分别是什么信息类型？如果不看 WARNING 直接用会有什么后果？哪一行可以安全忽略？」

**Q3.**「*`fatal: unable to access 'https://github.com/user/repo.git/': Failed to connect to github.com port 443: Connection refused`*——这条错误有几个层级？最外层是谁报的（`fatal:`）？中间层（`unable to …`）在干什么？底层原因是什么？指出每一层在回答什么问题：发生了什么 / 在哪里发生 / 为什么发生。」

**Q4.**「下面三句话混在一起，挑出哪句需要你**修改代码/配置**、哪句需要你**安装东西**、哪句纯粹是**进度通知**——*A) pip install -r requirements.txt failed with exit code 1. B) Compiling 47/128 modules... C) ModuleNotFoundError: No module named 'yaml'*。」

**Q5.**「假设你要在团队文档里记录一个类型错误的解决方案，请用英文口头描述三步：这个错误长什么样（error signature）→ 是什么原因引起的（cause）→ 怎么修（fix）。用你刚学到的 `was caused by …`, `to resolve this, …` 模板。」

**Q6.**「*`WARNING: .env file not found, using default values.`* 和 *`ERROR: .env file is required to start the server.`*——同样的文件缺失，为什么一条是 WARNING 一条是 ERROR？从两句话的措辞里找信号：第二条多了哪个关键词让严重程度升级了？」

## 4. 常见学习困难与应对

**困难 1：把 CLI usage 行的符号当装饰，不会读**
> 学习者看到 `<arg>`, `[opt]`, `--flag=VAL`, `{a|b}` 这些元语法符号时，习惯性跳过或逐词翻译，不知道这些符号是结构标记。
> **应对策略**：建立"usage 行速读四符号"——尖括号 `<required>` = 必填、方括号 `[optional]` = 可选、管道 `{a|b}` = 互斥选项、全大写 `ENV` = 占位符，实际使用时要替换。先让学习者做符号匹配（看到 `<target>` 就说"这是必填参数"），不要让他们翻译整行。

**困难 2：遇到 multi-line error 只看最后一行**
> 学习者常跳过 stack trace 直接看最后一句，但最后一句往往是最内层的报错而非根因。
> **应对策略**：训练"反向阅读法"——从 `Caused by:` 或错误链的最底层（通常在最前面）开始读，每往上一层问"为什么这一层会失败"。遇到 Python traceback 时，让学习者先找到 `raise` 或最底部的 frame 再读原因。

**困难 3：混淆 YAML/TOML/JSON 错误信息中的术语**
> 不同配置格式的错误信息用词不同：JSON 报 `Unexpected token`、YAML 报 `mapping values are not allowed here`、TOML 报 `invalid key`。学习者看到不认识的术语就卡住。
> **应对策略**：不要解释术语本身，教"关键字定位法"——遇到格式错误时先找行号/列号（`line 12, column 5`），再往回看报错的那一行实际配置，对比错误信息说的"expected X, got Y"，实际文件里写的是什么。90% 的配置错误可以通过对比 expected vs actual 旁路解决。

**困难 4：读不出 exit code 和运行结果的关系**
> 学习者跑完命令只看是否有文字报错，不检查 `$?` 或 exit code。但实际上很多工具失败时只返回非零 exit code，stdout 可能完全正常。
> **应对策略**：教 exit code 约定——0 = success、1 = generic error、2 = misuse（输错了参数）、126 = permission denied、127 = command not found。每次看到命令结束先问"exit code 是多少？"再决定怎么读后面的输出。

## 5. 中英文混用指导

- **教学逻辑用中文**：为什么 CLI usage 行要设计成这个格式、config error 的分类逻辑、troubleshooting 的阅读策略——全用中文讲，降低认知负荷。
- **目标语言片段保留英文**：所有终端输出原文、错误信息原文、CLI help 片段、配置 schema 注释——保持英文不翻译。信号词（`fatal:`, `unrecognized`, `permission denied`, `deprecated`）也应保持英文，因为它们就是终端里实际看到的词。
- **学习者产出允许中英夹杂**：练习环节如果学习者说"这行是错误类型 `invalid value`，说明配置字段的值类型不对"，完全接受。目标是**定位准确 + 判断响应动作快**，不是语言纯净度。
- **抽象概念给中文术语标签**：usage line → 用法行、required argument → 必填参数、optional flag → 可选标记、stack trace → 调用栈回溯、exit code → 退出状态码、config schema → 配置骨架——给学习者中文锚点快速归类。
- **error 解剖用三层框架**：signature（错误签名/长什么样）→ cause（原因层）→ resolution（解决层），三层全用中文命名，帮助学习者对每条报错快速结构化为"它说了什么 / 为什么会发生 / 我应该做什么"。

## 6. 应避免的做法

- **不要**把 CLI help 当精读课文逐行翻译——这是信息定位训练，不是翻译练习。目标是"扫一眼知道在哪找需要的信息"，不是"读懂每行每个词"。
- **不要**一次教多种输出类型——每节课只聚焦一种终端文本（help 输出 / config 报错 / 运行时错误），每种配 5-6 个来自真实工具的片段深度走查。
- **不要**用编造的假错误信息——所有练习材料必须来自真实 CLI 工具的输出：`git`、`npm`、`docker`、`pip`、`cargo`、`kubectl`、`terraform`。保持学习者接触的是开发者真实会遇到的报错语域。
- **不要**跳过 WARNING——中国学习者习惯只关注红色报错、忽略黄色警告。但 WARNING 里常藏着 deprecation notice、安全提示和即将变成 ERROR 的预演信息。必须有意识地训练"WARNING 也要扫一眼 severity 级别（deprecation > security > best-practice hint）"。
- **不要**在 wrap-up 给出超过 4 个 chunk——认知负载控制。3-4 个高频信号词（如 `fatal:`, `missing required`, `deprecated: use … instead`, `connection refused`）比 10 个零散术语有效得多。
- **不要**解释英语语法——学习者不需要知道 `unrecognized` 是过去分词做定语，需要知道看到 `unrecognized option '--xxx'` 意味着参数输错了、去检查 `--help`。
- **不要**把 error message 和 help text 当成文本分析的对象——它们是**行动指令**，每一行都在告诉你"去做什么"。始终把讨论导向"读完这段输出后，你的下一步操作是什么"。
