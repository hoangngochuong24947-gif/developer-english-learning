---
description: 循环运行修复和验证，直到 pnpm check 全绿通过（在物理隔离的 Git Worktree 中运行）
argument-hint: <task_description>
---

# 🔄 自动化修复与验证循环 (Auto-Repair Loop)

本命令用于自动化修复指定的任务或问题。它通过在独立的 Git Worktree 中运行“Builder-Checker”对抗回路，确保修复过程不污染当前工作区，并进行严密的自动化验证，直到 `pnpm check` 全绿通过。

---

## 🛠️ 执行步骤

### 第 1 步：环境物理隔离
为避免并发冲突或污染当前工作区，强制在独立的 Git 临时工作区中运行本任务：
1. 运行以下 Bash 命令派生并进入临时工作区：
   ```bash
   git worktree add ../temp-repair-$ARGUMENT main
   cd ../temp-repair-$ARGUMENT
   ```

### 第 2 步：初始化持久化记忆状态 (`sync_state.json`)
在临时工作区根目录下创建状态文件，用于在多轮循环中追踪进度和诊断信息：
```json
{
  "status": "init",
  "last_check_time": "",
  "check_count": 0,
  "error_detail": "Initialized loop repair task.",
  "max_retries": 5
}
```

### 第 3 步：双智能体对抗回路与循环执行
进入修复与验证循环（最大循环次数：5 次）：

#### 🔄 循环体内步骤：
1. **Builder 阶段（定位与修复）**：
   - 读取当前 `sync_state.json` 中的 `error_detail` 和最新的错误日志。
   - 分析根因并修改代码。**注意：每次迭代仅聚焦于解决一个最可能的根因，避免扩大修改范围。**
2. **Checker 阶段（只读验证）**：
   - 在当前临时工作区中运行项目聚合检查命令：
     ```bash
     pnpm check # 包含编译、lint 和 test
     ```
   - 记录检查结果与完整的错误输出。

3. **判定与状态更新**：
   - **情况 A：验证失败 (`FAILED`)**
     - 更新 `sync_state.json`：递增 `check_count`，记录最新的错误日志到 `error_detail`。
     - 如果 `check_count` 达到 `max_retries` (5次)，或者连续多轮报错无减少趋势，触发**熔断协议**：停止循环，跳闸熔断，并将最终的错误日志和状态汇报给人类开发者。
     - 否则，继续下一次循环。
   - **情况 B：验证成功 (`ALL GREEN`)**
     - 更新 `sync_state.json` 的 `status` 为 `success`。
     - 终止循环，进入下一步。

---

## 🚦 刹车与终审门卡 (Human-in-the-Loop)

1. **若成功（ALL GREEN）**：
   - 向人类开发者展示已修复的变更（Diff）。
   - 等待人类开发者在命令行或 GUI 界面进行最终确认（Approve）。
   - **确认通过后**：
     1. 将代码合并回 `main` 分支。
     2. 运行以下命令清理临时工作区：
        ```bash
        cd -
        git worktree remove ../temp-repair-$ARGUMENT
        ```
2. **若熔断（FAILED）**：
   - 保持临时工作区原样，方便人类开发者直接进入 `../temp-repair-$ARGUMENT` 目录接管排查。

---

> 💡 **高级编排建议**
> 1. **权限隔离**：在编排配置中，可将 `Checker Agent` 配置为只读权限（不分配任何写入文件的 tool），确保验证的客观性。
> 2. **工作区绑定**：在 Codex 等高级编排面板（如 `agents.json`）中，为每个 Agent 配置相对路径的 `WorkingDirectory`（如 `./sandboxes/agent_1`），从物理工具链上直接剥夺它们互相交叉污染的权利。