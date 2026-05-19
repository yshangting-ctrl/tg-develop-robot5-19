import React, { useState, useEffect } from 'react';
import { 
  Card, Form, Input, Button, Switch, InputNumber, 
  Table, Modal, Space, message, Select, Divider,
  Typography, Row, Col, Popconfirm 
} from 'antd';
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, 
  SaveOutlined, SortAscendingOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

export default function BotManage() {
  // ========== 机器人核心配置 ==========
  const [configForm] = Form.useForm();
  const [configLoading, setConfigLoading] = useState(false);
  
  // ========== 菜单管理 ==========
  const [menuList, setMenuList] = useState([]);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [menuForm] = Form.useForm();
  const [menuLoading, setMenuLoading] = useState(false);
  const [currentMenuId, setCurrentMenuId] = useState('');

  // ========== 获取机器人配置 ==========
  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/admin/bot/config');
      const result = await res.json();
      if (result.code === 200) {
        configForm.setFieldsValue(result.data);
      }
    } catch (err) {
      message.error('获取配置失败');
    }
  };

  // ========== 获取菜单列表 ==========
  const fetchMenuList = async () => {
    try {
      const res = await fetch('/api/admin/bot/menu');
      const result = await res.json();
      if (result.code === 200) {
        setMenuList(result.data);
      }
    } catch (err) {
      message.error('获取菜单列表失败');
    }
  };

  // ========== 页面加载 ==========
  useEffect(() => {
    fetchConfig();
    fetchMenuList();
  }, []);

  // ========== 保存机器人配置（Token/欢迎语） ==========
  const saveConfig = async () => {
    try {
      setConfigLoading(true);
      const values = await configForm.validateFields();
      const res = await fetch('/api/admin/bot/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const result = await res.json();
      if (result.code === 200) {
        message.success(result.message);
        fetchConfig();
      } else {
        message.error(result.message);
      }
    } catch (err) {
      message.error('保存失败');
    } finally {
      setConfigLoading(false);
    }
  };

  // ========== 重启机器人 ==========
  const restartBot = async () => {
    try {
      const res = await fetch('/api/admin/bot/restart', { method: 'POST' });
      const result = await res.json();
      message.success(result.message);
    } catch (err) {
      message.error('重启失败');
    }
  };

  // ========== 菜单操作 ==========
  // 新增/编辑菜单
  const handleMenuEdit = (record = {}) => {
    setCurrentMenuId(record._id || '');
    menuForm.setFieldsValue({
      buttonText: record.buttonText || '',
      page: record.page || 1,
      sort: record.sort || 0,
      eventType: record.eventType || 'text',
      eventContent: record.eventContent || '',
      isShow: record.isShow === undefined ? 1 : record.isShow
    });
    setMenuModalVisible(true);
  };

  // 保存菜单
  const saveMenu = async () => {
    try {
      setMenuLoading(true);
      const values = await menuForm.validateFields();
      const url = currentMenuId 
        ? `/api/admin/bot/menu/${currentMenuId}` 
        : '/api/admin/bot/menu';
      const method = currentMenuId ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      
      const result = await res.json();
      if (result.code === 200) {
        message.success(result.message);
        setMenuModalVisible(false);
        fetchMenuList();
        menuForm.resetFields();
        setCurrentMenuId('');
      } else {
        message.error(result.message);
      }
    } catch (err) {
      message.error('保存菜单失败');
    } finally {
      setMenuLoading(false);
    }
  };

  // 删除菜单
  const deleteMenu = async (id) => {
    try {
      const res = await fetch(`/api/admin/bot/menu/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (result.code === 200) {
        message.success(result.message);
        fetchMenuList();
      } else {
        message.error(result.message);
      }
    } catch (err) {
      message.error('删除失败');
    }
  };

  // ========== 菜单表格列 ==========
  const menuColumns = [
    {
      title: '按钮文字',
      dataIndex: 'buttonText',
      key: 'buttonText',
      width: 180
    },
    {
      title: '页码',
      dataIndex: 'page',
      key: 'page',
      width: 80,
      render: (val) => `第${val}页`
    },
    {
      title: '事件类型',
      dataIndex: 'eventType',
      key: 'eventType',
      width: 120,
      render: (val) => {
        const map = { text: '文字回复', link: '链接', callback: '回调事件' };
        return map[val] || val;
      }
    },
    {
      title: '事件内容',
      dataIndex: 'eventContent',
      key: 'eventContent',
      ellipsis: true
    },
    {
      title: '状态',
      dataIndex: 'isShow',
      key: 'isShow',
      width: 80,
      render: (val) => val === 1 ? '显示' : '隐藏'
    },
    {
      title: '排序',
      dataIndex: 'sort',
      key: 'sort',
      width: 80
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="text" 
            icon={<EditOutlined />} 
            onClick={() => handleMenuEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定删除该菜单？"
            onConfirm={() => deleteMenu(record._id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="text" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* 机器人核心配置卡片 */}
      <Card title="机器人核心配置" style={{ marginBottom: 24 }}>
        <Form form={configForm} layout="vertical">
          <Row gutter={24}>
            <Col span={8}>
              <Form.Item
                name="botName"
                label="机器人名称"
                rules={[{ required: true, message: '请输入机器人名称' }]}
              >
                <Input placeholder="如：我的TG机器人" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="botToken"
                label="机器人Token"
                rules={[{ required: true, message: '请输入TG机器人Token' }]}
              >
                <Input 
                  placeholder="格式：123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="status"
                label="机器人状态"
                valuePropName="checked"
                getValueProps={(val) => ({ checked: val === 1 })}
              >
                <Switch 
                  checkedChildren="启用" 
                  unCheckedChildren="禁用" 
                  style={{ marginTop: 24 }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="welcomeText"
            label="欢迎语（/start触发）"
            rules={[{ required: true, message: '请输入欢迎语' }]}
          >
            <Input.TextArea rows={3} placeholder="用户发送/start时显示的欢迎语" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                icon={<SaveOutlined />} 
                onClick={saveConfig}
                loading={configLoading}
              >
                保存配置
              </Button>
              <Button 
                onClick={restartBot}
                style={{ background: '#1890ff', color: '#fff' }}
              >
                重启机器人
              </Button>
              <Text type="secondary">代理地址：固定为 http://127.0.0.1:7892</Text>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      {/* 菜单管理卡片 */}
      <Card title="机器人菜单管理">
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={() => handleMenuEdit({})}
          >
            添加菜单按钮
          </Button>
          <Button 
            icon={<SortAscendingOutlined />}
            onClick={() => message.info('排序功能可直接编辑表格内排序值')}
          >
            调整排序
          </Button>
        </div>

        <Table
          columns={menuColumns}
          dataSource={menuList}
          rowKey="_id"
          pagination={{ pageSize: 10 }}
          bordered
        />
      </Card>

      {/* 菜单编辑弹窗 */}
      <Modal
        title={currentMenuId ? '编辑菜单按钮' : '添加菜单按钮'}
        open={menuModalVisible}
        onOk={saveMenu}
        onCancel={() => {
          setMenuModalVisible(false);
          setCurrentMenuId('');
          menuForm.resetFields();
        }}
        confirmLoading={menuLoading}
        width={600}
      >
        <Form 
          form={menuForm} 
          layout="vertical"
          initialValues={{ page: 1, sort: 0, eventType: 'text', isShow: 1 }}
        >
          <Form.Item
            name="buttonText"
            label="按钮文字"
            rules={[{ required: true, message: '请输入按钮显示文字' }]}
          >
            <Input placeholder="如：直登|协议、用户中心" />
          </Form.Item>

          <Row gutter={24}>
            <Col span={8}>
              <Form.Item
                name="page"
                label="所属页码"
                rules={[{ required: true, message: '请选择页码' }]}
              >
                <InputNumber min={1} max={10} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="sort"
                label="排序值"
                rules={[{ required: true, message: '请输入排序值' }]}
              >
                <InputNumber min={0} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="isShow"
                label="是否显示"
                valuePropName="checked"
                getValueProps={(val) => ({ checked: val === 1 })}
              >
                <Switch checkedChildren="显示" unCheckedChildren="隐藏" />
              </Form.Item>
            </Col>
          </Row>

          <Divider>点击事件配置</Divider>

          <Form.Item
            name="eventType"
            label="事件类型"
            rules={[{ required: true, message: '请选择事件类型' }]}
          >
            <Select>
              <Option value="text">文字回复</Option>
              <Option value="link">链接回复</Option>
              <Option value="callback">回调事件（扩展）</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="eventContent"
            rules={[{ required: true, message: '请输入事件内容' }]}
          >
            <Input.TextArea 
              rows={3} 
              placeholder="输入回复文字、链接或回调标识"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}