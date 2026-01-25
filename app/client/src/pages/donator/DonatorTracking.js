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
