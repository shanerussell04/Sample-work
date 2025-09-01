// Import the therapist model for database operations
const Therapist = require('../models/therapistModel');

// Retrieves all therapist records from the database
exports.getAllTherapists = async (req, res) => {
  try {
    // Fetches all therapists using the model method
    const therapists = await Therapist.getAllTherapists();
    // Returns the therapists data as JSON response
    res.json(therapists);
  } catch (err) {
    // Logs error details to console for debugging
    console.error('Error fetching therapists:', err);
    // Returns server error response if operation fails
    res.status(500).json({ error: 'Failed to fetch therapists' });
  }
};

// Retrieves a single therapist by ID
exports.getTherapistById = async (req, res) => {
  try {
    // Attempts to find therapist using ID from request parameters
    const therapist = await Therapist.getTherapistById(req.params.id);
    // Returns 404 error if therapist not found
    if (!therapist) {
      return res.status(404).json({ error: 'Therapist not found' });
    }
    // Returns found therapist data
    res.json(therapist);
  } catch (err) {
    // Returns server error if operation fails
    res.status(500).json({ error: 'Failed to fetch therapist' });
  }
};

// Creates a new therapist record
exports.createTherapist = async (req, res) => {
  // Destructures required fields from request body
  const { title, first_name, last_name, email, availability } = req.body;

  // Validates presence of all required fields
  if (!title || !first_name || !last_name || !email || !availability) {
    return res.status(400).json({ 
      error: 'Title, first name, last name, email, and availability are required' 
    });
  }

  try {
    // Creates new therapist record in database
    const newTherapist = await Therapist.createTherapist(req.body);
    // Returns 201 status with created therapist data
    res.status(201).json(newTherapist);
  } catch (err) {
    // Handles duplicate email error specifically
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'Email already exists' });
    } else {
      // Returns generic server error for other failures
      res.status(500).json({ error: 'Failed to create therapist' });
    }
  }
};

// Updates an existing therapist record
exports.updateTherapist = async (req, res) => {
  try {
    // Attempts to update therapist with data from request body
    const updated = await Therapist.updateTherapist(req.params.id, req.body);
    // Returns 404 if therapist not found
    if (!updated) {
      return res.status(404).json({ error: 'Therapist not found' });
    }
    // Returns success message if update succeeds
    res.json({ message: 'Therapist updated successfully' });
  } catch (err) {
    // Returns server error if update fails
    res.status(500).json({ error: 'Failed to update therapist' });
  }
};

// Deletes a therapist record
exports.deleteTherapist = async (req, res) => {
  try {
    // Attempts to delete therapist by ID
    const deleted = await Therapist.deleteTherapist(req.params.id);
    // Returns 404 if therapist not found
    if (!deleted) {
      return res.status(404).json({ error: 'Therapist not found' });
    }
    // Returns success message if deletion succeeds
    res.json({ message: 'Therapist deleted successfully' });
  } catch (err) {
    // Returns server error if deletion fails
    res.status(500).json({ error: 'Failed to delete therapist' });
  }
};