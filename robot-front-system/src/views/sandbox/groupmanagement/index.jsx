import React, { useState } from 'react';
import {
  Table,
  Button,
  message,
  Space,
  Modal,
  Form,
  Input,
  Select,
  Tag,
} from 'antd';
import {
  SyncOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';

const { Option } = Select;

const GroupManage = () => {
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentGroup, setCurrentGroup] = useState(null);

  // 示例数据
  const [data, setData] = useState([
    {
      id: 1,
      groupId: '-100123456789',
      groupName: 'VIP用户群',
      groupType: '公开群',
      bindUserId: '7244416496',
      bindUsername: 'hwxc129',
      status: 'active',
    },
    {
      id: 2,
      groupId: '-100987654321',
      groupName: '售后支持群',
      groupType: '私有群',
      bindUserId: '1002',
      bindUsername: 'user2',
      status: 'active',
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

  // 刷新
  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('刷新成功');
    }, 500);
  };

  // 打开新增弹窗
  const handleAdd = () => {
    setIsEdit(false);
    setCurrentGroup(null);
    form.resetFields();
    setVisible(true);
  };

  // 打开编辑弹窗
  const handleEdit = (record) => {
    setIsEdit(true);
    setCurrentGroup(record);
    form.setFieldsValue({
      groupId: record.groupId,
      groupName: record.groupName,
      groupType: record.groupType,
      bindUserId: record.bindUserId,
      bindUsername: record.bindUsername,
    });
    setVisible(true);
  };

  // 删除群组
  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该群组吗？',
      onOk: () => {
        setData(data.filter((item) => item.id !== id));
        message.success('删除成功');
      },
    });
  };

  // 提交（新增/编辑）
  const handleSubmit = () => {
    form.validateFields().then((values) => {
      setLoading(true);
      setTimeout(() => {
        if (isEdit && currentGroup) {
          // 编辑模式
          const newData = data.map((item) =>
            item.id === currentGroup.id ? { ...item, ...values } : item
          );
          setData(newData);
          message.success('编辑成功');
        } else {
          // 新增模式
          const newGroup = {
            id: Date.now(),
            ...values,
            status: 'active',
          };
          setData([...data, newGroup]);
          message.success('添加成功');
        }
        setLoading(false);
        setVisible(false);
        form.resetFields();
      }, 500);
    });
  };

  // 表格列配置（与截图完全对应）
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: '群组ID',
      dataIndex: 'groupId',
      key: 'groupId',
    },
    {
      title: '群组名称',
      dataIndex: 'groupName',
      key: 'groupName',
    },
    {
      title: '群组类型',
      dataIndex: 'groupType',
      key: 'groupType',
      render: (val) => {
        const color = val === '公开群' ? 'blue' : 'orange';
        return <Tag color={color}>{val}</Tag>;
      },
    },
    {
      title: '绑定用户ID',
      dataIndex: 'bindUserId',
      key: 'bindUserId',
    },
    {
      title: '绑定用户名',
      dataIndex: 'bindUsername',
      key: 'bindUsername',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (val) => (
        <Tag color={val === 'active' ? 'green' : 'red'}>
          {val === 'active' ? '正常' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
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
      {/* 顶部操作区 */}
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <Button
            type="primary"
            icon={<SyncOutlined />}
            onClick={handleRefresh}
            loading={loading}
          >
            刷新
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            添加群组
          </Button>
        </Space>
      </div>

      {/* 群组列表表格 */}
      <Table
        rowSelection={{
          type: 'checkbox',
        }}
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

      {/* 新增/编辑弹窗 */}
      <Modal
        title={isEdit ? '编辑群组' : '添加群组'}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={handleSubmit}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="groupId"
            label="群组ID"
            rules={[{ required: true, message: '请输入群组ID' }]}
          >
            <Input placeholder="请输入群组ID（如-100123456789）" />
          </Form.Item>
          <Form.Item
            name="groupName"
            label="群组名称"
            rules={[{ required: true, message: '请输入群组名称' }]}
          >
            <Input placeholder="请输入群组名称" />
          </Form.Item>
          <Form.Item
            name="groupType"
            label="群组类型"
            rules={[{ required: true, message: '请选择群组类型' }]}
          >
            <Select placeholder="请选择群组类型">
              <Option value="公开群">公开群</Option>
              <Option value="私有群">私有群</Option>
            </Select>
          </Form.Item>
          <Form.Item name="bindUserId" label="绑定用户ID">
            <Input placeholder="请输入绑定用户ID" />
          </Form.Item>
          <Form.Item name="bindUsername" label="绑定用户名">
            <Input placeholder="请输入绑定用户名" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default GroupManage;