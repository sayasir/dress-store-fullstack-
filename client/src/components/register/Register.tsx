import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api'; // 🎯 நம்முடைய axios instance-ஐ மட்டும் இம்போர்ட் செய்கிறோம்
import './register.css';

const Register: React.FC = () => {
    const [step, setStep] = useState(1); 
    const [userData, setUserData] = useState({ name: '', email: '', password: '' });
    const [otp, setOtp] = useState('');
    const [error, setError] = useState(''); 
    const [loading, setLoading] = useState(false); 
    const navigate = useNavigate();

    // 🚀 ஸ்டெப்ப் 1: விபரங்களை பேக்கெண்டிற்கு அனுப்பி OTP பெறுதல்
    const handleGetOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 🎯 இங்கேயே நேரடியாக ஏபிஐ கால் செய்கிறோம் யாசிர்!
            const response = await api.post('/send-otp', {
                name: userData.name,
                email: userData.email,
                password_hash: userData.password // பாஸ்வேர்டை பேக்கெண்டிற்கு அனுப்புகிறோம்
            });

            // axios-ல் ரெஸ்பான்ஸ் டேட்டா response.data-வுக்குள் இருக்கும்
            if (response.data.success) {
                console.log("OTP Sent Successfully:", response.data.message);
                setStep(2); // வெற்றிகரமாக முடிந்தால் OTP ஸ்டெப்பிற்கு மாறும்
            }
        } catch (err: any) {
            // எரர் வந்தால் அதை வாங்கி ஸ்டேட்டில் சேமிக்கிறோம்
            setError(err.response?.data?.message || 'Something went wrong. Try again!');
        } finally {
            setLoading(false);
        }
    };
// 🚀 ஸ்டெப் 2: யூசர் அடிக்கும் OTP-ஐ பேக்கெண்டிற்கு அனுப்பி வெரிஃபை செய்தல்
const handleFinalRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
        // 🎯 பேக்கெண்டிற்கு யூசரின் ஈமெயில் மற்றும் அவர் டைப் செய்த OTP-ஐ அனுப்புகிறோம்
        const response = await api.post('/verify-otp', {
            email: userData.email,
            otp: otp
        });

        if (response.data.success) {
            console.log("Verification Success:", response.data.message);
            
            // ✅ யூசருக்கு மெசேஜ் காட்டிவிட்டு நேராக லாகின் பக்கத்திற்கு அனுப்புகிறோம்!
            alert("🎉 Registration Successful! Please Login to continue.");
            navigate('/login'); 
        }
    } catch (err: any) {
        // OTP தப்பாக இருந்தாலோ அல்லது 1 நிமிடம் கடந்து எக்ஸ்பைரி ஆகி இருந்தாலோ இந்த எரர் காட்டும்
        setError(err.response?.data?.message || 'Invalid or Expired OTP!');
    } finally {
        setLoading(false);
    }
};
return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Join Dress Shop</h2>
                    <p>{step === 1 ? 'Create your professional account' : 'Verify your email'}</p>
                    {/* எரர் இருந்தால் யூசருக்கு ரெட் கலரில் காட்டும் */}
                    {error && <p className="error-text" style={{ color: 'red', fontWeight: 'bold', textAlign: 'center' }}>⚠️ {error}</p>}
                </div>

                {step === 1 ? (
                    // 🎯 ஸ்டெப்ப் 1 ஃபார்ம் - தனி 'key' சேர்க்கப்பட்டுள்ளது யாசிர்
                    <form key="step1-form" onSubmit={handleGetOtp} className="auth-form">
                        <div className="input-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="Yasir" required value={userData.name} onChange={(e) => setUserData({...userData, name: e.target.value})} />
                        </div>
                        <div className="input-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="yasir@example.com" required value={userData.email} onChange={(e) => setUserData({...userData, email: e.target.value})} />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" required value={userData.password} onChange={(e) => setUserData({...userData, password: e.target.value})} />
                        </div>
                        <button type="submit" className="primary-btn" disabled={loading}>
                            {loading ? 'Sending OTP...' : 'Get OTP'}
                        </button>
                    </form>
                ) : (
                    // 🎯 ஸ்டெப்ப் 2 ஃபார்ம் - தனி 'key' சேர்க்கப்பட்டுள்ளது
                    <form key="step2-form" onSubmit={handleFinalRegister} className="auth-form fade-in">
                        <div className="input-group">
                            <label>Enter 6-Digit OTP</label>
                            <input type="text" placeholder="000000" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value)} />
                        </div>
                        {/* 🎯 இங்கேயும் disabled={loading} சேர்க்கப்பட்டுள்ளது, அப்போதுதான் டபுள் சப்மிட் ஆகாது */}
                        <button type="submit" className="primary-btn confirm-btn" disabled={loading}>
                            {loading ? 'Verifying...' : 'Confirm & Register'}
                        </button>
                        <button type="button" onClick={() => { setStep(1); setError(''); }} className="back-link">Change Details</button>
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