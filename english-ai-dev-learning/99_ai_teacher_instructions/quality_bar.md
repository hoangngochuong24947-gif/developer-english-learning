# 质量门槛：Source Pack 文件审查标准

本文档定义每个场景 source pack 的必须满足的质量标准。既是写作检查清单，也是审查拦截闸门。

---

## 1. 通用标准（适用于所有 8 个文件）

- **中文元指令，英文内容**：教学设计、解释逻辑、检查清单全部用中文撰写。英文术语、短语、例句、chunk、pattern 保持英文原文。不要求统一翻译，也不要求中英对应解释——学习者高考英语 123 分，不需要你解释 "click" 是什么意思。
- **禁止孤立词汇表**：任何文件都不允许出现纯英文单词列表。英文必须嵌入 chunk（如 `dive into the codebase`）或 pattern（如 `To get started, ...`）中呈现。词汇始终在句法环境里出现。
- **真实开发者英语**：所有的英文例句、chunk、pattern 必须来源于真实的开发者场景——GitHub Issues、PR comments、README、CLI help、docs、changelogs、配置注释。禁止课本英语、禁止《新概念》句式、禁止"Hello, how are you?"。
- **拒绝初级假设**：学习者的高考英语 123 分是底线。不解释简单语法（时态、冠词、主谓一致），不标注音标，不拆分单词词根词缀（除非词缀本身对理解开发者术语有直接帮助，如 `re-` in `rebase`/`rerun`）。
- **杜绝口语/考试漂移**：所有内容必须聚焦于开发者英语场景。不出现口语会话练习、发音训练、考试技巧、话题作文、日常对话场景。一旦发现，整包退回。
- **文件自包含**：每个文件必须包含足够上下文，让另一个较弱的模型（如 flash）在仅阅读此文件和 `00_curriculum_brief/` 的前提下，能够继续生成同一场景的剩余内容，或为不同场景生成风格一致的对应文件。

---

## 2. 按文件类型的专项标准

**00_scope.md**
- 必须清晰定义场景边界：In scope（本场景覆盖的开发者英语子技能）和 Out of scope（明确排除的内容）
- 必须有具体可验证的 exit criteria：学习者完成本场景后能做什么，不能仍然是模糊的"理解""掌握"
- 必须标注 prerequisites / feeds_into / complements 三项交叉引用

**01_gemini_tutor_pack.md**
- 必须包含可执行的教学策略（如：先让学习者扫读 README 30 秒，再问"这个项目是做什么的"，而非直接翻译第一段）
- 必须包含 Gemini 应向学习者提出的具体问题清单（不少于 5 个引导性问题）
- 必须包含常见学习者困惑（struggles）及对应的 Gemini 回应策略，每条 struggle 配 1-2 句建议回应
- Understand / Memorize / Practice 三栏框架必须在指令中显式可见

**02_teach_skill_pack.md**
- 必须包含具体的 artifact 模板（如 HTML 课件结构、学习记录模板），并附带一个已填入内容的示例
- 必须与 01_gemini_tutor_pack.md 内容有明显差异——tutor pack 重对话引导，teach pack 重课件结构和持久化产出
- 必须包含课件生成时的素材使用规则（哪些来自 `07_source_examples.md`，哪些来自 `04_must_memorize.md`）

**03_first_principles.md**
- 必须回答"开发者为什么这样写？"而非"英语语法为什么这样？"
- 每条 first principle 必须搭配一个真实开发者场景的英文示例，示例来自本场景的 `07_source_examples.md` 或本场景的素材域
- 不出现主语谓语宾语等语法术语——替换为"信息优先级""动作归属""条件前置"等开发者视角的概念

**04_must_memorize.md**
- 必须分成 5 个类别：**terms**（术语）、**chunks**（词组搭配）、**sentence patterns**（句型模板）、**document labels**（文档标签/结构标记）、**warning/constraint phrases**（警告和限制表述）
- 每一条必须包含：中文解释（说明在什么场景下出现、为什么重要）+ 英文目标内容
- Chunks 和 patterns 中的变量部分（如 repo name, command name）用 `[PLACEHOLDER]` 标记
- 不允许出现单一英文单词 + 中文翻译的条目

