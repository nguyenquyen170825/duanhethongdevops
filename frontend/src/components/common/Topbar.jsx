import React from 'react';
import './Topbar.css';

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar-search">
        <span className="material-symbols-outlined search-icon">search</span>
        <input type="text" placeholder="Search resources, builds, or logs..." />
      </div>

      <div className="topbar-tabs">
        <div className="tab active">Overview</div>
        <div className="tab">Analytics</div>
        <div className="tab">Clusters</div>
      </div>

      <div className="topbar-actions">
        <span className="material-symbols-outlined icon-btn">notifications</span>
        <span className="material-symbols-outlined icon-btn">settings</span>
        <div className="profile-pic">
          <img src="https://ui-avatars.com/api/?name=John+Smith&background=random" alt="Profile" />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
