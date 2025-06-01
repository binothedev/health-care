import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  ArrowDown, 
  ArrowUp 
} from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { usePatientsStore } from '../stores/patientsStore';

// Simulated medical record types
type RecordType = 'lab_result' | 'prescription' | 'diagnosis' | 'procedure' | 'note';

// Simulated medical record interface
interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  type: RecordType;
  title: string;
  description: string;
  createdAt: string;
}

// Simulated mock data
const mockMedicalRecords: MedicalRecord[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    doctorId: '101',
    doctorName: 'Dr. Robert Smith',
    date: '2023-06-20',
    type: 'lab_result',
    title: 'Complete Blood Count',
    description: 'Normal blood count results, all values within expected ranges.',
    createdAt: '2023-06-20T14:30:00Z',
  },
  {
    id: '2',
    patientId: '1',
    patientName: 'Sarah Johnson',
    doctorId: '102',
    doctorName: 'Dr. Lisa Chen',
    date: '2023-06-15',
    type: 'prescription',
    title: 'Hypertension Medication',
    description: 'Prescribed Lisinopril 10mg daily for blood pressure management.',
    createdAt: '2023-06-15T11:15:00Z',
  },
  {
    id: '3',
    patientId: '2',
    patientName: 'Michael Brown',
    doctorId: '101',
    doctorName: 'Dr. Robert Smith',
    date: '2023-06-18',
    type: 'diagnosis',
    title: 'Type 2 Diabetes Follow-up',
    description: 'Blood sugar levels improved since last visit. Continuing current treatment plan.',
    createdAt: '2023-06-18T09:45:00Z',
  },
  {
    id: '4',
    patientId: '3',
    patientName: 'Emily Garcia',
    doctorId: '103',
    doctorName: 'Dr. James Wilson',
    date: '2023-06-17',
    type: 'procedure',
    title: 'Migraine Treatment',
    description: 'Administered IV medication for acute migraine attack. Patient reported relief within 30 minutes.',
    createdAt: '2023-06-17T16:20:00Z',
  },
  {
    id: '5',
    patientId: '2',
    patientName: 'Michael Brown',
    doctorId: '102',
    doctorName: 'Dr. Lisa Chen',
    date: '2023-06-10',
    type: 'note',
    title: 'Dietary Consultation',
    description: 'Discussed diabetes-friendly diet options. Provided meal planning resources and scheduled follow-up in 1 month.',
    createdAt: '2023-06-10T13:10:00Z',
  },
];

const MedicalRecords = () => {
  const { fetchPatients } = usePatientsStore();
  const [isLoading, setIsLoading] = useState(true);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<RecordType | 'all'>('all');
  const [sortField, setSortField] = useState<'date' | 'patientName'>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await fetchPatients();
      
      // Simulate API call for medical records
      await new Promise(resolve => setTimeout(resolve, 800));
      setRecords(mockMedicalRecords);
      setIsLoading(false);
    };
    
    loadData();
  }, [fetchPatients]);
  
  // Filter and sort records
  const filteredAndSortedRecords = records
    .filter(record => {
      const matchesSearch = 
        record.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = typeFilter === 'all' || record.type === typeFilter;
      
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortField === 'date') {
        return sortDirection === 'asc' 
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return sortDirection === 'asc'
          ? a.patientName.localeCompare(b.patientName)
          : b.patientName.localeCompare(a.patientName);
      }
    });
  
  const toggleSort = (field: 'date' | 'patientName') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  const getRecordTypeLabel = (type: RecordType) => {
    switch (type) {
      case 'lab_result': return 'Lab Result';
      case 'prescription': return 'Prescription';
      case 'diagnosis': return 'Diagnosis';
      case 'procedure': return 'Procedure';
      case 'note': return 'Note';
      default: return type;
    }
  };
  
  const getRecordTypeClass = (type: RecordType) => {
    switch (type) {
      case 'lab_result': return 'bg-primary-100 text-primary-800';
      case 'prescription': return 'bg-secondary-100 text-secondary-800';
      case 'diagnosis': return 'bg-accent-100 text-accent-800';
      case 'procedure': return 'bg-warning-100 text-warning-800';
      case 'note': return 'bg-neutral-100 text-neutral-800';
      default: return 'bg-neutral-100 text-neutral-800';
    }
  };

  return (
    <div>
      <PageHeader 
        title="Medical Records" 
        description="View and manage patient medical records."
        actions={
          <Link to="/medical-records/new\" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Record
          </Link>
        }
      />
      
      {/* Search and filter section */}
      <div className="bg-white rounded-lg shadow-card mb-6 p-4">
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search records..."
              className="input-field pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center">
            <Filter className="h-4 w-4 text-neutral-500 mr-2" />
            <select
              className="input-field py-2"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as RecordType | 'all')}
            >
              <option value="all">All Types</option>
              <option value="lab_result">Lab Results</option>
              <option value="prescription">Prescriptions</option>
              <option value="diagnosis">Diagnoses</option>
              <option value="procedure">Procedures</option>
              <option value="note">Notes</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Records table */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          {filteredAndSortedRecords.length > 0 ? (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th 
                      className="cursor-pointer hover:bg-neutral-100"
                      onClick={() => toggleSort('date')}
                    >
                      <div className="flex items-center">
                        Date
                        {sortField === 'date' && (
                          sortDirection === 'asc' 
                            ? <ArrowUp className="ml-1 h-4 w-4" />
                            : <ArrowDown className="ml-1 h-4 w-4" />
                        )}
                      </div>
                    </th>
                    <th 
                      className="cursor-pointer hover:bg-neutral-100"
                      onClick={() => toggleSort('patientName')}
                    >
                      <div className="flex items-center">
                        Patient
                        {sortField === 'patientName' && (
                          sortDirection === 'asc' 
                            ? <ArrowUp className="ml-1 h-4 w-4" />
                            : <ArrowDown className="ml-1 h-4 w-4" />
                        )}
                      </div>
                    </th>
                    <th>Type</th>
                    <th>Title</th>
                    <th>Provider</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {filteredAndSortedRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-neutral-50">
                      <td>{record.date}</td>
                      <td>
                        <Link 
                          to={`/patients/${record.patientId}`}
                          className="text-primary-600 hover:text-primary-800"
                        >
                          {record.patientName}
                        </Link>
                      </td>
                      <td>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRecordTypeClass(record.type)}`}>
                          {getRecordTypeLabel(record.type)}
                        </span>
                      </td>
                      <td>{record.title}</td>
                      <td>{record.doctorName}</td>
                      <td>
                        <Link 
                          to={`/medical-records/${record.id}`}
                          className="text-primary-600 hover:text-primary-800"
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
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-neutral-900 mb-1">No Records Found</h3>
              <p className="text-sm text-neutral-600 mb-4">
                {searchQuery || typeFilter !== 'all' 
                  ? 'No records match your search criteria. Try adjusting your filters.'
                  : 'No medical records have been created yet.'}
              </p>
              <Link to="/medical-records/new" className="btn-primary">
                Create New Record
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MedicalRecords;