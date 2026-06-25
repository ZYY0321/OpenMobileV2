import React from 'react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

const OPTIONS = [
  { value: 'system', label: '跟随系统', description: '自动匹配系统外观' },
  { value: 'light',  label: '浅色',     description: '' },
  { value: 'dark',   label: '深色',     description: '' },
] as const;

export default function DarkMode() {
  const { darkMode, followSystem } = useWechatStore(s => s.settings.general);
  const updateSettings = useWechatStore(s => s.updateSettings);

  const currentValue = followSystem ? 'system' : darkMode ? 'dark' : 'light';

  const handleSelect = (value: 'system' | 'light' | 'dark') => {
    if (value === 'system') {
      updateSettings({ general: { followSystem: true, darkMode: false } });
    } else if (value === 'dark') {
      updateSettings({ general: { followSystem: false, darkMode: true } });
    } else {
      updateSettings({ general: { followSystem: false, darkMode: false } });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="深色模式" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {OPTIONS.map((opt, i) => (
            <div
              key={opt.value}
              data-action={`settings.general.darkMode.mode.select.${opt.value}`}
              onClick={() => handleSelect(opt.value)}
              style={{
                display: 'flex', alignItems: 'center', padding: '16px 16px',
                cursor: 'pointer',
                borderBottom: i < OPTIONS.length - 1 ? '1px solid #f0f0f0' : 'none',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16 }}>{opt.label}</div>
                {opt.description && (
                  <div style={{ fontSize: 13, color: '#999', marginTop: 2 }}>{opt.description}</div>
                )}
              </div>
              {currentValue === opt.value && (
                <span style={{ color: '#07c160', fontSize: 20 }}>✓</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
