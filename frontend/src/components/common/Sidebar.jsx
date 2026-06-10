import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { icon: 'grid_view', label: 'Dashboard', active: true },
    { icon: 'inventory_2', label: 'My Projects' },
    { icon: 'code', label: 'Source Code' },
    { icon: 'account_tree', label: 'Pipelines' },
    { icon: 'history', label: 'Build History' },
    { icon: 'rocket_launch', label: 'Deploy History' },
    { icon: 'monitoring', label: 'Monitoring' },
    { icon: 'terminal', label: 'Logs' },
    { icon: 'person', label: 'Profile' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>DevOps Cloud</h2>
        <p>Enterprise Console</p>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <div key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
            {/* Sử dụng icon từ Material Symbols mà bạn đã link ở index.html */}
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar-text">JS</div>
        <div className="user-info">
          <span className="user-name">John Smith</span>
          <span className="user-role">USER ACCESS</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;