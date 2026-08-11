import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    const navigate = useNavigate();
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const getInitials = (name) => {
        if (!name) {
            return 'U';
        }
        const parts = name.trim().split(/\s+/);
        if (parts.length > 1) {
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        }
        return (parts[0].slice(0, 2)).toUpperCase();
    }
    return (
        // test commit
        <aside className="sidebar">
            <div className="sidebar-header">
                <h1 className="sidebar-title">DevOps Cloud</h1>
                <p className="sidebar-subtitle">Enterprise Console</p>
            </div>
            <nav className="sidebar-nav custom-scrollbar">
                <NavLink to="/dashboard" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined sidebar-active">dashboard</span>
                    <span className="nav-text">Dashboard</span>
                </NavLink>
                <NavLink to="/projects" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">inventory_2</span>
                    <span className="nav-text">My Projects</span>
                </NavLink>
                <NavLink to="/source-code" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">code</span>
                    <span className="nav-text">Source Code</span>
                </NavLink>
                <NavLink to="/pipelines" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">account_tree</span>
                    <span className="nav-text">Pipelines</span>
                </NavLink>
                <NavLink to="/build-history" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">history</span>
                    <span className="nav-text">Build History</span>
                </NavLink>
                <NavLink to="/deploy-history" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">rocket_launch</span>
                    <span className="nav-text">Deploy History</span>
                </NavLink>
                <NavLink to="/monitoring" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">monitoring</span>
                    <span className="nav-text">Monitoring</span>
                </NavLink>
                <NavLink to="/logs" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">terminal</span>
                    <span className="nav-text">Logs</span>
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}>
                    <span className="material-symbols-outlined">person</span>
                    <span className="nav-text">Profile</span>
                </NavLink>
            </nav>
            <div className="sidebar-footer">
                {user ? (
                    // Giao diện KHI ĐÃ ĐĂNG NHẬP
                    <div className="sidebar-user" onClick={() => navigate('/profile')}>
                        <div className="user-avatar">{getInitials(user.fullName)}</div>
                        <div className="user-info">
                            <p className="user-name">{user.fullName}</p>
                            <p className="user-role">{user.role || 'User Access'}</p>
                        </div>
                    </div>
                ) : (
                    // Giao diện KHI CHƯA ĐĂNG NHẬP
                    <div className="sidebar-user" onClick={() => navigate('/login')}>
                        <div className="user-avatar">
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>login</span>
                        </div>
                        <div className="user-info">
                            <p className="user-name">Sign In</p>
                            <p className="user-role">Access System</p>
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
