// Import database connection configuration
const db = require('../config/db');

module.exports = {
  // Retrieves all client records from the database
  getAllClients: async () => {
    // Executes SQL query to select all clients
    const [clients] = await db.query('SELECT * FROM clients');
    // Returns array of client objects
    return clients;
  },

  // Retrieves a single client by ID
  getClientById: async (id) => {
    // Executes parameterized query to find client by ID
    const [client] = await db.query('SELECT * FROM clients WHERE id = ?', [id]);
    // Returns the first matching client object or undefined
    return client[0];
  },

  // Creates a new client record in the database
  createClient: async (clientData) => {
    // Executes INSERT query with client data parameters
    const [result] = await db.query(
      `INSERT INTO clients 
       (first_name, last_name, email, phone_number, regularity) 
       VALUES (?, ?, ?, ?, ?)`,
      [
        clientData.first_name,
        clientData.last_name,
        clientData.email,
        clientData.phone_number,
        clientData.regularity // Expected values: 'WEEKLY' or 'MONTHLY'
      ]
    );
    // Returns new client object with generated ID
    return { id: result.insertId, ...clientData };
  },

  // Updates an existing client record
  updateClient: async (id, clientData) => {
    // Executes UPDATE query with new client data
    const [result] = await db.query(
      `UPDATE clients SET 
       first_name = ?, last_name = ?, email = ?, phone_number = ?, regularity = ?
       WHERE id = ?`,
      [
        clientData.first_name,
        clientData.last_name,
        clientData.email,
        clientData.phone_number,
        clientData.regularity, // Expected values: 'WEEKLY' or 'MONTHLY'
        id
      ]
    );
    // Returns boolean indicating if update was successful
    return result.affectedRows > 0;
  },

  // Deletes a client record from the database
  deleteClient: async (id) => {
    // Executes DELETE query for specified client ID
    const [result] = await db.query('DELETE FROM clients WHERE id = ?', [id]);
    // Returns boolean indicating if deletion was successful
    return result.affectedRows > 0;
  }
};