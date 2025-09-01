import React, { useState, useEffect } from 'react';

function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSession, setCurrentSession] = useState({
    id: null,
    therapist_id: '',
    client_id: '',
    session_date: '',
    length: 30, // Default duration
    notes: ''
  });

  // Fetch all data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sessionsRes, therapistsRes, clientsRes] = await Promise.all([
          fetch('http://localhost:5000/api/sessions'),
          fetch('http://localhost:5000/api/therapists'),
          fetch('http://localhost:5000/api/clients')
        ]);

        if (!sessionsRes.ok || !therapistsRes.ok || !clientsRes.ok) {
          throw new Error('Failed to fetch data');
        }

        const [sessionsData, therapistsData, clientsData] = await Promise.all([
          sessionsRes.json(),
          therapistsRes.json(),
          clientsRes.json()
        ]);

        setSessions(sessionsData);
        setTherapists(therapistsData);
        setClients(clientsData);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // CRUD Operations
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/sessions/${id}`, { method: 'DELETE' });
      setSessions(sessions.filter(session => session.id !== id));
    } catch (error) {
      setError('Failed to delete session');
    }
  };

  const handleEdit = (session) => {
    setIsEditing(true);
    setCurrentSession(session);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = currentSession.id 
      ? `http://localhost:5000/api/sessions/${currentSession.id}` 
      : 'http://localhost:5000/api/sessions';
    const method = currentSession.id ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentSession),
      });
      if (!response.ok) throw new Error('Failed to save session');
      
      const updatedSession = await response.json();
      if (currentSession.id) {
        setSessions(sessions.map(s => s.id === updatedSession.id ? updatedSession : s));
      } else {
        setSessions([...sessions, updatedSession]);
      }
      resetForm();
    } catch (error) {
      setError(error.message);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentSession({
      id: null,
      therapist_id: '',
      client_id: '',
      session_date: '',
      length: 30,
      notes: ''
    });
  };

  // Helper to get names from IDs
  const getTherapistName = (id) => {
    const therapist = therapists.find(t => t.id === id);
    return therapist ? `${therapist.title} ${therapist.first_name} ${therapist.last_name}` : 'Unknown';
  };

  const getClientName = (id) => {
    const client = clients.find(c => c.id === id);
    return client ? `${client.first_name} ${client.last_name}` : 'Unknown';
  };

  if (loading) return <div>Loading sessions...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Sessions</h2>
      
      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <select
          value={currentSession.therapist_id}
          onChange={(e) => setCurrentSession({...currentSession, therapist_id: e.target.value})}
          required
        >
          <option value="">Select Therapist</option>
          {therapists.map(therapist => (
            <option key={therapist.id} value={therapist.id}>
              {therapist.title} {therapist.first_name} {therapist.last_name}
            </option>
          ))}
        </select>

        <select
          value={currentSession.client_id}
          onChange={(e) => setCurrentSession({...currentSession, client_id: e.target.value})}
          required
        >
          <option value="">Select Client</option>
          {clients.map(client => (
            <option key={client.id} value={client.id}>
              {client.first_name} {client.last_name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={currentSession.session_date}
          onChange={(e) => setCurrentSession({...currentSession, session_date: e.target.value})}
          required
        />

        <input
          type="number"
          min="15"
          step="15"
          value={currentSession.length}
          onChange={(e) => setCurrentSession({...currentSession, length: e.target.value})}
          placeholder="Duration (mins)"
          required
        />

        <textarea
          value={currentSession.notes}
          onChange={(e) => setCurrentSession({...currentSession, notes: e.target.value})}
          placeholder="Session notes"
          style={{ width: '100%', minHeight: '60px' }}
        />

        <button type="submit">{isEditing ? 'Update' : 'Add'} Session</button>
        {isEditing && <button type="button" onClick={resetForm}>Cancel</button>}
      </form>

      {/* Sessions Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Therapist</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Client</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Date</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Duration</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Notes</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map(session => (
            <tr key={session.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {getTherapistName(session.therapist_id)}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {getClientName(session.client_id)}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {new Date(session.session_date).toLocaleDateString()}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {session.length} mins
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {session.notes || '—'}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <button onClick={() => handleEdit(session)}>Edit</button>
                <button onClick={() => handleDelete(session.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Sessions;