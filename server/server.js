// const express = require('express');
// const path = require('path');
// const app = express();

// const PORT = 5000;

// // 1. Static files
// app.use(express.static(path.join(__dirname, '../client/dist')));

// // 2. API Routes
// app.get('/api/status', (req, res) => {
//     res.json({ message: "Backend is working on Express 4!" });
// });

// // 3. Catch-all (இப்போது பழையபடி '*' வேலை செய்யும்)
// app.get('*', (req, res) => {
//     res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
// });

// app.listen(PORT, () => {
//     console.log(`Server started on: http://localhost:${PORT}`);
// });


const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Auth Routes-ஐ இம்போர்ட் செய்கிறோம்
const authRoutes = require('./routes/authRoutes');
require('./db/db');
const app = express();

// 1. Middleware செட்டப்
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173', // லோக்கலில் Vite URL, ப்ரொடக்ஷனில் Render URL
    credentials: true
}));
app.use(express.json()); // JSON டேட்டாவை வாங்கிக் கொள்ள

// 2. Health Check API (Example API Call Test)
app.get('/api/test', (req, res) => {
    res.status(200).json({ 
        success: true, 
        message: "Backend is working perfectly, Yasir!" 
    });
});

// 3. Auth Routes இணைத்தல் (/api/auth/send-otp, /api/auth/register)
app.use('/api/auth', authRoutes);

// 4. Frontend Static Files (Render Deployment மற்றும் லோக்கல் இரண்டிற்கும்)
// உங்கள் 'client' மற்றும் 'server' ஃபோல்டர்கள் ஒரே மெயின் ஃபோல்டருக்குள் இருந்தால் இந்த பாத் சரியாக இருக்கும்
const clientPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientPath));

// 5. Catch-all route: API இல்லாத மற்ற எல்லா ரூட்களையும் UI-க்கு திருப்புதல்
app.get('*', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
});

// Server Port செட்டப்
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});