const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Updated CORS configuration
app.use(cors({
  origin: 'http://localhost:3000', // Allow your frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow necessary HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allow specific headers
  credentials: true // Allow cookies to be sent
}));

app.use(bodyParser.json());

// Debugging middleware to log requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Use the authenticate middleware only for protected routes
app.use('/api/travel-logs', require('./Middleware/authenticate'), require('./Routes/travelRoutes'));
app.use('/api/journey-plans', require('./Middleware/authenticate'), require('./Routes/journeyRoutes'));

// User routes should remain open for login and registration (no authentication needed)
app.use('/api/users', require('./Routes/userRoutes'));

// Test route for database connection (no authentication required here)
app.get('/test-db', async (req, res) => {
  try {
    const [rows] = await require('./Models/db').promisePool.query('SELECT 1+1 AS result');
    res.json({ dbConnected: true, result: rows[0].result });
  } catch (err) {
    console.error('Database test failed:', err);
    res.status(500).json({ dbConnected: false, error: err.message });
  }
});

// Health check (no authentication required)
app.get('/', (req, res) => res.send('Travel Blog API'));

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('UNHANDLED ERROR:', {
    message: err.message,
    stack: err.stack,
    ...(err.sql && { sql: err.sql } )
  });
  res.status(500).json({ 
    error: 'Server error',
    ...(process.env.NODE_ENV === 'development' && { details: err.message })
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});