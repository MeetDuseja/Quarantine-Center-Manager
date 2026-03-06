import React from 'react';
import { Patient } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface HeadDoctorDashboardProps {
  patients: Patient[];
  totalBeds: number;
}

const HeadDoctorDashboard: React.FC<HeadDoctorDashboardProps> = ({ patients, totalBeds }) => {
  const deceased = patients.filter(p => p.status === 'Deceased').length;
  const discharged = patients.filter(p => p.status === 'Discharged').length;
  const active = patients.filter(p => p.status !== 'Deceased' && p.status !== 'Discharged').length;
  const total = patients.length;

  const mortalityRate = total > 0 ? ((deceased / total) * 100).toFixed(1) : '0';
  const successRate = total > 0 ? ((discharged / total) * 100).toFixed(1) : '0';

  const pieData = [
    { name: 'Active', value: active },
    { name: 'Discharged', value: discharged },
    { name: 'Deceased', value: deceased },
  ];
  const COLORS = ['#3B82F6', '#10B981', '#EF4444'];

  const feverData = [0, 1, 2, 3, 4, 5].map(days => ({
    days: `${days} Days`,
    count: patients.filter(p => p.feverFreeDays === days && p.status !== 'Discharged' && p.status !== 'Deceased').length
  }));

  return (
    <div>
       <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-4 border-red-500 inline-block pb-1">Head Doctor Analytics</h2>
       
       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
         <div className="bg-white p-4 border border-gray-300 rounded text-center">
            <div className="text-gray-500 text-sm uppercase">Total Patients</div>
            <div className="text-2xl font-bold">{total}</div>
         </div>
         <div className="bg-white p-4 border border-gray-300 rounded text-center">
            <div className="text-gray-500 text-sm uppercase">Mortality Rate</div>
            <div className="text-2xl font-bold text-red-600">{mortalityRate}%</div>
         </div>
         <div className="bg-white p-4 border border-gray-300 rounded text-center">
            <div className="text-gray-500 text-sm uppercase">Success Rate</div>
            <div className="text-2xl font-bold text-green-600">{successRate}%</div>
         </div>
         <div className="bg-white p-4 border border-gray-300 rounded text-center">
            <div className="text-gray-500 text-sm uppercase">Beds Free</div>
            <div className="text-2xl font-bold text-blue-600">{totalBeds - active}</div>
         </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white p-4 border border-gray-300 rounded shadow-sm">
            <h3 className="font-bold text-gray-700 mb-4 text-center">Patient Status Distribution</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                            label
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-4 border border-gray-300 rounded shadow-sm">
            <h3 className="font-bold text-gray-700 mb-4 text-center">Fever-Free Days (Active Patients)</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={feverData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="days" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#8884d8" name="Patients" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
         </div>
       </div>
    </div>
  );
};

export default HeadDoctorDashboard;