import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Topbar from '../components/common/Topbar';
import './UserLayout.css';

const UserLayout = () => {
  return (
    <div className="user-layout-container">
      <Sidebar />
      <div className="user-layout-main">
        <Topbar />
        <div className="user-layout-content">
          {/* Outlet là nơi nội dung các trang khác nhau sẽ hiển thị */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default UserLayout;
