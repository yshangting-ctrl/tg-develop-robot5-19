import React, { useState } from 'react';
import {
  Row, Col, Card, Statistic, Divider, Table, Tag, Space, Button, Select, message
} from 'antd';
import {
  UserOutlined,
  ShoppingOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';

const { Option } = Select;

const DataStatistics = () => {
  const [timeType, setTimeType] = useState('all');
  const [loading, setLoading] = useState(false);

  // 核心统计数据
  const totalData = {
    userTotal: 1256,
    todayUser: 36,
    orderTotal: 5892,
    todayOrder: 128,
    totalMoney: 25689.65,
    todayMoney: 1568.32,
    finishOrder: 5620,
    waitOrder: 272,
  };

  // 热销商品
  const hotGoods = [
    { id: 1, name: '6778虚拟商品', saleNum: 1250, saleMoney: 12500, status: '热销' },
    { id: 2, name: '+789会员套餐', saleNum: 860, saleMoney: 860, status: '主推' },
    { id: 3, name: '日常积分卡密', saleNum: 520, saleMoney: 1560, status: '普通' },
    { id: 4, name: '季度特权礼包', saleNum: 320, saleMoney: 6400, status: '主推' },
  ];

  // 订单统计
  const orderStats = [
    { type: '已完成订单', count: 5620 },
    { type: '待处理订单', count: 272 },
  ];

  // 刷新数据
  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('数据统计已刷新');
    }, 600);
  };

  return (
    <div style={{ padding: 24 }}>
      {/* 顶部 */}
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>📊 数据统计中心</h2>
        <Space>
          <Select value={timeType} onChange={setTimeType} style={{ width: 120 }}>
            <Option value="all">全部时间</Option>
            <Option value="day">今日</Option>
            <Option value="week">本周</Option>
            <Option value="month">本月</Option>
          </Select>
          <Button icon={<SyncOutlined />} loading={loading} onClick={refreshData}>
            刷新数据
          </Button>
        </Space>
      </div>

      {/* 数据卡片 */}
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="累计用户"
              value={totalData.userTotal}
              prefix={<UserOutlined />}
            />
            <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
              今日新增：{totalData.todayUser}
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="累计订单"
              value={totalData.orderTotal}
              prefix={<ShoppingOutlined />}
            />
            <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
              今日订单：{totalData.todayOrder}
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="总营收(USDT)"
              value={totalData.totalMoney}
              precision={2}
              prefix={<DollarOutlined />}
            />
            <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
              今日营收：{totalData.todayMoney}
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="已完成/待处理"
              value={totalData.finishOrder}
              prefix={<CheckCircleOutlined />}
              suffix={`/ ${totalData.waitOrder}`}
            />
          </Card>
        </Col>
      </Row>

      <Divider>订单状态统计</Divider>

      <Table
        rowKey="type"
        pagination={false}
        dataSource={orderStats}
        columns={[
          { title: '类型', dataIndex: 'type' },
          { title: '数量', dataIndex: 'count' },
        ]}
      />

      <Divider>热销商品排行</Divider>

      <Table
        rowKey="id"
        dataSource={hotGoods}
        pagination={false}
        columns={[
          { title: '商品ID', dataIndex: 'id' },
          { title: '商品名称', dataIndex: 'name' },
          { title: '售出数量', dataIndex: 'saleNum' },
          { title: '销售额(USDT)', dataIndex: 'saleMoney' },
          {
            title: '状态',
            dataIndex: 'status',
            render: (s) => {
              if (s === '热销') return <Tag color="red">{s}</Tag>;
              if (s === '主推') return <Tag color="orange">{s}</Tag>;
              return <Tag>{s}</Tag>;
            },
          },
        ]}
      />
    </div>
  );
};

export default DataStatistics;