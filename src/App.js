import React from "react";
import UserList from "./UserList";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Hello, World!</h1>
        <UserList />
        <p>Welcome to my first React app deployed on GitHub.</p>
      </header>
    </div>
  );
}

export default App;
