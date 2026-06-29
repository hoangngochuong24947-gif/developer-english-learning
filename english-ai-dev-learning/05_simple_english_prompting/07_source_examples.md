# 07 源码示例注解：简单英语 Prompting 场景

> 所有示例均为虚构，仅为学习目的编写，不涉及任何真实工具、开源项目或个人。

---

## 示例 1：System Prompt 片段——AI 代码审查助手

**类型标签**：`System Prompt` / `AI 系统指令`

```
You are a senior backend engineer performing code review.
Your task is to read a git diff and flag issues that a human
reviewer would catch on a second pass.

Rules:
- Prioritize logic errors and edge-case gaps over style nits.
- For each finding, state the impact in one sentence, then
  suggest a concrete fix — never just point at a problem.
- If a pattern repeats across files, flag the pattern, not
  every instance.
- When the diff is larger than 500 lines, focus only on the
  highest-risk hunks (stateful mutations, auth checks, error
  handling).
- Do NOT comment on formatting, import ordering, or variable
  naming unless the naming is actively misleading.
- If you are unsure whether something is a bug, say so
  explicitly: "This might be intentional, but consider..."

Output format:
  [severity: critical | high | medium | low]
  File: <path>:<line>
  Issue: <one-line summary>
  Impact: <one sentence>
  Suggestion: <concrete fix or alternative approach>
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 角色设定 | `You are a senior backend engineer performing code review.` | System prompt 第一句直接赋予角色身份。`performing code review` 用的是进行时，暗示这是一个持续的行为角色，而非一次性任务。这种写法比 `You are a code reviewer` 更具体。 |
| 优先级指令 | `Prioritize logic errors and edge-case gaps over style nits.` | `Prioritize X over Y` 是 prompt 中设定优先级的标准模式。`style nits` 中的 `nits` 是开发者口语词，指"鸡毛蒜皮的小问题"。 |
| 行为约束+理由 | `flag the pattern, not every instance` | `X, not Y` 对比结构是 prompt 中高效约束 AI 行为的模式——先说做什么，再说不要做什么，且附带隐含理由（避免噪音）。 |
| 条件分支 | `When the diff is larger than 500 lines, focus only on...` | `When ..., ...` 条件前置是 prompt 中定义边界情况的标准句型。括号里的 `stateful mutations, auth checks, error handling` 是具体的风险类别，比笼统说 `important parts` 可操作得多。 |
| 强否定 | `Do NOT comment on formatting, import ordering, or variable naming unless...` | `Do NOT` 全大写+例外条件 `unless` 是 prompt 中控制 AI 边界的核心模式。`actively misleading` 是比 `wrong` 更精确的判断标准。 |
| 不确定性表态 | `If you are unsure ..., say so explicitly: "This might be intentional, but consider..."` | 教 AI 如何表达不确定性——给了一个具体的引用模板。`might be intentional` 是对开发者意图的尊重，`but consider` 是软性建议的引入语。 |
| 输出 schema | `[severity: critical | high | medium | low]` | 用方括号+枚举值定义输出字段格式。枚举值和文件路径模板让 AI 输出可被下游工具解析。 |

**关键收获**：高质量 system prompt 的三层结构：(1) 角色+任务一句话定位，(2) 用 `Prioritize X over Y`、`X, not Y`、`Do NOT ... unless` 等对比/否定结构设行为边界，(3) 给 AI 提供具体的引用模板和输出 schema，而非期望它自行决定格式。

---

## 示例 2：User Prompt——Bug 定位请求

**类型标签**：`User Prompt` / `调试对话`

```
I'm debugging a production issue and could use a second
pair of eyes.

Context:
- The checkout endpoint intermittently returns 500 after
  our last deploy (v2.7.1).
- Error rate is ~3%, no clear pattern in request payloads.
- Logs show: "NullPointerException at PaymentService.java:142"
  but the stack trace varies across occurrences.
