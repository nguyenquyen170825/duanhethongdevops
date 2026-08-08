import React from 'react';
import './CreateProjectWizard.css';

const Step4Infrastructure = ({ formData, setFormData }) => {
    return (
        <div className="cpw-step-content">
            <div style={{ maxWidth: '36rem' }}>
                <h3 className="cpw-step-title">Infrastructure Configuration</h3>
                
                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Cloud Provider</label>
                    <div className="cpw-grid-3">
                        <button 
                            className={`cpw-radio-card ${formData.provider === 'AWS' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setFormData({...formData, provider: 'AWS'}); }}
                            style={{ flexDirection: 'column', alignItems: 'center', margin: 0, padding: '16px' }}
                        >
                            <span className="material-symbols-outlined">cloud</span>
                            <span style={{ fontFamily: 'var(--font-label-sm)' }}>AWS</span>
                        </button>
                        <button 
                            className={`cpw-radio-card ${formData.provider === 'Azure' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setFormData({...formData, provider: 'Azure'}); }}
                            style={{ flexDirection: 'column', alignItems: 'center', margin: 0, padding: '16px' }}
                        >
                            <span className="material-symbols-outlined">cloud_queue</span>
                            <span style={{ fontFamily: 'var(--font-label-sm)' }}>Azure</span>
                        </button>
                        <button 
                            className={`cpw-radio-card ${formData.provider === 'GCP' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setFormData({...formData, provider: 'GCP'}); }}
                            style={{ flexDirection: 'column', alignItems: 'center', margin: 0, padding: '16px' }}
                        >
                            <span className="material-symbols-outlined">cloud_done</span>
                            <span style={{ fontFamily: 'var(--font-label-sm)' }}>GCP</span>
                        </button>
                    </div>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label">Deployment Target</label>
                    <select 
                        className="cpw-input"
                        value={formData.deployTarget}
                        onChange={(e) => setFormData({...formData, deployTarget: e.target.value})}
                    >
                        <option value="Kubernetes Cluster (EKS)">Kubernetes Cluster (EKS)</option>
                        <option value="Docker Swarm">Docker Swarm</option>
                        <option value="Serverless (Lambda)">Serverless (Lambda)</option>
                    </select>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Environments</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '999px', backgroundColor: 'rgba(0, 61, 155, 0.1)', color: 'var(--color-primary)', border: '1px solid rgba(0, 61, 155, 0.2)', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} defaultChecked />
                            <span>Dev</span>
                        </label>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '999px', backgroundColor: 'rgba(0, 61, 155, 0.1)', color: 'var(--color-primary)', border: '1px solid rgba(0, 61, 155, 0.2)', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} defaultChecked />
                            <span>Staging</span>
                        </label>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '999px', backgroundColor: 'var(--color-surface-variant)', color: 'var(--color-on-surface-variant)', border: '1px solid var(--color-outline-variant)', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} />
                            <span>Production</span>
                        </label>
                    </div>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Monitoring & Notifications</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid var(--color-outline-variant)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} defaultChecked />
                            <span>Prometheus & Grafana Stack</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid var(--color-outline-variant)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} defaultChecked />
                            <span>Slack Notifications</span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step4Infrastructure;
