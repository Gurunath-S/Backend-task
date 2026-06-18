import React, { useState } from 'react';
import StudentPanel from './components/StudentPanel';
import CoursePanel from './components/CoursePanel';
import ApiConsole from './components/ApiConsole';
import './App.css';

// Base backend URL config (Express runs on port 5000)
const BACKEND_URL = 'http://localhost:5000';

function App() {
  const [activeTab, setActiveTab] = useState('students');
  const [logs, setLogs] = useState([]);

  // Network logging utility function
  const logNetwork = (method, endpoint, requestData, responseStatus, responseData) => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = {
      id: Date.now() + Math.random().toString(36).substr(2, 5),
      timestamp,
      method,
      endpoint,
      status: responseStatus,
      requestData,
      responseData,
    };
    
    // Append new log to the state
    setLogs(prevLogs => [...prevLogs, newLog]);
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-container">
          <div className="brand">
            <div className="brand-logo">🎓</div>
            <div>
              <h1>Student Management Hub</h1>
              <p className="subtitle">MERN Stack Pedagogical Project</p>
            </div>
          </div>
          <nav className="tab-navigation">
            <button 
              className={`nav-btn ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              <span className="icon">👥</span> Student Management
            </button>
            <button 
              className={`nav-btn ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              <span className="icon">📚</span> Course Management (Inline)
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'students' ? (
          <StudentPanel backendUrl={BACKEND_URL} logNetwork={logNetwork} />
        ) : (
          <CoursePanel backendUrl={BACKEND_URL} logNetwork={logNetwork} />
        )}
      </main>

      <ApiConsole logs={logs} onClear={clearLogs} />
    </div>
  );
}

export default App;
