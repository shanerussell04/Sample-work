import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Travel from "./pages/Travel";
import Journey from "./pages/Journey";
import HomePage from "./pages/Homepage";

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log("Token from localStorage:", token);
    if (token) {
      setIsLoggedIn(true);
      navigate('/home', { replace: true });
    } else {
      setIsLoggedIn(false);
    }
  }, [navigate]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('token');
    navigate('/', { replace: true });
  };

  // Function to check authentication status
  const checkAuth = () => {
    const token = localStorage.getItem('token');
    return !!token; // Returns true if token exists, false otherwise
  };

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/home"
        element={checkAuth() ? <HomePage onLogout={handleLogout} /> : <Login onLogin={handleLogin} />}
      />
      <Route
        path="/travel"
        element={checkAuth() ? <Travel /> : <Login onLogin={handleLogin} />}
      />
      <Route
        path="/journey"
        element={checkAuth() ? <Journey /> : <Login onLogin={handleLogin} />}
      />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
