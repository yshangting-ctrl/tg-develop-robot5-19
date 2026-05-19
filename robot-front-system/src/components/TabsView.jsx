import React, { useState, useEffect } from 'react';
import { Tabs } from 'antd';
import { useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import Home from '../views/sandbox/home/Home';
import ReplenishmentManagement from '../views/sandbox/product/ReplenishmentManagement/index';
import ProductRules from '../views/sandbox/product/ProductRules/index';
import ProductManagement from '../views/sandbox/product/ProductManagement/index';
import OrderList from '../views/sandbox/product/OrderList/index';
import CategoryManagement from '../views/sandbox/product/CategoryManagement/index';
import SystemConfig from '../views/sandbox/system/index';
import RechargeSetting from '../views/sandbox/recharge-setting/index';
import RechargeOrder from '../views/sandbox/recharge-order/index';
import WalletManagement from '../views/sandbox/wallet/index';
import Advertisement from '../views/sandbox/advertisement/index';
import GroupManagement from '../views/sandbox/groupmanagement/index';
import ContactManagement from '../views/sandbox/contact/index';
import ReplyManagement from '../views/sandbox/reply/index';
import UserManagement from '../views/sandbox/usermanage/index';
import DataStatistics from '../views/sandbox/data/index';
import RobotManagement from '../views/sandbox/robotmanage/index';

// 标题映射
const titleMap = {
  '/data': '数据统计',
  '/user': '用户管理',
  '/reply': '回复管理',
  '/contact': '联系客服配置',
  '/wallet': '钱包地址管理',
  '/rechargesetting': '设置充值金额',
  '/rechargeorder': '充值订单',
  '/goods/cate': '分类管理',
  '/goods/list': '商品管理',
  '/goods/rule': '商品规则',
  '/goods/order': '订单列表',
  '/goods/replenish': '补货管理',
  '/system': '系统配置',
  '/ad': '广告推送',
  '/groupmanagement': '群组管理',
  '/robotmanagement': '机器人管理',
};

export default function TabsView() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [tabs, setTabs] = useState([]);
  const [activeKey, setActiveKey] = useState('');

  useEffect(() => {
    if (!titleMap[pathname]) return;
    const exist = tabs.find(t => t.key === pathname);
    if (!exist) {
      setTabs([...tabs, { key: pathname, label: titleMap[pathname] }]);
    }
    setActiveKey(pathname);
  }, [pathname]);

  const handleChange = (key) => navigate(key);

  const handleRemove = (targetKey) => {
    const newTabs = tabs.filter(t => t.key !== targetKey);
    setTabs(newTabs);
    if (targetKey === activeKey && newTabs.length) {
      navigate(newTabs[newTabs.length - 1].key);
    }
  };

  return (
    <div style={{ paddingTop: 16 }}>
      {/* 标签 */}
      <Tabs
        type="editable-card"
        hideAdd
        activeKey={activeKey}
        onChange={handleChange}
        onEdit={(key, action) => action === 'remove' && handleRemove(key)}
        items={tabs}
      />

      {/* 内容 ↓↓↓ 这里正常显示 Home */}
      <div style={{
        marginTop: 16,
        padding: 24,
        background: '#fff',
        borderRadius: 6,
        minHeight: 300,
      }}>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/goods/replenish" element={<ReplenishmentManagement />} />
          <Route path="/goods/rule" element={<ProductRules />} />
          <Route path="/goods/list" element={<ProductManagement />} />
          <Route path="/goods/order" element={<OrderList/>} />
          <Route path="/goods/cate" element={<CategoryManagement />} />
          <Route path="/goods/replenish" element={<ReplenishmentManagement />} />
          <Route path="/system" element={<SystemConfig />} />
          <Route path="/rechargesetting" element={<RechargeSetting />} />
          <Route path="/rechargeorder" element={<RechargeOrder />} />
          <Route path="/wallet" element={<WalletManagement />} />
          <Route path="/ad" element={<Advertisement />} />
          <Route path="/groupmanagement" element={<GroupManagement />} />
          <Route path="/contact" element={<ContactManagement />} />
          <Route path="/reply" element={<ReplyManagement />} />
          <Route path="/user" element={<UserManagement />} />
          <Route path="/data" element={<DataStatistics />} />
          <Route path="/robotmanagement" element={<RobotManagement />} />
        </Routes>
      </div>
    </div>
  );
}