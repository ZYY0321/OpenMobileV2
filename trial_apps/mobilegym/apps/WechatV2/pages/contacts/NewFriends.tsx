import React from 'react';
import { TopBar } from '../../components/TopBar';

export default function NewFriends() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="新的朋友" />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: 15 }}>
        暂无新的好友申请
      </div>
    </div>
  );
}
