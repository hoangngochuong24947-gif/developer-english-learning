# First Principles

The underlying logic a learner must understand before memorizing details.

---

## 1. Terminal Space Constraints Force Information Compression

CLI help 输出和配置注释不是开发者不想多写几句——是被终端宽度（通常 80-120 列）和用户注意力（没人会读完 200 行 help）逼出来的压缩格式。**每一个标点符号都在为你编码信息**。

| Convention | What It Encodes | Example |
|---|---|---|
| `[OPTIONS]` | 方括号 = 可选，不传也能跑 | `Usage: deploy [OPTIONS] <ENV>` |
| `<REQUIRED>` | 尖括号 = 必须传，缺了就报错 | `Usage: deploy [OPTIONS] <ENV>` |
| `--flag` | 双横线 = 布尔开关，出现就是 true | `--dry-run`、`--force`、`--no-cache` |
| `--option <VALUE>` | 选项带参数 = 需要一个值 | `--port <PORT>`、`--output <PATH>` |
| `-p, --port` | 逗号 = 短别名 + 长名称，等价 | `-p 8080` = `--port 8080` |
| `[default: 8080]` | 默认值 = 不传就用这个 | 不必显式设置，除非你要改 |
| `[env: LOG_LEVEL]` | 环境变量绑定 = 也可通过 env var 控制 | `LOG_LEVEL=debug` 等同于 `--log-level debug` |
| `[possible values: json, yaml]` | 枚举约束 = 只接受列出的值 | 传 `toml` 进去会直接报错 |

这套视觉语法是跨工具通用的：Rust 的 clap、Python 的 argparse、Node.js 的 commander——不管哪个生态，约定几乎一致。你的任务不是翻译每一个词，而是**扫一眼括号和箭头就完成信息定位**。

---

## 2. Severity Labels Encode a Decision, Not Just an Adjective

终端输出的 `Error`/`Warning`/`Info`/`Debug` 不是在描述一个感觉——它是在**告诉你下一步该不该停**。每个标签是一个 action signal：

| Label | Implied Action |
|---|---|
| `Fatal` / `Error` | 进程已死或即将死。停下来修。 |
| `Warning` | 跑完了，但可能不是你想要的。看一眼，决定是否忽略。 |
| `DeprecationWarning` | 现在能跑，未来版本会挂。你**现在**就该迁移，不是"等有空再说"。 |
| `Info` / `Notice` | 知会你一声，不需要行动。 |
| `Debug` / `Trace` / `Verbose` | 给开发者看的内部状态。除非你在排查问题，否则忽略。 |

一个真实的模式：`npm install` 输出里同时出现 `WARN: 3 vulnerabilities (2 moderate, 1 high)` 和一个红色的 `Error: EACCES`——先解决 Error，因为它阻塞了安装；Warning 里的漏洞可以在追 bug 的时候再查。**这和"字面意思"无关，和"阻塞优先级"有关**。

---

## 3. Every Error Message Follows a Diagnostic Protocol

报错消息不是一段随机的 prose——它是**一个固定的诊断协议**：What-Where-Why（有时间接 Why 要你自己推断）。

```
Error: EACCES: permission denied, open '/etc/nginx/nginx.conf'
       ↑                                    ↑
       WHAT — 权限不足                      WHERE — 具体文件路径

ModuleNotFoundError: No module named 'torch'
                    ↑
                    WHAT — 缺失依赖，WHY 也直接给出来了

AssertionError: expected 200 but got 403
                ↑
                WHAT — HTTP 状态码不匹配（403 = 没权限访问）
```

**三部分按此顺序读**：先看 Error 类型（WHAT）判断大类 → 看路径/行号（WHERE）定位位置 → 看 message 里的具体值（如 `got 403`）推断 WHY。不要从头到尾逐词翻译——这是在解析结构化信号，不是在读文章。

---

## 4. Config Descriptions Always Trace an Override Chain

配置文件注释的语言逻辑，本质是描述一个**值从哪里来、谁压过谁**的链条。这个链的表述高度公式化：

