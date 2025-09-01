import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage({onLogout}) {
  const navigate = useNavigate();

  const goToTravelLogs = () => {
    navigate('/travel');
  };
  
  const goToJourneyPlans = () => {
    navigate('/journey');
  };

  return (
    <div className="Homepage">
      <h1>Travel Application</h1>
      <button onClick={goToTravelLogs}>Go to Travel Logs</button>
      <button onClick={goToJourneyPlans}>Go to Journey Plans</button>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default HomePage;
