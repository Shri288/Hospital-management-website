import React from 'react';
import { Link } from 'react-router-dom';
import './services.css';

const Services = () => {
  return (
    <div className="homepage">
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

      <div className="services-page">
        <h1>Our Medical Services</h1>
        <div className="services-list">
          <div className="service-item">
            <h2>Emergency Care</h2>
            <p>Available 24/7 for critical care services.</p>
            <Link to="/services/emergency" className="service-link">Learn More</Link>
          </div>

          <div className="service-item">
            <h2>Outpatient Services</h2>
            <p>Efficient treatment without the need for hospital stay.</p>
            <Link to="/services/outpatient" className="service-link">Learn More</Link>
          </div>

          <div className="service-item">
            <h2>Surgical Services</h2>
            <p>Advanced surgical procedures with experienced professionals.</p>
            <Link to="/services/surgical" className="service-link">Learn More</Link>
          </div>
          <div className="service-item">
            <h2>Insurance</h2>
            <p>Providing insurence to needed person for there medical expenses.</p>
            <Link to="/services/insurance" className="service-link">Learn More</Link>
          </div>

          <div className="service-item">
            <h2>Medical Check-Up</h2>
            <p>Comprehensive health check-up packages for all age groups.</p>
            <Link to="/services/medical" className="service-link">Learn More</Link>
          </div>

          <div className="service-item">
            <h2>Donation</h2>
            <p>Join our donation drive and help save lives.</p>
            <Link to="/services/donation" className="service-link">Learn More</Link>
             
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
