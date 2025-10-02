import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './admininsuranceapply.css';

const ApplyForInsurance = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    insuranceType: '',
    address: '',
    documents: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, documents: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Insurance Application Submitted Successfully!');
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

      {/* Apply for Insurance Section */}
      <div className="apply-insurance-container">
        <h1>Apply for Insurance</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Phone Number:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Insurance Type:</label>
            <select
              name="insuranceType"
              value={formData.insuranceType}
              onChange={handleChange}
              required
            >
              <option value="">Select Insurance Type</option>
              <option value="Health Insurance">Health Insurance</option>
              <option value="Life Insurance">Life Insurance</option>
              <option value="Vehicle Insurance">Vehicle Insurance</option>
            </select>
          </div>

          <div>
            <label>Address:</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Upload Required Documents:</label>
            <input type="file" onChange={handleFileChange} required />
          </div>

          <button type="submit">Submit Application</button>
        </form>
      </div>
    </div>
  );
};

export default ApplyForInsurance;
