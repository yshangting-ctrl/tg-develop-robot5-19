import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // 登录提交（真实接口请求）
  const onFinish = async (values) => {
    const { username, password } = values;
    setLoading(true);

    try {
      // 发送请求到你的 Node.js 后端
      const res = await axios.post('/api/login', {
        username,
        password
      });

      // 请求成功
      message.success('登录成功！');
      
      // 把 token 存到本地
      localStorage.setItem('token', res.data.token);
      
      // 跳转到后台首页
      navigate('/data');

    } catch (err) {
      // 登录失败
      message.error(err.response?.data?.msg || '登录失败，请检查账号密码');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>🤖 机器人管理系统</h1>
          <p>Robot Management System</p>
        </div>

        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="用户名 / admin" 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码 / 123456"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="login-btn"
              block
            >
              登 录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}