import React, { useState, useEffect } from 'react';

function Therapists() {
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTherapist, setCurrentTherapist] = useState({
    id: null,
    title: '',
    first_name: '',
    last_name: '',
    email: '',
    location: '',
    years_of_practice: 0,
    availability: 'TAKING CLIENTS' // Default value
  });

  // Fetch therapists
  useEffect(() => {
    fetchTherapists();
  }, []);

  const fetchTherapists = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/therapists');
      if (!response.ok) throw new Error('Failed to fetch therapists');
      const data = await response.json();
      setTherapists(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  // CRUD Operations
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/therapists/${id}`, { method: 'DELETE' });
      fetchTherapists(); // Refresh list
    } catch (error) {
      setError('Failed to delete therapist');
    }
  };

  const handleEdit = (therapist) => {
    setIsEditing(true);
    setCurrentTherapist(therapist);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = currentTherapist.id 
      ? `http://localhost:5000/api/therapists/${currentTherapist.id}` 
      : 'http://localhost:5000/api/therapists';
    const method = currentTherapist.id ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentTherapist),
      });
      if (!response.ok) throw new Error('Failed to save therapist');
      fetchTherapists(); // Refresh list
      resetForm();
    } catch (error) {
      setError(error.message);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentTherapist({
      id: null,
      title: '',
      first_name: '',
      last_name: '',
      email: '',
      location: '',
      years_of_practice: 0,
      availability: 'TAKING CLIENTS'
    });
  };

  if (loading) return <div>Loading therapists...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Therapists</h2>
      
      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <select
          value={currentTherapist.title}
          onChange={(e) => setCurrentTherapist({...currentTherapist, title: e.target.value})}
          required
        >
          <option value="">Select Title</option>
          <option value="Dr.">Dr.</option>
          <option value="Mr.">Mr.</option>
          <option value="Ms.">Ms.</option>
        </select>
        <input
          type="text"
          placeholder="First Name"
          value={currentTherapist.first_name}
          onChange={(e) => setCurrentTherapist({...currentTherapist, first_name: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={currentTherapist.last_name}
          onChange={(e) => setCurrentTherapist({...currentTherapist, last_name: e.target.value})}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={currentTherapist.email}
          onChange={(e) => setCurrentTherapist({...currentTherapist, email: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={currentTherapist.location}
          onChange={(e) => setCurrentTherapist({...currentTherapist, location: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Years of Practice"
          value={currentTherapist.years_of_practice}
          onChange={(e) => setCurrentTherapist({...currentTherapist, years_of_practice: e.target.value})}
          min="0"
          required
        />
        <select
          value={currentTherapist.availability}
          onChange={(e) => setCurrentTherapist({...currentTherapist, availability: e.target.value})}
        >
          <option value="TAKING CLIENTS">Taking Clients</option>
          <option value="NOT TAKING CLIENTS">Not Taking Clients</option>
        </select>
        <button type="submit">{isEditing ? 'Update' : 'Add'} Therapist</button>
        {isEditing && <button type="button" onClick={resetForm}>Cancel</button>}
      </form>

      {/* Therapists Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Email</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Location</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Experience</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Availability</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {therapists.map(therapist => (
            <tr key={therapist.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {therapist.title} {therapist.first_name} {therapist.last_name}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{therapist.email}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{therapist.location || 'N/A'}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{therapist.years_of_practice} years</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{therapist.availability}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <button onClick={() => handleEdit(therapist)}>Edit</button>
                <button onClick={() => handleDelete(therapist.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Therapists;