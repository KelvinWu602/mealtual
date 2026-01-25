# Mealtual Frontend App

Mobile-first React application for the Mealtual meal donation platform.

## Setup

### 1. Install Dependencies

```bash
cd /Users/kelvinwhf/workspace/mealtual/app
npm install
cd client
npm install
```

### 2. Configure Environment

Create `.env` file in `/app` directory:

```
PORT=3001
API_URL=http://localhost:3000
```

### 3. Create Remaining Component Files

Run the following commands to create all remaining component files:

#### Receiver Components

```bash
# ReceiverComplete.js
cat > client/src/pages/receiver/ReceiverComplete.js << 'EOF'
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
EOF

# CourseList.js
cat > client/src/pages/receiver/CourseList.js << 'EOF'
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
EOF

# CourseDetail.js
cat > client/src/pages/receiver/CourseDetail.js << 'EOF'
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
EOF

# CourseContent.js
cat > client/src/pages/receiver/CourseContent.js << 'EOF'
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
EOF
```

#### Donator Components

```bash
# DonatorHome.js
cat > client/src/pages/donator/DonatorHome.js << 'EOF'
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
EOF

# DonatorOrderForm.js
cat > client/src/pages/donator/DonatorOrderForm.js << 'EOF'
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadImage, createOrder } from '../../services/api';

function DonatorOrderForm() {
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleImageSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await uploadImage(formData);
      setImageUrl(response.data.url);
    } catch (err) {
      setError('圖片上傳失敗');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('請先上傳圖片');
      return;
    }

    try {
      const location = await getCurrentLocation();
      const response = await createOrder(description, address, location, imageUrl);
      navigate(`/donator/waiting/${response.data.id}`);
    } catch (err) {
      setError('建立訂單失敗');
    }
  };

  const getCurrentLocation = () => {
    return new Promise((resolve) => {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => resolve([position.coords.longitude, position.coords.latitude]),
          () => resolve([114.1577, 22.2855])
        );
      } else {
        resolve([114.1577, 22.2855]);
      }
    });
  };

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">訂單資料</h1></div>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="camera-button" onClick={() => document.getElementById('camera-input').click()}>
          {uploading ? '上傳中...' : imageFile ? '已選擇圖片' : '📷 拍照上傳食物照片'}
          <input id="camera-input" type="file" accept="image/*" capture="environment" className="camera-input" onChange={handleImageSelect} />
        </div>
        {imageUrl && <img src={imageUrl} alt="Preview" className="preview-image" />}
        <div className="form-group">
          <label className="form-label">食物簡介</label>
          <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="描述食物內容" required />
        </div>
        <div className="form-group">
          <label className="form-label">地址</label>
          <input type="text" className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="輸入地址" required />
        </div>
        <button type="submit" className="btn btn-primary" disabled={uploading || !imageUrl}>確認</button>
      </form>
    </div>
  );
}

export default DonatorOrderForm;
EOF

# DonatorWaiting.js
cat > client/src/pages/donator/DonatorWaiting.js << 'EOF'
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder } from '../../services/api';

function DonatorWaiting() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await getOrder(orderId);
        if (response.data.status === 'pending') {
          navigate(`/donator/tracking/${orderId}`);
        }
      } catch (err) {
        console.error('Failed to check order status', err);
      }
    };

    const interval = setInterval(checkStatus, 10000);
    return () => clearInterval(interval);
  }, [orderId, navigate]);

  return (
    <div className="page">
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">好快搵到有需要人士</p>
      </div>
    </div>
  );
}

export default DonatorWaiting;
EOF

# DonatorTracking.js
cat > client/src/pages/donator/DonatorTracking.js << 'EOF'
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder } from '../../services/api';

function DonatorTracking() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const checkOrder = async () => {
      try {
        const response = await getOrder(orderId);
        setOrder(response.data);
        if (response.data.status === 'completed') {
          navigate('/donator/complete');
        }
      } catch (err) {
        console.error('Failed to fetch order', err);
      }
    };

    checkOrder();
    const interval = setInterval(checkOrder, 10000);
    return () => clearInterval(interval);
  }, [orderId, navigate]);

  if (!order) return <div className="page"><div className="loading-container"><div className="spinner"></div></div></div>;

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">追蹤露宿者位置</h1></div>
      <p className="encouragement-text">佢嚟緊架喇，多啲關懷，多啲體諒。</p>
      <div className="order-card">
        <div className="order-info">
          <div className="order-label">最後更新時間</div>
          <div className="order-value">{order.receiver_last_update || '未有更新'}</div>
        </div>
      </div>
    </div>
  );
}

export default DonatorTracking;
EOF

# DonatorComplete.js
cat > client/src/pages/donator/DonatorComplete.js << 'EOF'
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
EOF
```

### 4. Build and Run

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Run production server
npm start
```

## Architecture

- **Backend API**: Configurable via `API_URL` environment variable
- **Frontend Server**: Runs on port specified by `PORT` environment variable
- **Mobile-First**: Max width 480px, optimized for mobile devices
- **React Router**: Client-side routing for SPA experience

## Pages

### Receiver Flow
1. Login/Register → ReceiverHome
2. Click "立即開飯" → ReceiverWaiting (polls for match)
3. Matched → ReceiverOrderInfo (shows details, updates location)
4. Complete → ReceiverComplete (rating feedback)

### Donator Flow
1. Login/Register → DonatorHome
2. Click "立即捐飯" → DonatorOrderForm (upload photo, fill details)
3. Submit → DonatorWaiting (polls for match)
4. Matched → DonatorTracking (shows receiver location)
5. Complete → DonatorComplete (thank you message)

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3001 | Frontend server port |
| API_URL | http://localhost:3000 | Backend API URL |
