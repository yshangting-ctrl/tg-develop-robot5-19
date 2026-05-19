import React, { useState } from 'react';
import {
  Form,
  Input,
  Select,
  Button,
  Table,
  message,
  Space,
  Modal,
  Upload,
  InputNumber,
} from 'antd';
import { SearchOutlined, SyncOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';

const { Option } = Select;

const StockReplenishManage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  // 示例数据
  const [data, setData] = useState([
    {
      id: 1,
      productNo: '6778',
      categoryName: '测268',
      productName: '6778',
      deliveryType: '文件发货',
      stockStatus: '充足',
      stock: 100,
    },
    {
      id: 2,
      productNo: '+789',
      categoryName: '测268',
      productName: '+789',
      deliveryType: '人工发货',
      stockStatus: '低库存',
      stock: 5,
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

  // 表格列配置（完全按截图）
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: '商品编号',
      dataIndex: 'productNo',
      key: 'productNo',
    },
    {
      title: '分类名称',
      dataIndex: 'categoryName',
      key: 'categoryName',
    },
    {
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
    },
    {
      title: '发货方式',
      dataIndex: 'deliveryType',
      key: 'deliveryType',
    },
    {
      title: '库存状态',
      dataIndex: 'stockStatus',
      key: 'stockStatus',
    },
    {
      title: '当前库存',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="small"
            onClick={() => setModalVisible(true)}
          >
            补货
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
          initialValues={{ deliveryType: 'all' }}
        >
          <Form.Item name="productName" label="商品名称">
            <Input placeholder="请输入商品名称" />
          </Form.Item>
          <Form.Item name="deliveryType" label="发货方式">
            <Select style={{ width: 150 }} placeholder="全部">
              <Option value="all">全部</Option>
              <Option value="文本">文本发货</Option>
              <Option value="人工">人工发货</Option>
              <Option value="文件">文件发货</Option>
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

      {/* 补货列表 */}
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

      {/* 补货弹窗（通用版，可按文本/文件方式补货） */}
      <Modal
        title="商品补货"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form layout="vertical">
          <Form.Item label="补货数量" required>
            <InputNumber
              style={{ width: '100%' }}
              min={1}
              placeholder="请输入补货数量"
            />
          </Form.Item>
          <Form.Item label="文件包（文件发货商品）">
            <Upload accept=".zip" maxCount={1} beforeUpload={() => false}>
              <Button icon={<UploadOutlined />}>上传文件包</Button>
            </Upload>
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" onClick={() => {
                message.success('补货成功');
                setModalVisible(false);
              }}>
                确认补货
              </Button>
              <Button onClick={() => setModalVisible(false)}>取消</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default StockReplenishManage;