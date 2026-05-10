const express = require('express');
const path = require('path');
const app = express();

const PORT = 5000;

// 1. Static files
app.use(express.static(path.join(__dirname, '../client/dist')));

// 2. API Routes
app.get('/api/status', (req, res) => {
    res.json({ message: "Backend is working on Express 4!" });
});

// 3. Catch-all (இப்போது பழையபடி '*' வேலை செய்யும்)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server started on: http://localhost:${PORT}`);
});