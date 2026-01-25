import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ReceiverComplete() {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState({ food: 0, care: 0, overall: 0 });

  const StarRating = ({ value, onChange }) => (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={`star ${star <= value ? 'filled' : ''}`} onClick={() => onChange(star)}>★</span>
      ))}
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">訂單完成</h1>
      </div>
      <div className="rating-group">
        <div className="form-label">食物質素</div>
        <StarRating value={ratings.food} onChange={(v) => setRatings({...ratings, food: v})} />
      </div>
      <div className="rating-group">
        <div className="form-label">捐贈者關懷度</div>
        <StarRating value={ratings.care} onChange={(v) => setRatings({...ratings, care: v})} />
      </div>
      <div className="rating-group">
        <div className="form-label">整體感受</div>
        <StarRating value={ratings.overall} onChange={(v) => setRatings({...ratings, overall: v})} />
      </div>
      <button className="btn btn-primary" onClick={() => navigate('/receiver/home')}>返回主頁</button>
    </div>
  );
}

export default ReceiverComplete;
