import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register, login } from '../services/api';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('receiver');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await register(username, password, role);
      localStorage.setItem('user_role', role);

      const loginResponse = await login(username, password);
      const { auth_header } = loginResponse.data;
      localStorage.setItem('auth_token', auth_header);
      localStorage.setItem('username', username);

      if (role === 'receiver') {
        navigate('/receiver/home');
      } else {
        navigate('/donator/home');
      }
    } catch (err) {
      if (err.response?.status === 409) {
        setError('呢個名稱已經有人用緊喇。不如試下用另一個名稱？');
      } else {
        setError('嗯... 我哋試多一次好嗎？可能係網絡問題。');
      }
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">🌟 歡迎加入我哋！</h1>
        <p className="page-subtitle">
          只需要簡單幾步，就可以成為我哋溫暖社區嘅一份子
        </p>
      </div>

      {error && (
        <div className="error-message">
          😊 {error}
        </div>
      )}

      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label className="form-label">你係咩身份呢？</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="role"
                value="receiver"
                checked={role === 'receiver'}
                onChange={(e) => setRole(e.target.value)}
              />
              <span>我需要幫助，想搵食物<br />
              <small style={{fontSize: 'var(--font-size-base)', color: 'var(--color-text-light)'}}>
                😊 我哋好樂意幫到你
              </small>
              </span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="role"
                value="donator"
                checked={role === 'donator'}
                onChange={(e) => setRole(e.target.value)}
              />
              <span>我想幫助其他人<br />
              <small style={{fontSize: 'var(--font-size-base)', color: 'var(--color-text-light)'}}>
                💛 多謝你嘅善心
              </small>
              </span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">幫我哋起個名稱啦</label>
          <input
            type="text"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="可以係你嘅花名或者真名"
            required
            autoComplete="username"
          />
          <small style={{
            fontSize: 'var(--font-size-base)',
            color: 'var(--color-text-light)',
            marginTop: 'var(--space-sm)',
            display: 'block'
          }}>
            唔使擔心，呢度好安全，唔會有人知你係邊個
          </small>
        </div>

        <div className="form-group">
          <label className="form-label">設定一個密碼</label>
          <input
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="簡單易記就得啦"
            required
            autoComplete="new-password"
            minLength="6"
          />
          <small style={{
            fontSize: 'var(--font-size-base)',
            color: 'var(--color-text-light)',
            marginTop: 'var(--space-sm)',
            display: 'block'
          }}>
            最少要6個字元，但你鍾意幾長都得
          </small>
        </div>

        <button type="submit" className="btn btn-primary">
          好喇！帶我入去！🎉
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          已經有帳號？返去登入
        </button>
      </form>

      <div style={{
        marginTop: 'var(--space-xxl)',
        padding: 'var(--space-xl)',
        background: 'var(--color-info-bg)',
        borderRadius: 'var(--radius-lg)',
        borderLeft: '6px solid var(--color-info)',
        fontSize: 'var(--font-size-large)',
        lineHeight: 'var(--line-height-relaxed)'
      }}>
        <strong>💙 我哋嘅承諾：</strong>
        <ul style={{marginTop: 'var(--space-md)', paddingLeft: 'var(--space-lg)'}}>
          <li>你嘅資料絕對保密</li>
          <li>我哋會尊重每一個人</li>
          <li>呢度冇任何判斷，只有關心</li>
        </ul>
      </div>
    </div>
  );
}

export default Register;
