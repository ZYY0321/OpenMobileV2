import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../state';

interface DiscoverItem {
  id: string;
  icon: string;
  label: string;
  path: string;
  trigger: string;
  settingKey?: string;
}

const ITEMS: DiscoverItem[][] = [
  [
    { id: 'moments', icon: '📷', label: '朋友圈', path: '/moments', trigger: 'discover.moments.open', settingKey: 'moments' },
    { id: 'channel', icon: '📺', label: '视频号', path: '/discover', trigger: 'discover.channel.open', settingKey: 'live' },
  ],
  [
    { id: 'scan', icon: '🔲', label: '扫一扫', path: '/scan', trigger: 'discover.scan.open' },
    { id: 'shake', icon: '📳', label: '摇一摇', path: '/discover', trigger: 'discover.shake.open', settingKey: 'shake' },
  ],
  [
    { id: 'nearby', icon: '📍', label: '附近的人', path: '/discover/nearby', trigger: 'discover.nearby.open', settingKey: 'nearbyPeople' },
  ],
  [
    { id: 'shopping', icon: '🛒', label: '购物', path: '/discover', trigger: 'discover.shopping.open', settingKey: 'shopping' },
    { id: 'games', icon: '🎮', label: '游戏', path: '/discover', trigger: 'discover.games.open', settingKey: 'games' },
    { id: 'mini', icon: '⬛', label: '小程序', path: '/discover', trigger: 'discover.mini.open', settingKey: 'miniPrograms' },
  ],
];

function DiscoverRow({ item }: { item: DiscoverItem }) {
  const navigate = useNavigate();
  return (
    <div
      data-trigger={item.trigger}
      onClick={() => navigate(item.path)}
      style={{
        display: 'flex', alignItems: 'center', padding: '14px 16px',
        background: '#fff', borderBottom: '1px solid #f0f0f0',
        cursor: 'pointer',
      }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: 8,
        background: '#07c160', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, marginRight: 14, flexShrink: 0,
      }}>
        {item.icon}
      </div>
      <span style={{ fontSize: 16, flex: 1 }}>{item.label}</span>
      <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
    </div>
  );
}

export default function Discover() {
  const navigate = useNavigate();
  const discoverSettings = useWechatStore(s => s.settings.general.discover);

  // 根据设置过滤显示项
  const visibleGroups = ITEMS.map(group =>
    group.filter(item => {
      if (!item.settingKey) return true;
      return discoverSettings[item.settingKey as keyof typeof discoverSettings] !== false;
    })
  ).filter(group => group.length > 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      {/* 顶栏 */}
      <div style={{
        display: 'flex', alignItems: 'center', height: 44,
        background: '#ededed', borderBottom: '1px solid #d9d9d9',
        padding: '0 16px', flexShrink: 0,
      }}>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 18, fontWeight: '600' }}>发现</span>
        </div>
        <button
          data-trigger="discover.search.open"
          onClick={() => navigate('/search')}
          style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer' }}
        >
          🔍
        </button>
      </div>

      {/* 发现项列表 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {visibleGroups.map((group, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            {group.map(item => <DiscoverRow key={item.id} item={item} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
