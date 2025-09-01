const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../Models/db'); // import promisePool

const userController = {
  // User registration
  register: async (req, res) => {
    console.log('\n=== REGISTER ATTEMPT ===');
    console.log('Request body:', req.body);

    const { username, password, email } = req.body;

    try {
      // 1. Check if the user already exists
      console.log(`Querying DB for username: ${username}`);
      const [existingUser] = await db.promisePool.query(
        'SELECT * FROM users WHERE username = ? OR email = ?', 
        [username, email]
      );

      if (existingUser.length > 0) {
        console.log('User already exists');
        return res.status(400).json({ error: 'Username or email already taken' });
      }

      // 2. Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 3. Insert new user into the database
      const [result] = await db.promisePool.query(
        'INSERT INTO users (username, password, email) VALUES (?, ?, ?)',
        [username, hashedPassword, email]
      );

      console.log('User registered with ID:', result.insertId);

      // 4. Generate JWT token
      const token = jwt.sign(
        { userId: result.insertId },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
  
      console.log('Registration successful');
      
      // 5. Return response with Bearer token
      res.status(201).json({ 
        message: 'User registered successfully', 
        token: token,
        user: {
          id: result.insertId,
          username,
          email
        }
      });
  
    } catch (err) {
      console.error('REGISTRATION ERROR:', {
        message: err.message,
        stack: err.stack,
        ...(err.sql && { sql: err.sql })
      });
      res.status(500).json({ error: 'Server error during registration' });
    }
  },

  // User login
  login: async (req, res) => {
    console.log('\n=== LOGIN ATTEMPT ===');
    console.log('Request body:', req.body);

    const { username, password } = req.body;

    try {
      // 1. Check if the user exists
      const [users] = await db.promisePool.query(
        'SELECT * FROM users WHERE username = ?', 
        [username]
      );

      if (users.length === 0) {
        console.log('User not found');
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = users[0];

      // 2. Compare passwords
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        console.log('Password mismatch');
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // 3. Generate JWT token
      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
  
      console.log('Login successful for user ID:', user.id);
      
      // 4. Return response with Bearer token and user data
      res.json({
        message: 'Login successful',
        token: token, // Explicitly add Bearer prefix
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
  
    } catch (err) {
      console.error('LOGIN ERROR:', {
        message: err.message,
        stack: err.stack,
        ...(err.sql && { sql: err.sql })
      });
      res.status(500).json({ error: 'Server error during login' });
    }
  },

  // Get profile (new method)
  getProfile: async (req, res) => {
    try {
      // Get the userId from the JWT payload (it should be added to req.user by an authentication middleware)
      const userId = req.user.userId; 

      // Query the database to get user details by their ID
      const [user] = await db.promisePool.query('SELECT * FROM users WHERE id = ?', [userId]);

      if (user.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Return the user details
      res.json({
        id: user[0].id,
        username: user[0].username,
        email: user[0].email,
        address: user[0].address // Include address
        // Do NOT send the password!
      });

    } catch (err) {
      console.error('PROFILE ERROR:', {
        message: err.message,
        stack: err.stack,
        ...(err.sql && { sql: err.sql })
      });
      res.status(500).json({ error: 'Server error fetching profile' });
    }
  }
};

module.exports = userController;