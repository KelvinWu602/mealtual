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

      // Store auth token
      localStorage.setItem('auth_token', auth_header);
      localStorage.setItem('username', username);

      // Redirect based on role (stored during registration, or ask backend)
      const role = localStorage.getItem('user_role') || 'receiver';
      if (role === 'receiver') {
        navigate('/receiver/home');
      } else {
        navigate('/donator/home');
      }
    } catch (err) {
      setError(err.response?.data?.error || '登入失敗，請檢查用戶名和密碼');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Mealtual</h1>
        <p className="page-subtitle">餐食互助平台</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label className="form-label">用戶名稱</label>
          <input
            type="text"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="請輸入用戶名稱"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">密碼</label>
          <input
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="請輸入密碼"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          登入
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/register')}
        >
          註冊新帳號
        </button>
      </form>
    </div>
  );
}

export default Login;
