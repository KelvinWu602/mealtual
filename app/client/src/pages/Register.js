import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';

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

      // Store role for future reference
      localStorage.setItem('user_role', role);

      // Auto login after registration
     const loginResponse = await require('../services/api').login(username, password);
      const { auth_header } = loginResponse.data;
      localStorage.setItem('auth_token', auth_header);
      localStorage.setItem('username', username);

      if (role === 'receiver') {
        navigate('/receiver/home');
      } else {
        navigate('/donator/home');
      }
    } catch (err) {
      setError(err.response?.data?.error || '註冊失敗');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">註冊新帳號</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label className="form-label">選擇身份</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="role"
                value="receiver"
                checked={role === 'receiver'}
                onChange={(e) => setRole(e.target.value)}
              />
              接收者 (露宿者)
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="role"
                value="donator"
                checked={role === 'donator'}
                onChange={(e) => setRole(e.target.value)}
              />
              捐贈者
            </label>
          </div>
        </div>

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
          註冊並登入
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          返回登入
        </button>
      </form>
    </div>
  );
}

export default Register;
