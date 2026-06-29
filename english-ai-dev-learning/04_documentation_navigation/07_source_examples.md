# 07 源码示例注解：文档导航场景

> 所有示例均为虚构，仅为学习目的编写，不涉及任何真实工具、公司或开源项目。虚构工具名 "DataViz SDK" 仅用于示例。

---

## 示例 1：文档侧边栏/目录结构（虚构工具 "DataViz SDK"）

**类型标签**：`Sidebar` / `Table of Contents` / `Docs Navigation`

```
 DataViz SDK v2.4                    [Search docs...        ]

 ┌──────────────────────────────────────────────────────────┐
 │ GETTING STARTED                                          │
 │   Overview                                               │
 │ ▶ Quickstart                                             │
 │   Installation                                           │
 │   First Chart                                            │
 │                                                          │
 │ GUIDES                                                   │
 │   Chart Types                                            │
 │     Bar & Column                                         │
 │     Line & Area                                          │
 │     Scatter & Bubble                                     │
 │     Pie & Donut                                          │
 │   Data Binding                                            │
 │   Axes & Gridlines                                        │
 │   Tooltips & Legends                                      │
 │   Responsive Layouts                                      │
 │   Theming & Customization                                 │
 │                                                          │
 │ API REFERENCE                                            │
 │   Chart Constructor                                       │
 │   renderChart()                                           │
 │   DataSeries                                              │
 │   Options Object                                          │
 │   Event Hooks                                             │
 │                                                          │
 │ MIGRATION                                                │
 │   v1.x → v2.x Migration Guide                            │
 │   Breaking Changes                                       │
 │   Deprecated Features                                     │
 │                                                          │
 │ REFERENCE                                                │
 │   FAQ                                                    │
 │   Glossary                                               │
 │   Troubleshooting                                         │
 │   Changelog                                              │
 └──────────────────────────────────────────────────────────┘
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 分区标签 | `GETTING STARTED` / `GUIDES` / `API REFERENCE` / `MIGRATION` / `REFERENCE` | 文档侧边栏的标准五区法：入门→指南→API→迁移→参考。全部大写是侧边栏视觉惯例，帮助扫读。分区之间的顺序反映用户学习路径（从浅到深）。 |
| 展开指示器 | `▶ Quickstart` | `▶` 箭头表示当前所在页面，同时暗示这是可展开/高亮项。文档侧边栏通常用 CSS 而非纯文本实现，但这种符号约定在静态截图和设计稿中常见。 |
| 缩进层级 | `Chart Types` 下缩进 `Bar & Column` | 用缩进表示父子分类关系——最多两层，超过两层说明信息架构需要重构。Ampersand (`&`) 连接同类项是侧边栏节省空间的常见写法。 |
| 版本选择器 | `DataViz SDK v2.4` | 顶部版本号暗示有版本切换功能。文档站点在侧边栏顶放版本选择器是惯例——告诉用户"你在看哪个版本的文档"。 |
| 搜索入口 | `[Search docs...]` | 侧边栏内置搜索框是文档导航的核心组件。`...` 是 placeholder 文本的常见写法，提示用户"在这里输入"。 |
| 命名一致性 | `renderChart()` vs `DataSeries` vs `Chart Constructor` | API 参考部分的条目混用了函数式（加括号）、类名（首字母大写）和概念名——这是真实文档侧边栏的典型特征：命名风格跟随源码而非统一格式。 |

**关键收获**：文档侧边栏的阅读策略——先扫分区标签（了解文档覆盖哪些领域），再定位当前所在的展开项（`▶` 指示器），最后从相邻条目推断文档深度（缩进层级和条目密度）。

---

## 示例 2：Quickstart 指南（~200 词，虚构工具 "DataViz SDK"）

**类型标签**：`Quickstart` / `Getting Started`

```
# Quickstart

Get your first chart rendering in under 5 minutes.

## Prerequisites

- Node.js 18 or later (`node --version` to check)
- A module bundler (Vite, webpack, or esbuild). This guide uses Vite.
- Basic familiarity with ES module syntax (`import` / `export`).

## Step 1: Create a project

```bash
npm create vite@latest my-chart-app -- --template vanilla
cd my-chart-app
npm install
```

## Step 2: Install DataViz SDK

```bash
npm install dataviz-sdk
```

DataViz SDK ships as an ES module. No additional plugin or Babel config
is required for modern bundlers. If you run into `ERR_MODULE_NOT_FOUND`,
double-check your Node version — v16.x is **not** supported.

## Step 3: Add a chart container

In `index.html`, add a container element:

```html
<div id="chart" style="width: 600px; height: 400px;"></div>
```

The SDK needs a DOM node with explicit dimensions. Percentage-based
width works; percentage-based height **does not** — the chart engine
requires an absolute pixel height to compute the plot area.

## Step 4: Render your first chart

Replace the contents of `main.js` with:

```js
import { Chart } from 'dataviz-sdk';

const data = [
  { category: 'Q1', value: 420 },
  { category: 'Q2', value: 380 },
  { category: 'Q3', value: 510 },
  { category: 'Q4', value: 470 },
];

const chart = new Chart('#chart');
chart.renderChart({
  type: 'bar',
  data: data,
  options: { title: { text: 'Quarterly Revenue' } },
});
```

Run `npm run dev` and open the URL shown in the terminal. You should
see a bar chart with four bars.

## What's next?

- **Chart Types** — learn about line, scatter, pie, and more.
- **Data Binding** — connect charts to live data or CSV files.
- **Theming** — customize colors, fonts, and grid styles.

