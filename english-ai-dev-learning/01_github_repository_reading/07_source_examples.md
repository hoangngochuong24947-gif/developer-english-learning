# 07 源码示例注解：GitHub 仓库阅读场景

> 所有示例均为虚构，仅为学习目的编写，不涉及任何真实开源项目或个人。

---

## 示例 1：完整 GitHub README（~250 词，虚构仓库 "TaskFlow"）

**类型标签**：`README` / `项目首页`

```markdown
# TaskFlow

> A lightweight, event-driven task runner for Node.js — think "Makefile
> meets async/await."

[![npm version](https://img.shields.io/npm/v/taskflow.svg)](https://www.npmjs.com/package/taskflow)
[![CI](https://img.shields.io/github/actions/workflow/status/taskflow/taskflow/ci.yml)](https://github.com/taskflow/taskflow/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Why TaskFlow?

Most task runners force you into a plugin ecosystem before you write your
first line of logic. TaskFlow takes the opposite approach: you write plain
async functions, compose them into pipelines, and **add plugins only when
you actually need them**.

```js
import { pipeline, exec, watch } from 'taskflow';

const build = pipeline(
  exec('tsc --project tsconfig.build.json'),
  exec('node scripts/copy-assets.mjs')
);

build.on('fail', (err, step) => {
  console.error(`[taskflow] ${step.label} exited with code ${err.code}`);
});
```

## Quick Start

```bash
npm install taskflow
npx taskflow init        # scaffolds ./taskflow.config.mjs
npx taskflow run build
```

## When NOT to Use TaskFlow

- If your project already has a mature Makefile or `justfile`, you
  probably do not need another task runner.
- Monorepos with complex cross-package dependency graphs may hit
  performance edge cases. See [Monorepo Caveats](#monorepo-caveats).

## Current Status

TaskFlow is in **active development** (pre-1.0). The API surface is
stabilizing, but minor releases may still ship breaking changes. Pin
your version: `"taskflow": "~0.9.0"`.

## License

MIT — see [LICENSE](LICENSE) for full text.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 一句话类比定位 | `think "Makefile meets async/await."` | README 副标题中用口语化的 `think "X meets Y"` 句式做跨工具类比，让有 Makefile 经验的开发者瞬间理解定位。这种句式在开源项目 README 中非常常见。 |
| Badge 三件套 | `npm version` / `CI` / `License` | README 顶部的 badge strip 通常包含：版本号、CI 状态、许可证。三个 badge 用 `[![label](url)](link)` 的 markdown 图片链接语法嵌入，点击可跳转。 |
| Why 章节 | `Why TaskFlow?` | 用 `Why X?` 而非 `Introduction` 开篇，是 README 的高信号模式——直接回答"已有方案有什么痛点，我有什么不同"。比 `Overview` 更聚焦。 |
| 反面声明 | `takes the opposite approach` | `opposite approach` 是一种鲜明对比的表达方式，比 `different from` 更强，能快速建立差异化认知。 |
| When NOT to Use | `When NOT to Use TaskFlow` | 主动列出"什么时候不该用"是高信任度 README 的标志。用 `When NOT to Use` 作为章节标题，比 `Limitations` 的语气更直接。 |
| 版本稳定性声明 | `**active development** (pre-1.0)` / `Pin your version` | pre-1.0 项目用 `active development` 表明开发状态，然后用祈使句 `Pin your version` 给出具体操作建议。`~0.9.0` 是 npm 的波浪号版本约束语法。 |
| 快速开始三步 | `install → init → run` | Quick Start 按"安装→初始化→运行"三步走，每步一条可复制命令。`scaffolds` 这个词在 CLI 工具 README 中高频出现，表示"生成模板文件"。 |

**关键收获**：README 的高信号结构：(1) Badge 三件套（版本+CI+许可）在 5 秒内传递信任信号，(2) `Why X?` + `When NOT to Use` 对称声明建立定位和边界，(3) `Quick Start` 三步走保证可复制粘贴运行，pre-1.0 项目用 `Pin your version` 保护早期用户。

---

## 示例 2：Bug Report Issue（~180 词，虚构）

**类型标签**：`Issue` / `Bug Report`

```markdown
## Describe the bug

`taskflow run build` hangs indefinitely when a watched file is deleted
during pipeline execution. The process stays at 0% CPU and never exits;
`SIGTERM` and `SIGINT` are both ignored.

## To Reproduce

Steps to reproduce the behavior:

1. Clone the minimal repro repo: https://github.com/example/taskflow-bug-repro
2. Run `npm install && npx taskflow run build`
3. While the pipeline is running, delete `src/config.ts`
4. Observe that the process hangs — Ctrl+C has no effect

**Reproduces on**: macOS 15.1 (ARM64), Node.js 22.11.0, taskflow@0.9.1

