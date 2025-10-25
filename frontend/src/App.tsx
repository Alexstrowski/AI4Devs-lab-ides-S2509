import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles.css';
import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-candidate" element={<AddCandidate />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
