// Import the Client model that handles all our database operations
const Client = require('../models/clientModel');

// Get all clients 
exports.getAllClients = async (req, res) => {
  try {
    // Ask the database for all clients
    const clients = await Client.getAllClients();
    // Send the list back to whoever asked for it
    res.json(clients);
  } catch (err) {
    // Oops, something went wrong! Let them know we couldn't get the list
    res.status(500).json({ error: 'Failed to fetch clients' });
  }
};

// Get one specific client by their ID 
exports.getClientById = async (req, res) => {
  try {
    // Look for the client using the ID from the URL
    const client = await Client.getClientById(req.params.id);
    
    
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    // Found them! Send their details back
    res.json(client);
  } catch (err) {
   
    res.status(500).json({ error: 'Failed to fetch client' });
  }
};

// Create a new client 
exports.createClient = async (req, res) => {
  // Get the important details from the request
  const { first_name, last_name, email, phone_number } = req.body;

  // Make sure we have the bare minimum info we need
  if (!first_name || !last_name || !email) {
    return res.status(400).json({ 
      error: 'First name, last name, and email are required' 
    });
  }

  try {
    // Tell the database to create this new client
    const newClient = await Client.createClient(req.body);
    
    // Success! Send back the new client with a "created" status
    res.status(201).json(newClient);
  } catch (err) {
    // Special case: if email already exists in our system
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'Email already exists' });
    } else {
      // Some other unexpected error occurred
      res.status(500).json({ error: 'Failed to create client' });
    }
  }
};

// Update a client's info 
exports.updateClient = async (req, res) => {
  try {
    // Try to update the client with the given ID and new data
    const updated = await Client.updateClient(req.params.id, req.body);
    
    // If we didn't find the client to update, say so
    if (!updated) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    // Success! Let them know it worked
    res.json({ message: 'Client updated successfully' });
  } catch (err) {
    // Something went wrong during the update
    res.status(500).json({ error: 'Failed to update client' });
  }
};

// Delete a client 
exports.deleteClient = async (req, res) => {
  try {
    // Try to delete the client with the given ID
    const deleted = await Client.deleteClient(req.params.id);
    
    // If we didn't find the client to delete, say so
    if (!deleted) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    // Success! They've been removed
    res.json({ message: 'Client deleted successfully' });
  } catch (err) {
    // Something went wrong during deletion
    res.status(500).json({ error: 'Failed to delete client' });
  }
};