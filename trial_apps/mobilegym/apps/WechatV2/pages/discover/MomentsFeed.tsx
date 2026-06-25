import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';
import type { Moment } from '../../types';

function formatTimeAgo(ts: number): string {
  const abs = ts < 0 ? Date.now() + ts : ts;
  const diff = Date.now() - abs;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} 天前`;
  const d = new Date(abs);
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

function MomentCard({ moment }: { moment: Moment }) {
  const navigate = useNavigate();
  const contacts = useWechatStore(s => s.contacts);
  const user = useWechatStore(s => s.user);
  const likeMoment = useWechatStore(s => s.likeMoment);
  const commentMoment = useWechatStore(s => s.commentMoment);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState('');

  const isMe = moment.authorWxid === user.wxid;
  const author = isMe ? user : contacts.find(c => c.wxid === moment.authorWxid);
  if (!author) return null;

  const authorName = isMe ? user.name : (('nickname' in author ? (author as any).nickname : null) ?? author.name);
  const authorAvatar = author.avatar;
  const isLiked = moment.likes.includes(user.wxid);

  return (
    <div style={{ background: '#fff', marginBottom: 8, padding: '12px 16px' }}>
      {/* 头像 + 名称 */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
        <img
          src={authorAvatar}
          alt={authorName}
          onClick={() => navigate(`/moments/${moment.authorWxid}`)}
          style={{ width: 42, height: 42, borderRadius: 6, objectFit: 'cover', cursor: 'pointer', flexShrink: 0 }}
          onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${authorName}`; }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, color: '#576b95', fontWeight: '500', marginBottom: 6 }}>{authorName}</div>

          {/* 文字内容 */}
          {moment.content && (
            <div style={{ fontSize: 15, color: '#000', lineHeight: 1.6, marginBottom: 8 }}>
              {moment.content}
            </div>
          )}

          {/* 图片网格 */}
          {moment.images && moment.images.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: moment.images.length === 1 ? '1fr' : moment.images.length <= 4 ? '1fr 1fr' : '1fr 1fr 1fr',
              gap: 4, marginBottom: 8,
              maxWidth: moment.images.length === 1 ? 240 : '100%',
            }}>
              {moment.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    objectFit: 'cover',
                    borderRadius: 4,
                  }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ))}
            </div>
          )}

          {/* 位置 */}
          {moment.location && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6, color: '#576b95', fontSize: 13 }}>
              <span>📍</span>
              <span>{moment.location.name}</span>
            </div>
          )}

          {/* 时间 + 操作 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
            <span style={{ fontSize: 12, color: '#999' }}>{formatTimeAgo(moment.timestamp)}</span>
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                data-action="moment.comment.open"
                data-moment-id={moment.id}
                onClick={() => setShowCommentInput(v => !v)}
                style={{ border: 'none', background: 'transparent', color: '#888', fontSize: 18, cursor: 'pointer' }}
              >
                💬
              </button>
              <button
                data-action="moment.like"
                data-moment-id={moment.id}
                onClick={() => likeMoment(moment.id, user.wxid)}
                style={{ border: 'none', background: 'transparent', color: isLiked ? '#fa8c16' : '#888', fontSize: 18, cursor: 'pointer' }}
              >
                {isLiked ? '❤️' : '🤍'}
              </button>
            </div>
          </div>

          {/* 评论输入框 */}
          {showCommentInput && (
            <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
              <input
                autoFocus
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="发表评论..."
                onKeyDown={e => {
                  if (e.key === 'Enter' && commentText.trim()) {
                    commentMoment(moment.id, { authorWxid: user.wxid, content: commentText.trim() });
                    setCommentText('');
                    setShowCommentInput(false);
                  }
                }}
                style={{ flex: 1, border: '1px solid #ddd', borderRadius: 6, padding: '6px 10px', fontSize: 14, outline: 'none' }}
              />
              <button
                data-action="moment.comment.submit"
                data-moment-id={moment.id}
                onClick={() => {
                  if (!commentText.trim()) return;
                  commentMoment(moment.id, { authorWxid: user.wxid, content: commentText.trim() });
                  setCommentText('');
                  setShowCommentInput(false);
                }}
                style={{ border: 'none', background: '#07c160', color: '#fff', borderRadius: 6, padding: '6px 12px', fontSize: 14, cursor: 'pointer' }}
              >
                发送
              </button>
            </div>
          )}

          {/* 点赞列表 */}
          {moment.likes.length > 0 && (
            <div style={{
              background: '#f5f5f5', borderRadius: 4, padding: '6px 8px',
              fontSize: 13, color: '#576b95', marginTop: 6,
            }}>
              ❤️ {moment.likes.map(wxid => {
                const c = wxid === user.wxid ? user : contacts.find(ct => ct.wxid === wxid);
                return c?.name ?? wxid;
              }).join('、')}
            </div>
          )}

          {/* 评论列表 */}
          {moment.comments.length > 0 && (
            <div style={{ background: '#f5f5f5', borderRadius: 4, padding: '6px 8px', marginTop: 4 }}>
              {moment.comments.map(cmt => {
                const c = cmt.authorWxid === user.wxid ? user : contacts.find(ct => ct.wxid === cmt.authorWxid);
                return (
                  <div key={cmt.id} style={{ fontSize: 13, marginBottom: 2 }}>
                    <span style={{ color: '#576b95', fontWeight: '500' }}>{c?.name ?? cmt.authorWxid}</span>
                    <span style={{ color: '#333' }}>：{cmt.content}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MomentsFeed() {
  const navigate = useNavigate();
  const moments = useWechatStore(s => s.moments);
  const user = useWechatStore(s => s.user);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar
        title="朋友圈"
        showBack
        rightContent={
          <div style={{ display: 'flex', gap: 8 }}>
            {/* 点击相机发图文 */}
            <button
              data-trigger="moments.post.open.click"
              onClick={() => navigate('/post-moment')}
              style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer' }}
              title="发照片/视频"
            >
              📷
            </button>
          </div>
        }
      />

      {/* 封面区域 */}
      <div style={{ position: 'relative', height: 160, background: '#c8e6c9', flexShrink: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4))',
        }} />
        {/* 我的头像（右下角）*/}
        <img
          src={user.avatar}
          alt={user.name}
          style={{
            position: 'absolute', bottom: 12, right: 16,
            width: 56, height: 56, borderRadius: 8, objectFit: 'cover',
            border: '3px solid #fff',
          }}
          onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`; }}
        />
        <div style={{
          position: 'absolute', bottom: 18, right: 84,
          color: '#fff', fontSize: 16, fontWeight: '500',
        }}>
          {user.name}
        </div>
        {/* 长按相机图标发纯文字 */}
        <button
          data-trigger="moments.post.open.longPress"
          onClick={() => navigate('/post-text-moment')}
          style={{
            position: 'absolute', top: 12, right: 12,
            border: 'none', background: 'rgba(0,0,0,0.3)',
            color: '#fff', borderRadius: 6,
            padding: '4px 8px', fontSize: 12, cursor: 'pointer',
          }}
        >
          📝 发文字
        </button>
      </div>

      {/* 动态流 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {moments.map(m => <MomentCard key={m.id} moment={m} />)}
      </div>
    </div>
  );
}
