import React from 'react'
import { useLocation } from 'react-router-dom'
import "./Home.css";

const Home = () => {
  const location = useLocation();
  const email = location.state?.email || "No Email Provided";

  return (
    <div className="home-container">
      <h1>Welcome to the Home Page</h1>
      <h2>{email}</h2>
    </div>
  );
};

export default Home;
