import React from 'react';
import './Topbar.css';
import { useNavigate } from 'react-router-dom';

const Topbar = () => {
    const navigate = useNavigate();
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const getInitials = (name) => {
        if (name == null) {
            return 'U';
        }
        const ten = name.trim().split(/\s+/);
        if (ten.length > 1) {
            return (ten[0][0] + ten[ten.length - 1][0]).toUpperCase();
        }
        return (ten[0].slice(0, 2)).toUpperCase();
    }

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header className="topbar">
            <div className="topbar-left">
                <div className="search-container">
                    <span className="material-symbols-outlined search-icon">search</span>
                    <input
                        className="search-input"
                        placeholder="Search resources, builds, or logs..."
                        type="text"
                    />
                </div>
                <nav className="topbar-nav">
                    <a className="topbar-nav-link active" href="#">Overview</a>
                    <a className="topbar-nav-link" href="#">Analytics</a>
                    <a className="topbar-nav-link" href="#">Clusters</a>
                </nav>
            </div>
            <div className="topbar-right">
                <button className="topbar-action-btn">
                    <span className="material-symbols-outlined">notifications</span>
                </button>

                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                            className="user-profile-avatar"
                            onClick={() => navigate('/profile')}
                            title={user.fullName}
                        >
                            {getInitials(user.fullName)}
                        </div>
                        <button className="topbar-logout-btn" onClick={handleLogout}>
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>logout</span>
                            Đăng xuất
                        </button>
                    </div>
                ) : (
                    <button
                        className="topbar-login-btn"
                        onClick={() => navigate('/login')}
                    >
                        Đăng nhập
                    </button>
                )}
            </div>
        </header>
    );
};

export default Topbar;
