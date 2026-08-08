import React, { useEffect, useState } from 'react';
import './Projects.css';
import CreateProjectWizard from './CreateProjectWizard/CreateProjectWizard';
import axios from 'axios';

const Projects = () => {
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [projects, setProject] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const reponse = await axios.get('http://localhost:8080/api/projects');
                setProject(reponse.data);
            } catch (error) {
                console.error("Lỗi tải project:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProjects();
    }, []);

    return (
        <div className="projects-container">
            {/* Page Header Area */}
            <div className="projects-header">
                <div className="header-info">
                    <h1 className="projects-title">Projects</h1>
                    <p className="projects-subtitle">
                        Manage your organization's microservices and infrastructure projects across multi-cloud environments.
                    </p>
                </div>
                <button className="create-project-btn" onClick={() => setIsWizardOpen(true)}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 600" }}>add</span>
                    Create Project
                </button>
            </div>

            {/* Bento Filter Bar */}
            <div className="filter-bar">
                <div className="filter-left">
                    <div className="filter-dropdown">
                        <span>Type:</span>
                        <span className="dropdown-value">All Resources</span>
                        <span className="material-symbols-outlined text-sm">expand_more</span>
                    </div>
                    <div className="filter-dropdown">
                        <span>Sort:</span>
                        <span className="dropdown-value">Last Updated</span>
                        <span className="material-symbols-outlined text-sm">expand_more</span>
                    </div>
                </div>
                <div className="filter-right">
                    <div className="view-toggle">
                        <button
                            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                            onClick={() => setViewMode('grid')}
                        >
                            <span className="material-symbols-outlined">grid_view</span>
                        </button>
                        <button
                            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                            onClick={() => setViewMode('list')}
                        >
                            <span className="material-symbols-outlined">list</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Project Grid */}
            <div className={viewMode === 'grid' ? 'projects-grid' : 'projects-list-view'}>
                {/* Kiểm tra đang loading thì hiện chữ, xong thì mới lặp dữ liệu */}
                {loading ? (
                    <div style={{ padding: '20px', textAlign: 'center' }}>Đang tải dự án...</div>
                ) : projects.length === 0 ? (
                    <div style={{ padding: '20px', textAlign: 'center' }}>Chưa có dự án nào!</div>
                ) : (
                    projects.map((project) => (
                        // Bắt buộc phải có key={project.projectId} khi dùng hàm map (React Rule)
                        <div className="project-card group" key={project.projectId}>
                            <div className="card-top">
                                <div className="card-identity">
                                    <div className="project-icon bg-tertiary-container text-on-tertiary-container">
                                        <span className="material-symbols-outlined">cloud</span>
                                    </div>
                                    <div className="project-details">
                                        {/* Hiển thị Tên */}
                                        <h3 className="project-name">{project.projectName}</h3>
                                        <div className="project-badges">
                                            {/* Hiển thị Môi trường (Development/Production) và Version */}
                                            <span className={`status-badge ${project.environment?.toLowerCase() || 'production'}`}>
                                                {project.environment || 'Production'}
                                            </span>
                                            <span className="project-version">{project.version || 'v1.0.0'}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="more-btn">
                                    <span className="material-symbols-outlined">more_vert</span>
                                </button>
                            </div>
                            {/* Hiển thị Mô tả */}
                            <p className="project-desc">
                                {project.description || "Chưa có mô tả cho dự án này."}
                            </p>
                            <div className="card-footer">
                                <div className="footer-meta">
                                    <span className="meta-item">
                                        <span className="lang-dot bg-primary-dot"></span>
                                        {/* Chỗ này language thực tế lấy từ bảng Repos, bạn có thể hardcode tạm */}
                                        Java
                                    </span>
                                    <span className="meta-item">
                                        <span className="material-symbols-outlined text-sm">schedule</span>
                                        {/* Format lại ngày tháng tạo */}
                                        {project.createdAt ? new Date(project.createdAt).toLocaleDateString('vi-VN') : "N/A"}
                                    </span>
                                </div>
                                <div className="footer-actions">
                                    <button className="action-btn" title="View Details">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                    <button className="action-btn" title="Edit Project">
                                        <span className="material-symbols-outlined">edit</span>
                                    </button>
                                    <button className="action-btn text-error" title="Delete Project">
                                        <span className="material-symbols-outlined">delete</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Dashboard Stats Section */}
            <div className="stats-section">
                <div className="infra-overview-card group">
                    <div className="infra-content">
                        <h2 className="infra-title">Cloud Infrastructure Overview</h2>
                        <p className="infra-desc">
                            Health and distribution of resources across active projects. Overall system reliability at 99.98% for the current quarter.
                        </p>
                        <div className="infra-stats-grid">
                            <div className="infra-stat">
                                <span className="stat-label">Active Clusters</span>
                                <span className="stat-value text-primary-dim">24</span>
                            </div>
                            <div className="infra-stat">
                                <span className="stat-label">Deployments (24h)</span>
                                <span className="stat-value text-bright">1,204</span>
                            </div>
                            <div className="infra-stat">
                                <span className="stat-label">Success Rate</span>
                                <span className="stat-value text-success">98%</span>
                            </div>
                        </div>
                    </div>
                    <div className="decor-blur-circle"></div>
                </div>

                <div className="storage-quota-card">
                    <div className="storage-content">
                        <h3 className="storage-title">Storage Quota</h3>
                        <div className="quota-bars">
                            <div className="quota-bar-item">
                                <div className="quota-meta">
                                    <span className="quota-label">Global Registry</span>
                                    <span className="quota-percent">78%</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill fill-primary" style={{ width: '78%' }}></div>
                                </div>
                            </div>
                            <div className="quota-bar-item">
                                <div className="quota-meta">
                                    <span className="quota-label">Log Storage</span>
                                    <span className="quota-percent">42%</span>
                                </div>
                                <div className="progress-track">
                                    <div className="progress-fill fill-tertiary" style={{ width: '42%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button className="manage-billing-btn">
                        <span className="material-symbols-outlined">settings</span>
                        Manage Billing
                    </button>
                </div>
            </div>

            {/* Terminal Log Preview (Bottom Status bar) */}
            <div className="bottom-terminal-status">
                <div className="status-container">
                    <div className="status-left">
                        <div className="system-status">
                            <span className="status-indicator-dot animate-pulse"></span>
                            Status: Systems Operational
                        </div>
                        <div className="status-divider"></div>
                        <div className="last-deploy-info">
                            <span className="material-symbols-outlined text-sm">terminal</span>
                            Last deploy: edge-gateway-v2 (3m ago)
                        </div>
                    </div>
                    <button className="terminal-toggle-btn">
                        <span>Terminal</span>
                        <span className="material-symbols-outlined">keyboard_arrow_up</span>
                    </button>
                </div>
            </div>

            {/* Support FAB */}
            <div className="support-fab-container">
                <button className="support-fab group">
                    <span className="material-symbols-outlined">help</span>
                    <span className="tooltip-text">Cloud Support</span>
                </button>
            </div>

            {isWizardOpen && (
                <CreateProjectWizard onClose={() => setIsWizardOpen(false)} />
            )}
        </div>
    );
};

export default Projects;
