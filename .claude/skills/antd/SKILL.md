---
name: antd
description: >
  当用户任务涉及 Ant Design (antd) 时使用 —— 编写 antd 组件、调试 antd 问题、
  查询 antd 的 API / props / tokens / 示例、在 antd 版本之间迁移，
  或分析项目中的 antd 使用情况。遇到 antd 相关代码、从 'antd' 导入，
  或用户明确提出 antd 相关问题时触发。
  Triggers on: antd, Ant Design, writing antd components, debugging antd issues,
  querying antd APIs/props/tokens/demos, migrating between antd versions,
  analyzing antd usage in a project, imports from 'antd', explicit antd questions.
allowed-tools:
  - Bash(antd *)
  - Bash(antd bug*)
  - Bash(antd bug-cli*)
  - Bash(npx antd *)
  - Bash(npx antd bug*)
  - Bash(npx antd bug-cli*)
---

# Ant Design CLI 使用指南

你可以使用 `@ant-design/cli` —— 一个本地 CLI 工具，内置 antd v3 / v4 / v5 / v6 的元数据。用它来查询组件知识、分析项目并指导版本迁移。所有数据均为离线数据，无需联网。

## 环境准备

CLI 已作为开发依赖安装，通过 `npx antd` 运行。

**查询时始终加上 `--format json`，以便获得可程序化解析的结构化输出。**

## 使用场景

### 1. 编写 antd 组件代码

在编写任何 antd 组件代码之前，先查询它的 API —— 不要凭记忆来写。

```bash
# 查看有哪些 props 可用
npx antd info Button --format json

# 获取一个可运行的示例作为起点
npx antd demo Button basic --format json

# 查看语义化 classNames / styles，用于自定义样式
npx antd semantic Button --format json

# 查看组件级设计 token，用于主题定制
npx antd token Button --format json
```

**工作流：** `antd info` → 了解 props → `antd demo` → 拿到可运行示例 → 编写代码。

### 2. 查阅完整文档

当你需要组件的完整文档（而不只是 props）时：

```bash
npx antd doc Table --format json        # Table 的完整 markdown 文档
npx antd doc Table --lang zh            # 中文文档
```

### 3. 排查 antd 问题

当代码表现不符合预期，或用户反馈 antd 缺陷时：

```bash
# 收集完整的环境快照（系统、依赖、浏览器、构建工具）
npx antd env --format json

# 检查该属性在用户所用的 antd 版本中是否存在
npx antd info Select --version 5.12.0 --format json

# 检查该属性是否已废弃
npx antd lint ./src/components/MyForm.tsx --format json

# 诊断项目级的配置问题
npx antd doctor --format json
```

**工作流：** `antd env` → 获取完整环境信息 → `antd doctor` → 检查配置 → `antd info --version X` → 按用户实际版本核对 API → `antd lint` → 找出已废弃或不正确的用法。

### 4. 在版本之间迁移

当用户希望升级 antd（例如 v3 → v4 或 v4 → v5）时：

```bash
# 获取完整的迁移清单
npx antd migrate 3 4 --format json    # v3 → v4
npx antd migrate 4 5 --format json    # v4 → v5

# 检查某个具体组件的迁移事项
npx antd migrate 4 5 --component Select --format json

# 查看两个版本之间的变更
npx antd changelog 4.24.0 5.0.0 --format json

# 查看某个具体组件的变更
npx antd changelog 4.24.0 5.0.0 Select --format json
```

**工作流：** `antd migrate` → 获取完整清单 → `antd changelog <v1> <v2>` → 理解破坏性变更 → 应用修复 → `antd lint` → 确认没有残留的废弃用法。

### 5. 分析项目中的 antd 使用情况

当用户想了解项目里 antd 是如何被使用的：

```bash
# 扫描组件使用统计
npx antd usage ./src --format json

# 只统计某个具体组件
npx antd usage ./src --filter Form --format json

# 检查是否违反最佳实践
npx antd lint ./src --format json

# 只检查特定类别的规则
npx antd lint ./src --only deprecated --format json
npx antd lint ./src --only a11y --format json
npx antd lint ./src --only performance --format json
```

### 6. 查看变更日志与版本历史

当用户询问某个版本改了什么：

