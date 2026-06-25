import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../state';
import type { ChatSession } from '../types';

function formatTime(ts: number): string {
  const now = Date.now();
  const diff = now - ts;
  const day = 86400000;
  if (diff < day) {
    const d = new Date(ts);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  }
  if (diff < 2 * day) return '昨天';
  if (diff < 7 * day) {
    const days = ['日','一','二','三','四','五','六'];
    return `周${days[new Date(ts).getDay()]}`;
  }
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function ChatRow({ chat }: { chat: ChatSession }) {
  const navigate = useNavigate();
  const contacts = useWechatStore(s => s.contacts);
  const updateChatSettings = useWechatStore(s => s.updateChatSettings);
  const contact = contacts.find(c => c.wxid === chat.contactId);

  const [swipeX, setSwipeX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const touchStartX = useRef(0);
  const ACTION_WIDTH = 144; // 两个按钮：置顶 + 免打扰

  if (chat.type === 'private' && !contact) return null;

  const displayName = chat.type === 'group'
    ? (chat.groupName ?? '群聊')
    : (contact?.nickname ?? contact?.name ?? '未知');
  const displayAvatar = chat.type === 'group'
    ? (chat.groupAvatar ?? `https://api.dicebear.com/7.x/identicon/svg?seed=${chat.id}`)
    : (contact?.avatar ?? `https://api.dicebear.com/7.x/initials/svg?seed=${displayName}`);

  const lastMsg = [...chat.messages].reverse().find(m => m.type !== 'time' && m.type !== 'system');
  const unreadCount = chat.messages.filter(m => !m.isRead && m.sender !== 'me').length;

  const previewText = (() => {
    if (!lastMsg) return '';
    if (lastMsg.isRevoked) return '[消息已撤回]';
    switch (lastMsg.type) {
      case 'text': return lastMsg.content ?? '';
      case 'image': return '[图片]';
      case 'voice': return '[语音]';
      case 'file': return `[文件] ${lastMsg.fileName ?? ''}`;
      case 'red_packet': return '[红包]';
      case 'pat': return '[拍一拍]';
      default: return '';
    }
  })();

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setDragging(true);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!dragging) return;
    const dx = touchStartX.current - e.touches[0].clientX;
    setSwipeX(Math.max(0, Math.min(ACTION_WIDTH, dx)));
  };
  const handleTouchEnd = () => {
    setDragging(false);
    setSwipeX(swipeX > ACTION_WIDTH / 2 ? ACTION_WIDTH : 0);
  };

  const closeSwipe = () => setSwipeX(0);

  return (
    <div
      style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid #f0f0f0' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 操作按钮（滑动后露出）*/}
      <div style={{
        position: 'absolute', top: 0, right: 0, bottom: 0,
        display: 'flex', width: ACTION_WIDTH,
      }}>
        <button
          data-action="chatList.item.sticky.toggle"
          data-chat-id={chat.id}
          onClick={() => { updateChatSettings(chat.id, { isSticky: !chat.isSticky }); closeSwipe(); }}
          style={{
            flex: 1, border: 'none', cursor: 'pointer',
            background: '#f0b400', color: '#fff', fontSize: 14,
          }}
        >
          {chat.isSticky ? '取消置顶' : '置顶'}
        </button>
        <button
          data-action="chatList.item.muted.toggle"
          data-chat-id={chat.id}
          onClick={() => { updateChatSettings(chat.id, { isMuted: !chat.isMuted }); closeSwipe(); }}
          style={{
            flex: 1, border: 'none', cursor: 'pointer',
            background: '#aaa', color: '#fff', fontSize: 14,
          }}
        >
          {chat.isMuted ? '取消免打扰' : '免打扰'}
        </button>
      </div>

      {/* 主体内容（随手势左移）*/}
      <div
        data-trigger="chat.open"
        data-chat-id={chat.id}
        onClick={() => { if (swipeX > 0) { closeSwipe(); return; } navigate(`/chat/${chat.id}`); }}
        style={{
          display: 'flex', alignItems: 'center',
          padding: '12px 16px', gap: 12,
          background: chat.isSticky ? '#f9f9f9' : '#fff',
          transform: `translateX(-${swipeX}px)`,
          transition: dragging ? 'none' : 'transform 0.2s ease',
          cursor: 'pointer', position: 'relative',
        }}
      >
        {/* 头像 */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <img
            src={displayAvatar}
            alt={displayName}
            style={{ width: 48, height: 48, borderRadius: 6, objectFit: 'cover', background: '#eee' }}
            onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${displayName}`; }}
          />
          {unreadCount > 0 && !chat.isMuted && (
            <span style={{
              position: 'absolute', top: -4, right: -4,
              background: '#ff4d4f', color: '#fff',
              fontSize: 10, fontWeight: 'bold',
              borderRadius: 10, padding: '1px 4px',
              minWidth: 16, textAlign: 'center',
            }}>
              {unreadCount}
            </span>
          )}
          {unreadCount > 0 && chat.isMuted && (
            <span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: '#ccc', borderRadius: '50%' }} />
          )}
        </div>

        {/* 内容 */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
            <span style={{ fontSize: 16, fontWeight: '500', color: '#000', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 180 }}>
              {displayName}
            </span>
            <span style={{ fontSize: 12, color: '#999', flexShrink: 0 }}>
              {lastMsg ? formatTime(lastMsg.timestamp) : ''}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: '#999', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
              {previewText}
            </span>
            {chat.isMuted && <span style={{ fontSize: 12, color: '#ccc', marginLeft: 4 }}>🔕</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatList() {
  const navigate = useNavigate();
  const chats = useWechatStore(s => s.chats);
  const [showPlusMenu, setShowPlusMenu] = useState(false);

  const sortedChats = [...chats].sort((a, b) => {
    if (a.isSticky !== b.isSticky) return a.isSticky ? -1 : 1;
    const aTs = a.messages.at(-1)?.timestamp ?? 0;
    const bTs = b.messages.at(-1)?.timestamp ?? 0;
    return bTs - aTs;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      {/* 顶栏 */}
      <div style={{
        display: 'flex', alignItems: 'center',
        height: 44, background: '#ededed',
        borderBottom: '1px solid #d9d9d9',
        padding: '0 16px', flexShrink: 0,
      }}>
        <span style={{ flex: 1, fontSize: 18, fontWeight: '600' }}>微信</span>
        <button
          data-trigger="home.search.open"
          onClick={() => navigate('/search')}
          style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer', padding: '0 8px' }}
        >
          🔍
        </button>
        <button
          data-trigger="home.menu.plus.open"
          onClick={() => setShowPlusMenu(true)}
          style={{ border: 'none', background: 'transparent', fontSize: 22, cursor: 'pointer', padding: '0 4px' }}
        >
          ＋
        </button>
      </div>

      {/* 会话列表 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {sortedChats.map(chat => (
          <ChatRow key={chat.id} chat={chat} />
        ))}
        {sortedChats.length === 0 && (
          <div style={{ textAlign: 'center', color: '#999', padding: '60px 20px', fontSize: 15 }}>暂无会话</div>
        )}
      </div>

      {/* + 号弹出菜单 */}
      {showPlusMenu && (
        <>
          <div onClick={() => setShowPlusMenu(false)} style={{ position: 'absolute', inset: 0, zIndex: 10 }} />
          <div style={{
            position: 'absolute', top: 44, right: 12,
            background: 'rgba(50,50,50,0.9)', borderRadius: 8,
            padding: 8, zIndex: 11, minWidth: 160,
          }}>
            {[
              { id: 'plusMenu.startGroup.open', icon: '👥', label: '发起群聊', path: '/start-group' },
              { id: 'plusMenu.addFriend.open',  icon: '👤', label: '添加朋友', path: '/add-friend' },
              { id: 'plusMenu.scan.open',       icon: '📷', label: '扫一扫',   path: '/scan' },
            ].map(item => (
              <div
                key={item.id}
                data-trigger={item.id}
                onClick={() => { setShowPlusMenu(false); navigate(item.path); }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', cursor: 'pointer', color: '#fff', fontSize: 15 }}
              >
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
