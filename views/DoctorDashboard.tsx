import React from 'react';
import { Patient } from '../types';
import { User, ClipboardCheck, ArrowRight } from 'lucide-react';

interface DoctorDashboardProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ patients, onSelectPatient }) => {
  const today = new Date().toISOString().split('T')[0];
  const activePatients = patients.filter(p => p.status !== 'Discharged' && p.status !== 'Deceased');

  const needsVisit = activePatients.filter(p => 
    !p.visits.some(v => v.date === today) && p.status === 'Active'
  );

  const readyForReview = activePatients.filter(p => 
    p.status === 'ReadyForDoctorApproval'
  );

  const waitingForAdmin = activePatients.filter(p => 
    p.status === 'ReadyForAdminConfirm'
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-4 border-green-500 inline-block pb-1">Doctor Dashboard</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Needs Visit */}
        <div className="bg-white rounded border border-gray-300 shadow-sm">
          <div className="bg-orange-100 p-3 border-b border-orange-200">
            <h3 className="font-bold text-orange-800 flex items-center">
              <User className="w-5 h-5 mr-2" />
              Visits Needed ({needsVisit.length})
            </h3>
          </div>
          <ul className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
            {needsVisit.length === 0 ? <li className="p-4 text-gray-500">No pending visits.</li> : 
             needsVisit.map(p => {
               const hasTemp = p.temperatures.some(t => t.date === today);
               return (
                <li key={p.id} className="p-4 hover:bg-gray-50 flex justify-between items-center group cursor-pointer" onClick={() => onSelectPatient(p.id)}>
                  <div>
                    <div className="font-bold">{p.name}</div>
                    <div className="text-xs text-gray-500">Bed: {p.bedNumber} | Fever Free: {p.feverFreeDays} days</div>
                    {!hasTemp && <span className="text-xs text-red-500 font-semibold">Temperature not recorded yet</span>}
                  </div>
                  <ArrowRight className="text-gray-300 group-hover:text-gray-600" />
                </li>
               );
             })}
          </ul>
        </div>

        {/* Ready for Discharge Approval */}
        <div className="bg-white rounded border border-gray-300 shadow-sm">
          <div className="bg-blue-100 p-3 border-b border-blue-200">
            <h3 className="font-bold text-blue-800 flex items-center">
              <ClipboardCheck className="w-5 h-5 mr-2" />
              Review for Discharge ({readyForReview.length})
            </h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {readyForReview.length === 0 ? <li className="p-4 text-gray-500">No patients ready.</li> :
             readyForReview.map(p => (
              <li key={p.id} className="p-4 hover:bg-gray-50 flex justify-between items-center group cursor-pointer" onClick={() => onSelectPatient(p.id)}>
                 <div>
                    <div className="font-bold">{p.name}</div>
                    <div className="text-xs text-green-600 font-bold">Passed 3-day fever check</div>
                  </div>
                  <button className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Review</button>
              </li>
             ))}
          </ul>
        </div>

        {/* Waiting Admin */}
        <div className="bg-white rounded border border-gray-300 shadow-sm opacity-75">
            <div className="bg-gray-100 p-3 border-b border-gray-200">
                <h3 className="font-bold text-gray-600">Pending Admin Confirmation</h3>
            </div>
            <ul className="divide-y divide-gray-100">
                 {waitingForAdmin.map(p => (
                     <li key={p.id} className="p-4 text-sm text-gray-500">
                         {p.name} (Bed {p.bedNumber})
                     </li>
                 ))}
                 {waitingForAdmin.length === 0 && <li className="p-4 text-gray-400 italic">None</li>}
            </ul>
        </div>

      </div>
    </div>
  );
};

export default DoctorDashboard;