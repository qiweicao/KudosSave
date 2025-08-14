// API 基础配置
const API_BASE_URL = 'http://127.0.0.1:8000'

// 通用请求函数
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

  const response = await fetch(url, {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`)
  }

  return response.json()
}

// 数据类型定义
export interface ChatBot {
  id: number
  name: string
  personality: string
  avatar_url?: string
  created_at: string
}

export interface ChatBotCreate {
  name: string
  personality: string
  avatar_url?: string
}

export interface Message {
  id: number
  chat_bot_id: number
  content: string
  message_type: 'user' | 'bot'
  created_at: string
}

export interface MessageCreate {
  content: string
}

export interface Transaction {
  id: number
  amount: number
  category: string
  transaction_type: 'expense' | 'saving'
  description: string
  created_at: string
}

export interface StatisticsSummary {
  total_expenses: number
  total_savings: number
  net_savings: number
  transaction_count: number
  chat_bot_count: number
}

// API 客户端类
export class KudosSaveAPI {
  // ===== 基础接口 =====

  static async healthCheck() {
    return apiRequest<{ status: string; timestamp: string }>('/health')
  }

  // ===== 聊天对象相关接口 =====

  static async getChatBots(): Promise<ChatBot[]> {
    return apiRequest<ChatBot[]>('/api/chat-bots')
  }

  static async createChatBot(chatBot: ChatBotCreate): Promise<ChatBot> {
    return apiRequest<ChatBot>('/api/chat-bots', {
      method: 'POST',
      body: JSON.stringify(chatBot),
    })
  }

  static async getChatBot(botId: number): Promise<ChatBot> {
    return apiRequest<ChatBot>(`/api/chat-bots/${botId}`)
  }

  static async deleteChatBot(botId: number): Promise<{ message: string }> {
    return apiRequest<{ message: string }>(`/api/chat-bots/${botId}`, {
      method: 'DELETE',
    })
  }

  // ===== 消息相关接口 =====

  static async getMessages(botId: number): Promise<Message[]> {
    return apiRequest<Message[]>(`/api/chat-bots/${botId}/messages`)
  }

  static async sendMessage(botId: number, message: MessageCreate): Promise<Message> {
    return apiRequest<Message>(`/api/chat-bots/${botId}/messages`, {
      method: 'POST',
      body: JSON.stringify(message),
    })
  }

  // ===== 交易记录相关接口 =====

  static async getTransactions(): Promise<Transaction[]> {
    return apiRequest<Transaction[]>('/api/transactions')
  }

  static async createTransaction(
    amount: number,
    category: string,
    transactionType: 'expense' | 'saving',
    description: string
  ): Promise<Transaction> {
    const params = new URLSearchParams({
      amount: amount.toString(),
      category,
      transaction_type: transactionType,
      description,
    })

    return apiRequest<Transaction>(`/api/transactions?${params}`, {
      method: 'POST',
    })
  }

  // ===== 统计相关接口 =====

  static async getStatisticsSummary(): Promise<StatisticsSummary> {
    return apiRequest<StatisticsSummary>('/api/statistics/summary')
  }
}

export default KudosSaveAPI
