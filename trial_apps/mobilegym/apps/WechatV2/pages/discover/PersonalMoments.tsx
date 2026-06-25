import React from 'react';
import { useParams } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';
import type { Moment } from '../../types';

function formatTimeAgo(ts: number): string {
  const abs = ts < 0 ? Date.now() + ts : ts;
  const diff = Date.now() - abs;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
  const d = new Date(abs);
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

export default function PersonalMoments() {
  const { wxid } = useParams<{ wxid: string }>();
  const user = useWechatStore(s => s.user);
  const contacts = useWechatStore(s => s.contacts);
  const moments = useWechatStore(s => s.moments);
  const likeMoment = useWechatStore(s => s.likeMoment);

  const isMe = wxid === user.wxid;
  const target = isMe ? user : contacts.find(c => c.wxid === wxid);
  const name = target?.name ?? wxid ?? '';
  const avatar = target?.avatar ?? `https://api.dicebear.com/7.x/initials/svg?seed=${wxid}`;

  const myMoments = moments.filter(m => m.authorWxid === wxid);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title={`${name}的朋友圈`} />

      {/* 封面 + 头像 */}
      <div style={{ position: 'relative', height: 160, background: '#b2dfdb', flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.35))' }} />
        <img
          src={avatar}
          alt={name}
          style={{ position: 'absolute', bottom: 12, right: 16, width: 56, height: 56, borderRadius: 8, objectFit: 'cover', border: '3px solid #fff' }}
          onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${name}`; }}
        />
        <div style={{ position: 'absolute', bottom: 18, right: 84, color: '#fff', fontSize: 16, fontWeight: '500' }}>
          {name}
        </div>
      </div>

      {/* 动态列表 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {myMoments.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', padding: '60px 20px', fontSize: 15 }}>
            暂无朋友圈动态
          </div>
        ) : (
          myMoments.map(m => (
            <div key={m.id} style={{ background: '#fff', marginBottom: 8, padding: '12px 16px' }}>
              {m.content && (
                <div style={{ fontSize: 15, color: '#000', lineHeight: 1.6, marginBottom: 8 }}>{m.content}</div>
              )}
              {m.images && m.images.length > 0 && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: m.images.length === 1 ? '1fr' : m.images.length <= 4 ? '1fr 1fr' : '1fr 1fr 1fr',
                  gap: 4, marginBottom: 8,
                  maxWidth: m.images.length === 1 ? 220 : '100%',
                }}>
                  {m.images.map((img, i) => (
                    <img key={i} src={img} alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
                  ))}
                </div>
              )}
              {m.location && (
                <div style={{ fontSize: 13, color: '#576b95', marginBottom: 6 }}>📍 {m.location.name}</div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#999' }}>{formatTimeAgo(m.timestamp)}</span>
                <button
                  data-action="moment.like"
                  data-moment-id={m.id}
                  onClick={() => likeMoment(m.id, user.wxid)}
                  style={{ border: 'none', background: 'transparent', fontSize: 18, cursor: 'pointer',
                    color: m.likes.includes(user.wxid) ? '#fa8c16' : '#888' }}
                >
                  {m.likes.includes(user.wxid) ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
