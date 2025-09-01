import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Journey = () => {
  const [journeys, setJourneys] = useState([]);
  const navigate = useNavigate();

  // Utility function to get the token from localStorage
  const getToken = () => {
    const token = localStorage.getItem('token');
    return token && token.length > 100 ? token : null;  // Ensure token is valid
  };

  useEffect(() => {
    const token = getToken();  // Fetch the token once

    if (!token) {
      navigate('/');  // Redirect to home if no valid token
      return;
    }

    const fetchJourneys = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/journey-plans', {
          headers: {
            'Authorization': `Bearer ${token}`,  // Use the token in the header
            'Content-Type': 'application/json',
          },
        });
        setJourneys(response.data);  // Store the fetched journeys
      } catch (error) {
        console.error('Error fetching journeys:', error);  // Handle errors
      }
    };

    fetchJourneys();
  }, [navigate]);  // Only run this effect once on component mount

  return (
    <div>
      <h1>Journey Plans</h1>
      <ul>
        {journeys.map((journey) => (
          <li key={journey.id}>{journey.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Journey;
