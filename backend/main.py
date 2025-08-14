from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uvicorn

# 创建 FastAPI 应用
app = FastAPI(
    title="KudosSave API", description="赞省聊天式记账应用后端接口", version="1.0.0"
)

# 配置 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],  # 前端开发服务器地址
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# 数据模型
class ChatBotCreate(BaseModel):
    name: str
    personality: str
    avatar_url: Optional[str] = None


class ChatBot(BaseModel):
    id: int
    name: str
    personality: str
    avatar_url: Optional[str] = None
    created_at: datetime


class MessageCreate(BaseModel):
    content: str


class Message(BaseModel):
    id: int
    chat_bot_id: int
    content: str
    message_type: str  # 'user' 或 'bot'
    created_at: datetime


class Transaction(BaseModel):
    id: int
    amount: float
    category: str
    transaction_type: str  # 'expense' 或 'saving'
    description: str
    created_at: datetime


# 临时数据存储（实际项目中应该使用数据库）
chat_bots_db = []
messages_db = []
transactions_db = []
next_id = 1


def get_next_id():
    global next_id
    current_id = next_id
    next_id += 1
    return current_id


# 根路径
@app.get("/")
async def root():
    return {"message": "欢迎使用 KudosSave API", "version": "1.0.0"}


# 健康检查
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now()}


# ===== 聊天对象相关接口 =====


@app.get("/api/chat-bots", response_model=List[ChatBot])
async def get_chat_bots():
    """获取所有聊天对象"""
    return chat_bots_db


@app.post("/api/chat-bots", response_model=ChatBot)
async def create_chat_bot(chat_bot: ChatBotCreate):
    """创建新的聊天对象"""
    new_chat_bot = ChatBot(
        id=get_next_id(),
        name=chat_bot.name,
        personality=chat_bot.personality,
        avatar_url=chat_bot.avatar_url,
        created_at=datetime.now(),
    )
    chat_bots_db.append(new_chat_bot)
    return new_chat_bot


@app.get("/api/chat-bots/{bot_id}", response_model=ChatBot)
async def get_chat_bot(bot_id: int):
    """获取指定聊天对象"""
    for bot in chat_bots_db:
        if bot.id == bot_id:
            return bot
    raise HTTPException(status_code=404, detail="聊天对象不存在")


@app.delete("/api/chat-bots/{bot_id}")
async def delete_chat_bot(bot_id: int):
    """删除指定聊天对象"""
    global chat_bots_db
    chat_bots_db = [bot for bot in chat_bots_db if bot.id != bot_id]
    return {"message": f"聊天对象 {bot_id} 已删除"}


# ===== 消息相关接口 =====


@app.get("/api/chat-bots/{bot_id}/messages", response_model=List[Message])
async def get_messages(bot_id: int):
    """获取指定聊天对象的消息历史"""
    bot_messages = [msg for msg in messages_db if msg.chat_bot_id == bot_id]
    return sorted(bot_messages, key=lambda x: x.created_at)


@app.post("/api/chat-bots/{bot_id}/messages", response_model=Message)
async def send_message(bot_id: int, message: MessageCreate):
    """发送消息给指定聊天对象"""
    # 检查聊天对象是否存在
    bot_exists = any(bot.id == bot_id for bot in chat_bots_db)
    if not bot_exists:
        raise HTTPException(status_code=404, detail="聊天对象不存在")

    # 创建用户消息
    user_message = Message(
        id=get_next_id(),
        chat_bot_id=bot_id,
        content=message.content,
        message_type="user",
        created_at=datetime.now(),
    )
    messages_db.append(user_message)

    # 模拟 AI 回复（实际项目中应该调用大模型 API）
    bot_response = generate_bot_response(message.content)
    bot_message = Message(
        id=get_next_id(),
        chat_bot_id=bot_id,
        content=bot_response,
        message_type="bot",
        created_at=datetime.now(),
    )
    messages_db.append(bot_message)

    # 尝试从消息中提取交易信息
    transaction = extract_transaction_from_message(message.content)
    if transaction:
        transactions_db.append(transaction)

    return user_message


# ===== 交易记录相关接口 =====


@app.get("/api/transactions", response_model=List[Transaction])
async def get_transactions():
    """获取所有交易记录"""
    return sorted(transactions_db, key=lambda x: x.created_at, reverse=True)


@app.post("/api/transactions", response_model=Transaction)
async def create_transaction(
    amount: float, category: str, transaction_type: str, description: str
):
    """手动创建交易记录"""
    if transaction_type not in ["expense", "saving"]:
        raise HTTPException(
            status_code=400, detail="交易类型必须是 'expense' 或 'saving'"
        )

    new_transaction = Transaction(
        id=get_next_id(),
        amount=amount,
        category=category,
        transaction_type=transaction_type,
        description=description,
        created_at=datetime.now(),
    )
    transactions_db.append(new_transaction)
    return new_transaction


# ===== 统计相关接口 =====


@app.get("/api/statistics/summary")
async def get_statistics_summary():
    """获取统计摘要"""
    total_expenses = sum(
        t.amount for t in transactions_db if t.transaction_type == "expense"
    )
    total_savings = sum(
        t.amount for t in transactions_db if t.transaction_type == "saving"
    )

    return {
        "total_expenses": total_expenses,
        "total_savings": total_savings,
        "net_savings": total_savings - total_expenses,
        "transaction_count": len(transactions_db),
        "chat_bot_count": len(chat_bots_db),
    }


# ===== 辅助函数 =====


def generate_bot_response(user_message: str) -> str:
    """生成机器人回复（简单版本，实际项目中应该调用大模型 API）"""
    user_message_lower = user_message.lower()

    # 简单的关键词匹配
    if any(
        keyword in user_message_lower for keyword in ["花了", "买了", "支出", "消费"]
    ):
        return "好的，我记录下这笔支出了！继续保持理性消费哦~ 💰"
    elif any(
        keyword in user_message_lower for keyword in ["省了", "节省", "存了", "攒了"]
    ):
        return "太棒了！你又节省了一笔钱，真为你感到骄傲！继续加油~ ✨"
    elif any(keyword in user_message_lower for keyword in ["统计", "总结", "报告"]):
        return "我来帮你整理一下账单统计，稍等片刻~ 📊"
    else:
        return "我明白了！还有其他想要记录的吗？我会一直陪伴你的理财之路~ 😊"


def extract_transaction_from_message(message: str) -> Optional[Transaction]:
    """从消息中提取交易信息（简单版本）"""
    import re

    # 简单的金额匹配
    amount_match = re.search(r"(\d+(?:\.\d+)?)", message)
    if not amount_match:
        return None

    amount = float(amount_match.group(1))

    # 判断交易类型
    if any(keyword in message.lower() for keyword in ["花了", "买了", "支出", "消费"]):
        transaction_type = "expense"
        category = "其他支出"
    elif any(
        keyword in message.lower() for keyword in ["省了", "节省", "存了", "攒了"]
    ):
        transaction_type = "saving"
        category = "其他节省"
    else:
        return None

    return Transaction(
        id=get_next_id(),
        amount=amount,
        category=category,
        transaction_type=transaction_type,
        description=message,
        created_at=datetime.now(),
    )


# 启动服务器
if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True, log_level="info")
