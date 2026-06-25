import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

export default function EditSignature() {
  const navigate = useNavigate();
  const signature = useWechatStore(s => s.user.signature);
  const updateUser = useWechatStore(s => s.updateUser);
  const [value, setValue] = useState(signature);

  const handleSave = () => {
    updateUser({ signature: value });
    navigate(-1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      <TopBar
        title="个性签名"
        rightContent={
          <button
            data-action="profile.signature.save"
            onClick={handleSave}
            style={{ border: 'none', background: 'transparent', color: '#07c160', fontSize: 16, cursor: 'pointer' }}
          >
            保存
          </button>
        }
      />
      <div style={{ flex: 1, padding: 16 }}>
        <textarea
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="填写个性签名"
          maxLength={100}
          autoFocus
          style={{
            width: '100%', minHeight: 120, border: 'none', outline: 'none',
            fontSize: 16, lineHeight: 1.6, resize: 'none', fontFamily: 'inherit',
          }}
        />
        <div style={{ textAlign: 'right', color: '#ccc', fontSize: 13 }}>{value.length}/100</div>
      </div>
    </div>
  );
}
