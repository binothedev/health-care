import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  BellRing, 
  ChevronDown, 
  LogOut, 
  User, 
  Settings,
  Stethoscope
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Stethoscope className="h-8 w-8 text-primary-500" />
              <span className="ml-2 text-xl font-semibold text-primary-700">MediCare</span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {/* Notifications */}
            <div className="relative">
              <button 
                className="p-2 rounded-full text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <BellRing className="h-5 w-5" />
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-accent-500"></span>
              </button>
              
              {/* Notification dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white shadow-dropdown rounded-md z-10 animate-fade-in">
                  <div className="p-4 border-b border-neutral-200">
                    <h3 className="text-lg font-semibold">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    <div className="p-4 border-b border-neutral-100 hover:bg-neutral-50">
                      <p className="text-sm font-medium">New appointment scheduled</p>
                      <p className="text-xs text-neutral-500 mt-1">Sarah Johnson - Today at 10:30 AM</p>
                    </div>
                    <div className="p-4 border-b border-neutral-100 hover:bg-neutral-50">
                      <p className="text-sm font-medium">Medical record updated</p>
                      <p className="text-xs text-neutral-500 mt-1">Michael Brown - Yesterday at 3:45 PM</p>
                    </div>
                  </div>
                  <div className="p-2 border-t border-neutral-200">
                    <button className="w-full text-center text-sm text-primary-600 hover:text-primary-800 p-2">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User menu */}
            <div className="relative ml-3">
              <button 
                className="flex items-center text-sm px-3 py-2 rounded-md hover:bg-neutral-100"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden mr-2">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
                  ) : (
                    <User className="h-5 w-5 text-primary-700" />
                  )}
                </div>
                <span className="font-medium text-neutral-700">{user?.name || 'User'}</span>
                <ChevronDown className="ml-1 h-4 w-4 text-neutral-500" />
              </button>
              
              {/* User dropdown */}
              {userMenuOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-dropdown bg-white z-10 animate-fade-in">
                  <div className="py-1">
                    <Link 
                      to="/profile" 
                      className="flex items-center px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="mr-2 h-4 w-4" />
                      Your Profile
                    </Link>
                    <Link 
                      to="/settings" 
                      className="flex items-center px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                    <button 
                      className="flex w-full items-center px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button 
              className="p-2 rounded-md text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 animate-slide-down">
          <div className="pt-4 pb-3 border-t border-neutral-200">
            <div className="flex items-center px-4">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full" />
                ) : (
                  <User className="h-6 w-6 text-primary-700" />
                )}
              </div>
              <div className="ml-3">
                <div className="text-base font-medium text-neutral-800">{user?.name || 'User'}</div>
                <div className="text-sm font-medium text-neutral-500">{user?.email || ''}</div>
              </div>
              <button 
                className="ml-auto p-1 rounded-full text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <BellRing className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 space-y-1 px-2">
              <Link 
                to="/profile" 
                className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:bg-neutral-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Your Profile
              </Link>
              <Link 
                to="/settings" 
                className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:bg-neutral-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Settings
              </Link>
              <button 
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:bg-neutral-100"
                onClick={handleLogout}
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Notifications */}
      {notificationsOpen && mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 animate-slide-down">
          <div className="p-4 border-b border-neutral-200">
            <h3 className="text-lg font-semibold">Notifications</h3>
          </div>
          <div className="max-h-80 overflow-y-auto">
            <div className="p-4 border-b border-neutral-100">
              <p className="text-sm font-medium">New appointment scheduled</p>
              <p className="text-xs text-neutral-500 mt-1">Sarah Johnson - Today at 10:30 AM</p>
            </div>
            <div className="p-4 border-b border-neutral-100">
              <p className="text-sm font-medium">Medical record updated</p>
              <p className="text-xs text-neutral-500 mt-1">Michael Brown - Yesterday at 3:45 PM</p>
            </div>
          </div>
          <div className="p-2 border-t border-neutral-200">
            <button 
              className="w-full text-center text-sm text-primary-600 hover:text-primary-800 p-2"
              onClick={() => setNotificationsOpen(false)}
            >
              Close notifications
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;