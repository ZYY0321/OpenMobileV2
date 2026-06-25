import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../state';
import { TopBar } from '../components/TopBar';

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const contacts = useWechatStore(s => s.contacts);
  const chats = useWechatStore(s => s.chats);

  const q = query.trim().toLowerCase();
  const matchedContacts = q
    ? contacts.filter(c => c.name.toLowerCase().includes(q) || (c.nickname ?? '').toLowerCase().includes(q))
    : [];
  const matchedChats = q
    ? chats.filter(chat => {
        const contact = contacts.find(c => c.wxid === chat.contactId);
        return contact && (contact.name.toLowerCase().includes(q) || (contact.nickname ?? '').toLowerCase().includes(q));
      })
    : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', background: '#ededed',
        borderBottom: '1px solid #d9d9d9', flexShrink: 0,
      }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 8, padding: '8px 12px' }}>
          <span style={{ color: '#999' }}>🔍</span>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="搜索"
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15, background: 'transparent' }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ border: 'none', background: 'transparent', color: '#ccc', fontSize: 16, cursor: 'pointer' }}>✕</button>
          )}
        </div>
        <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'transparent', color: '#07c160', fontSize: 15, cursor: 'pointer', flexShrink: 0 }}>取消</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {!q && (
          <div style={{ textAlign: 'center', color: '#ccc', padding: '60px 20px', fontSize: 14 }}>搜索联系人、聊天记录</div>
        )}

        {matchedContacts.length > 0 && (
          <>
            <div style={{ padding: '8px 16px', background: '#f5f5f5', fontSize: 13, color: '#888' }}>联系人</div>
            <div style={{ background: '#fff' }}>
              {matchedContacts.map(c => (
                <div
                  key={c.wxid}
                  data-trigger="userProfile.open"
                  data-wxid={c.wxid}
                  onClick={() => navigate(`/user-profile/${c.wxid}`)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
                >
                  <img src={c.avatar} alt={c.name} style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }}
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${c.name}`; }} />
                  <span style={{ fontSize: 15 }}>{c.nickname ?? c.name}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {matchedChats.length > 0 && (
          <>
            <div style={{ padding: '8px 16px', background: '#f5f5f5', fontSize: 13, color: '#888', marginTop: 8 }}>聊天</div>
            <div style={{ background: '#fff' }}>
              {matchedChats.map(chat => {
                const contact = contacts.find(c => c.wxid === chat.contactId);
                if (!contact) return null;
                return (
                  <div
                    key={chat.id}
                    data-trigger="chat.open"
                    data-chat-id={chat.id}
                    onClick={() => navigate(`/chat/${chat.id}`)}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
                  >
                    <img src={contact.avatar} alt={contact.name} style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }}
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${contact.name}`; }} />
                    <span style={{ fontSize: 15 }}>{contact.nickname ?? contact.name}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {q && matchedContacts.length === 0 && matchedChats.length === 0 && (
          <div style={{ textAlign: 'center', color: '#999', padding: '60px 20px', fontSize: 15 }}>未找到相关结果</div>
        )}
      </div>
    </div>
  );
}
