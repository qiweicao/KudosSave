import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, List, Typography, Spin, message, Tag } from 'antd'
import { DollarOutlined, SaveOutlined, TransactionOutlined, RobotOutlined } from '@ant-design/icons'
import KudosSaveAPI, { type Transaction, type StatisticsSummary } from '../api/client'

const { Title, Text } = Typography

const StatisticsPanel: React.FC = () => {
  const [summary, setSummary] = useState<StatisticsSummary | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(false)

  // 加载统计数据
  const loadStatistics = async () => {
    setLoading(true)
    try {
      const [summaryData, transactionData] = await Promise.all([
        KudosSaveAPI.getStatisticsSummary(),
        KudosSaveAPI.getTransactions()
      ])
      setSummary(summaryData)
      setTransactions(transactionData.slice(0, 10)) // 只显示最近10条
    } catch (error) {
      message.error('加载统计数据失败: ' + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStatistics()
  }, [])

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总支出"
              value={summary?.total_expenses || 0}
              precision={2}
              valueStyle={{ color: '#ff4d4f' }}
              prefix={<DollarOutlined />}
              suffix="元"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总节省"
              value={summary?.total_savings || 0}
              precision={2}
              valueStyle={{ color: '#52c41a' }}
              prefix={<SaveOutlined />}
              suffix="元"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="净节省"
              value={summary?.net_savings || 0}
              precision={2}
              valueStyle={{
                color: (summary?.net_savings || 0) >= 0 ? '#52c41a' : '#ff4d4f'
              }}
              prefix={<TransactionOutlined />}
              suffix="元"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="聊天助手"
              value={summary?.chat_bot_count || 0}
              valueStyle={{ color: '#1890ff' }}
              prefix={<RobotOutlined />}
              suffix="个"
            />
          </Card>
        </Col>
      </Row>

      {/* 最近交易记录 */}
      <Card
        title={<Title level={4}>最近交易记录</Title>}
        extra={
          <Text type="secondary">
            共 {summary?.transaction_count || 0} 条记录
          </Text>
        }
      >
        <Spin spinning={loading}>
          {transactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <TransactionOutlined className="text-4xl mb-4" />
              <div>还没有交易记录</div>
              <div className="text-sm mt-2">开始和聊天助手对话来记录你的消费和节省吧！</div>
            </div>
          ) : (
            <List
              itemLayout="horizontal"
              dataSource={transactions}
              renderItem={(transaction) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <div className="flex justify-between items-center">
                        <span>{transaction.description}</span>
                        <div className="flex items-center space-x-2">
                          <Tag color={transaction.transaction_type === 'expense' ? 'red' : 'green'}>
                            {transaction.transaction_type === 'expense' ? '支出' : '节省'}
                          </Tag>
                          <Text
                            strong
                            className={transaction.transaction_type === 'expense' ? 'text-red-500' : 'text-green-500'}
                          >
                            {transaction.transaction_type === 'expense' ? '-' : '+'}
                            ¥{transaction.amount.toFixed(2)}
                          </Text>
                        </div>
                      </div>
                    }
                    description={
                      <div className="flex justify-between items-center">
                        <Text type="secondary">{transaction.category}</Text>
                        <Text type="secondary" className="text-xs">
                          {new Date(transaction.created_at).toLocaleString('zh-CN')}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </Spin>
      </Card>
    </div>
  )
}

export default StatisticsPanel
