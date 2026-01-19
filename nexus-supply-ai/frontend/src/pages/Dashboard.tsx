import React from 'react';

const Dashboard = () => {
  return (
    <div className="p-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Mission Control</h2>
        <p className="text-slate-500">Overview of global supply chain status</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stats Cards */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-500 mb-2">Global Risk Index</h3>
          <div className="text-3xl font-bold text-emerald-500">Low</div>
          <div className="text-xs text-slate-400 mt-1">-2% from yesterday</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-500 mb-2">Active Simulations</h3>
          <div className="text-3xl font-bold text-blue-500">4</div>
          <div className="text-xs text-slate-400 mt-1">2 completed recently</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-500 mb-2">Cognitive Alerts</h3>
          <div className="text-3xl font-bold text-amber-500">12</div>
          <div className="text-xs text-slate-400 mt-1">Requires attention</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-500 mb-2">Autonomous Actions</h3>
          <div className="text-3xl font-bold text-indigo-500">89</div>
          <div className="text-xs text-slate-400 mt-1">Last 24 hours</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-4">Regional Intelligence</h3>
          <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed border-slate-300">
            <span className="text-slate-400">Interactive Map Placeholder</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-4">Demand Forecast</h3>
          <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed border-slate-300">
            <span className="text-slate-400">Chart Placeholder</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
