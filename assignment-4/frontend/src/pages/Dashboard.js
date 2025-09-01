import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css'; // Import the new CSS file

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-header">Therapist App Overview</h2>
      <nav className="dashboard-nav">
        <Link to="/therapists">Therapists</Link>
        <Link to="/clients">Clients</Link>
        <Link to="/sessions">Sessions</Link>
      </nav>
      <div className="dashboard-content">
        <p>Select a section above to manage records.</p>
      </div>
    </div>
  );
}

export default Dashboard;
