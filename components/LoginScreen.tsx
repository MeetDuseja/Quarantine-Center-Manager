import React from 'react';
import { UserRole } from '../types';
import { Stethoscope, ClipboardList, UserCog, Activity } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (role: UserRole) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-600 p-4 rounded-full">
            <Activity size={48} className="text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Quarantine Center</h1>
        <p className="text-gray-600 mt-2">Management System (Student Project)</p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full border border-gray-200">
        <h2 className="text-xl font-semibold mb-6 text-center border-b pb-4">Select Your Role</h2>
        
        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={() => onLogin('NURSE')}
            className="flex items-center p-4 border-2 border-blue-100 hover:border-blue-500 hover:bg-blue-50 rounded-lg transition group"
          >
            <div className="bg-blue-100 p-3 rounded-full mr-4 group-hover:bg-blue-200">
              <ClipboardList className="text-blue-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-800">Nurse</div>
              <div className="text-xs text-gray-500">Record temperatures</div>
            </div>
          </button>

          <button 
            onClick={() => onLogin('DOCTOR')}
            className="flex items-center p-4 border-2 border-green-100 hover:border-green-500 hover:bg-green-50 rounded-lg transition group"
          >
            <div className="bg-green-100 p-3 rounded-full mr-4 group-hover:bg-green-200">
              <Stethoscope className="text-green-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-800">Doctor</div>
              <div className="text-xs text-gray-500">Daily visits & approvals</div>
            </div>
          </button>

          <button 
            onClick={() => onLogin('ADMIN')}
            className="flex items-center p-4 border-2 border-purple-100 hover:border-purple-500 hover:bg-purple-50 rounded-lg transition group"
          >
            <div className="bg-purple-100 p-3 rounded-full mr-4 group-hover:bg-purple-200">
              <UserCog className="text-purple-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-800">Admin</div>
              <div className="text-xs text-gray-500">Manage beds & discharge</div>
            </div>
          </button>

          <button 
            onClick={() => onLogin('HEAD_DOCTOR')}
            className="flex items-center p-4 border-2 border-red-100 hover:border-red-500 hover:bg-red-50 rounded-lg transition group"
          >
            <div className="bg-red-100 p-3 rounded-full mr-4 group-hover:bg-red-200">
              <Activity className="text-red-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-800">Head Doctor</div>
              <div className="text-xs text-gray-500">View analytics</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;