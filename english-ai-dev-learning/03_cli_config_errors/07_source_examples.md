# 07 源码示例注解：CLI 帮助 / 配置 / 错误消息场景

> 所有示例均为虚构，仅为学习目的编写，不涉及任何真实工具或开源项目。

---

## 示例 1：CLI --help 完整输出（虚构工具 "deploybot"）

**类型标签**：`CLI --help` / `命令行帮助`

```
$ deploybot --help

DeployBot — ship code from staging to production, safely.

Usage: deploybot <command> [options]

Commands:
  deploy      Push a release to the target environment
  rollback    Revert to the previous known-good deployment
  status      Show the current deployment state across environments
  configure   Set or update deployment targets and credentials
  validate    Dry-run the deployment pipeline without mutating anything

Deploy Options:
  --env <name>           Target environment: staging | canary | production
                         (default: staging)
  --tag <version>        Git tag or commit SHA to deploy  [DEPLOYBOT_TAG]
  --strategy <mode>      Rollout strategy: all-at-once | rolling | blue-green
                         (default: rolling)
  --healthcheck-url <url> Override the health-check endpoint for this deploy
  --timeout <seconds>    Max wait for health checks to pass (default: 300)
  --dry-run              Print the deployment plan without executing it
  --no-verify            Skip pre-deploy lint and test gates (NOT recommended)

Global Flags:
  --config <path>        Path to deploybot.yaml (default: ./deploybot.yaml)
  --log-level <level>    debug | info | warn | error (default: info)
  --no-color             Disable ANSI color output
  --json                 Output machine-readable JSON instead of formatted text
  -h, --help             Show this help message and exit
  -v, --version          Print version number

Environment Variables:
  DEPLOYBOT_TAG          Default Git ref to deploy (overridden by --tag)
  DEPLOYBOT_API_TOKEN    API token for the deployment backend  [REQUIRED]
  DEPLOYBOT_LOG_LEVEL    Log verbosity (default: info)
  DEPLOYBOT_TIMEOUT      Health-check timeout in seconds (default: 300)

Examples:
  # Deploy the latest staging build to canary with rolling strategy
  deploybot deploy --env canary --strategy rolling

  # Roll back production to the previous release
  deploybot rollback --env production

  # Preview what would be deployed without touching anything
  deploybot deploy --env staging --tag v2.1.0 --dry-run

  # Machine-readable status for CI pipelines
  deploybot status --json
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 工具一句话定位 | `ship code from staging to production, safely` | CLI 帮助的第一行通常是工具的一句话描述。`safely` 放在末尾是传递工具核心价值（安全部署）的惯用位置。 |
| 命令分组语义 | `deploy / rollback / status / configure / validate` | 五个命令覆盖了"部署、回滚、查看、配置、验证"五个操作维度——生产级 CLI 的标准命令矩阵。`validate` 作为只读预检命令，与 `deploy` 区分，是防御性设计。 |
| 选项分组 | `Deploy Options:` / `Global Flags:` | 把选项按作用域分组：`Deploy Options` 只对 deploy 子命令生效，`Global Flags` 对所有命令通用。两个分组各成一段，层次感清晰。 |
| 环境枚举 | `staging \| canary \| production` | `--env` 的合法值用管道符列出，顺序按风险递进排列（staging → canary → production）——这是部署工具的环境安全叙事。 |
| 策略模式选项 | `all-at-once \| rolling \| blue-green` | `--strategy` 枚举了三种部署策略，名称是 DevOps 标准术语。`rolling` 作为默认值是折中选择（比 all-at-once 慢但比 blue-green 简单）。 |
| NOT recommended 标记 | `--no-verify ... (NOT recommended)` | 对危险选项（跳过验证）用全大写 `(NOT recommended)` 警告——比 `use with caution` 更强硬。 |
| [REQUIRED] 标记 | `[REQUIRED]` | 环境变量节用大写方括号标出必须提供的项。`DEPLOYBOT_API_TOKEN` 是唯一必填项，其余都有默认值——降低入门门槛。 |
| 示例带注释 | `# Deploy the latest staging build to canary...` | 每个示例前用 shell 注释 (`#`) 解释这条命令做什么。`--help` 的示例节至少应包含 2-3 条场景不同的命令。 |

**关键收获**：生产级 CLI 帮助的结构：(1) 命令按操作维度（部署/回滚/查看/配置/验证）分组，(2) 选项按作用域（子命令专属 vs. 全局）分层，(3) 危险选项用 `NOT recommended` 而非温和的 `use with caution`，(4) 示例用注释标注意图，覆盖不同部署场景。

---

## 示例 2：错误消息序列 —— 从报错到修复

**类型标签**：`Error Sequence` / `CLI stderr + 交互`

