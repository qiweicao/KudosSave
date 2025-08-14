# KudosSave 后端和前端集成演示

## 🚀 快速启动指南

### 后端启动

1. **激活 Python 环境**（需要手动执行）：
```bash
conda activate kudos-save-backend
```

2. **安装依赖**（需要手动执行）：
```bash
cd backend
conda install fastapi uvicorn pydantic python-multipart
conda install -c conda-forge python-jose passlib python-dotenv
```

3. **启动后端服务**（需要手动执行）：
```bash
python main.py
```

后端将在 `http://127.0.0.1:8000` 启动，你可以访问：
- API 文档: http://127.0.0.1:8000/docs
- 健康检查: http://127.0.0.1:8000/health

### 前端启动

前端可以直接启动（已在 web 目录）：

```bash
# 在 frontend/packages/web 目录下
pnpm dev
```

前端将在 `http://localhost:5173` 启动。

## 📋 API 接口演示

### 1. 聊天对象管理
- `GET /api/chat-bots` - 获取所有聊天对象
- `POST /api/chat-bots` - 创建新的聊天对象
- `DELETE /api/chat-bots/{id}` - 删除聊天对象

### 2. 消息交互
- `GET /api/chat-bots/{id}/messages` - 获取聊天历史
- `POST /api/chat-bots/{id}/messages` - 发送消息

### 3. 交易记录
- `GET /api/transactions` - 获取所有交易记录
- `POST /api/transactions` - 创建交易记录

### 4. 统计分析
- `GET /api/statistics/summary` - 获取统计摘要

## 🎯 功能演示

### 前端功能
1. **聊天助手管理** - 创建、查看、删除聊天助手
2. **实时聊天** - 与 AI 助手对话，自动识别和记录交易
3. **统计面板** - 查看支出、节省、净节省等统计数据

### 后端功能
1. **CORS 配置** - 支持前端跨域请求
2. **数据模型** - 完整的 Pydantic 模型定义
3. **智能解析** - 简单的消息解析和交易提取
4. **内存存储** - 临时数据存储（可替换为数据库）

## 💡 使用示例

### 1. 创建聊天助手
在前端的"聊天助手"标签页点击"创建新助手"

### 2. 开始对话
选择助手后，尝试发送以下消息：
- "我今天花了30元买咖啡"
- "我省了50元没买那件衣服"
- "午餐花了25元"

### 3. 查看统计
切换到"统计分析"标签查看自动生成的财务统计

## 🔧 技术实现

### 后端特点
- **FastAPI** - 现代 Python Web 框架
- **Pydantic** - 数据验证和序列化
- **CORS 支持** - 允许前端跨域访问
- **自动文档** - Swagger UI 自动生成 API 文档

### 前端特点
- **React 19** - 最新版本的 React
- **TypeScript** - 类型安全
- **Ant Design 5** - 企业级 UI 组件库
- **Tailwind CSS 4** - 实用优先的 CSS 框架

### 数据流程
1. 用户在前端发送消息
2. 前端调用后端 API
3. 后端解析消息内容
4. 自动提取交易信息
5. 生成 AI 回复
6. 返回结果给前端
7. 前端更新界面显示

## 🛠️ 下一步开发

1. **数据库集成** - 替换内存存储为 SQLite/PostgreSQL
2. **用户认证** - 添加用户登录和权限管理
3. **大模型集成** - 接入真实的 LLM API
4. **部署配置** - Docker 容器化和云部署
5. **测试覆盖** - 添加单元测试和集成测试

## ⚠️ 注意事项

1. 确保后端服务先启动，前端才能正常调用 API
2. 如果遇到 CORS 错误，检查后端的 CORS 配置
3. Python 相关命令需要在正确的 conda 环境下执行
4. 当前使用内存存储，重启后端会丢失数据
