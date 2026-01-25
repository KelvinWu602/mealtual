import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourse, completeCourse } from '../../services/api';

function CourseContent() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    getCourse(courseId).then(res => setCourse(res.data)).catch(err => console.error(err));
  }, [courseId]);

  const handleComplete = async () => {
    try {
      await completeCourse(courseId);
      navigate('/receiver/home');
    } catch (err) {
      console.error('Failed to complete course', err);
    }
  };

  if (!course) return <div className="page"><div className="loading-container"><div className="spinner"></div></div></div>;

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">{course.name}</h1></div>
      <div className="webview-container" dangerouslySetInnerHTML={{ __html: course.html_text }} />
      <button className="btn btn-primary" onClick={handleComplete} style={{ marginTop: '20px' }}>完成課程</button>
    </div>
  );
}

export default CourseContent;
