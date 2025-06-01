import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  User,
  Clock
} from 'lucide-react';
import { format, startOfWeek, endOfWeek, addDays, addWeeks, subWeeks, isSameDay } from 'date-fns';
import PageHeader from '../components/ui/PageHeader';
import { useAppointmentsStore, AppointmentStatus } from '../stores/appointmentsStore';

const Appointments = () => {
  const { appointments, fetchAppointments, isLoading } = useAppointmentsStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState<'day' | 'week'>('week');
  const [filteredStatus, setFilteredStatus] = useState<AppointmentStatus | 'all'>('all');

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Navigation functions
  const goToToday = () => setCurrentDate(new Date());
  const goToPreviousWeek = () => setCurrentDate(subWeeks(currentDate, 1));
  const goToNextWeek = () => setCurrentDate(addWeeks(currentDate, 1));

  // Date helpers
  const start = startOfWeek(currentDate, { weekStartsOn: 1 });
  const end = endOfWeek(currentDate, { weekStartsOn: 1 });

  // Generate days for the week view
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(start, i));

  // Filter appointments based on the selected date range and status
  const filteredAppointments = appointments.filter(appointment => {
    const appointmentDate = new Date(appointment.date);
    const isInDateRange = currentView === 'day' 
      ? isSameDay(appointmentDate, currentDate)
      : appointmentDate >= start && appointmentDate <= end;
    
    const matchesStatus = filteredStatus === 'all' || appointment.status === filteredStatus;
    
    return isInDateRange && matchesStatus;
  });

  // Group appointments by day for the week view
  const appointmentsByDay = weekDays.map(day => {
    const dayStr = format(day, 'yyyy-MM-dd');
    return {
      date: day,
      appointments: filteredAppointments.filter(a => a.date === dayStr)
    };
  });

  const getStatusClass = (status: AppointmentStatus) => {
    switch (status) {
      case 'scheduled':
        return 'bg-neutral-100 text-neutral-800';
      case 'confirmed':
        return 'bg-primary-100 text-primary-800';
      case 'completed':
        return 'bg-accent-100 text-accent-800';
      case 'cancelled':
        return 'bg-error-100 text-error-800';
      case 'no-show':
        return 'bg-warning-100 text-warning-800';
      default:
        return 'bg-neutral-100 text-neutral-800';
    }
  };

  return (
    <div>
      <PageHeader 
        title="Appointments" 
        description="Manage and schedule patient appointments."
        actions={
          <Link to="/appointments/new\" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Appointment
          </Link>
        }
      />

      {/* Calendar controls */}
      <div className="bg-white rounded-lg shadow-card mb-6 p-4">
        <div className="flex flex-wrap items-center justify-between mb-4">
          <div className="flex items-center space-x-2 mb-2 sm:mb-0">
            <button 
              onClick={goToPreviousWeek} 
              className="p-2 rounded-md hover:bg-neutral-100"
            >
              <ChevronLeft className="h-5 w-5 text-neutral-600" />
            </button>
            <button 
              onClick={goToToday}
              className="px-3 py-1 text-sm font-medium bg-primary-50 text-primary-700 rounded-md hover:bg-primary-100"
            >
              Today
            </button>
            <button 
              onClick={goToNextWeek} 
              className="p-2 rounded-md hover:bg-neutral-100"
            >
              <ChevronRight className="h-5 w-5 text-neutral-600" />
            </button>
            <h3 className="text-lg font-medium text-neutral-900">
              {currentView === 'week' ? (
                `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`
              ) : (
                format(currentDate, 'MMMM d, yyyy')
              )}
            </h3>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex rounded-md overflow-hidden border border-neutral-300">
              <button
                className={`px-3 py-1 text-sm font-medium ${
                  currentView === 'day'
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-neutral-700 hover:bg-neutral-50'
                }`}
                onClick={() => setCurrentView('day')}
              >
                Day
              </button>
              <button
                className={`px-3 py-1 text-sm font-medium ${
                  currentView === 'week'
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-neutral-700 hover:bg-neutral-50'
                }`}
                onClick={() => setCurrentView('week')}
              >
                Week
              </button>
            </div>
            
            <select
              className="input-field py-1 text-sm"
              value={filteredStatus}
              onChange={(e) => setFilteredStatus(e.target.value as AppointmentStatus | 'all')}
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="no-show">No Show</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appointments display */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          {currentView === 'week' ? (
            <div className="grid grid-cols-7 gap-4 p-4">
              {appointmentsByDay.map(({ date, appointments }) => (
                <div key={format(date, 'yyyy-MM-dd')} className="border rounded-md overflow-hidden">
                  <div 
                    className={`p-2 text-center ${
                      isSameDay(date, new Date()) 
                        ? 'bg-primary-100 text-primary-800' 
                        : 'bg-neutral-50 text-neutral-800'
                    }`}
                  >
                    <p className="text-xs font-medium">{format(date, 'EEE')}</p>
                    <p className="text-lg font-semibold">{format(date, 'd')}</p>
                  </div>
                  
                  <div className="p-2 h-64 overflow-y-auto">
                    {appointments.length > 0 ? (
                      appointments.map(appointment => (
                        <Link 
                          key={appointment.id} 
                          to={`/appointments/${appointment.id}`}
                          className={`block p-2 mb-2 rounded text-sm ${getStatusClass(appointment.status)} hover:opacity-90 transition-opacity`}
                        >
                          <div className="flex items-center mb-1">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>{appointment.time}</span>
                          </div>
                          <p className="font-medium">{appointment.patientName}</p>
                          <p className="text-xs">{appointment.type}</p>
                        </Link>
                      ))
                    ) : (
                      <p className="text-center text-sm text-neutral-500 mt-4">No appointments</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4">
              <h3 className="text-lg font-medium mb-4">
                {format(currentDate, 'EEEE, MMMM d, yyyy')}
              </h3>
              
              {filteredAppointments.length > 0 ? (
                <div className="space-y-2">
                  {filteredAppointments
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map(appointment => (
                      <Link
                        key={appointment.id}
                        to={`/appointments/${appointment.id}`}
                        className="block p-3 border rounded-md hover:bg-neutral-50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start">
                            <div className="p-2 rounded-full bg-primary-100 mr-3">
                              <Clock className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                              <p className="font-medium text-neutral-900">{appointment.time} - {appointment.type}</p>
                              <div className="flex items-center mt-1">
                                <User className="h-4 w-4 text-neutral-500 mr-1" />
                                <p className="text-sm text-neutral-700">{appointment.patientName}</p>
                              </div>
                              <p className="text-sm text-neutral-500 mt-1">With {appointment.doctorName}</p>
                            </div>
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(appointment.status)}`}>
                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                          </span>
                        </div>
                      </Link>
                    ))
                  }
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-neutral-900 mb-1">No Appointments</h3>
                  <p className="text-sm text-neutral-600 mb-4">
                    There are no appointments scheduled for this day.
                  </p>
                  <Link to="/appointments/new" className="btn-primary">
                    Schedule New Appointment
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Appointments;