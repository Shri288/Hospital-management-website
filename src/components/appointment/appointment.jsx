import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./appointment.css";
import { Link } from "react-router-dom";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    department: "",
    doctor: "",
  });

  const [submittedData, setSubmittedData] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const location = useLocation();

  // Define doctors by department
  const doctorsByDepartment = {
    Cardiology: ["Dr. Kim Taehyung"],
    Neurology: ["Dr. Kim Namjoon"],
    Orthopedics: ["Dr. Jeon Jungkook", "Dr. Min Yoongi"],
    Pediatrics: ["Dr. Jung Hoseok"],
    Dermatologist: ["Dr. Kim Seokjin"],
    Gynecologist: ["Dr. Park Jimin"],
    General: ["Dr. Kim Taehyung", "Dr. Min Yoongi"],
    Radiologist: ["Dr. Felix"],
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const doctor = params.get("doctor");
    const department = params.get("department");

    if (doctor && department) {
      setFormData((prevState) => ({
        ...prevState,
        doctor: doctor,
        department: department,
      }));
    }

    const speech1 = new SpeechSynthesisUtterance("You're in the appointment page. You can book your appointment here. If you want to book, press 1 to enter your name.");
    window.speechSynthesis.speak(speech1);

    announceStep();
  }, []);

  const announceStep = () => {
    let message = "";
    if (currentStep === 1) {
      message = "Press 1 to enter your name.";
    } else if (currentStep === 2) {
      message = "Press 2 to enter your email.";
    } else if (currentStep === 3) {
      message = "Press 3 to enter your phone number.";
    } else if (currentStep === 4) {
      message = "Press 4 to enter your appointment date.";
    } else if (currentStep === 5) {
      message = "Press 5 to enter your appointment time.";
    }

    const speech = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(speech);
  };

  const handleKeyPress = (event) => {
    if (event.key === currentStep.toString()) {
      activateSpeechInput(currentStep);
    }
  };

  const activateSpeechInput = (step) => {
    if (step === 1) {
      startListening("name");
    } else if (step === 2) {
      startListening("email");
    } else if (step === 3) {
      startListening("phone");
    } else if (step === 4) {
      startListening("date");
    } else if (step === 5) {
      startListening("time");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "name" && value) {
      setCurrentStep(2);
      announceStep();
    } else if (name === "email" && value) {
      setCurrentStep(3);
      announceStep();
    } else if (name === "phone" && value) {
      setCurrentStep(4);
      announceStep();
    } else if (name === "date" && value) {
      setCurrentStep(5);
      announceStep();
    } else if (name === "time" && value) {
      setCurrentStep(1);
    }
  };

  const startListening = (field) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support speech recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      let spokenText = event.results[0][0].transcript.toLowerCase().trim();

      if (field === "email") {
        spokenText = spokenText
          .replace(/\s/g, "")
          .replace(/at/g, "@")
          .replace(/dot/g, ".")
          .replace(/underscore/g, "_");

        if (!spokenText.includes("@") || !spokenText.includes(".")) {
          alert("Invalid email format. Please try again.");
          return;
        }
      }

      setFormData((prevData) => ({ ...prevData, [field]: spokenText }));
    };

    recognition.onerror = (event) => {
      console.error("Speech Recognition Error:", event.error);
    };
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const availableDoctors = doctorsByDepartment[formData.department] || [];

  return (
    <div className="homepage">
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

      <div className="appointment-page">
        <div className="appointment-section">
          <h1>Book Your Appointment</h1>
          <form>
            <div>
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => activateSpeechInput(1)}
              >
                🎤 Speak
              </button>
            </div>

            <div>
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => activateSpeechInput(2)}
              >
                🎤 Speak
              </button>
            </div>

            <div>
              <label htmlFor="phone">Phone Number:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => activateSpeechInput(3)}
              >
                🎤 Speak
              </button>
            </div>

            <div>
              <label htmlFor="date">Appointment Date:</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => activateSpeechInput(4)}
              >
                🎤 Speak
              </button>
            </div>

            <div>
              <label htmlFor="time">Appointment Time:</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                onClick={() => activateSpeechInput(5)}
              >
                🎤 Speak
              </button>
            </div>

            {/* Department and Doctor Fields */}
            <div>
              <label htmlFor="department">Specialist:</label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                {Object.keys(doctorsByDepartment).map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </div>

            {formData.department && (
              <div>
                <label htmlFor="doctor">Doctor:</label>
                <select
                  id="doctor"
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                >
                  <option value="">Select Doctor</option>
                  {availableDoctors.map((doctor) => (
                    <option key={doctor} value={doctor}>
                      {doctor}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button type="submit">Book Appointment</button>
          </form>
        </div>

        <div className="appointment-list">
          <h2>Submitted Appointments</h2>
          <ul>
            {submittedData.map((appointment, index) => (
              <li key={index}>{appointment.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