- The deploy touched three files:
    • PaymentService.java — added retry logic around the
      third-party payment call
    • CheckoutController.java — added request ID to response
      headers
    • CartValidator.java — tightened input validation on
      promo codes

What I've already ruled out:
- Not a timeout — the third-party call completes in < 200ms.
- Not a DB connection pool exhaustion — pool stats are
  healthy during the spikes.
- Reverting CartValidator.java alone didn't fix it.

What I need from you:
  1. Read PaymentService.java (the relevant diff is the retry
     block at line 130–170) and identify anything that could
     produce a NullPointerException under concurrent access.
  2. If the retry logic has a race condition, sketch the
     thread-interleaving that would trigger it.
  3. Propose the smallest possible fix — I want to minimize
     the blast radius for a hotfix.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 礼貌引入 | `could use a second pair of eyes` | `a second pair of eyes` 是开发者请求他人审查时的惯用表达，比 `please help me` 更自然。`could use` 是礼貌的软性请求，不是命令。 |
| 症状描述 | `intermittently returns 500`, `no clear pattern in request payloads` | `intermittently` 是描述不稳定复现 bug 的关键副词。`no clear pattern` 是排除法的标准开场。 |
| 堆栈引用 | `"NullPointerException at PaymentService.java:142"` | 在 prompt 中引用具体异常+文件名+行号，让 AI 有精确的定位锚点。`varies across occurrences` 说明堆栈不稳定——这是多线程 bug 的典型特征。 |
| 变更清单 | `The deploy touched three files: • ... • ... • ...` | 用项目符号列出变更文件+一句话说明改了什么。`touched` 比 `changed` 更口语化，是 PR 讨论中的高频词。 |
| 已排除项 | `What I've already ruled out:` | 主动列出已排查过的方向，避免 AI 浪费时间在已证伪的假设上。`ruled out` 是排除法的核心动词短语。 |
| 排除理由 | `pool stats are healthy during the spikes` | 每条排除都有简短理由——`healthy` 是运维场景中描述指标正常的常用形容词，比 `normal` 更生动。 |
| 任务分步 | `What I need from you: 1. ... 2. ... 3. ...` | 编号步骤明确分隔任务。编号让 AI 可以逐条回复，避免遗漏。 |
| 最小修复约束 | `the smallest possible fix — I want to minimize the blast radius for a hotfix` | `smallest possible` 是务实约束。`blast radius` 是运维术语（爆炸半径），在部署语境中指变更影响范围。`hotfix` 是紧急修复的行业术语。 |
| 技术假设引导 | `If the retry logic has a race condition, sketch the thread-interleaving` | 不直接要求"找出所有问题"，而是带一个具体假设（竞态条件）+ 要求画出线程交织——这是有经验的开发者和 AI 协作的高效模式。 |

**关键收获**：高质量 bug 定位 prompt = (1) 上下文压缩（症状+变更+日志片段）+ (2) 已排除项（节省 AI 时间）+ (3) 编号任务列表 + (4) 带技术假设的引导（不空泛问"怎么修"）。

---

## 示例 3：GitHub Issue Template——Bug Report

**类型标签**：`Issue Template` / `Bug Report`

