import React, { useState } from 'react';
import './adminpanel.css';

const AdminPanel = () => {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Kim Taehung', specialty: 'Cardiologist' },
    { id: 2, name: 'Dr. Kim Namjoon', specialty: 'Neurologist' },
  ]);

  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: '',
  });

  const handleInputChange = (e) => {
    setNewDoctor({ ...newDoctor, [e.target.name]: e.target.value });
  };

  const addDoctor = (e) => {
    e.preventDefault();
    if (newDoctor.name && newDoctor.specialty) {
      setDoctors([...doctors, { id: Date.now(), ...newDoctor }]);
      setNewDoctor({ name: '', specialty: '' });
    }
  };

  const removeDoctor = (id) => {
    setDoctors(doctors.filter((doctor) => doctor.id !== id));
  };

  return (
    <div className="admin-container">
      <div className="admin-panel">
        <h1>Admin Panel</h1>

        {/* Add Doctor Form */}
        <form onSubmit={addDoctor} className="add-doctor-form">
          <input
            type="text"
            name="name"
            value={newDoctor.name}
            onChange={handleInputChange}
            placeholder="Doctor's Name"
            required
          />
          <input
            type="text"
            name="specialty"
            value={newDoctor.specialty}
            onChange={handleInputChange}
            placeholder="Specialty"
            required
          />
          <button type="submit">Add Doctor</button>
        </form>

        {/* Doctors List */}
        <h2>Doctors List</h2>
        <ul className="doctor-list">
          {doctors.map((doctor) => (
            <li key={doctor.id} className="doctor-item">
              <div>
                <p><strong>{doctor.name}</strong></p>
                <p>{doctor.specialty}</p>
              </div>
              <button onClick={() => removeDoctor(doctor.id)} className="remove-btn">Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPanel;