```
$ deploybot deploy --env production --tag v2.1.0

[deploybot] Resolving deployment target...
[deploybot] Target: production / tag: v2.1.0
[deploybot] Running pre-deploy checks...

✗ Pre-deploy check FAILED — deployment blocked.

  Check:    lint-gate
  Status:   FAILED
  Severity: error (blocking)
  Message:  The lint pipeline returned exit code 1.
            Review the output below for details.

  ── lint output ─────────────────────────────────────────────
  src/api/handlers.go:142:29: undefined function `GetUserByToken`
  src/api/handlers.go:187:5:  variable `err` is assigned but never checked
  ────────────────────────────────────────────────────────────

  Resolution:
    1. Fix the lint errors in the files listed above.
    2. Commit and push the fixes to the release branch.
    3. Re-run `deploybot deploy --env production --tag v2.1.0`.

  To bypass this check (NOT recommended for production):
    deploybot deploy --env production --tag v2.1.0 --no-verify

  Docs: https://deploybot.dev/docs/gates#lint-gate

$ vim src/api/handlers.go
$ git add src/api/handlers.go
$ git commit -m "fix: resolve lint errors blocking production deploy"
$ git push origin release/v2.1.0

$ deploybot deploy --env production --tag v2.1.0

[deploybot] Resolving deployment target...
[deploybot] Target: production / tag: v2.1.0
[deploybot] Running pre-deploy checks...
[deploybot] ✓ lint-gate passed
[deploybot] ✓ security-scan passed
[deploybot] ✓ dependency-audit passed
[deploybot] Deploying to production [rolling strategy]...
[deploybot] Health checks: ✓✓✓ (3/3 instances healthy)
[deploybot] Deploy complete — v2.1.0 is live.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 进度前缀 | `[deploybot] Resolving...` / `[deploybot] Target: ...` | 带工具前缀的进度消息让用户在长日志中快速识别来源。`Resolving...` 用进行时表示正在进行中的操作。 |
| 失败标记 | `✗ Pre-deploy check FAILED — deployment blocked.` | 用 `✗` 符号+大写 `FAILED`+后果说明（`blocked`）三个信号叠加，确保用户不会错过关键失败信息。 |
| 结构化错误字段 | `Check: / Status: / Severity: / Message:` | 错误信息拆成四个字段：名称、状态、严重级别、详细信息。`Severity: error (blocking)` 用分级标签告诉用户这个错误是否致命。 |
| 具体行号定位 | `src/api/handlers.go:142:29: undefined function ...` | lint 输出给出精确的文件:行:列定位和错误类型——这是调试者的第一需求。`undefined function` 比 `error` 具体得多。 |
| 编号修复步骤 | `Resolution: 1. 2. 3.` | 用编号清单给出修复路径，每条是可执行的操作（`Fix → Commit → Re-run`）。最后一条直接给完整的重试命令。 |
| 绕过指令+警告 | `To bypass this check (NOT recommended for production):` | 提供绕过方案但带环境限制（`NOT recommended for production`）——给逃生通道但不鼓励滥用。 |
| 修复后重跑的 shell 操作 | `$ vim src/api/handlers.go` / `$ git commit` / `$ git push` | 记录了修复和重试的完整 shell 交互流。从报错到修复到成功部署，构成一个完整的故事弧。 |
| 成功递进信号 | `✓ lint-gate passed` / `✓ security-scan passed` / `✓✓✓ (3/3 instances healthy)` | 成功时的 `✓` 标记与前面的 `✗` 形成对比。3/3 的健康检查计数直观展示了滚动部署进度。 |

**关键收获**：优秀的错误消息 = 结构化字段（Check/Status/Severity/Message）+ 精确诊断信息（文件:行:列）+ 编号修复步骤（每条可执行）+ 危险选项带环境限制。完整的错误交互序列从崩溃到修复叙述了一个完整的故障排除故事。

---

## 示例 3：.env 文件（带详细英文注释）

**类型标签**：`.env file` / `环境变量配置`

```bash
# =============================================================================
# deploybot environment configuration
# =============================================================================
# This file is read by deploybot on startup.
# WARNING: Never commit this file to version control.
#          Add .env to your .gitignore immediately.
# =============================================================================

# ── REQUIRED ─────────────────────────────────────────────────────────────────
# API token for authenticating against the deployment backend.
# Generate one at: https://deploybot.dev/settings/tokens
# Token scopes needed: deploy:write, deploy:read, healthcheck:read
DEPLOYBOT_API_TOKEN=dbt_live_8a7b3c2d1e4f5a6b7c8d9e0f

# ── DEPLOYMENT TARGET ────────────────────────────────────────────────────────
# Default environment to deploy to.
# Valid values: staging | canary | production
# WARNING: Setting this to 'production' here means every `deploybot deploy`
#          without --env will go straight to prod. Consider leaving it
#          unset and always passing --env explicitly.
DEPLOYBOT_DEFAULT_ENV=staging

# ── TIMING ───────────────────────────────────────────────────────────────────
# Maximum seconds to wait for health checks after deployment.
# Range: 60–600. Default when unset: 300.
# Increase this if your application has a slow startup (e.g., ML model loading).
# Decrease to fail faster in CI where slow = broken.
DEPLOYBOT_TIMEOUT=300

# ── NOTIFICATIONS ────────────────────────────────────────────────────────────
# Slack webhook URL for deploy notifications. Leave empty to disable.
# Format: https://hooks.slack.com/services/T.../B.../...
DEPLOYBOT_SLACK_WEBHOOK=

# ── OPTIONAL: ROLLBACK SAFETY ────────────────────────────────────────────────
# Require manual confirmation before rolling back production.
# Strongly recommended. Set to "false" only if you have automated rollback
# triggers managed by your observability platform.
DEPLOYBOT_CONFIRM_ROLLBACK=true
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 安全头注释 | `WARNING: Never commit this file to version control.` | `.env` 文件的第一条注释必须是安全警告。`Never commit` 是强否定，比 `do not commit` 更坚决。`Add .env to your .gitignore immediately` 给出直接操作指令。 |
| 分区章标题 | `── REQUIRED ──` / `── DEPLOYMENT TARGET ──` | 用视觉分隔线+分类标签把变量分组，比无序排列更易读。分区逻辑是：必填 → 目标 → 时间 → 通知 → 安全。 |
| 变量用途+生成指引 | `Generate one at: https://deploybot.dev/settings/tokens` | 对于需要外部获取的值（API token），不仅说明用途，还给出获取入口 URL。`Token scopes needed:` 进一步列出所需权限范围。 |
| 风险预警 | `WARNING: Setting this to 'production' here means every ... deploy without --env will go straight to prod.` | 对高风险的默认值设置给出明确的场景化警告——告诉用户"如果你这么做会发生什么"，而非简单说"小心"。 |
| 范围约束 | `Range: 60–600. Default when unset: 300.` | 数值型配置同时给出范围、默认值、以及未设置时的行为（`when unset`）——三个数字构成完整的参数画像。 |
| 场景化调参建议 | `Increase this if your application has a slow startup (e.g., ML model loading). Decrease to fail faster in CI where slow = broken.` | 调参建议用具体场景（ML 模型加载慢、CI 中慢等于坏）来说明——比"根据实际情况调整"可操作得多。 |
| 格式约束 | `Format: https://hooks.slack.com/services/T.../B.../...` | 对需要外部 URL 的变量给出格式模板（`T.../B.../...` 暗示 Slack webhook 的分段结构），减少用户填错格式的概率。 |
| 强推荐语言 | `Strongly recommended.` | 对安全相关可选配置用 `Strongly recommended` 而非 `Recommended`——加了一个 `Strongly` 暗示"虽然不填也能跑，但不填你可能后悔"。 |

