import React from 'react';
import './adminhome.css';
import { Link } from 'react-router-dom';

const AdminHomePage = () => {
  return (
    <div className="admin-home">
      <header className="admin-header">
        <div className="logo">JVK Hospital Admin</div>
        <nav className="admin-nav">
          <ul>
            <li><Link to="/adminhome/adminpanel">admin-panel</Link></li>
            <li><Link to="/adminhome/donation">donation</Link></li>
             <li><Link to="/adminhome/medicalcheckup">Medical-checkup</Link></li>
            <li><Link to="/adminhome/appdisplay">View Appointments</Link></li>
            <li><Link to="/adminhome/admininsuranceapply">Manage Insurance</Link></li>
            <li><Link to="/">Logout</Link></li>
          </ul>
        </nav>
      </header>

      <div className="admin-dashboard">
        <h1>Welcome to the Admin Dashboard</h1>
        <p>Manage your hospital system effectively.</p>

        <div className="overview">
          <div className="overview-card">
            <h3>Appointments</h3>
            <p>View and manage patient appointments.</p>
            <Link to="/appointments" className="button">View Appointments</Link>
          </div>
          <div className="overview-card">
            <h3>Doctors</h3>
            <p>Manage doctor profiles and availability.</p>
            <Link to="/adminhome/adminpanel" className="button">Manage Doctors</Link>
          </div>
          <div className="overview-card">
            <h3>Insurance</h3>
            <p>Manage available insurance packages.</p>
            <Link to="/services/insurance" className="button">Manage Insurance</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHomePage;
