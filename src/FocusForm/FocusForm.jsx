import React, { useRef, useEffect } from "react";
import "./FocusForm.css";

function FocusForm() {
  
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []); 

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div className="focus-container">
      <h2>Contact Registration</h2>
      <p className="focus-subtitle">The first field is auto-focused for you!</p>

      <div className="form-group">
        <label>Full Name:</label>
        <input 
          ref={inputRef}  
          type="text" 
          placeholder="Enter your name..." 
          className="focus-input"
        />
      </div>

      <div className="form-group">
        <label>Email Address:</label>
        <input 
          type="email" 
          placeholder="Enter your email..." 
          className="focus-input"
        />
      </div>

      <button onClick={handleClick} className="focus-btn">
        Forgot something? Click to Focus Name
      </button>
    </div>
  );
}

export default FocusForm;