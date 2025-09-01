import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setError('');

    try {
      const response = await axios.post(
        'http://localhost:5000/api/users/login',
        {
          username: formData.username.trim(),
          password: formData.password.trim()
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      // Verify the token exists in response
      if (!response.data.token) {
        throw new Error('No token received from server');
      }

      // Store both token and user data
      //localStorage.setItem('token', `Bearer ${response.data.token}`);
      localStorage.setItem('token', response.data.token);

      localStorage.setItem('user', JSON.stringify(response.data.user));

      // Debug logging
      console.log('Login successful! Token stored:', 
        `${response.data.token.substring(0, 15)}...`);   
      console.log('User data:', response.data.user);

      // Redirect to home
      navigate('/home');

    } catch (err) {
      console.error('Login error:', {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message
      });

      setError(
        err.response?.data?.error || 
        err.message || 
        'Login failed. Please try again.'
      );
      
      // Clear any invalid tokens
      localStorage.removeItem('token');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      
      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError('')}>Clear</button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required
            autoComplete="username"
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="login-button">
          Login
        </button>
      </form>

      <div className="debug-tools">
        <button onClick={() => {
          setFormData({
            username: 'testuser',
            password: 'test1234'
          });
          console.log('Test credentials loaded');
        }}>
          Load Test Credentials
        </button>
      </div>
    </div>
  );
}

export default Login;