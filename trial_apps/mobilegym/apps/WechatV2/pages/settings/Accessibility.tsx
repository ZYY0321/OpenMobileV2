import React from 'react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

function Toggle({ value, onToggle, dataAction }: { value: boolean; onToggle: () => void; dataAction?: string }) {
  return (
    <div data-action={dataAction} onClick={onToggle}
      style={{ width: 50, height: 28, borderRadius: 14, background: value ? '#07c160' : '#ddd', position: 'relative', cursor: 'pointer', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: value ? 24 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', transition: 'left 0.15s' }} />
    </div>
  );
}

export default function Accessibility() {
  const acc = useWechatStore(s => s.settings.general.accessibility);
  const updateSettings = useWechatStore(s => s.updateSettings);

  const updateSports = (patch: Partial<typeof acc.wechatSports>) =>
    updateSettings({ general: { accessibility: { wechatSports: { ...acc.wechatSports, ...patch } } } });

  const items = [
    { label: '微信运动', key: 'wechatSports', enabled: acc.wechatSports.enabled, action: 'settings.accessibility.wechatSports.toggle', onToggle: () => updateSports({ enabled: !acc.wechatSports.enabled }) },
    { label: '腾讯新闻', key: 'tencentNews', enabled: acc.tencentNews.enabled, action: 'settings.accessibility.tencentNews.toggle', onToggle: () => updateSettings({ general: { accessibility: { tencentNews: { enabled: !acc.tencentNews.enabled } } } }) },
    { label: '听一听', key: 'broadcast', enabled: acc.broadcast.enabled, action: 'settings.accessibility.broadcast.toggle', onToggle: () => updateSettings({ general: { accessibility: { broadcast: { enabled: !acc.broadcast.enabled } } } }) },
    { label: 'QQ 邮箱', key: 'qqMail', enabled: acc.qqMail.enabled, action: 'settings.accessibility.qqMail.toggle', onToggle: () => updateSettings({ general: { accessibility: { qqMail: { enabled: !acc.qqMail.enabled } } } }) },
    { label: '微信支付', key: 'wechatPay', enabled: acc.wechatPay.enabled, action: 'settings.accessibility.wechatPay.toggle', onToggle: () => updateSettings({ general: { accessibility: { wechatPay: { enabled: !acc.wechatPay.enabled } } } }) },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="辅助功能" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {items.map((item, i) => (
            <div key={item.key} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: i < items.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
              <span style={{ flex: 1, fontSize: 16 }}>{item.label}</span>
              <Toggle value={item.enabled} onToggle={item.onToggle} dataAction={item.action} />
            </div>
          ))}
        </div>
        {/* 微信运动子选项 */}
        {acc.wechatSports.enabled && (
          <div style={{ background: '#fff', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}>
              <span style={{ flex: 1, fontSize: 16, color: '#333' }}>加入排行榜</span>
              <Toggle value={acc.wechatSports.joinLeaderboard} onToggle={() => updateSports({ joinLeaderboard: !acc.wechatSports.joinLeaderboard })} dataAction="settings.accessibility.wechatSports.joinLeaderboard.toggle" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px' }}>
              <span style={{ flex: 1, fontSize: 16, color: '#333' }}>显示步数</span>
              <Toggle value={acc.wechatSports.showSteps} onToggle={() => updateSports({ showSteps: !acc.wechatSports.showSteps })} dataAction="settings.accessibility.wechatSports.showSteps.toggle" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
