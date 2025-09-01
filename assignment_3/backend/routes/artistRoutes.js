console.log('Artist Routes loaded');

const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

// Define routes for artists
router.get('/artists', controller.getAllArtists); // Get all artists
router.post('/artists', controller.createArtist); // Create a new artist
router.put('/artists/:id', controller.updateArtist); // Update an artist by ID
router.delete('/artists/:id', controller.deleteArtist); // Delete an artist by ID

module.exports = router;