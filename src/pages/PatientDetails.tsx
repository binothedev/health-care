import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  FileText, 
  User, 
  Phone, 
  Mail, 
  MapPin,
  Heart,
  AlertTriangle,
  Activity,
  Edit,
  Trash2,
  ArrowLeft
} from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { usePatientsStore } from '../stores/patientsStore';
import { useAppointmentsStore } from '../stores/appointmentsStore';

const PatientDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPatientById, fetchPatients, deletePatient } = usePatientsStore();
  const { getAppointmentsByPatientId, fetchAppointments } = useAppointmentsStore();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([fetchPatients(), fetchAppointments()]);
      setIsLoading(false);
    };
    
    loadData();
  }, [fetchPatients, fetchAppointments]);
  
  const patient = id ? getPatientById(id) : undefined;
  const appointments = id ? getAppointmentsByPatientId(id) : [];
  
  const handleDelete = async () => {
    if (!id) return;
    
    try {
      await deletePatient(id);
      navigate('/patients');
    } catch (error) {
      console.error('Failed to delete patient:', error);
    }
  };
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }
  
  if (!patient) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-neutral-800 mb-2">Patient Not Found</h2>
        <p className="text-neutral-600 mb-6">The patient you are looking for does not exist or has been removed.</p>
        <Link to="/patients" className="btn-primary">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Patients
        </Link>
      </div>
    );
  }
  
  return (
    <div>
      <PageHeader 
        title={`${patient.firstName} ${patient.lastName}`}
        description={`Patient ID: ${patient.id}`}
        actions={
          <div className="flex space-x-2">
            <Link to={`/patients/${id}/edit`} className="btn-outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Link>
            <button 
              onClick={() => setIsDeleteModalOpen(true)} 
              className="btn-danger"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </button>
          </div>
        }
      />
      
      {/* Patient information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-card overflow-hidden">
            <div className="p-6 border-b border-neutral-200">
              <div className="flex items-center justify-center">
                <div className="h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center">
                  <User className="h-12 w-12 text-primary-600" />
                </div>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-center text-neutral-900">
                {patient.firstName} {patient.lastName}
              </h3>
              <p className="text-sm text-center text-neutral-500">
                {patient.dateOfBirth} • {patient.gender}
              </p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-neutral-500 mt-0.5" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-neutral-900">{patient.phone}</p>
                  <p className="text-xs text-neutral-500">Phone</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-neutral-500 mt-0.5" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-neutral-900">{patient.email}</p>
                  <p className="text-xs text-neutral-500">Email</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-neutral-500 mt-0.5" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-neutral-900">{patient.address}</p>
                  <p className="text-xs text-neutral-500">Address</p>
                </div>
              </div>
              
              {patient.insuranceProvider && (
                <div className="flex items-start">
                  <FileText className="h-5 w-5 text-neutral-500 mt-0.5" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-neutral-900">
                      {patient.insuranceProvider}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Insurance • {patient.insuranceNumber}
                    </p>
                  </div>
                </div>
              )}
              
              {patient.bloodType && (
                <div className="flex items-start">
                  <Heart className="h-5 w-5 text-error-500 mt-0.5" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-neutral-900">
                      {patient.bloodType}
                    </p>
                    <p className="text-xs text-neutral-500">Blood Type</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 bg-neutral-50 border-t border-neutral-200">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-sm font-medium text-neutral-900">Quick Actions</h4>
              </div>
              <div className="space-y-2">
                <Link 
                  to={`/appointments/new?patientId=${patient.id}`} 
                  className="flex items-center w-full p-2 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors"
                >
                  <Calendar className="h-4 w-4 text-primary-600 mr-2" />
                  <span className="text-sm">Schedule Appointment</span>
                </Link>
                <Link 
                  to={`/medical-records/new?patientId=${patient.id}`} 
                  className="flex items-center w-full p-2 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors"
                >
                  <FileText className="h-4 w-4 text-primary-600 mr-2" />
                  <span className="text-sm">Add Medical Record</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-card mb-6">
            <div className="border-b border-neutral-200">
              <nav className="flex -mb-px">
                <button
                  className={`px-6 py-3 border-b-2 font-medium text-sm ${
                    activeTab === 'overview'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                  }`}
                  onClick={() => setActiveTab('overview')}
                >
                  Overview
                </button>
                <button
                  className={`px-6 py-3 border-b-2 font-medium text-sm ${
                    activeTab === 'appointments'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                  }`}
                  onClick={() => setActiveTab('appointments')}
                >
                  Appointments
                </button>
                <button
                  className={`px-6 py-3 border-b-2 font-medium text-sm ${
                    activeTab === 'medical-records'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                  }`}
                  onClick={() => setActiveTab('medical-records')}
                >
                  Medical Records
                </button>
              </nav>
            </div>
          </div>
          
          {/* Tab content */}
          <div className="bg-white rounded-lg shadow-card">
            {activeTab === 'overview' && (
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Medical conditions */}
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
                      <Activity className="h-5 w-5 text-neutral-500 mr-2" />
                      Medical Conditions
                    </h3>
                    {patient.conditions.length > 0 ? (
                      <ul className="space-y-2">
                        {patient.conditions.map((condition, index) => (
                          <li key={index} className="flex items-center bg-neutral-50 p-2 rounded-md">
                            <span className="h-2 w-2 bg-primary-500 rounded-full mr-2"></span>
                            <span className="text-sm text-neutral-800">{condition}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-neutral-500">No medical conditions recorded.</p>
                    )}
                  </div>
                  
                  {/* Allergies */}
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
                      <AlertTriangle className="h-5 w-5 text-neutral-500 mr-2" />
                      Allergies
                    </h3>
                    {patient.allergies.length > 0 ? (
                      <ul className="space-y-2">
                        {patient.allergies.map((allergy, index) => (
                          <li key={index} className="flex items-center bg-error-50 p-2 rounded-md">
                            <span className="h-2 w-2 bg-error-500 rounded-full mr-2"></span>
                            <span className="text-sm text-error-800">{allergy}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-neutral-500">No allergies recorded.</p>
                    )}
                  </div>
                </div>
                
                {/* Additional information can be added here */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">Patient History</h3>
                  <div className="border-l-2 border-neutral-200 pl-4 space-y-4">
                    <div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-primary-500 -ml-[9px]"></div>
                        <p className="text-sm font-medium text-neutral-900 ml-3">
                          Patient registered
                        </p>
                      </div>
                      <p className="text-xs text-neutral-500 ml-4 mt-1">
                        {new Date(patient.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    
                    {patient.lastVisit && (
                      <div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-primary-500 -ml-[9px]"></div>
                          <p className="text-sm font-medium text-neutral-900 ml-3">
                            Last visit
                          </p>
                        </div>
                        <p className="text-xs text-neutral-500 ml-4 mt-1">
                          {new Date(patient.lastVisit).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'appointments' && (
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-neutral-900">Appointment History</h3>
                  <Link 
                    to={`/appointments/new?patientId=${patient.id}`}
                    className="btn-primary"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    New Appointment
                  </Link>
                </div>
                
                {appointments.length > 0 ? (
                  <div className="table-container">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Doctor</th>
                          <th>Type</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200">
                        {appointments.map((appointment) => (
                          <tr key={appointment.id}>
                            <td>{appointment.date}</td>
                            <td>{appointment.time}</td>
                            <td>{appointment.doctorName}</td>
                            <td>{appointment.type}</td>
                            <td>
                              <span 
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                  ${appointment.status === 'completed' ? 'bg-accent-100 text-accent-800' : 
                                    appointment.status === 'cancelled' ? 'bg-error-100 text-error-800' :
                                    appointment.status === 'confirmed' ? 'bg-primary-100 text-primary-800' :
                                    'bg-neutral-100 text-neutral-800'
                                  }`}
                              >
                                {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                              </span>
                            </td>
                            <td>
                              <Link 
                                to={`/appointments/${appointment.id}`}
                                className="text-sm text-primary-600 hover:text-primary-800"
                              >
                                View Details
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 bg-neutral-50 rounded-lg">
                    <Calendar className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-neutral-900 mb-1">No Appointments</h3>
                    <p className="text-sm text-neutral-600 mb-4">
                      This patient doesn't have any appointments yet.
                    </p>
                    <Link 
                      to={`/appointments/new?patientId=${patient.id}`}
                      className="btn-primary"
                    >
                      Schedule Appointment
                    </Link>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'medical-records' && (
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-neutral-900">Medical Records</h3>
                  <Link 
                    to={`/medical-records/new?patientId=${patient.id}`}
                    className="btn-primary"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Add Record
                  </Link>
                </div>
                
                {/* For demo purposes, show empty state */}
                <div className="text-center py-8 bg-neutral-50 rounded-lg">
                  <FileText className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-neutral-900 mb-1">No Medical Records</h3>
                  <p className="text-sm text-neutral-600 mb-4">
                    This patient doesn't have any medical records yet.
                  </p>
                  <Link 
                    to={`/medical-records/new?patientId=${patient.id}`}
                    className="btn-primary"
                  >
                    Create Medical Record
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Delete confirmation modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-neutral-900 bg-opacity-50 transition-opacity" onClick={() => setIsDeleteModalOpen(false)}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-modal transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-error-100 sm:mx-0 sm:h-10 sm:w-10">
                    <AlertTriangle className="h-6 w-6 text-error-600" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 className="text-lg leading-6 font-medium text-neutral-900">
                      Delete Patient
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-neutral-600">
                        Are you sure you want to delete this patient? This action cannot be undone
                        and all associated data will be permanently removed from our servers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-neutral-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="btn-danger w-full sm:w-auto sm:ml-3"
                  onClick={handleDelete}
                >
                  Delete
                </button>
                <button
                  type="button"
                  className="btn-outline mt-3 sm:mt-0 w-full sm:w-auto"
                  onClick={() => setIsDeleteModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDetails;