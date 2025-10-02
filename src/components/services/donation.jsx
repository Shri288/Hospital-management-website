import React, { useState } from 'react';
import './donation.css';
import { Link } from 'react-router-dom';


const DonationPage = () => {
  const [donationType, setDonationType] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [organType, setOrganType] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name && contact && (organType || bloodGroup)) {
      if (donationType === 'organ' && organType) {
        setMessage('Thank you for registering as an organ donor!');
      } else if (donationType === 'blood' && bloodGroup) {
        setMessage('Thank you for registering as a blood donor!');
      }
    } else {
      setMessage('Please fill all fields.');
    }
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
              </ul>
            </nav>
          </header>
    <div className="donation-form">
      <h1>Donation Registration</h1>

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Donation Type:</label>
          <select
            value={donationType}
            onChange={(e) => setDonationType(e.target.value)}
            required
          >
            <option value="">Select Donation Type</option>
            <option value="organ">Organ Donation</option>
            <option value="blood">Blood Donation</option>
          </select>
        </div>

        {donationType && (
          <>
            <div>
              <label>Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label>Contact Number:</label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Your contact number"
                required
              />
            </div>
          </>
        )}

        {donationType === 'organ' && (
          <div>
            <label>Organ Type:</label>
            <select
              value={organType}
              onChange={(e) => setOrganType(e.target.value)}
              required
            >
              <option value="">Select Organ</option>
              <option value="Kidney">Kidney</option>
              <option value="Liver">Liver</option>
              <option value="Heart">Heart</option>
              <option value="Lungs">Lungs</option>
              <option value="Cornea">Cornea</option>
            </select>
          </div>
        )}

        {donationType === 'blood' && (
          <div>
            <label>Blood Group:</label>
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              required
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="B+">B+</option>
              <option value="O+">O+</option>
              <option value="AB+">AB+</option>
              <option value="A-">A-</option>
              <option value="B-">B-</option>
              <option value="O-">O-</option>
              <option value="AB-">AB-</option>
            </select>
          </div>
        )}

        <button type="submit">Register</button>
      </form>
    </div>
    </div>
  );
};

export default DonationPage;
