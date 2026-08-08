import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {

    const [formdata,setformdata] = useState({
        email:'',
        password:''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setformdata({
            ...formdata,
            [e.target.id]: e.target.value
        });
    };

    const guiformdata=async (e)=>{
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');
        setIsSubmitting(true);
        
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', formdata);
            setSuccessMessage(response.data.message || 'Login successful!');
            
            // Store user info in localStorage (or sessionStorage)
            localStorage.setItem('user', JSON.stringify(response.data));
            
            // Redirect to home or dashboard after a short delay
            setTimeout(() => {
                navigate('/');
            }, 1000);
        } catch (error) {
            setErrorMessage(error.response?.data?.error || 'Login failed. Please check your credentials.');
        } finally {
            setIsSubmitting(false);
        }
    }
    const handleFocus = (e) => {
        e.target.parentElement.classList.add('focus-scale');
    };

    const handleBlur = (e) => {
        e.target.parentElement.classList.remove('focus-scale');
    };

    return (
        <div className="login-wrapper login-grid-pattern">
            <div className="login-card">
                {/* Left Side: Login Form */}
                <div className="login-left-side">
                    {/* Brand Anchor */}
                    <div className="login-brand-anchor">
                        <span className="login-brand-title">DEVOPS CLOUD</span>
                        <p className="login-brand-subtitle">ENTERPRISE INFRASTRUCTURE CONSOLE</p>
                    </div>

                    <div className="login-form-container">
                        <h1 className="login-title">Welcome Back</h1>
                        <p className="login-subtitle">Secure authentication for managed node clusters.</p>

                        {errorMessage && <div className="login-error-message" style={{color: 'red', marginBottom: '15px'}}>{errorMessage}</div>}
                        {successMessage && <div className="login-success-message" style={{color: 'green', marginBottom: '15px'}}>{successMessage}</div>}

                        <form className="login-form" onSubmit={guiformdata}>
                            <div className="login-input-group">
                                <label className="login-label" htmlFor="email">Institutional Email</label>
                                <div className="login-input-wrapper">
                                    <span className="material-symbols-outlined login-icon">mail</span>
                                    <input
                                        className="login-input"
                                        id="email"
                                        placeholder="devops@enterprise.cloud"
                                        type="email"
                                        value={formdata.email}
                                        onChange={handleChange}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="login-input-group">
                                <label className="login-label" htmlFor="password">Security Key</label>
                                <div className="login-input-wrapper">
                                    <span className="material-symbols-outlined login-icon">lock</span>
                                    <input
                                        className="login-input"
                                        id="password"
                                        placeholder="••••••••"
                                        type="password"
                                        value={formdata.password}
                                        onChange={handleChange}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                    <button className="login-password-toggle" type="button">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                </div>
                            </div>

                            <div className="login-options">
                                <label className="login-checkbox-label">
                                    <input className="login-checkbox" type="checkbox" />
                                    <span className="login-checkbox-text">Stay authenticated</span>
                                </label>
                                <a className="login-forgot-link" href="#">Forgot Access Key?</a>
                            </div>

                            <button className="login-submit-btn">
                                INITIALIZE SESSION
                                <span className="material-symbols-outlined login-submit-icon">login</span>
                            </button>
                        </form>

                        <div className="login-divider">
                            <hr />
                            <span>System Access</span>
                            <hr />
                        </div>

                        <p className="login-register-text">
                            No access credentials?
                            <Link className="login-register-link" to="/register">Register Operator Account</Link>
                        </p>
                    </div>

                    <div className="login-status-footer">
                        <span>STATUS: STABLE</span>
                        <span>V2.4.0-STABLE</span>
                        <span>REGION: US-EAST-1</span>
                    </div>
                </div>

                {/* Right Side: DevOps Illustration/Atmosphere */}
                <div className="login-right-side">
                    {/* Abstract Grid & Tech Background */}
                    <div className="login-bg-grid">
                        <div className="login-bg-pattern"></div>
                        <div className="login-bg-gradient"></div>
                    </div>

                    {/* Illustration Content */}
                    <div className="login-illustration-content">
                        <div className="login-illustration-float login-animate-float">
                            {/* Central Cloud Icon Container */}
                            <div className="login-cloud-container">
                                <div className="login-cloud-blur"></div>
                                <img
                                    className="login-cloud-img"
                                    alt="DevOps Cloud Server"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ7WGi99RD3P52gu7lZGd5XGRCnYkw7kCZozTPn8bxl2Cbnn76CeNhRtmZcrMG18ocTVzhv-W9aajYSp1IRwhaMtBAi-dEDyM2aLqcWMNpskbPgTVhszAWiKWo5lwGflygU1-T0fFUex-L06XFTPWz48Bn-_JXddETC2nzoxJMATg6HxLQIhETTSJhFb8EsLRZXprn1mcb7QemT49I-7QywH9n0yptxn99Ar_8u4fqzWhJS58BR5n8XfH39T72qs416F1zpYXnkTcR"
                                />
                            </div>

                            {/* Floating Orbiting Tech Elements */}
                            <div className="login-glass-card login-glass-card-1">
                                <span className="material-symbols-outlined login-glass-icon-1">deployed_code</span>
                                <div className="login-glass-text-wrapper">
                                    <p className="login-glass-subtitle">CI/CD Pipeline</p>
                                    <p className="login-glass-title-1">Deploying v4.2</p>
                                </div>
                            </div>

                            <div className="login-glass-card login-glass-card-2">
                                <span className="material-symbols-outlined login-glass-icon-2">monitoring</span>
                                <div className="login-glass-text-wrapper">
                                    <p className="login-glass-subtitle">Latency</p>
                                    <p className="login-glass-title-2">12ms Response</p>
                                </div>
                            </div>
                        </div>

                        <div className="login-illustration-text">
                            <h2 className="login-illustration-heading">Orchestrate at Scale</h2>
                            <p className="login-illustration-body">
                                Manage multi-cloud clusters, automate deployments, and monitor infrastructure health with sub-second precision.
                            </p>
                        </div>
                    </div>

                    {/* Decorative Glows */}
                    <div className="login-glow login-glow-1"></div>
                    <div className="login-glow login-glow-2"></div>
                </div>
            </div>
        </div>
    );
};

export default Login;
