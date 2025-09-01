// Import database connection configuration
const db = require('../config/db');

module.exports = {
  // Retrieves all therapist records with selected fields from the database
  getAllTherapists: async () => {
    // Executes SQL query to select specific therapist fields
    const [therapists] = await db.query(`
      SELECT 
        id, title, first_name, last_name, email, 
        phone_number, location, years_of_practice, availability
      FROM therapists
    `);
    // Returns array of therapist objects with selected fields
    return therapists;
  },

  // Retrieves a single therapist by ID with selected fields
  getTherapistById: async (id) => {
    // Executes parameterized query to find therapist by ID
    const [therapist] = await db.query(
      `SELECT 
        id, title, first_name, last_name, email, 
        phone_number, location, years_of_practice, availability
       FROM therapists 
       WHERE id = ?`,
      [id]
    );
    // Returns the first matching therapist object or undefined
    return therapist[0];
  },

  // Creates a new therapist record in the database
  createTherapist: async (therapistData) => {
    // Executes INSERT query with all therapist fields
    const [result] = await db.query(
      `INSERT INTO therapists 
       (title, first_name, last_name, email, phone_number, 
        location, years_of_practice, availability) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        therapistData.title,             // Professional title
        therapistData.first_name,         // First name
        therapistData.last_name,          // Last name
        therapistData.email,              // Email address
        therapistData.phone_number,       // Contact number
        therapistData.location,           // Practice location
        therapistData.years_of_practice,  // Experience duration
        therapistData.availability        // Schedule availability
      ]
    );
    // Returns new therapist object with generated ID
    return { id: result.insertId, ...therapistData };
  },

  // Updates an existing therapist record
  updateTherapist: async (id, therapistData) => {
    // Executes UPDATE query with all therapist fields
    const [result] = await db.query(
      `UPDATE therapists SET 
        title = ?, first_name = ?, last_name = ?, email = ?,
        phone_number = ?, location = ?, years_of_practice = ?, availability = ?
       WHERE id = ?`,
      [
        therapistData.title,
        therapistData.first_name,
        therapistData.last_name,
        therapistData.email,
        therapistData.phone_number,
        therapistData.location,
        therapistData.years_of_practice,
        therapistData.availability,
        id  // Therapist ID to update
      ]
    );
    // Returns boolean indicating if update affected any rows
    return result.affectedRows > 0;
  },

  // Deletes a therapist record from the database
  deleteTherapist: async (id) => {
    // Executes DELETE query for specified therapist ID
    const [result] = await db.query(
      'DELETE FROM therapists WHERE id = ?', 
      [id]
    );
    // Returns boolean indicating if deletion affected any rows
    return result.affectedRows > 0;
  }
};