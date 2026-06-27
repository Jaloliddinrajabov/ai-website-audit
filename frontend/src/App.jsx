import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [auditData, setAuditData] = useState(null);

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home setAuditData={setAuditData} />} />
          <Route path="/dashboard" element={<Dashboard auditData={auditData} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
