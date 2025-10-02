import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './insurance.css';

const InsurancePage = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const navigate = useNavigate(); // Use navigate to redirect

  const insurancePackages = [
    {
      id: 1,
      name: "Health Insurance",
      coverage: "Covers hospitalization, medical tests, emergency care, and surgeries.",
      premium: "₹10,000/year",
      applyDetails: "To apply, fill out the health insurance form and submit it with your medical records."
    },
    {
      id: 2,
      name: "Life Insurance",
      coverage: "Provides coverage in case of accidental death or natural death.",
      premium: "₹15,000/year",
      applyDetails: "To apply, submit your identification documents and nominate beneficiaries."
    },
    {
      id: 3,
      name: "Vehicle Insurance",
      coverage: "Covers damages caused to your vehicle and third-party liabilities.",
      premium: "₹5,000/year",
      applyDetails: "To apply, provide vehicle registration details and your driving license."
    }
  ];

  const handlePackageSelect = (packageId) => {
    const selected = insurancePackages.find(pkg => pkg.id === packageId);
    setSelectedPackage(selected);
  };

  // Function to navigate to Apply Insurance page
  const handleApplyNow = () => {
    navigate('/insuranceapply'); // Redirects to Insurance Apply Page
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

      <div className="insurance-page">
        <h1>Insurance Packages</h1>

        <div className="package-list">
          <h2>Select an Insurance Package</h2>
          <ul>
            {insurancePackages.map((pkg) => (
              <li key={pkg.id}>
                <button onClick={() => handlePackageSelect(pkg.id)}>{pkg.name}</button>
              </li>
            ))}
          </ul>
        </div>

        {selectedPackage && (
          <div className="package-details">
            <h3>{selectedPackage.name}</h3>
            <p><strong>Coverage:</strong> {selectedPackage.coverage}</p>
            <p><strong>Premium:</strong> {selectedPackage.premium}</p>
            <h4>How to Apply</h4>
            <p>{selectedPackage.applyDetails}</p>
          </div>
        )}

        <div className="apply-now">
          <h4>Apply for Insurance</h4>
          <p>If you're ready to apply, click below:</p>
          <button onClick={handleApplyNow}>Apply Now</button> {/* Redirect on click */}
        </div>
      </div>
    </div>
  );
};

export default InsurancePage;
