import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Card, Input, Button, List, Avatar, Typography, Space, Spin, message } from 'antd'
import { SendOutlined, UserOutlined, RobotOutlined } from '@ant-design/icons'
import KudosSaveAPI, { type ChatBot, type Message } from '../api/client'

const { Title, Text } = Typography
const { TextArea } = Input

interface ChatWindowProps {
  bot: ChatBot
  onBack?: () => void
}

const ChatWindow: React.FC<ChatWindowProps> = ({ bot, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // 加载消息历史
  const loadMessages = useCallback(async () => {
    setLoading(true)
    try {
      const msgs = await KudosSaveAPI.getMessages(bot.id)
      setMessages(msgs)
    } catch (error) {
      message.error('加载消息失败: ' + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }, [bot.id])

  // 发送消息
  const sendMessage = async () => {
    if (!inputValue.trim() || sending) return

    setSending(true)
    const messageContent = inputValue.trim()
    setInputValue('')

    try {
      // 发送消息到后端
      await KudosSaveAPI.sendMessage(bot.id, { content: messageContent })

      // 重新加载消息列表
      await loadMessages()

      message.success('消息发送成功！')
    } catch (error) {
      message.error('发送消息失败: ' + (error as Error).message)
      setInputValue(messageContent) // 恢复输入内容
    } finally {
      setSending(false)
    }
  }

  // 处理回车发送
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  useEffect(() => {
    loadMessages()
  }, [loadMessages])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Avatar icon={<UserOutlined />} />
            <div>
              <Title level={4} className="m-0">{bot.name}</Title>
              <Text type="secondary" className="text-sm">{bot.personality}</Text>
            </div>
          </div>
          {onBack && (
            <Button onClick={onBack}>返回</Button>
          )}
        </div>
      }
      className="w-full h-full flex flex-col"
    >
      <div className="flex flex-col h-96">
        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto mb-4 border rounded p-2">
          <Spin spinning={loading}>
            {messages.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <RobotOutlined className="text-4xl mb-4" />
                <div>开始和 {bot.name} 聊天吧！</div>
                <div className="text-sm mt-2">你可以说："我今天花了30元买咖啡" 或 "我省了50元"</div>
              </div>
            ) : (
              <List
                itemLayout="horizontal"
                dataSource={messages}
                renderItem={(msg) => (
                  <List.Item className={`${msg.message_type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.message_type === 'user'
                        ? 'bg-blue-500 text-white ml-auto'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      <div className="flex items-start space-x-2">
                        {msg.message_type === 'bot' && (
                          <Avatar size="small" icon={<RobotOutlined />} />
                        )}
                        <div className="flex-1">
                          <div>{msg.content}</div>
                          <Text
                            className={`text-xs ${msg.message_type === 'user' ? 'text-blue-100' : 'text-gray-500'}`}
                          >
                            {new Date(msg.created_at).toLocaleTimeString('zh-CN')}
                          </Text>
                        </div>
                        {msg.message_type === 'user' && (
                          <Avatar size="small" icon={<UserOutlined />} />
                        )}
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            )}
          </Spin>
          <div ref={messagesEndRef} />
        </div>

        {/* 输入区域 */}
        <div className="border-t pt-4">
          <Space.Compact style={{ width: '100%' }}>
            <TextArea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入消息... (Shift+Enter 换行，Enter 发送)"
              autoSize={{ minRows: 1, maxRows: 3 }}
              disabled={sending}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              loading={sending}
              onClick={sendMessage}
              disabled={!inputValue.trim()}
            >
              发送
            </Button>
          </Space.Compact>
        </div>
      </div>
    </Card>
  )
}

export default ChatWindow
