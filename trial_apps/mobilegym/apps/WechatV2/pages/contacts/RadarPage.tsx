import React, { useState, useEffect } from 'react';
import { TopBar } from '../../components/TopBar';

export default function RadarPage() {
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setScanning(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#1a1a2e' }}>
      <TopBar title="雷达加好友" style={{ background: '#1a1a2e', borderBottom: 'none' }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        {/* 雷达动画 */}
        <div style={{ position: 'relative', width: 200, height: 200 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              position: 'absolute', inset: 0,
              border: `2px solid rgba(7,193,96,${0.4 - i * 0.1})`,
              borderRadius: '50%',
              transform: `scale(${i * 0.33})`,
              animation: scanning ? `pulse 2s ${i * 0.3}s infinite` : 'none',
            }} />
          ))}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 60, height: 60, borderRadius: '50%',
              background: '#07c160', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28,
            }}>
              📡
            </div>
          </div>
        </div>
        <p style={{ color: '#fff', fontSize: 16, margin: 0 }}>
          {scanning ? '正在搜索附近好友...' : '附近暂无用户'}
        </p>
        <p style={{ color: '#888', fontSize: 13, textAlign: 'center', padding: '0 32px', margin: 0 }}>
          请确保双方都打开了雷达加好友功能
        </p>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
}
