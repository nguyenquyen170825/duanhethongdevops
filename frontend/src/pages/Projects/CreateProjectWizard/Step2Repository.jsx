import React from 'react';
import './CreateProjectWizard.css';

const Step2Repository = ({ formData, setFormData }) => {
    return (
        <div className="cpw-step-content">
            <div style={{ maxWidth: '36rem' }}>
                <h3 className="cpw-step-title">Repository Configuration</h3>

                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Repository Type</label>

                    <label className={`cpw-radio-card ${formData.repoType === 'new' ? 'active' : ''}`}>
                        <input
                            type="radio"
                            name="repoType"
                            className="cpw-radio-input"
                            checked={formData.repoType === 'new'}
                            onChange={() => setFormData({ ...formData, repoType: 'new' })}
                        />
                        <div>
                            <div className="cpw-radio-title">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add_box</span>
                                <span>Create Empty Repository</span>
                            </div>
                            <p className="cpw-hint" style={{ marginTop: '4px' }}>Start fresh with a new repository on the server.</p>
                        </div>
                    </label>

                    <label className={`cpw-radio-card ${formData.repoType === 'import' ? 'active' : ''}`}>
                        <input
                            type="radio"
                            name="repoType"
                            className="cpw-radio-input"
                            checked={formData.repoType === 'import'}
                            onChange={() => setFormData({ ...formData, repoType: 'import' })}
                        />
                        <div>
                            <div className="cpw-radio-title">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>cloud_download</span>
                                <span>Import Existing Repository</span>
                            </div>
                            <p className="cpw-hint" style={{ marginTop: '4px' }}>Clone from an external URL or existing project.</p>
                        </div>
                    </label>
                </div>

                <div className="cpw-grid-2 cpw-form-group">
                    <div>
                        <label className="cpw-label">Default Branch</label>
                        <select
                            className="cpw-input"
                            value={formData.branch}
                            onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                        >
                            <option value="main">main</option>
                            <option value="master">master</option>
                            <option value="develop">develop</option>
                        </select>
                    </div>
                    <div>
                        <label className="cpw-label">Git Ignore Template</label>
                        <select
                            className="cpw-input"
                            value={formData.gitignore}
                            onChange={(e) => setFormData({ ...formData, gitignore: e.target.value })}
                        >
                            <option value="None">None</option>
                            <option value="Node">Node / React / Next.js / Vue (JS/TS)</option>
                            <option value="Java">Java</option>
                            <option value="Python">Python</option>
                            <option value="Go">Go</option>
                            <option value="C++">C++</option>
                            <option value="C#">C# / .NET</option>
                            <option value="Rust">Rust</option>
                            <option value="Kotlin">Kotlin / Android</option>
                            <option value="Swift">Swift / iOS</option>
                            <option value="Ruby">Ruby</option>
                            <option value="PHP">PHP</option>
                            <option value="Terraform">Terraform</option>
                        </select>
                    </div>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Initialization Settings</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                className="cpw-radio-input" style={{ marginTop: 0, borderRadius: '4px' }}
                                checked={formData.initReadme}
                                onChange={(e) => setFormData({ ...formData, initReadme: e.target.checked })}
                            />
                            <span>Initialize with README.md</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                className="cpw-radio-input" style={{ marginTop: 0, borderRadius: '4px' }}
                                checked={formData.initGitignore}
                                onChange={(e) => setFormData({ ...formData, initGitignore: e.target.checked })}
                            />
                            <span>Add .gitignore</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                className="cpw-radio-input" style={{ marginTop: 0, borderRadius: '4px' }}
                                checked={formData.initLicense}
                                onChange={(e) => setFormData({ ...formData, initLicense: e.target.checked })}
                            />
                            <span>Add LICENSE</span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step2Repository;
