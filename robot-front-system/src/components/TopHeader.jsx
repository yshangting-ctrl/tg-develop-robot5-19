import React from 'react'
import { useNavigate } from 'react-router-dom'
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, PoweroffOutlined } from '@ant-design/icons';
import { Button, Layout, Dropdown, Avatar, Space, message } from 'antd';
const { Header } = Layout;

export default function TopHeader({ collapsed, setCollapsed }) {
  const navigate = useNavigate()
  // 用户下拉菜单
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
      onClick: () => navigate('/home'),
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <PoweroffOutlined />,
      label: '退出登录',
      onClick: () => {
        message.success('已退出登录');
        // 这里写退出逻辑：清除token、跳转到登录页
        navigate('/login');
      }
    },
  ];

  return (
    <Header 
      style={{ 
        padding: '0 16px', 
        background: '#2A394D', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between' 
      }}
    >
      {/* 左侧折叠按钮 */}
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={() => setCollapsed(!collapsed)}
        style={{
          fontSize: '16px',
          width: 64,
          height: 64,
          color: '#fff'
        }}
      />

      {/* 右侧用户信息 */}
      <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 8, 
          cursor: 'pointer', 
          color: '#fff' 
        }}>
          <Avatar size="small" icon={<UserOutlined />} />
          <span>admin</span>
        </div>
      </Dropdown>
    </Header>
  )
}