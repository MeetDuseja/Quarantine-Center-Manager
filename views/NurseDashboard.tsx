import React from 'react';
import { Patient } from '../types';
import { Thermometer, CheckCircle, XCircle } from 'lucide-react';

interface NurseDashboardProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
}

const NurseDashboard: React.FC<NurseDashboardProps> = ({ patients, onSelectPatient }) => {
  const today = new Date().toISOString().split('T')[0];

  const activePatients = patients.filter(p => p.status !== 'Discharged' && p.status !== 'Deceased');
  
  const needsTemp = activePatients.filter(p => 
    !p.temperatures.some(t => t.date === today)
  );

  const tempDone = activePatients.filter(p => 
    p.temperatures.some(t => t.date === today)
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-4 border-blue-500 inline-block pb-1">Nurse Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pending List */}
        <div className="bg-white rounded border border-gray-300 shadow-sm">
          <div className="bg-red-100 p-3 border-b border-red-200 flex justify-between items-center">
            <h3 className="font-bold text-red-800 flex items-center">
              <XCircle className="w-5 h-5 mr-2" />
              Temperature Pending ({needsTemp.length})
            </h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {needsTemp.length === 0 ? (
              <li className="p-4 text-gray-500 italic">All caught up!</li>
            ) : (
              needsTemp.map(patient => (
                <li key={patient.id} className="p-4 hover:bg-gray-50 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-gray-800">{patient.name}</div>
                    <div className="text-sm text-gray-500">Bed: {patient.bedNumber}</div>
                  </div>
                  <button 
                    onClick={() => onSelectPatient(patient.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    Add Temp
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Completed List */}
        <div className="bg-white rounded border border-gray-300 shadow-sm">
          <div className="bg-green-100 p-3 border-b border-green-200 flex justify-between items-center">
            <h3 className="font-bold text-green-800 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Temperature Done ({tempDone.length})
            </h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {tempDone.map(patient => {
                const todayTemp = patient.temperatures.find(t => t.date === today);
                return (
                <li key={patient.id} className="p-4 hover:bg-gray-50 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-gray-800">{patient.name}</div>
                    <div className="text-sm text-gray-500">Bed: {patient.bedNumber}</div>
                  </div>
                  <div className="flex items-center text-green-700 font-bold bg-green-50 px-2 py-1 rounded border border-green-200">
                    <Thermometer className="w-4 h-4 mr-1" />
                    {todayTemp?.value}°C
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NurseDashboard;