import React from 'react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

function formatAmount(fen: number) {
  return `¥${(fen / 100).toFixed(2)}`;
}

export default function Subscriptions() {
  const subs = useWechatStore(s => s.subscriptions);
  const cancelSubscription = useWechatStore(s => s.cancelSubscription);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="自动续费" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {subs.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#999', padding: '80px 20px', fontSize: 15 }}>暂无自动续费项目</div>
        ) : (
          <div style={{ background: '#fff' }}>
            {subs.map((sub, i) => (
              <div key={sub.id} style={{ padding: '16px', borderBottom: i < subs.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <img src={sub.icon} alt={sub.name} style={{ width: 40, height: 40, borderRadius: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: '500' }}>{sub.name}</div>
                    <div style={{ fontSize: 13, color: '#999' }}>{formatAmount(sub.amount)}/{sub.cycle === 'monthly' ? '月' : '年'}</div>
                  </div>
                  <span style={{ fontSize: 12, color: sub.status === 'active' ? '#07c160' : '#999', border: `1px solid ${sub.status === 'active' ? '#07c160' : '#999'}`, borderRadius: 4, padding: '2px 6px' }}>
                    {sub.status === 'active' ? '已订阅' : '已取消'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: '#999' }}>下次续费：{sub.nextBillingDate}</span>
                  {sub.status === 'active' && (
                    <button
                      data-action="settings.subscription.cancel"
                      data-sub-id={sub.id}
                      onClick={() => cancelSubscription(sub.id)}
                      style={{ border: '1px solid #ddd', borderRadius: 6, padding: '4px 10px', fontSize: 13, background: '#fff', cursor: 'pointer', color: '#ff4d4f' }}
                    >
                      取消订阅
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
