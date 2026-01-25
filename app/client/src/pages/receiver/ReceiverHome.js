import React from 'react';
import { useNavigate } from 'react-router-dom';

function ReceiverHome() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const handleStartMatching = () => {
    navigate('/receiver/waiting');
  };

  const handleCourses = () => {
    navigate('/receiver/courses');
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">歡迎, {username}!</h1>
      </div>

      <p className="encouragement-text">今日會比昨天更好！</p>

      <button
        className="btn btn-primary btn-large"
        onClick={handleStartMatching}
      >
        立即開飯
      </button>

      <button
        className="btn btn-secondary"
        onClick={handleCourses}
      >
        繼續課程
      </button>
    </div>
  );
}

export default ReceiverHome;
