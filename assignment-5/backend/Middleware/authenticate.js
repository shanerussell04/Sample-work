const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  // Get the Authorization header
  const authHeader = req.headers['authorization'] || req.header('Authorization');
  
  // Debug logging (remove in production)
  console.log('Auth header received:', authHeader);

  if (!authHeader) {
    console.error('No authorization header found');
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  // Extract token (handle both "Bearer token" and raw token)
  const token = authHeader.replace(/^Bearer\s*/i, '');

  if (!token || token === 'Bearer') {
    console.error('Empty or malformed token received');
    return res.status(401).json({ error: 'Malformed token' });
  }

  try {
    // Debug logging
    console.log('Verifying token:', token.substring(0, 10) + '...');
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { userId: decoded.userId };
    next();
  } catch (err) {
    console.error('JWT verification failed:', err.message);
    res.status(401).json({ 
      error: 'Invalid token',
      ...(process.env.NODE_ENV === 'development' && { details: err.message })
    });
  }
};

module.exports = authenticate;