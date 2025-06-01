import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { 
  UserPlus, 
  Search, 
  ChevronRight, 
  Calendar, 
  FileText, 
  Phone,
  X
} from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { usePatientsStore, Patient } from '../stores/patientsStore';

interface SearchFormData {
  query: string;
}

const Patients = () => {
  const { patients, fetchPatients, isLoading } = usePatientsStore();
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const { register, handleSubmit, reset } = useForm<SearchFormData>();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);
  
  useEffect(() => {
    setFilteredPatients(patients);
  }, [patients]);
  
  const onSearch = (data: SearchFormData) => {
    if (!data.query.trim()) {
      setFilteredPatients(patients);
      return;
    }
    
    const query = data.query.toLowerCase();
    const filtered = patients.filter(
      patient => 
        patient.firstName.toLowerCase().includes(query) ||
        patient.lastName.toLowerCase().includes(query) ||
        patient.email.toLowerCase().includes(query) ||
        patient.phone.includes(query)
    );
    
    setFilteredPatients(filtered);
  };
  
  const clearSearch = () => {
    reset({ query: '' });
    setFilteredPatients(patients);
    setActiveFilter(null);
  };
  
  const filterByInitial = (initial: string) => {
    setActiveFilter(initial);
    const filtered = patients.filter(
      patient => patient.lastName.charAt(0).toUpperCase() === initial
    );
    setFilteredPatients(filtered);
  };
  
  // Generate alphabet for filtering
  const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
  
  return (
    <div>
      <PageHeader 
        title="Patients" 
        description="Manage your patients and their information."
        actions={
          <Link to="/patients/new\" className="btn-primary">
            <UserPlus className="h-4 w-4 mr-2" />
            New Patient
          </Link>
        }
      />
      
      {/* Search and filter section */}
      <div className="bg-white rounded-lg shadow-card mb-6 p-4">
        <form onSubmit={handleSubmit(onSearch)} className="flex space-x-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search patients by name, email, or phone"
              className="input-field pl-10 pr-10"
              {...register('query')}
              onChange={(e) => {
                register('query').onChange(e);
                if (!e.target.value) {
                  clearSearch();
                }
              }}
            />
            {activeFilter && (
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={clearSearch}
              >
                <X className="h-4 w-4 text-neutral-400 hover:text-neutral-600" />
              </button>
            )}
          </div>
          <button type="submit" className="btn-primary">
            Search
          </button>
        </form>
        
        {/* Alphabet filter */}
        <div className="mt-4 flex flex-wrap gap-1">
          {alphabet.map((letter) => (
            <button
              key={letter}
              className={`h-8 w-8 flex items-center justify-center rounded-full text-sm font-medium
                ${activeFilter === letter 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
              onClick={() => filterByInitial(letter)}
            >
              {letter}
            </button>
          ))}
          <button
            className={`h-8 px-2 flex items-center justify-center rounded-full text-sm font-medium
              ${activeFilter === null 
                ? 'bg-primary-500 text-white' 
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}
            onClick={clearSearch}
          >
            All
          </button>
        </div>
      </div>
      
      {/* Patients list */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          {filteredPatients.length > 0 ? (
            <ul className="divide-y divide-neutral-200">
              {filteredPatients.map((patient) => (
                <li key={patient.id} className="hover:bg-neutral-50">
                  <Link to={`/patients/${patient.id}`} className="block p-4">
                    <div className="sm:flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-900">
                          {patient.firstName} {patient.lastName}
                        </h3>
                        <div className="mt-1 flex items-center text-sm text-neutral-500">
                          <span>DOB: {patient.dateOfBirth}</span>
                          <span className="mx-2">•</span>
                          <span>{patient.gender}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2 sm:mt-0 flex flex-wrap gap-3">
                        <div className="flex items-center text-sm text-neutral-600">
                          <Phone className="h-4 w-4 mr-1 text-neutral-400" />
                          {patient.phone}
                        </div>
                        
                        <Link 
                          to={`/appointments?patientId=${patient.id}`}
                          className="flex items-center text-sm text-primary-600 hover:text-primary-800"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Calendar className="h-4 w-4 mr-1" />
                          Appointments
                        </Link>
                        
                        <Link 
                          to={`/medical-records?patientId=${patient.id}`}
                          className="flex items-center text-sm text-primary-600 hover:text-primary-800"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FileText className="h-4 w-4 mr-1" />
                          Records
                        </Link>
                        
                        <ChevronRight className="h-5 w-5 text-neutral-400" />
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center">
              <p className="text-neutral-500">No patients found matching your search criteria.</p>
              <button 
                onClick={clearSearch}
                className="mt-2 text-primary-600 hover:text-primary-800 font-medium"
              >
                Clear search and show all patients
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Patients;