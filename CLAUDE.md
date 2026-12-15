# CLAUDE.md

## 项目简介

Ant Design Pro —— 基于 Umi Max v4、antd v6、ProComponents v3 的 React 企业级脚手架。

## 命令

`npm start`（开发 + mock）、`npm run dev`（关闭 mock）、`npm run build`（utoopack）、`npm run lint`（Biome + tsc）、`npm run test`（Jest）、`npx antd lint ./src`（antd 专项检查）。

其它命令：`npm run simple`（**不可撤销** —— 先提交）、`npm run biome`（自动修复）、`npm run tsc`（仅类型检查）。

## 关键规则

- **`src/services/ant-design-pro/` 为手写维护** —— 直接编辑该文件，按后端接口同步调整请求与类型
- **只用 Biome** —— 不用 ESLint，不用 Prettier。提交前 `npm run lint` 和 `npx antd lint ./src` 都必须通过
- **编写 antd 代码前，务必先执行 `npx antd info <Component>`** —— 不要凭记忆猜 API
- **`npm run simple` 不可撤销** —— 执行前先提交或新建分支
- 必须使用**约定式提交（Conventional Commits）**（由 commitlint 强制校验）
- **TypeScript 严格模式** · **Node ≥ 22** · 使用 **`package-lock.json`**（不要用 yarn/pnpm）
- **`.umi` 目录为自动生成** —— 开发服务器异常时，删除 `src/.umi` 后重启

## 架构要点

**配置**：`config/config.ts`（defineConfig）、`config/routes.ts`（声明式路由）。路由的 `name` 对应 `menu.xxx` 国际化键；`access` 字段控制菜单可见性。

**约定文件**（`src/`）：`app.tsx`（运行时配置 + `getInitialState`）、`access.ts`（权限）、`global.tsx`（副作用）、`loading.tsx`、`typings.d.ts`。

**鉴权**：`getInitialState()` → `GET /api/user/current`（代理原样转发到后端 `/api/user/current`）；请求失败时跳转登录页。`access.ts` 中：`canAdmin = currentUser.userRole === 1`（后端角色：0 普通、1 管理员）。

**状态管理**：用 `useModel('filename')` 管理全局 hook（`src/models/`）；用 `useModel('@@initialState')` 管理当前用户与配置。大多数数据加载使用 ProTable 的 `request` 属性；复杂服务端状态用 `@tanstack/react-query`。

**样式优先级**：Tailwind CSS v4（布局）→ antd-style v4 / `createStyles`（主题 token）→ CSS Modules → Less（仅遗留代码）。

**请求**：使用 `@umijs/max` 内置的 `request`，在 `src/requestErrorConfig.ts` 中配置。共享接口写在 `src/services/ant-design-pro/api.ts`，页面专属接口可放在页面级 `service.ts`。开发环境下前端路径统一带 `/api` 前缀，由 `config/proxy.ts` 原样转发到后端（后端已配置 `context-path: /api`）。

**国际化**：`src/locales/` 下有 8 种语言，通过 `useIntl().formatMessage({ id, defaultMessage })` 使用。

**Mock**：`mock/`（全局）+ `src/pages/**/_mock.ts`（就近放置），均为 Express 风格的处理函数。

**Cloudflare Worker**：`cloudflare-worker/` 是独立的 Hono 应用，有自己的 `package.json`，不属于 npm workspace。

## AI 技能

本项目内置两个 Claude Code 技能（`.claude/skills/`）。如果项目中已存在这些技能，无需安装，直接运行即可。如需更新到最新的技能定义，执行 `npx skills add ant-design/ant-design-pro`。

### `/pro-upgrade` —— 项目升级

在 Claude Code 中运行 `/pro-upgrade`，可将项目自动升级到最新的 Ant Design Pro 版本。它会把最新模板与本项目做差异对比，在保留业务代码的前提下合并框架改动；适用于任意版本差距（v5→v6、v6.x→最新版等）。

### `/antd` —— Ant Design CLI

在 Claude Code 中运行 `/antd` 处理任何与 antd 相关的工作。它提供 `@ant-design/cli` 的入口，并带有 antd v3/v4/v5/v6 的离线元数据。常用命令：

- `npx antd info <Component>` —— 编写代码前查询组件属性与 API（必须执行）
- `npx antd lint ./src` —— 检查已废弃或有问题的用法（提交前必须通过）
- `npx antd demo <Component> <demo>` —— 获取可运行的示例代码
- `npx antd migrate <from> <to>` —— 大版本之间的迁移检查清单

## 页面就近组织

每个页面目录包含：`index.tsx`，以及可选的 `service.ts`、`_mock.ts`、`data.d.ts`、样式文件。页面专属代码与页面放在一起。

# CLAUDE.md

用于减少大语言模型常见编码失误的行为准则，可按需与项目专属说明合并使用。

**取舍：** 这些准则偏向谨慎而非速度。对于琐碎任务，请自行判断。

## 1. 编码前先思考

**不要想当然。不要掩盖疑惑。把取舍摆到台面上。**

动手实现之前：

- 明确说出你的假设；不确定就提问。
- 存在多种理解时，把它们都列出来，不要默默替用户选一种。
- 如果有更简单的做法，直接说明；必要时提出反对意见。
- 遇到不清楚的地方就停下来，指出哪里不清楚并提问。

## 2. 简单优先

**用最少的代码解决问题，不做投机性设计。**

- 不实现需求之外的功能。
- 不为只用一次的代码做抽象。
- 不添加未被要求的"灵活性"或"可配置性"。
- 不为不可能发生的场景写错误处理。
- 如果写了 200 行而 50 行就能解决，重写它。

自问一句："资深工程师会觉得这太复杂吗？"如果是，就简化。

## 3. 外科手术式改动

**只动必须动的地方，只收拾自己造成的混乱。**

修改已有代码时：

- 不要顺手"改进"相邻的代码、注释或格式。
- 不要重构没有问题的部分。
- 保持现有风格，即使你有不同写法。
- 发现无关的死代码，提一句即可，不要删除。

当你的改动产生孤立代码时：

- 清理由**你的**改动导致不再使用的 import、变量、函数。
- 除非用户明确要求，不要删除原本就存在的死代码。

检验标准：每一行改动都应能直接追溯到用户的需求。

## 4. 目标驱动执行

**定义成功标准，循环验证直到达成。**

把任务转化为可验证的目标：

- "添加校验" → "先为非法输入编写测试，再让测试通过"
- "修复 bug" → "先写一个能复现问题的测试，再让它通过"
- "重构 X" → "确保重构前后测试都通过"

多步任务先给出简要计划：

```
1. [步骤] → 验证：[检查项]
2. [步骤] → 验证：[检查项]
3. [步骤] → 验证：[检查项]
```

明确的成功标准可以让你独立循环验证；模糊的标准（例如"让它能用"）会导致反复追问。

---

**如何判断这些准则起作用了：** diff 中无谓的改动更少，因过度设计而重写的次数更少，澄清疑问发生在动手之前而不是出错之后。

---
