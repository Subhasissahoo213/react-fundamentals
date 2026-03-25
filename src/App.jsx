import React from "react";
import Dashboard from "./Dashboard/Dashboard";
import Counter from "./Counter/Counter"; 
import Search from "./Search/Search";
import SecretMessage from "./Search/SecretMessage/SecretMessage";

function App() {
  return (
    <div className="main-app">

      <SecretMessage />
      <hr style={{margin: "40px 0", border: "1px solid #eee"}} />

      <Search />
      <hr style={{margin: "40px 0", border: "1px solid #eee"}} />
    
      <Counter />
      
      <hr style={{margin: "40px 0", border: "1px solid #eee"}} />


      <Dashboard />
    </div>
  );
}

export default App;