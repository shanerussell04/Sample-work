const express = require('express');
const router = express.Router();
const songController = require('../controllers/songController');

// Define routes for songs
router.get('/songs', songController.getAllSongs); // Get all songs
router.post('/songs', songController.createSong); // Create a new song
router.put('/songs/:id', songController.updateSong); // Update a song by ID
router.delete('/songs/:id', songController.deleteSong); // Delete a song by ID

module.exports = router;