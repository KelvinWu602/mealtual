import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await login(username, password);
      const { auth_header } = response.data;

      localStorage.setItem('auth_token', auth_header);
      localStorage.setItem('username', username);

      const role = localStorage.getItem('user_role') || 'receiver';
      if (role === 'receiver') {
        navigate('/receiver/home');
      } else {
        navigate('/donator/home');
      }
    } catch (err) {
      setError('我哋一齊試多一次好嗎？請檢查用戶名稱同密碼。');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">🤝 歡迎來到 Mealtual</h1>
        <p className="page-subtitle">
          一個溫暖嘅社區，讓我哋互相幫助
        </p>
      </div>

      {error && (
        <div className="error-message">
          😊 {error}
        </div>
      )}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label className="form-label">你嘅用戶名稱</label>
          <input
            type="text"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="請輸入你嘅名稱"
            required
            autoComplete="username"
          />
        </div>

        <div className="form-group">
          <label className="form-label">你嘅密碼</label>
          <input
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="請輸入密碼"
            required
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          登入 — 我返嚟喇！
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/register')}
        >
          第一次嚟？歡迎加入我哋！
        </button>
      </form>

      <div style={{
        marginTop: 'var(--space-xxl)',
        padding: 'var(--space-lg)',
        textAlign: 'center',
        fontSize: 'var(--font-size-large)',
        color: 'var(--color-text-light)',
        lineHeight: 'var(--line-height-relaxed)'
      }}>
        💛 我哋相信每個人都值得有尊嚴咁生活。<br />
        你並唔孤單，我哋一齊支持你。
      </div>
    </div>
  );
}

export default Login;
