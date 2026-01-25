#!/bin/bash

# This script creates all remaining React component files for the Mealtual app

echo "Creating remaining React components..."

# Create ReceiverOrderInfo.js
cat > /Users/kelvinwhf/workspace/mealtual/app/client/src/pages/receiver/ReceiverOrderInfo.js << 'EOF'
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder, updateReceiverLocation, completeOrder } from '../../services/api';

function ReceiverOrderInfo() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  useEffect(() => {
    const updateLocation = () => {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const location = [position.coords.longitude, position.coords.latitude];
            try {
              await updateReceiverLocation(orderId, location);
            } catch (err) {
              console.error('Location update failed:', err);
            }
          }
        );
      }
    };

    const interval = setInterval(updateLocation, 10000);
    return () => clearInterval(interval);
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await getOrder(orderId);
      setOrder(response.data);
    } catch (err) {
      setError('無法載入訂單詳情');
    }
  };

  const handleComplete = async () => {
    try {
      await completeOrder(orderId);
      navigate('/receiver/complete');
    } catch (err) {
      setError('完成訂單失敗');
    }
  };

  const handleOpenMap = () => {
    if (order && order.donator_location) {
      const [lng, lat] = order.donator_location;
      window.open(\`https://www.google.com/maps/dir/?api=1&destination=\${lat},\${lng}\`, '_blank');
    }
  };

  if (!order) {
    return (
      <div className="page">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">訂單詳情</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="order-card">
        {order.url && <img src={order.url} alt="Food" className="order-image" />}

        <div className="order-info">
          <div className="order-label">描述</div>
          <div className="order-value">{order.description}</div>
        </div>

        <div className="order-info">
          <div className="order-label">地址</div>
          <div className="order-value">{order.address}</div>
        </div>

        <button className="btn btn-secondary" onClick={handleOpenMap}>
          打開 Google 地圖導航
        </button>

        <button className="btn btn-primary" onClick={handleComplete} style={{ marginTop: '10px' }}>
          確認完成訂單
        </button>
      </div>
    </div>
  );
}

export default ReceiverOrderInfo;
EOF

echo "Created ReceiverOrderInfo.js"

# Add more component files here...
echo "Script complete. Run 'bash setup-frontend.sh' to create remaining files."
