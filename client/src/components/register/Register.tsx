import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './register.css';

const Register: React.FC = () => {
    const [step, setStep] = useState(1); // 1: Info, 2: OTP
    const [userData, setUserData] = useState({ name: '', email: '', password: '' });
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();

    const handleGetOtp = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Sending OTP to:", userData.email);
        setStep(2); // OTP ஸ்டெப்பிற்கு மாறுகிறது
    };

    const handleFinalRegister = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Registering user with OTP:", otp);
        navigate('/login'); // பதிவு செய்த பின் லாகின் செல்ல
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Join Dress Shop</h2>
                    <p>{step === 1 ? 'Create your professional account' : 'Verify your email'}</p>
                </div>

                {step === 1 ? (
                    <form onSubmit={handleGetOtp} className="auth-form">
                        <div className="input-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="Yasir" required onChange={(e) => setUserData({...userData, name: e.target.value})} />
                        </div>
                        <div className="input-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="yasir@example.com" required onChange={(e) => setUserData({...userData, email: e.target.value})} />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" required onChange={(e) => setUserData({...userData, password: e.target.value})} />
                        </div>
                        <button type="submit" className="primary-btn">Get OTP</button>
                    </form>
                ) : (
                    <form onSubmit={handleFinalRegister} className="auth-form fade-in">
                        <div className="input-group">
                            <label>Enter 6-Digit OTP</label>
                            <input type="text" placeholder="000000" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value)} />
                        </div>
                        <button type="submit" className="primary-btn confirm-btn">Confirm & Register</button>
                        <button type="button" onClick={() => setStep(1)} className="back-link">Change Details</button>
                    </form>
                )}

                <div className="auth-footer">
                    <p>Already have an account? <span onClick={() => navigate('/login')} className="link-text">Login</span></p>
                </div>
            </div>
        </div>
    );
};

export default Register;