import React, { useState } from 'react';
import './phistory.css';

// Mock data for the patient history (in a real application, this data would come from an API)
const patientHistoryData = [
  {
    id: 1,
    date: "2024-01-10",
    doctor: "Dr. Smith",
    diagnosis: "Flu",
    treatment: "Rest, Hydration, Paracetamol",
    notes: "Follow up if symptoms persist.",
  },
  {
    id: 2,
    date: "2024-02-05",
    doctor: "Dr. Johnson",
    diagnosis: "Back Pain",
    treatment: "Physiotherapy, Painkillers",
    notes: "Recommended posture correction exercises.",
  },
  {
    id: 3,
    date: "2024-03-01",
    doctor: "Dr. Lee",
    diagnosis: "High Blood Pressure",
    treatment: "Blood pressure medication, Diet changes",
    notes: "Monitor blood pressure regularly.",
  },
];

const PatientHistoryPage = () => {
  const [history, setHistory] = useState(patientHistoryData);
  const [newRecord, setNewRecord] = useState({
    date: "",
    doctor: "",
    diagnosis: "",
    treatment: "",
    notes: "",
  });
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecord({ ...newRecord, [name]: value });
  };

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (newRecord.date && newRecord.doctor && newRecord.diagnosis) {
      setHistory([...history, { ...newRecord, id: history.length + 1 }]);
      setNewRecord({
        date: "",
        doctor: "",
        diagnosis: "",
        treatment: "",
        notes: "",
      });
      setMessage("New medical record added successfully.");
    } else {
      setMessage("Please fill in all required fields.");
    }
  };

  return (
    <div className="patient-history-page">
      <h1>Patient Medical History</h1>

      <div className="history-list">
        <h2>Past Appointments</h2>
        {history.length > 0 ? (
          <ul>
            {history.map((record) => (
              <li key={record.id}>
                <div>
                  <strong>Date:</strong> {record.date}
                </div>
                <div>
                  <strong>Doctor:</strong> {record.doctor}
                </div>
                <div>
                  <strong>Diagnosis:</strong> {record.diagnosis}
                </div>
                <div>
                  <strong>Treatment:</strong> {record.treatment}
                </div>
                <div>
                  <strong>Notes:</strong> {record.notes}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No records available.</p>
        )}
      </div>

      <div className="add-record">
        <h2>Add New Medical Record</h2>
        <form onSubmit={handleAddRecord}>
          <div>
            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={newRecord.date}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <label>Doctor:</label>
            <input
              type="text"
              name="doctor"
              value={newRecord.doctor}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <label>Diagnosis:</label>
            <input
              type="text"
              name="diagnosis"
              value={newRecord.diagnosis}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <label>Treatment:</label>
            <input
              type="text"
              name="treatment"
              value={newRecord.treatment}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label>Notes:</label>
            <textarea
              name="notes"
              value={newRecord.notes}
              onChange={handleInputChange}
            ></textarea>
          </div>
          <button type="submit">Add Record</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default PatientHistoryPage;
