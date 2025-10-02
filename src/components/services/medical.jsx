import React, { useState } from 'react';
import './medical.css';
import { Link } from 'react-router-dom';


const MedicalCheckupPage = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');

  const medicalPackages = [
    {                      
      id: 1,
      name: "Basic Health Checkup",
      tests: "Includes basic tests like blood pressure, cholesterol, glucose, etc.",
      price: "₹2,000",
      applyDetails: "Book your appointment and visit the clinic to undergo basic health checkup tests."
    },
    {
      id: 2,
      name: "Full Body Checkup",
      tests: "Includes tests for heart, liver, kidney, diabetes, thyroid, and more.",
      price: "₹5,000",
      applyDetails: "Book your appointment and visit the clinic for a comprehensive full-body health checkup."
    },
    {
      id: 3,
      name: "Cardiac Checkup",
      tests: "Includes ECG, stress test, cholesterol, and heart-related tests.",
      price: "₹3,500",
      applyDetails: "Book your appointment and visit the clinic for a thorough cardiac checkup."
    },
    {
      id: 4,
      name: "Diabetes Checkup",
      tests: "Includes blood sugar, insulin, and glucose tolerance tests.",
      price: "₹1,500",
      applyDetails: "Book your appointment and visit the clinic for diabetes checkup and diagnosis."
    }
  ];

  const handlePackageSelect = (packageId) => {
    const selected = medicalPackages.find(pkg => pkg.id === packageId);
    setSelectedPackage(selected);
  };

  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (name && contact) {
      setMessage('Your appointment has been booked successfully.');
    } else {
      setMessage('Please fill all fields to book the appointment.');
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

    <div className="medical-checkup-page">
      <h1>Medical Checkup Packages</h1>

      <div className="package-list">
        <h2>Select a Checkup Package</h2>
        <ul>
          {medicalPackages.map((pkg) => (
            <li key={pkg.id}>
              <button onClick={() => handlePackageSelect(pkg.id)}>{pkg.name}</button>
            </li>
          ))}
        </ul>
      </div>

      {selectedPackage && (
        <div className="package-details">
          <h3>{selectedPackage.name}</h3>
          <p><strong>Tests Included:</strong> {selectedPackage.tests}</p>
          <p><strong>Price:</strong> {selectedPackage.price}</p>
          <h4>How to Apply</h4>
          <p>{selectedPackage.applyDetails}</p>
        </div>
      )}

      {selectedPackage && (
        <div className="appointment-form">
          <h4>Book Your Appointment</h4>
          <form onSubmit={handleBookAppointment}>
            <div>
              <label>Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                required
              />
            </div>
            <div>
              <label>Contact Number:</label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Your Contact Number"
                required
              />
            </div>
            <button type="submit">Book Appointment</button>
          </form>
          {message && <p className="message">{message}</p>}
        </div>
      )}
    </div>
    </div>
  );
};

export default MedicalCheckupPage;