**05_practice_tasks.md**
- 必须覆盖全部 5 种任务类型：**recognition**（识别任务）、**translation triage**（翻译分级决策）、**operational**（操作任务）、**short output**（短输出）、**reflection**（反思解释）
- 每种任务类型至少 2 道题
- 每道题必须有中文题干说明 + 英文素材/输入 + 参考答案或评判标准

**06_quiz_bank.md**
- 至少 10 道题。必须包含选择题 + 简答题，不允许全部是选择题
- 选择题的选项必须在长度和结构上相似（不能正确选项总是最长/最短）
- 必须有答案对照表（Answer Key），每题附带中文解释说明为什么正确答案是对的、错误选项为什么错
- 题目必须测试开发者英语能力，不是测试记忆力——允许查资料才能答对的题目优先

**07_source_examples.md**
- 每个示例必须简短、license-safe、自创（除非明确标注真实引用来源 URL）
- 必须覆盖多种 source type（如 README 片段、Issue 评论、CLI --help 输出、error message、changelog 条目、config 注释）
- 每个示例必须附中文注释：标注出处类型、教学用途、关键特征（如"注意这里的被动语态省略了 agent，是 developer docs 的典型特征"）

**08_translation_strategy.md**
- 必须覆盖 5 种翻译决策策略：**skim**（略读抓结构）、**deep-translate**（精读逐句理解）、**ignore**（安全忽略）、**structure-first**（先结构后内容）、**AI-assisted targeted translation**（AI 辅助定点翻译）
- 每种策略必须配本场景的真实片段示例，标注"遇到以下内容时，选择此策略是因为…"
- 不允许出现"根据上下文灵活选择"等模糊建议——给出具体的判断信号（如"当段落开头是 `Note:` 或 `⚠️` 时，先判断是 warning 还是 supplementary note 再决定翻译深度"）

---

## 3. 场景级标准

- **可独立教学**：每个场景的 source pack 必须让 Gemini 或 Teach skill 在不需要学习者重新定义学习目标的前提下，直接生成聚焦的课程内容。
- **学习可观测**：每个场景必须内置小型测试点，让学习者的进步可观察（如"30 秒扫读后能说出 Repo 用途"），而非"学完就学完了"。
- **不过拟合单一产品**：除非场景本身明确针对某一类产品（如 GitHub 场景自然聚焦 GitHub），否则 chunk、pattern、示例应覆盖同类工具的多种变体。例如 `02_ai_tools` 不能只截取 Cursor 的文档，必须覆盖多种 AI 工具的表述模式。
- **场景专有内容**：每个场景的英文 chunk、pattern、示例必须是该场景特有的，不同场景之间不允许复制粘贴。即使两个场景共用同一句型（如 `To get started, ...` 同时出现在 01 和 04），也必须各自从本场景的素材中提取真实用例，而非互拷。

---

## 4. 红旗规则（自动退回）

以下任一情况出现，整包退回，不进入逐文件审查：

- 纯单词列表（无 chunk/pattern 上下文）
- 语法术语解释（解释什么是"定语从句""现在完成时"）
- 初级英语假设（音标标注、词根拆分、简单句翻译练习）
- 口语/对话内容（场景对话、角色扮演、发音练习）
- 考试英语内容（选择题出现"choose the correct tense"类题目）
- 跨场景复制粘贴（两个场景的文件内容高度雷同）
- 缺少 Understand / Memorize / Practice 框架（在 tutor pack 和 teach pack 中）

---

## 5. ds v4pro 审查检查清单

每次 ds v4pro 审查 pass 时，逐项核对：

1. `04_must_memorize.md` 中 5 个类别（terms / chunks / sentence patterns / document labels / warning-constraint phrases）全部有内容，无空类别
2. `05_practice_tasks.md` 中 5 种任务类型全部覆盖，每种至少 2 题
3. `06_quiz_bank.md` 至少 10 题，有答案对照表，选择题选项长度相似
4. `07_source_examples.md` 至少 5 个带注释的示例，覆盖多种 source type
5. `08_translation_strategy.md` 5 种策略全部覆盖，每种配场景真实片段
6. `01_gemini_tutor_pack.md` 和 `02_teach_skill_pack.md` 中 Understand / Memorize / Practice 三栏框架显式可见
7. Gemini pack 和 Teach skill pack 内容有明显差异（非复制粘贴）
8. 全包无口语/考试英语漂移
