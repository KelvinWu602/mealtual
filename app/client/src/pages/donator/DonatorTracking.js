import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder } from '../../services/api';
import axios from 'axios';

function DonatorTracking() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [receiverAddress, setReceiverAddress] = useState('正在獲取位置...');

  // Function to decode location to address
  const decodeLocation = async (location) => {
    if (!location || location.length !== 2) {
      setReceiverAddress('位置未知');
      return;
    }

    const [lng, lat] = location;
    try {
      const response = await axios.get('/api/geodecode', {
        params: { lng, lat }
      });

      if (response.data.address) {
        setReceiverAddress(response.data.address);
      } else if (response.data.error) {
        setReceiverAddress('位置解碼失敗');
      }
    } catch (err) {
      console.error('Failed to decode location:', err);
      setReceiverAddress('位置解碼失敗');
    }
  };

  useEffect(() => {
    const checkOrder = async () => {
      try {
        const response = await getOrder(orderId);
        setOrder(response.data);

        // Decode receiver location if available
        if (response.data.receiver_location) {
          await decodeLocation(response.data.receiver_location);
        }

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
        <div className="order-info" style={{ marginBottom: '20px' }}>
          <div className="order-label">📍 當前位置</div>
          <div className="order-value" style={{
            fontSize: '18px',
            lineHeight: '1.6',
            color: '#3C2F2F',
            padding: '10px',
            background: '#F9EDE1',
            borderRadius: '8px',
            marginTop: '8px'
          }}>
            {receiverAddress}
          </div>
        </div>

        <div className="order-info">
          <div className="order-label">🕐 最後更新時間</div>
          <div className="order-value">
            {order.receiver_last_update
              ? new Date(order.receiver_last_update).toLocaleString('zh-HK', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })
              : '未有更新'}
          </div>
        </div>
      </div>

      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: '#E8F5ED',
        borderRadius: '12px',
        borderLeft: '6px solid #A8D5BA',
        fontSize: '16px',
        lineHeight: '1.6',
        color: '#3C2F2F'
      }}>
        💚 <strong>位置會每10秒自動更新</strong><br />
        <small style={{ fontSize: '14px', color: '#5A4A4A' }}>
          你可以留意佢嘅位置，準備好迎接佢
        </small>
      </div>
    </div>
  );
}

export default DonatorTracking;
