import React from "react";
import Dashboard from "./Dashboard/Dashboard";
import Counter from "./Counter/Counter"; 

function App() {
  return (
    <div className="main-app">
      {/* Exercise 2: State Management */}
      <Counter />
      
      <hr style={{margin: "40px 0", border: "1px solid #eee"}} />

      {/* Exercise 1: Props & Mapping */}
      <Dashboard />
    </div>
  );
}

export default App;