import React, { useState, useEffect } from 'react';
import {
  Form,
  Input,
  Button,
  Table,
  message,
  Modal,
  Space,
} from 'antd';
import { PlusOutlined, SyncOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

// 工具函数：格式化时间
const formatTime = (time) => {
  const date = new Date(time);
  return date.toLocaleString();
};

const CategoryManage = () => {
  const [form] = Form.useForm();
  const [modalForm] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  // 真实数据
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
    showSizeChanger: true,
    pageSizeOptions: ['10', '20', '50'],
    showTotal: (total) => `共 ${total} 条`,
  });

  // ========== 【核心】获取后端列表 ==========
  const getList = async () => {
    try {
      const res = await fetch('/api/category/list');
      const result = await res.json();
      if (result.code === 200) {
        setData(result.data);
        setPagination({
          ...pagination,
          total: result.data.length,
        });
      } else {
        message.error(result.message || '获取失败');
      }
    } catch (err) {
      message.error('网络错误，获取分类列表失败');
    }
  };

  // 页面加载时自动获取数据
  useEffect(() => {
    getList();
  }, []);

  // 刷新
  const handleRefresh = () => {
    getList();
    message.success('刷新成功');
  };

  // 打开添加弹窗
  const handleAdd = () => {
    setIsEdit(false);
    setCurrentRecord(null);
    modalForm.resetFields();
    setVisible(true);
  };

  // 打开编辑弹窗
  const handleEdit = (record) => {
    setIsEdit(true);
    setCurrentRecord(record);
    modalForm.setFieldsValue({
      categoryId: record.categoryId,
      name: record.name,
    });
    setVisible(true);
  };

  // ========== 提交：添加 / 编辑 ==========
  const handleSubmit = async () => {
    try {
      const values = await modalForm.validateFields();
      setLoading(true);

      if (isEdit && currentRecord) {
        // 编辑 - 调用后端接口
        const res = await fetch(`/api/category/update/${currentRecord._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });
        const result = await res.json();
        if (result.code === 200) {
          message.success('编辑成功');
        } else {
          message.error(result.message);
        }
      } else {
        // 添加 - 调用后端接口
        const res = await fetch('/api/category/add', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });
        const result = await res.json();
        if (result.code === 200) {
          message.success('添加成功');
        } else {
          message.error(result.message);
        }
      }

      // 操作完成后刷新列表 & 关闭弹窗
      setLoading(false);
      setVisible(false);
      modalForm.resetFields();
      getList();
    } catch (err) {
      message.error('请填写完整信息');
      setLoading(false);
    }
  };

  // ========== 删除分类 ==========
  const handleDelete = async (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该分类吗？',
      onOk: async () => {
        try {
          const res = await fetch(`/api/category/delete/${id}`, {
            method: 'DELETE',
          });
          const result = await res.json();
          if (result.code === 200) {
            message.success('删除成功');
            getList(); // 刷新列表
          } else {
            message.error(result.message);
          }
        } catch (err) {
          message.error('删除失败');
        }
      },
    });
  };

  // 表格列配置
  const columns = [
    {
      title: 'ID',
      dataIndex: '_id',
      key: '_id',
      width: 260,
    },
    {
      title: '分类ID',
      dataIndex: 'categoryId',
      key: 'categoryId',
      sorter: (a, b) => a.categoryId - b.categoryId,
    },
    {
      title: '分类名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (text) => formatTime(text),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            type="primary"
            style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record._id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 16, padding: 16, background: '#fafafa', borderRadius: 4 }}>
        <p style={{ margin: 0, color: '#666' }}>
          分类按ID从小到大排序显示在机器人中，分类超过10个会自动分页。
        </p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            添加分类
          </Button>
          <Button icon={<SyncOutlined />} onClick={handleRefresh}>
            刷新
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={data}
        rowKey="_id"
        pagination={{
          ...pagination,
          onChange: (page, pageSize) => {
            setPagination({ ...pagination, current: page, pageSize });
          },
        }}
      />

      <Modal
        title={isEdit ? '编辑分类' : '添加分类'}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={handleSubmit}
        confirmLoading={loading}
      >
        <Form form={modalForm} layout="vertical">
          <Form.Item
            name="categoryId"
            label="分类ID"
            rules={[{ required: true, message: '请输入分类ID' }]}
          >
            <Input placeholder="请输入分类ID" type="number" />
          </Form.Item>
          <Form.Item
            name="name"
            label="分类名称"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input placeholder="请输入分类名称" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CategoryManage;