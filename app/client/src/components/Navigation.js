import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const pageNames = {
  '/': 'Mealtual',
  '/register': '註冊新帳號',
  '/receiver/home': '接收者主頁',
  '/receiver/waiting': '等候配對',
  '/receiver/order': '訂單詳情',
  '/receiver/complete': '訂單完成',
  '/receiver/courses': '課程搜尋',
  '/receiver/course': '課程內容',
  '/donator/home': '捐贈者主頁',
  '/donator/order/new': '建立訂單',
  '/donator/waiting': '等候配對',
  '/donator/tracking': '追蹤位置',
  '/donator/complete': '訂單完成'
};

function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const getPageName = () => {
    const path = location.pathname;

    // Check exact matches first
    if (pageNames[path]) return pageNames[path];

    // Check partial matches
    for (const [key, value] of Object.entries(pageNames)) {
      if (path.startsWith(key) && key !== '/') {
        return value;
      }
    }

    return 'Mealtual';
  };

  const canGoBack = () => {
    return location.pathname !== '/' &&
           location.pathname !== '/register' &&
           location.pathname !== '/receiver/home' &&
           location.pathname !== '/donator/home';
  };

  return (
    <div className="navigation">
      <div className="nav-content">
        {canGoBack() && (
          <button className="nav-back" onClick={() => navigate(-1)}>
            ← 返回
          </button>
        )}
        <h1 className="nav-title">{getPageName()}</h1>
        <div className="nav-spacer"></div>
      </div>
    </div>
  );
}

export default Navigation;
