import React, { useState } from 'react';
import {
  Form,
  Select,
  Input,
  Button,
  Table,
  message,
  Space,
  Modal,
  Tag,
} from 'antd';
import { SearchOutlined, SyncOutlined } from '@ant-design/icons';

const RechargeOrderManage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);

  const [data, setData] = useState([
    {
      id: 1,
      orderNo: 'R1767948410532874E68B8',
      userId: '7244416496',
      username: 'hwxc129',
      rechargeAmount: 20.00,
      actualPay: 20.16,
      status: 'pending',
      address: 'TL8jpwfUmbUETQVqaG8G2KNxgyCJ17s8Uo',
      manualMark: '否',
      createTime: '2026-01-09T08:46:50.000Z',
      expireTime: '2026-01-09T08:56:51.000Z',
    },
    {
      id: 2,
      orderNo: 'ORD202605160002',
      userId: '1002',
      username: 'user2',
      rechargeAmount: 50,
      actualPay: 50,
      status: 'success',
      createTime: '2026-05-16 11:15:00',
    },
  ]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 2,
  });

  // 搜索
  const handleSearch = () => {
    const values = form.getFieldsValue();
    console.log('搜索条件：', values);
    message.info('搜索条件已提交');
  };

  // 刷新
  const handleRefresh = () => {
    form.resetFields();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('刷新成功');
    }, 500);
  };

  // 查看订单详情
  const handleViewDetail = (record) => {
    setCurrentOrder(record);
    setDetailModalVisible(true);
  };

  // 标记订单已到账
  const handleMarkPaid = (id) => {
    setData(data.map(item => 
      item.id === id ? { ...item, status: 'success', manualMark: '是' } : item
    ));
    message.success('已标记为已到账');
  };

  // 表格列配置（在你原列基础上只追加）
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
    },
    {
      title: '用户ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '充值金额',
      dataIndex: 'rechargeAmount',
      key: 'rechargeAmount',
      render: (val) => `${val.toFixed(2)} USDT`,
    },
    {
      title: '实际支付',
      dataIndex: 'actualPay',
      key: 'actualPay',
      render: (val) => `${val.toFixed(2)} USDT`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (val) => {
        const statusMap = {
          success: { text: '支付成功', color: 'green' },
          pending: { text: '待支付', color: 'orange' },
          failed: { text: '支付失败', color: 'red' },
        };
        const status = statusMap[val] || { text: val, color: 'default' };
        return <Tag color={status.color}>{status.text}</Tag>;
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },

    // ========== 以下是我新增的列，不影响你原有列 ==========
    {
      title: '手动标记',
      dataIndex: 'manualMark',
      key: 'manualMark',
    },
    {
      title: '过期时间',
      dataIndex: 'expireTime',
      key: 'expireTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            onClick={() => handleMarkPaid(record.id)}
            disabled={record.status === 'success'}
          >
            标记已到账
          </Button>
          <Button
            size="small"
            type="primary"
            onClick={() => handleViewDetail(record)}
          >
            详情
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 搜索区 */}
      <div style={{ marginBottom: 16 }}>
        <Form
          form={form}
          layout="inline"
          initialValues={{ status: 'all', userId: '' }}
        >
          <Form.Item name="status" label="订单状态">
            <Select style={{ width: 150 }}>
              <Select.Option value="all">全部</Select.Option>
              <Select.Option value="success">支付成功</Select.Option>
              <Select.Option value="pending">待支付</Select.Option>
              <Select.Option value="failed">支付失败</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="userId" label="用户ID">
            <Input placeholder="请输入用户ID" />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              onClick={handleSearch}
            >
              搜索
            </Button>
          </Form.Item>
        </Form>
      </div>

      {/* 刷新按钮 */}
      <div style={{ marginBottom: 16 }}>
        <Button
          icon={<SyncOutlined />}
          onClick={handleRefresh}
          loading={loading}
        >
          刷新
        </Button>
      </div>

      {/* 订单表格 */}
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={{
          ...pagination,
          onChange: (page, pageSize) => {
            setPagination({ ...pagination, current: page, pageSize });
          },
        }}
        locale={{ emptyText: '无数据' }}
      />

      {/* 订单详情弹窗（只追加字段，不改原有结构） */}
      <Modal
        title="订单详情"
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={
          <Button
            type="primary"
            onClick={() => setDetailModalVisible(false)}
            style={{ float: 'right' }}
          >
            关闭
          </Button>
        }
      >
        {currentOrder && (
          <div style={{ lineHeight: 2.2 }}>
            <p><strong>订单号:</strong> {currentOrder.orderNo}</p>
            <p><strong>用户ID:</strong> {currentOrder.userId}</p>
            <p><strong>用户名:</strong> {currentOrder.username}</p>
            <p><strong>充值金额:</strong> {currentOrder.rechargeAmount.toFixed(2)} USDT</p>
            <p><strong>实际支付:</strong> {currentOrder.actualPay.toFixed(2)} USDT</p>
            <p><strong>收款地址:</strong> {currentOrder.address}</p>
            <p><strong>订单状态:</strong> <Tag color="orange">待支付</Tag></p>
            <p><strong>手动标记:</strong> {currentOrder.manualMark || '否'}</p>
            <p><strong>创建时间:</strong> {currentOrder.createTime}</p>
            <p><strong>过期时间:</strong> {currentOrder.expireTime}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RechargeOrderManage;