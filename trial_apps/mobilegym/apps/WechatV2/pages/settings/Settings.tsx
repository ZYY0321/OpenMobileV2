import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';

const GROUPS = [
  [
    { label: '账号与安全', icon: '🔐', path: '/settings/security',         trigger: 'settings.security.open' },
  ],
  [
    { label: '隐私',       icon: '🔒', path: '/settings/privacy/friends',  trigger: 'settings.privacy.friends.open' },
    { label: '通知',       icon: '🔔', path: '/settings/notifications',    trigger: 'settings.notifications.open' },
    { label: '聊天',       icon: '💬', path: '/settings/chat',             trigger: 'settings.chat.open' },
    { label: '通用',       icon: '⚙️', path: '/settings/general',          trigger: 'settings.general.open' },
  ],
  [
    { label: '青少年/关怀模式', icon: '🌱', path: '/settings/minor-mode',  trigger: 'settings.minorMode.open' },
    { label: '自动续费',   icon: '📅', path: '/settings/subscriptions',    trigger: 'settings.subscriptions.open' },
  ],
];

export default function Settings() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="设置" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {GROUPS.map((group, gi) => (
          <div key={gi} style={{ background: '#fff', marginBottom: 8 }}>
            {group.map((item, i) => (
              <div
                key={item.label}
                data-trigger={item.trigger}
                onClick={() => navigate(item.path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px', cursor: 'pointer',
                  borderBottom: i < group.length - 1 ? '1px solid #f0f0f0' : 'none',
                }}
              >
                <span style={{ fontSize: 22, width: 28, textAlign: 'center' }}>{item.icon}</span>
                <span style={{ fontSize: 16, flex: 1 }}>{item.label}</span>
                <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