**Does NOT reproduce on**: taskflow@0.8.4 — so this is a regression.

## Expected behavior

The watcher should either:
- Emit an `unlink` event and skip the deleted file's associated steps, OR
- Fail gracefully with a clear error message (`ENOENT: file not found`)

Either outcome is acceptable. A silent hang is not.

## Environment

- OS: macOS 15.1 (ARM64)
- Node.js: 22.11.0
- taskflow: 0.9.1
- Shell: zsh 5.9

## Additional context

The hang was introduced somewhere between 0.8.4 and 0.9.0. I bisected
the commits and narrowed it down to the `refactor(watcher): switch to
fs/promises API` commit (a1b2c3d). Reverting that commit on top of
0.9.1 resolves the issue.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 症状精确描述 | `hangs indefinitely` / `0% CPU` / `SIGTERM and SIGINT are both ignored` | Bug report 的第一段不仅是"有 bug"，而是精确描述可观测行为：卡住状态、CPU 占用、信号被忽略。`indefinitely` 是 bug report 高频词，表示"无限期地"。 |
| 最小复现步骤 | `Clone the minimal repro repo` / `Steps to reproduce` | 好的 bug report 会提供最小复现仓库 (`minimal repro repo`)，而非贴一大段代码。步骤用编号列表 + `Observe that` 句式引导观察点。 |
| 回归标记 | `Does NOT reproduce on: taskflow@0.8.4 — so this is a regression.` | 用对比测试标记回归 (`regression`)，直接给出"哪个版本没问题"。`so this is a regression` 是总结性判断句，帮助维护者快速分类。 |
| 期望行为二选一 | `should either: ... OR ...` | 期望行为不要求唯一方案，用 `either ... OR` 给出两个可接受的修复方向，降低沟通成本。 |
| 不可接受声明 | `Either outcome is acceptable. A silent hang is not.` | 先肯定可接受的修复方案，再用短句否定不可接受的行为。`A silent hang is not.` 省略了 `acceptable`，是 developer English 中常见的省略句式。 |
| git bisect 追溯 | `bisected the commits and narrowed it down to` | `bisected` 是 `git bisect` 的动词化，`narrowed it down to` 表示"缩小范围到"。这展示了高质量 bug report 的追溯能力——不仅报告 bug，还定位了引入 commit。 |

**关键收获**：高质量 Bug Report 的核心要素：(1) 精确的可观测症状描述（`hangs`/`ignored`/`indefinitely`），(2) 最小复现步骤 + 环境矩阵，(3) 回归对比（`Does NOT reproduce on`）+ git bisect 追溯，(4) 期望行为表达为可选方案，降低沟通摩擦。

---

## 示例 3：Feature Request Issue（~150 词，虚构）

**类型标签**：`Issue` / `Feature Request`

```markdown
## Problem statement

Currently, `taskflow run` always executes every step in a pipeline
regardless of whether upstream steps actually changed anything. For
projects with expensive build steps (TypeScript compilation, asset
optimization), this means every run is a full rebuild.

## Proposed solution

Introduce a `--since` flag that accepts a git ref:

```bash
npx taskflow run build --since HEAD~1
```

When `--since` is provided, TaskFlow should compute the set of files
changed since that ref, and **skip any step whose input files are
unchanged**. Steps with no declared inputs would always run (safe default).

## Alternatives considered

- **Content hashing**: Hash every input file and cache results. Rejected
  because it adds a caching layer that TaskFlow deliberately avoids.
- **Manual `ifChanged` per step**: Would work but puts the burden on
  pipeline authors. `--since` is a one-line flag that covers the 80% case.

## Non-goals

- This is NOT a general-purpose build cache. It is a fast-path
  optimization for the common "I just changed two files" workflow.
- Cross-machine cache sharing is explicitly out of scope.

## Would you be willing to submit a PR?

Yes — I already have a rough implementation working locally. Happy to
open a draft PR once there is maintainer interest.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Problem/Solution 二分 | `Problem statement` / `Proposed solution` | Feature request 的标准模板：先描述现状痛点（`Currently, ...`），再提出具体方案。`regardless of whether` 是表达"无论…与否"的常用模式。 |
| 现状对比 | `this means every run is a full rebuild` | 用 `this means` 承接上文，把技术观察翻译成用户可见的后果（full rebuild），而非停留在抽象层面。 |
| Flag 设计 + 示例 | `a --since flag that accepts a git ref` + 示例命令 | 方案描述不仅说了"加一个 flag"，还给出了命令行示例，让维护者立即理解使用形态。 |
| 安全默认 | `Steps with no declared inputs would always run (safe default).` | 用括号中的 `safe default` 标注设计决策的安全性考量——这是有经验的开发者写 proposal 时的标志性做法。 |
| 替代方案对比 | `Alternatives considered` / `Rejected because ...` | 列出考虑过但拒绝的方案，并给出拒绝理由 (`Rejected because`)，展示提案者已经做过权衡而非拍脑袋提需求。 |
| 80% 场景 | `covers the 80% case` | `80% case` 是工程师用语，表示"覆盖大多数场景但不追求 100% 完备"——比说 `most cases` 更精炼。 |
| Non-goals 划线 | `This is NOT a general-purpose build cache.` | `Non-goals` 章节用强否定 `NOT` 主动划定边界，防止 scope creep。`explicitly out of scope` 是标准的范围排除表达。 |

**关键收获**：Feature Request 的五个必备模块：(1) `Problem statement` 用 `Currently, ... this means ...` 链式因果描述痛点，(2) `Proposed solution` 含示例命令，(3) `Alternatives considered` + `Rejected because` 展示权衡过程，(4) `Non-goals` 用 `NOT` / `explicitly out of scope` 锁定范围，(5) 最后一句承诺 `submit a PR` 大幅提高 proposal 被接受的概率。

---

## 示例 4：PR Description + Review Comments（~200 词，虚构）

**类型标签**：`Pull Request` / `Code Review`

```markdown
## Summary

