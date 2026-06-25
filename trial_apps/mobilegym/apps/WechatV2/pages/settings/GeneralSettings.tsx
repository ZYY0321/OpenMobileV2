import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';
import { useWechatStore } from '../../state';

export default function GeneralSettings() {
  const navigate = useNavigate();
  const { darkMode, mobileAutoPlay } = useWechatStore(s => s.settings.general);
  const updateSettings = useWechatStore(s => s.updateSettings);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="通用" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="settings.general.darkMode.open"
            onClick={() => navigate('/settings/general/dark-mode')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>深色模式</span>
            <span style={{ color: '#888', fontSize: 14, marginRight: 4 }}>{darkMode ? '深色' : '跟随系统'}</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>

          <div
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>移动网络朋友圈视频自动播放</span>
            <div
              data-action="settings.general.media.mobileAutoPlay.toggle"
              onClick={() => updateSettings({ general: { mobileAutoPlay: !mobileAutoPlay } })}
              style={{
                width: 50, height: 28, borderRadius: 14,
                background: mobileAutoPlay ? '#07c160' : '#ddd',
                position: 'relative', cursor: 'pointer', transition: 'background 0.2s',
              }}
            >
              <div style={{
                position: 'absolute', top: 3,
                left: mobileAutoPlay ? 24 : 3,
                width: 22, height: 22, borderRadius: '50%',
                background: '#fff', transition: 'left 0.2s',
              }} />
            </div>
          </div>

          <div
            data-trigger="settings.general.discover.open"
            onClick={() => navigate('/settings/general/discover')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>发现页管理</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>

          <div
            data-trigger="settings.general.accessibility.open"
            onClick={() => navigate('/settings/general/accessibility')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer' }}
          >
            <span style={{ flex: 1, fontSize: 16 }}>辅助功能</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
