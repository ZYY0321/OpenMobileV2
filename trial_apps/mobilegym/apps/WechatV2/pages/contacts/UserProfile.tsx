import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

export default function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const contact = useWechatStore(s => s.contacts.find(c => c.wxid === id));
  const chats = useWechatStore(s => s.chats);

  if (!contact) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ color: '#999' }}>联系人不存在</span>
    </div>
  );

  const hasChatSession = chats.some(c => c.id === contact.wxid);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar
        title=""
        rightContent={
          <button
            data-trigger="friendSettings.open"
            onClick={() => navigate(`/friend-settings/${contact.wxid}`)}
            style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer' }}
          >
            ⋯
          </button>
        }
      />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 头像区域 */}
        <div style={{ background: '#fff', padding: '24px 20px 20px', marginBottom: 8 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <img
              src={contact.avatar}
              alt={contact.name}
              style={{ width: 72, height: 72, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
              onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${contact.name}`; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: '600', marginBottom: 4 }}>
                {contact.nickname ?? contact.name}
              </div>
              {contact.nickname && (
                <div style={{ fontSize: 13, color: '#999' }}>昵称：{contact.name}</div>
              )}
              <div style={{ fontSize: 13, color: '#999' }}>微信号：{contact.wxid}</div>
              {contact.region && (
                <div style={{ fontSize: 13, color: '#999' }}>地区：{contact.region}</div>
              )}
              {contact.signature && (
                <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>{contact.signature}</div>
              )}
            </div>
          </div>

          {/* 朋友圈入口 */}
          <div
            data-trigger="moments.user.open"
            data-wxid={contact.wxid}
            onClick={() => navigate(`/moments/${contact.wxid}`)}
            style={{
              marginTop: 16, height: 80, background: '#e8f5e9', borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
              padding: '0 12px', cursor: 'pointer',
            }}
          >
            <span style={{ fontSize: 13, color: '#576b95' }}>查看朋友圈 ›</span>
          </div>
        </div>

        {/* 操作按钮 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div style={{ display: 'flex', gap: 12, padding: '20px 16px' }}>
            <button
              onClick={() => hasChatSession ? navigate(`/chat/${contact.wxid}`) : navigate(`/chat/${contact.wxid}`)}
              style={{
                flex: 1, padding: '12px', background: '#07c160', color: '#fff',
                border: 'none', borderRadius: 8, fontSize: 15, cursor: 'pointer',
              }}
            >
              发消息
            </button>
            <button
              style={{
                flex: 1, padding: '12px', background: '#fff', color: '#333',
                border: '1px solid #ddd', borderRadius: 8, fontSize: 15, cursor: 'pointer',
              }}
            >
              视频通话
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
