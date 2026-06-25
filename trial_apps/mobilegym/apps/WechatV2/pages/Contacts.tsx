import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../state';
import type { Contact } from '../types';

const SPECIAL_ITEMS = [
  { id: 'new-friends', icon: '🔔', label: '新的朋友', path: '/new-friends', trigger: 'contacts.newFriends.open' },
  { id: 'groups',      icon: '💬', label: '群聊',     path: '/groups',      trigger: 'contacts.groups.open' },
  { id: 'tags',        icon: '🏷️', label: '标签',     path: '/tags',        trigger: 'contacts.tags.open' },
];

function ContactRow({ contact }: { contact: Contact }) {
  const navigate = useNavigate();
  return (
    <div
      data-trigger="userProfile.open"
      data-wxid={contact.wxid}
      onClick={() => navigate(`/user-profile/${contact.wxid}`)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '10px 16px', background: '#fff',
        borderBottom: '1px solid #f0f0f0', cursor: 'pointer',
      }}
    >
      <img
        src={contact.avatar}
        alt={contact.name}
        style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover', background: '#eee', flexShrink: 0 }}
        onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${contact.name}`; }}
      />
      <div>
        <div style={{ fontSize: 15, color: '#000' }}>{contact.nickname ?? contact.name}</div>
        {contact.nickname && (
          <div style={{ fontSize: 12, color: '#999' }}>{contact.name}</div>
        )}
      </div>
      {contact.isStarred && <span style={{ marginLeft: 'auto', fontSize: 12, color: '#f5a623' }}>⭐</span>}
    </div>
  );
}

export default function Contacts() {
  const navigate = useNavigate();
  const contacts = useWechatStore(s => s.contacts);
  const myWxid = useWechatStore(s => s.user.wxid);
  const [search, setSearch] = useState('');

  // 过滤黑名单，按字母分组
  const filtered = contacts
    .filter(c => !c.isBlacklisted && c.wxid !== myWxid)
    .filter(c => !search || c.name.includes(search) || (c.nickname ?? '').includes(search));

  const grouped = filtered.reduce<Record<string, Contact[]>>((acc, c) => {
    const key = c.category ?? '#';
    if (!acc[key]) acc[key] = [];
    acc[key].push(c);
    return acc;
  }, {});

  const sortedKeys = Object.keys(grouped).sort((a, b) => a.localeCompare(b, 'zh'));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      {/* 顶栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', height: 44,
        background: '#ededed', borderBottom: '1px solid #d9d9d9',
        padding: '0 16px', flexShrink: 0,
      }}>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 18, fontWeight: '600' }}>通讯录</span>
        </div>
        <button
          data-trigger="contacts.menu.plus.open"
          onClick={() => navigate('/add-friend')}
          style={{ border: 'none', background: 'transparent', fontSize: 22, cursor: 'pointer' }}
        >
          ＋
        </button>
      </div>

      {/* 搜索框 */}
      <div style={{ padding: '8px 12px', background: '#ededed' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#fff', borderRadius: 8, padding: '6px 12px',
        }}>
          <span style={{ color: '#999' }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索"
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15, background: 'transparent' }}
          />
        </div>
      </div>

      {/* 列表 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 特殊入口 */}
        {!search && (
          <div style={{ background: '#fff', marginBottom: 8 }}>
            {SPECIAL_ITEMS.map(item => (
              <div
                key={item.id}
                data-trigger={item.trigger}
                onClick={() => navigate(item.path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 16px', cursor: 'pointer',
                  borderBottom: '1px solid #f0f0f0',
                }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: 6,
                  background: '#07c160', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <span style={{ fontSize: 16 }}>{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* 分组联系人 */}
        {sortedKeys.map(key => (
          <div key={key}>
            <div style={{ padding: '4px 16px', background: '#f5f5f5', fontSize: 13, color: '#888', fontWeight: '500' }}>
              {key}
            </div>
            <div style={{ background: '#fff' }}>
              {grouped[key].map(c => <ContactRow key={c.wxid} contact={c} />)}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', color: '#999', padding: '60px 20px', fontSize: 15 }}>
            {search ? '未找到相关联系人' : '暂无联系人'}
          </div>
        )}
      </div>
    </div>
  );
}
