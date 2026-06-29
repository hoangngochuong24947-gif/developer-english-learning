# Curriculum Mission

## Learner Profile

- **Exam foundation**: 高考英语 123, CET-6 压线过。能读懂大部分英文句子，但速度慢，对开发者英语材料的结构不敏感。
- **Current pain point**: 面对 GitHub README、AI 工具文档、CLI 报错、英文 Prompt 示例时，无法快速识别哪些是关键信息、哪些可以略读、哪些必须精确理解。
- **First-stage goal**: 开发者英语阅读 + 操作理解 + 简单英文 Prompt 输出 + 轻度听力识别。口语流利度不在当前范围内。
- **Learning context**: 自学为主，由 AI 教师（Gemini 对话 + Teach skill 课件）辅助。每次学习 20-40 分钟。

## Curriculum Philosophy

### Scenario-First, Not Skill-First

传统英语教学按"词汇→语法→阅读→听力→写作"组织。本课程按真实开发者场景组织：

1. 阅读 GitHub 仓库
2. 理解 AI 工具/插件/Skills
3. 阅读 CLI 帮助和报错
4. 导航技术文档
5. 写简单英文 Prompt
6. 听懂开发者 AI 相关视频/演示

词汇、语法、阅读策略、写作模板、听力识别全部嵌入场景内部，不单独成课。

### Understand → Memorize → Practice

每个教学单元使用固定的三栏框架：

- **Understand（理解逻辑）**: 这个场景下，开发者为什么这样写？这段文字的结构为什么是这样？背后的意图是什么？
- **Memorize（记忆语言模式）**: 哪些词组、句型、标签、警告语必须能瞬间识别？不是背单词表，而是记住可复用的 chunk 和 pattern。
- **Practice（实践练习）**: 用真实素材练习。识别任务、翻译分级任务、操作任务、短输出任务、自我解释任务。

### AI Teacher Architecture

两个 AI 教师角色分工：

| 角色 | Gemini Tutor | Teach Skill |
|------|-------------|-------------|
| 形式 | 对话式引导 | 课件/参考资料/测验生成 |
| 优势 | 心流状态、逻辑解释、回忆支持 | 持久化学习记录、结构化课件、可重复练习 |
| 输入 | tutor_pack.md | teach_skill_pack.md |
| 输出 | 对话 | HTML 课件、参考文档、测验、学习记录 |

### Content Language Policy

- **元指令、教学设计、解释逻辑** → 中文
- **英语术语、短语、例句、测验输入** → 保持英文原文
- **不**为中英文混杂感到不安——这是开发者日常的真实状态

## Scope Boundaries

**In scope (第一阶段)**:
- 开发者英语材料的快速结构识别
- 高频 chunk 和句型的内化记忆
- 操作类英语（命令、配置、报错）的精确理解
- 简单英文 Prompt/注释/Issue 的产出
- 开发者 AI 内容的轻度听力识别

**Out of scope (当前阶段明确排除)**:
- 口语流利度训练
- 自由英文写作
- 发音训练
- 考试英语技巧
- 学术英语
- 商务英语邮件

## Success Criteria

完成全部 6 个场景后，学习者应能：

1. 打开一个陌生 GitHub 仓库，在 2 分钟内识别其用途、结构、安装方式和主要入口
2. 阅读 AI 工具的 Skills/Plugins/Agents 描述，判断其功能、限制和使用条件
3. 面对 CLI 报错信息，定位关键错误类型和建议操作，不需要逐字翻译
4. 在官方文档中快速找到 Quickstart、API Reference 和示例代码的位置
5. 写出可用的英文 Prompt、搜索查询和 Issue 评论
6. 听懂开发者演示视频中的核心操作步骤和工具名称
