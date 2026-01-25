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
    checkStatus();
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
