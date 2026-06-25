import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';
import { useWechatStore } from '../../state';

export default function PrivacyFriends() {
  const navigate = useNavigate();
  const privacy = useWechatStore(s => s.settings.privacy);
  const updateSettings = useWechatStore(s => s.updateSettings);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="隐私" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 加我的方式 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="settings.privacy.addMe.open"
            onClick={() => navigate('/settings/privacy/add-me')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>加我的方式</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
          <div
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16 }}>加我需要验证</div>
              <div style={{ fontSize: 13, color: '#999', marginTop: 2 }}>开启后，对方需要发验证消息才能添加你为好友</div>
            </div>
            <div
              data-action="settings.privacy.friendConfirmation.toggle"
              onClick={() => updateSettings({ privacy: { friendConfirmation: !privacy.friendConfirmation } })}
              style={{
                width: 50, height: 28, borderRadius: 14,
                background: privacy.friendConfirmation ? '#07c160' : '#ddd',
                position: 'relative', cursor: 'pointer',
              }}
            >
              <div style={{
                position: 'absolute', top: 3,
                left: privacy.friendConfirmation ? 24 : 3,
                width: 22, height: 22, borderRadius: '50%',
                background: '#fff', transition: 'left 0.2s',
              }} />
            </div>
          </div>
        </div>

        {/* 朋友圈 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="settings.privacy.moments.open"
            onClick={() => navigate('/settings/privacy/moments')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>朋友圈和视频号</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
          <div
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16 }}>允许陌生人查看十条朋友圈</div>
            </div>
            <div
              data-action="settings.privacy.momentsStrangerTen.toggle"
              onClick={() => updateSettings({ privacy: { momentsStrangerTen: !privacy.momentsStrangerTen } })}
              style={{
                width: 50, height: 28, borderRadius: 14,
                background: privacy.momentsStrangerTen ? '#07c160' : '#ddd',
                position: 'relative', cursor: 'pointer',
              }}
            >
              <div style={{
                position: 'absolute', top: 3,
                left: privacy.momentsStrangerTen ? 24 : 3,
                width: 22, height: 22, borderRadius: '50%',
                background: '#fff', transition: 'left 0.2s',
              }} />
            </div>
          </div>
        </div>

        {/* 黑名单 / 授权 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="settings.privacy.blacklist.open"
            onClick={() => navigate('/settings/privacy/blacklist')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>黑名单</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
          <div
            data-trigger="settings.privacy.authorization.open"
            onClick={() => navigate('/settings/privacy/authorization')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>授权管理</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
