const express = require('express');
const router = express.Router();
const albumController = require('../controllers/albumController');

// Define routes for albums
router.get('/albums', albumController.getAllAlbums); // Get all albums
router.post('/albums', albumController.createAlbum); // Create a new album
router.put('/albums/:id', albumController.updateAlbum); // Update an album by ID
router.delete('/albums/:id', albumController.deleteAlbum); // Delete an album by ID

module.exports = router;