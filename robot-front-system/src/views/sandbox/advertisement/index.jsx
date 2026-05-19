import React, { useState } from 'react';
import {
  Form,
  Radio,
  Input,
  Button,
  message,
  Space,
} from 'antd';

const { TextArea } = Input;

const AdvertPushManage = () => {
  const [form] = Form.useForm();
  const [mediaType, setMediaType] = useState('none');
  const [buttonList, setButtonList] = useState([{ id: 1, text: '', link: '' }]);

  // 添加按钮行
  const addButtonRow = () => {
    const newId = Date.now();
    setButtonList([...buttonList, { id: newId, text: '', link: '' }]);
  };

  // 删除按钮行
  const deleteButtonRow = (id) => {
    setButtonList(buttonList.filter(item => item.id !== id));
  };

  // 在当前行添加按钮（这里简化为追加一行）
  const addButtonAtRow = () => {
    addButtonRow();
  };

  // 提交广告
  const handleSubmit = () => {
    form.validateFields().then(values => {
      console.log('广告配置：', {
        mediaType,
        ...values,
        buttonList,
      });
      message.success('广告推送配置已提交');
    });
  };

  // 重置表单
  const handleReset = () => {
    form.resetFields();
    setMediaType('none');
    setButtonList([{ id: 1, text: '', link: '' }]);
    message.info('表单已重置');
  };

  return (
    <div style={{ padding: 24, maxWidth: 600 }}>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ mediaType: 'none' }}
      >
        {/* 媒体类型 */}
        <Form.Item label="媒体类型">
          <Radio.Group
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
          >
            <Radio value="none">无</Radio>
            <Radio value="image">图片</Radio>
            <Radio value="video">视频</Radio>
          </Radio.Group>
        </Form.Item>

        {/* 广告文本 */}
        <Form.Item
          label="广告文本"
          name="advertText"
          rules={[{ required: true, message: '请输入广告文本' }]}
        >
          <TextArea
            rows={6}
            placeholder="请输入广告文本内容（支持Markdown格式）"
          />
        </Form.Item>
        <div style={{ fontSize: 12, color: '#666', marginBottom: 16 }}>
          支持Markdown格式：*粗体* _斜体_ `代码` [链接(url)]
        </div>

        {/* 链接按钮列表 */}
        <Form.Item label="链接按钮">
          {buttonList.map((item, index) => (
            <div key={item.id} style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1 }}>
                <Input
                  placeholder="按钮文本"
                  value={item.text}
                  onChange={(e) => {
                    const newList = [...buttonList];
                    newList[index].text = e.target.value;
                    setButtonList(newList);
                  }}
                  style={{ marginBottom: 8 }}
                />
                <Input
                  placeholder="链接地址"
                  value={item.link}
                  onChange={(e) => {
                    const newList = [...buttonList];
                    newList[index].link = e.target.value;
                    setButtonList(newList);
                  }}
                />
              </div>
              <Button
                danger
                onClick={() => deleteButtonRow(item.id)}
              >
                删除
              </Button>
            </div>
          ))}
        </Form.Item>

        {/* 按钮操作 */}
        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" onClick={addButtonRow}>
              添加一行
            </Button>
            <Button onClick={addButtonAtRow}>
              在当前行添加按钮
            </Button>
          </Space>
        </div>

        {/* 提交/重置按钮 */}
        <Space>
          <Button
            type="primary"
            danger
            onClick={handleSubmit}
            size="large"
          >
            立即推送
          </Button>
          <Button onClick={handleReset} size="large">
            重置
          </Button>
        </Space>
      </Form>
    </div>
  );
};

export default AdvertPushManage;