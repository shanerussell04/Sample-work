// Import our session model
const Session = require('../models/sessionModel');

// Get all sessions 
exports.getAllSessions = async (req, res) => {
  try {
    // Ask our model to fetch all therapy sessions from the database
    const sessions = await Session.getAllSessions();
    // Send back the complete list of sessions
    res.json(sessions);
  } catch (err) {
    // Oops, couldn't retrieve the appointments
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
};

// Get one specific session
exports.getSessionById = async (req, res) => {
  try {
    // Try to find the session using the ID from the URL
    const session = await Session.getSessionById(req.params.id);
    
    // If we came up empty-handed
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    // Found it! Send the session details back
    res.json(session);
  } catch (err) {
    // Something went wrong during our search
    res.status(500).json({ error: 'Failed to fetch session' });
  }
};

// Create a new session
exports.createSession = async (req, res) => {
  // Unpack all the important details we need
  const { therapist_id, client_id, session_date, duration_minutes, notes } = req.body;

  // Make sure we have all the must-have information
  if (!therapist_id || !client_id || !session_date || !duration_minutes) {
    return res.status(400).json({ 
      error: 'Therapist ID, client ID, session date, and duration are required' 
    });
  }

  try {
    // Tell our model to book this new session in the system
    const newSession = await Session.createSession(req.body);
    // Success! Send back the confirmation with the new session details
    res.status(201).json(newSession);
  } catch (err) {
    // Something went wrong while trying to book the session
    res.status(500).json({ error: 'Failed to create session' });
  }
};

// Update a session 
exports.updateSession = async (req, res) => {
  try {
    // Try to update the session with the new details
    const updated = await Session.updateSession(req.params.id, req.body);
    
    // If we couldn't find the session to update...
    if (!updated) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    // All good! The changes have been saved
    res.json({ message: 'Session updated successfully' });
  } catch (err) {
    // Something went wrong during the update process
    res.status(500).json({ error: 'Failed to update session' });
  }
};

// Delete a session
exports.deleteSession = async (req, res) => {
  try {
    // Try to remove the session from the system
    const deleted = await Session.deleteSession(req.params.id);
    
    // If the session didn't exist to begin with...
    if (!deleted) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    // Successfully canceled! Let them know it's done
    res.json({ message: 'Session deleted successfully' });
  } catch (err) {
    // Something prevented us from canceling the session
    res.status(500).json({ error: 'Failed to delete session' });
  }
};