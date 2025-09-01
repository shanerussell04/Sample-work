const db = require('../Models/db');

const journeyController = {
  // Get all journey plans for a user
  getAllPlans: async (req, res) => {
    try {
      const [plans] = await db.promisePool.query(
        'SELECT * FROM journey_plans WHERE user_id = ?',
        [req.user.userId] // Access userId from req.user
      );

      // Parse JSON arrays
      const parsedPlans = plans.map(plan => ({
        ...plan,
        locations: JSON.parse(plan.locations || '[]'),
        activities: JSON.parse(plan.activities || '[]')
      }));

      res.json(parsedPlans);
    } catch (err) {
      console.error('GET ALL PLANS ERROR:', err);
      res.status(500).json({ error: 'Database error fetching plans' });
    }
  },

  // Get a single journey plan by ID
  getPlanById: async (req, res) => {
    const { id } = req.params;
    try {
      const [plan] = await db.promisePool.query(
        'SELECT * FROM journey_plans WHERE id = ? AND user_id = ?',
        [id, req.user.userId] // Access userId from req.user
      );

      if (plan.length === 0) {
        return res.status(404).json({ error: 'Plan not found or unauthorized' });
      }

      const parsedPlan = {
        ...plan[0],
        locations: JSON.parse(plan[0].locations || '[]'),
        activities: JSON.parse(plan[0].activities || '[]')
      }
      res.json(parsedPlan);
    } catch (err) {
      console.error('GET PLAN BY ID ERROR:', err);
      res.status(500).json({ error: 'Database error fetching plan' });
    }
  },

  // Create a new journey plan
  createPlan: async (req, res) => {
    const { name, locations, start_date, end_date, activities, description } = req.body;
    try {
      if (!name || !start_date || !locations || locations.length === 0) {
        return res.status(400).json({ error: 'Name, start date, and at least one location are required' });
      }

      const [result] = await db.promisePool.query(
        'INSERT INTO journey_plans (user_id, name, locations, start_date, end_date, activities, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [req.user.userId, name, JSON.stringify(locations || []), start_date, end_date, JSON.stringify(activities || []), description] // Access userId from req.user
      );
      res.status(201).json({ message: 'Plan created successfully', id: result.insertId });
    } catch (err) {
      console.error('CREATE PLAN ERROR:', err);
      res.status(500).json({ error: 'Database error creating plan' });
    }
  },

  // Update a journey plan
  updatePlan: async (req, res) => {
    const { id } = req.params;
    const { name, locations, start_date, end_date, activities, description } = req.body;
    try {
      if (!name || !start_date || !locations || locations.length === 0) {
        return res.status(400).json({ error: 'Name, start date, and at least one location are required' });
      }

      const [result] = await db.promisePool.query(
        'UPDATE journey_plans SET name = ?, locations = ?, start_date = ?, end_date = ?, activities = ?, description = ? WHERE id = ? AND user_id = ?',
        [name, JSON.stringify(locations || []), start_date, end_date, JSON.stringify(activities || []), description, id, req.user.userId] // Access userId from req.user
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Plan not found or unauthorized' });
      }
      res.json({ message: 'Plan updated successfully' });
    } catch (err) {
      console.error('UPDATE PLAN ERROR:', err);
      res.status(500).json({ error: 'Database error updating plan' });
    }
  },

  // Delete a journey plan
  deletePlan: async (req, res) => {
    const { id } = req.params;
    try {
      const [result] = await db.promisePool.query(
        'DELETE FROM journey_plans WHERE id = ? AND user_id = ?',
        [id, req.user.userId] // Access userId from req.user
      );
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Plan not found or unauthorized' });
      }
      res.json({ message: 'Plan deleted successfully' });
    } catch (err) {
      console.error('DELETE PLAN ERROR:', err);
      res.status(500).json({ error: 'Database error deleting plan' });
    }
  }
};

module.exports = journeyController;