If anything doesn't render, see the **Troubleshooting** page or open
an issue with your `package.json` and browser console output attached.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 时间承诺 | `in under 5 minutes` | Quickstart 开篇第一句就是时间承诺——这是一种读者留存策略。"in under" 比 "within" 或 "less than" 更口语化但仍然是开发者文档中高频出现的表达。 |
| 前置条件检查 | `node --version` to check | 不只说"需要 Node.js 18"，还在括号里给出自检命令。这是面向操作型读者的写作——减少"我怎么知道我的版本够不够"的认知摩擦。 |
| 不支持声明 | `v16.x is **not** supported` | 用粗体强调不支持的最低版本，同时配具体的错误码 `ERR_MODULE_NOT_FOUND` 帮助读者识别此问题。这是一种"预判式排错"——在读者可能踩坑的地方提前埋好警告。 |
| 关键技术约束 | `percentage-based height **does not**` | 这里区分了 width 和 height 的百分比行为——一个能用，一个不能用。`does not` 加粗是为了让扫读时不会被漏掉。这是"看起来像 bug 其实是设计决定"的约束声明模式。 |
| 可复制代码块 | `npm create vite@latest ...` / `import { Chart } from ...` | Quickstart 的代码块都是完整可复制粘贴的——不会出现 `// your data here` 这种需要读者填空的占位符。`@latest` 标签保证安装的是最新版。 |
| 验证预期 | `You should see a bar chart with four bars.` | 每个操作步骤之后有一段"你应该看到什么"的验证句——这类句子让读者能自我确认是否走对了路。`should see` 而非 `will see`：如果看不到也不一定是 bug，排除环境因素。 |
| 下一步引导 | `What's next?` → 三个专题链接 | Quickstart 的终点是引导到专题文档，而非扔一个"Read the API reference"链接。三个下一步分别指向功能扩展、数据接入和定制化——覆盖了典型用户的三条后续路径。 |
| 排错兜底 | `with your ... attached` | 最后一句告诉读者如果出问题需要准备哪些信息（`package.json` + 浏览器控制台输出）——这降低了读者报告 bug 的门槛，也提高了 issue 质量。 |

**关键收获**：好的 Quickstart 标准：(1) 时间承诺 + 自检命令降低开箱摩擦，(2) 每步给出验证预期让读者自我确认，(3) 预判式排错——在可能出问题的地方提前写警告和具体错误码，(4) 终点不是"完了"，而是三条有方向的下一步链接。

---

## 示例 3：API 参考方法页（虚构 `renderChart()` 方法）

**类型标签**：`API Reference` / `Method Documentation`

```
renderChart(config: ChartConfig): ChartInstance
                                    ⚠️ Since v2.0.0

Renders a chart into the container specified during Chart construction.
The method is idempotent — calling it a second time replaces the
existing chart without creating a duplicate canvas element.

Parameters:

  config        ChartConfig   required
    .type       ChartType     required   One of: 'bar' | 'line' | 'scatter' |
                                         'pie' | 'donut' | 'area' | 'heatmap'.
    .data       Array<DataPoint> | string  required   Either an array of
                                         {category, value} objects, or a URL
                                         pointing to a CSV/JSON endpoint.
    .options    ChartOptions  optional   Rendering overrides. When omitted,
                                         the global defaults (set via
                                         Chart.defaults) apply.
    .hooks      EventHooks    optional   Lifecycle callbacks. See Event Hooks.

Return Value:

  ChartInstance — an object containing:
    { id: string, container: HTMLElement, destroy: () => void, update:
      (partial: Partial<ChartConfig>) => void }
  Hold onto the returned instance to call update() or destroy() later.

Throws:

  ChartError
    ┣━ MISSING_CONTAINER — the `#chart` selector matched no DOM node.
    ┣━ INVALID_DATA      — data is neither an array nor a valid URL string.
    ┗━ TYPE_MISMATCH     — config.type is not one of the allowed ChartType
                           values.

  All errors extend ChartError and carry a .code property for
  programmatic handling.

Example:

  const chart = new Chart('#chart');
  const instance = chart.renderChart({
    type: 'line',
    data: '/api/metrics?range=7d',
    options: { axes: { y: { min: 0 } } },
  });

  // Update with new data 60 seconds later
  setTimeout(() => {
    instance.update({ data: '/api/metrics?range=8d' });
  }, 60_000);

See Also:
  - Chart Constructor — creating a Chart instance.
  - Event Hooks — available lifecycle callbacks (onRender, onError, onResize).
  - DataSeries — shaping data for complex chart types.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 方法签名 | `renderChart(config: ChartConfig): ChartInstance` | 方法文档的标准第一行：方法名 + 参数类型 + 返回类型。`:` 后跟类型而非参数名，这是 TypeScript/JSDoc 约定。类型用大写驼峰（`ChartConfig`），区别于变量名（小写驼峰 `config`）。 |
| 版本标签 | `⚠️ Since v2.0.0` | 方法旁边标注引入版本——这是语义化版本文档的核心元素。`⚠️` 图标暗示此方法是 v2 新增的重大变化，v1 用户需要注意。`Since` 是文档中引入时间的标准介词。 |
| 幂等性声明 | `idempotent — calling it a second time replaces the existing chart` | 不只用术语 `idempotent`，还在破折号后解释了一句"第二次调用会怎样"。这是好的 API 文档习惯——术语+白话双保险。`without creating a duplicate` 告诉读者不会内存泄漏。 |
| 参数表 | `config.type ChartType required One of: ...` | 每个参数四要素：名称、类型、必填/可选、枚举值或描述。`One of:` 后用竖线列枚举——比每次都写 `Possible values: ...` 更紧凑。记这个四要素模式：读任何 API 参考页都先扫这四项。 |
| 联合类型 | `Array<DataPoint> \| string` | 参数可以接受数组或 URL 字符串——文档用竖线表示联合类型，同时用 `<DataPoint>` 泛型约束数组元素结构。这是 TypeScript 风格的文档惯例，即使文档本身不是 TS 写的。 |
| 返回值详解 | `ChartInstance — an object containing: { ... }` | 不满足于只说"返回 `ChartInstance`"——还把返回对象的每个字段列出来并附作用说明。`Hold onto the returned instance to call update() or destroy() later.` 是一句"为什么你需要这个返回值"的行为引导。 |
| 错误树 | `ChartError ┣━ MISSING_CONTAINER ┣━ INVALID_DATA ┗━ TYPE_MISMATCH` | 用树形结构展示错误继承关系——父类是 `ChartError`，三种子错误是具体原因。`┣━` 和 `┗━` 是 ASCII 树形图常见符号，但更重要的模式是每个错误都有大写常量名（`MISSING_CONTAINER`）和 `.code` 属性——这是面向程序捕获的文档习惯。 |
| 程序化处理提示 | `carry a .code property for programmatic handling` | "programmatic handling" 告诉开发者"你不用 match 错误消息字符串，你 match `.code`"——这是为 try-catch 代码准备的文档。`carry` 在此意为"持有/携带属性"，是文档中的高频动词。 |
| See Also 交叉引用 | `See Also: - Chart Constructor - Event Hooks - DataSeries` | API 参考页的标准结尾区域——列出三个相关文档链接，覆盖了"创建实例"、"注册回调"和"数据准备"三条后置学习路径。 |

