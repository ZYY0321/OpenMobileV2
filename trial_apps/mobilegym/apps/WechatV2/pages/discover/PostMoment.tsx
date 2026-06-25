import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';

export default function PostMoment() {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      <TopBar title="发朋友圈" rightContent={
        <button style={{ border: 'none', background: '#ccc', color: '#fff', borderRadius: 6, padding: '6px 14px', fontSize: 15 }}>发表</button>
      } />
      <div style={{ flex: 1, padding: 16, color: '#999', fontSize: 15 }}>（图文朋友圈 - 待实现相册选择器）</div>
    </div>
  );
}
