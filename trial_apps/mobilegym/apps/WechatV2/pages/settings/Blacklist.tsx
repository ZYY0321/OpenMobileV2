import React from 'react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

export default function Blacklist() {
  const contacts = useWechatStore(s => s.contacts);
  const updateContact = useWechatStore(s => s.updateContact);

  const blacklisted = contacts.filter(c => c.isBlacklisted);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="黑名单" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {blacklisted.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', padding: '80px 20px', fontSize: 15 }}>
            黑名单为空
          </div>
        ) : (
          <div style={{ background: '#fff' }}>
            {blacklisted.map((c, i) => (
              <div
                key={c.wxid}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 16px',
                  borderBottom: i < blacklisted.length - 1 ? '1px solid #f0f0f0' : 'none',
                }}
              >
                <img
                  src={c.avatar}
                  alt={c.name}
                  style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover', flexShrink: 0 }}
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${c.name}`; }}
                />
                <span style={{ flex: 1, fontSize: 16 }}>{c.nickname ?? c.name}</span>
                <button
                  data-action="blacklist.remove"
                  data-wxid={c.wxid}
                  onClick={() => updateContact(c.wxid, { isBlacklisted: false })}
                  style={{
                    border: '1px solid #ddd', borderRadius: 6,
                    padding: '4px 12px', fontSize: 14,
                    background: '#fff', cursor: 'pointer', color: '#333',
                  }}
                >
                  移出
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
