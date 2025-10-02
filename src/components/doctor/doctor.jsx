import React from 'react';
import './doctor.css';
import { Link } from 'react-router-dom';
import hope from '../Assets/hope.jpg';
import jim from '../Assets/jim.jpg';
import jk from '../Assets/jk.jpg';
import rm from '../Assets/rm.jpg';
import suga from '../Assets/suga.jpg';
import tae from '../Assets/tae.jpg';
import whh from '../Assets/whh.jpg';
import felix from '../Assets/felix.jpg';
import lee from '../Assets/lee.jpg';

const doctors = [
  {
    name: 'Dr. Kim Taehung',
    specialty: 'Cardiologist',
    bio: 'Dr. Kim is a leading cardiologist with over 15 years of experience in treating heart diseases.',
    image: tae,
  },
  {
    name: 'Dr. Kim Namjoon',
    specialty: 'Neurologist',
    bio: 'Dr. rm specializes in neurological disorders and has been practicing for 10 years.',
    image: rm,
  },
  {
    name: 'Dr. Jeon Jungkook',
    specialty: 'Orthopedic Surgeon',
    bio: 'Dr. Jeon is renowned for his expertise in joint replacement surgeries.',
    image: jk,
  },
  {
    name: 'Dr. Jung Hoesok',
    specialty: 'Pediatrician',
    bio: 'Dr. Jung is a compassionate pediatrician who has dedicated her career to child healthcare.',
    image: hope,
  },
  {
    name: 'Dr. Kim Seokjin',
    specialty: 'Dermatologist',
    bio: 'Dr. wwh is known for his work in dermatological treatments and skincare.',
    image: whh,
  },
  {
    name: 'Dr. Park Jimin',
    specialty: 'Gynecologist',
    bio: 'Dr. Park has over 12 years of experience in women’s health and gynecology.',
    image: jim,
  },
  {
    name: 'Dr. Min Yoongi',
    specialty: 'General Practitioner',
    bio: 'Dr. Min is a general practitioner with a holistic approach to patient care.',
    image: suga,
  },
  {
    name: 'Dr. Lee jungsuk',
    specialty: 'Anesthesiologist',
    bio: 'Dr. Lee specializes in anesthesia and pain management with over 10 years of experience.',
    image: lee,
  },
  {
    name: 'Dr. felix',
    specialty: 'Radiologist',
    bio: 'Dr. Choi is an expert in diagnostic imaging and radiology.',
    image: felix,
    
  },

  // other doctors...
];

const Doctor = () => {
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

      <div className="doctor-profiles">
        <h1>Meet Our Doctors</h1>
        <div className="profile-list">
          {doctors.map((doctor, index) => (
            <div key={index} className="profile-card">
              <img src={doctor.image} alt={doctor.name} className="doctor-image" />
              <h2>{doctor.name}</h2>
              <p><strong>Specialty:</strong> {doctor.specialty}</p>
              <p>{doctor.bio}</p>
              {/* Send doctor data to appointment page */}
              <Link to={`/appointment?doctor=${doctor.name}&department=${doctor.specialty}`}>
                <button className="book-appointment-button">Book Appointment</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
 
export default Doctor;
