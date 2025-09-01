const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');
const authenticate = require('../Middleware/authenticate'); // this is correct

// Public routes (no authentication required)
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes (use the real authenticate middleware)
router.get('/profile', authenticate, userController.getProfile);

module.exports = router;