**关键收获**：`.env` 注释的五层信息密度：(1) 安全警告放在文件最顶部，(2) 分区标签用视觉分隔线组织变量，(3) 对高风险默认值给出"如果你这么做会发生什么"的场景化警告，(4) 数值型配置配齐范围+默认值+场景化调参建议，(5) URL 类变量给出格式模板。

---

## 示例 4：YAML 配置文件（带英文行内注释）

**类型标签**：`YAML Config` / `配置文件注释`

```yaml
# =============================================================================
# deploybot pipeline configuration                  schema version: 2
# =============================================================================
# This file defines the deployment pipeline for a single service.
# Place it at the repository root as deploybot.yaml.
# =============================================================================

# ── Service identity ─────────────────────────────────────────────────────────
service:
  name: api-gateway                # Must match the service name in your
                                   # infrastructure registry.
  tier: backend                    # frontend | backend | worker | cron
  runtime: go                      # Used to select the buildpack.

# ── Deployment environments ──────────────────────────────────────────────────
environments:
  staging:
    cluster: staging-us-east-1         # Lower-priority cluster.
    replicas: 2                        # Minimum: 2 for HA during deploys.
    auto_rollback: true                # Roll back if health checks fail.
    healthcheck_path: /healthz         # Must return 200 within timeout.
    max_surge: "25%"                   # Extra pods allowed during rolling update.

  canary:
    cluster: staging-us-east-1
    replicas: 1                        # Canary runs alongside staging.
    traffic_split: 5                   # % of traffic routed to canary.
    auto_rollback: true

  production:
    cluster: prod-us-east-1            # Primary production cluster.
    replicas: 6                        # Spread across 3 AZs (2 per AZ).
    auto_rollback: true
    healthcheck_path: /healthz
    max_surge: "25%"
    # WARNING: Do NOT lower replicas below 4 in production.
    #          Doing so removes multi-AZ redundancy.
    min_ready_seconds: 30              # Wait before marking pod as ready.
                                       # Prevents flapping during startup.

# ── Pre-deploy gates ─────────────────────────────────────────────────────────
gates:
  lint:
    enabled: true
    command: "make lint"               # Must exit 0 to pass.
  security_scan:
    enabled: true
    command: "trivy fs --severity HIGH,CRITICAL ."
    # allow_failure: true              # Uncomment to make this non-blocking.
  dependency_audit:
    enabled: false                     # Enable once you have a lockfile audit
                                       # set up in CI.

# ── Rollback behavior ────────────────────────────────────────────────────────
rollback:
  strategy: previous-tag               # previous-tag | pinned-tag | custom-script
  # pinned_tag: "v2.0.0"              # Only used when strategy = pinned-tag.
  confirm_before_rollback: true        # false = instant rollback on failure.
                                       #          Only safe for non-production.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| Schema 版本 | `schema version: 2` | 配置文件顶部标注 schema 版本号——当配置格式变化时，这个版本号是升级/迁移脚本的依据。版本号放在注释中而非键值对里，说明它由工具消费而非运行时读取。 |
| 字段约束 | `Must match the service name in your infrastructure registry.` | 行内注释不仅说明字段含义，还给出跨系统的一致性约束（`Must match ... registry`）。这种交叉引用注释在微服务配置中很常见。 |
| 枚举+分类 | `frontend \| backend \| worker \| cron` | 对枚举字段在注释中列出全部合法值。`tier` 的分类（前端/后端/工人/定时任务）反映了服务拓扑的典型分层。 |
| HA 设计约束 | `Minimum: 2 for HA during deploys.` | 最小值约束不仅给数字，还解释原因（`for HA during deploys`）——告诉用户"为什么至少 2 个"，让约束有理有据。 |
| 生产环境保护 | `WARNING: Do NOT lower replicas below 4 ... Doing so removes multi-AZ redundancy.` | 对生产环境的特定字段用大写 `WARNING` + `Do NOT` 强否定，并解释违反后果（`removes multi-AZ redundancy`）。生产环境的安全约束应在注释中明确标记。 |
| 注释掉的选项 | `# allow_failure: true` / `# Uncomment to make this non-blocking.` | 用注释掉的键+指引性说明来提供可选配置路径——用户只需去掉 `#` 即可启用，无需手动打字。 |
| 平台特定健康检查 | `healthcheck_path: /healthz  # Must return 200 within timeout.` | 健康检查路径的注释给出了行为契约（必须 200、在超时内）。`/healthz` 是 Kubernetes 生态的惯例路径名。 |
| 条件有效注释 | `# Only used when strategy = pinned-tag.` | 对仅在特定条件下生效的字段，注明激活条件——避免用户设了值却不生效的困惑。 |
| 安全限制+解释 | `false = instant rollback on failure. Only safe for non-production.` | 对布尔型安全选项，不仅给出 `false` 的行为，还用 `Only safe for non-production` 划定适用范围。 |

**关键收获**：生产级 YAML 配置注释的密度分层：(1) 字段约束注释（`Must match`、`Minimum: N`）给出可验证的条件，(2) 环境特定警告（`WARNING: Do NOT...`）用强否定+后果解释保护生产环境，(3) 注释掉的选项提供发现性（`Uncomment to enable...`），(4) 条件有效字段注明激活条件（`Only used when...`）。

---

## 示例 5：Stack Trace 节选（虚构 Python 部署工具）

**类型标签**：`Stack Trace` / `Python Traceback`

