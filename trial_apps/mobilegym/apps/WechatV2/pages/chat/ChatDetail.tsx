import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, Smile, Plus, X } from 'lucide-react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';
import type { Message } from '../../types';

function formatTime(ts: number): string {
  const abs = ts < 0 ? Date.now() + ts : ts;
  const d = new Date(abs);
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

// ─── 更多功能面板（加号展开） ──────────────────────────────────
// ⚠️ 框架说明：此面板理想情况下应通过 URL searchParam（?panel=more）控制可见性
// 而非 useState，以便系统返回键能正确关闭面板。WechatV2 暂未接入完整 navigation.ts，
// 因此使用本地 state 作为 tech debt，在 playbook v2 中已记录此差异。
interface MorePanelProps {
  onClose: () => void;
  onSendRedPacket: () => void;
  onOpenLocation: () => void;
}

function MorePanel({ onClose, onSendRedPacket, onOpenLocation }: MorePanelProps) {
  const items: Array<{ icon: string; label: string; action: string; onClick: () => void }> = [
    { icon: '🖼️', label: '图片',   action: 'chat.more.photo',      onClick: onClose },
    { icon: '📷', label: '拍摄',   action: 'chat.more.camera',     onClick: onClose },
    { icon: '📁', label: '文件',   action: 'chat.more.file',       onClick: onClose },
    { icon: '🧧', label: '红包',   action: 'chat.more.redPacket',  onClick: onSendRedPacket },
    { icon: '💸', label: '转账',   action: 'chat.more.transfer',   onClick: onClose },
    { icon: '📍', label: '位置',   action: 'chat.more.location',   onClick: onOpenLocation },
    { icon: '📞', label: '语音通话', action: 'chat.more.voiceCall', onClick: onClose },
    { icon: '🎥', label: '视频通话', action: 'chat.more.videoCall', onClick: onClose },
  ];

  return (
    <div style={{
      background: '#f7f7f7', borderTop: '1px solid #e0e0e0',
      padding: '16px 8px 20px',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px 0' }}>
        {items.map(item => (
          <button
            key={item.label}
            data-action={item.action}
            onClick={item.onClick}
            style={{
              border: 'none', background: 'transparent',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 8, cursor: 'pointer', padding: 0,
            }}
          >
            <div style={{
              width: 56, height: 56, borderRadius: 14,
              background: '#fff', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: 28, boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}>
              {item.icon}
            </div>
            <span style={{ fontSize: 12, color: '#555' }}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MessageBubble({
  msg, myWxid, myAvatar, onPatContact,
}: {
  msg: Message; myWxid: string; myAvatar: string;
  onPatContact: (contactWxid: string) => void;
}) {
  const isMe = msg.sender === 'me' || msg.sender === myWxid;
  const contacts = useWechatStore(s => s.contacts);
  const contact = contacts.find(c => c.wxid === msg.sender);
  const navigate = useNavigate();

  if (msg.type === 'time') {
    return (
      <div style={{ textAlign: 'center', padding: '8px 0', fontSize: 12, color: '#999' }}>
        {msg.content}
      </div>
    );
  }

  if (msg.type === 'system') {
    return (
      <div style={{ textAlign: 'center', padding: '4px 20px', fontSize: 12, color: '#999' }}>
        {msg.content}
      </div>
    );
  }

  const bubbleContent = (() => {
    if (msg.isRevoked) {
      return <span style={{ color: '#999', fontSize: 14, fontStyle: 'italic' }}>消息已撤回</span>;
    }
    switch (msg.type) {
      case 'text':
        return <span style={{ fontSize: 16, lineHeight: 1.5, wordBreak: 'break-word' }}>{msg.content}</span>;
      case 'image':
        return (
          <img
            src={msg.imagePath}
            alt="图片"
            style={{ maxWidth: 180, maxHeight: 200, borderRadius: 6, objectFit: 'cover' }}
          />
        );
      case 'pat':
        return <span style={{ color: '#999', fontSize: 14 }}>拍了拍你</span>;
      case 'red_packet':
        return (
          <div style={{ background: '#c03d2f', color: '#ffd700', padding: '12px 16px', borderRadius: 8, minWidth: 140 }}>
            <div style={{ fontSize: 24 }}>🧧</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>{msg.redPacket?.message ?? '恭喜发财'}</div>
            <div style={{ fontSize: 11, opacity: 0.8, marginTop: 4 }}>微信红包</div>
          </div>
        );
      default:
        return <span style={{ color: '#999', fontSize: 14 }}>[{msg.type}]</span>;
    }
  })();

  const avatar = isMe
    ? myAvatar
    : (contact?.avatar ?? `https://api.dicebear.com/7.x/initials/svg?seed=${msg.sender}`);

  // 双击计时器（用于拍一拍）
  const lastTapRef = React.useRef(0);
  const handleAvatarClick = () => {
    if (isMe) return;
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      // 双击 → 拍一拍
      onPatContact(msg.sender);
    } else {
      // 单击 → 查看资料（300ms 后跳转，避免误触）
      const contactWxid = msg.sender;
      setTimeout(() => {
        if (Date.now() - now < 400) navigate(`/user-profile/${contactWxid}`);
      }, 320);
    }
    lastTapRef.current = now;
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: isMe ? 'row-reverse' : 'row',
      alignItems: 'flex-end',
      gap: 8,
      padding: '4px 12px',
    }}>
      <img
        src={avatar}
        alt=""
        data-action={isMe ? undefined : 'contact.profile.open'}
        data-wxid={isMe ? undefined : msg.sender}
        onClick={isMe ? undefined : handleAvatarClick}
        style={{
          width: 36, height: 36, borderRadius: 6, flexShrink: 0, objectFit: 'cover',
          cursor: isMe ? 'default' : 'pointer',
        }}
        onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${msg.sender}`; }}
      />
      <div style={{ maxWidth: '65%' }}>
        <div style={{
          background: isMe ? '#95ec69' : '#fff',
          padding: msg.type === 'image' ? '4px' : '10px 14px',
          borderRadius: isMe ? '12px 2px 12px 12px' : '2px 12px 12px 12px',
        }}>
          {bubbleContent}
        </div>
        <div style={{ fontSize: 11, color: '#bbb', marginTop: 2, textAlign: isMe ? 'right' : 'left' }}>
          {formatTime(msg.timestamp)}
        </div>
      </div>
    </div>
  );
}

export default function ChatDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const [contextMenu, setContextMenu] = useState<{ msgId: string; x: number; y: number } | null>(null);
  const [showEmojiPanel, setShowEmojiPanel] = useState(false);
  const [showMorePanel, setShowMorePanel] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const closeAllPanels = () => { setShowEmojiPanel(false); setShowMorePanel(false); };

  const chat = useWechatStore(s => s.chats.find(c => c.id === id));
  const contact = useWechatStore(s => s.contacts.find(c => c.wxid === id));
  const user = useWechatStore(s => s.user);
  const sendMessage = useWechatStore(s => s.sendMessage);
  const markChatRead = useWechatStore(s => s.markChatRead);
  const revokeMessage = useWechatStore(s => s.revokeMessage);

  useEffect(() => {
    if (id) markChatRead(id);
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages.length]);

  if (!chat || !contact) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: '#999' }}>会话不存在</span>
      </div>
    );
  }

  const handleSend = () => {
    const text = inputText.trim();
    if (!text || !id) return;
    sendMessage(id, { type: 'text', sender: 'me', content: text });
    setInputText('');
  };

  const handleRevoke = (msgId: string) => {
    if (!id) return;
    revokeMessage(id, msgId);
    setContextMenu(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 常用 emoji（微信风格常用表情子集）
  const QUICK_EMOJI = ['😊','😂','🤣','❤️','😍','😭','😘','🥺','😅','🤔',
                       '👍','🙏','💪','🎉','🔥','✅','💯','😢','😡','🤗'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed', position: 'relative' }}>
      {/* 顶栏 */}
      <TopBar
        title={contact.nickname ?? contact.name}
        onBack={() => navigate('/')}
        rightContent={
          <button
            data-trigger="chatInfo.open"
            onClick={() => navigate(`/chat/${id}/info`)}
            style={{ border: 'none', background: 'transparent', fontSize: 22, cursor: 'pointer', padding: '0 4px' }}
          >
            •••
          </button>
        }
      />

      {/* 消息列表 */}
      <div
        style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}
        onClick={() => contextMenu && setContextMenu(null)}
      >
        {chat.messages.map(msg => (
          <div
            key={msg.id}
            onContextMenu={e => {
              if (msg.type === 'time' || msg.type === 'system') return;
              e.preventDefault();
              setContextMenu({ msgId: msg.id, x: e.clientX, y: e.clientY });
            }}
          >
            <MessageBubble
              msg={msg}
              myWxid={user.wxid}
              myAvatar={user.avatar}
              onPatContact={(contactWxid) => {
                if (id) sendMessage(id, { type: 'pat', sender: 'me', patTarget: contactWxid });
              }}
            />
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* 长按上下文菜单 */}
      {contextMenu && (
        <div
          style={{
            position: 'absolute', zIndex: 100,
            left: Math.min(contextMenu.x, window.innerWidth - 140),
            top: Math.min(contextMenu.y, window.innerHeight - 100),
            background: 'rgba(40,40,40,0.92)', borderRadius: 8,
            overflow: 'hidden', minWidth: 120,
          }}
        >
          {[
            { label: '撤回', action: 'chat.message.revoke', onClick: () => handleRevoke(contextMenu.msgId) },
            { label: '复制',  action: 'chat.message.copy',   onClick: () => {
              const msg = chat.messages.find(m => m.id === contextMenu.msgId);
              if (msg?.content) navigator.clipboard?.writeText(msg.content).catch(() => {});
              setContextMenu(null);
            }},
          ].map(item => (
            <div
              key={item.label}
              data-action={item.action}
              data-msg-id={contextMenu.msgId}
              onClick={item.onClick}
              style={{ padding: '12px 20px', color: '#fff', fontSize: 15, cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}

      {/* 输入区 */}
      <div style={{ background: '#f7f7f7', borderTop: '1px solid #e0e0e0', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, padding: '8px 10px' }}>

          {/* 语音/键盘切换 */}
          <button
            data-action="chat.input.voiceToggle"
            onClick={() => { setVoiceMode(v => !v); setShowEmojiPanel(false); inputRef.current?.focus(); }}
            style={{ border: 'none', background: 'transparent', padding: 6, flexShrink: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#555' }}
          >
            <Mic size={24} />
          </button>

          {/* 文字输入框 or 按住说话按钮 */}
          {voiceMode ? (
            <div style={{
              flex: 1, height: 36, borderRadius: 6, background: '#fff',
              border: '1px solid #ddd', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 15, color: '#333', userSelect: 'none',
            }}>
              按住 说话
            </div>
          ) : (
            <textarea
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setShowEmojiPanel(false)}
              placeholder="发送消息"
              rows={1}
              style={{
                flex: 1, resize: 'none',
                border: '1px solid #ddd', borderRadius: 6,
                padding: '7px 10px', fontSize: 16,
                outline: 'none', fontFamily: 'inherit',
                maxHeight: 100, overflowY: 'auto',
                lineHeight: 1.4, background: '#fff',
              }}
            />
          )}

          {/* 表情 */}
          <button
            data-action="chat.emojiPanel.toggle"
            onClick={() => { setShowMorePanel(false); setShowEmojiPanel(v => !v); if (!showEmojiPanel) inputRef.current?.blur(); else inputRef.current?.focus(); }}
            style={{ border: 'none', background: 'transparent', padding: 6, flexShrink: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', color: showEmojiPanel ? '#07c160' : '#555' }}
          >
            <Smile size={24} />
          </button>

          {/* 发送 or 附件 */}
          {inputText.trim() ? (
            <button
              data-action="chat.message.send"
              onClick={handleSend}
              style={{
                background: '#07c160', color: '#fff',
                border: 'none', borderRadius: 6,
                padding: '8px 14px', fontSize: 15,
                cursor: 'pointer', flexShrink: 0,
              }}
            >
              发送
            </button>
          ) : (
            <button
              data-action="chat.morePanel.toggle"
              onClick={() => { setShowEmojiPanel(false); setShowMorePanel(v => !v); }}
              style={{ border: 'none', background: 'transparent', padding: 6, flexShrink: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', color: showMorePanel ? '#07c160' : '#555' }}
            >
              <Plus size={24} />
            </button>
          )}
        </div>

        {/* 更多功能面板（加号展开） */}
        {showMorePanel && (
          <MorePanel
            onClose={() => setShowMorePanel(false)}
            onSendRedPacket={() => {
              if (id) sendMessage(id, { type: 'red_packet', sender: 'me', redPacket: { message: '恭喜发财', amount: 888, status: 'unopened', senderId: 'me' } });
              setShowMorePanel(false);
            }}
            onOpenLocation={() => { setShowMorePanel(false); navigate('/select-location'); }}
          />
        )}

        {/* 表情面板 */}
        {showEmojiPanel && (
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 4,
            padding: '8px 12px 12px', background: '#f7f7f7',
            borderTop: '1px solid #e8e8e8',
          }}>
            {QUICK_EMOJI.map(em => (
              <button
                key={em}
                data-action="chat.emoji.insert"
                onClick={() => { setInputText(t => t + em); inputRef.current?.focus(); }}
                style={{
                  border: 'none', background: 'transparent',
                  fontSize: 28, cursor: 'pointer', padding: 4,
                  borderRadius: 6,
                }}
              >
                {em}
              </button>
            ))}
            {inputText && (
              <button
                onClick={() => setInputText(t => [...t].slice(0, -2).join(''))}
                style={{
                  border: 'none', background: '#e0e0e0', borderRadius: 6,
                  padding: '4px 10px', cursor: 'pointer', fontSize: 14, color: '#555',
                  alignSelf: 'center',
                }}
              >
                ⌫
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
