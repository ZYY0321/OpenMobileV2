import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

function Toggle({ value, onToggle, 'data-action': dataAction }: {
  value: boolean; onToggle: () => void; 'data-action'?: string;
}) {
  return (
    <div
      data-action={dataAction}
      onClick={onToggle}
      style={{
        width: 50, height: 28, borderRadius: 14,
        background: value ? '#07c160' : '#ddd',
        position: 'relative', cursor: 'pointer', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 3,
        left: value ? 24 : 3,
        width: 22, height: 22, borderRadius: '50%',
        background: '#fff', transition: 'left 0.15s',
      }} />
    </div>
  );
}

export default function FriendSettings() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const contact = useWechatStore(s => s.contacts.find(c => c.wxid === id));
  const updateContact = useWechatStore(s => s.updateContact);
  const [showBlacklistConfirm, setShowBlacklistConfirm] = useState(false);

  if (!contact) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="设置" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 基本操作 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 16 }}>置顶聊天</span>
            <Toggle
              value={false}
              onToggle={() => {}}
              data-action="chatInfo.item.sticky.toggle"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 16 }}>消息免打扰</span>
            <Toggle
              value={contact.isBlacklisted}
              onToggle={() => {}}
              data-action="chatInfo.item.muted.toggle"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 16 }}>星标朋友</span>
            <Toggle
              value={contact.isStarred}
              onToggle={() => updateContact(contact.wxid, { isStarred: !contact.isStarred })}
              data-action="friendSettings.item.star.toggle"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 16 }}>不让他（她）看我的朋友圈</span>
            <Toggle
              value={contact.shieldedFromMyMoments}
              onToggle={() => updateContact(contact.wxid, { shieldedFromMyMoments: !contact.shieldedFromMyMoments })}
              data-action="friendSettings.item.shieldMyMoments.toggle"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px' }}>
            <span style={{ fontSize: 16 }}>不看他（她）的朋友圈</span>
            <Toggle
              value={contact.momentsMuted}
              onToggle={() => updateContact(contact.wxid, { momentsMuted: !contact.momentsMuted })}
              data-action="friendSettings.item.muteMoments.toggle"
            />
          </div>
        </div>

        {/* 权限设置 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="friendPermissionsDetail.open"
            onClick={() => navigate(`/friend-permissions-detail/${contact.wxid}`)}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 16, flex: 1 }}>朋友权限</span>
            <span style={{ color: '#888', fontSize: 14, marginRight: 6 }}>
              {contact.permissionMode === 'chat_only' ? '仅聊天' : contact.permissionMode === 'restricted' ? '受限' : '默认'}
            </span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
        </div>

        {/* 加入黑名单 */}
        <div style={{ background: '#fff', marginTop: 16 }}>
          <div
            data-trigger="friendSettings.menu.blacklistConfirm.open"
            onClick={() => setShowBlacklistConfirm(true)}
            style={{ padding: '16px', textAlign: 'center', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 16, color: contact.isBlacklisted ? '#888' : '#ff4d4f' }}>
              {contact.isBlacklisted ? '移出黑名单' : '加入黑名单'}
            </span>
          </div>
        </div>
      </div>

      {/* 黑名单确认弹窗 */}
      {showBlacklistConfirm && (
        <div style={{
          position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }}>
          <div style={{
            background: '#fff', borderRadius: 12,
            width: 280, overflow: 'hidden',
          }}>
            <div style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: 17, fontWeight: '600', marginBottom: 8 }}>
                {contact.isBlacklisted ? '移出黑名单' : '加入黑名单'}
              </div>
              <div style={{ fontSize: 14, color: '#666' }}>
                {contact.isBlacklisted
                  ? `将 ${contact.name} 从黑名单中移出？`
                  : `将 ${contact.name} 加入黑名单后，对方将无法联系你。`}
              </div>
            </div>
            <div style={{ borderTop: '1px solid #e5e5e5', display: 'flex' }}>
              <button
                onClick={() => setShowBlacklistConfirm(false)}
                style={{ flex: 1, padding: 16, border: 'none', background: 'transparent', fontSize: 16, color: '#333', cursor: 'pointer', borderRight: '1px solid #e5e5e5' }}
              >
                取消
              </button>
              <button
                data-action="friendSettings.blacklist.confirm"
                onClick={() => {
                  updateContact(contact.wxid, { isBlacklisted: !contact.isBlacklisted });
                  setShowBlacklistConfirm(false);
                  navigate(-1);
                }}
                style={{ flex: 1, padding: 16, border: 'none', background: 'transparent', fontSize: 16, color: '#ff4d4f', cursor: 'pointer', fontWeight: '500' }}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
