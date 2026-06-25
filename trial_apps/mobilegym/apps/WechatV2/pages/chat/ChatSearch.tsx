import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';
import type { Message } from '../../types';

function formatTime(ts: number): string {
  const d = new Date(ts);
  return `${d.getMonth() + 1}月${d.getDate()}日 ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
}

export default function ChatSearch() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const chat = useWechatStore(s => s.chats.find(c => c.id === id));
  const contacts = useWechatStore(s => s.contacts);
  const user = useWechatStore(s => s.user);
  const [query, setQuery] = useState('');

  const results: Message[] = !query.trim() ? [] : (chat?.messages ?? []).filter(m =>
    m.type === 'text' && m.content?.toLowerCase().includes(query.toLowerCase())
  );

  const getAuthorName = (sender: string) => {
    if (sender === 'me' || sender === user.wxid) return user.name;
    return contacts.find(c => c.wxid === sender)?.nickname ?? contacts.find(c => c.wxid === sender)?.name ?? sender;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="搜索聊天记录" />

      <div style={{ padding: '8px 12px', background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
        <input
          autoFocus
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="搜索聊天记录"
          data-action="chatSearch.query.input"
          style={{
            width: '100%', padding: '8px 12px', fontSize: 15,
            border: '1px solid #e0e0e0', borderRadius: 8, outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {query.trim() === '' ? (
          <div style={{ textAlign: 'center', color: '#999', fontSize: 14, padding: '40px 20px' }}>
            输入关键词搜索聊天记录
          </div>
        ) : results.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', fontSize: 14, padding: '40px 20px' }}>
            未找到相关记录
          </div>
        ) : (
          results.map(msg => {
            const content = msg.content ?? '';
            const idx = content.toLowerCase().indexOf(query.toLowerCase());
            return (
              <div
                key={msg.id}
                data-action="chatSearch.result.tap"
                data-msg-id={msg.id}
                onClick={() => navigate(-1)}
                style={{
                  background: '#fff', padding: '12px 16px',
                  borderBottom: '1px solid #f0f0f0', cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: '500', color: '#333' }}>
                    {getAuthorName(msg.sender)}
                  </span>
                  <span style={{ fontSize: 12, color: '#999' }}>{formatTime(msg.timestamp)}</span>
                </div>
                <div style={{ fontSize: 14, color: '#555', lineHeight: 1.4 }}>
                  {idx >= 0 ? (
                    <>
                      {content.slice(0, idx)}
                      <span style={{ color: '#07c160', fontWeight: '600' }}>
                        {content.slice(idx, idx + query.length)}
                      </span>
                      {content.slice(idx + query.length)}
                    </>
                  ) : content}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