```
$ deploybot rollback --env production

[deploybot] Fetching previous deployment record...
[deploybot] Previous deployment: v2.0.3 (2025-06-28T14:22:10Z)
[deploybot] Initiating rollback...

Traceback (most recent call last):
  File "/usr/local/bin/deploybot", line 8, in <module>
    sys.exit(main())
             ~~~~^^
  File "/usr/local/lib/python3.12/site-packages/deploybot/cli.py", line 142, in main
    return dispatcher.dispatch(args)
           ~~~~~~~~~~~~~~~~~~~^^^^^^
  File "/usr/local/lib/python3.12/site-packages/deploybot/cli.py", line 89, in dispatch
    return handler.execute(cfg, args)
           ~~~~~~~~~~~~~~~~^^^^^^^^^^
  File "/usr/local/lib/python3.12/site-packages/deploybot/commands/rollback.py", line 56, in execute
    previous_deploy = self.backend.get_deployment(cfg, tag)
  File "/usr/local/lib/python3.12/site-packages/deploybot/backend/k8s.py", line 203, in get_deployment
    resp = self._session.get(url, timeout=cfg.timeout)
  File "/usr/local/lib/python3.12/site-packages/requests/sessions.py", line 602, in get
    return self.request("GET", url, **kwargs)
           ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^
  File "/usr/local/lib/python3.12/site-packages/requests/sessions.py", line 589, in request
    resp = self.send(prep, **send_kwargs)
  File "/usr/local/lib/python3.12/site-packages/requests/sessions.py", line 703, in send
    r = adapter.send(request, **kwargs)
  File "/usr/local/lib/python3.12/site-packages/requests/adapters.py", line 667, in send
    raise ConnectionError(err, request=request)
requests.exceptions.ConnectionError:
    HTTPSConnectionPool(host='k8s-api.prod.internal', port=443):
    Max retries exceeded with url: /apis/apps/v1/deployments/api-gateway
    (Caused by NewConnectionError(
        '<urllib3.connection.HTTPSConnection object at 0x7f8a1c004290>:
         Failed to establish a new connection:
         [Errno -2] Name or service not known'))

During handling of the above exception, another exception occurred:

deploybot.exceptions.BackendUnreachableError:
    Cannot reach the Kubernetes API server at 'k8s-api.prod.internal:443'.
    Verify that:
      - Your VPN connection is active (prod clusters require VPN).
      - The KUBECONFIG context matches the target environment.
      - The API server is not undergoing maintenance
        (check status at https://status.prod.internal).

    Original error: [Errno -2] Name or service not known
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 调用链追溯 | `File "cli.py", line 142, in main` → `cli.py", line 89, in dispatch` → `rollback.py", line 56` → `k8s.py", line 203` | Stack trace 从入口点（`main`）逐层向下追踪到实际出错的位置。每行的 `File` → `line` → `in function` 构成一条调用链记录。读 trace 时从下往上看，最底层的 frame 通常是根因。 |
| 异常链接 | `During handling of the above exception, another exception occurred:` | Python 的异常链机制：底层抛出 `ConnectionError`，上层捕获后包装成更语义化的 `BackendUnreachableError`。这句话是理解双层 trace 的关键标记。 |
| 底层错误细节 | `Name or service not known` | 系统级 DNS 解析失败的错误信息——`Name or service not known` 是 Linux `getaddrinfo` 的标准错误文本。这是诊断网络层故障的第一信号。 |
| `Max retries exceeded` | `Max retries exceeded with url: /apis/apps/v1/deployments/api-gateway` | `requests` 库的超时重试耗尽消息，附带了请求的 URL 路径。`Max retries exceeded` 暗示请求重试了多次才放弃，可能是间歇性网络问题。 |
| 包装异常结构 | `BackendUnreachableError: Cannot reach ...` | 上层异常包装了底层细节为面向用户的消息。`Cannot reach` 比原始的 `ConnectionError` 对运维人员更直观。 |
| Verify 清单 | `Verify that: - Your VPN connection is active ...` | 错误消息附带三段式排查清单（VPN、KUBECONFIG、维护状态），每条对应一个常见故障原因。注意每句用 `Your` / `The` 区分状态检查对象。 |
| Original error 保留 | `Original error: [Errno -2] Name or service not known` | 保留了底层原始错误，供高级用户定位。`Original error` 是 Python 异常链中 `__cause__` 的标准呈现。 |
| 隐式环境假设 | `prod clusters require VPN` | 错误消息透露了基础设施约束（生产集群需要 VPN）——这是运维文档隐含信息进入错误消息的典型例子。 |

**关键收获**：阅读 Python stack trace 的三步法：(1) 从最底层 frame 找到根因错误类型和消息（`ConnectionError` / `Name or service not known`），(2) 注意 `During handling...` 标记识别异常包装层，(3) 排查清单部分按"环境状态（VPN）→ 配置（KUBECONFIG）→ 服务状态（维护）"的逻辑递进检查。

---

## 示例 6：Troubleshooting 诊断输出（虚构工具 `deploybot doctor`）

**类型标签**：`Troubleshooting` / `诊断命令输出`

