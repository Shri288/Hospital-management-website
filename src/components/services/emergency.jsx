import React from 'react';
import { Link } from 'react-router-dom';
import './emergency.css';

const EmergencyCare = () => {
  return (
    <div className="emergency-care-page">
      {/* Navigation Bar */}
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
      
      {/* Emergency Care Section */}
      <div className="emergency-content">
        <h1>Emergency Care</h1>
        <p>
          Our Emergency Care unit operates 24/7 to provide immediate medical assistance.
          We have specialized doctors and advanced medical equipment to handle all emergencies efficiently.
        </p>
        <h2>Our Emergency Services Include:</h2>
        <ul>
          <li>24/7 Ambulance Service</li>
          <li>Critical Care Unit (ICU)</li>
          <li>Trauma & Accident Care</li>
          <li>Cardiac Emergency Response</li>
          <li>Immediate Surgery Assistance</li>
        </ul>
        <div className="contact-section">
          <h3>Need Immediate Help?</h3>
          <p>Call us now at: <strong>+123-456-7890</strong></p>
          <Link to="/contactus">
            <button className="emergency-button">Contact Us</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EmergencyCare;
