import React from 'react'
import { Button, Card, Space, Typography, ConfigProvider, theme } from 'antd'
import { MessageOutlined, DollarOutlined, BarChartOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Title level={1} className="text-blue-600">
              赞省 KudosSave
            </Title>
            <Paragraph className="text-lg text-gray-600">
              聊天式记账应用 - 让理财变得有趣
            </Paragraph>
          </div>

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
                AI自动识别消费类别和金额，还会给你鼓励和建议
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
              <Title level={4}>数据统计</Title>
              <Paragraph>
                清晰的图表展示你的消费趋势和节省成果
              </Paragraph>
            </Card>
          </div>

          <div className="text-center">
            <Space size="large">
              <Button type="primary" size="large" className="px-8">
                开始体验
              </Button>
              <Button size="large" className="px-8">
                了解更多
              </Button>
            </Space>
          </div>

          <Card className="mt-8 bg-blue-50 border-blue-200">
            <Title level={4} className="text-blue-700 mb-4">
              技术栈演示
            </Title>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-3 bg-white rounded-lg">
                <div className="font-semibold text-blue-600">React</div>
                <div className="text-sm text-gray-600">UI框架</div>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <div className="font-semibold text-blue-600">TypeScript</div>
                <div className="text-sm text-gray-600">类型安全</div>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <div className="font-semibold text-blue-600">Ant Design</div>
                <div className="text-sm text-gray-600">组件库</div>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <div className="font-semibold text-blue-600">Tailwind CSS</div>
                <div className="text-sm text-gray-600">样式框架</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </ConfigProvider>
  )
}

export default App
