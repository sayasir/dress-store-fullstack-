import axios from 'axios';

// 🎯 போர்ட்டை 8000 என மாற்றியுள்ளோம் (ஏனெனில் பேக்கெண்ட் 8000-ல் ஓடுகிறது யாசிர்!)
const API_BASE_URL = 'http://localhost:5000/api/auth';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // 🔥 மிக முக்கியம்: குக்கீஸை (JWT Cookies) ஃப்ரண்ட்எண்ட் மற்றும் பேக்கெண்ட் இடையே 
  // பாதுகாப்பாக அனுப்ப இந்த வரி 100% கட்டாயம் தேவை!
  withCredentials: true, 
});

export default api;