Fixes #342 — `taskflow watch` leaks file descriptors on macOS when
watched directories are renamed. This was traced to `FSWatcher` not
calling `close()` on the underlying `kqueue` handle.

## Approach

Instead of patching the existing `FSWatcher` (which has accumulated
technical debt), this PR introduces a `NativeWatcher` abstraction that
wraps the OS-level watcher and enforces a strict open/close lifecycle
via `AsyncDisposable`.

The existing `FSWatcher` is **not removed** in this PR — it is marked
`@deprecated` and will be deleted in the next major release.

## Testing

- [x] Added 12 unit tests for `NativeWatcher` (100% branch coverage)
- [x] Added an integration test that renames 500 directories in a loop
- [x] Manually verified on macOS 15, Ubuntu 24.04, Windows 11
- [ ] Still need to test on macOS 14 — waiting for CI runner availability

## Screenshots / Logs

Before (leaked FDs after 500 renames):
```
lsof -p 8921 | grep kqueue | wc -l
    487
```

After (stable at ~5 FDs):
```
lsof -p 9214 | grep kqueue | wc -l
      5
```
```

**Review Comments（行内评论）**：

```markdown
<!-- @alice-reviewer commented on src/watcher/native.ts line 47 -->

alice-reviewer:
> question: Should this throw or return a Result type? The rest of the
> codebase uses `Result<T, WatchError>` — seeing a raw `throw` here
> feels inconsistent.

pr-author:
> Good catch. I initially threw because `AsyncDisposable` doesn't play
> well with Result types in `finally` blocks, but you're right about
> consistency. I'll refactor to return `Result` and handle it in the
> caller. Force-pushed the fix in a3f8b12.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Fixes + Issue 链接 | `Fixes #342` | PR 第一行用 `Fixes #NNN` 自动关联 Issue——GitHub 会在合并时自动关闭对应 Issue。这是 PR 模板的标配开头。 |
| 根因追踪 | `traced to FSWatcher not calling close()` | `traced to` 表示"追根溯源到"，比 `caused by` 更强调排查过程。bug fix PR 描述中这个表述比直接说原因更有说服力。 |
| 技术债务声明 | `which has accumulated technical debt` | `accumulated technical debt` 是重构 PR 中常见的理由表达——不是旧代码错了，而是"累积了技术债务"需要重写。 |
| 废弃标记 | `marked @deprecated and will be deleted in the next major release` | 用 `@deprecated` 注释标记 + 给出删除时间线（next major），是负责任的 API 迁移方式。不会悄悄删东西。 |
| Checklist 语法 | `- [x]` / `- [ ]` | PR 模板用 `- [x]`（已完成）和 `- [ ]`（待完成）的 markdown checkbox 表示测试覆盖状态。`branch coverage` 比 `line coverage` 更严格。 |
| Before/After 证据 | `Before (leaked FDs...)` / `After (stable at ~5 FDs)` | 用终端输出对比 Before/After 提供直观证据。`lsof`、`wc -l` 等命令保留原始输出，比文字描述"修复了泄漏"更可信。 |
| Review 分类标签 | `question:` | Code review 评论常用分类前缀：`question:`（疑问）、`nit:`（小问题）、`suggestion:`（建议）、`blocking:`（阻断）。这里 `question:` 表示非强制性的疑问，语气更柔和。 |
| 重构理由解释 | `doesn't play well with` | `doesn't play well with` 是开发者英语中表示"兼容性不好"的常见口语化表达。比 `is incompatible with` 更自然。 |

