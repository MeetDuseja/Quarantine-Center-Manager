import React, { useState } from 'react';
import { Patient, UserRole, TemperatureRecord } from '../types';
import { ArrowLeft, Save, PlusCircle, CheckCircle, AlertTriangle } from 'lucide-react';

interface PatientDetailProps {
  patient: Patient;
  role: UserRole;
  onBack: () => void;
  onUpdate: (patient: Patient) => void;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, role, onBack, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'SUMMARY' | 'TEMP' | 'VISITS'>('SUMMARY');
  
  // Form States
  const [tempInput, setTempInput] = useState<string>('');
  const [visitNote, setVisitNote] = useState<string>('');

  const today = new Date().toISOString().split('T')[0];
  const hasTempToday = patient.temperatures.some(t => t.date === today);
  const hasVisitToday = patient.visits.some(v => v.date === today);

  const handleAddTemp = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(tempInput);
    
    if (isNaN(val) || val < 30 || val > 45) {
      alert("Please enter a realistic temperature (30-45°C)");
      return;
    }

    const now = new Date();
    const newTemp: TemperatureRecord = {
        date: today,
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        value: val
    };

    // Logic: If temp < 37.5, increment fever free days. Else reset.
    let newFeverFreeDays = patient.feverFreeDays;
    if (val < 37.5) {
        newFeverFreeDays += 1;
    } else {
        newFeverFreeDays = 0;
    }

    let newStatus = patient.status;
    // Auto-promote status if criteria met
    if (newFeverFreeDays >= 3 && newStatus === 'Active') {
        newStatus = 'ReadyForDoctorApproval';
    } else if (newFeverFreeDays < 3 && newStatus === 'ReadyForDoctorApproval') {
        // Demote if they spiked a fever again
        newStatus = 'Active';
    }

