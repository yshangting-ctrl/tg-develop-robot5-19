import React, { useState, useEffect } from 'react';
import {
  Button,
  Table,
  Input,
  Select,
  message,
  Modal,
  Form,
  InputNumber,
  Space,
  Switch,
} from 'antd';
import { PlusOutlined, SyncOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { Option } = Select;

// 时间格式化
const formatTime = (time) => {
  return new Date(time).toLocaleString();
};

const ProductManage = () => {
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  // 真实数据
  const [data, setData] = useState([]);
  const [categoryList, setCategoryList] = useState([]); // 分类列表

  // ========== 1. 获取商品列表 ==========
  const getProductList = async (categoryId) => {
    try {
      let url = '/api/product/list';
      if (categoryId !== undefined) url += `?categoryId=${categoryId}`;

      const res = await fetch(url);
      const result = await res.json();
      if (result.code === 200) {
        setData(result.data);
      }
    } catch (err) {
      message.error('获取商品列表失败');
    }
  };

  // ========== 2. 获取分类（下拉框自动加载） ==========
  const getCategoryList = async () => {
    try {
      const res = await fetch('/api/category/list');
      const result = await res.json();
      if (result.code === 200) {
        setCategoryList(result.data);
      }
    } catch (err) {
      message.error('获取分类失败');
    }
  };

  // 页面加载
  useEffect(() => {
    getProductList();
    getCategoryList();
  }, []);

  // ========== 3. 搜索 ==========
  const handleSearch = () => {
    const values = searchForm.getFieldsValue();
    getProductList(values.categoryId);
  };

  // ========== 4. 刷新 ==========
  const handleRefresh = () => {
    searchForm.resetFields();
    getProductList();
    message.success('刷新成功');
  };

  // ========== 5. 编辑 ==========
  const handleEdit = (record) => {
    setIsEdit(true);
    setCurrentProduct(record);
    form.setFieldsValue({
      categoryId: record.categoryId,
      name: record.name,
      price: record.price,
      wholesalePrice: record.wholesalePrice,
      stock: record.stock,
      deliveryType: record.deliveryType,
      description: record.description,
    });
    setVisible(true);
  };

  // ========== 6. 删除 ==========
  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该商品吗？',
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await fetch(`/api/product/delete/${id}`, {
            method: 'DELETE',
          });
          message.success('删除成功');
          getProductList();
        } catch (err) {
          message.error('删除失败');
        }
      },
    });
  };

  // ========== 7. 切换商品状态（启用/禁用） ==========
  const handleChangeStatus = async (id, newStatus) => {
    const text = newStatus === 1 ? '启用' : '禁用';
    try {
      const res = await fetch(`/api/product/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const result = await res.json();
      if (result.code === 200) {
        message.success(`${text}成功`);
        getProductList();
      } else {
        message.error(result.message || `${text}失败`);
      }
    } catch (err) {
      message.error(`${text}失败`);
    }
  };

  // ========== 8. 提交（新增/编辑） ==========
  const handleAdd = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // 根据分类ID获取分类名称
      const currCategory = categoryList.find(
        (c) => c.categoryId === values.categoryId
      );
      const categoryName = currCategory?.name || '';

      const postData = { ...values, categoryName };

      if (isEdit && currentProduct) {
        // 编辑
        await fetch(`/api/product/update/${currentProduct._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(postData),
        });
        message.success('编辑成功');
      } else {
        // 新增
        await fetch('/api/product/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(postData),
        });
        message.success('添加成功');
      }

      setLoading(false);
      setVisible(false);
      form.resetFields();
      getProductList();
    } catch (err) {
      setLoading(false);
    }
  };

  // 表格列
  const columns = [
    {
      title: 'ID',
      dataIndex: '_id',
      key: '_id',
      width: 260,
    },
    {
      title: '分类名称',
      dataIndex: 'categoryName',
      key: 'categoryName',
    },
    {
      title: '分类ID',
      dataIndex: 'categoryId',
      key: 'categoryId',
    },
    {
      title: '商品名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '单价(USDT)',
      dataIndex: 'price',
      key: 'price',
      render: (val) => val?.toFixed(2) || '0.00',
    },
    {
      title: '群价(USDT)',
      dataIndex: 'wholesalePrice',
      key: 'wholesalePrice',
      render: (val) => (val ? val.toFixed(2) : '-'),
    },
    {
      title: '库存',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: '发货方式',
      dataIndex: 'deliveryType',
      key: 'deliveryType',
    },
    {
      title: '卡密总数',
      dataIndex: 'keyTotal',
      render: (v) => v || 0,
    },
    {
      title: '已用卡密',
      dataIndex: 'keyUsed',
      render: (v) => v || 0,
    },
    {
      title: '文件总数',
      dataIndex: 'fileTotal',
      render: (v) => v || 0,
    },
    {
      title: '已用文件',
      dataIndex: 'fileUsed',
      render: (v) => v || 0,
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status, record) => (
        <Space>
          <Switch
            checked={status === 1}
            checkedChildren="启用"
            unCheckedChildren="禁用"
            onChange={(checked) => {
              Modal.confirm({
                title: `确认${checked ? '启用' : '禁用'}`,
                content: `确定要将该商品${checked ? '启用' : '禁用'}吗？`,
                onOk: () => handleChangeStatus(record._id, checked ? 1 : 0),
              });
            }}
          />
        </Space>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      render: (t) => formatTime(t),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, r) => (
        <Space>
          <Button
            size="small"
            type="primary"
            style={{ backgroundColor: '#52c41a' }}
            icon={<EditOutlined />}
            onClick={() => handleEdit(r)}
          >
            编辑
          </Button>
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(r._id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 搜索 */}
      <div style={{ marginBottom: 16 }}>
        <Form form={searchForm} layout="inline">
          <Form.Item name="categoryId" label="分类ID">
            <Select style={{ width: 240 }} placeholder="全部" allowClear>
              {categoryList.map((c) => (
                <Option key={c.categoryId} value={c.categoryId}>
                  {c.categoryId} - {c.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" onClick={handleSearch}>
              搜索
            </Button>
          </Form.Item>
        </Form>
      </div>

      {/* 按钮 */}
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setIsEdit(false);
              setCurrentProduct(null);
              form.resetFields();
              setVisible(true);
            }}
          >
            添加商品
          </Button>
          <Button icon={<SyncOutlined />} onClick={handleRefresh}>
            刷新
          </Button>
        </Space>
      </div>

      {/* 表格 */}
      <Table
        columns={columns}
        dataSource={data}
        rowKey="_id"
        pagination={{
          current: 1,
          pageSize: 15,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
        }}
      />

      {/* 弹窗 */}
      <Modal
        title={isEdit ? '编辑商品' : '添加商品'}
        open={visible}
        onCancel={() => setVisible(false)}
        confirmLoading={loading}
        onOk={handleAdd}
        okText="提交"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="categoryId"
            label="商品分类"
            rules={[{ required: true }]}
          >
            <Select placeholder="请选择分类">
              {categoryList.map((c) => (
                <Option key={c.categoryId} value={c.categoryId}>
                  {c.name} (ID:{c.categoryId})
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="name" label="商品名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="description" label="商品描述">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item name="price" label="单价" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={0} step={0.01} />
          </Form.Item>

          <Form.Item name="wholesalePrice" label="群价">
            <InputNumber style={{ width: '100%' }} min={0} step={0.01} />
          </Form.Item>

          <Form.Item name="stock" label="库存" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>

          <Form.Item
            name="deliveryType"
            label="发货方式"
            rules={[{ required: true }]}
          >
            <Select>
              <Option value="文本">文本发货</Option>
              <Option value="人工">人工发货</Option>
              <Option value="文件">文件发货</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductManage;