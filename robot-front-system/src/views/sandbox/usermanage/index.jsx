import React, { useState } from 'react';
import {
  Table,
  Button,
  Input,
  Select,
  Form,
  Modal,
  message,
  Space,
  Tag,
  Popconfirm,
} from 'antd';
import {
  SearchOutlined,
  SyncOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  DollarCircleOutlined,
} from '@ant-design/icons';

const { Option } = Select;
const { Search } = Input;

const UserManage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [rechargeModalVisible, setRechargeModalVisible] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  // 模拟用户数据
  const [data, setData] = useState([
    {
      id: 1,
      userId: '7244416496',
      username: 'hwxc129',
      phone: '',
      balance: '100.00',
      orderCount: 12,
      status: '1',
      createTime: '2026-01-09 08:50:35',
      lastLoginTime: '2026-01-09 10:20:15',
    },
    {
      id: 2,
      userId: '1008611',
      username: 'telegram_user01',
      phone: '',
      balance: '25.50',
      orderCount: 3,
      status: '1',
      createTime: '2026-01-08 15:20:10',
      lastLoginTime: '2026-01-09 09:10:05',
    },
    {
      id: 3,
      userId: '123456789',
      username: '游客_abc',
      phone: '',
      balance: '0.00',
      orderCount: 0,
      status: '0',
      createTime: '2026-01-07 20:10:00',
      lastLoginTime: '2026-01-07 20:10:00',
    },
  ]);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 15,
    total: 3,
    showSizeChanger: true,
    pageSizeOptions: ['10', '15', '20', '50'],
    showTotal: (total) => `共 ${total} 条用户`,
  });

  // 刷新列表
  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('用户列表刷新成功');
    }, 500);
  };

  // 搜索
  const handleSearch = (value) => {
    message.info(`搜索：${value}`);
  };

  // 编辑用户
  const handleEdit = (record) => {
    setIsEdit(true);
    setCurrentUser(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  // 充值余额
  const handleRecharge = (record) => {
    setCurrentUser(record);
    form.setFieldsValue({ userId: record.userId, username: record.username });
    setRechargeModalVisible(true);
  };

  // 提交保存用户
  const handleSaveUser = () => {
    form.validateFields().then((values) => {
      const newData = [...data];
      if (isEdit) {
        const index = newData.findIndex((item) => item.id === currentUser.id);
        newData[index] = { ...newData[index], ...values };
      } else {
        newData.push({
          id: Date.now(),
          ...values,
          balance: '0.00',
          orderCount: 0,
          createTime: new Date().toLocaleString(),
          lastLoginTime: new Date().toLocaleString(),
        });
      }
      setData(newData);
      setModalVisible(false);
      message.success(isEdit ? '用户修改成功' : '用户添加成功');
    });
  };

  // 提交充值
  const handleSubmitRecharge = () => {
    form.validateFields().then((values) => {
      const newData = data.map((item) => {
        if (item.userId === currentUser.userId) {
          const newBalance = (parseFloat(item.balance) + parseFloat(values.rechargeAmount)).toFixed(2);
          return { ...item, balance: newBalance };
        }
        return item;
      });
      setData(newData);
      setRechargeModalVisible(false);
      message.success('充值成功');
    });
  };

  // 封禁/解封用户
  const handleChangeStatus = (record) => {
    const newData = data.map((item) => {
      if (item.id === record.id) {
        return { ...item, status: item.status === '1' ? '0' : '1' };
      }
      return item;
    });
    setData(newData);
    message.success(record.status === '1' ? '已封禁用户' : '已解封用户');
  };

  // 删除用户
  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
    message.success('删除成功');
  };

  // 表格列
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: 'Telegram ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '余额(USDT)',
      dataIndex: 'balance',
      key: 'balance',
      render: (val) => <span style={{ color: '#1677ff', fontWeight: 500 }}>{val}</span>,
    },
    {
      title: '订单数',
      dataIndex: 'orderCount',
      key: 'orderCount',
    },
    {
      title: '账号状态',
      dataIndex: 'status',
      key: 'status',
      render: (val) =>
        val === '1' ? (
          <Tag color="green" icon={<CheckCircleOutlined />}>正常</Tag>
        ) : (
          <Tag color="red" icon={<CloseCircleOutlined />}>已封禁</Tag>
        ),
    },
    {
      title: '注册时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginTime',
      key: 'lastLoginTime',
    },
    {
      title: '操作',
      key: 'action',
      width: 380,
      render: (_, record) => (
        <Space size="small">
          <Button size="small" type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button size="small" type="default" icon={<DollarCircleOutlined />} onClick={() => handleRecharge(record)}>
            余额充值
          </Button>
          <Popconfirm
            title={record.status === '1' ? '确定封禁该用户？' : '确定解封该用户？'}
            onConfirm={() => handleChangeStatus(record)}
          >
            <Button size="small" type={record.status === '1' ? 'default' : 'primary'} danger={record.status === '1'}>
              {record.status === '1' ? '封禁' : '解封'}
            </Button>
          </Popconfirm>
          <Popconfirm title="确定删除该用户？" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 搜索 + 操作栏 */}
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Search placeholder="搜索用户ID/用户名" style={{ width: 280 }} onSearch={handleSearch} enterButton />
        <Space>
          <Button icon={<SyncOutlined />} onClick={handleRefresh} loading={loading}>
            刷新
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setIsEdit(false);
              setCurrentUser(null);
              form.resetFields();
              setModalVisible(true);
            }}
          >
            添加用户
          </Button>
        </Space>
      </div>

      {/* 用户列表 */}
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={pagination}
        loading={loading}
        scroll={{ x: 1200 }}
      />

      {/* 添加/编辑用户弹窗 */}
      <Modal
        title={isEdit ? '编辑用户' : '添加用户'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleSaveUser}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="userId" label="Telegram ID" rules={[{ required: true, message: '请输入' }]}>
            <Input placeholder="用户Telegram ID" disabled={isEdit} />
          </Form.Item>
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入' }]}>
            <Input placeholder="用户名" />
          </Form.Item>
          <Form.Item name="phone" label="手机号">
            <Input placeholder="手机号（选填）" />
          </Form.Item>
          <Form.Item name="status" label="状态">
            <Select>
              <Option value="1">正常</Option>
              <Option value="0">封禁</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* 余额充值弹窗 */}
      <Modal
        title="用户余额充值"
        open={rechargeModalVisible}
        onCancel={() => setRechargeModalVisible(false)}
        onOk={handleSubmitRecharge}
      >
        <Form form={form} layout="vertical">
          <Form.Item label="用户ID">
            <Input disabled value={currentUser?.userId} />
          </Form.Item>
          <Form.Item label="用户名">
            <Input disabled value={currentUser?.username} />
          </Form.Item>
          <Form.Item name="rechargeAmount" label="充值金额" rules={[{ required: true }]}>
            <Input type="number" placeholder="请输入充值金额" min={0} step={0.01} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManage;