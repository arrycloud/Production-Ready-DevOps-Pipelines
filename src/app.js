const express = require('express');
const app = express();

app.use(express.json());

// GET /health
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

// GET /status
app.get('/status', (req, res) => {
  res.status(200).json({
    uptime: process.uptime(),
    message: 'OK',
    timestamp: Date.now()
  });
});

// POST /process
app.post('/process', (req, res) => {
  const { data } = req.body;
  if (!data) {
    return res.status(400).json({ error: 'Data is required' });
  }
  res.status(200).json({
    processed: true,
    received: data,
    processedAt: new Date().toISOString()
  });
});

module.exports = app;
