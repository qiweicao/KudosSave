import React, { useState } from 'react'
import { Card, Typography, ConfigProvider, theme, Tabs, Layout } from 'antd'
import { MessageOutlined, DollarOutlined, BarChartOutlined, RobotOutlined } from '@ant-design/icons'
import ChatBotList from './components/ChatBotList'
import ChatWindow from './components/ChatWindow'
import StatisticsPanel from './components/StatisticsPanel'
import { type ChatBot } from './api/client'

const { Title, Paragraph } = Typography
const { Header, Content } = Layout

function App() {
  const [selectedBot, setSelectedBot] = useState<ChatBot | null>(null)
  const [activeTab, setActiveTab] = useState('bots')

  const handleSelectBot = (bot: ChatBot) => {
    setSelectedBot(bot)
    setActiveTab('chat')
  }

  const handleBackToBots = () => {
    setSelectedBot(null)
    setActiveTab('bots')
  }

  const tabItems = [
    {
      key: 'bots',
      label: (
        <span>
          <RobotOutlined />
          聊天助手
        </span>
      ),
      children: <ChatBotList onSelectBot={handleSelectBot} />
    },
    {
      key: 'chat',
      label: (
        <span>
          <MessageOutlined />
          聊天
        </span>
      ),
      children: selectedBot ? (
        <ChatWindow bot={selectedBot} onBack={handleBackToBots} />
      ) : (
        <div className="text-center py-16 text-gray-500">
          <MessageOutlined className="text-6xl mb-4" />
          <div className="text-lg">请先选择一个聊天助手</div>
        </div>
      ),
      disabled: !selectedBot
    },
    {
      key: 'statistics',
      label: (
        <span>
          <BarChartOutlined />
          统计分析
        </span>
      ),
      children: <StatisticsPanel />
    }
  ]

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Layout className="min-h-screen bg-gray-50">
        <Header className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto flex items-center">
            <div className="flex items-center space-x-3">
              <DollarOutlined className="text-2xl text-blue-500" />
              <Title level={3} className="m-0 text-blue-600">
                赞省 KudosSave
              </Title>
            </div>
            <div className="ml-auto">
              <Paragraph className="m-0 text-gray-600">
                聊天式记账应用 - 让理财变得有趣
              </Paragraph>
            </div>
          </div>
        </Header>

        <Content className="p-6">
          <div className="max-w-6xl mx-auto">
            {/* 功能介绍卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card
                hoverable
                className="text-center shadow-sm"
                cover={
                  <div className="pt-6 pb-2">
                    <MessageOutlined className="text-4xl text-blue-500" />
                  </div>
                }
              >
                <Title level={4}>聊天式记账</Title>
                <Paragraph>
                  通过自然对话轻松记录支出和节省，就像和朋友聊天一样简单
                </Paragraph>
              </Card>

              <Card
                hoverable
                className="text-center shadow-sm"
                cover={
                  <div className="pt-6 pb-2">
                    <DollarOutlined className="text-4xl text-green-500" />
                  </div>
                }
              >
                <Title level={4}>智能识别</Title>
                <Paragraph>
                  AI 自动识别并提取消费信息，无需复杂的分类和金额输入
                </Paragraph>
              </Card>

              <Card
                hoverable
                className="text-center shadow-sm"
                cover={
                  <div className="pt-6 pb-2">
                    <BarChartOutlined className="text-4xl text-purple-500" />
                  </div>
                }
              >
                <Title level={4}>统计分析</Title>
                <Paragraph>
                  实时统计分析你的消费和节省情况，帮助你更好地管理财务
                </Paragraph>
              </Card>
            </div>

            {/* 主要功能标签页 */}
            <Card className="shadow-sm">
              <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                items={tabItems}
                size="large"
                centered
              />
            </Card>
          </div>
        </Content>
      </Layout>
    </ConfigProvider>
  )
}

export default App
