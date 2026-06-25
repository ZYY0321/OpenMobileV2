import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

const MOCK_LOCATIONS = [
  '北京市朝阳区', '北京市海淀区', '北京市东城区', '上海市浦东新区',
  '广州市天河区', '杭州市西湖区', '成都市锦江区', '深圳市南山区',
];

export default function PostTextMoment() {
  const navigate = useNavigate();
  const textMomentDraft = useWechatStore(s => s.textMomentDraft);
  const updateTextMomentDraft = useWechatStore(s => s.updateTextMomentDraft);
  const clearTextMomentDraft = useWechatStore(s => s.clearTextMomentDraft);
  const postMoment = useWechatStore(s => s.postMoment);
  const user = useWechatStore(s => s.user);
  const [showLocations, setShowLocations] = React.useState(false);

  const handlePost = () => {
    if (!textMomentDraft.content.trim()) return;
    postMoment({
      authorWxid: user.wxid,
      type: 'text',
      content: textMomentDraft.content,
      location: textMomentDraft.location ?? undefined,
      visibility: 'public',
    });
    clearTextMomentDraft();
    navigate('/moments', { replace: true });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      <TopBar
        title="发表"
        rightContent={
          <button
            data-action="moments.postText.submit"
            onClick={handlePost}
            disabled={!textMomentDraft.content.trim()}
            style={{
              border: 'none',
              background: textMomentDraft.content.trim() ? '#07c160' : '#ccc',
              color: '#fff', borderRadius: 6,
              padding: '6px 14px', fontSize: 15,
              cursor: textMomentDraft.content.trim() ? 'pointer' : 'default',
            }}
          >
            发表
          </button>
        }
      />

      <div style={{ flex: 1, padding: 16 }}>
        {/* 用户信息 */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
          <img
            src={user.avatar}
            alt={user.name}
            style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover' }}
          />
          <span style={{ fontSize: 16, fontWeight: '500', alignSelf: 'center' }}>{user.name}</span>
        </div>

        {/* 文字输入 */}
        <textarea
          value={textMomentDraft.content}
          onChange={e => updateTextMomentDraft({ content: e.target.value })}
          placeholder="这一刻的想法..."
          autoFocus
          style={{
            width: '100%', minHeight: 160,
            border: 'none', outline: 'none',
            fontSize: 16, lineHeight: 1.6, resize: 'none',
            fontFamily: 'inherit',
          }}
        />

        {/* 选项行 */}
        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 16, marginTop: 16 }}>
          {/* 位置 */}
          <div
            data-trigger="selectLocation.open"
            onClick={() => setShowLocations(!showLocations)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 0', cursor: 'pointer',
              borderBottom: '1px solid #f0f0f0',
            }}
          >
            <span style={{ fontSize: 18 }}>📍</span>
            <span style={{ fontSize: 15, flex: 1, color: textMomentDraft.location ? '#576b95' : '#999' }}>
              {textMomentDraft.location?.name ?? '所在位置'}
            </span>
            {textMomentDraft.location && (
              <button
                onClick={(e) => { e.stopPropagation(); updateTextMomentDraft({ location: null }); }}
                style={{ border: 'none', background: 'transparent', color: '#999', fontSize: 16 }}
              >
                ✕
              </button>
            )}
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>

          {/* 位置列表 */}
          {showLocations && (
            <div style={{ background: '#f9f9f9', borderRadius: 8, margin: '8px 0' }}>
              {MOCK_LOCATIONS.map(loc => (
                <div
                  key={loc}
                  onClick={() => {
                    updateTextMomentDraft({ location: { name: loc } });
                    setShowLocations(false);
                  }}
                  style={{
                    padding: '10px 14px', cursor: 'pointer',
                    borderBottom: '1px solid #eee', fontSize: 15,
                    color: textMomentDraft.location?.name === loc ? '#07c160' : '#333',
                  }}
                >
                  {textMomentDraft.location?.name === loc ? '✓ ' : ''}{loc}
                </div>
              ))}
            </div>
          )}

          {/* 可见范围（占位）*/}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 0' }}>
            <span style={{ fontSize: 18 }}>👥</span>
            <span style={{ fontSize: 15, flex: 1, color: '#999' }}>所有人可见</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
