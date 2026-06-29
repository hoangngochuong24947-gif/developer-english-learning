# Developer English Learning Source Pack

This directory contains raw teaching source material for an AI-assisted English learning system focused on software development and AI-tool usage.

The learner has an exam-English foundation and wants to improve developer-English reading, simple English prompting, AI-tool understanding, and light listening. The curriculum is scenario-first, not traditional textbook-first.

## Current Structure

- `00_curriculum_brief/`: overall curriculum intent, learner profile, sequencing, and generation rules.
- `01_github_repository_reading/`: reading GitHub repositories, READMEs, issues, PRs, releases, and project structure.
- `02_ai_tools_plugins_skills/`: understanding AI tools, plugins, skills, agents, capabilities, constraints, and usage instructions.
- `03_cli_config_errors/`: understanding command-line help, configuration, warnings, errors, and troubleshooting messages.
- `04_documentation_navigation/`: navigating official docs, quickstarts, guides, API references, examples, and changelogs.
- `05_simple_english_prompting/`: writing short English prompts, search queries, issue comments, and tool instructions.
- `06_light_listening_for_dev_ai/`: light listening support for demos, walkthroughs, product videos, and AI-tool explanations.
- `90_assessments/`: cross-scenario diagnostics, review tasks, and milestone checks.
- `99_ai_teacher_instructions/`: global instructions for Gemini and Teach skill.

## Scenario File Contract

Each scenario folder should use the same source-pack files:

- `00_scope.md`
- `01_gemini_tutor_pack.md`
- `02_teach_skill_pack.md`
- `03_first_principles.md`
- `04_must_memorize.md`
- `05_practice_tasks.md`
- `06_quiz_bank.md`
- `07_source_examples.md`
- `08_translation_strategy.md`

## Teaching Frame

Every unit must use the three-column frame:

- `Understand`: the underlying logic and developer intent.
- `Memorize`: phrases, sentence patterns, vocabulary chunks, and document structures that must be recalled.
- `Practice`: realistic tasks and quizzes using developer-English materials.

## Primary AI Teachers

- Gemini: conversational guided learning, flow-state tutoring, logical explanation, and recall support.
- Teach skill: artifact-based teaching through HTML lessons, reference documents, quizzes, and learning records.

## Generation Workflow

Use a two-tier model workflow when generating the source pack:

- `ds v4pro`: top-level design, scenario template decisions, review gates, quality standards, and final consistency checks.
- `flash`: bulk file filling, quiz expansion, invented examples, practice-task drafting, and formatting normalization.

Escalate to `ds v4pro` only when a decision changes curriculum structure, learner model, scenario boundaries, or assessment standards. Routine content expansion belongs to `flash`.