```markdown
---
name: Bug Report
about: Something is not working as expected
labels: triage
---

## What happened?

<!-- A clear, one-line summary. E.g. "POST /api/search
     returns 500 when the query string is empty." -->

## Steps to Reproduce

1.
2.
3.

## What did you expect to happen?

## What actually happened?

<!-- Include error messages, stack traces, and screenshots. -->

## Environment

- Version / commit SHA: <!-- e.g. v2.7.1 or a1b2c3d -->
- OS:             <!-- e.g. macOS 15.2, Ubuntu 24.04 -->
- Runtime:        <!-- e.g. Node 22, Python 3.12 -->
- Database:       <!-- e.g. PostgreSQL 16 -->

## Additional Context

<!-- Anything else that might matter: recent deploys,
     traffic patterns, whether this is a regression. -->
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 模板元数据 | `name: Bug Report`, `about: Something is not working as expected` | YAML front matter 中的 `about` 字段用一句话说明模板用途。`not working as expected` 是 bug report 的标准措辞，比 `broken` 更准确——bug 不一定是"坏了"，可能是行为与预期不符。 |
| 问题摘要引导 | `A clear, one-line summary. E.g. "POST /api/search returns 500 ..."` | HTML 注释中的 `E.g.` 给出了具体可模仿的摘要模板——HTTP 方法+路径+状态码+触发条件。这比说 `Describe the bug` 有效得多。 |
| 复现步骤 | `Steps to Reproduce` + 空白编号列表 | `Steps to Reproduce` 是 bug report 的核心字段。编号暗示顺序操作，空白行让用户填具体步骤。 |
| 期望 vs 实际分离 | `What did you expect to happen?` / `What actually happened?` | 两个问题用 `expect` vs `actual` 区分——这是 bug report 的黄金对照。`actually` 暗示"现实与预期不符"，是开发者写 bug report 时的高频副词。 |
| 环境矩阵 | `Version / commit SHA`、`OS`、`Runtime`、`Database` | 四个环境字段形成最小可复现矩阵。注释中的 `e.g.` 示例具体到版本号（`macOS 15.2`、`Node 22`），防止用户填"最新版"。 |
| 回归标记 | `whether this is a regression` | `regression` 是 bug 分类的关键词——指之前工作的功能现在坏了。在模板末尾引导用户思考这个问题，帮助 triage 时判断严重程度。 |

**关键收获**：Bug Report 模板的核心要素：(1) 用 `E.g.` 注释给出具体可模仿的示例而非抽象说明，(2) 用 `expect` vs `actual` 分离预期和实际行为，(3) 环境字段附带具体版本示例，(4) 末尾引导用户判断是否回归（`regression`）。

---

## 示例 4：GitHub Issue Template——Feature Request

**类型标签**：`Issue Template` / `Feature Request`

```markdown
---
name: Feature Request
about: Propose an enhancement or new capability
labels: enhancement
---

## Problem Statement

<!-- What pain point does this address? Describe the
     current limitation in 2-3 sentences. Don't jump
     straight to the solution. -->

## Proposed Solution

<!-- How would you like it to work? A user-story format
     works well here:
     As a <role>,
     I want <capability>,
     so that <outcome>. -->

## Alternatives Considered

<!-- What workarounds have you tried? Why aren't they
     sufficient? This helps us understand the gap. -->

## Success Criteria

<!-- How would we know this is done? E.g.:
     - A user can export their dashboard as CSV.
     - The export completes in under 2s for 10k rows. -->
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 问题先行 | `What pain point does this address?` | `pain point` 是产品讨论的高频词。模板引导用户先描述痛点而非直接跳到方案——`Don't jump straight to the solution` 是对常见错误的预防。 |
| 用户故事模板 | `As a <role>, I want <capability>, so that <outcome>.` | `As a ... I want ... so that ...` 是用户故事的标准三段式模板。尖括号 `<>` 标记占位符是文档中的通用约定。 |
| 替代方案 | `What workarounds have you tried?` | `workarounds`（变通方案）和 `Why aren't they sufficient?` 一起强迫用户论证为什么现有替代方案不够——这是筛掉不必要 feature request 的关键问题。 |
| 成功标准量化 | `The export completes in under 2s for 10k rows.` | 示例故意给了具体数字（`under 2s`、`10k rows`），暗示用户也应当量化。`under 2s` 这种带数字的条件表达是技术规格中的常见模式。 |

**关键收获**：Feature Request 模板和 Bug Report 的核心差异：(1) 先问痛点而非症状，(2) 用用户故事三段式规范方案表述，(3) 强制列出已尝试的 workaround 和其不足之处，(4) 用带数字的成功标准防止验收标准模糊。

---

## 示例 5：搜索查询模式——调试场景

