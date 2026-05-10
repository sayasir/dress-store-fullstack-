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
const path = require('path');
const app = express();

// API Routes (உதாரணத்திற்கு)
app.get('/api/test', (req, res) => {
    res.json({ message: "Backend is working!" });
});

// முக்கியமான பகுதி: Frontend Static Files
// லோக்கல் மற்றும் ரெண்டர் இரண்டிற்கும் செட் செய்தல்
const clientPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientPath));

// எல்லா ரூட்களையும் UI-க்கு திருப்புதல் (Catch-all route)
app.get('*', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});