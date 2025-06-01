import { create } from 'zustand';

// Appointment status type
export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';

// Appointment type definition
export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string; // ISO date string
  time: string; // Format: "09:30"
  duration: number; // in minutes
  status: AppointmentStatus;
  type: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface AppointmentsState {
  appointments: Appointment[];
  isLoading: boolean;
  error: string | null;
  fetchAppointments: () => Promise<void>;
  getAppointmentById: (id: string) => Appointment | undefined;
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Appointment>;
  updateAppointment: (id: string, appointmentData: Partial<Appointment>) => Promise<Appointment>;
  cancelAppointment: (id: string) => Promise<void>;
  getUpcomingAppointments: () => Appointment[];
  getAppointmentsByPatientId: (patientId: string) => Appointment[];
  getAppointmentsByDoctorId: (doctorId: string) => Appointment[];
}

// Mock data for development
const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    doctorId: '101',
    doctorName: 'Dr. Robert Smith',
    date: '2023-06-25',
    time: '09:30',
    duration: 30,
    status: 'scheduled',
    type: 'Check-up',
    notes: 'Regular check-up appointment',
    createdAt: '2023-06-10T15:30:00Z',
    updatedAt: '2023-06-10T15:30:00Z',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Michael Brown',
    doctorId: '102',
    doctorName: 'Dr. Lisa Chen',
    date: '2023-06-26',
    time: '11:00',
    duration: 45,
    status: 'confirmed',
    type: 'Consultation',
    notes: 'Follow-up on diabetes management',
    createdAt: '2023-06-12T09:15:00Z',
    updatedAt: '2023-06-15T14:30:00Z',
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Emily Garcia',
    doctorId: '101',
    doctorName: 'Dr. Robert Smith',
    date: '2023-06-24',
    time: '14:15',
    duration: 30,
    status: 'completed',
    type: 'Treatment',
    notes: 'Migraine therapy session',
    createdAt: '2023-06-05T10:45:00Z',
    updatedAt: '2023-06-24T15:00:00Z',
  },
  {
    id: '4',
    patientId: '1',
    patientName: 'Sarah Johnson',
    doctorId: '103',
    doctorName: 'Dr. James Wilson',
    date: '2023-06-30',
    time: '10:30',
    duration: 60,
    status: 'scheduled',
    type: 'Specialized Consultation',
    notes: 'Blood pressure monitoring and medication review',
    createdAt: '2023-06-15T13:20:00Z',
    updatedAt: '2023-06-15T13:20:00Z',
  },
];

export const useAppointmentsStore = create<AppointmentsState>((set, get) => ({
  appointments: [],
  isLoading: false,
  error: null,

  fetchAppointments: async () => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // In a real app, this would be an API call
      set({ appointments: mockAppointments, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch appointments', isLoading: false });
    }
  },

  getAppointmentById: (id) => {
    return get().appointments.find(appointment => appointment.id === id);
  },

  addAppointment: async (appointmentData) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const now = new Date().toISOString();
      
      // Generate new appointment with ID and timestamps
      const newAppointment: Appointment = {
        ...appointmentData,
        id: `${Date.now()}`, // Simple ID generation
        createdAt: now,
        updatedAt: now,
      };
      
      set(state => ({ 
        appointments: [...state.appointments, newAppointment],
        isLoading: false 
      }));
      
      return newAppointment;
    } catch (error) {
      set({ error: 'Failed to add appointment', isLoading: false });
      throw new Error('Failed to add appointment');
    }
  },

  updateAppointment: async (id, appointmentData) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      set(state => {
        const updatedAppointments = state.appointments.map(appointment => 
          appointment.id === id 
            ? { 
                ...appointment, 
                ...appointmentData, 
                updatedAt: new Date().toISOString() 
              } 
            : appointment
        );
        
        return { appointments: updatedAppointments, isLoading: false };
      });
      
      return get().appointments.find(a => a.id === id) as Appointment;
    } catch (error) {
      set({ error: 'Failed to update appointment', isLoading: false });
      throw new Error('Failed to update appointment');
    }
  },

  cancelAppointment: async (id) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      set(state => {
        const updatedAppointments = state.appointments.map(appointment => 
          appointment.id === id 
            ? { 
                ...appointment, 
                status: 'cancelled',
                updatedAt: new Date().toISOString() 
              } 
            : appointment
        );
        
        return { appointments: updatedAppointments, isLoading: false };
      });
    } catch (error) {
      set({ error: 'Failed to cancel appointment', isLoading: false });
      throw new Error('Failed to cancel appointment');
    }
  },

  // Helper methods to filter appointments
  getUpcomingAppointments: () => {
    const today = new Date().toISOString().split('T')[0];
    return get().appointments.filter(
      appointment => 
        (appointment.date > today || 
        (appointment.date === today && appointment.time > new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }))) && 
        ['scheduled', 'confirmed'].includes(appointment.status)
    ).sort((a, b) => {
      // Sort by date and time
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date);
      }
      return a.time.localeCompare(b.time);
    });
  },

  getAppointmentsByPatientId: (patientId) => {
    return get().appointments.filter(
      appointment => appointment.patientId === patientId
    ).sort((a, b) => {
      // Sort by date and time, most recent first
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return b.time.localeCompare(a.time);
    });
  },

  getAppointmentsByDoctorId: (doctorId) => {
    return get().appointments.filter(
      appointment => appointment.doctorId === doctorId
    ).sort((a, b) => {
      // Sort by date and time
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date);
      }
      return a.time.localeCompare(b.time);
    });
  },
}));