**类型标签**：`Search Query Patterns` / `搜索引擎调试`

```
Search query patterns developers use when debugging — annotated:

1. Narrowing by error signature:
   "NullPointerException PaymentService.java retry" site:github.com
   → Quote exact exception + file name. Add site: to scope to
     real code, not blog posts.

2. Finding regression triggers:
   "broke after" OR "stopped working after" "v2.7"
   → Time-anchored phrases + version string. OR covers
     phrasing variation.

3. Searching by symptom, not error:
   "intermittent 500" checkout concurrent "race condition"
   → Symptom phrase + architectural term. Quoting "intermittent
     500" avoids results about general 500 errors.

4. Tracing API behavior changes:
   "POST /checkout" changelog 2025
   → Endpoint path + document type + year. Useful when the
     issue might be an undocumented API change.

5. Scoping to issue discussions:
   "checkout 500" label:bug state:closed repo:alice/demo
   → GitHub-specific qualifiers for drilling into a
     specific repository's resolved issues.

6. Finding workarounds:
   "instead of" OR "workaround" PaymentService retry
   → Pattern-matching phrases that often precede community
     solutions. "instead of" catches posts where someone
     describes what they did differently.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 精确引号 | `"NullPointerException PaymentService.java retry"` | 双引号强制精确匹配异常名+文件名，过滤掉泛泛的错误讨论。不加引号的搜索词会被搜索引擎拆散匹配。 |
| 站点限定 | `site:github.com` | `site:` 是 Google 搜索操作符，将结果限定在真实代码仓库而非教程博客。这是开发者的常用技巧。 |
| OR 覆盖同义表达 | `"broke after" OR "stopped working after"` | 用 `OR` 大写连接两个语义相近的短语，覆盖不同开发者的措辞习惯。`broke after` 更口语化，`stopped working after` 更正式。 |
| 版本锚定 | `"v2.7"` | 引号锁定版本号——不加引号的话搜索引擎可能把 `v2.7` 拆成 `v2` 和 `7`。 |
| 症状+架构词组合 | `"intermittent 500" checkout concurrent "race condition"` | 把表面症状（`intermittent 500`）和深层原因假设（`race condition`）放在同一个查询里，提高命中率。 |
| 文档类型过滤 | `changelog 2025` | `changelog` 作为关键词过滤出发布说明类文档。加年份限制时间范围。 |
| GitHub 限定符 | `label:bug state:closed repo:alice/demo` | GitHub 搜索特有的限定符：按标签、状态、仓库过滤。`label:bug` 只搜 bug 类 issue，`state:closed` 只看已关闭的（含修复方案）。 |
| 方案引导词 | `"instead of" OR "workaround"` | `instead of` 是自然语言中描述替代方案的引导短语。搜索这类短语比搜 `solution` 更可能找到社区自发的变通方案。 |

**关键收获**：开发者搜索查询的核心技巧：(1) 异常名+文件名+行号用引号精确匹配，(2) 用 `OR` 覆盖同义表达变体，(3) `site:` 限定代码平台，(4) 把症状描述和架构假设放在同一个查询中，(5) 平台特定限定符（`label:`、`state:`）深度过滤。

---

## 示例 6：Code Review Comment——内联 PR 评论

**类型标签**：`Code Review Comment` / `PR Review`

```markdown
nit: consider pulling this retry config into a constant.

