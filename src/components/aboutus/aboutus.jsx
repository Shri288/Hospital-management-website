import React from 'react';
import './aboutus.css';
import { Link } from 'react-router-dom';

const Aboutus = () => {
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
    <div className="about-page">
      <h1>About JVK HOSPITAL</h1>
      <p>
        At JVK Hospital, we are dedicated to providing high-quality healthcare services to our community. 
        Established in [1997], we have a long history of excellence in patient care and medical innovation.
      </p>
      <h2>OUR MISSION</h2>
      <p>
        Our mission is to serve people with compassion, professionalism, and the highest standards of care. 
        We strive to improve the health and well-being of our patients and their families.
      </p>
      <h2>Our Values</h2>
      <ul>
        <li>Compassion</li>
        <li>Integrity</li>
        <li>Excellence</li>
        <li>Innovation</li>
        <li>Teamwork</li>
      </ul>
      <h2>Meet Our Team</h2>
      <p>
        Our team is made up of highly skilled professionals who are committed to providing the best 
        possible care. From our doctors and nurses to our administrative staff, everyone plays a 
        vital role in ensuring a positive experience for our patients.
      </p>
    </div>
    </div>
  );
};

export default Aboutus;