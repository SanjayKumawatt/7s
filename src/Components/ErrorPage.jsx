import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, MoveLeft, AlertTriangle } from 'lucide-react';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gray-50 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background Huge Text Effect */}
      <h1 className="text-[150px] md:text-[250px] font-extrabold text-gray-200 select-none absolute z-0 opacity-50">
        404
      </h1>

      {/* Main Content Card */}
      <div className="relative z-10 bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100 text-center max-w-lg w-full">
        
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-orange-100 rounded-full">
            <AlertTriangle className="text-orange-500 w-12 h-12" />
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          Lagta hai raasta bhatak gaye ho! Jo page aap dhund rahe ho wo shayad delete ho gaya hai ya uska address change ho gaya hai.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Go Back Button */}
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-all duration-300"
          >
            <MoveLeft size={18} />
            Go Back
          </button>

          {/* Home Button */}
          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Branding Footer Small */}
      <div className="absolute bottom-6 text-gray-400 text-xs font-medium tracking-wide">
        7SCRIPT TECHNOLOGIES PRIVATE LIMITED
      </div>
    </div>
  );
};

export default ErrorPage;