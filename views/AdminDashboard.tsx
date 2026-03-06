import React from 'react';
import { Patient } from '../types';
import { Bed, UserCheck, AlertCircle } from 'lucide-react';

interface AdminDashboardProps {
  patients: Patient[];
  totalBeds: number;
  occupiedBeds: number;
  onSelectPatient: (id: string) => void;
  onUpdate: (patient: Patient) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ patients, totalBeds, occupiedBeds, onSelectPatient, onUpdate }) => {
  const readyForDischarge = patients.filter(p => p.status === 'ReadyForAdminConfirm');

  const handleConfirmDischarge = (patient: Patient, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Confirm discharge for ${patient.name}? This will free up Bed ${patient.bedNumber}.`)) {
        onUpdate({
            ...patient,
            status: 'Discharged'
        });
    }
  };

  const occupancyRate = (occupiedBeds / totalBeds) * 100;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-4 border-purple-500 inline-block pb-1">Admin Dashboard</h2>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded border border-gray-300 shadow-sm flex items-center">
            <div className="bg-purple-100 p-4 rounded-full mr-4">
                <Bed className="text-purple-600 w-8 h-8" />
            </div>
            <div>
                <div className="text-sm text-gray-500 uppercase font-bold">Occupancy</div>
                <div className="text-3xl font-bold text-gray-800">{occupiedBeds} / {totalBeds}</div>
                <div className={`text-xs font-bold ${occupancyRate > 90 ? 'text-red-500' : 'text-green-500'}`}>
                    {occupancyRate.toFixed(1)}% Full
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded border border-gray-300 shadow-sm flex items-center">
            <div className="bg-blue-100 p-4 rounded-full mr-4">
                <AlertCircle className="text-blue-600 w-8 h-8" />
            </div>
            <div>
                <div className="text-sm text-gray-500 uppercase font-bold">Pending Actions</div>
                <div className="text-3xl font-bold text-gray-800">{readyForDischarge.length}</div>
                <div className="text-xs text-gray-400">Discharges waiting confirmation</div>
            </div>
        </div>
      </div>

      {/* Discharge List */}
      <div className="bg-white rounded border border-gray-300 shadow-sm">
        <div className="bg-purple-50 p-4 border-b border-purple-200">
            <h3 className="font-bold text-purple-900 flex items-center">
                <UserCheck className="w-5 h-5 mr-2" />
                Discharge Approvals Needed
            </h3>
        </div>
        <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 border-b border-gray-200 uppercase text-xs text-gray-500">
                <tr>
                    <th className="p-4">Patient Name</th>
                    <th className="p-4">Bed Number</th>
                    <th className="p-4">Admission Date</th>
                    <th className="p-4 text-right">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {readyForDischarge.length === 0 ? (
                    <tr><td colSpan={4} className="p-4 text-center text-gray-500 italic">No pending discharges</td></tr>
                ) : (
                    readyForDischarge.map(p => (
                        <tr key={p.id} className="hover:bg-gray-50">
                            <td className="p-4 font-bold">{p.name}</td>
                            <td className="p-4">{p.bedNumber}</td>
                            <td className="p-4">{p.admissionDate}</td>
                            <td className="p-4 text-right">
                                <button 
                                    onClick={(e) => handleConfirmDischarge(p, e)}
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded shadow-sm text-xs uppercase font-bold tracking-wide"
                                >
                                    Confirm Discharge
                                </button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;