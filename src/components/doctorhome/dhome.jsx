import React from 'react';
import { Link } from 'react-router-dom';
import './dhome.css';

const DoctorHomePage = () => {
  return (
    <div className="doctor-home">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">JVK Hospital</div>
        <ul className="sidebar-menu">
          <li><Link to="/doctorhome/profile">Profile</Link></li>
          <li><Link to="/doctorhome/appointments">Appointments</Link></li>
          <li><Link to="/doctorhome/patient-history">Patient History</Link></li>
          <li><Link to="/doctorhome/messages">Messages</Link></li>
          <li><Link to="/">Logout</Link></li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header className="header">
          <h1>Welcome, Dr. John Doe</h1>
        </header>
        
        <div className="dashboard">
          <div className="card">
            <h2>Upcoming Appointments</h2>
            <ul>
              <li>Patient 1 - 10:00 AM</li>
              <li>Patient 2 - 11:30 AM</li>
              <li>Patient 3 - 2:00 PM</li>
            </ul>
          </div>
          <div className="card">
            <h2>Recent Messages</h2>
            <p>No new messages.</p>
          </div>
          <div className="card">
            <h2>Patient History</h2>
            <p>Review patient medical history.</p>
            <button className="btn">View Patient History</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorHomePage;
