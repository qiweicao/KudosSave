# KudosSave 后端服务

## 项目简介

KudosSave 后端服务是一个基于 FastAPI 的 RESTful API 服务，为聊天式记账应用提供核心的业务逻辑支持。

## 技术栈

- **框架**: FastAPI 0.104.1
- **运行时**: Python 3.11+
- **ASGI 服务器**: Uvicorn
- **数据验证**: Pydantic 2.5.0
- **认证**: python-jose (JWT)
- **密码加密**: passlib with bcrypt
- **环境配置**: python-dotenv

## 项目结构

```
backend/
├── main.py              # 主应用入口
├── requirements.txt     # Python 依赖（备用，推荐使用 conda）
├── environment.yml      # Conda 环境配置（推荐）
├── README.md           # 项目说明
└── .env                # 环境变量配置（未提交到版本控制）
```

## 快速开始

### 环境准备

1. **创建 conda 环境**（需要手动执行）：
```bash
conda create -n kudos python=3.12
conda activate kudos
```

2. **安装依赖**（需要手动执行）：

   **方法一：使用 environment.yml（推荐）**
   ```bash
   cd backend
   conda env create -f environment.yml
   conda activate kudos
   ```

   **方法二：手动安装依赖**
   ```bash
   cd backend
   conda install fastapi uvicorn pydantic python-multipart
   conda install -c conda-forge python-jose passlib python-dotenv
   ```

### 启动服务

**开发模式**（需要手动执行）：
```bash
python main.py
```

服务将在以下地址启动：
- 主服务: http://127.0.0.1:8000
- API 文档: http://127.0.0.1:8000/docs
- 替代文档: http://127.0.0.1:8000/redoc

## API 接口文档

### 基础接口

| 方法 | 路径      | 描述           |
| ---- | --------- | -------------- |
| GET  | `/`       | 根路径欢迎信息 |
| GET  | `/health` | 健康检查       |

### 聊天对象管理

| 方法   | 路径                      | 描述             |
| ------ | ------------------------- | ---------------- |
| GET    | `/api/chat-bots`          | 获取所有聊天对象 |
| POST   | `/api/chat-bots`          | 创建新的聊天对象 |
| GET    | `/api/chat-bots/{bot_id}` | 获取指定聊天对象 |
| DELETE | `/api/chat-bots/{bot_id}` | 删除指定聊天对象 |

### 消息交互

| 方法 | 路径                               | 描述         |
| ---- | ---------------------------------- | ------------ |
| GET  | `/api/chat-bots/{bot_id}/messages` | 获取聊天历史 |
| POST | `/api/chat-bots/{bot_id}/messages` | 发送消息     |

### 交易记录

| 方法 | 路径                | 描述             |
| ---- | ------------------- | ---------------- |
| GET  | `/api/transactions` | 获取所有交易记录 |
| POST | `/api/transactions` | 创建交易记录     |

### 统计分析

| 方法 | 路径                      | 描述         |
| ---- | ------------------------- | ------------ |
| GET  | `/api/statistics/summary` | 获取统计摘要 |

## 数据模型

### ChatBot（聊天对象）
```python
{
  "id": int,
  "name": str,
  "personality": str,
  "avatar_url": Optional[str],
  "created_at": datetime
}
```

### Message（消息）
```python
{
  "id": int,
  "chat_bot_id": int,
  "content": str,
  "message_type": "user" | "bot",
  "created_at": datetime
}
```

### Transaction（交易记录）
```python
{
  "id": int,
  "amount": float,
  "category": str,
  "transaction_type": "expense" | "saving",
  "description": str,
  "created_at": datetime
}
```

## 核心功能

### 1. CORS 支持
- 配置允许前端跨域访问
- 支持的前端地址: `http://localhost:5173`, `http://127.0.0.1:5173`
- 允许所有请求方法和请求头

### 2. 智能消息解析
- 自动识别用户消息中的金额信息
- 区分支出和节省类型
- 自动分类和标记交易记录

### 3. AI 回复生成
- 基于关键词匹配生成智能回复
- 根据消息类型调整回复语调
- 提供鼓励和建议功能

### 4. 数据统计
- 实时计算总支出、总节省、净节省
- 统计交易记录数量和聊天对象数量
- 支持扩展的统计分析功能

## 配置说明

### 环境变量

创建 `.env` 文件配置以下变量（可选）：

```bash
# 服务配置
HOST=127.0.0.1
PORT=8000
DEBUG=True

# 数据库配置（未来扩展）
DATABASE_URL=sqlite:///./kudos_save.db

# API 密钥（未来扩展）
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key
```

### CORS 配置

当前配置允许以下前端地址访问：
- `http://localhost:5173` (Vite 开发服务器)
- `http://127.0.0.1:5173` (Vite 开发服务器)

如需添加其他地址，请修改 `main.py` 中的 `allow_origins` 配置。

## 开发指南

### 添加新的 API 端点

1. 在 `main.py` 中定义新的路由函数
2. 使用 FastAPI 的装饰器定义 HTTP 方法和路径
3. 定义请求和响应的 Pydantic 模型
4. 实现业务逻辑

示例：
```python
@app.get("/api/new-endpoint", response_model=ResponseModel)
async def new_endpoint():
    # 业务逻辑
    return {"message": "Hello World"}
```

### 数据模型扩展

1. 定义新的 Pydantic 模型
2. 添加必要的验证规则
3. 更新相关的 API 端点

### 错误处理

使用 FastAPI 的 `HTTPException` 处理错误：
```python
from fastapi import HTTPException

if not found:
    raise HTTPException(status_code=404, detail="资源不存在")
```

## 部署说明

### 开发环境
```bash
python main.py
```

### 生产环境
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Docker 部署（未来扩展）
```dockerfile
FROM continuumio/miniconda3

WORKDIR /app

# 复制环境配置文件
COPY environment.yml .

# 创建 conda 环境
RUN conda env create -f environment.yml

# 激活环境并复制应用代码
COPY . .

# 确保使用正确的 conda 环境
SHELL ["conda", "run", "-n", "kudos", "/bin/bash", "-c"]

# 启动应用
CMD ["conda", "run", "-n", "kudos", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 注意事项

1. **数据存储**: 当前使用内存存储，重启服务会丢失数据
2. **环境依赖**: 需要在正确的 conda 环境中运行
3. **端口占用**: 确保 8000 端口未被其他服务占用
4. **CORS 配置**: 根据前端部署地址调整 CORS 设置
5. **依赖管理**: 推荐使用 conda 管理依赖，requirements.txt 作为备用方案

## 下一步开发

1. **数据库集成**: 集成 SQLite 或 PostgreSQL
2. **用户认证**: 实现 JWT 认证系统
3. **大模型集成**: 接入 OpenAI 或其他 LLM API
4. **日志系统**: 添加结构化日志记录
5. **测试覆盖**: 添加单元测试和集成测试
6. **API 版本控制**: 实现 API 版本管理
7. **性能优化**: 添加缓存和数据库优化

## 许可证

本项目遵循 MIT 许可证。
