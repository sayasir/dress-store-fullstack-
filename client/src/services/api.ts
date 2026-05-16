import axios from 'axios';

// உங்கள் பேக்கெண்ட் லோக்கல் ஹோஸ்ட் URL (Render-ல் போடும்போது இதை மாற்றிக்கொள்ளலாம்)
const API_BASE_URL = 'http://localhost:5000/api/auth';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. OTP-ஐ மின்னஞ்சலுக்கு அனுப்ப (Register Step 1)


export default api;