import React, { useState } from 'react';
import {
  Form,
  Select,
  Button,
  Table,
  message,
  Space,
  Tag,
} from 'antd';
import { SearchOutlined, SyncOutlined } from '@ant-design/icons';

const OrderList = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 完全按截图的订单数据
  const [data, setData] = useState([
    {
      id: 2,
      orderNo: 'O17679486352851D...',
      userId: '7244416496',
      username: 'hwxc129',
      productName: '6778',
      quantity: 10,
      unitPrice: 10.00,
      totalPrice: 100.00,
      deliveryType: '文本发货',
      status: 'success',
      createTime: '2026-01-09T08:50:35...',
      sendTime: '2026-01-09T08:50:38...',
    },
    {
      id: 1,
      orderNo: 'O1767948587157FB...',
      userId: '7244416496',
      username: 'hwxc129',
      productName: '+789',
      quantity: 5,
      unitPrice: 1.00,
      totalPrice: 5.00,
      deliveryType: '人工发货',
      status: 'success',
      createTime: '2026-01-09T08:49:47...',
      sendTime: '2026-01-09T08:50:18...',
    },
  ]);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 15,
    total: 2,
    showSizeChanger: true,
    pageSizeOptions: ['10', '15', '20', '50'],
    showTotal: (total) => `共 ${total} 条`,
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

  // 表格列配置（完全按三张截图整合）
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
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: '单价(USDT)',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      render: (val) => `${val.toFixed(2)}`,
    },
    {
      title: '总价(USDT)',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      render: (val) => `${val.toFixed(2)}`,
    },
    {
      title: '发货方式',
      dataIndex: 'deliveryType',
      key: 'deliveryType',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (val) => {
        const statusMap = {
          success: { text: '已完成', color: 'green' },
          pending: { text: '待处理', color: 'orange' },
          failed: { text: '已失败', color: 'red' },
        };
        const status = statusMap[val] || { text: val, color: 'default' };
        return <Tag color={status.color}>{status.text}</Tag>;
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      sorter: true,
    },
    {
      title: '发货时间',
      dataIndex: 'sendTime',
      key: 'sendTime',
      sorter: true,
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 搜索区（完全按截图） */}
      <div style={{ marginBottom: 16 }}>
        <Form
          form={form}
          layout="inline"
          initialValues={{ status: 'all' }}
        >
          <Form.Item name="status" label="订单状态">
            <Select style={{ width: 150 }} placeholder="全部">
              <Select.Option value="all">全部</Select.Option>
              <Select.Option value="pending">待处理</Select.Option>
              <Select.Option value="success">已完成</Select.Option>
              <Select.Option value="failed">已失败</Select.Option>
            </Select>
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

      {/* 刷新按钮（和截图样式一致） */}
      <div style={{ marginBottom: 16 }}>
        <Button
          icon={<SyncOutlined />}
          onClick={handleRefresh}
          loading={loading}
        >
          刷新
        </Button>
      </div>

      {/* 订单表格（整合了三张截图的所有字段） */}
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
    </div>
  );
};

export default OrderList;