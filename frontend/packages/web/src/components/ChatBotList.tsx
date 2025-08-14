import React, { useState, useEffect } from 'react'
import { Card, Button, List, Avatar, Typography, Space, Spin, message } from 'antd'
import { PlusOutlined, UserOutlined, DeleteOutlined } from '@ant-design/icons'
import KudosSaveAPI, { type ChatBot } from '../api/client'

const { Title, Text } = Typography

interface ChatBotListProps {
  onSelectBot?: (bot: ChatBot) => void
}

const ChatBotList: React.FC<ChatBotListProps> = ({ onSelectBot }) => {
  const [chatBots, setChatBots] = useState<ChatBot[]>([])
  const [loading, setLoading] = useState(false)

  // 加载聊天对象列表
  const loadChatBots = async () => {
    setLoading(true)
    try {
      const bots = await KudosSaveAPI.getChatBots()
      setChatBots(bots)
    } catch (error) {
      message.error('加载聊天对象失败: ' + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  // 创建新的聊天对象
  const createNewBot = async () => {
    try {
      const newBot = await KudosSaveAPI.createChatBot({
        name: `理财助手 ${chatBots.length + 1}`,
        personality: '我是一个友好的理财助手，会帮你记录支出和节省，并给你鼓励和建议！',
        avatar_url: undefined
      })
      setChatBots([...chatBots, newBot])
      message.success('创建聊天对象成功！')
    } catch (error) {
      message.error('创建聊天对象失败: ' + (error as Error).message)
    }
  }

  // 删除聊天对象
  const deleteBot = async (botId: number) => {
    try {
      await KudosSaveAPI.deleteChatBot(botId)
      setChatBots(chatBots.filter(bot => bot.id !== botId))
      message.success('删除成功！')
    } catch (error) {
      message.error('删除失败: ' + (error as Error).message)
    }
  }

  useEffect(() => {
    loadChatBots()
  }, [])

  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <Title level={4} className="m-0">聊天对象列表</Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={createNewBot}
          >
            创建新助手
          </Button>
        </div>
      }
      className="w-full"
    >
      <Spin spinning={loading}>
        {chatBots.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <UserOutlined className="text-4xl mb-4" />
            <div>还没有聊天对象，点击上方按钮创建一个吧！</div>
          </div>
        ) : (
          <List
            itemLayout="horizontal"
            dataSource={chatBots}
            renderItem={(bot) => (
              <List.Item
                actions={[
                  <Button
                    key="chat"
                    type="link"
                    onClick={() => onSelectBot?.(bot)}
                  >
                    开始聊天
                  </Button>,
                  <Button
                    key="delete"
                    type="link"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => deleteBot(bot.id)}
                  >
                    删除
                  </Button>,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar
                      src={bot.avatar_url}
                      icon={<UserOutlined />}
                      size="large"
                    />
                  }
                  title={<Text strong>{bot.name}</Text>}
                  description={
                    <Space direction="vertical" size="small">
                      <Text type="secondary">{bot.personality}</Text>
                      <Text type="secondary" className="text-xs">
                        创建时间: {new Date(bot.created_at).toLocaleString('zh-CN')}
                      </Text>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Spin>
    </Card>
  )
}

export default ChatBotList
