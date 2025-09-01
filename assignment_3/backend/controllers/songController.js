const db = require('../db');

// Get all songs
exports.getAllSongs = (req, res) => {
    db.query('SELECT * FROM songs', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.send(results);
    });
};

// Create a new song
exports.createSong = (req, res) => {
    const { name, releaseYear, albumId } = req.body;
    db.query(
        'INSERT INTO songs (name, releaseYear, albumId) VALUES (?, ?, ?)',
        [name, releaseYear, albumId],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.send('Song created');
        }
    );
};

// Update a song
exports.updateSong = (req, res) => {
    const { id } = req.params; // Get the song ID from the URL
    const { name, releaseYear, albumId } = req.body; // Get the updated data from the request body
    db.query(
        'UPDATE songs SET name = ?, releaseYear = ?, albumId = ? WHERE id = ?',
        [name, releaseYear, albumId, id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.send('Song updated');
        }
    );
};

// Delete a song
exports.deleteSong = (req, res) => {
    const { id } = req.params; // Get the song ID from the URL
    db.query('DELETE FROM songs WHERE id = ?', [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.send('Song deleted');
    });
};