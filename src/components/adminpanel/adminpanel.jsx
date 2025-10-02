import React, { useState } from 'react';

const AdminPanel = () => {
  const [doctors, setDoctors] = useState([]); // State to hold the list of doctors
  const [doctorName, setDoctorName] = useState(''); // State for doctor's name input
  const [doctorSpecialty, setDoctorSpecialty] = useState(''); // State for doctor's specialty

  // Function to handle adding a doctor
  const handleAddDoctor = () => {
    if (doctorName && doctorSpecialty) {
      const newDoctor = { name: doctorName, specialty: doctorSpecialty };
      setDoctors([...doctors, newDoctor]);
      setDoctorName('');
      setDoctorSpecialty('');
    } else {
      alert("Please fill out both fields");
    }
  };

  // Function to handle removing a doctor by index
  const handleRemoveDoctor = (index) => {
    const updatedDoctors = doctors.filter((_, i) => i !== index);
    setDoctors(updatedDoctors);
  };

  return (
    <div>
      <h1>Admin Panel - Manage Doctors</h1>

      {/* Form to add a doctor */}
      <div>
        <h3>Add New Doctor</h3>
        <input
          type="text"
          placeholder="Doctor's Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Doctor's Specialty"
          value={doctorSpecialty}
          onChange={(e) => setDoctorSpecialty(e.target.value)}
        />
        <button onClick={handleAddDoctor}>Add Doctor</button>
      </div>

      {/* List of doctors */}
      <div>
        <h3>Doctor List</h3>
        <ul>
          {doctors.length === 0 ? (
            <li>No doctors added yet</li>
          ) : (
            doctors.map((doctor, index) => (
              <li key={index}>
                <span>{doctor.name} - {doctor.specialty}</span>
                <button onClick={() => handleRemoveDoctor(index)}>Remove</button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminPanel;
