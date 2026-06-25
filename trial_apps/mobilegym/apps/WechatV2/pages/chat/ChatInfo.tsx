import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

function Toggle({ value, onToggle, dataAction }: { value: boolean; onToggle: () => void; dataAction?: string }) {
  return (
    <div data-action={dataAction} onClick={onToggle}
      style={{ width: 50, height: 28, borderRadius: 14, background: value ? '#07c160' : '#ddd', position: 'relative', cursor: 'pointer' }}>
      <div style={{ position: 'absolute', top: 3, left: value ? 24 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', transition: 'left 0.15s' }} />
    </div>
  );
}

export default function ChatInfo() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const chat = useWechatStore(s => s.chats.find(c => c.id === id));
  const contact = useWechatStore(s => s.contacts.find(c => c.wxid === id));
  const updateChatSettings = useWechatStore(s => s.updateChatSettings);

  if (!chat || !contact) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="聊天信息" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 联系人头像 */}
        <div style={{ background: '#fff', padding: 20, textAlign: 'center', marginBottom: 8 }}>
          <img src={contact.avatar} alt={contact.name} style={{ width: 64, height: 64, borderRadius: 10, objectFit: 'cover' }} />
          <div style={{ marginTop: 8, fontSize: 15 }}>{contact.nickname ?? contact.name}</div>
        </div>
        {/* 搜索记录入口 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="chatInfo.search.open"
            onClick={() => navigate(`/chat/${id}/search`)}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>查找聊天记录</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
        </div>

        {/* 开关 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {[
            { label: '消息免打扰', value: chat.isMuted, action: 'chatInfo.item.muted.toggle', key: 'isMuted' },
            { label: '置顶聊天',   value: chat.isSticky, action: 'chatInfo.item.sticky.toggle', key: 'isSticky' },
            { label: '强提醒',     value: chat.isAlert,  action: 'chatInfo.item.alert.toggle', key: 'isAlert' },
          ].map((item, i, arr) => (
            <div key={item.key} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: i < arr.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
              <span style={{ flex: 1, fontSize: 16 }}>{item.label}</span>
              <Toggle
                value={item.value}
                dataAction={item.action}
                onToggle={() => id && updateChatSettings(id, { [item.key]: !item.value })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
