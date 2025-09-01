const db = require('../Models/db');

const travelController = {
  // Get all logs for the authenticated user
  getAllLogs: async (req, res) => {
    try {
      const [logs] = await db.promisePool.query(
        'SELECT * FROM travel_logs WHERE user_id = ?',
        [req.user.userId] // Access userId from req.user
      );
      res.json(logs.map(log => ({
        ...log,
        tags: JSON.parse(log.tags || '[]') // Parse JSON tags
      })));
    } catch (err) {
      console.error('GET ALL LOGS ERROR:', err);
      res.status(500).json({ error: 'Database error fetching logs' });
    }
  },

  // Get a single log by ID
  getLogById: async (req, res) => {
    const { id } = req.params;
    try {
      const [log] = await db.promisePool.query(
        'SELECT * FROM travel_logs WHERE id = ? AND user_id = ?',
        [id, req.user.userId] // Access userId from req.user
      );
      if (log.length === 0) {
        return res.status(404).json({ error: 'Log not found or unauthorized' });
      }
      res.json({
        ...log[0],
        tags: JSON.parse(log[0].tags || '[]')
      });
    } catch (err) {
      console.error('GET LOG BY ID ERROR:', err);
      res.status(500).json({ error: 'Database error fetching log' });
    }
  },

  // Create a new log
  createLog: async (req, res) => {
    const { title, description, start_date, end_date, tags } = req.body;
    try {
      if (!title || !description || !start_date || !end_date) {
        return res.status(400).json({ error: 'Title, description, start_date, and end_date are required' });
      }

      const [result] = await db.promisePool.query(
        'INSERT INTO travel_logs (user_id, title, description, start_date, end_date, tags) VALUES (?, ?, ?, ?, ?, ?)',
        [req.user.userId, title, description, start_date, end_date, JSON.stringify(tags || [])] // Access userId from req.user
      );
      res.status(201).json({ 
        message: 'Log created successfully', 
        id: result.insertId 
      });
    } catch (err) {
      console.error('CREATE LOG ERROR:', err);
      res.status(500).json({ error: 'Database error creating log' });
    }
  },

  // Update a log
  updateLog: async (req, res) => {
    const { id } = req.params;
    const { title, description, start_date, end_date, tags } = req.body;
    try {
      if (!title || !description || !start_date || !end_date) {
        return res.status(400).json({ error: 'Title, description, start_date, and end_date are required' });
      }

      const [result] = await db.promisePool.query(
        'UPDATE travel_logs SET title = ?, description = ?, start_date = ?, end_date = ?, tags = ? WHERE id = ? AND user_id = ?',
        [title, description, start_date, end_date, JSON.stringify(tags || []), id, req.user.userId] // Access userId from req.user
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Log not found or unauthorized' });
      }
      res.json({ message: 'Log updated successfully' });
    } catch (err) {
      console.error('UPDATE LOG ERROR:', err);
      res.status(500).json({ error: 'Database error updating log' });
    }
  },

  // Delete a log
  deleteLog: async (req, res) => {
    const { id } = req.params;
    try {
      const [result] = await db.promisePool.query(
        'DELETE FROM travel_logs WHERE id = ? AND user_id = ?',
        [id, req.user.userId] // Access userId from req.user
      );
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Log not found or unauthorized' });
      }
      res.json({ message: 'Log deleted successfully' });
    } catch (err) {
      console.error('DELETE LOG ERROR:', err);
      res.status(500).json({ error: 'Database error deleting log' });
    }
  }
};

module.exports = travelController;