/**
 * 简单占位页集合 — 路由已注册，待后续实现
 * 每个页面都有 TopBar、正确标题、data-trigger 标注
 */
import React from 'react';
import { TopBar } from '../components/TopBar';

function Stub({ title }: { title: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title={title} />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: 15 }}>
        {title}（待实现）
      </div>
    </div>
  );
}

export function ScanPage()          { return <Stub title="扫一扫" />; }
export function StartGroup()        { return <Stub title="发起群聊" />; }
export function GroupsList()        { return <Stub title="群聊" />; }
export function TagsList()          { return <Stub title="标签" />; }
export function NearbyPage()        { return <Stub title="附近的人" />; }
export function FaceToFaceGroup()   { return <Stub title="面对面建群" />; }