    onUpdate({
        ...patient,
        temperatures: [...patient.temperatures, newTemp],
        feverFreeDays: newFeverFreeDays,
        status: newStatus
    });
    setTempInput('');
    alert("Temperature recorded.");
  };

  const handleAddVisit = (e: React.FormEvent) => {
      e.preventDefault();
      const now = new Date();
      onUpdate({
          ...patient,
          visits: [...patient.visits, {
              date: today,
              time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              doctorName: 'Dr. CurrentUser', // Simplified for prototype
              notes: visitNote || 'Routine check. Stable.'
          }]
      });
      setVisitNote('');
      alert("Visit recorded.");
  };

  const handleApproveDischarge = () => {
      if (confirm("Approve this patient for discharge? Admin will need to confirm.")) {
          onUpdate({
              ...patient,
              status: 'ReadyForAdminConfirm'
          });
      }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-300 min-h-[500px] flex flex-col">
      {/* Header */}
      <div className="bg-gray-100 p-4 border-b border-gray-200 flex justify-between items-center">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-900 flex items-center">
            <ArrowLeft className="mr-1 w-5 h-5" /> Back
        </button>
        <div className="text-right">
            <h1 className="text-2xl font-bold text-gray-800">{patient.name}</h1>
            <div className="text-sm text-gray-500">Bed: {patient.bedNumber} | Age: {patient.age}</div>
        </div>
      </div>

      {/* Status Banner */}
      <div className={`p-2 text-center text-sm font-bold border-b ${
          patient.status === 'Active' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
          patient.status.includes('Ready') ? 'bg-blue-100 text-blue-800 border-blue-200' :
          'bg-gray-100 text-gray-800'
      }`}>
          Status: {patient.status.replace(/([A-Z])/g, ' $1').trim()} 
          {patient.status === 'Active' && ` (${patient.feverFreeDays} days fever-free)`}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button 
            className={`flex-1 p-3 text-sm font-semibold ${activeTab === 'SUMMARY' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('SUMMARY')}
        >
            Action Summary
        </button>
        <button 
            className={`flex-1 p-3 text-sm font-semibold ${activeTab === 'TEMP' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('TEMP')}
        >
            Temperature Log
        </button>
        <button 
            className={`flex-1 p-3 text-sm font-semibold ${activeTab === 'VISITS' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('VISITS')}
        >
            Doctor Notes
        </button>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow">
        
        {/* SUMMARY TAB - ACTIONS */}
        {activeTab === 'SUMMARY' && (
            <div className="space-y-6">
                
                {/* Nurse Section */}
                {(role === 'NURSE' || role === 'ADMIN') && (
                    <div className="border border-blue-200 rounded p-4 bg-blue-50">
                        <h3 className="font-bold text-blue-800 mb-2 border-b border-blue-200 pb-1">Nurse Actions</h3>
                        {hasTempToday ? (
                             <div className="text-green-600 flex items-center bg-white p-3 rounded border border-green-200">
                                <CheckCircle className="mr-2 w-5 h-5"/>
                                Temperature recorded for today ({patient.temperatures[patient.temperatures.length-1].value}°C).
                             </div>
                        ) : (
                            <form onSubmit={handleAddTemp} className="flex items-end gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1">Enter Temp (°C)</label>
                                    <input 
                                        type="number" 
                                        step="0.1" 
                                        className="border border-gray-300 p-2 rounded w-32 focus:outline-none focus:border-blue-500"
                                        placeholder="36.5"
                                        value={tempInput}
                                        onChange={e => setTempInput(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center font-bold text-sm h-[42px]">
                                    <Save className="w-4 h-4 mr-2" /> Save Record
                                </button>
                            </form>
                        )}
                    </div>
                )}

                {/* Doctor Section */}
                {(role === 'DOCTOR' || role === 'ADMIN') && (
                    <div className="border border-green-200 rounded p-4 bg-green-50">
                        <h3 className="font-bold text-green-800 mb-2 border-b border-green-200 pb-1">Doctor Actions</h3>
                        
                        {!hasTempToday ? (
                            <div className="text-red-500 flex items-center text-sm p-2 bg-red-50 border border-red-200 rounded">
                                <AlertTriangle className="mr-2 w-4 h-4"/>
                                Cannot mark visit: Temperature not yet recorded by nurse.
                            </div>
                        ) : hasVisitToday ? (
                            <div className="text-green-600 flex items-center bg-white p-3 rounded border border-green-200 mb-4">
                                <CheckCircle className="mr-2 w-5 h-5"/>
                                Visit completed for today.
                            </div>
                        ) : (
                            <form onSubmit={handleAddVisit} className="mb-4">
                                <div className="mb-2">
                                    <label className="block text-xs font-bold text-gray-700 mb-1">Clinical Notes</label>
                                    <textarea 
                                        className="w-full border border-gray-300 p-2 rounded text-sm focus:outline-none focus:border-green-500"
                                        rows={3}
                                        placeholder="Patient condition update..."
                                        value={visitNote}
                                        onChange={e => setVisitNote(e.target.value)}
                                    />
                                </div>
                                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center font-bold text-sm">
                                    <PlusCircle className="w-4 h-4 mr-2" /> Mark Visit Complete
                                </button>
                            </form>
                        )}

                        {/* Discharge Approval Button */}
                        {patient.status === 'ReadyForDoctorApproval' && (
                             <div className="mt-4 pt-4 border-t border-green-200">
                                <p className="text-sm text-gray-600 mb-2">Patient meets criteria for discharge.</p>
                                <button 
                                    onClick={handleApproveDischarge}
                                    className="w-full bg-green-700 text-white py-3 rounded font-bold hover:bg-green-800 shadow-sm"
                                >
                                    APPROVE DISCHARGE
                                </button>
                             </div>
                        )}
                        {patient.status === 'ReadyForAdminConfirm' && (
                            <div className="mt-4 text-center text-sm text-gray-500 bg-gray-100 p-2 rounded">
                                Waiting for Admin confirmation.
                            </div>
                        )}
                    </div>
                )}
            </div>
        )}

        {/* TEMP HISTORY TAB */}
        {activeTab === 'TEMP' && (
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 border-b">
                        <tr>
                            <th className="p-3">Date</th>
                            <th className="p-3">Time</th>
                            <th className="p-3">Temp (°C)</th>
                            <th className="p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {patient.temperatures.length === 0 ? (
                            <tr><td colSpan={4} className="p-4 text-center text-gray-500">No records found</td></tr>
                        ) : (
                            patient.temperatures.map((t, idx) => (
                                <tr key={idx}>
                                    <td className="p-3">{t.date}</td>
                                    <td className="p-3">{t.time}</td>
                                    <td className="p-3 font-bold">{t.value}</td>
                                    <td className="p-3">
                                        {t.value >= 37.5 ? 
                                            <span className="text-red-600 font-bold text-xs bg-red-100 px-2 py-1 rounded">FEVER</span> : 
                                            <span className="text-green-600 font-bold text-xs bg-green-100 px-2 py-1 rounded">NORMAL</span>
                                        }
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        )}

        {/* VISITS TAB */}
        {activeTab === 'VISITS' && (
             <div className="space-y-4">
                {patient.visits.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No doctor visits recorded yet.</div>
                ) : (
                    patient.visits.map((v, idx) => (
                        <div key={idx} className="border border-gray-200 rounded p-4 bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-gray-700">{v.doctorName}</span>
                                <span className="text-xs text-gray-500">{v.date} at {v.time}</span>
                            </div>
                            <p className="text-sm text-gray-800">{v.notes}</p>
                        </div>
                    ))
                )}
             </div>
        )}
      </div>
    </div>
  );
};

export default PatientDetail;