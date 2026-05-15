import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc'; // கூகுள் ஐகானை இம்போர்ட் செய்கிறோம்
import './loginform.css';

const Loginform: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Login details:", { email, password });
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Dress Shop</h2>
                    <p>Welcome back! Please login to your account</p>
                </div>

                <form onSubmit={handleLogin} className="auth-form">
                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
                    </div>
                    
                    <button type="submit" className="primary-btn">Login</button>

                    <div className="divider"><span>or</span></div>

                    {/* இமேஜுக்கு பதிலாக FcGoogle ஐகான் */}
                    <button type="button" className="google-btn">
                        <FcGoogle size={22} /> 
                        <span>Sign in with Google</span>
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Don't have an account? <span onClick={() => navigate('/register')} className="link-text">Create Account</span></p>
                </div>
            </div>
        </div>
    );
};

export default Loginform;