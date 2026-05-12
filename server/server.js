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


require('dotenv').config(); // Environment variables-ஐ முதலில் லோட் செய்ய வேண்டும்
const express = require('express');
const path = require('path');
const db = require('./db/db'); // Database connection-ஐ இங்கே இணைக்கிறோம்

const app = express();

// Middleware
app.use(express.json());

// API Routes
app.get('/api/test', (req, res) => {
    res.json({ message: "Backend is working!" });
});

// Database Test Route (டேட்டாபேஸ் கனெக்ஷனை பிரவுசரில் பார்க்க)
app.get('/api/db-status', async (req, res) => {
    try {
        const result = await db.query('SELECT NOW()');
        res.json({ 
            status: "Connected", 
            message: "Database Connected Successfully", 
            time: result.rows[0].now 
        });
    } catch (err) {
        res.status(500).json({ status: "Error", message: err.message });
    }
});

// Frontend Static Files
const clientPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientPath));

// Catch-all route
app.get('*', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    // குறிப்பு: DB மெசேஜ் db.js-ல் இருந்து தானாக இங்கே பிரிண்ட் ஆகும்
});