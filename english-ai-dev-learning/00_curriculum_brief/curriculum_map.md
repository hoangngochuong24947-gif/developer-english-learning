# Curriculum Map

## Scenario Sequence and Dependencies

```
00_curriculum_brief (本目录) ─── 全局参考
        │
        ├── 01_github_repository_reading ─── 入口场景，难度: ★★★☆☆
        │       └── 前置: 无（唯一硬依赖是能打开 GitHub 网页）
        │       └── 产出: 能快速阅读仓库 README/Issues/PRs/Releases
        │
        ├── 02_ai_tools_plugins_skills ─── 核心场景，难度: ★★★☆☆
        │       └── 前置: 01（已建立基本的开发者英语阅读习惯）
        │       └── 产出: 能理解 AI 工具的能力描述、限制说明、使用条件
        │
        ├── 03_cli_config_errors ─── 操作场景，难度: ★★☆☆☆
        │       └── 前置: 01（已能识别命令和参数结构）
        │       └── 产出: 能读懂 CLI 帮助、配置说明、报错信息
        │
        ├── 04_documentation_navigation ─── 导航场景，难度: ★★★★☆
        │       └── 前置: 01, 02（已能识别文档中的功能描述模式）
        │       └── 产出: 能快速定位文档板块、判断信息密度、选择性深读
        │
        ├── 05_simple_english_prompting ─── 输出场景，难度: ★★★☆☆
        │       └── 前置: 02, 03（已有 AI 工具和 CLI 的英语输入积累）
        │       └── 产出: 能写可用英文 Prompt、搜索查询、Issue 评论
        │
        └── 06_light_listening_for_dev_ai ─── 辅助场景，难度: ★★☆☆☆
                └── 前置: 02（已建立 AI 工具英语的听觉词汇基础）
                └── 产出: 能识别演示视频中的核心操作和工具名称
```

## Recommended Learning Path

### Path A: Linear (推荐首次学习者)

按 01 → 02 → 03 → 04 → 05 → 06 顺序，每周 2-3 个场景。

| 周次 | 场景 | 预计时长 | 重点 |
|------|------|---------|------|
| Week 1 | 01_github | 2-3 次, 每次 30min | 建立仓库阅读的结构感 |
| Week 2 | 02_ai_tools | 2-3 次, 每次 30min | AI 工具描述的模式识别 |
| Week 3 | 03_cli_config | 2 次, 每次 25min | 报错和配置的快速定位 |
| Week 4 | 04_docs_nav | 2-3 次, 每次 30min | 文档导航和选择性深读 |
| Week 5 | 05_prompting | 2-3 次, 每次 30min | 从阅读转向产出 |
| Week 6 | 06_listening | 2 次, 每次 20min | 建立听觉识别锚点 |

### Path B: Pain-Point First (推荐有明确痛点的学习者)

- 痛点: 看不懂 AI 工具说明 → 从 02 开始
- 痛点: 跑命令老报错看不懂 → 从 03 开始
- 痛点: 想写英文 Prompt 但不会 → 从 05 开始（但建议先完成 02）

### Path C: Light Touch (推荐时间紧张的学习者)

01 → 02 → 03 三个核心场景，形成"阅读→理解→操作"的最小闭环。

## Scenario Cross-Reference

每个场景在 00_scope.md 中标注：
- `prerequisites`: 前置场景
- `feeds_into`: 后续依赖此场景的场景
- `complements`: 可以同时进行的场景
- `reinforces`: 此场景强化的来自其他场景的技能

## Assessment Gates

| 评估节点 | 位置 | 触发时机 |
|----------|------|---------|
| Diagnostic Test | 90_assessments/diagnostic_test.md | 开始任何场景之前 |
| Milestone 1 | 90_assessments/milestone_1_repository_and_ai_tools.md | 完成 01 + 02 后 |
| Milestone 2 | 90_assessments/milestone_2_docs_cli_prompting.md | 完成 03 + 04 + 05 后 |
| Spaced Review | 90_assessments/spaced_review_plan.md | 各场景完成后按间隔复习 |

## Time Estimates Per Scenario File

| 活动类型 | 预计时长 |
|----------|---------|
| Gemini 对话学习（一个场景的核心内容） | 60-90 min |
| Teach skill 课件自学 | 30-45 min |
| 练习任务 | 30-60 min |
| 测验 | 15-20 min |
| 间隔复习 | 10-15 min × 3 次 |
| **每个场景总计** | **约 2.5-4 小时** |

## Scenario Difficulty Rationale

- **03_cli_config_errors (★★☆☆☆)**: CLI 英语高度公式化，模式最固定，适合建立信心。
- **06_light_listening (★★☆☆☆)**: 仅要求识别关键词和操作名，不要求完整理解。
- **01_github (★★★☆☆)**: 素材多样但结构清晰，README 有固定模式。
- **02_ai_tools (★★★☆☆)**: 描述性语言较多但上下文丰富。
- **05_prompting (★★★☆☆)**: 从输入转向输出，是认知跳跃但内容量不大。
- **04_docs_nav (★★★★☆)**: 文档结构差异大，需要更强的结构识别和导航判断力。
