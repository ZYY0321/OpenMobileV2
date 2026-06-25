import React from 'react';
import { TopBar } from '../../components/TopBar';

export default function Register() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      <TopBar title="注册" />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: 15 }}>
        注册流程（待实现）
      </div>
    </div>
  );
}
