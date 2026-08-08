import React from 'react';
import './CreateProjectWizard.css';

const Step1BasicInfo = ({ formData, setFormData }) => {
    return (
        <div className="cpw-step-content">
            <div style={{ maxWidth: '36rem' }}>
                <h3 className="cpw-step-title">Basic Information</h3>

                <div className="cpw-form-group">
                    <label className="cpw-label">Project Name <span className="cpw-required">*</span></label>
                    <input
                        className="cpw-input"
                        placeholder="e.g., Payment Gateway v2"
                        type="text"
                        value={formData.projectName || ''}
                        onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    />
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label">Project Key <span className="cpw-required">*</span></label>
                    <div className="cpw-input-group">
                        <span className="cpw-input-prefix">PRJ-</span>
                        <input
                            className="cpw-input"
                            style={{ textTransform: 'uppercase' }}
                            placeholder="PAYGATE"
                            type="text"
                            value={formData.projectKey || ''}
                            onChange={(e) => setFormData({ ...formData, projectKey: e.target.value })}
                        />
                    </div>
                    <p className="cpw-hint">Used as a prefix for resources (max 10 chars).</p>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label">Description</label>
                    <textarea
                        className="cpw-input"
                        style={{ resize: 'none' }}
                        placeholder="Briefly describe the purpose of this project..."
                        rows="3"
                        value={formData.description || ''}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    ></textarea>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Visibility Level</label>

                    <label className={`cpw-radio-card ${formData.visibility === 'private' ? 'active' : ''}`}>
                        <input
                            type="radio"
                            name="visibility"
                            className="cpw-radio-input"
                            checked={formData.visibility === 'private'}
                            onChange={() => setFormData({ ...formData, visibility: 'private' })}
                        />
                        <div>
                            <div className="cpw-radio-title">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>lock</span>
                                <span>Private</span>
                            </div>
                            <p className="cpw-hint" style={{ marginTop: '4px' }}>Project access must be granted explicitly to each user.</p>
                        </div>
                    </label>

                    <label className={`cpw-radio-card ${formData.visibility === 'internal' ? 'active' : ''}`}>
                        <input
                            type="radio"
                            name="visibility"
                            className="cpw-radio-input"
                            checked={formData.visibility === 'internal'}
                            onChange={() => setFormData({ ...formData, visibility: 'internal' })}
                        />
                        <div>
                            <div className="cpw-radio-title">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>domain</span>
                                <span>Public</span>
                            </div>
                            <p className="cpw-hint" style={{ marginTop: '4px' }}>The project can be cloned by any logged-in user.</p>
                        </div>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Step1BasicInfo;