```
$ deploybot doctor

DeployBot Doctor — checking your deployment readiness.

──────────────────────────────────────────────────────────────────────

[1/6] Checking deploybot.yaml ............................... ✓ found
       Schema version 2 detected — compatible.

[2/6] Checking API token .................................... ✓ set
       Token prefix: dbt_live_**** — valid format.

[3/6] Checking network connectivity ......................... ✗ FAILED
       Could not reach https://api.deploybot.dev/health.
       Error: HTTPSConnectionPool — [Errno 110] Connection timed out.

       This usually means one of the following:
         a) Your machine is behind a firewall or proxy that blocks
            outbound HTTPS on port 443.
         b) Your DNS resolver cannot resolve api.deploybot.dev.
         c) deploybot.dev is experiencing an outage
            (check https://status.deploybot.dev for live status).

       Quick fixes to try:
         • Verify outbound HTTPS: curl -I https://api.deploybot.dev/health
         • Check DNS: nslookup api.deploybot.dev
         • If behind a proxy: export HTTPS_PROXY=http://proxy:8080
           then re-run `deploybot doctor`.

[4/6] Checking Kubernetes context ........................... ✓ set
       Context: gke_prod-us-east1_api-gateway-cluster
       Namespace: default

[5/6] Checking required CLI tools ........................... ✗ WARNING
       The following tools were not found on your PATH:
         - trivy (required by gate: security_scan)
         - helm  (required for template rendering)

       Install them to pass all pre-deploy gates:
         brew install trivy helm

[6/6] Checking recent deployment history .................... ✓ ok
       Last deploy: v2.1.0 → production (2 hours ago) — healthy.

──────────────────────────────────────────────────────────────────────

Result: 4 passed, 1 failed, 1 warning — not deploy-ready.

Fix the FAILED items above before deploying.
WARNING items will block deploys only if their associated gate is enabled.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 序数进度 | `[1/6]` / `[2/6]` | 诊断工具用 `[N/M]` 标记检查顺序和总数——给用户进度感，也能快速定位到具体检查项。 |
| 结果符号 | `✓ found` / `✓ set` / `✗ FAILED` / `✗ WARNING` | 三态结果标记：`✓` 通过、`✗ FAILED` 错误（阻塞）、`✗ WARNING` 警告（非阻塞但建议修复）。符号+文字双重编码。 |
| 敏感信息掩码 | `Token prefix: dbt_live_****` | 显示 token 时只暴露前缀，后半部分用 `****` 掩码——在不泄露敏感信息的前提下提供足够的验证线索（格式正确性）。 |
| 故障原因枚举 | `This usually means one of the following: a) ... b) ... c)` | 用字母列表枚举三种可能的故障原因，按概率排序（防火墙→DNS→服务宕机）。`usually means` 的措辞暗示这些是常见原因但不保证穷举。 |
| 可执行的诊断命令 | `curl -I https://api.deploybot.dev/health` / `nslookup api.deploybot.dev` | 每类故障原因配一条独立运行的诊断命令——用户可以直接复制到另一个终端执行。诊断工具不只是"发现问题"，更是"帮助验证假设"。 |
| 环境特定修复 | `If behind a proxy: export HTTPS_PROXY=...` | 对代理场景给出具体的环境变量设置命令——认识到不同用户的网络环境差异。 |
| 安装指引 | `brew install trivy helm` | 对缺失的工具给出 package manager 安装命令（`brew install`），假设了 macOS 环境——实际工具应覆盖多个平台。 |
| 最终总结 | `Result: 4 passed, 1 failed, 1 warning — not deploy-ready.` | 用数字总结+状态结论（`not deploy-ready`）告诉用户是否可以继续部署。`not deploy-ready` 比 `some checks failed` 更能直接指导下一步行动。 |
| WARNING 与 FAILED 的区别说明 | `WARNING items will block deploys only if their associated gate is enabled.` | 解释了 WARNING 的条件阻断逻辑——仅在关联的 gate 启用时才会阻止部署。这种条件性说明体现了工具语义的精确性。 |

**关键收获**：诊断工具的五个设计要素：(1) `[N/M]` 序数进度 + 三态符号标记（✓/✗ FAILED/✗ WARNING），(2) 故障原因按概率枚举（a→b→c），(3) 每条原因配独立的可执行诊断命令，(4) 敏感信息只显示前缀+掩码，(5) 最终给出二进制结论（deploy-ready 或 not deploy-ready）+ 条件性阻断说明。

---

## 示例 7：CLI 警告与弃用消息

**类型标签**：`Deprecation Warning` / `CLI stderr`

```
$ deploybot deploy --env staging --quick

╔══════════════════════════════════════════════════════════════════╗
║  DEPRECATION WARNING                                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  The --quick flag is deprecated and will be removed in v3.0.0.  ║
║                                                                  ║
║  What --quick did:                                               ║
║    Skipped pre-deploy gates (lint, security scan, dep audit).    ║
║                                                                  ║
║  Migration:                                                      ║
║    Replace `--quick` with:                                       ║
║      deploybot deploy --env staging --no-verify                  ║
║                                                                  ║
║  Timeline:                                                       ║
║    v2.5.0 (current)  — warning emitted, --quick still works     ║
║    v2.6.0            — warning becomes an error, deploy stops   ║
║    v3.0.0            — --quick removed entirely                 ║
║                                                                  ║
║  This deployment will proceed with --quick this time,            ║
║  but your CI scripts and muscle memory need updating soon.       ║
║                                                                  ║
║  Docs: https://deploybot.dev/docs/migration/drop-quick           ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝

[deploybot] Proceeding with deployment (--quick is active)...
[deploybot] WARNING: Pre-deploy gates are BYPASSED.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 视觉强调框 | `╔═══════════╗ ... ╚═══════════╝` | 弃用警告用 ASCII 外框凸显——比普通 `WARNING:` 前缀更显眼。这种视觉设计确保用户在大量输出中不会错过。 |
| 弃用原因说明 | `What --quick did: Skipped pre-deploy gates...` | 不仅说"这个 flag 要删了"，还回溯它原来做什么。让不知道 `--quick` 的用户理解影响面。 |
| 显式迁移路径 | `Migration: Replace --quick with: deploybot deploy --env staging --no-verify` | 给出直接可替换的命令——`Replace X with Y` 是最清晰的迁移指令格式。注意替换命令已展开为完整形式（含 `--env`）。 |
| 版本时间线 | `v2.5.0 (current) → v2.6.0 → v3.0.0` | 三阶段弃用时间线：当前（只警告）→ 下一版（警告变错误）→ 最终版（彻底删除）。每个阶段的行为都用现在时描述。 |
| 行为承诺 | `This deployment will proceed with --quick this time` | 明确告诉用户"这次还能跑"——降低用户立即中断操作的不安。`this time` 强调这是临时的容忍。 |
| 时间紧迫感 | `your CI scripts and muscle memory need updating soon` | `muscle memory` 暗示熟练用户依赖的命令即将失效——不仅提醒脚本，还提醒习惯。`soon` 是软时间压力。 |
| 文档链接 | `Docs: https://deploybot.dev/docs/migration/drop-quick` | 弃用警告附详细的迁移文档链接——警告只是入口，文档是完整指导。 |
| 运行时后果声明 | `WARNING: Pre-deploy gates are BYPASSED.` | 在跳过验证后立即发出后果声明——`BYPASSED` 全大写强调这不是正常路径。 |

**关键收获**：生产级弃用警告的必备要素：(1) 视觉强调框防止用户错过，(2) `What X did` + `Migration: Replace X with Y` 两步说清旧行为和新命令，(3) 三阶段版本时间线（warn → error → remove）给用户明确的迁移窗口，(4) 明确承诺当前行为（`will proceed this time`）+ 时间紧迫提醒。

