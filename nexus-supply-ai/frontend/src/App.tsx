import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/intelligence" element={<div className="p-8"><h2>Intelligence Module</h2><p className="mt-4">Analysis of regional patterns and data ingestion.</p></div>} />
            <Route path="/cognitive" element={<div className="p-8"><h2>Cognitive Module</h2><p className="mt-4">Demand prediction and behavioral models.</p></div>} />
            <Route path="/simulation" element={<div className="p-8"><h2>Simulation Module</h2><p className="mt-4">Future timeline scenarios.</p></div>} />
            <Route path="/execution" element={<div className="p-8"><h2>Execution Module</h2><p className="mt-4">Semi-autonomous actions and ERP integration.</p></div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
