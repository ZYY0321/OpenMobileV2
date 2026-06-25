import React from 'react';
import { useNavigate } from 'react-router-dom';

interface TopBarProps {
  title: string;
  showBack?: boolean;
  rightContent?: React.ReactNode;
  onBack?: () => void;
  style?: React.CSSProperties;
}

export function TopBar({ title, showBack = true, rightContent, onBack, style }: TopBarProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) { onBack(); return; }
    navigate(-1);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      height: 44,
      background: '#ededed',
      borderBottom: '1px solid #d9d9d9',
      padding: '0 8px',
      flexShrink: 0,
      ...style,
    }}>
      {/* 左侧：返回按钮 */}
      <div style={{ width: 60, display: 'flex', alignItems: 'center' }}>
        {showBack && (
          <button
            data-action="back"
            onClick={handleBack}
            style={{
              display: 'flex', alignItems: 'center', gap: 2,
              border: 'none', background: 'transparent',
              color: '#07c160', fontSize: 16, cursor: 'pointer',
              padding: '8px 4px',
            }}
          >
            <span style={{ fontSize: 20 }}>‹</span>
            <span style={{ fontSize: 15 }}>返回</span>
          </button>
        )}
      </div>

      {/* 中间：标题 */}
      <div style={{ flex: 1, textAlign: 'center' }}>
        <span style={{ fontSize: 17, fontWeight: '600', color: '#000' }}>{title}</span>
      </div>

      {/* 右侧：可选内容 */}
      <div style={{ width: 60, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        {rightContent}
      </div>
    </div>
  );
}
