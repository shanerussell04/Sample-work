import React, { useState, useEffect } from 'react';

function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentClient, setCurrentClient] = useState({
    id: null,
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    regularity: 'WEEKLY' // Default value
  });

  // Fetch clients
  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/clients');
      if (!response.ok) throw new Error('Failed to fetch clients');
      const data = await response.json();
      setClients(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  // CRUD Operations
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/clients/${id}`, { method: 'DELETE' });
      fetchClients(); // Refresh list
    } catch (error) {
      setError('Failed to delete client');
    }
  };

  const handleEdit = (client) => {
    setIsEditing(true);
    setCurrentClient(client);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = currentClient.id 
      ? `http://localhost:5000/api/clients/${currentClient.id}` 
      : 'http://localhost:5000/api/clients';
    const method = currentClient.id ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentClient),
      });
      if (!response.ok) throw new Error('Failed to save client');
      fetchClients(); // Refresh list
      resetForm();
    } catch (error) {
      setError(error.message);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentClient({
      id: null,
      first_name: '',
      last_name: '',
      email: '',
      phone_number: '',
      regularity: 'WEEKLY'
    });
  };

  if (loading) return <div>Loading clients...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Clients</h2>
      
      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <input
          type="text"
          placeholder="First Name"
          value={currentClient.first_name}
          onChange={(e) => setCurrentClient({...currentClient, first_name: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={currentClient.last_name}
          onChange={(e) => setCurrentClient({...currentClient, last_name: e.target.value})}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={currentClient.email}
          onChange={(e) => setCurrentClient({...currentClient, email: e.target.value})}
          required
        />
        <input
          type="tel"
          placeholder="Phone"
          value={currentClient.phone_number}
          onChange={(e) => setCurrentClient({...currentClient, phone_number: e.target.value})}
        />
        <select
          value={currentClient.regularity}
          onChange={(e) => setCurrentClient({...currentClient, regularity: e.target.value})}
        >
          <option value="WEEKLY">Weekly</option>
          <option value="MONTHLY">Monthly</option>
        </select>
        <button type="submit">{isEditing ? 'Update' : 'Add'} Client</button>
        {isEditing && <button type="button" onClick={resetForm}>Cancel</button>}
      </form>

      {/* Clients Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Contact</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Regularity</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(client => (
            <tr key={client.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {client.first_name} {client.last_name}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {client.email} | {client.phone_number || 'N/A'}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {client.regularity || 'N/A'}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <button onClick={() => handleEdit(client)}>Edit</button>
                <button onClick={() => handleDelete(client.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Clients;