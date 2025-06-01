import { create } from 'zustand';

// Patient type definition
export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  email: string;
  phone: string;
  address: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  bloodType?: string;
  allergies: string[];
  conditions: string[];
  createdAt: string;
  lastVisit?: string;
}

interface PatientsState {
  patients: Patient[];
  isLoading: boolean;
  error: string | null;
  fetchPatients: () => Promise<void>;
  getPatientById: (id: string) => Patient | undefined;
  addPatient: (patient: Omit<Patient, 'id' | 'createdAt'>) => Promise<Patient>;
  updatePatient: (id: string, patientData: Partial<Patient>) => Promise<Patient>;
  deletePatient: (id: string) => Promise<void>;
}

// Mock data for development
const mockPatients: Patient[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    dateOfBirth: '1985-06-15',
    gender: 'female',
    email: 'sarah.johnson@example.com',
    phone: '(555) 123-4567',
    address: '123 Main St, Springfield, IL',
    insuranceProvider: 'Blue Cross',
    insuranceNumber: 'BC123456789',
    bloodType: 'O+',
    allergies: ['Penicillin', 'Peanuts'],
    conditions: ['Asthma', 'Hypertension'],
    createdAt: '2023-01-15T08:30:00Z',
    lastVisit: '2023-05-10T14:45:00Z',
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Brown',
    dateOfBirth: '1978-09-23',
    gender: 'male',
    email: 'michael.brown@example.com',
    phone: '(555) 987-6543',
    address: '456 Oak Ave, Riverside, CA',
    insuranceProvider: 'Aetna',
    insuranceNumber: 'AE987654321',
    bloodType: 'A-',
    allergies: ['Sulfa drugs'],
    conditions: ['Diabetes Type 2'],
    createdAt: '2023-02-20T10:15:00Z',
    lastVisit: '2023-06-05T09:30:00Z',
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Garcia',
    dateOfBirth: '1992-11-08',
    gender: 'female',
    email: 'emily.garcia@example.com',
    phone: '(555) 456-7890',
    address: '789 Pine St, Meadowville, NY',
    insuranceProvider: 'UnitedHealth',
    insuranceNumber: 'UH456789123',
    bloodType: 'B+',
    allergies: [],
    conditions: ['Migraines'],
    createdAt: '2023-03-05T13:45:00Z',
    lastVisit: '2023-06-18T15:20:00Z',
  },
];

export const usePatientsStore = create<PatientsState>((set, get) => ({
  patients: [],
  isLoading: false,
  error: null,

  fetchPatients: async () => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // In a real app, this would be an API call
      set({ patients: mockPatients, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch patients', isLoading: false });
    }
  },

  getPatientById: (id) => {
    return get().patients.find(patient => patient.id === id);
  },

  addPatient: async (patientData) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Generate new patient with ID and creation date
      const newPatient: Patient = {
        ...patientData,
        id: `${Date.now()}`, // Simple ID generation
        createdAt: new Date().toISOString(),
      };
      
      set(state => ({ 
        patients: [...state.patients, newPatient],
        isLoading: false 
      }));
      
      return newPatient;
    } catch (error) {
      set({ error: 'Failed to add patient', isLoading: false });
      throw new Error('Failed to add patient');
    }
  },

  updatePatient: async (id, patientData) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      set(state => {
        const updatedPatients = state.patients.map(patient => 
          patient.id === id ? { ...patient, ...patientData } : patient
        );
        
        return { patients: updatedPatients, isLoading: false };
      });
      
      return get().patients.find(p => p.id === id) as Patient;
    } catch (error) {
      set({ error: 'Failed to update patient', isLoading: false });
      throw new Error('Failed to update patient');
    }
  },

  deletePatient: async (id) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      set(state => ({
        patients: state.patients.filter(patient => patient.id !== id),
        isLoading: false
      }));
    } catch (error) {
      set({ error: 'Failed to delete patient', isLoading: false });
      throw new Error('Failed to delete patient');
    }
  }
}));