**关键收获**：API 参考方法页的阅读顺序：(1) 先扫签名（知道入参/出参类型），(2) 看版本标签（知道这个方法什么时候加的），(3) 读 Throws 列表（知道可能失败的场景和如何程序化捕获），(4) 末尾的 See Also 是文档间导航的跳板。

---

## 示例 4：迁移指南节选（v1.x → v2.x，虚构 "DataViz SDK"）

**类型标签**：`Migration Guide` / `Upgrade Guide`

```
Migrating from v1.x to v2.x
============================

This guide covers the breaking changes between v1.x (latest: v1.8.3)
and v2.x (latest: v2.4.0). If you're on v1.6 or earlier, upgrade to
v1.8 first — v2.x does **not** provide a direct migration path from
versions before v1.8.

Overview
--------

v2.0.0 is a ground-up rewrite of the rendering engine. The public API
surface has been narrowed from 140+ methods to ~60. Most removals were
long-deprecated v1.x internals. The key changes affecting typical
usage are:

1. The Chart constructor is now class-based instead of a factory
   function.
2. `renderChart()` replaces `chart.draw()` — the config shape changed.
3. Event hooks moved from a string-based system to typed callbacks.
4. Theming is now JSON-based; `.css` overrides are no longer supported.

Before / After: Creating a chart
---------------------------------

v1.x:
```js
const chart = dataviz.createChart({
  container: '#chart',
  type: 'bar',
});
chart.draw(data, { title: 'Revenue' });
```

v2.x:
```js
const chart = new Chart('#chart');
chart.renderChart({
  type: 'bar',
  data: data,
  options: { title: { text: 'Revenue' } },
});
```

Key differences:
- `createChart()` → `new Chart()`. The factory function is gone.
- `container` is now passed as the first positional argument, not a
  property of a config object.
- `chart.draw(data, options)` → `chart.renderChart({ data, options })`.
  Both data and options are now properties of a single config object.
- `title: 'Revenue'` → `title: { text: 'Revenue' }`. The title option
  is now an object — this unlocks subtitle, alignment, and font
  customization in one place.

Breaking Change: Theme system
------------------------------

v1.x theme (CSS-based):
```css
.dataviz-bar { fill: #3b82f6; }
.dataviz-axis text { font-family: 'Inter', sans-serif; }
```

v2.x theme (JSON-based):
```json
{
  "series": { "bar": { "fill": "#3b82f6" } },
  "axis": { "label": { "fontFamily": "Inter" } }
}
```

**You cannot mix v1 CSS themes with v2.** The SDK will log a warning
to the console and fall back to the default theme if it detects v1-style
class names. Run `npx dataviz-sdk migrate-theme ./your-theme.css` to
auto-generate a v2-compatible JSON theme from your existing CSS.

Deprecation Timeline
--------------------

| Feature              | Deprecated | Removed  | Replacement                |
|----------------------|------------|----------|----------------------------|
| `chart.draw()`       | v1.7.0     | v2.0.0   | `chart.renderChart()`      |
| CSS theming          | v1.8.0     | v2.0.0   | JSON theme config          |
| `chart.legend()`     | v1.5.0     | v2.0.0   | `options.legend` property  |
| `chart.resize()`     | v1.8.0     | v2.0.0   | Automatic (no call needed) |
| `chart.export.png()` | —          | v2.3.0   | `chart.toImage({ format: 'png' })` |

If your codebase still references any removed API, run the v1
compatibility checker:
```bash
npx dataviz-sdk compat-check ./src
```
It scans your source for deprecated calls and prints the exact line
numbers with replacement suggestions.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 版本上下文 | `v1.x (latest: v1.8.3)` / `v2.x (latest: v2.4.0)` | 迁移指南开篇给出两端的最新版号——告诉读者"我在对比的基准是什么"。括号里的 `latest:` 让读者能判断自己的版本和文档版本之间是否有差距。 |
| 升级路径约束 | `upgrade to v1.8 first — v2.x does **not** provide a direct migration path` | 不是所有迁移都是"一步直达"——此处明确了必须先到 v1.8 再跳到 v2.x。`does **not** provide a direct migration path` 是否定型的迁移约束声明，粗体为了防止跳读漏过。 |
| 数量级变化 | `narrowed from 140+ methods to ~60` | 用具体数字而不是"significantly reduced"——数字让读者判断迁移工作量。`140+ → ~60` 是常见的 API 瘦身描述模式。 |
| Before/After 代码 | `v1.x:` vs `v2.x:` 双列代码块 | 迁移指南的核心手段：左右对照旧版和新版代码。不要求严格的 diff 格式——两份独立代码块更直观。 |
| Key differences 清单 | 四个 `→` 对比项 | 在双列代码之后，列出四行"旧写法 → 新写法"的箭头对比——这是文字版的 diff。箭头 `→` 比 `changed from X to Y` 更省字符，也更适合扫读。 |
| 硬约束声明 | `**You cannot mix v1 CSS themes with v2.**` | `cannot` 是强禁止（比 `should not` 更强）。粗体整句表示这是不可协商的迁移规则。后面紧跟行为说明（`log a warning` + `fall back to default`）告诉读者违反会怎样。 |
| 自动迁移工具 | `npx dataviz-sdk migrate-theme ./your-theme.css` | 好的迁移指南不只告诉你"变了"，还给你工具。`npx` 前缀意味着你不需要全局安装，一行命令即可执行——降低迁移阻力。 |
| Deprecation Timeline 表格 | 四列：Feature / Deprecated / Removed / Replacement | 这是迁移指南中最高密度的信息载体——一个表格覆盖了弃用时间、删除时间和替代方案三要素。`—` 表示该功能没有弃用窗口直接删除——这是需要特别警惕的紧急项。 |
| 兼容性检查命令 | `npx dataviz-sdk compat-check ./src` | 最后给了一个扫描工具来检测代码库中是否还有老 API 调用——`prints the exact line numbers with replacement suggestions` 让开发者不需要手动 grep。 |

**关键收获**：迁移指南的四个核心元素：(1) 开篇明确两端版本号 + 升级路径约束，(2) Before/After 代码 + Key differences 箭头清单做新旧对比，(3) Deprecation Timeline 表格覆盖 Feature-Deprecated-Removed-Replacement 四列，(4) 配套自动迁移工具和兼容性扫描命令降低升级成本。

---

## 示例 5：FAQ 页面（虚构 "DataViz SDK"）

**类型标签**：`FAQ` / `Frequently Asked Questions`

```
Frequently Asked Questions
===========================

General
-------

Q: Is DataViz SDK free to use?
A: Yes — the core library is MIT-licensed. The chart-type plugins
   "Gantt," "Sankey," and "Treemap" require a Pro subscription
   ($12/mo). See the Licensing page for details on what each tier
   includes.

Q: What browsers are supported?
A: All modern browsers released in the last two years: Chrome 115+,
   Firefox 128+, Safari 17+, and Edge 115+. Internet Explorer 11
   support was **dropped in v2.0.0**. If you need IE11, stay on
   v1.8.x — it will receive security patches until December 2026.

Rendering & Performance
-----------------------

Q: My chart renders blank. What should I check first?
A: Three things, in order:
   1. Open the browser console — a `ChartError` with a `.code`
      property will tell you exactly what went wrong.
   2. Confirm the container element exists *before* you call `new
      Chart('#my-id')`. If your script runs in `<head>` without
      `defer`, the DOM isn't ready yet.
   3. Check that the container has an explicit pixel height — see
      "Why does my chart have zero height?" below.

Q: How many data points can a chart handle before performance degrades?
A: This depends on chart type. Rough benchmarks on a 2023 M2 MacBook Pro:
   - Bar / line / pie: ~10,000 points at 60 fps.
   - Scatter with tooltips: ~5,000 points at 60 fps.
   - Heatmap: ~50,000 cells at 30 fps.
   Beyond these numbers, consider data downsampling or switching to
   `renderMode: 'canvas'` (the default is SVG). The Canvas renderer
   scales better for datasets above 20k points but loses CSS
   customizability.

Migration & Compatibility
-------------------------

Q: I'm on v1.8. Some charts render differently after upgrading. Why?
A: v2.0 introduced a new layout engine that recalculates axis spacing
   and label positioning. Differences under 2–3 px are expected and
   are **not** considered a regression. If a chart looks significantly
   different (labels overlapping, bars missing), that's a bug — please
   file an issue with a reproduction link.

Q: Can I use DataViz SDK with React / Vue / Svelte?
A: Yes — the core library is framework-agnostic. We also publish
   official wrappers:
   - `@dataviz/react` (React 18+)
   - `@dataviz/vue` (Vue 3.3+)
   - `@dataviz/svelte` (Svelte 4+)
   Each wrapper re-exports the core types, so you get autocomplete
   in your IDE without additional config.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| FAQ 分组 | `General` / `Rendering & Performance` / `Migration & Compatibility` | FAQ 不长时不需要分组，但页面超过 10 个 Q 就应该有分组标题——帮助读者按关注领域定位，避免逐条扫读。分组名是名词短语（不是完整句），这是标题层面的英文文档惯例。 |
| Q&A 格式 | `Q:` / `A:` 前缀 | 最简单的 FAQ 格式——两个字母加冒号。`Q:` 和 `A:` 是视觉锚点，让扫读时可以跳跃式定位问题。注意 `A:` 的回答多用短段而非一两个词——FAQ 不是"查字典"，要提供上下文。 |
| 许可证边界 | `Yes — the core library is MIT-licensed. The ... plugins ... require a Pro subscription` | 用一个 `Yes —` 开头，然后立刻用破折号跟限定条件。好的 FAQ 不会停留在"Yes/No"——告诉你在什么条件下 Yes、什么时候 No。`MIT-licensed` 是许可证术语，文档中高频出现。 |
| 浏览器支持精确 | `Chrome 115+, Firefox 128+, Safari 17+, Edge 115+` | 不写"modern browsers"而写具体版本号——这是开发者 FAQ 的特征。`115+` 表示 115 及以上版本。注意 IE11 的声明用了 `**dropped in v2.0.0**` 加粗版本号：拒绝浏览器时也要给出替代方案（`stay on v1.8.x`）和时间线（`security patches until December 2026`）。 |
| 排错排序 | `Three things, in order:` | 排错型 FAQ 把检查项按优先级排序——第一步查控制台（最快）、第二步查 DOM 时序（最常踩的坑）、第三步查 CSS 尺寸。`in order` 让读者不会乱跳。 |
| 性能数据 | `Rough benchmarks on a 2023 M2 MacBook Pro` | 性能数据标注了测试环境——`Rough` 的自谦词和具体机型帮助读者校准预期。不同图表类型的数据量-帧率对照表是 FAQ 中"技术决策辅助"型内容的代表。 |
| 重构行为解释 | `Differences under 2–3 px are expected and are **not** considered a regression` | 给渲染差异设了一个容忍阈值（2–3 px）——既是设定期望（小偏差不算 bug），也是 bug 判定标准（超过阈值才算）。`expected` vs `regression` 的二元对比是迁移场景中常见的定性用语。 |
| 框架适配列表 | `@dataviz/react` / `@dataviz/vue` / `@dataviz/svelte` | 官方 wrapper 的命名遵循 `@scope/package` 惯例——FAQ 中列出版本号下限（`React 18+`）让读者判断自己的项目能不能用。`re-exports the core types` 解释为什么不用手动装类型定义。 |

**关键收获**：FAQ 页面的阅读与使用策略：(1) 先扫分组标题定位关心的领域，(2) 注意 Yes 后的破折号——回答的质量在于限定条件而非 Yes/No，(3) 排错型 FAQ 按优先级排序检查项，(4) 性能数据注意测试环境和阈值声明。

---

## 示例 6：Glossary / 术语表（虚构 "DataViz SDK"）

**类型标签**：`Glossary` / `Terminology`

```
Glossary
========

This glossary defines terms as they are used **within DataViz SDK
documentation**. Some terms have broader meanings in the
visualization community; the definitions here reflect the SDK's
specific usage.

A

  axes
      Plural of axis. DataViz SDK supports up to four axes per chart:
      primary-X, primary-Y, secondary-X, secondary-Y. Axes are
      configured via the `options.axes` object, not individually.
      See Axes & Gridlines.

C

  canvas renderer
      An alternative rendering backend that draws the chart onto a
      single `<canvas>` element instead of individual SVG nodes.
      Activated with `renderMode: 'canvas'`. Prefer this when
      rendering more than 20,000 data points. See Responsive Layouts.

  ChartType
      A string union type enumerating supported chart kinds:
      `'bar' | 'line' | 'scatter' | 'pie' | 'donut' | 'area' |
      'heatmap'`. Each ChartType determines which options properties
      are valid; e.g., `pie.radius` applies only when type is 'pie'
      or 'donut'.

D

  data binding
      The mechanism by which a DataSeries stays synchronized with
      a live data source. In one-way binding (default), the chart
      re-renders when the source array mutates. In two-way binding
      (opt-in), user interactions like dragging a bar can mutate
      the source data. See Data Binding.

S

  series
      Short for DataSeries — an array of data points plus metadata
      (name, color, visibility). A chart can have multiple series
      overlaid: a line chart with a bar chart underneath uses two
      series with different types. See DataSeries.

  SVG renderer
      The default rendering backend. Each chart element (bar, axis
      tick, label) is an individual SVG node that can be inspected
      in the browser's DevTools and styled with CSS. Trades
      per-node overhead for inspectability. See Responsive Layouts.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 作用域声明 | `as they are used **within DataViz SDK documentation**` | 术语表开篇声明术语的定义域——同一个词（如 `series`）在统计学、数据可视化、DataViz SDK 中含义不同。`as they are used within` 是术语表的标准界定模式。 |
| 术语项格式 | `axes` 低两行缩进定义 | 术语表的常见格式：术语本身（`axes`）一行，定义缩进在下一段。按字母排序（A → C → D → S 简化的例子），且用术语的首字母做分组标题。 |
| 术语复数提示 | `Plural of axis.` | 不假设读者知道 `axes` 是 `axis` 的复数——术语表的第一句先消解词形困惑。后面立刻跳到 SDK 具体用法：`supports up to four axes`——这是"词形解释 → SDK 用法"的二级推进。 |
| 交叉引用 | `See Axes & Gridlines.` | 每个术语定义结尾都附一个 `See ...` 交叉引用，指向详细文档。术语表不是封闭的——它是导航枢纽，每个条目都是跳板。 |
| 技术决策引导 | `Prefer this when rendering more than 20,000 data points.` | `canvas renderer` 的定义不只是在解释概念——还告诉你在什么场景下用。`Prefer this when` 是一种选择指导模式，术语表里嵌入决策建议是高级文档的特征。 |
| 条件约束 | `e.g., pie.radius applies only when type is 'pie' or 'donut'.` | `ChartType` 的定义里用 `e.g.` 举例说明类型对 option 的影响范围——术语不仅解释"是什么"，还说明"对什么生效"。 |
| 行为描述 | `the chart re-renders when the source array mutates` | `data binding` 的定义用 `when ... mutates` 描述触发条件——术语的定义是通过行为/副作用来完成的，而非抽象解释。双向绑定的描述还区分了 `default` vs `opt-in`。 |
| 权衡声明 | `Trades per-node overhead for inspectability.` | `SVG renderer` 的定义结尾用 `Trades X for Y` 给出设计权衡——不粉饰任何一边，告诉读者代价和收益。这是面向技术决策者的术语书写法。 |

**关键收获**：术语表的三个进阶特征：(1) 开篇声明定义域（`as used within this SDK`），(2) 定义 = 词形消歧 + SDK 具体约束 + 行为触发条件，(3) 结尾的 `See ...` 交叉引用把术语表变成文档导航枢纽，而非封闭字典。

---

## 示例 7：文档页内导航元素（面包屑 + 本页目录 + 前后页）

**类型标签**：`In-Page Navigation` / `Breadcrumb` / `TOC`

```
Breadcrumb trail:
  Docs  >  Guides  >  Chart Types  >  Bar & Column

On this page:
  - Basic bar chart
  - Stacked bars
  - Grouped (clustered) bars
  - Horizontal bars
  - Bar with negative values
  - Column chart
  - Customizing bar appearance
    - Bar width and padding
    - Rounded corners
    - Gradient fills
  - Accessibility notes

[Page content — omitted for brevity]

← Previous: Axes & Gridlines          Next: Line & Area →
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 面包屑层级 | `Docs > Guides > Chart Types > Bar & Column` | `>` 是面包屑的标准分隔符。从左到右是从抽象到具体——`Docs` (站点根) → `Guides` (内容区) → `Chart Types` (主题) → `Bar & Column` (当前页)。面包屑告诉读者"我在文档树的哪个位置"。 |
| 当前页隐式高亮 | `Bar & Column` 是面包屑最后一项 | 面包屑最后一项是当前页面——通常不可点击（但视觉上与前面可点击的项有区分）。这是面包屑的隐含约定：最后一项 = 你在这里。 |
| 本页目录缩进 | `Basic bar chart` 无缩进，`Bar width and padding` 缩进一层 | 页面内目录（"On this page"）是对页面内标题结构的镜像——缩进对应 h2/h3 层级。`-` 是列表项目符号，`Customizing bar appearance` 下面缩进三项是其子节。 |
| 目录项是标题镜像 | 目录项 = 页面内的小标题原文 | "On this page" 的每个条目精确对应文档中的标题文本——不是总结、不是改写。这让读者能通过目录精确跳转到目标位置。 |
| 分页导航 | `← Previous: Axes & Gridlines` / `Next: Line & Area →` | 文档页面底部的前后页导航——`←` / `→` 箭头暗示线性阅读顺序。`Previous` 和 `Next` 链接的标题不是缩写，而是目标页面的完整标题。这是阅读顺序的引导，也是相关内容的推荐。 |

**关键收获**：文档页内导航的三层辅助：(1) 面包屑告诉你"我在哪里"（位置感知），(2) "On this page" 目录告诉你"这页有什么"（内容预览），(3) 前后页链接告诉你"接下来看什么"（阅读引导）。三层分别解决不同阶段的导航需求。

---

## 示例 8：文档内搜索页面（虚构 "DataViz SDK" 文档站）

**类型标签**：`Search Results` / `Docs Search`

```
┌──────────────────────────────────────────────────────────┐
│  [renderChart with canvas                      ] [Search]│
│                                                          │
│  Showing 12 results                 Sort by: Relevance ▾ │
│                                                          │
│  Filter by section:                                       │
│    ☑ Guides   ☑ API Reference   ☑ FAQ   ☐ Changelog     │
│                                                          │
│ ┌────────────────────────────────────────────────────────┐│
│ │ ▎API Reference                                         ││
│ │ ▎renderChart(config: ChartConfig): ChartInstance       ││
│ │ ▎Renders a chart into the container specified during   ││
│ │ ▎Chart construction. The method is idempotent — ...    ││
│ │ ▎                                              v2.0.0+ ││
│ └────────────────────────────────────────────────────────┘│
│                                                          │
│ ┌────────────────────────────────────────────────────────┐│
│ │ ▎Guides                                                ││
│ │ ▎Responsive Layouts → Canvas Renderer                  ││
│ │ ▎...Switch to canvas rendering with renderMode: ...    ││
│ │ ▎                                              v1.5.0+ ││
│ └────────────────────────────────────────────────────────┘│
│                                                          │
│ ┌────────────────────────────────────────────────────────┐│
│ │ ▎Guides                                                ││
│ │ ▎First Chart — Rendering Your Data                     ││
│ │ ▎...call chart.renderChart({ type: 'bar', data: ...    ││
│ │ ▎                                              v1.0.0+ ││
│ └────────────────────────────────────────────────────────┘│
│                                                          │
│   1  2  3  Next →                                        │
│                                                          │
│  No luck? Try:                                           │
│   • "chart.render" (14 results)                          │
│   • "canvas mode" (8 results)                            │
└──────────────────────────────────────────────────────────┘
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 搜索框 placeholder | `[renderChart with canvas]` | 搜索框内是用户当前输入而非 `Search...` placeholder。输入内容用于展示搜索结果如何匹配查询——两个关键词 `renderChart` + `canvas` 同时出现在一个搜索字符串中。 |
| 结果计数+排序 | `Showing 12 results` / `Sort by: Relevance ▾` | 结果数量和排序方式放在搜索框下方——`Relevance` 是默认排序，`▾` 暗示下拉可切换（如按日期、按首字母）。`Showing 12 results` 比 `12 results found` 更常见于搜索结果页。 |
| 分区过滤器 | `Filter by section: ☑ Guides ☑ API Reference ☑ FAQ ☐ Changelog` | Checkbox 式的分区过滤器——默认全选（`☑`），Changelog 未勾选（`☐`）因为它的内容类型差异较大。过滤器让用户能缩小搜索范围到特定文档类型。 |
| 结果卡片结构 | 分区标签 + 页面标题 + 上下文片段 + 版本标签 | 每个搜索结果卡片四层信息：(1) `API Reference` 或 `Guides` 是分区标签（页面顶部的灰色小字），(2) 页面标题（粗体/链接），(3) 包含匹配关键字的上下文片段（`...` 表示截断），(4) 版本标签 `v2.0.0+` 表示该 API 或功能的最早可用版本。 |
| 上下文截断符 | `...Switch to canvas rendering with renderMode: ...` | 搜索结果中的 `...` 表示截断——只展示匹配关键字附近的一小段上下文。这是搜索结果卡片中节省空间的惯例。`renderMode:` 被保留因为它是关键字 `canvas` 的上下文。 |
| 分页 | `1 2 3 Next →` | 搜索结果底部的分页控件——当前页（1）高亮，`Next →` 是导航到下一页。 |
| 零结果替代建议 | `No luck? Try:` | 搜索结果页底部的替代查询建议——`No luck?` 是面向用户的委婉表达（而非 `No results found`）。替代查询用引号包裹 (`"chart.render"`)，暗示这是精确搜索建议。括号中的数字 `(14 results)` 让用户知道换这个词能搜到多少。 |

**关键收获**：文档搜索页的阅读策略：(1) 先用分区过滤器缩小范围（避免搜到 Changelog 噪音），(2) 读结果卡片时先扫分区标签判断文档类型，再读标题判断相关性，(3) 搜索结果页底部的替代查询建议（`No luck? Try:`）是搜索自己的"纠错机制"——当搜索结果不理想时，先看这里而非换关键词。

---

## 示例 9：弃用通知横幅（虚构 "DataViz SDK" 文档页内）

**类型标签**：`Deprecation Notice` / `Warning Banner`

```
┌──────────────────────────────────────────────────────────────┐
│ ⚠️ DEPRECATED — This page documents chart.draw(), which was  │
│    removed in v2.0.0.                                        │
│                                                              │
│    The content below is preserved for users still on v1.x.   │
│    If you are using v2.0 or later, see:                      │
│    ▶ renderChart() — the replacement API.                    │
│                                                              │
│    chart.draw() will NOT receive bug fixes or security       │
│    patches. Upgrade to v2.x to stay on a supported version.  │
│                                                              │
│    [Go to current docs →]         [I'm on v1.x, dismiss this]│
└──────────────────────────────────────────────────────────────┘
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 弃用严重级别标签 | `⚠️ DEPRECATED` | 全部大写 + Warning 图标是弃用通知的视觉标准——让扫读时能立刻识别页面状态。`DEPRECATED` 的严重级高于 `Note` 和 `Caution`，低于 `REMOVED`。 |
| 删除版本号 | `removed in v2.0.0` | 弃用通知必须标注删除版本——读者需要知道"我还能用多久"。`was removed`（过去时）说明删除已经发生，这是事后通知而非提前警告。 |
| 内容保留声明 | `preserved for users still on v1.x` | 弃用页面的内容没有被删掉——它被保留给老版本用户。`preserved for` 解释了"为什么这个页面还在"——不解释的话读者会困惑"废了的东西为什么不删"。 |
| 替代方案链接 | `▶ renderChart() — the replacement API.` | 弃用横幅的核心价值：指向新 API。—— `▶` 箭头引导视觉，`the replacement API` 明确告诉读者这个链接能解决你的迁移需求。 |
| 安全/修复停止声明 | `will NOT receive bug fixes or security patches` | 把停止支持的后果写清楚——不是"可能不再维护"，而是"绝对不会再修 bug 和安全漏洞"。`will NOT`（大写强调）是没有商量余地的陈述。 |
| 行动按钮 | `[Go to current docs →]` / `[I'm on v1.x, dismiss this]` | 两个按钮分别服务于两类读者：新用户（跳转到当前文档）和老用户（依然要看旧文档，关闭横幅继续读）。`dismiss this` 暗示横幅可以关闭——不忘给老用户一个退路。 |

**关键收获**：弃用通知的五个必备要素：(1) 严重级别标签 + 删除版本号，(2) 页面内容保留的原因说明，(3) 替代方案的显式链接，(4) 不升级的后果（`will NOT receive`），(5) 双按钮分别服务新老两类读者。

---

## 示例 10：Troubleshooting 页面节选（虚构 "DataViz SDK"）

**类型标签**：`Troubleshooting` / `Diagnostics`

```
Troubleshooting
===============

Chart renders blank
-------------------

Symptom
    The chart container is visible on the page, but the chart
    area appears completely empty — no axes, no bars, no
    error in the console.

Most likely cause
    The container element has no explicit height. DataViz SDK
    requires a non-zero, absolute pixel height on the chart
    container. A `<div>` without CSS height defaults to
    `height: 0` (since it has no content of its own), and the
    chart engine receives a zero-height viewport.

Fix
    Set an explicit height on the container:

    ```html
    <div id="chart" style="height: 400px;"></div>
    ```

    Percentage heights (e.g., `height: 100%`) work only when
    every ancestor element up to `<html>` also has an explicit
    height. If you must use percentages, apply this CSS reset:

    ```css
    html, body, #chart { height: 100%; margin: 0; }
    ```

Deep dive
    Internally, the chart engine calls `container.getBoundingClientRect()`
    during construction. If `.height` returns `0`, the engine
    skips layout calculation and exits silently to avoid throwing
    on a condition that is technically valid DOM state but
    semantically empty. This is a deliberate design choice: the
    SDK does not warn because height-less containers are sometimes
    intentional in lazy-rendered UIs that attach dimensions later.
    See Issue #2841 for the discussion.

Labels overlap on narrow charts
-------------------------------

Symptom
    Chart labels (axis ticks, data labels, legend items) overlap
    or collide when the chart container is narrower than ~400 px.

Most likely cause
    The default label layout algorithm does not auto-hide or
    rotate labels based on available space. On narrow containers,
    labels run out of horizontal room.

Fix
    Enable auto-rotation for axis labels:

    ```js
    chart.renderChart({
      type: 'bar',
      data: myData,
      options: {
        axes: {
          x: { labelRotation: 'auto' }  // 'auto' | number (degrees)
        }
      }
    });
    ```

    For data labels, reduce font size or truncate long text:

    ```js
    options: {
      labels: {
        fontSize: 11,
        truncateAt: 12  // characters — adds "…" after
      }
    }
    ```

See also
    - Responsive Layouts — designing charts that adapt to container size.
    - Axes & Gridlines — axis label configuration in detail.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 症状-原因-修复三段式 | `Symptom` / `Most likely cause` / `Fix` | Troubleshooting 页面的标准结构——每个问题按三段展开：症状（你看到了什么）、最可能的原因（为什么发生）、修复方案（怎么做）。`Most likely cause` 的 `Most likely` 是诚实限定——不假装只有一个原因。 |
| 症状描述精确 | `completely empty — no axes, no bars, no error in the console` | 症状描述到了"三个没有"的粒度——没有轴线、没有柱状条、没有控制台错误。第三个（no error）特别重要：区分"报错"和"静默失败"两种故障模式。 |
| 技术解释链 | `a <div> without CSS height defaults to height: 0 (since it has no content of its own)` | 原因解释不归结为"你忘了设高度"——而是从浏览器默认行为开始解释：div 无内容 → 高度为 0 → 图表引擎收到 0 高度 viewport。这条因果链让读者理解而非记忆。 |
| 修复方案的约束扩展 | `Percentage heights work only when every ancestor element up to <html> also has an explicit height.` | 给了两种修复方案（绝对高度 vs 百分比高度），但对百分比方案加了约束声明——需要所有祖先元素也有显式高度。`every ancestor up to <html>` 是对 CSS 百分比高度的精确约束描述。 |
| Deep dive 追溯 | `calls container.getBoundingClientRect()` / `Issue #2841` | `Deep dive` 节解释了**为什么**引擎静默失败——通过追溯到源码行为（`getBoundingClientRect()` 返回 0）和设计决策（故意的，因为 lazy-rendered UI 场景合理）。最后引用 `Issue #2841`——这是面向开发者的深度排错习惯，把当前问题连接到原始讨论。 |
| 设计决策声明 | `This is a deliberate design choice` | 明确说明"不警告"是设计决策而非疏忽——这是防止用户觉得"这是个 bug 为什么不报错"的前置解释。`deliberate` 和 `semantically valid but semantically empty` 是对立的概念对比，强调了浏览器 DOM 语义和图表语义的差异。 |
| 阈值量化 | `narrower than ~400 px` | 标签重叠问题的触发条件用 `~400 px` 量化——比"on small screens"精确得多。`~` 表示大约，因为这个阈值受标签数量、字体、语言影响。 |
| 代码注释中的参数说明 | `// 'auto' \| number (degrees)` | 代码示例的行内注释直接说明了参数取值：字符串 `'auto'` 或数字（表示度数）。在排错代码里加参数说明——读者不需要跳回 API 参考页。`truncateAt: 12 // characters` 也是同类注释。 |

**关键收获**：Troubleshooting 页面的阅读模式：(1) 先扫 Symptom 判断是否匹配你的问题（三个"没有"的精确度），(2) Most likely cause 追因果链而非只告诉"你忘了什么"，(3) Fix 部分提供代码 + 约束声明，(4) Deep dive 是额外加分——它把当前问题连接到源码行为和设计决策。

---

## 总结

这 10 个示例覆盖了文档导航场景中最常见的英文文档类型和导航元素。核心阅读和导航要点：

| 文档类型 | 核心信号词/模式 | 重点关注 |
|----------|-----------------|----------|
| Sidebar / TOC | `GETTING STARTED` / `GUIDES` / `▶` | 分区标签扫读 + 展开指示器定位 + 缩进层级判断深度 |
| Quickstart | `in under N minutes`, `Prerequisites`, `What's next?` | 时间承诺 + 自检命令 + 验证预期句 + 预判式排错警告 |
| API Reference Method | `method(param: Type): ReturnType`, `⚠️ Since v...`, `Throws:` | 签名四要素 + 版本标签 + 错误树 + See Also 交叉引用 |
| Migration Guide | `v1.x → v2.x`, `Before/After`, `Deprecated → Removed` | 版本上下文 + Before/After 代码 + Deprecation Timeline 表格 |
| FAQ | `Q:` / `A:` 前缀, `Yes — but ...`, `in order:` | 分组标题 + 回答的限定条件 + 排错排序 + 性能基准标注 |
| Glossary | `as used within ...`, `See ...`, `Prefer this when ...` | 定义域声明 + 交叉引用 + 决策建议嵌入定义 |
| In-Page Navigation | `Docs > Guides > ...`, `On this page:`, `← Previous` / `Next →` | 面包屑位置感知 + 本页目录内容预览 + 前后页阅读引导 |
| Search Results | `Showing N results`, `Filter by section:`, `No luck? Try:` | 分区过滤器 + 结果卡片四层信息 + 替代查询建议 |
| Deprecation Notice | `⚠️ DEPRECATED`, `removed in v...`, `will NOT receive` | 严重级别 + 删除版本 + 替代链接 + 双按钮分流新老用户 |
| Troubleshooting | `Symptom` / `Most likely cause` / `Fix`, `Deep dive` | 三段式结构 + 症状精确化 + 因果链 + 设计决策追溯 |

**全局关键收获**：

1. **文档导航不是"读"而是"扫"**——大部分文档页面的第一条交互是扫描结构性标记（分区标签、面包屑、本页目录、弃用横幅），而非从第一行开始逐字阅读。
2. **版本号是你的导航锚点**——从侧边栏版本选择器到 API 方法的 `Since v2.0.0` 到弃用通知的 `removed in v2.0.0`，版本标签贯穿整个文档体系。读到任何页面，先确认它所述的是哪个版本。
3. **交叉引用是文档内的超链接网络**——FAQ 里的 `See ...`、API 参考的 `See Also`、术语表的交叉引用、Troubleshooting 的 Issue 编号——这些不是装饰，是文档网站隐形的信息架构。学会顺着交叉引用跳转，比从头读到尾高效得多。
4. **约束语言是最密集的信息载体**——`does not`、`will NOT`、`cannot`、`must`、`required`、`Prefer this when`、`expected` vs `regression`——这些词嵌在句子中但比标题更值得关注，因为它们定义了工具的边界和你不能做的事。
