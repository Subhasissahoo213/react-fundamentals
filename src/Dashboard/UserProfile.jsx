import React from "react";
import './UserProfile.css'; 

function UserProfile({ username, age, isAdmin = false }) { 
  return (
    <div className="user-card">
      <h2>{username}</h2>
      <p>Age: <b>{age}</b></p>
      <div className={`status-label ${isAdmin ? "admin" : "regular"}`}>
        {isAdmin ? "★ Administrator" : "Regular User"}
      </div>
    </div>
  );
}

export default UserProfile;