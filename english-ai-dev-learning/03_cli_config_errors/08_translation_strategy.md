# 阅读与翻译策略：CLI 帮助、配置文件和报错信息的高效处理

面对终端输出——`--help` 文本、`.env` / `.yaml` / `.toml` / `.json` 配置文件、error message、warning、troubleshooting 日志——逐句翻译是最低效的策略。终端文本是**功能性文本**：你的目标不是读懂每一个词，而是在最短时间内定位到**让你继续操作或排除故障**的关键信息。以下是五个可操作的策略。

---

## 1. 快速浏览的内容（Skim）

**规则：如果这行文本不影响你当前的操作决策，就浏览它。**

| 内容类型 | 示例 | 为什么可以浏览 |
|---|---|---|
| CLI help 中的版本号和作者行 | `foobar v3.2.1 — Maintained by the FooBar team` | 不影响命令用法 |
| help 中的 long-form description | `FooBar is a next-generation build orchestrator designed for monorepos...` | 你已经知道自己在用什么工具 |
| 配置文件顶部的模板注释块 | `# Copy this file to .env.local and adjust values` | 见过一次就够了，之后每次直接跳到 key |
| 你不用的 flag/option 段落 | `--legacy-peer-deps` when you're on a fresh project | 用到再查，不预读 |
| 堆栈中重复的 framework 内部调用行 | `at Object.<anonymous> (/node_modules/webpack/lib/...)` | 堆栈的前几行和最后一行才重要 |
| JSON/YAML 中你已经理解的配置项 | `"port": 3000` — 你知道这是什么 | 不需要翻译 |

**练习**：打开任意一个 CLI 工具的 `--help` 输出。遮住第一段 description——你是否仍然知道怎么用它？如果是，那段 description 属于浏览范畴。

---

## 2. 精读翻译的内容（Deep Translate）

**规则：如果误解这行可能导致命令执行失败、配置错误或故障排除方向完全跑偏，就必须精确理解。**

| 必须精读的内容 | 英文信号词 | 风险 |
|---|---|---|
| 必选参数/必填配置项 | `Required`, `REQUIRED`, `Must be set`, `<param>` (尖括号表示必选) | 漏了直接报错 |
| 前置条件 | `Requires`, `Prerequisites`, `Only available when` | 环境不对白忙一场 |
| 错误消息中的 cause/hint 行 | `Caused by:`, `Did you mean?`, `Perhaps you need to` | 这是排查入口，误解则方向错误 |
| 配置项的值的约束 | `Must be one of`, `Valid values:`, `Accepts:`, `Range:` | 填错值不报错但行为异常 |
| Breaking / Deprecated 标记 | `[DEPRECATED]`, `Removed in`, `No longer supported`, `Use --new-flag instead` | 按旧文档/旧记忆操作直接翻车 |
| 权限/安全相关警告 | `Permission denied`, `EACCES`, `Insufficient privileges`, `Run as root` | 操作失败且可能暴露安全误解 |
| YAML/TOML 中的互斥配置 | `Cannot be used with`, `Conflicts with`, `Mutually exclusive` | 同时开启两个互斥选项，行为未定义 |

**示例**：看到 `"--port <number>    Port to listen on (default: 3000). Must be between 1024 and 65535."` —— `Must be between` 后面的范围必须精读。如果你设了 `80`，某些系统上会静默失败或需要 sudo，而不是给你一个清晰的报错。

---

## 3. 暂时忽略的内容（Ignore Temporarily）

**规则：如果它不影响接下来一小时内你能否成功完成当前任务，就跳过。**

- **完整堆栈 trace（超过 10 行）**：只读前三行（error type + first location）和最后一行（exit code）。中间 30 行 framework 内部调用几乎不提供可操作信息——除非你在给 framework 报 bug。
- **你不使用的功能的配置段落**：读 `.yaml` 时，`plugins:` 下面如果有 20 个插件配置而你只需要 2 个——跳过另外 18 个。需要时 Ctrl+F。
- **Debug/verbose 级别日志**：`--verbose` 输出中的 `DEBUG:` 行属于"问题复现后深入排查时再看"的范畴。
- **Config 文件中标注 `Optional` 且 default 已经合理的项**：不改也能跑，先不读。
- **CLI help 中你当前不用的 subcommand**：`foobar --help` 列了 15 个 subcommand，你只需要 `init` 和 `deploy`——另外 13 个暂时不看。

**记忆口诀**："接下来一小时用不到的就先不读。"

---

## 4. 结构优先阅读法（Structure-First Reading）

终端文本有固定结构模板。识别结构比逐行阅读高效一个数量级。

**针对三种文本类型的结构扫描流程**：

