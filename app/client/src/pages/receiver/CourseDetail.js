import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourse } from '../../services/api';

function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    getCourse(courseId).then(res => setCourse(res.data)).catch(err => console.error(err));
  }, [courseId]);

  if (!course) return <div className="page"><div className="loading-container"><div className="spinner"></div></div></div>;

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">{course.name}</h1></div>
      <div className="order-card">
        <div className="order-info">
          <div className="order-label">課程簡介</div>
          <div className="order-value">{course.description}</div>
        </div>
      </div>
      <button className="btn btn-primary" onClick={() => navigate(`/receiver/course/${courseId}/content`)}>開始課程</button>
      <button className="btn btn-secondary" onClick={() => navigate('/receiver/courses')}>返回課程列表</button>
    </div>
  );
}

export default CourseDetail;
