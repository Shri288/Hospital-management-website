import React from 'react';
import './home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  // Function to handle click on specialty cards
  const handleSpecialtyClick = (specialty) => {
    alert(`You clicked on ${specialty}. More details about this specialty will be available soon!`);
  };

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
            <li><Link to="/patientlogin" className="login-button">Login</Link></li>
            <li><Link to="/signup" className="signup-button">Signup</Link></li>

          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to JVK Hospital</h1>
          <h2>Providing Comprehensive Healthcare Solutions</h2>
          <Link to="/services" className="cta-button">Explore Services</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="service-card">
            <h3>Emergency Care</h3>
            <p>Available 24/7 with world-class emergency services.</p>
          </div>
          <div className="service-card">
            <h3>Outpatient Services</h3>
            <p>Comprehensive care for patients with minimal hospital stays.</p>
          </div>
          <div className="service-card">
            <h3>Surgical Services</h3>
            <p>State-of-the-art surgical procedures and post-operative care.</p>
          </div>
        </div>
      </section>

      {/* Specialist Section */}
      <section className="specialist-section">
        <h2>Specialist</h2>
        <div className="specialist-cards">
          <div className="specialist-card" onClick={() => handleSpecialtyClick('CARDIOLOGY')}>
            <h3>CARDIOLOGY</h3>
          </div>
          <div className="specialist-card" onClick={() => handleSpecialtyClick('NEUROLOGY')}>
            <h3>NEUROLOGY</h3>
          </div>
          <div className="specialist-card" onClick={() => handleSpecialtyClick('ORTHOPEDICS')}>
            <h3>ORTHOPEDICS</h3>
          </div>
          <div className="specialist-card" onClick={() => handleSpecialtyClick('GASTROLOGY')}>
            <h3>GASTROLOGY</h3>
          </div>
          <div className="specialist-card" onClick={() => handleSpecialtyClick('DERMATOLOGY')}>
            <h3>DERMATOLOGY</h3>
          </div>
          <div className="specialist-card" onClick={() => handleSpecialtyClick('PEDIATRICS')}>
            <h3>PEDIATRICS</h3>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="contact-info">
            <h3>Contact Us</h3>
            <address>
              1941, Rap Shreak King Hope Street, Korea, RJSH City<br />
              Phone: 12 49 18 13 301<br />
              Email: <a href="mailto:JVK@hospital.com">JVK@hospital.com</a>
            </address>
          </div>
          <div className="quick-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/services">SERVICES</Link></li>
              <li><Link to="/services">APPOINTMENT</Link></li>
              <li><Link to="/doctor">DOCTORS</Link></li>
              <li><Link to="/aboutas">ABOUT US</Link></li>
              <li><Link to="/contactus">CONTACT</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 JVK Hospital. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
