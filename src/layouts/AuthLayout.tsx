import { Outlet } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Stethoscope className="h-12 w-12 text-primary-500" />
        </div>
        <h2 className="mt-3 text-center text-3xl font-extrabold text-neutral-900">MediCare</h2>
        <p className="mt-2 text-center text-sm text-neutral-600">
          Healthcare Management System
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-card sm:rounded-lg sm:px-10">
          <Outlet />
        </div>
        <p className="mt-6 text-center text-xs text-neutral-500">
          &copy; {new Date().getFullYear()} MediCare Healthcare Solutions. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;