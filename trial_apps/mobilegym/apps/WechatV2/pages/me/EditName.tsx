import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWechatStore } from '../../state';
import { TopBar } from '../../components/TopBar';

export default function EditName() {
  const navigate = useNavigate();
  const name = useWechatStore(s => s.user.name);
  const updateUser = useWechatStore(s => s.updateUser);
  const [value, setValue] = useState(name);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      <TopBar
        title="名字"
        rightContent={
          <button
            data-action="profile.name.save"
            onClick={() => { updateUser({ name: value.trim() || name }); navigate(-1); }}
            style={{ border: 'none', background: 'transparent', color: '#07c160', fontSize: 16, cursor: 'pointer' }}
          >
            保存
          </button>
        }
      />
      <div style={{ padding: 16 }}>
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          maxLength={20}
          autoFocus
          style={{
            width: '100%', fontSize: 16, border: 'none', outline: 'none',
            borderBottom: '1px solid #07c160', padding: '8px 0',
          }}
        />
        <div style={{ textAlign: 'right', color: '#ccc', fontSize: 13, marginTop: 4 }}>{value.length}/20</div>
      </div>
    </div>
  );
}
