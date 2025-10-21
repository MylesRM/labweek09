import React from 'react';
import logo from './logo.svg';
import './App.css';
import StudentInfo from './StudentInfo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <StudentInfo
          studentId="101485291"
          name="Myles Romans Muirhead"
          college="George Brown College, Toronto"
        />
      </header>
    </div>
  );
}

export default App;
