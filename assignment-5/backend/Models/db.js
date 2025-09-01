const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool (recommended for web apps)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Promisify for async/await support
const promisePool = pool.promise();

// Test the connection (with better error handling)
(async () => {
  try {
    const connection = await promisePool.getConnection();
    console.log('Successfully connected to the database');
    connection.release();
  } catch (err) {
    console.error('Database connection failed:', err);
    process.exit(1); // Exit the app on DB connection failure to prevent further issues
  }
})();

module.exports = {
  promisePool // Export promisePool for usage in controllers
};