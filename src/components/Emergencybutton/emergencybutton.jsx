import React from "react";
import "./emergencybutton.css"; // Import CSS for styling

const EmergencyButton = () => {
  const handleEmergencyClick = () => {
    window.location.href = "tel:8939691598"; // Calls the emergency number
  };

  return (
    <button className="emergency-button" onClick={handleEmergencyClick}>
       📞
    </button>
  );
};

export default EmergencyButton;