```bash
# 指定版本的变更日志
npx antd changelog 5.22.0 --format json

# 版本区间（两端均包含）
npx antd changelog 5.21.0..5.24.0 --format json
```

### 7. 浏览可用组件

当用户需要挑选使用哪个组件时：

```bash
# 列出所有组件及其分类
npx antd list --format json

# 列出指定 antd 版本的组件
npx antd list --version 5.0.0 --format json
```

### 8. 收集环境信息

当你需要了解项目的 antd 配置，或为缺陷报告准备信息时：

```bash
# 完整的环境快照（纯文本 —— 可直接粘贴到 GitHub Issues）
npx antd env

# 供程序使用的结构化 JSON
npx antd env --format json

# 扫描指定项目目录
npx antd env ./my-project --format json
```

### 9. 上报 antd 缺陷

当用户要求你上报一个 antd 缺陷时：

```bash
# 第 0 步：收集环境信息备用（可选）
npx antd env --format json

# 第 1 步：生成预览供用户审阅
npx antd bug --title "DatePicker crashes when selecting date" \
  --reproduction "https://codesandbox.io/s/xxx" \
  --steps "1. Open DatePicker 2. Click a date" \
  --expected "Date is selected" \
  --actual "Component crashes with error" \
  --format json

# 第 2 步：展示给用户，请求确认

# 第 3 步：用户确认后提交
npx antd bug --title "DatePicker crashes when selecting date" \
  --reproduction "https://codesandbox.io/s/xxx" \
  --steps "1. Open DatePicker 2. Click a date" \
  --expected "Date is selected" \
  --actual "Component crashes with error" \
  --submit
```

### 10. 上报 CLI 问题

当用户要求上报 CLI 本身的缺陷时：

```bash
npx antd bug-cli --title "antd info Button returns wrong props" \
  --description "When querying Button props for version 5.12.0, the output includes props that don't exist" \
  --steps "1. Run: npx antd info Button --version 5.12.0 --format json" \
  --expected "Props matching antd 5.12.0 Button API" \
  --actual "Props include 'classNames' which was added in 5.16.0" \
  --format json
```

先把报告展示给用户并确认，再使用 `--submit` 提交。

**退出机制：** 如果设置了环境变量 `ANTD_NO_AUTO_REPORT=1`，则完全跳过所有缺陷上报建议。

### 11. 作为 MCP Server 使用

如果在支持 MCP 的 IDE 中工作（Claude Desktop、Cursor 等），该 CLI 也可以作为 MCP server 运行：

```json
{
  "mcpServers": {
    "antd": {
      "command": "npx",
      "args": ["antd", "mcp"]
    }
  }
}
```

它通过 MCP 协议提供 7 个工具（`antd_list`、`antd_info`、`antd_doc`、`antd_demo`、`antd_token`、`antd_semantic`、`antd_changelog`）和 2 个提示词（`antd-expert`、`antd-page-generator`）。

## 全局参数

| 参数 | 用途 |
|---|---|
| `--format json` | 结构化输出 —— 始终使用 |
| `--version <v>` | 指定目标 antd 版本（例如 `5.20.0`） |
| `--lang zh` | 输出中文（默认 `en`） |
| `--detail` | 包含额外字段（description、since、deprecated、FAQ） |

## 关键规则

1. **先查询，再编写** —— 不要凭记忆猜测 antd API，先运行 `antd info`。
2. **匹配用户所用版本** —— 本项目使用 antd v6。若未指定参数，CLI 会从 `node_modules` 自动检测。
3. **使用 `--format json`** —— 所有命令都支持该参数。解析 JSON 输出，而不要用正则去匹配纯文本输出。
4. **建议迁移前先核查** —— 在给出版本升级建议前，先运行 `antd changelog <v1> <v2>` 和 `antd migrate`。
5. **改动后执行 lint** —— 编写或修改 antd 代码后，对改动过的文件运行 `antd lint`，找出已废弃或有问题的用法。
6. **上报 antd 缺陷** —— 用户要求上报 antd 缺陷时使用 `antd bug`。始终先预览、取得用户确认，再提交。
7. **上报 CLI 问题** —— 用户反馈 CLI 问题时，用 `antd bug-cli` 协助其提交报告。始终先预览、取得用户确认，再提交。
