import React from 'react';
import { useNavigate } from 'react-router-dom';

function DonatorComplete() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">訂單完成</h1></div>
      <p className="encouragement-text">多謝你的善舉！</p>
      <button className="btn btn-primary" onClick={() => navigate('/donator/home')}>返回主頁</button>
    </div>
  );
}

export default DonatorComplete;
