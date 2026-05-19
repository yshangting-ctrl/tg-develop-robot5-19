import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppstoreOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  BarChartOutlined,
  SettingOutlined,
  MessageOutlined,
  CustomerServiceOutlined,
  WalletOutlined,
  TransactionOutlined,
  TeamOutlined,
  SoundOutlined,
  RobotOutlined,
} from '@ant-design/icons';
import { Layout, Menu } from 'antd';
const { Sider } = Layout;

export default function SideMenu({ collapsed }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // 菜单点击 => 跳转路由
  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      style={{ background: '#31435B' }}
    >
      {/* Logo 标题 */}
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          fontWeight: 600,
          color: '#ffffff',
          background: 'rgba(0, 0, 0, 0.15)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          marginBottom: 16,
        }}
      >
        🤖 机器人管理系统
      </div>

      {/* 菜单 */}
      <Menu
        theme="dark"
        mode="inline"
        onClick={handleMenuClick}
        selectedKeys={[pathname]}
        style={{ background: 'transparent' }}
        items={[
          {
            key: '/data',
            icon: <BarChartOutlined />,
            label: '数据统计',
          },
          {
            key: '/user',
            icon: <UserOutlined />,
            label: '用户管理',
          },
          {
            key: '/reply',
            icon: <MessageOutlined />,
            label: '开始回复',
          },
          {
            key: '/contact',
            icon: <CustomerServiceOutlined />,
            label: '联系客服配置',
          },
          {
            key: '/wallet',
            icon: <WalletOutlined />,
            label: '钱包地址管理',
          },
          {
            key: '/rechargesetting',
            icon: <TransactionOutlined />,
            label: '设置充值金额',
          },
          {
            key: '/rechargeorder',
            icon: <ShoppingCartOutlined />,
            label: '充值订单',
          },
          {
            key: '/goods',
            icon: <AppstoreOutlined />,
            label: '商品管理',
            children: [
              { key: '/goods/cate', label: '分类管理' },
              { key: '/goods/list', label: '商品管理' },
              { key: '/goods/rule', label: '商品规则' },
              { key: '/goods/order', label: '订单列表' },
              { key: '/goods/replenish', label: '补货管理' },
            ],
          },
          {
            key: '/system',
            icon: <SettingOutlined />,
            label: '系统配置',
          },
          {
            key: '/ad',
            icon: <SoundOutlined />,
            label: '广告推送',
          },
          {
            key: '/groupmanagement',
            icon: <TeamOutlined />,
            label: '群组管理',
          },
          {
            key: '/robotmanagement',
            icon: <RobotOutlined />,
            label: '机器人管理',
          },
        ]}
      />
    </Sider>
  );
}