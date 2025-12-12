require('dotenv').config();
const express = require('express');
require('express-async-errors'); // Automatically handles async errors
const cors = require('cors');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/post');
const subredditRoutes = require('./routes/subreddit');
const userRoutes = require('./routes/user');

// Import middleware
const middleware = require('./utils/middleware');

const app = express();

// ------------------ MIDDLEWARE ------------------ //
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Default route
app.get('/', (_req, res) => {
  res.send('Backend is running');
});

// ------------------ API ROUTES ------------------ //
app.use('/api', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/subreddits', subredditRoutes);
app.use('/api/users', userRoutes);

// ------------------ ERROR HANDLING ------------------ //
app.use(middleware.unknownEndpointHandler); // 404 for unknown endpoints
app.use(middleware.errorHandler); // centralized error handler

// ------------------ PRODUCTION ------------------ //
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

module.exports = app;
