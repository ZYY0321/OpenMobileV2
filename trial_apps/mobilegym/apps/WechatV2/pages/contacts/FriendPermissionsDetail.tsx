import React from 'react';
import { useParams } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

const OPTIONS: { value: 'default' | 'chat_only' | 'restricted'; label: string; desc: string }[] = [
  { value: 'default',     label: '默认',    desc: '可以看到对方所有功能' },
  { value: 'chat_only',   label: '仅聊天',  desc: '仅能与对方聊天，其他功能受限' },
  { value: 'restricted',  label: '受限',    desc: '严格受限，不可看朋友圈' },
];

export default function FriendPermissionsDetail() {
  const { id } = useParams<{ id: string }>();
  const contact = useWechatStore(s => s.contacts.find(c => c.wxid === id));
  const updateContact = useWechatStore(s => s.updateContact);

  if (!contact) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="朋友权限" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {OPTIONS.map((opt, i) => (
            <div
              key={opt.value}
              data-action="friendSettings.permission.select"
              data-value={opt.value}
              onClick={() => id && updateContact(id, { permissionMode: opt.value })}
              style={{
                display: 'flex', alignItems: 'center', padding: '14px 16px',
                borderBottom: i < OPTIONS.length - 1 ? '1px solid #f0f0f0' : 'none',
                cursor: 'pointer',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16 }}>{opt.label}</div>
                <div style={{ fontSize: 13, color: '#999', marginTop: 2 }}>{opt.desc}</div>
              </div>
              {contact.permissionMode === opt.value && (
                <span style={{ color: '#07c160', fontSize: 20 }}>✓</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
