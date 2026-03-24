import React from "react";
import './UserProfile.css'; 

function UserProfile({ username, age, isAdmin = false }) { 
  return (
    <div className="user-card">
      <h2>{username}</h2>
      <p>Age: {age}</p>
      <p>Status: {isAdmin ? "Administrator" : "Regular User"}</p>
    </div>
  );
}

export default UserProfile;