**关键收获**：PR 描述的核心结构：(1) `Fixes #NNN` 自动链接 + 根因描述 (`traced to`)，(2) 用 `Instead of patching ... this PR introduces ...` 的对比句式说清方案选择，(3) checklist 覆盖单测+集成测+手动验证，(4) Before/After 对比证据用原始终端输出而非文字描述。Review 评论用 `question:` / `nit:` / `suggestion:` 前缀进行意图分类。

---

## 示例 5：Release Notes（~180 词，虚构）

**类型标签**：`Release Notes` / `Changelog`

```markdown
## v0.10.0 — 2025-07-14

### Highlights

- `taskflow run --since <ref>` is here. Incremental builds just got
  dramatically faster for large TypeScript projects. See #342 for the
  full design discussion.

### Breaking Changes

- **Node.js 16 is no longer supported.** The minimum required version
  is now Node.js 18.12+. This is because `NativeWatcher` relies on
  `AsyncDisposable`, which was unflagged in Node 18.12.
- `FSWatcher` has been **removed**. Migration guide: replace
  `new FSWatcher(dir, cb)` with `new NativeWatcher(dir).on('change', cb)`.

### Deprecations

- `taskflow.config.cjs` support is deprecated and will be removed in
  v0.12.0. Migrate to `taskflow.config.mjs` by running:
  ```bash
  npx taskflow migrate-config --to-esm
  ```

### Bug Fixes

- Fixed a file descriptor leak in `taskflow watch` on macOS (#342).
  Thanks to @pr-author for the `NativeWatcher` contribution.
- `pipeline()` no longer swallows errors thrown inside `finally` blocks
  (#351).

### Upgrade Checklist

1. Bump your Node.js runtime to 18.12 or later.
2. Replace all `FSWatcher` usage with `NativeWatcher`. See the
   [migration guide](https://taskflow.dev/migration/v0.10).
3. Run `npx taskflow migrate-config --to-esm` if you use `.cjs` configs.
4. Update CI pipelines to test against Node.js 18 and 20.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Highlights 缩略 | `--since <ref> is here.` / `just got dramatically faster` | `Highlights` 章节用短句宣告最重要的变化。`is here` 是 release notes 中宣告新功能上线的习惯表达，比 `added` 更有发布感。`just got` 强调即时效果。 |
| 放弃支持的表述 | `Node.js 16 is no longer supported.` / `The minimum required version is now` | 放弃旧版本支持用 `is no longer supported`，紧接着用 `The minimum ... is now` 给替代方案。两句话完成"停旧+标新"。 |
| 依赖原因链 | `This is because NativeWatcher relies on ... which was unflagged in` | Breaking change 不仅要说明"变了什么"，更要解释"为什么不得不变"。`This is because X relies on Y which was unflagged in Z` 是因果链的经典展开方式。 |
| 已删除标记 | `has been **removed**` | 与弃用（`deprecated`）不同，`removed` 表示完全删除。用粗体强调，然后给迁移代码片段。 |
| 弃用时间线 | `deprecated and will be removed in v0.12.0` | 弃用有精确的未来版本号作为删除点，用户知道还剩几个版本可以迁移。这是 semver 下的负责任做法。 |
| 迁移命令 | `npx taskflow migrate-config --to-esm` | 给弃用的配置格式提供了自动迁移命令——降低升级阻力。好 Release Notes 的核心原则：每个 breaking change 配一个自动化迁移路径。 |
| Bug Fix 署名 | `Thanks to @pr-author for the ... contribution.` | 在 Bug Fix 条目中 at 贡献者表示感谢，既是对贡献者的认可，也让读者感知到社区活跃度。 |
| 升级检查清单 | `Upgrade Checklist: 1. 2. 3. 4.` | 编号的升级清单是 Release Notes 最有价值的部分——把多个 breaking changes 压缩成一份可照做的操作列表。每条是一个动词祈使句：`Bump` / `Replace` / `Run` / `Update`。 |

**关键收获**：Release Notes 的工程标准：(1) `Breaking Changes` 每一条含"变什么+为什么+迁移代码"三要素，(2) `Deprecations` 必须有精确的未来删除版本号，(3) 结尾的 `Upgrade Checklist` 用动词祈使句将多个变更整合为一份可执行清单，(4) `is no longer supported` / `has been removed` 等完成时态声明变更已生效。

---

## 示例 6：Commit Message History（~100 词，虚构）

**类型标签**：`Commit History` / `git log`

```
$ git log --oneline v0.9.0..v0.10.0

