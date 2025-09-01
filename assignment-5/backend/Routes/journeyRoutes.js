const express = require('express');
const router = express.Router();
const journeyController = require('../Controllers/journeyController');
const authenticate = require('../Middleware/authenticate'); // Import authenticate middleware

// All routes require authentication
router.get('/', authenticate, journeyController.getAllPlans);
router.post('/', authenticate, journeyController.createPlan);
router.get('/:id', authenticate, journeyController.getPlanById);
router.put('/:id', authenticate, journeyController.updatePlan);
router.delete('/:id', authenticate, journeyController.deletePlan);

module.exports = router;