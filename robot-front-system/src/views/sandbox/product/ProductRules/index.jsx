import { Form, Input, Button, message } from 'antd';
import { SaveOutlined, ReloadOutlined } from '@ant-design/icons';

const { TextArea } = Input;

export default function GoodsRuleForm() {
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields()
      .then(values => {
        console.log('保存商品规则：', values.ruleText);
        // 这里可以调用接口提交数据
        message.success('保存配置成功');
      })
      .catch(() => {
        message.error('请输入商品规则文本');
      });
  };

  const handleReset = () => {
    form.resetFields();
    message.info('已重置');
  };

  return (
    <div style={{ maxWidth: 800, margin: 20 }}>
      <Form form={form} layout="vertical">
        <Form.Item
          label="商品规则"
          name="ruleText"
          rules={[{ required: true, message: '请输入商品规则文本' }]}
        >
          <TextArea
            rows={12}
            placeholder="请输入商品规则文本"
            style={{ resize: 'none' }}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={handleSave}
            style={{ marginRight: 12 }}
          >
            保存配置
          </Button>
          <Button icon={<ReloadOutlined />} onClick={handleReset}>
            重置
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}