---

## 示例 8：配置校验错误（结构化多行）

**类型标签**：`Config Validation Error` / `Schema Error`

```
$ deploybot validate

[deploybot] Validating deploybot.yaml...

deploybot.yaml — 3 issues found (1 error, 2 warnings).

┌─ ERROR ──────────────────────────────────────────────────────────┐
│                                                                    │
│  Line 14: environments.production.replicas is below the safe      │
│           minimum for the production tier.                        │
│                                                                    │
│  Your value:    2                                                 │
│  Required min:  4  (for multi-AZ redundancy in production)        │
│  Context:       environments.production                          │
│                                                                    │
│  Action:  Set replicas to at least 4, or add the following        │
│           to your deploybot.yaml to acknowledge the risk:         │
│                                                                    │
│             # deploybot: allow-reduced-replicas                   │
│             # Reason: <explain why this is acceptable>            │
│                                                                    │
│  Ref: https://deploybot.dev/docs/configuration#replicas-ha        │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘

┌─ WARNING ────────────────────────────────────────────────────────┐
│  Line 8: environments.staging.cluster is 'staging-us-east-1'     │
│          — same as canary. Consider using a separate cluster     │
│          for canary to isolate blast radius.                     │
└───────────────────────────────────────────────────────────────────┘

┌─ WARNING ────────────────────────────────────────────────────────┐
│  Line 18: environments.production.min_ready_seconds is not set.  │
│          Defaulting to 0 — pods may receive traffic before       │
│          they are fully ready. Set to ≥ 10 to prevent 5xx        │
│          errors during rolling deploys.                          │
└───────────────────────────────────────────────────────────────────┘

Result: Config is INVALID. Fix the ERROR above before deploying.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 问题计数总览 | `3 issues found (1 error, 2 warnings)` | 在详细输出前先给出统计摘要——用户能立刻判断严重程度。`error` vs `warning` 的分级让用户知道是否能侥幸跳过。 |
| 行级精确定位 | `Line 14: environments.production.replicas` | 每个问题都指出了精确的行号和完整配置路径——`environments.production.replicas` 是 YAML 嵌套键的标准点号表示法。 |
| 值 vs 约束对比 | `Your value: 2` / `Required min: 4` | 把你的值和系统要求并列显示——用户无需来回翻找。`Your value` 和 `Required min` 的标签配对是约束违反展示的标准模式。 |
| 约束理由 | `(for multi-AZ redundancy in production)` | 括号里解释了"为什么至少 4 个"——把约束从 arbitrary rule 变成合理的工程决策。 |
| 风险确认机制 | `add the following ... to acknowledge the risk:` | 允许用户有意识地绕过约束（添加显式注释声明），而非让用户关掉校验。`acknowledge the risk` 是审计合规的措辞。 |
| 配置反模式警告 | `same as canary ... Consider using a separate cluster for canary to isolate blast radius.` | WARNING 级别没有强阻，但用 `Consider` + 理由（`isolate blast radius`）引导用户改进。`blast radius` 是 SRE 术语——爆炸半径，指故障影响面。 |
| 缺失字段默认行为 | `Defaulting to 0 — pods may receive traffic before they are fully ready.` | 对未设字段，不仅说默认值，还说明默认行为在运行时的后果（`pods may receive traffic before ready`）。`5xx errors during rolling deploys` 是具体的故障模式指向。 |
| 安全值建议 | `Set to ≥ 10 to prevent 5xx errors...` | 给出精确的推荐值（≥10）+ 要防止的具体问题（5xx 错误）。比 `increase this value` 具体得多。 |
| INVALID 结论 | `Result: Config is INVALID. Fix the ERROR above before deploying.` | 用大写 `INVALID` 给出二进制结论，并明确下一步（`Fix the ERROR above before deploying`）——不给模糊空间。 |

**关键收获**：配置校验错误的三层结构：(1) 统计摘要（`N issues: E errors, W warnings`）先给全局判断，(2) 每个问题包含精确行号+路径+你的值 vs 所需值的对比+约束理由，(3) ERROR 给出修复或风险确认两种路径，WARNING 给出后果（`may receive traffic before ready`）+ 具体推荐值。

---

## 示例 9：多行日志消息（不同严重级别）

**类型标签**：`Log Messages` / `分级日志输出`

```
[2025-06-29T09:14:32.041Z]  INFO deploybot::bootstrap  deploybot v2.5.0 starting up
[2025-06-29T09:14:32.042Z]  INFO deploybot::bootstrap  config loaded: deploybot.yaml (schema v2)
[2025-06-29T09:14:32.045Z]  INFO deploybot::bootstrap  auth backend: api.deploybot.dev
[2025-06-29T09:14:32.047Z]  INFO deploybot::gate::lint        lint gate registered (command: make lint)
[2025-06-29T09:14:32.048Z]  INFO deploybot::gate::security    security gate registered (command: trivy fs --severity HIGH,CRITICAL .)
[2025-06-29T09:14:32.049Z]  INFO deploybot::gate::dep_audit   dependency audit gate registered (command: npm audit --production)
[2025-06-29T09:14:32.050Z]  INFO deploybot::runtime           deployment target: production / tag: v2.1.0
[2025-06-29T09:14:32.050Z]  INFO deploybot::runtime           rollout strategy: rolling (max surge: 25%)
[2025-06-29T09:14:32.051Z]  INFO deploybot::gate              executing pre-deploy gates (3 enabled)...
[2025-06-29T09:14:35.122Z]  INFO deploybot::gate::lint        gate lint: PASSED (2.1s)
[2025-06-29T09:14:38.907Z]  INFO deploybot::gate::security    gate security: PASSED (3.8s)
[2025-06-29T09:14:42.331Z] WARN  deploybot::gate::dep_audit   gate dep_audit: PASSED with 2 low-severity advisories (3.4s)
[2025-06-29T09:14:42.332Z] WARN  deploybot::gate::dep_audit     |-- GHSA-xxxx-1234: protobufjs <=1.1.3: ReDoS via nested proto definitions (fixed in 1.1.4)
[2025-06-29T09:14:42.332Z] WARN  deploybot::gate::dep_audit     |-- GHSA-yyyy-5678: y18n <=5.0.7: prototype pollution in locale handling (fixed in 5.0.8)
[2025-06-29T09:14:42.332Z] WARN  deploybot::gate::dep_audit   gate dep_audit: deploy proceeds — advisories are low severity, gate threshold is: HIGH
[2025-06-29T09:14:42.333Z]  INFO deploybot::gate              all gates passed — proceeding to deploy phase
[2025-06-29T09:14:42.334Z]  INFO deploybot::deploy::k8s       updating deployment api-gateway (namespace: default)...
[2025-06-29T09:14:45.117Z]  INFO deploybot::deploy::k8s       rolling update in progress (1 of 6 pods updated)...
[2025-06-29T09:14:52.228Z]  INFO deploybot::deploy::k8s       rolling update in progress (3 of 6 pods updated)...
[2025-06-29T09:15:01.441Z]  INFO deploybot::deploy::k8s       rolling update in progress (6 of 6 pods updated)...
[2025-06-29T09:15:04.772Z]  INFO deploybot::healthcheck       health checks: 6/6 instances healthy
[2025-06-29T09:15:04.772Z]  INFO deploybot::deploy            deploy complete — v2.1.0 is now serving production traffic
[2025-06-29T09:15:04.773Z]  INFO deploybot::deploy            total elapsed: 32.7s
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 结构化日志格式 | `[ISO 8601 timestamp]  LEVEL  module::submodule  message` | 每条日志包含时间戳、严重级别、模块路径和消息。`module::submodule` 的 Rust 风格路径分隔符是结构化日志的签名——让 `grep` 按模块过滤成为可能。 |
| 启动顺序信号 | `bootstrap` → `gate::*` → `runtime` | 启动日志的模块切换暗示了初始化顺序：加载配置→注册门禁→确定目标。读日志时追踪 module 字段可以重建执行流程。 |
| 门禁结果+耗时 | `gate lint: PASSED (2.1s)` | 每个门禁结果后附括号内的执行时间——`(2.1s)` 是性能排查的关键数据点。 |
| WARN 级别使用 | `WARN gate dep_audit: PASSED with 2 low-severity advisories` | `WARN` 表示"不阻止部署但有需要注意的事项"。`PASSED with N advisories` 是假阳性式通过——门禁过了，但带附加条件。 |
| 缩进子消息 | `  \|-- GHSA-xxxx-1234: protobufjs <=1.1.3: ReDoS...` | 用缩进+`\|--` 表示从属于上一条 WARN 的子细节——在日志系统中，子消息通过模块名和缩进建立层级关系。 |
| 安全公告引用格式 | `GHSA-xxxx-1234: package <=version: description (fixed in version)` | GitHub Security Advisory 的日志标准格式：`GHSA-ID: 包名 受影响版本: 描述 (fixed in 修复版本)`。这是依赖审计日志的行业模板。 |
| 阈值判断 | `gate threshold is: HIGH` | 解释了为什么低严重性公告没阻止部署——门禁阈值是 `HIGH`，而这些是 `low`。`threshold is` 明确划定了触发线。 |
| 进度更新模式 | `rolling update in progress (1 of 6 pods updated)...` | 滚动更新的进度消息用 `N of M` 格式。注意这 4 条消息的模块路径不变但时间戳递增——形成了一个可追踪的进度序列。 |
| 完成摘要 | `deploy complete — v2.1.0 is now serving production traffic` / `total elapsed: 32.7s` | 最终两条日志给出了部署结果（`now serving production traffic`）和总耗时（`total elapsed`）——这两条是自动化监控通常 grep 的端点信号。 |

