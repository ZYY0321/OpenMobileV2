import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../components/TopBar';

const LOCATIONS = [
  '北京市朝阳区', '北京市海淀区', '北京市东城区', '北京市西城区',
  '上海市浦东新区', '上海市徐汇区', '广州市天河区', '深圳市南山区',
  '杭州市西湖区', '成都市锦江区', '重庆市渝中区', '西安市雁塔区',
];

export default function SelectLocation() {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="所在位置" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ background: '#fff' }}>
          {LOCATIONS.map((loc, i) => (
            <div
              key={loc}
              data-action="selectLocation.pick"
              data-location={loc}
              onClick={() => navigate(-1)}
              style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: i < LOCATIONS.length - 1 ? '1px solid #f0f0f0' : 'none', cursor: 'pointer' }}
            >
              <span style={{ fontSize: 18, marginRight: 12 }}>📍</span>
              <span style={{ fontSize: 15 }}>{loc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
