import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './profile.css';
import suga from '../Assets/suga.jpg'; // Add a default profile image if you don't have one

const Doctor = () => {
  const location = useLocation();
  const userName = location.state?.userName || "Guest"; // Fallback to 'Guest' if no name is passed

  const defaultProfileInfo = {
    name: "Dr. Min yoongi",
    specialty: "General Practitioner",
    bio: "Dr. Min is an experienced general practitioner who provides high-quality healthcare to patients of all ages.",
    image: suga,
  };

  return (
    <div className="doctor-page">
      <header className="navbar">
        <div className="logo">JVK Hospital</div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/appointment">Appointment</Link></li>
            <li><Link to="/doctor">Doctors</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
            <li><Link to="/contactus">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <div className="doctor-container">
        <h1>Welcome, {userName}!</h1>

        <div className="profile-card">
          <img src={defaultProfileInfo.image} alt={defaultProfileInfo.name} className="doctor-image" />
          <h2>{defaultProfileInfo.name}</h2>
          <p><strong>Specialty:</strong> {defaultProfileInfo.specialty}</p>
          <p>{defaultProfileInfo.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default Doctor;