**关键收获**：阅读结构化日志的三个维度：(1) 模块路径（`module::submodule`）重建执行骨架——追踪模块切换即追踪流程，(2) 级别（`INFO/WARN/ERROR`）+ 括号耗时判断性能瓶颈，(3) 子消息的缩进层级建立消息之间的父子关系，`threshold is` 类字段解释自动化决策逻辑。

---

## 示例 10：环境变量自检脚本输出（虚构 `.env` 检查工具）

**类型标签**：`Diagnostic Script` / `env-checker 输出`

```
$ deploybot env-check

deploybot v2.5.0 — Environment Check
───────────────────────────────────────────────────────

Reading from: ./.env (12 variables loaded)
Schema:        deploybot-env-schema v1

┌─ MISSING (required) ──────────────────────────────────┐
│                                                         │
│  DEPLOYBOT_API_TOKEN                                   │
│    Status:   NOT SET                                   │
│    Required: yes                                       │
│    Purpose:  Authenticates deploybot against the       │
│              deployment backend API.                   │
│    Get one:  https://deploybot.dev/settings/tokens     │
│    Impact:   deploybot will refuse to start.           │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─ TYPE MISMATCH ────────────────────────────────────────┐
│                                                         │
│  DEPLOYBOT_TIMEOUT                                     │
│    Status:   SET (current value: "high")                │
│    Expected: integer in range 60–600                    │
│    Got:      non-numeric string "high"                  │
│    Fix:      Replace with a number, e.g. 300            │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─ UNRECOGNIZED ─────────────────────────────────────────┐
│                                                         │
│  DEPLOYBOT_SLACK_WEBHOOK_URL                           │
│    Status:   SET                                        │
│    Note:     This variable is not recognized.           │
│              Did you mean DEPLOYBOT_SLACK_WEBHOOK?      │
│                                                         │
│  DEPLOYBOT_CANARY_PERCENT                              │
│    Status:   SET                                        │
│    Note:     This variable was removed in v2.4.0.       │
│              Use deploybot.yaml → environments.canary   │
│              → traffic_split instead.                   │
│              Docs: https://deploybot.dev/docs/migration │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─ WARNING: INSECURE VALUE ──────────────────────────────┐
│                                                         │
│  DEPLOYBOT_LOG_LEVEL                                   │
│    Status:   SET (current value: "debug")               │
│    Warning:  debug-level logging may expose sensitive   │
│              data (API tokens, request bodies) in log   │
│              output.                                    │
│    Advice:   Use debug only for local troubleshooting.  │
│              Never run debug in CI or production.       │
│                                                         │
└─────────────────────────────────────────────────────────┘

───────────────────────────────────────────────────────
Result: 1 missing, 1 type error, 2 unrecognized, 1 warning.

deploybot is NOT ready to run.
Fix MISSING and TYPE MISMATCH items, then re-run `deploybot env-check`.
```

