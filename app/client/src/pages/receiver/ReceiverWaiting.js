import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { claimOrder } from '../../services/api';

function ReceiverWaiting() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    const getCurrentLocation = () => {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const location = [position.coords.longitude, position.coords.latitude];
            attemptClaim(location);
          },
          (error) => {
            console.error('Geolocation error:', error);
            // Use default location if GPS fails
            attemptClaim([114.1577, 22.2855]); // Default to Hong Kong coordinates
          }
        );
      } else {
        attemptClaim([114.1577, 22.2855]);
      }
    };

    const attemptClaim = async (location) => {
      try {
        const response = await claimOrder(location);
        const { order_id } = response.data;
        // Successfully matched, navigate to order info
        navigate(`/receiver/order/${order_id}`);
      } catch (err) {
        if (err.response?.status === 404) {
          // No orders available, keep trying
          setError('');
        } else if (err.response?.status === 409) {
          setError('你已經有進行中的訂單');
        } else {
          setError(err.response?.data?.error || '配對失敗');
        }
      }
    };

    // Poll every 10 seconds
    getCurrentLocation();
    const interval = setInterval(getCurrentLocation, 10000);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="page">
      {error && <div className="error-message">{error}</div>}

      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">好快有得食</p>
        <p className="loading-text" style={{ fontSize: '14px', marginTop: '10px', color: '#999' }}>
          正在為你配對最近的餐點...
        </p>
      </div>
    </div>
  );
}

export default ReceiverWaiting;
