import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { FaWrench, FaRobot, FaFileUpload, FaSignOutAlt } from 'react-icons/fa';

const Layout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 flex items-center gap-2 text-xl font-bold border-b border-gray-700">
          <FaWrench className="text-blue-500" />
          <span>Mechanic AI</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className="flex items-center gap-2 p-3 rounded hover:bg-gray-800 transition">
            <FaRobot />
            <span>New Chat</span>
          </Link>
           <Link to="/history" className="flex items-center gap-2 p-3 rounded hover:bg-gray-800 transition">
            <FaRobot />
            <span>History</span>
          </Link>
          <Link to="/admin" className="flex items-center gap-2 p-3 rounded hover:bg-gray-800 transition">
            <FaFileUpload />
            <span>Documents</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 transition w-full">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
