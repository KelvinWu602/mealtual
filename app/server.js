const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// API endpoint to get configuration (must be before static files)
app.get('/api/config', (_req, res) => {
  res.json({
    apiUrl: process.env.API_URL || 'http://localhost:3000'
  });
});

app.get('/api/geodecode', async (req, res) => {
  const { lng, lat } = req.query;

  if (!lng || !lat) {
    return res.status(400).json({ error: 'Missing longitude or latitude' });
  }

  try {
    const decoded = await fetch(`https://geocode.maps.co/reverse?lat=${lat}&lon=${lng}&api_key=${process.env.GEODECODE_API_KEY}`);
    const decodedJson = await decoded.json();

    res.json({
      address: decodedJson.display_name || '位置未知'
    });
  } catch (err) {
    console.error('Geocode error:', err);
    res.json({ error: 'failed to decode', address: '位置解碼失敗' });
  }
})

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'client/build')));

// All other requests return the React app (SPA catch-all route)
app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Mealtual app server listening on port ${PORT}`);
  console.log(`API URL: ${process.env.API_URL || 'http://localhost:3000'}`);
});
