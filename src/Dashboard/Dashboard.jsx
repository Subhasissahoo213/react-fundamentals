import React from "react";
import UserProfile from "./UserProfile"; // Sibling file
import './Dashboard.css'; 

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>User Dashboard</h1>
      <div className="user-list">
        <UserProfile username="Pream" age={25} isAdmin={true} />
        <UserProfile username="Satyajeet" age={30} />
        <UserProfile username="Pratyush" age={22} isAdmin={false} />
      </div>
    </div>
  );
}

export default Dashboard;