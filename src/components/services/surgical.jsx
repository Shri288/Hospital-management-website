import React from 'react';
import { Link } from 'react-router-dom';
import './surgical.css';

const SurgicalServices = () => {
  return (
    <div className="surgical-services-page">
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
      
      {/* Surgical Services Section */}
      <div className="surgical-content">
        <h1>Surgical Services</h1>
        <p>
          Our Surgical Services unit provides advanced medical procedures with state-of-the-art equipment 
          and experienced surgeons ensuring patient safety and care.
        </p>
        <h2>Types of Surgeries We Offer:</h2>
        <ul>
          <li>General Surgery</li>
          <li>Cardiac Surgery</li>
          <li>Orthopedic Surgery</li>
          <li>Neurosurgery</li>
          <li>Minimally Invasive Surgery</li>
        </ul>
        <div className="appointment-section">
          <h3>Need a Consultation?</h3>
          <p>Book an appointment with our top surgeons.</p>
          <Link to="/appointment">
            <button className="appointment-button">Book Appointment</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SurgicalServices;
