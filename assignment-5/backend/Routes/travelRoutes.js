const express = require('express');
const router = express.Router();
const travelController = require('../Controllers/travelController');
const authenticate = require('../Middleware/authenticate');

// All routes require authentication
router.get('/', authenticate, travelController.getAllLogs);
router.post('/', authenticate, travelController.createLog);
router.get('/:id', authenticate, travelController.getLogById); // Now works!
router.put('/:id', authenticate, travelController.updateLog);
router.delete('/:id', authenticate, travelController.deleteLog);

module.exports = router;