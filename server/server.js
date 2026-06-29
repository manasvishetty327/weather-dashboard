require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = require('./src/app');
const weatherRoutes = require('./src/routes/weather');
const errorHandler = require('./src/middleware/errorHandler');

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/weather', weatherRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Weather Dashboard API is running!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🌤️  Weather Dashboard API running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});
