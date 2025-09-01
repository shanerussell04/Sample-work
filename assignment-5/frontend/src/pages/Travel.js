import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Travel() {
  const [logs, setLogs] = useState([]);
  const [newLog, setNewLog] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    tags: []
  });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  // Get token from local storage
  const getAuthToken = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/'); // Redirect to login if no token
    }
    return token;
  };

  // Fetch all travel logs
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const token = getAuthToken(); // Retrieve token
        const response = await axios.get('http://localhost:5000/api/travel-logs', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLogs(response.data);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate('/'); // Redirect to login if token is expired or invalid
        }
        console.error('Error fetching logs:', error);
      }
    };
    fetchLogs();
  }, [navigate]);

  // Handle CRUD operations
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = getAuthToken(); // Retrieve token
      const response = await axios.post(
        'http://localhost:5000/api/travel-logs',
        newLog,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      setLogs([...logs, { ...newLog, id: response.data.id }]);
      setNewLog({ title: '', description: '', start_date: '', end_date: '', tags: [] });
    } catch (error) {
      console.error('Error creating log:', error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = getAuthToken(); // Retrieve token
      await axios.put(
        `http://localhost:5000/api/travel-logs/${editingId}`,
        newLog,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      setLogs(logs.map(log =>
        log.id === editingId ? { ...newLog, id: editingId } : log
      ));
      setEditingId(null);
      setNewLog({ title: '', description: '', start_date: '', end_date: '', tags: [] });
    } catch (error) {
      console.error('Error updating log:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = getAuthToken(); // Retrieve token
      await axios.delete(`http://localhost:5000/api/travel-logs/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLogs(logs.filter(log => log.id !== id));
    } catch (error) {
      console.error('Error deleting log:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLog({ ...newLog, [name]: value });
  };

  const handleTagChange = (e) => {
    const tags = e.target.value.split(',').map(tag => tag.trim());
    setNewLog({ ...newLog, tags });
  };

  return (
    <div className="travel-logs-container">
      <h2>Travel Logs</h2>

      {/* Form for Creating/Editing Logs */}
      <form onSubmit={editingId ? handleUpdate : handleCreate} className="log-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={newLog.title}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={newLog.description}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            name="start_date"
            value={newLog.start_date}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>End Date</label>
          <input
            type="date"
            name="end_date"
            value={newLog.end_date}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Tags (comma-separated)</label>
          <input
            type="text"
            name="tags"
            value={newLog.tags.join(', ')}
            onChange={handleTagChange}
          />
        </div>
        <button type="submit" className="submit-button">
          {editingId ? 'Update Log' : 'Create Log'}
        </button>
        {editingId && (
          <button type="button" onClick={() => {
            setEditingId(null);
            setNewLog({
              title: '',
              description: '',
              start_date: '',
              end_date: '',
              tags: []
            });
          }}>
            Cancel
          </button>
        )}
      </form>

      {/* Logs List */}
      <div className="logs-list">
        {logs.map(log => (
          <div key={log.id} className="log-card">
            <h3>{log.title}</h3>
            <p>{log.description}</p>
            <p>
              Dates: {new Date(log.start_date).toLocaleDateString()} -{' '}
              {new Date(log.end_date).toLocaleDateString()}
            </p>
            <div className="tags">
              {log.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="log-actions">
              <button
                onClick={() => {
                  setEditingId(log.id);
                  setNewLog({
                    title: log.title,
                    description: log.description,
                    start_date: log.start_date,
                    end_date: log.end_date,
                    tags: log.tags
                  });
                }}
              >
                Edit
              </button>
              <button onClick={() => handleDelete(log.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Travel;