> "Defaults to `info`. Set to `debug` for verbose output."
> → 有默认值，你可以改，改了就用你的。

> "Overrides the config file value. Takes precedence over `--config`."
> → 这个变量的优先级最高，它说多少就是多少。

> "Falls back to `localhost` if not specified."
> → 不设置也没关系，程序会用 fallback 值。

> "Only used when `MODE=production`. Ignored in dev mode."
> → 有条件激活——不是设了就生效。

这个链条的方向永远是：**命令行参数 > 环境变量 > 配置文件 > 默认值**。读懂背后逻辑后，`# Uncomment and set to your API key` 意味着：这个变量目前是注释状态，默认值是注释后面那行；只有当你取消注释并填入自己的 key 后才会走你的值。

---

## 5. Deprecation Messages Are Migration Instructions with Deadlines

`Deprecated` 不是一个形容词——它是一个**带截止日期的迁移指令**。有经验的开发者读 deprecation 消息只抓三件事：

```
DeprecationWarning: `--legacy-api` is deprecated and will be removed in v4.0.
Use `--v2-api` instead.
See https://example.com/migration-guide for details.
```

| 信息要素 | 从哪行提取 | 你的动作 |
|---|---|---|
| **What's going away** | `--legacy-api` is deprecated | 在你的代码里 grep 这个 flag |
| **When** | will be removed in v4.0 | 在 v4.0 之前必须完成迁移 |
| **What to use instead** | Use `--v2-api` instead | 替换方案已经给了 |

如果没有给替代方案（只有 "is deprecated, no replacement"），意味着这个功能直接砍掉了——你不是要"迁移"，而是要"移除依赖"。

---

## 6. Stack Traces Are Coordinates, Not Sentences

Stack trace 最容易被误解为一堆英文句子——它不是。它是一个**调用栈的快照**，用 `file:line:column` 格式为你提供精确的定位坐标：

```
TypeError: Cannot read properties of undefined (reading 'map')
    at processEntries (/app/src/parser.js:42:15)
    at main (/app/src/index.js:108:25)
    at Object.<anonymous> (/app/src/index.js:142:1)
```

阅读规则：
- **第一行**是错误类型和描述（WHAT）
- **第一行 at 后面的位置**通常就是你要去改的代码行（除了第三方库抛出的异常——那时你自己的代码在调用栈的更深处）
- 从上到下 = 从错误发生点 → 程序入口（Node.js 的风格）；有些语言（Python）是反过来的

关键技能：**找调用栈里第一个指向你自己项目文件的 at 行**。跳过 `node_modules/`、跳过 `site-packages/`、跳过框架内部——那些不是你的代码，你改不了。

---

## 7. Common Misconceptions

**误区一："看不懂 help 输出是因为英语不好"**
不是英语问题——是格式解析问题。help 输出的每一个括号、箭头、大写词都有固定含义（见 Principle 1），这是一套符号系统，不是英语文章。你的任务是识别符号，不是翻译句子。

**误区二："Warning 不重要，可以忽略"**
Warning 不阻塞运行，但它标志着你将来会碰到的问题——尤其是 `DeprecationWarning`，忽略它的后果不是运行变慢，而是下次升级后直接报错。Warning 是可延期但不可消除的技术债务信号。

**误区三："Stack trace 要从头到尾读完"**
Stack trace 的价值集中在第一行（错误类型）和你自己的代码在调用栈里第一次出现的位置。跳过所有第三方库的帧——你改不了它们。这是一个快速定位训练，不是阅读理解训练。

**误区四："`permission denied` 的意思是对方不让我访问"**
在开发者场景中，`permission denied` 的潜台词通常是 **"你忘了加 sudo"** 或 **"文件权限设置不对"**，不是你被谁拒绝了。它不是人际沟通的"不许"，是操作系统层面的"当前用户没有写/读/执行权限"。

---

> These six mental models aim not to teach you English — they aim to teach you how terminal output is structured for rapid diagnosis. Once you understand the diagnostic intent that generates each line of output, scanning a wall of CLI text becomes a matter of pattern matching, not reading comprehension.
