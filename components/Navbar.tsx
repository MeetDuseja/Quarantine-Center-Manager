import React from 'react';
import { UserRole } from '../types';
import { LogOut, Home, Activity } from 'lucide-react';

interface NavbarProps {
  role: UserRole;
  onLogout: () => void;
  onHome: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ role, onLogout, onHome }) => {
  const getRoleColor = () => {
    switch (role) {
      case 'NURSE': return 'bg-blue-600';
      case 'DOCTOR': return 'bg-green-600';
      case 'ADMIN': return 'bg-purple-600';
      case 'HEAD_DOCTOR': return 'bg-red-700';
      default: return 'bg-gray-700';
    }
  };

  return (
    <nav className={`${getRoleColor()} text-white shadow-md`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={onHome}>
          <Activity size={24} />
          <span className="font-bold text-lg tracking-wide">Q-Center System</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:block text-sm bg-white/20 px-3 py-1 rounded">
            Logged in as: <span className="font-bold">{role.replace('_', ' ')}</span>
          </div>
          
          <button 
            onClick={onHome}
            className="p-2 hover:bg-white/10 rounded transition"
            title="Dashboard"
          >
            <Home size={20} />
          </button>
          
          <button 
            onClick={onLogout}
            className="flex items-center space-x-1 bg-black/20 hover:bg-black/30 px-3 py-1.5 rounded transition text-sm"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;