a1b2c3d chore(release): bump version to 0.10.0
e4f5a6b docs: add migration guide for v0.10 breaking changes
c7d8e9f feat(watch): add NativeWatcher backed by AsyncDisposable
b0a1b2c refactor(watcher): extract platform-specific backends
d3e4f5g fix(watch): close kqueue handles on directory rename (#342)
a6b7c8d test(watch): add fd leak regression suite
f9g0h1i perf(pipeline): skip downstream steps when --since reports no changes
i2j3k4l feat(cli): add --since flag for incremental runs
m5n6o7p deprecate: mark FSWatcher as deprecated, schedule removal for v0.12
q8r9s0t chore(ci): drop Node.js 16 from test matrix, add Node.js 22
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Conventional Commits 前缀 | `feat(watch):` / `fix(watch):` / `chore(ci):` / `refactor(...):` | Conventional Commits 格式：`type(scope): description`。`feat`=新功能，`fix`=修复，`refactor`=重构，`chore`=杂务（CI/依赖），`perf`=性能，`docs`=文档，`test`=测试，`deprecate`=弃用。scope 括号里是模块名。 |
| feat vs fix 区分 | `feat(watch): add NativeWatcher` vs `fix(watch): close kqueue handles` | `feat` 和 `fix` 是 semver 的关键驱动力：`feat` 触发 minor 版本，`fix` 触发 patch 版本。Commit message 不只是日志，还决定了自动化发布流程。 |
| Breaking Change 标记 | `chore(ci): drop Node.js 16 from test matrix, add Node.js 22` | 虽然前缀是 `chore`，但 `drop ... from test matrix` 暗示了 breaking change。有时 breaking change 会在 commit body 中用 `BREAKING CHANGE:` footer 显式标注。 |
| 回归测试套件 | `test(watch): add fd leak regression suite` | `regression suite` 表示"回归测试套件"——专门防止已修复 bug 再次出现的测试集。这是 bug fix 后紧跟一个 test commit 的标准实践。 |
| 发布 commit | `chore(release): bump version to 0.10.0` | 版本发布的 commit 用 `chore(release):` 前缀 + `bump version to` 描述。通常是 release 分支上最后一个 commit。 |
| 时间线阅读 | 从 `v0.9.0..v0.10.0` 范围 | `git log --oneline` 的 `A..B` 语法表示"从 A 之后到 B"的提交范围。阅读 commit log 时，从下往上是时间顺序，从上往下是倒序。 |

**关键收获**：Conventional Commits 的核心约定：(1) `type(scope): description` 三要素——type 决定 semver 影响，scope 标识模块，description 用祈使句，(2) `feat`/`fix`/`refactor`/`perf`/`chore` 五类覆盖 90% 的提交，(3) 用 `git log A..B --oneline` 快速浏览版本间变更，(4) good commit history 是读得懂的——每个 commit 做一件事、说一句话。

---

## 示例 7：Badge Strip（README 顶部，虚构）

**类型标签**：`Badge Strip` / `README Header`

```markdown
<!-- Badge strip — keep each badge on its own line for diff readability -->

[![npm version](https://img.shields.io/npm/v/taskflow?color=blue)](https://www.npmjs.com/package/taskflow)
[![npm downloads](https://img.shields.io/npm/dm/taskflow)](https://www.npmjs.com/package/taskflow)
[![CI](https://img.shields.io/github/actions/workflow/status/taskflow/taskflow/ci.yml?branch=main)](https://github.com/taskflow/taskflow/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/taskflow/taskflow/branch/main/graph/badge.svg)](https://codecov.io/gh/taskflow/taskflow)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js >= 18.12](https://img.shields.io/badge/node-%3E%3D18.12-brightgreen.svg)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://taskflow.dev/contributing)
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 注释说明 | `<!-- Badge strip — keep each badge on its own line for diff readability -->` | 顶部的 HTML 注释不是给用户看的，而是给维护者看的约定说明。`diff readability` 指 git diff 时每个 badge 独占一行，变更更容易审查。 |
| npm 版本 | `img.shields.io/npm/v/taskflow` | shields.io 的 npm 版本 badge 自动从 npm registry 拉取最新版本号。`?color=blue` 自定义颜色。 |
| 下载量 | `img.shields.io/npm/dm/taskflow` | `dm` = downloads per month，月度下载量。这个 badge 是开源项目的社交证明 (`social proof`)。 |
| CI 状态 | `.../actions/workflow/status/...?branch=main` | GitHub Actions 的 CI badge 显示 `main` 分支的最新构建状态：passing（绿）、failing（红）、in progress（黄）。是项目健康度的第一视觉信号。 |
| 代码覆盖率 | `codecov.io/gh/taskflow/taskflow/branch/main/graph/badge.svg` | Codecov badge 展示测试覆盖率百分比。`graph/badge.svg` 是 Codecov 的 badge 端点路径模式。 |
| URI 编码 | `%3E%3D` = `>=` | `>=` 在 URL 中被编码为 `%3E%3D`（`>` = %3E, `=` = %3D）。这是 shields.io 的 convention——特殊字符需 URL-encode。 |
| PR 欢迎标记 | `PRs-welcome-brightgreen` | `PRs Welcome` badge 表示项目欢迎外部贡献，通常链接到 CONTRIBUTING.md。这是开源项目鼓励参与的常用视觉信号。 |

**关键收获**：Badge strip 的阅读和设计：(1) 前三个 badge 是信任三件套——版本号、CI 状态、许可证，(2) shields.io 的 URL 模式是 `https://img.shields.io/badge/<label>-<message>-<color>`，了解这个模式就能快速解读自定义 badge，(3) URI 编码的 `%3E%3D` 等字符在 badge URL 中常见，(4) `PRs Welcome` 等社区 badge 是项目的社交信号。

---

## 示例 8：CONTRIBUTING.md 节选（~180 词，虚构）

**类型标签**：`CONTRIBUTING.md` / `贡献指南`

```markdown
# Contributing to TaskFlow

Thanks for taking the time to contribute. This document outlines the
conventions we follow so your PR can be reviewed and merged smoothly.

## Before You Open a PR

1. **Search existing issues and PRs** — someone may already be working
   on the same thing. If you find a related issue, comment there before
   starting.
2. **For anything larger than a typo fix**, open an issue first to
   discuss the approach. We'd rather iterate on a design doc than on
   500 lines of code.

## Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/).
The short version:

```
type(scope): what changed in imperative mood

Optional body explaining why, not what. Use it when the "why" is not
obvious from the diff.
```

Valid types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `chore`.

### Examples

Good:
```
fix(watch): close kqueue handles on directory rename
```

Less good:
```
fixed a bug with watcher
```

The second one is less good because:
- It uses past tense (`fixed`) instead of imperative (`close`).
- It doesn't include a scope.
- "a bug" tells the reviewer nothing — the description should name the
  symptom.

## Code Style

- TypeScript strict mode is enabled. PRs that introduce `as any` casts
  will be asked to add a comment justifying the cast.
- Run `npm run format && npm run lint` before committing. The CI will
  fail on formatting violations, and it's faster to catch them locally.

## Getting Help

If you're stuck, mention `@taskflow/maintainers` in your issue or PR.
We typically respond within 1–2 business days. Please don't DM
maintainers directly — keeping discussion in the open helps others too.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 感谢句式 | `Thanks for taking the time to contribute.` | CONTRIBUTING.md 的开场白几乎总是感谢+说明。`taking the time to` 是比 `thanks for contributing` 更温暖的变体，承认贡献者投入了时间。 |
| PR 大小判断 | `For anything larger than a typo fix` | `larger than a typo fix` 是划定"需要先讨论"边界的常用参照点——typo 是默认安全的最小改动单元。 |
| 设计讨论优先 | `We'd rather iterate on a design doc than on 500 lines of code.` | `would rather X than Y` 句式表达偏好，`iterate on a design doc` vs `500 lines of code` 的对比说明"先聊设计再写代码"的成本意识。 |
| commit body 指令 | `explaining why, not what` | 这是 commit message 的经典原则：body 解释为什么（`why`），而不是改了哪里（`what`——diff 已经说了）。一条高效的写作规则。 |
| 祈使语气 | `in imperative mood` | Conventional Commits 要求 description 用祈使语气（`close` 而非 `closed` 或 `closes`）。`imperative mood` 是技术写作中的标准术语。 |
| Good vs Less good 对比 | `Good:` / `Less good:` + 三条原因 | 用正面和反面示例对比，还逐条说明 why。`The second one is less good because:` 后面的编号说明让规范可操作，而非只是声明。 |
| 严格模式声明 | `TypeScript strict mode is enabled. PRs that introduce X will be asked to Y.` | 代码风格的陈述用 "规则是什么 + 违反会怎样" 的结构。`will be asked to` 是较温和的 enforcement 语言，比 `will be rejected` 更友善。 |
| 禁止 DM | `Please don't DM maintainers directly — keeping discussion in the open helps others too.` | 用短破折号连接禁令和理由。`keeping discussion in the open` 是开源社区的核心价值观表述。 |

**关键收获**：CONTRIBUTING.md 的写作模式：(1) 感谢开头 + 轻量级边界设定（`larger than a typo fix`），(2) 规则用 `X is required. PRs that violate X will be asked to Y.` 的后果链表述，(3) 正反示例对比 + 逐条解释 why，(4) 社区沟通规范（禁止 DM）用 `Please don't ... — ... helps others too.` 的破折号连接禁令和正面理由。

---

## 示例 9：GitHub Actions Workflow 注释块（~100 词，虚构）

**类型标签**：`CI/CD` / `Workflow YAML`

```yaml
name: CI

# ------------------------------------------------------------------
# Triggers
# ------------------------------------------------------------------
# Runs on every push to main and every PR targeting main.
# The 'workflow_dispatch' trigger allows manual runs from the
# Actions tab — useful for re-running a failed release pipeline
# without pushing a dummy commit.
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:

# ------------------------------------------------------------------
# Concurrency
# ------------------------------------------------------------------
# Cancel any in-progress runs for the same PR or branch.
# This prevents stale CI runs from blocking the queue when you
# push multiple commits in quick succession.
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    # ------------------------------------------------------------------
    # Strategy matrix
    # ------------------------------------------------------------------
    # Test against the two latest LTS Node.js versions on all three
    # major platforms. macOS ARM64 runners are billed at a higher
    # rate — we only run them on main to keep costs predictable.
    strategy:
      matrix:
        os: [ubuntu-latest, windows-latest]
        node-version: ['18', '20']
        include:
          - os: macos-latest
            node-version: '20'
            # ARM64 — only on main
            if: github.ref == 'refs/heads/main'

    runs-on: ${{ matrix.os }}

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'

      # `npm ci` is preferred over `npm install` in CI because
      # it respects package-lock.json exactly and fails fast on
      # mismatches — no surprises from floating semver ranges.
      - run: npm ci

      # We run lint before tests so lint failures surface faster
      # and don't waste CI minutes on doomed test runs.
      - run: npm run lint
      - run: npm test
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 触发器注释 | `Runs on every push to main and every PR targeting main.` | 工作流 YAML 中用 `# ---` 分隔线 + 注释块解释每个配置段的意图。注释比 YAML 本身更可读——好的 workflow 文件注释量常超过配置量。 |
| 手动触发说明 | `useful for re-running a failed release pipeline without pushing a dummy commit` | `workflow_dispatch` 的注释解释了手动触发的使用场景。`dummy commit`（假提交）是工程师口语，指"为了触发 CI 而故意推的空提交"。 |
| 并发控制注释 | `prevents stale CI runs from blocking the queue when you push multiple commits in quick succession` | 并发控制 (`concurrency`) 的注释用场景化语言解释为什么取消旧运行。`stale CI runs` 是"过时的 CI 运行"的生动表述。 |
| 成本意识 | `macOS ARM64 runners are billed at a higher rate — we only run them on main to keep costs predictable.` | 在工作流中显式记录成本决策。`billed at a higher rate` 是 GitHub Actions 计费术语，`to keep costs predictable` 说明控制成本的意图。 |
| npm ci vs install | `npm ci is preferred over npm install in CI because it respects package-lock.json exactly and fails fast on mismatches` | 注释解释了 CI 中选择 `npm ci` 的原因——两个关键理由：精确锁定 + 快速失败。`no surprises from floating semver ranges` 中的 `floating semver ranges` 指 `^1.0.0` 这类浮动版本范围。 |
| 步骤排序理由 | `We run lint before tests so lint failures surface faster and don't waste CI minutes` | 注释解释了为什么 lint 在 test 前面——让廉价检查先失败，不浪费 CI 分钟数。`don't waste CI minutes` 体现了成本意识。 |
| 注释风格 | `# ---` 分隔线 + 场景化段落 | 这段 YAML 的注释遵循一致的模式：分隔线 → 短摘要 → 场景化解释（为什么这样做 / 什么时候需要这样做）。 |

**关键收获**：GitHub Actions Workflow 的注释模式：(1) 用 `# ---` 分隔线划分配置块，(2) 每个块的注释回答"为什么"而非"是什么"（YAML 已经说了是什么），(3) 成本相关的决策（runner 选择、步骤顺序）应在注释中显式说明，(4) `npm ci` vs `npm install` 这种容易被忽略的差异是注释的黄金位置。

---

## 示例 10：Security Advisory（~130 词，虚构）

**类型标签**：`Security Advisory` / `GHSA`

```markdown
## GHSA-xxxx-xxxx-xxxx: Pipeline argument injection in `taskflow run`

### Summary

A malicious taskflow configuration file can inject arbitrary shell
commands via unsanitized user input passed to `child_process.exec()`.

### Severity

**High** (CVSS 7.8) — CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H

### Affected Versions

- `>= 0.5.0, < 0.9.2`
- `0.10.0-beta.1`

### Patched Versions

- `0.9.2`
- `0.10.0-beta.2`

### Workarounds

If you cannot upgrade immediately, **avoid passing user-controlled input
to `exec()` steps**. Specifically, do not use template variables
(`${...}`) inside argument strings passed to `exec()`:

```js
// UNSAFE — user input reaches the shell:
exec(`echo ${ctx.args.message}`);

// SAFE — arguments are passed as an array, bypassing the shell:
exec('echo', [ctx.args.message]);
```

### Credits

Reported by @security-researcher via GitHub's private vulnerability
reporting. Fix contributed by @taskflow/core-team.

### Timeline

- 2025-07-01: Reported
- 2025-07-02: Confirmed and CVE requested
- 2025-07-05: Patches released (0.9.2, 0.10.0-beta.2)
- 2025-07-14: Advisory published
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Advisory ID 格式 | `GHSA-xxxx-xxxx-xxxx` | `GHSA` = GitHub Security Advisory。标题格式：`GHSA-ID: 简短描述`。冒号后面的描述直接点明漏洞类型（`argument injection`）和受影响组件（`taskflow run`）。 |
| CVSS 向量 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` | CVSS 向量字符串编码了攻击复杂度（`AC:L`=Low）、权限要求（`PR:N`=None）、用户交互（`UI:R`=Required）等维度。`C:H/I:H/A:H` 表示机密性/完整性/可用性影响都是 High。 |
| 版本范围语法 | `>= 0.5.0, < 0.9.2` | 受影响版本用 semver 范围表达式。`>= X, < Y` 表示"从 X（含）到 Y（不含）"。逗号是 AND 逻辑。 |
| Patch 版本 | `0.9.2` / `0.10.0-beta.2` | 安全修复通常同时发布到当前稳定版（0.9.2）和下一个主版本的 beta（0.10.0-beta.2），确保不同升级路径的用户都能修复。 |
| Workaround 的双重表达 | `If you cannot upgrade immediately, **avoid ...**` | 临时缓解措施用 `If you cannot upgrade immediately` 开头承认升级可能是理想方案但不总可行。然后用具体代码示例说明 safe vs unsafe 做法。 |
| Credits 致谢 | `Reported by @... via GitHub's private vulnerability reporting.` | 致谢部分不仅感谢报告者，还说明了报告渠道（`private vulnerability reporting`）。这暗示了项目的安全报告流程是成熟配置的。 |
| Timeline 透明度 | 从 Report 到 Published 的完整时间线 | 安全公告的标准结尾是 Timeline——记录从报告到发布的每一步日期。展示响应速度是负责任安全实践的证明。 |

**关键收获**：Security Advisory 的阅读要点：(1) 版本范围用 semver 表达式（`>= X, < Y`）精确标注，(2) CVSS 向量虽然密集但可解析——`/AV:L/AC:L/PR:N/...` 每段是一个评估维度，(3) `Workarounds` 用 `If you cannot upgrade immediately` 开头并提供 safe/unsafe 代码对比，(4) Timeline 是项目安全响应能力的证明。

---

## 总结

这 10 个示例覆盖了 GitHub 仓库阅读中最常见的技术文档类型。核心阅读和写作要点：

| 文档类型 | 核心信号词/模式 | 重点关注 |
|----------|-----------------|----------|
| README | `Why X?`, `When NOT to Use`, `Quick Start`, `Pin your version` | Badge 三件套 + 定位边界对称声明 + 可复制运行的三步 Quick Start |
| Bug Report | `hangs indefinitely`, `Does NOT reproduce on`, `regression`, `bisected` | 精确可观测症状 + 回归对比 + git bisect 追溯 + 环境矩阵 |
| Feature Request | `Problem statement`, `Proposed solution`, `Alternatives considered`, `Non-goals` | 痛点因果链 (`Currently, ... this means`) + 替代方案权衡 + Scope 锁定 |
| PR Description | `Fixes #NNN`, `Instead of patching ... this PR introduces`, `- [x]` checklist, Before/After 证据 | 关联 Issue + 方案对比 + 测试 checklist + 终端输出证据 |
| Release Notes | `Breaking Changes`, `is no longer supported`, `deprecated ... will be removed in`, `Upgrade Checklist` | 每项含"变什么+为什么+迁移代码" + 精确删除版本号 + 动词祈使句清单 |
| Commit History | `type(scope): description`, `feat`/`fix`/`refactor`/`chore` | Conventional Commits 前缀 + scope 标识模块 + 祈使语气 |
| Badge Strip | `shields.io`, `%3E%3D` (URI encode), `PRs-welcome` | 信任三件套 (版本+CI+许可) + shields.io URL 模式 + 社交信号 badge |
| CONTRIBUTING.md | `Thanks for taking the time to`, `larger than a typo fix`, `imperative mood`, `Good:` vs `Less good:` | 贡献边界 + commit 规范举例 + 反例对比 + 社区沟通禁止项 |
| Workflow YAML | `# ---` comment blocks, `npm ci is preferred over`, `to keep costs predictable` | 注释回答 why 而非 what + 成本决策显式化 + 步骤排序理由 |
| Security Advisory | `GHSA-xxxx`, `CVSS:3.1/AV:L/...`, `>= X, < Y`, `Workarounds`, `Timeline` | semver 范围 + CVSS 向量解析 + safe/unsafe 代码对比 + 响应时间线 |
