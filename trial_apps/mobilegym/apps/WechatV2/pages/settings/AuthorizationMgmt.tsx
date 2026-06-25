import React, { useState } from 'react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

export default function AuthorizationMgmt() {
  const apps = useWechatStore(s => s.authorizedApps);
  const deauthorizeApp = useWechatStore(s => s.deauthorizeApp);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="授权管理" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {apps.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', padding: '80px 20px', fontSize: 15 }}>暂无授权应用</div>
        ) : (
          <div style={{ background: '#fff' }}>
            {apps.map((app, i) => (
              <div key={app.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: i < apps.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                <img src={app.icon} alt={app.name} style={{ width: 44, height: 44, borderRadius: 8, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: '500' }}>{app.name}</div>
                  <div style={{ fontSize: 12, color: '#999', marginTop: 2 }}>{app.permissions.slice(0, 2).join('、')}</div>
                </div>
                <button
                  data-action="settings.privacy.authorization.deauthorize"
                  data-app-id={app.id}
                  onClick={() => setConfirmId(app.id)}
                  style={{ border: '1px solid #ddd', borderRadius: 6, padding: '4px 10px', fontSize: 13, background: '#fff', cursor: 'pointer', color: '#333' }}
                >
                  取消授权
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {confirmId && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: '#fff', borderRadius: 12, width: 280, overflow: 'hidden' }}>
            <div style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>取消授权</div>
              <div style={{ fontSize: 14, color: '#666' }}>取消后，该应用将无法再使用你的微信授权登录。</div>
            </div>
            <div style={{ borderTop: '1px solid #e5e5e5', display: 'flex' }}>
              <button onClick={() => setConfirmId(null)} style={{ flex: 1, padding: 16, border: 'none', background: 'transparent', fontSize: 16, cursor: 'pointer', borderRight: '1px solid #e5e5e5' }}>取消</button>
              <button
                data-action="settings.privacy.authorization.deauthorize.confirm"
                onClick={() => { deauthorizeApp(confirmId); setConfirmId(null); }}
                style={{ flex: 1, padding: 16, border: 'none', background: 'transparent', fontSize: 16, color: '#ff4d4f', cursor: 'pointer' }}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
