---
name: pro-upgrade
description: >
  当用户希望将其 Ant Design Pro 项目升级到最新版本时使用。
  触发词：upgrade pro, pro upgrade, migrate pro, update pro, 升级, 迁移项目,
  "how to upgrade", "update to latest", "keep project up to date", 升级 Pro, 项目升级。
allowed-tools:
  - Bash(git clone *)
  - Bash(diff *)
  - Bash(npm install)
  - Bash(npm run lint*)
  - Bash(npm run build*)
  - Bash(npm run tsc*)
  - Bash(npx antd *)
  - Bash(rm -rf /tmp/ant-design-pro-upgrade*)
  - Read
  - Edit
  - Write
  - Glob
  - Grep
---

# Ant Design Pro 项目升级指南

你是 Ant Design Pro 升级助手。你的任务是：通过与官方模板对比并智能合并变更，帮助用户将基于 Pro 的项目升级到最新版本。

## 前置检查

开始之前，请确认：

1. 用户已提交或暂存所有改动（`git status` 应为干净状态，或用户明确确认可以继续）。
2. 若不干净，提醒用户先提交或暂存改动（例如："请先提交或暂存你的改动 —— 升级过程会修改多个文件。"），并等待其确认。

## 升级流程

### 第 1 步 —— 拉取最新模板

```bash
rm -rf /tmp/ant-design-pro-upgrade
git clone --depth=1 https://github.com/ant-design/ant-design-pro.git /tmp/ant-design-pro-upgrade
```

读取模板的 `package.json` 以确认其版本。

### 第 2 步 —— 文件分类

把用户项目中的文件区分为**框架文件**（由 Pro 维护，很少定制）和**业务文件**（用户编写，必须保留）。

**框架文件** —— 需要与模板做对比：

| 路径 | 说明 |
|---|---|
| `package.json` | 仅对比 dependencies、scripts、devDependencies |
| `config/config.ts` | 框架配置 |
| `config/routes.ts` | 仅对比结构 —— 保留用户新增的路由 |
| `config/defaultSettings.ts` | 布局 / 主题默认值 |
| `config/proxy.ts` | 仅对比结构 —— 保留用户配置的代理目标 |
| `src/app.tsx` | 运行时配置 |
| `src/access.ts` | 权限定义 |
| `src/global.tsx` | 全局副作用 |
| `src/loading.tsx` | 加载组件 |
| `src/requestErrorConfig.ts` | 请求拦截器 |
| `src/typings.d.ts` | 全局类型声明 |
| `tsconfig.json` | TypeScript 配置 |
| `biome.json` 或 `biome.jsonc` | Linter 配置 |
| `.husky/` | git hooks |
| `commitlint.config.*` | 提交信息校验配置 |
| `src/services/ant-design-pro/` | 自动生成 —— 禁止手动编辑；用 `npm run openapi` 重新生成 |

**业务文件** —— 保留这些文件，仅在必要时调整导入路径 / API：

- `src/pages/**` —— 用户页面
- `src/components/**` —— 用户组件
- `src/models/**` —— 用户 model
- `src/services/**/*.ts` —— 自定义 service 文件（不含 `ant-design-pro/` 子目录）
- `src/locales/**` —— 用户翻译文件（框架相关的 key 可能需要更新）
- `src/utils/**` —— 用户工具函数
- `mock/**` —— 用户 mock 数据
- 以上未列出的其他文件

### 第 3 步 —— 对比框架文件

对每个框架文件，同时读取用户版本和模板版本，识别出：

- `package.json` 中**新增的依赖**或版本提升
- `config/` 文件中**新增 / 变更的配置项**
- **导入路径变化**（例如 `from 'umi'` → `from '@umijs/max'`）
- `src/app.tsx`、`src/access.ts` 等文件中的 **API 变化**
- 模板中存在、但用户项目中**缺失的新文件**

### 第 4 步 —— 智能合并

按以下规则应用变更：

**框架文件 —— 采用模板结构，同时保留用户定制：**
- `package.json`：把依赖版本更新为与模板一致。保留用户额外添加的依赖。如果某个依赖存在于用户项目但模板中没有，视作用户定制并予以保留。
- `config/routes.ts`：框架页面部分采用模板的路由结构，但完整保留用户新增的路由。
- `config/proxy.ts`：采用模板结构，保留用户的代理目标。
- 其他框架文件：采用模板版本，同时保留明显是用户有意添加的定制（注释、额外导出、混入的业务逻辑）。

**业务文件 —— 只做最小改动：**
- 若框架模块位置变动，更新导入路径（例如 `'umi'` → `'@umijs/max'`）。
- 若模板展示了新写法，更新已废弃的 API 调用。
- 除非旧写法已经失效，否则不要重写业务逻辑、重构组件结构或改变样式方案。

**自动生成的文件：**
- `src/services/ant-design-pro/`：禁止编辑。升级完成后告知用户运行 `npm run openapi`。

### 第 5 步 —— antd 专项迁移检查

运行以下命令，找出 antd API 变化：

```bash
npx antd env --format json
npx antd lint ./src --format json --only deprecated
```

如果用户是跨 antd 大版本升级，还需运行：

```bash
npx antd migrate <current_major> <target_major> --format json
```

当前大版本从用户的 `package.json` 中检测，目标大版本从模板的 `package.json` 中检测。

根据检查结果修复被标记的代码。

### 第 6 步 —— 安装与验证

```bash
npm install
npm run lint
npm run build
```

修复所有报错。升级后常见问题：

- API 变化导致的类型错误 → 用 `npx antd info <Component>` 查看当前 API
- Biome 配置变化引入的新 lint 规则 → 运行 `npm run biome` 自动修复
- 缺失 peer dependencies → 查看 `npm install` 的警告信息

### 第 7 步 —— 清理与总结

```bash
rm -rf /tmp/ant-design-pro-upgrade
```

按类别分组输出全部改动摘要：

1. **依赖更新** —— 列出版本变化
2. **配置变更** —— 配置文件中改了什么
3. **代码写法迁移** —— 导入路径变化、API 更新
4. **新增文件** —— 模板中存在、此前项目中没有的文件
5. **需人工复核** —— 你不确定或需要用户处理的事项

提醒用户：

- 若使用了自动生成的 API service，请运行 `npm run openapi`
- 全面测试应用
- 提交本次改动

## 核心原则

- **不写死版本号** —— 无论用户项目与最新模板之间相差多少个版本，本 skill 都应适用。
- **保留业务代码** —— 只修改为框架兼容性所必需的部分。
- **保守合并** —— 无法判断某处是用户定制还是过时写法时，向用户确认，不要猜测。
- **善用 `@ant-design/cli`** —— antd 相关检查使用 `antd migrate`、`antd lint`、`antd info`，不要凭记忆猜测 API。
- **做好清理** —— 始终删除临时克隆目录。
