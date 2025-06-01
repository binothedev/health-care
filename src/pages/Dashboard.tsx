import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  ClipboardList, 
  Clock, 
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { useAppointmentsStore } from '../stores/appointmentsStore';
import { usePatientsStore } from '../stores/patientsStore';

const Dashboard = () => {
  const { fetchAppointments, getUpcomingAppointments } = useAppointmentsStore();
  const { fetchPatients, patients } = usePatientsStore();
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([fetchAppointments(), fetchPatients()]);
      setIsLoading(false);
    };
    
    loadData();
  }, [fetchAppointments, fetchPatients]);
  
  const upcomingAppointments = getUpcomingAppointments();
  
  // Calculate statistics
  const totalPatients = patients.length;
  const completedAppointments = useAppointmentsStore.getState().appointments.filter(
    a => a.status === 'completed'
  ).length;
  const cancelledAppointments = useAppointmentsStore.getState().appointments.filter(
    a => a.status === 'cancelled'
  ).length;
  
  const renderAppointmentStatus = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <span className="badge-primary">Scheduled</span>;
      case 'confirmed':
        return <span className="badge-success">Confirmed</span>;
      case 'completed':
        return <span className="badge badge-success">Completed</span>;
      case 'cancelled':
        return <span className="badge badge-danger">Cancelled</span>;
      case 'no-show':
        return <span className="badge badge-warning">No Show</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div>
      <PageHeader 
        title="Dashboard" 
        description="Welcome to your healthcare management dashboard."
      />
      
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-card p-6 animate-fade-in">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-primary-100 text-primary-600">
                  <Users className="h-6 w-6" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-neutral-500">Total Patients</p>
                  <p className="text-2xl font-bold text-neutral-900">{totalPatients}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-card p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-secondary-100 text-secondary-600">
                  <Calendar className="h-6 w-6" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-neutral-500">Upcoming Appointments</p>
                  <p className="text-2xl font-bold text-neutral-900">{upcomingAppointments.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-accent-100 text-accent-600">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-neutral-500">Completed</p>
                  <p className="text-2xl font-bold text-neutral-900">{completedAppointments}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-error-100 text-error-600">
                  <XCircle className="h-6 w-6" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-neutral-500">Cancelled</p>
                  <p className="text-2xl font-bold text-neutral-900">{cancelledAppointments}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Today's appointments */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-card overflow-hidden animate-fade-in" style={{ animationDelay: '400ms' }}>
                <div className="px-6 py-4 border-b border-neutral-200 flex justify-between items-center">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-primary-500 mr-2" />
                    <h3 className="text-lg font-medium text-neutral-900">Upcoming Appointments</h3>
                  </div>
                  <Link to="/appointments" className="text-sm text-primary-600 hover:text-primary-800">
                    View all
                  </Link>
                </div>
                
                <div className="divide-y divide-neutral-200">
                  {upcomingAppointments.length > 0 ? (
                    upcomingAppointments.slice(0, 5).map((appointment) => (
                      <div key={appointment.id} className="px-6 py-4 hover:bg-neutral-50">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-neutral-900">{appointment.patientName}</p>
                            <p className="text-sm text-neutral-500">{appointment.date} at {appointment.time}</p>
                            <p className="text-sm text-neutral-700 mt-1">{appointment.type}</p>
                          </div>
                          <div className="flex flex-col items-end">
                            {renderAppointmentStatus(appointment.status)}
                            <p className="text-sm text-neutral-500 mt-1">{appointment.doctorName}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-6 py-8 text-center">
                      <p className="text-neutral-500">No upcoming appointments</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Quick access */}
            <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
              <div className="bg-white rounded-lg shadow-card overflow-hidden">
                <div className="px-6 py-4 border-b border-neutral-200">
                  <h3 className="text-lg font-medium text-neutral-900">Quick Actions</h3>
                </div>
                
                <div className="p-6 space-y-4">
                  <Link to="/patients/new" className="flex items-center p-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                    <div className="p-2 rounded-full bg-primary-100">
                      <Users className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-4">
                      <p className="font-medium text-primary-700">Add New Patient</p>
                      <p className="text-xs text-primary-600">Register a new patient in the system</p>
                    </div>
                  </Link>
                  
                  <Link to="/appointments/new" className="flex items-center p-3 bg-secondary-50 hover:bg-secondary-100 rounded-lg transition-colors">
                    <div className="p-2 rounded-full bg-secondary-100">
                      <Calendar className="h-5 w-5 text-secondary-600" />
                    </div>
                    <div className="ml-4">
                      <p className="font-medium text-secondary-700">Schedule Appointment</p>
                      <p className="text-xs text-secondary-600">Book a new appointment</p>
                    </div>
                  </Link>
                  
                  <Link to="/medical-records/new" className="flex items-center p-3 bg-accent-50 hover:bg-accent-100 rounded-lg transition-colors">
                    <div className="p-2 rounded-full bg-accent-100">
                      <ClipboardList className="h-5 w-5 text-accent-600" />
                    </div>
                    <div className="ml-4">
                      <p className="font-medium text-accent-700">Create Medical Record</p>
                      <p className="text-xs text-accent-600">Add a new medical record</p>
                    </div>
                  </Link>
                  
                  <Link to="/reports" className="flex items-center p-3 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors">
                    <div className="p-2 rounded-full bg-neutral-200">
                      <TrendingUp className="h-5 w-5 text-neutral-600" />
                    </div>
                    <div className="ml-4">
                      <p className="font-medium text-neutral-700">Generate Reports</p>
                      <p className="text-xs text-neutral-600">Create and export system reports</p>
                    </div>
                  </Link>
                </div>
              </div>
              
              {/* System notifications */}
              <div className="mt-6 bg-white rounded-lg shadow-card overflow-hidden">
                <div className="px-6 py-4 border-b border-neutral-200">
                  <h3 className="text-lg font-medium text-neutral-900">System Status</h3>
                </div>
                
                <div className="p-4">
                  <div className="flex items-start p-2 bg-accent-50 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-accent-500 mt-0.5" />
                    <div className="ml-3">
                      <p className="text-sm font-medium text-accent-800">System Updates Available</p>
                      <p className="text-xs text-accent-700 mt-1">New features and improvements are ready to install</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;