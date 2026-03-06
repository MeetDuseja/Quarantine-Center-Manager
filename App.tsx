import React, { useState, useEffect } from 'react';
import { UserRole, Patient, ViewState, AppData } from './types';
import { initialPatients } from './mockData';
import LoginScreen from './components/LoginScreen';
import NurseDashboard from './views/NurseDashboard';
import DoctorDashboard from './views/DoctorDashboard';
import AdminDashboard from './views/AdminDashboard';
import HeadDoctorDashboard from './views/HeadDoctorDashboard';
import PatientDetail from './views/PatientDetail';
import Navbar from './components/Navbar';

const TOTAL_BEDS = 74;

export default function App() {
  const [role, setRole] = useState<UserRole | null>(null);
  const [view, setView] = useState<ViewState>('DASHBOARD');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  
  // centralized "database" state
  const [data, setData] = useState<AppData>({
    patients: initialPatients,
    totalBeds: TOTAL_BEDS,
  });

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setRole(null);
    setView('DASHBOARD');
    setSelectedPatientId(null);
  };

  const navigateToPatient = (id: string) => {
    setSelectedPatientId(id);
    setView('PATIENT_DETAIL');
  };

  const navigateHome = () => {
    setSelectedPatientId(null);
    setView('DASHBOARD');
  };

  // State update handlers
  const updatePatient = (updatedPatient: Patient) => {
    setData(prev => ({
      ...prev,
      patients: prev.patients.map(p => p.id === updatedPatient.id ? updatedPatient : p)
    }));
  };

  const getActivePatientsCount = () => {
    return data.patients.filter(p => p.status !== 'Discharged' && p.status !== 'Deceased').length;
  };

  const renderContent = () => {
    if (!role) return <LoginScreen onLogin={handleLogin} />;

    if (view === 'PATIENT_DETAIL' && selectedPatientId) {
      const patient = data.patients.find(p => p.id === selectedPatientId);
      if (patient) {
        return (
          <PatientDetail 
            patient={patient} 
            role={role} 
            onBack={navigateHome}
            onUpdate={updatePatient}
          />
        );
      }
    }

    switch (role) {
      case 'NURSE':
        return <NurseDashboard patients={data.patients} onSelectPatient={navigateToPatient} />;
      case 'DOCTOR':
        return <DoctorDashboard patients={data.patients} onSelectPatient={navigateToPatient} />;
      case 'ADMIN':
        return (
          <AdminDashboard 
            patients={data.patients} 
            totalBeds={data.totalBeds}
            occupiedBeds={getActivePatientsCount()}
            onSelectPatient={navigateToPatient}
            onUpdate={updatePatient}
          />
        );
      case 'HEAD_DOCTOR':
        return <HeadDoctorDashboard patients={data.patients} totalBeds={data.totalBeds} />;
      default:
        return <div>Role not recognized</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {role && <Navbar role={role} onLogout={handleLogout} onHome={navigateHome} />}
      <main className="flex-grow p-4 md:p-6 max-w-6xl mx-auto w-full">
        {renderContent()}
      </main>
    </div>
  );
}