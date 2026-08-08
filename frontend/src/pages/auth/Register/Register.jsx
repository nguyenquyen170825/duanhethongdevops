import React, { useState } from 'react';
import { Link ,useNavigate} from 'react-router-dom';
import './Register.css';

const Register = () => {
    const navigate=useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleFocus = (e) => {
        e.target.parentElement.classList.add('focus-within');
    };

    const handleBlur = (e) => {
        e.target.parentElement.classList.remove('focus-within');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');
        
        if (formData.password !== formData.confirmPassword) {
            setErrorMessage("Passwords do not match!");
            return;
        }

        setIsSubmitting(true);
        
        try {
            const response = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setSuccessMessage('Account created successfully! You can now log in.');
                setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    password: '',
                    confirmPassword: ''
                });
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setErrorMessage(data.error || 'Registration failed');
            }
        } catch (error) {
            setErrorMessage('Could not connect to the server.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="register-page register-bg-pattern">
            {/* Top Navigation */}
            <header className="register-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span className="register-brand">DEVOPS CLOUD</span>
                </div>
                <div className="register-nav">
                    <a className="register-nav-link" href="#">Documentation</a>
                    <a className="register-nav-link" href="#">Support</a>
                    <div className="register-nav-divider"></div>
                    <Link className="register-nav-login" to="/login">Login</Link>
                </div>
            </header>

            <main className="register-main">
                <div className="register-card">
                    {/* Hero Header in Card */}
                    <div className="register-hero">
                        <div className="register-hero-bg">
                            <img 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdIAOAZBlqJL8U6-KsgvBWgr9cGS5uYvyB4nKIj27BWQ4XbsTKb_Z4ptKk3Uc3KC1lzo9FhJ18VORRInhsOPAu_r8PvX2ROuTVymcPegq6fkOOl5kkzj1GSRL_cGpEl6CIrD5aaQY3VNZ9fvwLGK4RJaPz1y9NEt-ARilFdRKH-A1ojicZlXQtQRhjx0AwUbYAvuXQbMJ1eliyG-yC2geyd3_B7aLR4s6Wm4ahAz_2fCDTyaaj8wbrBcOEa0shxNm3OKa5_-ap3u-9" 
                                alt="Abstract cloud infrastructure" 
                            />
                        </div>
                        <div className="register-hero-content">
                            <h1 className="register-hero-title">Create Developer Account</h1>
                            <p className="register-hero-subtitle">Join the enterprise automation console</p>
                        </div>
                    </div>

                    {/* Registration Form */}
                    <form className="register-form" onSubmit={handleSubmit}>
                        {/* Error and Success Messages */}
                        {errorMessage && <div style={{ color: '#ba1a1a', fontSize: '13px', backgroundColor: '#ffdad6', padding: '10px', borderRadius: '4px' }}>{errorMessage}</div>}
                        {successMessage && <div style={{ color: '#0040a2', fontSize: '13px', backgroundColor: '#d8e2ff', padding: '10px', borderRadius: '4px' }}>{successMessage}</div>}

                        {/* Full Name */}
                        <div className="register-input-group">
                            <label className="register-label" htmlFor="fullName">Full Name</label>
                            <div className="register-input-wrapper">
                                <span className="material-symbols-outlined register-icon">person</span>
                                <input 
                                    className="register-input" 
                                    id="fullName" 
                                    name="fullName" 
                                    placeholder="John Doe" 
                                    required 
                                    type="text"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    onFocus={handleFocus}
                                    onBlur={handleBlur}
                                />
                            </div>
                        </div>

                        {/* Email & Phone Grid */}
                        <div className="register-grid">
                            <div className="register-input-group">
                                <label className="register-label" htmlFor="email">Work Email</label>
                                <div className="register-input-wrapper">
                                    <span className="material-symbols-outlined register-icon">mail</span>
                                    <input 
                                        className="register-input" 
                                        id="email" 
                                        name="email" 
                                        placeholder="john@company.com" 
                                        required 
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>
                            </div>
                            <div className="register-input-group">
                                <label className="register-label" htmlFor="phone">Phone Number</label>
                                <div className="register-input-wrapper">
                                    <span className="material-symbols-outlined register-icon">call</span>
                                    <input 
                                        className="register-input" 
                                        id="phone" 
                                        name="phone" 
                                        placeholder="+1 (555) 000-0000" 
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="register-input-group">
                            <label className="register-label" htmlFor="password">Password</label>
                            <div className="register-input-wrapper">
                                <span className="material-symbols-outlined register-icon">lock</span>
                                <input 
                                    className="register-input" 
                                    id="password" 
                                    name="password" 
                                    placeholder="••••••••" 
                                    required 
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    onFocus={handleFocus}
                                    onBlur={handleBlur}
                                />
                            </div>
                            <p className="register-hint">Minimum 12 characters with symbols</p>
                        </div>

                        {/* Confirm Password */}
                        <div className="register-input-group">
                            <label className="register-label" htmlFor="confirmPassword">Confirm Password</label>
                            <div className="register-input-wrapper">
                                <span className="material-symbols-outlined register-icon">key</span>
                                <input 
                                    className="register-input" 
                                    id="confirmPassword" 
                                    name="confirmPassword" 
                                    placeholder="••••••••" 
                                    required 
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    onFocus={handleFocus}
                                    onBlur={handleBlur}
                                />
                            </div>
                        </div>

                        {/* TOS Agreement */}
                        <div className="register-tos">
                            <input className="register-checkbox" id="tos" required type="checkbox" />
                            <label className="register-tos-text" htmlFor="tos">
                                I agree to the <a className="register-link" href="#">Terms of Service</a> and <a className="register-link" href="#">Privacy Policy</a>.
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button 
                            className="register-submit-btn" 
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="material-symbols-outlined register-submit-icon" style={{ animation: 'spin 1s linear infinite' }}>sync</span>
                                    <span>Initializing Workspace...</span>
                                </>
                            ) : (
                                <>
                                    <span>Register Account</span>
                                    <span className="material-symbols-outlined register-submit-icon">arrow_forward</span>
                                </>
                            )}
                        </button>
                        
                        <p className="register-login-prompt">
                            Already have an account? <Link className="register-login-link" to="/login">Sign In</Link>
                        </p>
                    </form>

                    {/* Bottom Tonal Footer */}
                    <div className="register-card-footer">
                        <div className="register-footer-item">
                            <span className="material-symbols-outlined register-footer-icon" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
                            <span className="register-footer-text">SSO / SAML Supported</span>
                        </div>
                        <div className="register-footer-item">
                            <div className="register-status-dot"></div>
                            <span className="register-status-text">System Operational</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* Simple Page Footer */}
            <footer className="register-page-footer">
                <p>© 2024 DEVOPS CLOUD Enterprise Console. All rights reserved.</p>
            </footer>

            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default Register;
