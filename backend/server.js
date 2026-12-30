
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('GreenSphere Backend is running!');
});

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'GreenSphere API is working!'
    });
});

app.listen(PORT, () => {
    console.log(`GreenSphere server running on port ${PORT}`);
});
