import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

interface InfoRow {
  label: string;
  value: string;
  path: string;
  trigger: string;
}

export default function ProfileDetail() {
  const navigate = useNavigate();
  const user = useWechatStore(s => s.user);

  const rows: InfoRow[] = [
    { label: '名字',   value: user.name,      path: '/me/name',      trigger: 'profile.name.open' },
    { label: '微信号', value: user.wxid,      path: '/me/wxid',      trigger: 'profile.wxid.open' },
    { label: '手机号', value: user.phone,     path: '/me/phone',     trigger: 'profile.phone.open' },
    { label: '性别',   value: user.gender === 'male' ? '男' : user.gender === 'female' ? '女' : '未知', path: '/me/gender', trigger: 'profile.gender.open' },
    { label: '地区',   value: user.region,    path: '/me/region',    trigger: 'profile.region.open' },
    { label: '签名',   value: user.signature || '未填写', path: '/me/signature', trigger: 'profile.signature.open' },
    { label: '拍一拍', value: user.pat || '未设置',     path: '/me/pat',       trigger: 'profile.pat.open' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ededed' }}>
      <TopBar title="个人信息" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 头像行 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '14px 16px',
          }}>
            <span style={{ fontSize: 16 }}>头像</span>
            <img
              src={user.avatar}
              alt={user.name}
              style={{ width: 56, height: 56, borderRadius: 8, objectFit: 'cover' }}
              onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`; }}
            />
          </div>
        </div>

        {/* 二维码 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          <div
            data-trigger="profile.qrcode.open"
            onClick={() => navigate('/me/qrcode')}
            style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer' }}
          >
            <span style={{ fontSize: 16, flex: 1 }}>二维码名片</span>
            <span style={{ fontSize: 18, marginRight: 6 }}>⬛</span>
            <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
          </div>
        </div>

        {/* 基本信息 */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {rows.map((row, i) => (
            <div
              key={row.label}
              data-trigger={row.trigger}
              onClick={() => navigate(row.path)}
              style={{
                display: 'flex', alignItems: 'center', padding: '14px 16px',
                borderBottom: i < rows.length - 1 ? '1px solid #f0f0f0' : 'none',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 16, width: 72, color: '#333', flexShrink: 0 }}>{row.label}</span>
              <span style={{ flex: 1, fontSize: 15, color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {row.value}
              </span>
              <span style={{ color: '#ccc', fontSize: 18 }}>›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
