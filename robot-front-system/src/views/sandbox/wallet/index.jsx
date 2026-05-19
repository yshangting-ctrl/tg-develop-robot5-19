import React, { useState } from 'react';
import {
  Form,
  Input,
  Button,
  Table,
  message,
  Modal,
  Space,
  Tag,
} from 'antd';
import { PlusOutlined, SyncOutlined } from '@ant-design/icons';

const WalletAddressManage = () => {
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [queryModalVisible, setQueryModalVisible] = useState(false);
  const [currentWallet, setCurrentWallet] = useState(null);

  // 钱包列表数据
  const [data, setData] = useState([
    {
      id: 1,
      name: '我的收款钱包',
      address: 'TL8jpwfUmbUETQVqaG8G2KNxgyCJ17s8Uo',
      status: 'enabled', // enabled / disabled
      addTime: '2026-01-09T08:46:31...',
    },
  ]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 1,
  });

  // 刷新
  const handleRefresh = () => {
    message.success('刷新成功');
  };

  // 提交添加钱包地址
  const handleAddSubmit = () => {
    form.validateFields()
      .then(values => {
        setLoading(true);
        setTimeout(() => {
          const newWallet = {
            id: Date.now(),
            name: values.name || '未命名钱包',
            address: values.address,
            status: 'disabled', // 新增默认未启用
            addTime: new Date().toISOString(),
          };
          setData([...data, newWallet]);
          setLoading(false);
          setVisible(false);
          form.resetFields();
          message.success('添加成功');
        }, 500);
      })
      .catch(() => {
        message.error('请输入钱包地址');
      });
  };

  // 启用/禁用钱包
  const handleToggleStatus = (id, status) => {
    let newStatus = status === 'enabled' ? 'disabled' : 'enabled';
    // 一次只能启用一个地址
    let newData = data.map(item => ({
      ...item,
      status: item.id === id ? newStatus : 'disabled',
    }));
    setData(newData);
    message.success(newStatus === 'enabled' ? '已启用' : '已禁用');
  };

  // 删除钱包
  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id));
    message.success('删除成功');
  };

  // 查询钱包交易
  const handleQuery = (wallet) => {
    setCurrentWallet(wallet);
    setQueryModalVisible(true);
  };

  // 表格列配置
  const columns = [
    {
      title: 'USDT钱包地址',
      dataIndex: 'address',
      key: 'address',
      render: (val) => `${val.slice(0, 20)}...`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (val) => (
        <Tag color={val === 'enabled' ? 'green' : 'orange'}>
          {val === 'enabled' ? '已启用' : '未启用'}
        </Tag>
      ),
    },
    {
      title: '添加时间',
      dataIndex: 'addTime',
      key: 'addTime',
      sorter: true,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button size="small" onClick={() => handleQuery(record)}>
            查询
          </Button>
          <Button
            size="small"
            type="primary"
            danger={record.status === 'enabled'}
            onClick={() => handleToggleStatus(record.id, record.status)}
          >
            {record.status === 'enabled' ? '禁用' : '启用'}
          </Button>
          <Button
            size="small"
            danger
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 说明文字 */}
      <div style={{ marginBottom: 16, padding: 16, background: '#fafafa', borderRadius: 4 }}>
        <p style={{ margin: 0, color: '#666' }}>
          可以添加多个USDT钱包地址，但一次只能启用一个地址用于收款。
        </p>
      </div>

      {/* 操作按钮 */}
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setVisible(true)}
          >
            添加钱包地址
          </Button>
          <Button icon={<SyncOutlined />} onClick={handleRefresh}>
            刷新
          </Button>
        </Space>
      </div>

      {/* 钱包地址列表 */}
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
      />

      {/* 添加钱包地址弹窗 */}
      <Modal
        title="添加钱包地址"
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="钱包名称"
          >
            <Input placeholder="请输入钱包名称（可选）" />
          </Form.Item>
          <Form.Item
            name="address"
            label="钱包地址"
            rules={[{ required: true, message: '请输入USDT钱包地址' }]}
          >
            <Input placeholder="请输入USDT钱包地址" />
          </Form.Item>

          <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
            <Space>
              <Button
                type="primary"
                style={{ backgroundColor: '#00b37e', borderColor: '#00b37e' }}
                loading={loading}
                onClick={handleAddSubmit}
              >
                立即提交
              </Button>
              <Button onClick={() => form.resetFields()}>
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 钱包交易查询结果弹窗 */}
      <Modal
        title="钱包交易查询结果"
        open={queryModalVisible}
        onCancel={() => setQueryModalVisible(false)}
        footer={
          <Button
            type="primary"
            onClick={() => setQueryModalVisible(false)}
            style={{ float: 'right' }}
          >
            确定
          </Button>
        }
      >
        {currentWallet && (
          <div style={{ lineHeight: 2.2 }}>
            <p>
              <strong>钱包地址：</strong>
              {currentWallet.address}
            </p>
            <p>
              <strong>最新收入金额：</strong>
              <span style={{ color: '#00b37e', fontSize: 16, fontWeight: 'bold' }}>
                1200.00 USDT
              </span>
            </p>
            <p>
              <strong>交易时间：</strong>2026/01/08 19:43:57
            </p>
            <p>
              <strong>交易哈希：</strong>
              <span style={{ wordBreak: 'break-all' }}>
                ce9b2e67b4690b89d34d2e35269ae3e9448f96cfe1b4fe31fe00b650e5a689fe
              </span>
            </p>
            <p>
              <strong>发送地址：</strong>
              <span style={{ wordBreak: 'break-all' }}>
                TLaGjwhvA8XQYSxFacAXy7Dvuue9eGYitv
              </span>
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WalletAddressManage;