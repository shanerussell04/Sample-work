// Import database connection configuration
const db = require('../config/db');

module.exports = {
  // Retrieves all session records from the database
  getAllSessions: async () => {
    // Executes SQL query to select all sessions
    const [sessions] = await db.query('SELECT * FROM sessions');
    // Returns array of session objects
    return sessions;
  },

  // Retrieves a single session by ID
  getSessionById: async (id) => {
    // Executes parameterized query to find session by ID
    const [session] = await db.query('SELECT * FROM sessions WHERE id = ?', [id]);
    // Returns the first matching session object or undefined
    return session[0];
  },

  // Creates a new session record in the database
  createSession: async (sessionData) => {
    // Executes INSERT query with session data parameters
    const [result] = await db.query(
      `INSERT INTO sessions 
       (therapist_id, client_id, session_date, length, notes) 
       VALUES (?, ?, ?, ?, ?)`,
      [
        sessionData.therapist_id,  // Required therapist reference
        sessionData.client_id,     // Required client reference
        sessionData.session_date,  // Date of the session
        sessionData.length,        // Duration of session in minutes
        sessionData.notes || null  // Optional notes field
      ]
    );
    // Returns new session object with generated ID
    return { id: result.insertId, ...sessionData };
  },

  // Updates an existing session record
  updateSession: async (id, sessionData) => {
    // Executes UPDATE query with new session data
    const [result] = await db.query(
      `UPDATE sessions SET 
       therapist_id = ?, client_id = ?, session_date = ?,
       length = ?, notes = ?
       WHERE id = ?`,
      [
        sessionData.therapist_id,
        sessionData.client_id,
        sessionData.session_date,
        sessionData.length,       // Duration of session in minutes
        sessionData.notes || null,// Optional notes field
        id                       // Session ID to update
      ]
    );
    // Returns boolean indicating if update was successful
    return result.affectedRows > 0;
  },

  // Deletes a session record from the database
  deleteSession: async (id) => {
    // Executes DELETE query for specified session ID
    const [result] = await db.query('DELETE FROM sessions WHERE id = ?', [id]);
    // Returns boolean indicating if deletion was successful
    return result.affectedRows > 0;
  }
};