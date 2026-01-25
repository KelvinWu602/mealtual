import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCourses } from '../../services/api';

function CourseList() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    getCourses().then(res => setCourses(res.data)).catch(err => console.error(err));
  }, []);

  const filteredCourses = courses.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">課程搜尋</h1></div>
      <div className="form-group">
        <input type="text" className="form-input" placeholder="搜尋課程..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>
      <ul className="course-list">
        {filteredCourses.map(course => (
          <li key={course.id} className="course-item" onClick={() => navigate(`/receiver/course/${course.id}`)}>
            <div className="course-name">{course.name}</div>
            <div className="course-description">{course.description}</div>
          </li>
        ))}
      </ul>
      <button className="btn btn-secondary" onClick={() => navigate('/receiver/home')}>返回主頁</button>
    </div>
  );
}

export default CourseList;
