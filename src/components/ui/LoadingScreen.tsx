import { Stethoscope } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-50">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Stethoscope className="h-16 w-16 text-primary-500 animate-pulse" />
        </div>
        <h2 className="text-2xl font-semibold text-neutral-800 mb-2">
          Loading MediCare
        </h2>
        <p className="text-neutral-500">
          Please wait while we prepare your healthcare dashboard...
        </p>
        <div className="mt-6">
          <div className="w-32 h-1.5 bg-neutral-200 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-primary-500 rounded-full animate-[pulse_1.5s_ease-in-out_infinite] origin-left"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;