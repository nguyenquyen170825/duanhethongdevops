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
        <main className="user-layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
