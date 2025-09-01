const db = require('../db');

// Get all albums
exports.getAllAlbums = (req, res) => {
    db.query('SELECT * FROM albums', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.send(results);
    });
};

// Create a new album
exports.createAlbum = (req, res) => {
    const { name, artistId, releaseYear, numberOfListens } = req.body;
    db.query(
        'INSERT INTO albums (name, artistId, releaseYear, numberOfListens) VALUES (?, ?, ?, ?)',
        [name, artistId, releaseYear, numberOfListens],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.send('Album created');
        }
    );
};

// Update an album
exports.updateAlbum = (req, res) => {
    const { id } = req.params; // Get the album ID from the URL
    const { name, artistId, releaseYear, numberOfListens } = req.body; // Get the updated data from the request body
    db.query(
        'UPDATE albums SET name = ?, artistId = ?, releaseYear = ?, numberOfListens = ? WHERE id = ?',
        [name, artistId, releaseYear, numberOfListens, id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.send('Album updated');
        }
    );
};

// Delete an album
exports.deleteAlbum = (req, res) => {
    const { id } = req.params; // Get the album ID from the URL
    db.query('DELETE FROM albums WHERE id = ?', [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.send('Album deleted');
    });
};