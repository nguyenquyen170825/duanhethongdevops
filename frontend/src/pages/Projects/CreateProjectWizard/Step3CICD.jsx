import React from 'react';
import './CreateProjectWizard.css';

const Step3CICD = ({ formData, setFormData }) => {
    return (
        <div className="cpw-step-content">
            <div style={{ maxWidth: '36rem' }}>
                <h3 className="cpw-step-title">Continuous Integration / Continuous Deployment</h3>
                
                <div className="cpw-form-group">
                    <label className="cpw-radio-card active" style={{ padding: '16px', alignItems: 'center' }}>
                        <input 
                            type="checkbox" 
                            className="cpw-radio-input"
                            checked={formData.enableCICD}
                            onChange={(e) => setFormData({...formData, enableCICD: e.target.checked})}
                            style={{ width: '20px', height: '20px' }}
                        />
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600 }}>Enable CI/CD Pipeline</div>
                            <p className="cpw-hint" style={{ marginTop: '2px' }}>Automate builds, tests, and deployments for every commit.</p>
                        </div>
                    </label>
                </div>

                <div className="cpw-grid-2 cpw-form-group">
                    <div>
                        <label className="cpw-label">Pipeline Template</label>
                        <select 
                            className="cpw-input"
                            value={formData.pipelineTemplate}
                            onChange={(e) => setFormData({...formData, pipelineTemplate: e.target.value})}
                        >
                            <option value="Spring Boot (Java)">Spring Boot (Java)</option>
                            <option value="React (Node.js)">React (Node.js)</option>
                            <option value="Docker Container">Docker Container</option>
                            <option value="Python Flask">Python Flask</option>
                        </select>
                    </div>
                    <div>
                        <label className="cpw-label">Build Tool</label>
                        <select 
                            className="cpw-input"
                            value={formData.buildTool}
                            onChange={(e) => setFormData({...formData, buildTool: e.target.value})}
                        >
                            <option value="Maven">Maven</option>
                            <option value="Gradle">Gradle</option>
                            <option value="NPM / Yarn">NPM / Yarn</option>
                        </select>
                    </div>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label" style={{ marginBottom: '12px' }}>Testing Stages</label>
                    <div className="cpw-grid-2" style={{ gap: '12px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', border: '1px solid var(--color-outline-variant)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} defaultChecked />
                            <span>Unit Tests</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', border: '1px solid var(--color-outline-variant)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} defaultChecked />
                            <span>Integration Tests</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', border: '1px solid var(--color-outline-variant)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} />
                            <span>Security Scan</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', border: '1px solid var(--color-outline-variant)', borderRadius: '8px', cursor: 'pointer' }}>
                            <input type="checkbox" className="cpw-radio-input" style={{marginTop: 0, borderRadius: '4px'}} />
                            <span>Code Quality</span>
                        </label>
                    </div>
                </div>

                <div className="cpw-form-group">
                    <label className="cpw-label">Container Registry</label>
                    <select 
                        className="cpw-input"
                        value={formData.registry}
                        onChange={(e) => setFormData({...formData, registry: e.target.value})}
                    >
                        <option value="Docker Hub">Docker Hub</option>
                        <option value="AWS ECR">AWS ECR</option>
                        <option value="Google GCR">Google GCR</option>
                        <option value="Private Registry">Private Registry</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Step3CICD;
