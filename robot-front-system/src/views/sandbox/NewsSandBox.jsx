import React, { useState } from 'react';
import TopHeader from '../../components/TopHeader'
import SideMenu from '../../components/SideMenu'
import TabsView from '../../components/TabsView'
import { Layout, theme } from 'antd';
const { Content } = Layout;

export default function NewsSandBox() {
  const [collapsed, setCollapsed] = useState(false);
  const { colorBgContainer } = theme.useToken();

  return (
    <Layout style={{ height: '100vh', display: 'flex' }}>
      {/* 侧边栏 */}
      <SideMenu collapsed={collapsed} />

      <Layout style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* 顶部 */}
        <TopHeader collapsed={collapsed} setCollapsed={setCollapsed} />
        
        {/* 标签栏 + 内容 */}
        <Content
          style={{
            flex: 1,
            padding: '0 16px',
            background: colorBgContainer,
            overflow: 'auto'
          }}
        >
          <TabsView />
        </Content>
      </Layout>
    </Layout>
  );
}