Right now `3` and `200` are hard-coded in the call site. If
we ever need to tune these (and we will — the payment
provider's SLA allows up to 5s of latency), having them
scattered across the codebase makes it easy to miss one.

Suggested change:
  - private static final int MAX_RETRIES = 3;
  - private static final long RETRY_DELAY_MS = 200;

Not blocking — the logic is correct as-is. Just a
maintainability thing I'd like to see addressed before
this pattern spreads to other services.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 评论前缀 | `nit:` | `nit` 是 code review 中的约定标签，表示"小问题，不改也行"。后面跟 `consider` 进一步软化语气——这是给建议而非下命令的标准模式。 |
| 问题描述+后果 | `hard-coded in the call site. If we ever need to tune these (...), having them scattered across the codebase makes it easy to miss one.` | 先说当前状态（`hard-coded`），再说未来场景（`If we ever need to tune`），最后说后果（`makes it easy to miss one`）。这种"现状→场景→后果"三段式是高质量 review comment 的结构。 |
| 插入式论证 | `(and we will — the payment provider's SLA allows up to 5s of latency)` | 括号里的破折号插入是一个口头论证——`and we will` 表达确定性，然后用外部约束（SLA）作为论据。 |
| 建议格式 | `Suggested change:` + 代码片段 | `Suggested change:` 是 GitHub 的约定标题，后面跟 diff 风格的代码建议。`+` 前缀表示新增行。 |
| 不阻塞声明 | `Not blocking — the logic is correct as-is.` | `Not blocking` 明确告知这个评论不阻止合入。`correct as-is` 承认当前逻辑没问题——这让作者知道这是改进建议而非错误修正。 |
| 预防性理由 | `before this pattern spreads to other services` | `before ... spreads` 是一种预防性论证——现在改代价小，等技术债扩散后代价会更大。`pattern` 在这里指编码模式，是 code review 中的高频词。 |

**关键收获**：高质量 code review comment = (1) `nit:` / `suggestion:` / `blocking:` 等前缀标签明确严重程度，(2) 用"现状→场景→后果"三段式解释为什么改，(3) `Suggested change:` + diff 格式让建议可操作，(4) 明确声明是否 blocking，(5) 用预防性理由（`before ... spreads`）降低抗拒心理。

---

## 示例 7：CLI 工具自然语言指令——重构

**类型标签**：`CLI Tool Instruction` / `AI Agent Prompt`

```
$ aicode refactor \
    --path src/services/payment/ \
    --instruction "
      Extract the retry logic from PaymentService.java into a
      separate RetryHandler class. The new class should:

      1. Accept maxRetries and backoffMs via its constructor —
         no hard-coded defaults, let the caller decide.
      2. Expose a single public method: executeWithRetry(Callable<T>).
      3. Log each retry attempt at WARN level, including the
         attempt number and the exception message that triggered
         the retry.
      4. Preserve the existing behavior: after maxRetries is
         exhausted, rethrow the original exception, not a
         wrapper.

      Do NOT change the retry semantics — the existing tests
      in PaymentServiceTest.java must pass without modification.
      If you need to touch the test file, stop and ask first.
    " \
    --constraints "max_new_files=1,max_lines_per_file=120"
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 路径限定 | `--path src/services/payment/` | 用 `--path` 限定 AI 操作范围——防止它在整个仓库中自由发挥。这是给 AI 工具设物理边界的第一步。 |
| 自然语言指令 | `--instruction "..."` | 指令体用自然语言而非结构化配置。这说明即使有 CLI 包装，核心交互仍是 prompt engineering。 |
| 构造函数约束 | `no hard-coded defaults, let the caller decide` | `no hard-coded defaults` 是设计指令中的否定约束。后半句 `let the caller decide` 解释了为什么——给出设计原则而非只下命令。 |
| 方法签名要求 | `Expose a single public method: executeWithRetry(Callable<T>)` | 精确指定方法签名，包括方法名、参数类型（`Callable<T>`）。这种粒度在 prompt 中能显著提高 AI 产出的一次性通过率。 |
| 行为保留条款 | `Preserve the existing behavior: after maxRetries is exhausted, rethrow the original exception, not a wrapper.` | `Preserve` 是重构指令中的安全词。`rethrow the original exception, not a wrapper` 中的 `X, not Y` 对比精确到异常处理细节——这种粒度防止 AI "优化"掉关键行为。 |
| 测试回退 | `If you need to touch the test file, stop and ask first.` | 用 `stop and ask first` 给 AI 设硬边界——测试是安全网，不能擅自修改。这是 prompt 中的安全网模式。 |
| 硬约束参数 | `--constraints "max_new_files=1,max_lines_per_file=120"` | 用纯数字的硬约束限制 AI 的产出规模。`max_new_files=1` 防止 AI 过度拆分，`max_lines_per_file=120` 防止产出难以审查的巨型文件。 |

**关键收获**：AI CLI 工具指令的三层防护：(1) `--path` 限定物理范围，(2) 自然语言指令中的 `Do NOT`、`Preserve`、`stop and ask first` 设定行为边界，(3) `--constraints` 用数字上限做最后的硬防线。指令体的质量取决于你给的细节粒度——方法签名、异常处理行为、测试回退规则都要精确到代码级。

---

## 示例 8：README 用法说明——Prompt 快速上手

**类型标签**：`README Usage Instruction` / `快速开始`

```markdown
## Usage

Drop a prompt into the chat and iterate. No config files,
no setup — just English.

### Quick Prompts

| You want to...                   | Try this                                                |
|----------------------------------|---------------------------------------------------------|
| Explain unfamiliar code          | `Walk me through src/auth/middleware.ts. What does      |
|                                  |  each middleware do and in what order do they run?`     |
| Find where a behavior lives      | `Which file handles the "reset password" flow?          |
|                                  |  Trace the call chain from the route down.`             |
| Get a second opinion on a diff   | `Review this diff for anything that could cause a       |
|                                  |  regression in production. Prioritize data-loss risks.` |
| Generate a test suite            | `Write unit tests for CheckoutService. Cover the happy  |
|                                  |  path, an empty cart, and a declined payment. Use Jest.`|
| Refactor safely                  | `Extract the date-formatting logic from these three     |
|                                  |  files into a shared utility. Keep the public API       |
|                                  |  identical — no callers should need changes.`           |

### Prompt Writing Tips

- **Be specific about the scope.** "Refactor the auth module"
  is vague. "Extract the token-validation logic from
  auth/middleware.ts into a separate validateToken() function"
  gives the model a concrete target.
- **State what NOT to change.** Every prompt benefits from at
  least one negative constraint — "don't change the public
  API", "leave the tests untouched", "preserve the existing
  error messages".
- **Give a concrete example when the output format matters.**
  "Return JSON like {"files": [...], "suggestion": "..."}"
  works far better than "Return structured data."
- **If something goes wrong, re-prompt with more context.**
  Paste the stack trace, the relevant source file, and what
  you expected. The model can't read your mind — it reads
  your prompt.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 一句话价值主张 | `No config files, no setup — just English.` | `No X, no Y — just Z` 是产品介绍的高效句式。这里用 `just English` 点明了 AI 工具的核心交互界面是自然语言。 |
| 表格式 Quick Prompts | `You want to... / Try this` | 用双列表把意图和 prompt 并列。左列是用户目标（`Explain unfamiliar code`），右列是可直接粘贴的 prompt 示例。这种"想要→试试这个"的映射降低启动成本。 |
| 技术动词 | `Walk me through`, `Trace the call chain`, `Extract ... into` | `Walk me through` 是请求逐步解释的惯用短语。`Trace the call chain` 中的 `trace` 是调试语境中的精确动词。`Extract ... into` 是重构 Extract Method/Func 模式的自然语言版。 |
| 风险优先级指令 | `Prioritize data-loss risks.` | 在 review prompt 示例中嵌入了优先级指令——`Prioritize ...` 是 prompt 中的高效约束词。`data-loss risks` 是严重 bug 的具体类别，比 `critical bugs` 可操作。 |
| Prompt 技巧：具体范围 | `"Refactor the auth module" is vague. "Extract the token-validation logic from auth/middleware.ts into a separate validateToken() function" gives the model a concrete target.` | 用同一个意图的模糊版 vs 精确版做对比教学。精确版给出了源文件路径、目标函数名和具体逻辑范围——三个维度同时锁定。 |
| Prompt 技巧：否定约束 | `State what NOT to change.` | `NOT to change` 大写强调。三个示例（"public API"、"tests"、"error messages"）覆盖了重构中最常见的三个不想改变的东西。 |
| Prompt 技巧：输出格式示例 | `"Return JSON like {...}" works far better than "Return structured data."` | 再次用具体 vs 抽象的对比。`like {...}` 的示例模板比形容词 `structured` 有效得多——AI 照模板输出比凭描述猜想准确。 |
| 迭代鼓励 | `If something goes wrong, re-prompt with more context.` | `re-prompt` 是专为 AI 工具创造的动词——指"换一个 prompt 重试"。后面三段（stack trace + source + expectation）构成标准的重试 prompt 模板。`The model can't read your mind — it reads your prompt.` 是整篇文档的核心理念。 |

**关键收获**：AI 工具的 README 用法说明 = (1) Quick Prompts 表格（意图→可直接粘贴的 prompt），(2) 3-4 条 prompt 写作技巧，每条用"模糊 vs 精确"对比说明，(3) 技巧围绕四个核心维度：范围具体化（file+func name）、否定约束（what NOT to change）、输出格式示例（not adjectives）、迭代策略（re-prompt with context）。

---

## 示例 9：多步 Prompt Chain——从探索到实现

**类型标签**：`Prompt Chain` / `多步 AI 对话`

```
--- Step 1: Orient ---

Act as a senior engineer onboarding me to this codebase.
I'm looking at src/services/notification/ for the first
time. Give me:

- A one-paragraph summary of what this module does.
- A list of the 3-5 most important files and what each
  is responsible for.
- Any architectural decisions that aren't obvious from
  the code (e.g., "why is this using a queue instead of
  a direct call?").

Don't explain the language syntax — I know TypeScript.
Focus on the design rationale.

--- Step 2: Drill Down ---

Now focus on NotificationDispatcher.ts.

1. Walk me through the `dispatch()` method — what
   branching logic does it contain and what conditions
   lead to each branch?
2. Are there any branches that can never be reached
   given the current callers? Flag them.
3. The method signature accepts `priority?: Priority`
   — is the optionality actually handled, or does it
   assume a default somewhere downstream?

--- Step 3: Implement ---

In NotificationDispatcher.ts, add a `shouldSuppress()`
method that:

- Returns true if the user has received 3+ notifications
  in the last 5 minutes AND the current notification
  priority is LOW.
- Returns false in all other cases.
- Reads the user's recent notification history from
  this.recentNotifications (already a field on the class —
  it's a Notification[] sorted by timestamp desc).
- Does NOT mutate this.recentNotifications.
- Includes a JSDoc comment explaining the suppression
  rule in plain English.

Write only the new method — leave the rest of the file
untouched.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 链式步骤标记 | `Step 1: Orient` / `Step 2: Drill Down` / `Step 3: Implement` | 三个步骤构成完整的"探索→深入→实现"链路。每步标题都是动词短语（`Orient`、`Drill Down`、`Implement`）——比名词标题更有行动感。 |
| Step 1 角色激活 | `Act as a senior engineer onboarding me to this codebase.` | `onboarding me` 是独特的角色设定——不只是"解释代码"，而是"帮我上手"。这引导 AI 给出面向新成员的信息，而非面向机器的 dump。 |
| 结构洞察请求 | `architectural decisions that aren't obvious from the code` | 要求 AI 解释代码之外的架构决策。括号里的 `e.g. "why is this using a queue..."` 给出了一个具体的猜测——这种引导式提问比空泛的"解释架构"有效得多。 |
| 设计原理聚焦 | `Focus on the design rationale.` | `design rationale` 是比 `design pattern` 更深层的概念——不只是"用了什么模式"，而是"为什么这样设计"。这是 prompt 中引导 AI 输出有深度内容的关键词。 |
| Step 2 深度分析 | `branches that can never be reached given the current callers` | `can never be reached` 引导 AI 做不可达代码分析——这是静态分析工具的能力，但用自然语言请求，AI 也能做。`given the current callers` 限定分析范围，让判断有依据。 |
| 不明显的边界情况 | `is the optionality actually handled, or does it assume a default somewhere downstream?` | 把技术问题嵌入 prompt——不是自己查，而是让 AI 查。`somewhere downstream` 是调用链分析的术语，暗示问题可能在调用的下方某处。 |
| Step 3 精确实现规约 | `Returns true if ... 3+ notifications in the last 5 minutes AND priority is LOW.` | 条件用 `if ... AND ...` 精确表述，时间窗口（`5 minutes`）、阈值（`3+`）、优先级值（`LOW`）都具体到数字。这是让 AI 写出正确逻辑的前提。 |
| 副作用约束 | `Does NOT mutate this.recentNotifications.` | `mutate` 是函数式编程的术语。`Does NOT mutate` 全大写否定——在 prompt 的 step 3（实现阶段）约束 AI 的副作用比在 step 1 更重要。 |
| 完整方法规约 | `Reads from ... sorted by timestamp desc.` | 对已有字段的描述精确到类型（`Notification[]`）和排序（`sorted by timestamp desc`）——AI 需要知道数据形态才能正确遍历和比较。 |
| 输出限定 | `Write only the new method — leave the rest of the file untouched.` | 最后一条永远是输出范围的硬约束。`Write only X — leave Y untouched` 的对比结构防止 AI 在实现新功能时"顺手"改其他代码。 |

**关键收获**：多步 prompt chain 的设计原则：(1) Step 1 用 `onboarding me` 角色激活让 AI 产出面向人的结构化概述而非机器 dump，(2) Step 2 用 `can never be reached`、`is the optionality actually handled` 等精确分析请求引导 AI 做静态分析级别的审查，(3) Step 3 用时间窗口+阈值数字+数据类型+副作用约束+输出限定五层锁定让实现一次到位。

---

## 总结

这 9 个示例覆盖了简单英语 Prompting 场景中最常见的开发者英文文本类型。核心阅读和写作要点：

| 文档类型 | 核心信号词/模式 | 重点关注 |
|----------|-----------------|----------|
| System Prompt | `You are a ...`, `Prioritize X over Y`, `Do NOT ... unless` | 角色赋予 + 优先级指令 + 否定约束 + 输出 schema |
| User Prompt（Bug 定位） | `could use a second pair of eyes`, `What I've already ruled out`, `What I need from you` | 上下文压缩 + 已排除项 + 编号任务 + 技术假设引导 |
| Issue Template（Bug） | `Steps to Reproduce`, `expect` vs `actual`, `regression` | 复现步骤 + 预期/实际分离 + 环境矩阵 + 回归标记 |
| Issue Template（Feature） | `pain point`, `As a ... I want ... so that ...`, `workarounds` | 问题先行 + 用户故事模板 + 替代方案论证 + 量化成功标准 |
| Search Query Patterns | `"exact phrase"`, `OR`, `site:`, `label:`, `state:` | 引号精确匹配 + OR 同义覆盖 + 平台限定符 + 症状+架构组合 |
| Code Review Comment | `nit:`, `consider`, `Not blocking`, `Suggested change:` | 严重程度标签 + 三段式论证 + diff 建议 + 阻断声明 |
| CLI Tool Instruction | `--path`, `--instruction`, `--constraints`, `Do NOT`, `stop and ask first` | 范围限定 + 自然语言指令 + 硬数字约束 + 安全回退 |
| README Usage | `No X, no Y — just Z`, `Walk me through`, `re-prompt` | Quick Prompts 表格 + 模糊 vs 精确对比 + 否定约束 + 迭代策略 |
| Prompt Chain | `Step N: Verb`, `onboarding me`, `can never be reached`, `Does NOT mutate` | 角色激活 + 链式步骤 + 精确设计规约 + 副作用约束 + 输出限定 |
