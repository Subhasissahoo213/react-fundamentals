import React, { useState } from "react";
import "./Counter.css";

function Counter() {
  // State 1: The Number (Counter Exercise)
  const [count, setCount] = useState(0);

  // State 2: Dark Mode toggle (Light Switch Analogy)
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Logic functions
  const increment = () => setCount(count + 1);
  
  const decrement = () => {
    // CHALLENGE: Prevent going below zero
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => setCount(0);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`counter-container ${isDarkMode ? "dark" : "light"}`}>
      <div className="counter-card">
        {/* Light Switch Section */}
        <div className="theme-toggle">
          <span>{isDarkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</span>
          <button className="switch-btn" onClick={toggleTheme}>
            {isDarkMode ? "Switch to Light" : "Switch to Dark"}
          </button>
        </div>

        <h1>Interactive Counter</h1>
        
        {/* The Display */}
        <div className={`count-display ${count === 0 ? "zero" : ""}`}>
          {count}
        </div>

        {/* The Buttons */}
        <div className="button-group">
          <button className="btn inc" onClick={increment}>
            + Increment
          </button>
          
          <button 
            className="btn dec" 
            onClick={decrement}
            disabled={count === 0} 
          >
            - Decrement
          </button>
          
          <button className="btn reset" onClick={reset}>
            Reset
          </button>
        </div>

        {count === 0 && <p className="limit-msg">Minimum limit reached!</p>}
      </div>
    </div>
  );
}

export default Counter;