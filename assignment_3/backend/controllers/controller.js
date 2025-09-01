const db = require('../db');

// Get all artists
exports.getAllArtists = (req, res) => {
    db.query('SELECT * FROM artists', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.send(results);
    });
};

// Create a new artist
exports.createArtist = (req, res) => {
    const { name, monthlyListeners, genre } = req.body;
    db.query(
        'INSERT INTO artists (name, monthlyListeners, genre) VALUES (?, ?, ?)',
        [name, monthlyListeners, genre],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.send('Artist created');
        }
    );
};

// Update an artist
exports.updateArtist = (req, res) => {
    const { id } = req.params; // Get the artist ID from the URL
    const { name, monthlyListeners, genre } = req.body; // Get the updated data from the request body
    db.query(
        'UPDATE artists SET name = ?, monthlyListeners = ?, genre = ? WHERE id = ?',
        [name, monthlyListeners, genre, id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.send('Artist updated');
        }
    );
};

// Delete an artist
exports.deleteArtist = (req, res) => {
    const { id } = req.params; // Get the artist ID from the URL
    db.query('DELETE FROM artists WHERE id = ?', [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.send('Artist deleted');
    });
};