import React, { useState } from "react";
import "./Search.css";

function Search() {
  const [query, setQuery] = useState("");

  const handleInputChange = (event) => {
    const value = event.target.value;
    setQuery(value);
  };

  return (
    <div className="search-container">
      <h3>Live Search Preview</h3>
      
      <input 
        type="text" 
        placeholder="Type something to search..." 
        value={query} 
        onChange={handleInputChange} 
        className="search-input"
      />

      <div className="preview-box">
        <p className="label-small">Searching for:</p>
        <h2 className="uppercase-label">
          {query.toUpperCase() || "..."}
        </h2>
      </div>

      {query.length > 0 && (
        <button className="clear-btn" onClick={() => setQuery("")}>
          Clear Search
        </button>
      )}
    </div>
  );
}

export default Search;