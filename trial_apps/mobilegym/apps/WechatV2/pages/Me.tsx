import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../state';

const MENU_ITEMS = [
  { icon: '💳', label: '服务',   path: '/services',  trigger: 'me.services.open' },
  { icon: '⭐', label: '收藏',   path: '/me',        trigger: '' },
  { icon: '📱', label: '朋友圈', path: '/me/moments-album', trigger: 'me.moments.open' },
  { icon: '🃏', label: '卡包',   path: '/me',        trigger: '' },
  { icon: '🔧', label: '设置',   path: '/settings',  trigger: 'me.settings.open' },
];

export default function Me() {
  const navigate = useNavigate();
  const user = useWechatStore(s => s.user);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      {/* 顶栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', height: 44,
        background: '#ededed', borderBottom: '1px solid #d9d9d9',
        padding: '0 16px', flexShrink: 0,
      }}>
        <span style={{ fontSize: 18, fontWeight: '600' }}>我</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 个人信息卡片 */}
        <div
          data-trigger="me.profile.open"
          onClick={() => navigate('/my-profile-detail')}
          style={{
            display: 'flex', alignItems: 'center', gap: 16,
            padding: '20px 16px 20px 16px',
            background: '#fff', marginBottom: 8, cursor: 'pointer',
          }}
        >
          <img
            src={user.avatar}
            alt={user.name}
            style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover', background: '#eee', flexShrink: 0 }}
            onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`; }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: '600', marginBottom: 4 }}>{user.name}</div>
            <div style={{ fontSize: 13, color: '#888' }}>微信号：{user.wxid}</div>
            {user.signature && (
              <div style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{user.signature}</div>
            )}
          </div>
          <span style={{ color: '#ccc', fontSize: 20 }}>›</span>
        </div>

        {/* 朋友圈封面入口 */}
        <div
          data-trigger="me.moments.open"
          onClick={() => navigate('/moments')}
          style={{
            height: 120, background: '#c8e6c9',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
            padding: 12, cursor: 'pointer', marginBottom: 8,
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0) 60%, rgba(0,0,0,0.3))',
          }} />
          <span style={{ fontSize: 13, color: '#fff', position: 'relative', zIndex: 1 }}>朋友圈 ›</span>
          <img
            src={user.avatar}
            alt=""
            style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover', position: 'relative', zIndex: 1, marginLeft: 8 }}
            onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`; }}
          />
        </div>

        {/* 功能菜单 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {MENU_ITEMS.map((item, i) => (
            <div
              key={item.label}
              data-trigger={item.trigger || undefined}
              onClick={() => item.path !== '/me' && navigate(item.path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px',
                borderBottom: i < MENU_ITEMS.length - 1 ? '1px solid #f0f0f0' : 'none',
                cursor: item.path !== '/me' ? 'pointer' : 'default',
              }}
            >
              <span style={{ fontSize: 22, width: 28, textAlign: 'center' }}>{item.icon}</span>
              <span style={{ fontSize: 16, flex: 1 }}>{item.label}</span>
              <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
