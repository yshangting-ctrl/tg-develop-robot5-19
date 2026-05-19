import React, { useState } from 'react';
import {
  Form,
  Input,
  Button,
  Table,
  message,
  Space,
  Card,
} from 'antd';

const SystemConfig = () => {
  const [form] = Form.useForm();
  const [apiConfigForm] = Form.useForm();

  // 发货群组数据
  const [deliveryGroups, setDeliveryGroups] = useState([
    {
      id: 1,
      groupId: '-1003397180697',
      groupName: '发货群组',
      addTime: '2026-01-09T08:45:12...',
    },
  ]);

  // 推送群组数据
  const [pushGroups, setPushGroups] = useState([
    {
      id: 1,
      groupId: '-1002970739199',
      groupName: '推送群组',
      addTime: '2026-01-09T08:45:32...',
    },
  ]);

  // API配置初始值
  const initialApiConfig = {
    baiduTranslateAppId: '',
    baiduTranslateSecret: '',
    tronGridApiKey: 'b808f272-977b-495b-9e04-273274acc98c',
  };

  // 保存API配置
  const handleSaveApiConfig = () => {
    apiConfigForm.validateFields()
      .then(values => {
        console.log('保存API配置:', values);
        message.success('配置保存成功');
      })
      .catch(() => {
        message.error('请填写完整配置');
      });
  };

  // 添加发货群组
  const handleAddDeliveryGroup = () => {
    const groupId = form.getFieldValue('deliveryGroupId');
    if (!groupId) {
      message.error('请输入群组ID');
      return;
    }
    if (deliveryGroups.length >= 2) {
      message.error('最多只能添加2个发货群组');
      return;
    }

    const newGroup = {
      id: Date.now(),
      groupId,
      groupName: '发货群组',
      addTime: new Date().toISOString(),
    };
    setDeliveryGroups([...deliveryGroups, newGroup]);
    form.setFieldsValue({ deliveryGroupId: '' });
    message.success('添加成功');
  };

  // 删除发货群组
  const handleDeleteDeliveryGroup = (id) => {
    setDeliveryGroups(deliveryGroups.filter(item => item.id !== id));
    message.success('删除成功');
  };

  // 添加推送群组
  const handleAddPushGroup = () => {
    const groupId = form.getFieldValue('pushGroupId');
    if (!groupId) {
      message.error('请输入群组ID');
      return;
    }
    if (pushGroups.length >= 2) {
      message.error('最多只能添加2个推送群组');
      return;
    }

    const newGroup = {
      id: Date.now(),
      groupId,
      groupName: '推送群组',
      addTime: new Date().toISOString(),
    };
    setPushGroups([...pushGroups, newGroup]);
    form.setFieldsValue({ pushGroupId: '' });
    message.success('添加成功');
  };

  // 删除推送群组
  const handleDeletePushGroup = (id) => {
    setPushGroups(pushGroups.filter(item => item.id !== id));
    message.success('删除成功');
  };

  // 表格列配置
  const groupColumns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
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
      title: '添加时间',
      dataIndex: 'addTime',
      key: 'addTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record, deleteFunc) => (
        <Button
          danger
          onClick={() => deleteFunc(record.id)}
        >
          删除
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* API配置卡片 */}
      <Card title="API配置" style={{ marginBottom: 24 }}>
        <Form
          form={apiConfigForm}
          layout="vertical"
          initialValues={initialApiConfig}
        >
          <Form.Item
            label="百度翻译APP ID"
            name="baiduTranslateAppId"
            extra={<a href="https://fanyi-api.baidu.com/" target="_blank" rel="noreferrer">在百度翻译开放平台申请</a>}
          >
            <Input placeholder="请输入百度翻译APP ID" />
          </Form.Item>

          <Form.Item
            label="百度翻译密钥"
            name="baiduTranslateSecret"
            extra={<a href="https://fanyi-api.baidu.com/" target="_blank" rel="noreferrer">在百度翻译开放平台申请</a>}
          >
            <Input placeholder="请输入百度翻译密钥" />
          </Form.Item>

          <Form.Item
            label="TronGrid API密钥"
            name="tronGridApiKey"
            extra="可选，用于提高API请求限制，在TronGrid申请"
          >
            <Input placeholder="请输入TronGrid API密钥" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" onClick={handleSaveApiConfig}>
              保存配置
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Form form={form} layout="vertical">
        {/* 发货群组卡片 */}
        <Card title="发货群组（最多2个，功能待开发）" style={{ marginBottom: 24 }}>
          <Form.Item
            name="deliveryGroupId"
            label="群组ID"
          >
            <Input placeholder="请输入群组ID（负数，如：-1001234567890）" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" onClick={handleAddDeliveryGroup}>
              添加群组
            </Button>
          </Form.Item>

          <Table
            columns={[
              ...groupColumns,
              {
                ...groupColumns[4],
                render: (_, record) => groupColumns[4].render(_, record, handleDeleteDeliveryGroup),
              },
            ]}
            dataSource={deliveryGroups}
            rowKey="id"
            pagination={false}
          />
        </Card>

        {/* 推送群组卡片 */}
        <Card title="推送群组（最多2个）">
          <Form.Item
            name="pushGroupId"
            label="群组ID"
          >
            <Input placeholder="请输入群组ID（负数，如：-1001234567890）" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" onClick={handleAddPushGroup}>
              添加群组
            </Button>
          </Form.Item>

          <Table
            columns={[
              ...groupColumns,
              {
                ...groupColumns[4],
                render: (_, record) => groupColumns[4].render(_, record, handleDeletePushGroup),
              },
            ]}
            dataSource={pushGroups}
            rowKey="id"
            pagination={false}
          />
        </Card>
      </Form>
    </div>
  );
};

export default SystemConfig;