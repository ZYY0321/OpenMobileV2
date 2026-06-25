import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';

const METHODS = [
  { id: 'radar',      icon: '📡', label: '雷达加好友',   sub: '添加身边的朋友', path: '/radar',             trigger: 'addFriend.radar.open' },
  { id: 'face2face',  icon: '🤝', label: '面对面建群',   sub: '与朋友同处时建群', path: '/face-to-face-group', trigger: 'addFriend.faceToFace.open' },
  { id: 'phone',      icon: '📱', label: '手机联系人',   sub: '添加手机通讯录中的朋友', path: '',           trigger: '' },
  { id: 'qrcode',     icon: '⬛', label: '扫一扫',       sub: '扫描二维码名片添加好友', path: '/scan',       trigger: '' },
];

export default function AddFriend() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="添加朋友" />
      {/* 搜索框 */}
      <div style={{ padding: '12px', background: '#ededed' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 8, padding: '10px 14px' }}>
          <span style={{ color: '#999' }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="微信号/手机号"
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15, background: 'transparent' }}
          />
        </div>
      </div>
      {/* 添加方式 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: '#fff' }}>
          {METHODS.map((m, i) => (
            <div
              key={m.id}
              data-trigger={m.trigger || undefined}
              onClick={() => m.path && navigate(m.path)}
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderBottom: i < METHODS.length - 1 ? '1px solid #f0f0f0' : 'none', cursor: m.path ? 'pointer' : 'default' }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 8, background: '#07c160', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16 }}>{m.label}</div>
                <div style={{ fontSize: 13, color: '#999', marginTop: 2 }}>{m.sub}</div>
              </div>
              <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
