import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  ClipboardList,
  User,
  Settings,
  HelpCircle,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

const NavItem = ({ to, icon, label, isActive }: NavItemProps) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
      isActive 
        ? 'bg-primary-50 text-primary-700' 
        : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
    }`}
  >
    <span className="mr-3">{icon}</span>
    {label}
  </Link>
);

interface NavGroupProps {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const NavGroup = ({ label, icon, children }: NavGroupProps) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div>
      <button 
        className="w-full flex items-center px-4 py-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="mr-3">{icon}</span>
        {label}
        {isOpen ? (
          <ChevronDown className="ml-auto h-4 w-4" />
        ) : (
          <ChevronRight className="ml-auto h-4 w-4" />
        )}
      </button>
      {isOpen && (
        <div className="ml-6 space-y-1 mt-1">
          {children}
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuthStore();
  
  // Determine if the current path matches the nav item
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <div className="h-full bg-white border-r border-neutral-200 w-64 flex-shrink-0">
      <div className="h-full flex flex-col">
        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          <NavItem
            to="/dashboard"
            icon={<LayoutDashboard className="h-5 w-5" />}
            label="Dashboard"
            isActive={isActive('/dashboard')}
          />
          <NavItem
            to="/patients"
            icon={<Users className="h-5 w-5" />}
            label="Patients"
            isActive={isActive('/patients')}
          />
          <NavItem
            to="/appointments"
            icon={<Calendar className="h-5 w-5" />}
            label="Appointments"
            isActive={isActive('/appointments')}
          />
          <NavItem
            to="/medical-records"
            icon={<ClipboardList className="h-5 w-5" />}
            label="Medical Records"
            isActive={isActive('/medical-records')}
          />
          
          {/* Show admin section only for admin users */}
          {user?.role === 'admin' && (
            <NavGroup
              label="Administration"
              icon={<Settings className="h-5 w-5" />}
            >
              <NavItem
                to="/admin/users"
                icon={<User className="h-5 w-5" />}
                label="Staff Management"
                isActive={isActive('/admin/users')}
              />
              <NavItem
                to="/admin/settings"
                icon={<Settings className="h-5 w-5" />}
                label="System Settings"
                isActive={isActive('/admin/settings')}
              />
            </NavGroup>
          )}
        </nav>
        
        {/* Help and support section */}
        <div className="p-4 border-t border-neutral-200">
          <div className="bg-neutral-50 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <HelpCircle className="h-5 w-5 text-primary-500 mr-2" />
              <h3 className="text-sm font-medium text-neutral-800">Need help?</h3>
            </div>
            <p className="text-xs text-neutral-600 mb-3">
              Have questions or need assistance with the system?
            </p>
            <button className="w-full px-3 py-2 text-xs font-medium text-primary-700 bg-white border border-primary-300 rounded-md hover:bg-primary-50 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;