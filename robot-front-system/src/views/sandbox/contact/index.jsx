import React, { useState, useEffect } from 'react';
import {
  Form,
  Input,
  Switch,
  Button,
  message,
  Card,
  Space,
  Divider,
} from 'antd';

const { TextArea } = Input;

// 联系客服配置（Telegram 机器人专用）
const ContactServiceConfig = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 初始化加载配置
  useEffect(() => {
    // 模拟从后端获取配置
    form.setFieldsValue({
      openContactService: true,
      telegramBotUsername: 'shop_service_bot',
      telegramAdminId: '7244416496',
      serviceWelcomeText: '您好！有什么可以帮助您的吗？\n请直接发送问题，客服会尽快回复您~',
      autoReplyText: '客服正在忙碌中，请耐心等待，我们会尽快回复您！',
      openAutoReply: true,
    });
  }, [form]);

  // 保存配置
  const handleSubmit = () => {
    form.validateFields().then(values => {
      setLoading(true);
      
      // 模拟提交后端
      setTimeout(() => {
        console.log('客服配置保存成功：', values);
        message.success('联系客服配置保存成功！');
        setLoading(false);
      }, 800);
    });
  };

  // 重置表单
  const handleReset = () => {
    form.resetFields();
    message.info('表单已重置');
  };

  return (
    <div style={{ padding: 24 }}>
      <Card 
        title="📞 联系客服配置" 
        style={{ maxWidth: 700, margin: '0 auto' }}
      >
        <Form
          form={form}
          layout="vertical"
        >
          {/* 总开关 */}
          <Form.Item
            name="openContactService"
            label="是否开启联系客服功能"
            valuePropName="checked"
          >
            <Switch checkedChildren="开启" unCheckedChildren="关闭" />
          </Form.Item>

          <Divider>Telegram 客服配置</Divider>

          {/* 机器人用户名 */}
          <Form.Item
            name="telegramBotUsername"
            label="Telegram 客服机器人用户名"
            rules={[{ required: true, message: '请输入客服机器人用户名' }]}
          >
            <Input placeholder="例如：shop_service_bot" />
          </Form.Item>

          {/* 管理员ID */}
          <Form.Item
            name="telegramAdminId"
            label="客服接收消息的 Telegram ID"
            rules={[{ required: true, message: '请输入管理员ID' }]}
          >
            <Input placeholder="例如：7244416496" />
          </Form.Item>

          <Divider>消息文案配置</Divider>

          {/* 欢迎语 */}
          <Form.Item
            name="serviceWelcomeText"
            label="客服欢迎语"
            rules={[{ required: true, message: '请输入客服欢迎语' }]}
          >
            <TextArea rows={4} placeholder="用户点击联系客服时发送的欢迎语" />
          </Form.Item>

          {/* 自动回复开关 */}
          <Form.Item
            name="openAutoReply"
            label="是否开启自动回复"
            valuePropName="checked"
          >
            <Switch checkedChildren="开启" unCheckedChildren="关闭" />
          </Form.Item>

          {/* 自动回复内容 */}
          <Form.Item
            name="autoReplyText"
            label="自动回复内容"
            rules={[{ required: true, message: '请输入自动回复内容' }]}
          >
            <TextArea rows={4} placeholder="客服不在线时自动回复的内容" />
          </Form.Item>

          <Divider />

          {/* 按钮 */}
          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                loading={loading} 
                onClick={handleSubmit}
                size="large"
              >
                保存配置
              </Button>
              <Button onClick={handleReset} size="large">
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ContactServiceConfig;