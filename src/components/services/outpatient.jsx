import React from 'react';
import { Link } from 'react-router-dom';
import './outpatient.css';

const OutpatientServices = () => {
  return (
    <div className="outpatient-services-page">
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
      
      {/* Outpatient Services Section */}
      <div className="outpatient-content">
        <h1>Outpatient Services</h1>
        <p>
          Our outpatient services provide comprehensive medical care without the need for hospitalization.
          Our team of expert doctors ensures quality treatment for all patients.
        </p>
        <h2>Our Outpatient Services Include:</h2>
        <ul>
          <li>General Consultation</li>
          <li>Specialist Visits</li>
          <li>Diagnostic Tests & Imaging</li>
          <li>Physical Therapy</li>
          <li>Vaccinations & Immunizations</li>
        </ul>
        <div className="appointment-section">
          <h3>Need an Appointment?</h3>
          <p>Schedule your visit now:</p>
          <Link to="/appointment">
            <button className="appointment-button">Book Appointment</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OutpatientServices;
