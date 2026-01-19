import React from 'react';
import { LayoutDashboard, Brain, BarChart3, GitGraph, Settings, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          NEXUS SUPPLY AI
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link to="/" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <div className="pt-4 pb-2 text-xs text-slate-500 font-semibold uppercase">Modules</div>

        <Link to="/intelligence" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <BarChart3 size={20} />
          <span>Intelligence</span>
        </Link>

        <Link to="/cognitive" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <Brain size={20} />
          <span>Cognitive</span>
        </Link>

        <Link to="/simulation" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <GitGraph size={20} />
          <span>Simulation</span>
        </Link>

        <Link to="/execution" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <Truck size={20} />
          <span>Execution</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button className="flex items-center space-x-3 p-3 w-full rounded-lg hover:bg-slate-800 transition-colors">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
