import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';

export default function Login() {
  const navigate = useNavigate();
  const login = useWechatStore(s => s.login);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!phone.trim()) { setError('请输入手机号'); return; }
    if (!password.trim()) { setError('请输入密码'); return; }
    // 模拟登录：任意手机号 + 密码 = 成功，userId = 'xiaoming001'
    login('xiaoming001');
    navigate('/', { replace: true });
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      height: '100%', background: '#fff', padding: '60px 32px 40px',
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 48, textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 20,
          background: '#07c160', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 48, margin: '0 auto 16px',
        }}>
          💬
        </div>
        <div style={{ fontSize: 26, fontWeight: '600', color: '#000' }}>微信</div>
      </div>

      {/* 输入区 */}
      <div style={{ width: '100%', marginBottom: 24 }}>
        <div style={{
          border: '1px solid #e0e0e0', borderRadius: 10, overflow: 'hidden',
          marginBottom: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f0f0f0' }}>
            <span style={{ fontSize: 13, color: '#888', width: 60, flexShrink: 0 }}>手机号</span>
            <input
              value={phone}
              onChange={e => { setPhone(e.target.value); setError(''); }}
              placeholder="请输入手机号"
              type="tel"
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15 }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px' }}>
            <span style={{ fontSize: 13, color: '#888', width: 60, flexShrink: 0 }}>密码</span>
            <input
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="请输入密码"
              type="password"
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 15 }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
          </div>
        </div>

        {error && (
          <div style={{ color: '#ff4d4f', fontSize: 13, textAlign: 'center', marginBottom: 8 }}>{error}</div>
        )}

        <button
          data-action="auth.login.submit"
          onClick={handleLogin}
          style={{
            width: '100%', padding: '14px',
            background: '#07c160', color: '#fff',
            border: 'none', borderRadius: 10,
            fontSize: 16, fontWeight: '500', cursor: 'pointer',
          }}
        >
          登录
        </button>
      </div>

      {/* 底部操作 */}
      <div style={{ display: 'flex', gap: 32, marginTop: 'auto' }}>
        <button
          data-trigger="auth.forgotPassword.open"
          onClick={() => navigate('/auth/forgot-password')}
          style={{ border: 'none', background: 'transparent', color: '#07c160', fontSize: 15, cursor: 'pointer' }}
        >
          忘记密码
        </button>
        <button
          data-trigger="auth.register.open"
          onClick={() => navigate('/auth/register')}
          style={{ border: 'none', background: 'transparent', color: '#07c160', fontSize: 15, cursor: 'pointer' }}
        >
          新用户注册
        </button>
      </div>
    </div>
  );
}
