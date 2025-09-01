// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Welcome to the Therapist Management System</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
        <Link to="/therapists" style={{ textDecoration: 'none', padding: '10px 20px', background: '#007bff', color: 'white', borderRadius: '4px' }}>
          Therapists
        </Link>
        <Link to="/clients" style={{ textDecoration: 'none', padding: '10px 20px', background: '#28a745', color: 'white', borderRadius: '4px' }}>
          Clients
        </Link>
        <Link to="/sessions" style={{ textDecoration: 'none', padding: '10px 20px', background: '#6c757d', color: 'white', borderRadius: '4px' }}>
          Sessions
        </Link>
      </div>
    </div>
  );
}

export default Home;