### 中文注解

| 标注点 | 原文片段 | 说明 |
|--------|----------|------|
| 来源声明 | `Reading from: ./.env (12 variables loaded)` / `Schema: deploybot-env-schema v1` | 开头说明读取了哪个文件、加载了多少变量、用了哪个 schema 版本——为后续诊断提供上下文基准。 |
| 分类卡片 | `MISSING (required)` / `TYPE MISMATCH` / `UNRECOGNIZED` / `WARNING: INSECURE VALUE` | 四个卡片按严重度从高到低排列：缺失→类型错误→不认识→安全风险。每个卡片用视觉框隔离，便于单独处理。 |
| 必填项影响声明 | `Impact: deploybot will refuse to start.` | 对必填缺失项，不仅标记 `NOT SET`，还告知结果（`will refuse to start`）——用户不需要猜测缺失必填项的后果。 |
| 类型匹配诊断 | `Expected: integer in range 60–600` / `Got: non-numeric string "high"` | 用 `Expected` vs `Got` 对比格式——把期望类型和实际值并列。`"high"` 放在引号中强调这是一个字符串字面量。 |
| 拼写建议 | `Did you mean DEPLOYBOT_SLACK_WEBHOOK?` | `Did you mean ...?` 是类编辑距离纠错的经典措辞——比对变量名与已知 schema，给出最接近的合法变量名。 |
| 已移除变量迁移指引 | `This variable was removed in v2.4.0. Use deploybot.yaml → ... → traffic_split instead.` | 对历史残留变量，不仅告知已删除，还给出新位置（用 `→` 箭头指路）+ 迁移文档链接。链条完整。 |
| 日志级别安全警告 | `debug-level logging may expose sensitive data (API tokens, request bodies) in log output.` | 对安全敏感选项，在 WARNING 卡片中列出具体可能泄露的数据类型（`API tokens, request bodies`）——把模糊的安全风险具体化为可审计的项目。 |
| 环境适用建议 | `Use debug only for local troubleshooting. Never run debug in CI or production.` | 用 `only` 限定合法场景（`local troubleshooting`），用 `Never` 禁止非法场景（`CI or production`）——`only/Never` 的对比结构是安全建议的经典句式。 |
| 最终操作指令 | `Fix MISSING and TYPE MISMATCH items, then re-run ...` | 结论不仅说"有问题"，还精确指明了需要优先修复的类别（`MISSING and TYPE MISMATCH`），然后给出重新校验的命令。 |

**关键收获**：环境变量检查工具的输出结构：(1) 分类卡片按严重度递进（missing → type mismatch → unrecognized → insecure），(2) 每类问题用 `Expected vs Got`、`Did you mean?`、`Impact:` 等字段做精确诊断，(3) 对已删除变量用 `→` 箭头给出新位置的迁移路径，(4) 安全性 WARNING 将模糊风险具体为可审计的数据类型（`API tokens, request bodies`）。

---

## 总结

这 10 个示例覆盖了 CLI 帮助 / 配置 / 错误消息场景中最常见的英文技术文本类型。核心阅读和写作要点：

| 文档类型 | 核心信号词/模式 | 重点关注 |
|----------|-----------------|----------|
| CLI --help | `Usage:`, `Commands:`, `--flag`, `(default: ...)`, `[REQUIRED]`, `NOT recommended` | 命令维度分组 + 选项作用域分层 + 环境变量映射 + 示例命令覆盖多场景 |
| Error Message (structured) | `✗ FAILED`, `Cause:`, `Constraint:`, `Suggestions:`, `Resolution: 1. 2. 3.` | 结构化字段 + 数值对比（Yours vs Required）+ 可执行修复步骤 + 绕过指令带环境限制 |
| .env file | `WARNING: Never commit`, `── SECTION ──`, `Range: X–Y`, `Format: ...` | 安全警告置顶 + 分区标签 + 高风险默认值场景化警告 + URL 格式模板 |
| YAML Config | `schema version:`, `Must match ...`, `WARNING: Do NOT ...`, `Only used when ...` | Schema 版本标注 + 跨系统一致性约束 + 生产环境强否定警告 + 条件有效字段激活说明 |
| Stack Trace | `Traceback (most recent call last)`, `During handling...`, `ConnectionError`, `Max retries exceeded` | 从下往上读 + 异常链标记识别包装层 + 底层错误语义（`Name or service not known` = DNS 故障） |
| Troubleshooting (doctor) | `[N/M]`, `✓ / ✗ FAILED / ✗ WARNING`, `This usually means: a)...b)...c)` | 序数进度条 + 三态结果标记 + 故障原因概率枚举 + 每类配可执行诊断命令 |
| Deprecation Warning | `DEPRECATION WARNING`, `What X did`, `Migration: Replace X with Y`, `Timeline: vA → vB → vC` | 视觉强调框 + 迁移命令展开 + 三阶段版本时间线 + `will proceed this time` 行为承诺 |
| Config Validation | `N issues found (E errors, W warnings)`, `Line N: path.to.key`, `Your value / Required min`, `acknowledge the risk` | 统计摘要 + 行级路径定位 + 值 vs 约束对比 + 风险确认绕过机制 |
| Structured Logs | `[timestamp] LEVEL module::submodule`, `PASSED (N.Ns)`, `\|--`, `threshold is: HIGH` | 模块路径追踪执行骨架 + 括号耗时定位瓶颈 + 缩进子消息建立父子关系 + 阈值字段解释自动化决策 |
| Env Checker | `MISSING (required)`, `TYPE MISMATCH`, `UNRECOGNIZED`, `INSECURE VALUE`, `Expected vs Got`, `Did you mean?` | 分类卡片严重度递进 + 精确诊断对比 + 已删除变量迁移路径 + 安全风险具体化 |