### CLI `--help` 输出
1. **找 Usage 行** —— 看命令语法骨架。`Usage: foobar <command> [options]` 告诉你这是一个 subcommand 驱动的工具。
2. **扫 Commands 列表** —— 确认有哪些子命令，每个一行，5 秒扫完。
3. **定位当前需要的 subcommand 的 Options** —— 只看 Flags 表，不看 description 段落。
4. **最后扫 Examples**（如果有） —— 复制最接近你需求的例子改参数。

### 配置文件（.env / .yaml / .toml / .json）
1. **扫 section/key 名称** —— 不读值、不读注释，30 秒建心理地图："这个文件管 database、auth、logging 三块"。
2. **标记 Required keys** —— 找到带 `REQUIRED` 注释或没有 default 值的 key。
3. **找出互斥/冲突 key** —— 搜索 `conflicts with`、`cannot be used with`。
4. **读你需要的 section 的注释** —— 只有你要改的那个 section 才逐行读注释。

### Error 输出
1. **读第一行** —— error type + 一句话描述。这是问题性质。
2. **找文件路径 + 行号** —— 定位出错位置。
3. **找 `Caused by:` / `suggestion:` / `hint:`** —— 这是排查方向。
4. **忽略 framework 堆栈行** —— 除非 hint 指向你的代码且框架行为不符合预期。

**练习**：拿一个你经常用的 CLI 工具的 `--help` 输出，计时 20 秒只读 Usage + Commands 标题，然后说出这个工具有几个子命令。能做到，说明结构阅读能力已经在线。

---

## 5. AI 辅助精准翻译（AI-Assisted Targeted Translation）

**不要**把整个 `--help` 输出或完整 stack trace 粘贴给 AI 要求翻译。这等于放弃主动判断，而且 AI 往往会逐行解释，淹没关键信息。

**正确做法**：你定位关键片段，AI 解决语言歧义。

| 步骤 | 你的动作 | AI 的动作 |
|---|---|---|
| 1 | 从 `--help` 中找到你不理解的 option description | -- |
| 2 | 只粘贴那 1-2 行 + 你的使用意图 | 解释：这个 flag 到底是做什么的，设了和不设有什么区别 |
| 3 | 从 error 中提取 cause 行 | -- |
| 4 | 把 cause 行 + 你执行的命令一起粘贴 | 解释：到底是什么条件不满足，给出修复方向 |
| 5 | 验证 AI 解释是否符合你的场景上下文 | -- |

**示例对话**：
- 你 → AI：*"I ran `docker compose up` and got: 'Error response from daemon: port is already allocated.' My `.env` has `PORT=5432`. What exactly is conflicting and how do I resolve it?"*
- AI 给出解释
- 你判断：「端口被占用，要么改 `.env` 里的 PORT，要么停掉占用的进程」

**反面教材**：把 200 行 `--help` 全文粘贴 → AI 返回 1500 字翻译 → 你花了 5 分钟读完，仍然不知道 `--watch` 和 `--hot` 的区别是什么。

---

## 决策速查表

| 场景 | 行动 |
|---|---|
| 刚打开一个 CLI 工具的 `--help` | 20 秒扫 Usage + Commands → 定位你需要的 subcommand 的 Options |
| 看到 `<required>` 尖括号参数或 `REQUIRED` 标记 | 逐词精读，确认值的类型和约束 |
| 看到 `Must be one of:` / `Valid values:` | 精读，选错值可能不报错但行为异常 |
| 看到报错 `Caused by: ...` 或 `Did you mean ...?` | 精读这一行，这是排查入口 |
| 看到堆栈 trace 30 行 | 读前 3 行 + 最后 1 行，中间跳过 |
| 打开一个 `.yaml` / `.toml` 配置文件 | 30 秒扫 key 名称建心理地图 → 只精读你需要的 section |
| 看到 `[DEPRECATED]` 或 `Removed in vX` | 逐词精读 + 找到替代方案，不要继续用旧写法 |
| 看到 config 模板顶部注释块 `# Copy this file...` | 见过一次就跳过，之后直接定位到 key |
| 报错信息看不懂，不知道从哪下手 | 复制错误第一行 + cause 行 + 你执行的命令，一起问 AI |
| 看到 `Conflicts with` / `Cannot be used with` | 精读，确认你的配置没有同时开启互斥项 |

---

## 核心原则

1. **目的是排除故障或正确配置，不是读完文档。** 跑通命令比读完 help 重要。
2. **终端输出有固定结构——先读骨架，再读肉。** Usage 行 > Options 表 > Examples；Error type > Location > Cause；Config keys > Values > Comments。
3. **你的大脑负责定位关键行，AI 负责消除关键行的语言歧义。** 不要用 AI 替代你的结构判断——AI 不知道你当前到底要做什么。

应用这套策略后，处理一个陌生 CLI 工具的 help 输出 + 首次配置 + 首次报错排查，时间应从 20-30 分钟（逐行阅读+翻译）压缩到 5-8 分钟（结构扫描+定向精读），同时配置正确率和故障排除效率反而更高——因为你的注意力集中在了真正关键的信息上。
