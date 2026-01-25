import React from 'react';
import { useNavigate } from 'react-router-dom';

function DonatorHome() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">歡迎, {username}!</h1></div>
      <p className="encouragement-text">你的每一個善舉都為社會增添溫暖！</p>
      <button className="btn btn-primary btn-large" onClick={() => navigate('/donator/order/new')}>立即捐飯</button>
    </div>
  );
}

export default DonatorHome;
