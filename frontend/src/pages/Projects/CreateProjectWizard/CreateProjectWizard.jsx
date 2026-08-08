import React, { useState } from 'react';
import axios from 'axios';
import './CreateProjectWizard.css';
import Step1BasicInfo from './Step1BasicInfo';
import Step2Repository from './Step2Repository';
import Step3CICD from './Step3CICD';
import Step4Infrastructure from './Step4Infrastructure';

const CreateProjectWizard = ({ onClose }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        projectName: '',
        projectKey: '',
        description: '',
        visibility: 'private',
        repoType: 'new',
        importUrl: '',
        branch: 'main',
        gitignore: 'None',
        initReadme: true,
        initGitignore: false,
        initLicense: false,
        enableCICD: true,
        pipelineTemplate: 'Spring Boot (Java)',
        buildTool: 'Maven',
        registry: 'Docker Hub',
        provider: 'AWS',
        deployTarget: 'Kubernetes Cluster (EKS)',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCreateProject = async () => {
        try {
            setIsSubmitting(true);
            console.log("Sending data to backend:", formData);
            const response = await axios.post('http://localhost:8080/api/projects', formData);
            console.log("Success:", response.data);
            alert("Tạo Project thành công!");
            onClose();
        } catch (error) {
            console.error("Error creating project:", error);
            alert("Lỗi khi tạo project: " + (error.response?.data || error.message));
        } finally {
            setIsSubmitting(false);
        }
    };

    const nextStep = () => {
        if (step === 1) {
            if (formData.projectKey?.trim() == "" || formData.projectName?.trim() == "") {
                alert("vui long nhap vao du thong tin (*)");
                return;
            }
        }
        if (step < 4) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const renderStep = () => {
        switch (step) {
            case 1: return <Step1BasicInfo formData={formData} setFormData={setFormData} />;
            case 2: return <Step2Repository formData={formData} setFormData={setFormData} />;
            case 3: return <Step3CICD formData={formData} setFormData={setFormData} />;
            case 4: return <Step4Infrastructure formData={formData} setFormData={setFormData} />;
            default: return null;
        }
    };

    const renderSummary = () => {
        return (
            <div className="cpw-summary-panel">
                <h4 className="cpw-summary-title">Summary</h4>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Basic Info Summary */}
                    <div className="cpw-summary-item">
                        <div className="cpw-summary-header">
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                {formData.projectName ? 'check_circle' : 'info'}
                            </span>
                            <span className="label">Basic Info</span>
                        </div>
                        {formData.projectName ? (
                            <div className="cpw-summary-card">
                                <div style={{ fontWeight: 600, fontSize: '14px' }}>{formData.projectName}</div>
                                <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', opacity: 0.7 }}>
                                    Key: {formData.projectKey ? `PRJ-${formData.projectKey.toUpperCase()}` : 'N/A'}
                                </div>
                            </div>
                        ) : (
                            <div className="cpw-summary-card empty">
                                <div style={{ fontStyle: 'italic', fontSize: '12px', color: 'var(--color-on-surface-variant)', opacity: 0.5 }}>Pending input...</div>
                            </div>
                        )}
                    </div>

                    {/* Repository Summary */}
                    <div className="cpw-summary-item">
                        <div className="cpw-summary-header" style={{ opacity: step >= 2 ? 1 : 0.5 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                {step >= 2 ? 'check_circle' : 'folder_zip'}
                            </span>
                            <span className="label">Repository</span>
                        </div>
                        {step >= 2 ? (
                            <div className="cpw-summary-card">
                                <div style={{ fontWeight: 600, fontSize: '14px' }}>{formData.repoType === 'new' ? 'New Empty Repo' : 'Imported Repo'}</div>
                                <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', opacity: 0.7 }}>Branch: {formData.branch}</div>
                            </div>
                        ) : (
                            <div className="cpw-summary-card empty" style={{ opacity: 0.5 }}>
                                <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--color-on-surface-variant)', opacity: 0.5 }}>Configured in Step 2</div>
                            </div>
                        )}
                    </div>

                    {/* CI/CD Summary */}
                    <div className="cpw-summary-item">
                        <div className="cpw-summary-header" style={{ opacity: step >= 3 ? 1 : 0.5 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                {step >= 3 ? 'check_circle' : 'settings_suggest'}
                            </span>
                            <span className="label">Pipeline</span>
                        </div>
                        {step >= 3 ? (
                            <div className="cpw-summary-card">
                                <div style={{ fontWeight: 600, fontSize: '14px' }}>{formData.pipelineTemplate}</div>
                                <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', opacity: 0.7 }}>{formData.registry}</div>
                            </div>
                        ) : (
                            <div className="cpw-summary-card empty" style={{ opacity: 0.5 }}>
                                <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--color-on-surface-variant)', opacity: 0.5 }}>Configured in Step 3</div>
                            </div>
                        )}
                    </div>

                </div>
                <div className="cpw-summary-footer">
                    <div className="cpw-summary-tip">
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>lightbulb</span>
                        <span>Changes are saved automatically as you progress.</span>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="cpw-backdrop">
            <div className="cpw-modal">
                {/* Header */}
                <div className="cpw-header">
                    <div className="cpw-header-left">
                        <div className="cpw-header-icon">
                            <span className="material-symbols-outlined">add_circle</span>
                        </div>
                        <div>
                            <h2 className="cpw-header-title">Create New Project</h2>
                            <p className="cpw-header-subtitle">Initialize repository, pipelines, and infrastructure</p>
                        </div>
                    </div>
                    <button className="cpw-close-btn" onClick={onClose}>
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Body */}
                <div className="cpw-body">
                    <div className="cpw-main-content">
                        {/* Stepper */}
                        <div className="cpw-stepper">
                            <div className="cpw-stepper-container">
                                <div className="cpw-stepper-line-bg"></div>
                                <div
                                    className="cpw-stepper-line-progress"
                                    style={{ width: `${(step - 1) * 33.33}%` }}
                                ></div>

                                <div className="cpw-step" onClick={() => setStep(1)}>
                                    <div className={`cpw-step-circle ${step === 1 ? 'active' : step > 1 ? 'completed' : 'inactive'}`}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                            {step > 1 ? 'check' : 'radio_button_checked'}
                                        </span>
                                    </div>
                                    <span className={`cpw-step-label ${step === 1 ? 'active' : step > 1 ? 'completed' : 'inactive'}`}>Basic Info</span>
                                </div>

                                <div className="cpw-step" onClick={() => setStep(2)}>
                                    <div className={`cpw-step-circle ${step === 2 ? 'active' : step > 2 ? 'completed' : 'inactive'}`}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                            {step > 2 ? 'check' : step === 2 ? 'radio_button_checked' : 'radio_button_unchecked'}
                                        </span>
                                    </div>
                                    <span className={`cpw-step-label ${step === 2 ? 'active' : step > 2 ? 'completed' : 'inactive'}`}>Repository</span>
                                </div>

                                <div className="cpw-step" onClick={() => setStep(3)}>
                                    <div className={`cpw-step-circle ${step === 3 ? 'active' : step > 3 ? 'completed' : 'inactive'}`}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                            {step > 3 ? 'check' : step === 3 ? 'radio_button_checked' : 'radio_button_unchecked'}
                                        </span>
                                    </div>
                                    <span className={`cpw-step-label ${step === 3 ? 'active' : step > 3 ? 'completed' : 'inactive'}`}>CI/CD</span>
                                </div>

                                <div className="cpw-step" onClick={() => setStep(4)}>
                                    <div className={`cpw-step-circle ${step === 4 ? 'active' : 'inactive'}`}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                                            {step === 4 ? 'radio_button_checked' : 'radio_button_unchecked'}
                                        </span>
                                    </div>
                                    <span className={`cpw-step-label ${step === 4 ? 'active' : 'inactive'}`}>Infrastructure</span>
                                </div>
                            </div>
                        </div>

                        {/* Step Content */}
                        {renderStep()}
                    </div>

                    {/* Summary Panel */}
                    {renderSummary()}
                </div>

                {/* Footer */}
                <div className="cpw-footer">
                    <button className="cpw-btn cpw-btn-ghost" onClick={onClose}>Cancel</button>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            className="cpw-btn cpw-btn-outline"
                            onClick={prevStep}
                            disabled={step === 1}
                        >
                            Previous
                        </button>
                        {step < 4 ? (
                            <button className="cpw-btn cpw-btn-primary" onClick={nextStep}>
                                Next Step
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                            </button>
                        ) : (
                            <button
                                className="cpw-btn cpw-btn-primary"
                                onClick={handleCreateProject}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Creating...' : 'Create Project'}
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>rocket_launch</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateProjectWizard;
