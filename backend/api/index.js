require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectDB } = require('../config/db');

const authRoutes = require('../routes/authRoutes');
const requestRoutes = require('../routes/requestRoutes');
const adminRoutes = require('../routes/adminRoutes');

const app = express();

// 🔥 VERY IMPORTANT: connect DB without blocking
connectDB();

// Middlewares
app.use(express.json());

app.use(cors({
  origin: [
    process.env.USER_UI_URL
  ],
  credentials: true,
}));

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Zepnest API running 🚀' });
});

app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/admin', adminRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal server error'
  });
});

// ✅ THIS is the key line (instead of app.listen)
module.exports = app;