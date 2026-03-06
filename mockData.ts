import { Patient } from './types';

const today = new Date().toISOString().split('T')[0];

export const initialPatients: Patient[] = [
  {
    id: '1',
    name: 'John Smith',
    age: 45,
    bedNumber: '101',
    admissionDate: '2023-10-20',
    status: 'Active',
    feverFreeDays: 1,
    temperatures: [
      { date: '2023-10-25', time: '08:00', value: 38.2 },
      { date: '2023-10-26', time: '08:00', value: 37.8 },
    ],
    visits: [
      { date: '2023-10-25', time: '09:00', doctorName: 'Dr. House', notes: 'Patient has high fever.' }
    ]
  },
  {
    id: '2',
    name: 'Jane Doe',
    age: 29,
    bedNumber: '102',
    admissionDate: '2023-10-18',
    status: 'ReadyForDoctorApproval',
    feverFreeDays: 3,
    temperatures: [
      { date: '2023-10-24', time: '08:00', value: 37.1 },
      { date: '2023-10-25', time: '08:00', value: 36.9 },
      { date: '2023-10-26', time: '08:00', value: 36.8 }, // 3 days normal
    ],
    visits: []
  },
  {
    id: '3',
    name: 'Robert Brown',
    age: 62,
    bedNumber: '103',
    admissionDate: '2023-10-21',
    status: 'Active',
    feverFreeDays: 0,
    temperatures: [],
    visits: []
  },
  {
    id: '4',
    name: 'Emily White',
    age: 34,
    bedNumber: '104',
    admissionDate: '2023-10-15',
    status: 'ReadyForAdminConfirm',
    feverFreeDays: 4,
    temperatures: [
        { date: today, time: '08:00', value: 36.6 }
    ],
    visits: [
        { date: today, time: '10:00', doctorName: 'Dr. House', notes: 'All good. Discharge approved.' }
    ]
  },
  {
    id: '5',
    name: 'Michael Green',
    age: 50,
    bedNumber: '105',
    admissionDate: '2023-10-01',
    status: 'Deceased',
    feverFreeDays: 0,
    temperatures: [],
    visits: []
  },
  {
    id: '6',
    name: 'Sarah Connor',
    age: 33,
    bedNumber: '106',
    admissionDate: '2023-10-05',
    status: 'Discharged',
    feverFreeDays: 5,
    temperatures: [],
    visits: []
  }
];