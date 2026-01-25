import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder } from '../../services/api';
import axios from 'axios';

function DonatorTracking() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [receiverAddress, setReceiverAddress] = useState('正在獲取位置...');
  const [isUpdating, setIsUpdating] = useState(false);

  // Function to decode location to address
  const decodeLocation = async (location) => {
    if (!location || location.length !== 2) {
      setReceiverAddress('位置未知');
      return;
    }

    const [lng, lat] = location;
    try {
      setIsUpdating(true);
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
    } finally {
      setIsUpdating(false);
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

  if (!order) {
    return (
      <div className="page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">正在載入追蹤資訊...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">追蹤位置 🗺️</h1>
        <p className="page-subtitle">睇下佢去到邊度喇</p>
      </div>

      <div className="encouragement-text">
        佢嚟緊架喇！多啲關懷，多啲體諒。<br />
        <small style={{ fontSize: 'var(--font-size-large)', marginTop: 'var(--space-sm)', display: 'block' }}>
          你嘅善心正在幫助緊有需要嘅人 💛
        </small>
      </div>

      <div className="order-card">
        {/* Current Location */}
        <div className="order-info" style={{ marginBottom: 'var(--space-xl)' }}>
          <div className="order-label" style={{ fontSize: 'var(--font-size-xlarge)' }}>
            📍 佢而家嘅位置
          </div>
          <div style={{
            fontSize: 'var(--font-size-large)',
            lineHeight: 'var(--line-height-relaxed)',
            color: 'var(--color-text-primary)',
            padding: 'var(--space-lg)',
            background: 'var(--color-primary-light)',
            borderRadius: 'var(--radius-md)',
            marginTop: 'var(--space-md)',
            border: '3px solid var(--color-border)',
            minHeight: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative'
          }}>
            {isUpdating && (
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                width: '20px',
                height: '20px',
                border: '3px solid var(--color-border)',
                borderTop: '3px solid var(--color-accent)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
            )}
            {receiverAddress}
          </div>
        </div>

        {/* Last Update Time */}
        <div className="order-info" style={{
          padding: 'var(--space-lg)',
          background: 'var(--color-info-bg)',
          borderRadius: 'var(--radius-md)',
          border: '2px solid var(--color-border-light)'
        }}>
          <div className="order-label" style={{ fontSize: 'var(--font-size-large)' }}>
            🕐 最後更新
          </div>
          <div className="order-value" style={{
            fontSize: 'var(--font-size-large)',
            marginTop: 'var(--space-sm)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-text-primary)'
          }}>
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

      {/* Info Box */}
      <div style={{
        marginTop: 'var(--space-xl)',
        padding: 'var(--space-xl)',
        background: 'var(--color-success-bg)',
        borderRadius: 'var(--radius-lg)',
        borderLeft: '6px solid var(--color-success)',
        fontSize: 'var(--font-size-large)',
        lineHeight: 'var(--line-height-relaxed)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: 'var(--font-size-xlarge)', marginBottom: 'var(--space-sm)' }}>
          💚 <strong>自動更新中</strong>
        </div>
        位置同時間會每10秒自動更新<br />
        <small style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)' }}>
          你可以留意佢嘅位置，準備好迎接佢
        </small>
      </div>

      {/* Show raw coordinates for debugging (optional) */}
      {order.receiver_location && (
        <div style={{
          marginTop: 'var(--space-lg)',
          padding: 'var(--space-md)',
          background: 'var(--color-bg-subtle)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--font-size-base)',
          color: 'var(--color-text-light)',
          textAlign: 'center'
        }}>
          座標: {order.receiver_location[1].toFixed(6)}, {order.receiver_location[0].toFixed(6)}
        </div>
      )}
    </div>
  );
}

export default DonatorTracking;
