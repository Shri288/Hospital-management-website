import React, { useState } from 'react';
import './contactus.css';
import { Link } from 'react-router-dom';

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., send to an API)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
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
          <li><Link to="/appointment">Appoinment</Link></li>
          <li><Link to="/doctor">Doctors</Link></li>
          <li><Link to="/aboutas">About Us</Link></li>
          <li><Link to="/contactus">Contact</Link></li>
              </ul>
      </nav>
    </header>
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>If you have any questions, feel free to reach out to us through the form below or by using the contact information provided.</p>
      
      <h2>Contact Information</h2>
      <p>Email: JVK@hospital.com</p>
      <p>Phone: 12 49 18 13 301</p>
      <p>Address: 1941, Rap Shreak King Hope Street, Korea, RJSH CITY</p>
      
      <h2>Send Us a Message</h2>
      <form onSubmit={handleSubmit}>
        <div>
          
        <label htmlFor="name">NAME:</label>
        <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div>
          <label htmlFor="email">EMAIL:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div>
          <label htmlFor="message">MESSAGE:</label>
          <textarea 
            id="message" 
            name="message" 
            value={formData.message} 
            onChange={handleChange} 
            required 
          />
        </div>
        <button type="submit">Send Message</button>
      </form>
    </div>
    </div>
  );
};

export default Contactus;