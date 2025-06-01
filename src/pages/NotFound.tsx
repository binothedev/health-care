import { Link } from 'react-router-dom';
import { Stethoscope, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-center items-center px-4">
      <Stethoscope className="h-16 w-16 text-primary-500 mb-4" />
      <h1 className="text-5xl font-bold text-neutral-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-neutral-800 mb-2">Page Not Found</h2>
      <p className="text-neutral-600 mb-8 text-center max-w-md">
        The page you are looking for might have been removed, had its name changed, 
        or is temporarily unavailable.
      </p>
      <Link to="/" className="btn-primary">
        <Home className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;