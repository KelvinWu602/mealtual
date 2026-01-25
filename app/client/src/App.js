import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { fetchConfig } from './config';
import Navigation from './components/Navigation';
import './App.css';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';

// Receiver pages
import ReceiverHome from './pages/receiver/ReceiverHome';
import ReceiverWaiting from './pages/receiver/ReceiverWaiting';
import ReceiverOrderInfo from './pages/receiver/ReceiverOrderInfo';
import ReceiverComplete from './pages/receiver/ReceiverComplete';
import CourseList from './pages/receiver/CourseList';
import CourseDetail from './pages/receiver/CourseDetail';
import CourseContent from './pages/receiver/CourseContent';

// Donator pages
import DonatorHome from './pages/donator/DonatorHome';
import DonatorOrderForm from './pages/donator/DonatorOrderForm';
import DonatorWaiting from './pages/donator/DonatorWaiting';
import DonatorTracking from './pages/donator/DonatorTracking';
import DonatorComplete from './pages/donator/DonatorComplete';

function App() {
  useEffect(() => {
    fetchConfig();
  }, []);

  return (
    <Router>
      <div className="app-container">
        <Navigation />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Receiver routes */}
          <Route path="/receiver/home" element={<ReceiverHome />} />
          <Route path="/receiver/waiting" element={<ReceiverWaiting />} />
          <Route path="/receiver/order/:orderId" element={<ReceiverOrderInfo />} />
          <Route path="/receiver/complete" element={<ReceiverComplete />} />
          <Route path="/receiver/courses" element={<CourseList />} />
          <Route path="/receiver/course/:courseId" element={<CourseDetail />} />
          <Route path="/receiver/course/:courseId/content" element={<CourseContent />} />

          {/* Donator routes */}
          <Route path="/donator/home" element={<DonatorHome />} />
          <Route path="/donator/order/new" element={<DonatorOrderForm />} />
          <Route path="/donator/waiting/:orderId" element={<DonatorWaiting />} />
          <Route path="/donator/tracking/:orderId" element={<DonatorTracking />} />
          <Route path="/donator/complete" element={<DonatorComplete />} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
