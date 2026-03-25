import React, { useState } from "react";
import "./SecretMessage.css";

function SecretMessage() {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = (event) => {
    setIsVisible(event.target.checked);
  };

  return (
    <div className="secret-container">
      <h2>Top Secret Area</h2>
      
      <label className="checkbox-label">
        <input 
          type="checkbox" 
          checked={isVisible} 
          onChange={handleToggle} 
        />
        Reveal the Secret?
      </label>

      {isVisible ? (
        <div className="message-box visible">
          <p>🔓 THE SECRET CODE IS: <strong>REACT_IS_AWESOME_2024</strong></p>
        </div>
      ) : (
        <div className="message-box hidden">
          <p>🔒 Message is currently locked...</p>
        </div>
      )}
    </div>
  );
}

export default SecretMessage;