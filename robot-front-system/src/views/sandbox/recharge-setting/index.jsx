import React, { useState } from 'react';
import {
  Form,
  InputNumber,
  Button,
  Table,
  message,
  Modal,
  Space,
} from 'antd';
import { PlusOutlined, SyncOutlined } from '@ant-design/icons';

const RechargeAmountSetting = () => {
  const [modalForm] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([
    {
      id: 1,
      amount: 20.0,
      createTime: '2026-01-09T08:45:54...',
    },
    {
      id: 2,
      amount: 100.0,
      createTime: '2026-01-09T08:45:59...',
    },
  ]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 2,
  });

  // 刷新
  const handleRefresh = () => {
    message.success('刷新成功');
  };

  // 提交添加金额
  const handleAddSubmit = () => {
    modalForm.validateFields()
      .then(values => {
        const newAmount = values.amount;
        // 限制最多9个快捷金额
        if (data.length >= 9) {
          message.error('最多只能设置9个快捷充值金额');
          return;
        }
        // 模拟接口提交
        setLoading(true);
        setTimeout(() => {
          const newData = [
            ...data,
            {
              id: Date.now(),
              amount: newAmount,
              createTime: new Date().toISOString(),
            },
          ].sort((a, b) => a.amount - b.amount); // 自动从小到大排序
          setData(newData);
          setLoading(false);
          setVisible(false);
          modalForm.resetFields();
          message.success('添加成功');
        }, 500);
      })
      .catch(() => {
        message.error('请输入有效金额');
      });
  };

  // 删除金额
  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id));
    message.success('删除成功');
  };

  // 表格列配置
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: '金额(USDT)',
      dataIndex: 'amount',
      key: 'amount',
      render: (val) => `${val.toFixed(2)} USDT`,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      sorter: true,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          删除
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 说明文字 */}
      <div style={{ marginBottom: 16, padding: 16, background: '#fafafa', borderRadius: 4 }}>
        <p style={{ margin: 0, color: '#666' }}>
          最多可以设置9个快捷充值金额，金额会按照从小到大排序显示在机器人中。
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
            添加金额
          </Button>
          <Button icon={<SyncOutlined />} onClick={handleRefresh}>
            刷新
          </Button>
        </Space>
      </div>

      {/* 金额列表表格 */}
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

      {/* 添加快捷充值金额弹窗 */}
      <Modal
        title="添加快捷充值金额"
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Form form={modalForm} layout="vertical">
          <Form.Item
            name="amount"
            label="充值金额"
            rules={[
              { required: true, message: '请输入金额' },
              { type: 'number', min: 0.01, message: '金额必须大于0' },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入金额(USDT)"
              step={0.01}
              precision={2}
            />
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
              <Button onClick={() => modalForm.resetFields()}>
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default RechargeAmountSetting;