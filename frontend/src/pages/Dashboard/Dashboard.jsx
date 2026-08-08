import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div>
            <div className="dashboard-header">
                <h2 className="dashboard-title">Operations Dashboard</h2>
                <p className="dashboard-subtitle">System performance and deployment health for <span>Global-API-Cluster</span></p>
            </div>

            {/* High-Density Bento Grid Stat Cards */}
            <div className="stat-cards-grid">
                {/* Projects Card */}
                <div className="stat-card primary">
                    <div className="stat-card-header">
                        <div className="stat-icon-wrapper">
                            <span className="material-symbols-outlined">inventory_2</span>
                        </div>
                        <span className="stat-badge success">
                            <span className="material-symbols-outlined" style={{fontSize: '14px'}}>trending_up</span> 
                            +2 this week
                        </span>
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Total Projects</p>
                        <h3 className="stat-value">142</h3>
                    </div>
                </div>

                {/* Builds Card */}
                <div className="stat-card secondary">
                    <div className="stat-card-header">
                        <div className="stat-icon-wrapper">
                            <span className="material-symbols-outlined">build</span>
                        </div>
                        <span className="stat-badge neutral">Today</span>
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Total Builds</p>
                        <h3 className="stat-value">1,842</h3>
                    </div>
                </div>

                {/* Deploys Card */}
                <div className="stat-card tertiary">
                    <div className="stat-card-header">
                        <div className="stat-icon-wrapper">
                            <span className="material-symbols-outlined">rocket_launch</span>
                        </div>
                        <span className="stat-badge error">
                            <span className="material-symbols-outlined" style={{fontSize: '14px'}}>warning</span> 
                            3 Rollbacks
                        </span>
                    </div>
                    <div className="stat-content">
                        <p className="stat-label">Total Deploys</p>
                        <h3 className="stat-value">89</h3>
                    </div>
                </div>

                {/* Latest Build Card */}
                <div className="stat-card-inverse">
                    <div className="stat-card-header">
                        <span className="badge-inverse">LATEST</span>
                        <span className="stat-badge" style={{color: 'var(--color-surface-variant)'}}>Just now</span>
                    </div>
                    <div className="stat-content">
                        <p className="stat-label" style={{color: 'var(--color-surface-variant)'}}>Latest Build</p>
                        <div className="latest-build-status">
                            <div className="status-dot"></div>
                            <span className="build-id">#2948-MAIN-PROD</span>
                        </div>
                        <p className="build-triggered">Triggered by <span style={{color: 'var(--color-surface)'}}>j.smith</span></p>
                    </div>
                </div>
            </div>

            {/* Charts & Logs Section */}
            <div className="charts-grid">
                {/* Build Success Rate Chart */}
                <div className="chart-card chart-main">
                    <div className="chart-header">
                        <div>
                            <h4 className="chart-title">Build Success Rate</h4>
                            <p className="chart-subtitle">Last 30 days comparison</p>
                        </div>
                        <div className="chart-actions">
                            <button className="chart-btn chart-btn-outline">Daily</button>
                            <button className="chart-btn chart-btn-primary">Weekly</button>
                        </div>
                    </div>
                    <div className="bar-chart-container">
                        <div className="bar-wrapper">
                            <div className="bar" style={{height: '60%'}}></div>
                            <span className="bar-label">Mon</span>
                        </div>
                        <div className="bar-wrapper">
                            <div className="bar" style={{height: '75%'}}></div>
                            <span className="bar-label">Tue</span>
                        </div>
                        <div className="bar-wrapper">
                            <div className="bar" style={{height: '40%'}}></div>
                            <span className="bar-label">Wed</span>
                        </div>
                        <div className="bar-wrapper">
                            <div className="bar active" style={{height: '92%'}}></div>
                            <span className="bar-label active">Thu</span>
                        </div>
                        <div className="bar-wrapper">
                            <div className="bar" style={{height: '65%'}}></div>
                            <span className="bar-label">Fri</span>
                        </div>
                        <div className="bar-wrapper">
                            <div className="bar" style={{height: '30%'}}></div>
                            <span className="bar-label">Sat</span>
                        </div>
                        <div className="bar-wrapper">
                            <div className="bar" style={{height: '20%'}}></div>
                            <span className="bar-label">Sun</span>
                        </div>
                    </div>
                </div>

                {/* Deploy Success Rate (Circular/Donut Feel) */}
                <div className="chart-card">
                    <h4 className="chart-title" style={{marginBottom: '0.25rem'}}>Deploy Health</h4>
                    <p className="chart-subtitle" style={{marginBottom: '1.5rem'}}>Environment: Production</p>
                    
                    <div className="donut-chart-container">
                        <svg className="donut-svg">
                            <circle className="donut-circle-bg" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="12"></circle>
                            <circle className="donut-circle-fg" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="12"></circle>
                        </svg>
                        <div className="donut-content">
                            <span className="donut-value">94%</span>
                            <span className="donut-label">Success</span>
                        </div>
                    </div>

                    <div className="deploy-stats">
                        <div className="deploy-stat-row">
                            <div className="stat-indicator">
                                <span className="stat-dot healthy"></span>
                                <span className="stat-text">Healthy</span>
                            </div>
                            <span className="stat-number">1,248</span>
                        </div>
                        <div className="deploy-stat-row">
                            <div className="stat-indicator">
                                <span className="stat-dot failed"></span>
                                <span className="stat-text">Failed</span>
                            </div>
                            <span className="stat-number">72</span>
                        </div>
                        <div className="deploy-stat-row">
                            <div className="stat-indicator">
                                <span className="stat-dot aborted"></span>
                                <span className="stat-text">Aborted</span>
                            </div>
                            <span className="stat-number">12</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Terminal Logs Section */}
            <div className="terminal-section">
                <div className="terminal-header">
                    <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                        <div className="terminal-dots">
                            <div className="terminal-dot red"></div>
                            <div className="terminal-dot yellow"></div>
                            <div className="terminal-dot green"></div>
                        </div>
                        <span className="terminal-title">Pipeline Console Output: build-v2.4.0-release</span>
                    </div>
                    <div className="terminal-actions">
                        <span className="terminal-auto-scroll">Auto-scroll: ON</span>
                        <button className="terminal-btn material-symbols-outlined">download</button>
                    </div>
                </div>
                <div className="terminal-body custom-scrollbar">
                    <p><span className="log-time">[2023-10-27 14:02:11]</span> <span className="log-info">INFO:</span> Starting build pipeline for commit <span className="log-hash">8a2c1f9</span>...</p>
                    <p><span className="log-time">[2023-10-27 14:02:15]</span> <span className="log-info">INFO:</span> Cloning repository 'infrastructure-as-code'</p>
                    <p><span className="log-time">[2023-10-27 14:02:40]</span> <span className="log-info">INFO:</span> Running security vulnerability scan (Snyk)...</p>
                    <p><span className="log-time">[2023-10-27 14:03:12]</span> <span className="log-success">SUCCESS:</span> 0 Critical vulnerabilities found.</p>
                    <p><span className="log-time">[2023-10-27 14:03:15]</span> <span className="log-info">INFO:</span> Executing unit tests (Jest)...</p>
                    <p><span className="log-time">[2023-10-27 14:04:45]</span> <span className="log-success">PASS:</span> 142/142 tests completed.</p>
                    <p><span className="log-time">[2023-10-27 14:04:50]</span> <span className="log-info">INFO:</span> Building Docker image 'devops-api:v2.4.0'</p>
                    <p><span className="log-time">[2023-10-27 14:06:22]</span> <span className="log-info">INFO:</span> Pushing image to ECR...</p>
                    <p><span className="log-time">[2023-10-27 14:07:01]</span> <span className="log-success">SUCCESS:</span> Image pushed successfully.</p>
                    <p><span className="log-time">[2023-10-27 14:07:05]</span> <span className="log-info">INFO:</span> Deploying to Staging Environment...</p>
                    <div className="log-waiting">
                        <span className="log-time">[2023-10-27 14:07:10]</span>
                        <span className="log-waiting-text">Waiting for deployment status...</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
