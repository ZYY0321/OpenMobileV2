import React from 'react';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

export default function MyWxid() {
  const wxid = useWechatStore(s => s.user.wxid);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="我的微信号" />
      <div style={{ flex: 1 }}>
        <div style={{ background: '#fff', marginTop: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px' }}>
            <span style={{ fontSize: 16, color: '#333' }}>微信号</span>
            <span style={{ fontSize: 16, color: '#000', fontWeight: '500' }} data-field="user.wxid">{wxid}</span>
          </div>
        </div>
        <div style={{ padding: '12px 16px', fontSize: 13, color: '#999' }}>
          微信号设置后可以修改，但只能修改一次。
        </div>
      </div>
    </div>
  );
}
