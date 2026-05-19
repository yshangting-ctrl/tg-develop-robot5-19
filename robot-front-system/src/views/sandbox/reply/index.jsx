import React, { useState, useEffect, useRef } from 'react';
import {
  Layout,
  Input,
  Button,
  List,
  Avatar,
  Space,
  Tag,
  Switch,
  message,
  Popover,
  Spin,
  Empty
} from 'antd';
import {
  SendOutlined,
  CommentOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

const { Sider, Content } = Layout;
const { TextArea } = Input;

// 快捷常用话术
const quickMsgList = [
  '您好，请问有什么可以帮您？',
  '商品正常发货，下单后自动发卡密',
  '库存充足，直接下单即可',
  '遇到问题请截图订单联系我',
  '已为您处理完成，请查收'
];

const ServiceReply = () => {
  // 客服在线状态
  const [onlineStatus, setOnlineStatus] = useState(true);
  // 当前选中聊天用户
  const [currentUser, setCurrentUser] = useState(null);
  // 输入回复内容
  const [replyText, setReplyText] = useState('');
  // 加载状态
  const [loading, setLoading] = useState(false);
  // 用户会话列表
  const [userChatList, setUserChatList] = useState([]);
  // 聊天消息记录
  const [chatMsgList, setChatMsgList] = useState([]);
  const scrollRef = useRef(null);

  // 模拟初始化会话数据
  useEffect(() => {
    const initChatData = [
      {
        userId: '7244416496',
        userName: 'hwxc129',
        lastMsg: '请问怎么购买商品？',
        unRead: 2,
        chatTime: '10:20',
        status: 'wait' // wait待回复 / done已回复
      },
      {
        userId: '1008611',
        userName: 'telegram用户01',
        lastMsg: '订单一直没发卡密',
        unRead: 1,
        chatTime: '09:15',
        status: 'wait'
      },
      {
        userId: '123456789',
        userName: '游客用户',
        lastMsg: '好的谢谢',
        unRead: 0,
        chatTime: '昨天',
        status: 'done'
      }
    ];
    setUserChatList(initChatData);
  }, []);

  // 切换会话
  const changeChatUser = (item) => {
    setCurrentUser(item);
    setLoading(true);
    // 模拟加载聊天记录
    setTimeout(() => {
      const mockMsg = [
        { type: 'user', text: '客服你好', time: '10:18' },
        { type: 'user', text: item.lastMsg, time: item.chatTime },
        { type: 'admin', text: '您好，请问有什么问题呢？', time: '10:21' }
      ];
      setChatMsgList(mockMsg);
      setLoading(false);
      // 清空未读
      setUserChatList(prev => prev.map(v => v.userId === item.userId ? {...v, unRead:0} : v))
    }, 400);
  };

  // 发送回复消息
  const sendReplyMsg = () => {
    if(!replyText.trim()) return message.warning('请输入回复内容');
    if(!currentUser) return message.warning('请选择聊天用户');

    const newMsg = {
      type: 'admin',
      text: replyText,
      time: new Date().toLocaleTimeString().slice(0,5)
    };
    setChatMsgList([...chatMsgList, newMsg]);
    setReplyText('');

    // 更新会话状态为已回复
    setUserChatList(prev => prev.map(item => {
      if(item.userId === currentUser.userId){
        return {...item, status:'done', lastMsg: replyText}
      }
      return item;
    }))
    message.success('消息发送成功');
  };

  // 快捷话术一键填充
  const fillQuickMsg = (text) => {
    setReplyText(text);
  };

  // 一键标记全部已回复
  const markAllRead = () => {
    setUserChatList(prev => prev.map(item => ({...item, status:'done', unRead:0})));
    message.success('已批量标记全部会话已回复');
  };

  return (
    <div style={{padding:'20px',height:'calc(100vh - 120px)',background:'#fff'}}>
      <div style={{marginBottom:16,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h3 style={{margin:0}}>📨 开始回复信息 - 客服在线聊天</h3>
        <Space size={16}>
          <span>客服在线状态：</span>
          <Switch
            checked={onlineStatus}
            onChange={setOnlineStatus}
            checkedChildren="在线接单"
            unCheckedChildren="离线休息"
          />
          <Button onClick={markAllRead} icon={<CheckCircleOutlined />}>批量已回复</Button>
        </Space>
      </div>

      <Layout style={{border:'1px solid #eee',borderRadius:6,height:'calc(100% - 50px)'}}>
        {/* 左侧用户会话列表 */}
        <Sider width={280} style={{background:'#fff',borderRight:'1px solid #eee'}}>
          <div style={{padding:'10px',borderBottom:'1px solid #f5f5f5'}}>
            <Input placeholder="搜索用户ID/昵称" allowClear />
          </div>
          <List
            dataSource={userChatList}
            renderItem={item => (
              <List.Item
                onClick={()=>changeChatUser(item)}
                style={{cursor:'pointer',padding:'10px 15px',background:currentUser?.userId===item.userId?'#e6f7ff':'#fff'}}
              >
                <List.Item.Meta
                  avatar={<Avatar icon={<CommentOutlined />} />}
                  title={
                    <div style={{display:'flex',justifyContent:'space-between'}}>
                      <span>{item.userName}</span>
                      <span style={{fontSize:12,color:'#999'}}>{item.chatTime}</span>
                    </div>
                  }
                  description={
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                      <span style={{fontSize:12,color:'#666',maxWidth:160,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
                        {item.lastMsg}
                      </span>
                      {item.unRead > 0 && <Tag color="red" size="small">{item.unRead}</Tag>}
                    </div>
                  }
                />
                <div>
                  {item.status === 'wait' ? (
                    <Tag icon={<ClockCircleOutlined />} color="orange" size="small">待回复</Tag>
                  ) : (
                    <Tag icon={<CheckCircleOutlined />} color="green" size="small">已回复</Tag>
                  )}
                </div>
              </List.Item>
            )}
          />
        </Sider>

        {/* 右侧聊天窗口 */}
        <Content style={{background:'#fff',display:'flex',flexDirection:'column'}}>
          {/* 聊天记录区域 */}
          <div ref={scrollRef} style={{flex:1,padding:'15px',overflowY:'auto',borderBottom:'1px solid #eee'}}>
            {loading ? <Spin tip="加载聊天记录..." style={{marginTop:80,display:'block',textAlign:'center'}}/> : (
              currentUser ? (
                chatMsgList.map((msg,idx) => (
                  <div key={idx} style={{marginBottom:15,display:'flex',justifyContent:msg.type==='user'?'flex-start':'flex-end'}}>
                    <div style={{
                      maxWidth:'70%',
                      padding:'8px 12px',
                      borderRadius:8,
                      background:msg.type==='user'?'#f5f5f5':'#1677ff',
                      color:msg.type==='user'?'#333':'#fff'
                    }}>
                      <div>{msg.text}</div>
                      <div style={{fontSize:11,opacity:0.7,textAlign:'right',marginTop:4}}>{msg.time}</div>
                    </div>
                  </div>
                ))
              ) : <Empty description="请左侧选择用户开始回复消息" style={{marginTop:80}}/>
            )}
          </div>

          {/* 输入发送区域 */}
          <div style={{padding:'15px'}}>
            <div style={{marginBottom:10}}>
              <Popover
                trigger="click"
                title="快捷回复话术"
                content={
                  <div style={{width:220}}>
                    {quickMsgList.map((text,i)=>(
                      <div key={i} style={{padding:'6px 0',cursor:'pointer'}} onClick={()=>fillQuickMsg(text)}>
                        {text}
                      </div>
                    ))}
                  </div>
                }
              >
                <Button size="small" icon={<ThunderboltOutlined />}>快捷话术</Button>
              </Popover>
            </div>
            <Space direction="vertical" style={{width:'100%'}}>
              <TextArea
                rows={3}
                placeholder="输入回复用户的消息内容..."
                value={replyText}
                onChange={e=>setReplyText(e.target.value)}
                onPressEnter={sendReplyMsg}
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                block
                onClick={sendReplyMsg}
                disabled={!onlineStatus}
              >
                发送回复消息
              </Button>
              {!onlineStatus && <div style={{textAlign:'center',color:'red',fontSize:12}}>当前已离线，无法发送消息</div>}
            </Space>
          </div>
        </Content>
      </Layout>
    </div>
  );
};

export default ServiceReply;