# 赞省 KudosSave 前端项目

## 项目结构

```
frontend/
├── packages/
│   ├── web/              # Web端应用
│   ├── mobile/           # 移动端应用（待开发）
│   ├── ui/               # 通用UI组件库（待开发）
│   └── shared/           # 共享工具和类型（待开发）
├── pnpm-workspace.yaml   # pnpm工作空间配置
└── package.json          # 根package.json
```

## 技术栈

- **包管理**: pnpm (工作空间模式)
- **构建工具**: Vite
- **前端框架**: React 19 + TypeScript
- **UI组件库**: Ant Design 5.x
- **样式框架**: Tailwind CSS 4.x
- **代码规范**: ESLint + TypeScript ESLint

## 快速开始

### 安装依赖
```bash
cd frontend
pnpm install
```

### 启动开发服务器
```bash
# 启动Web端
pnpm dev:web

# 或者进入具体项目目录
cd packages/web
pnpm dev
```

### 构建生产版本
```bash
pnpm build:web
```

### 代码检查
```bash
pnpm lint
```

## 开发指南

### Web端 (packages/web)

当前Web端已配置完成：
- ✅ React + TypeScript
- ✅ Vite 构建工具
- ✅ Ant Design UI组件库
- ✅ Tailwind CSS样式框架
- ✅ 基础项目结构和示例页面

### 特性展示

当前示例页面展示了：
1. **Ant Design组件**: Card、Button、Typography等
2. **Tailwind CSS样式**: 响应式布局、间距、颜色等
3. **TypeScript支持**: 完整的类型检查
4. **现代React**: 使用函数组件和Hooks

### 下一步开发计划

1. **创建UI组件库** (packages/ui)
   - 基于react-native-web的通用组件
   - 支持Web和移动端复用

2. **添加共享模块** (packages/shared)
   - 类型定义
   - 工具函数
   - API接口定义

3. **移动端应用** (packages/mobile)
   - 第一阶段：WebView方案
   - 第二阶段：React Native重构

## 工作空间管理

### 运行特定包的命令
```bash
# 在web包中运行命令
pnpm --filter @kudos-save/web <command>

# 在所有包中运行命令
pnpm -r <command>
```

### 添加依赖
```bash
# 给特定包添加依赖
pnpm --filter @kudos-save/web add <package>

# 给根目录添加开发依赖
pnpm add -D -w <package>
```

## 访问地址

开发服务器启动后访问: http://localhost:5173/

## 注意事项

1. 确保使用pnpm作为包管理器
2. 添加新包时需要在pnpm-workspace.yaml中配置
3. 各包之间可以通过包名引用依赖
4. 使用统一的TypeScript和ESLint配置
