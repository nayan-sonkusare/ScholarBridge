import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, Heart } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2 text-indigo-600 font-bold text-xl">
            <GraduationCap className="h-7 w-7" />
            <span>ScholarBridge</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 transition">Home</Link>
            
            {!token ? (
              <>
                <Link to="/login" className="text-gray-600 hover:text-indigo-600 transition">Login</Link>
                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm">
                  Register
                </Link>
              </>
            ) : (
              <>
                {role === 'student' && (
                  <>
                    <Link to="/student/dashboard" className="text-gray-600 hover:text-indigo-600 transition">
                      Dashboard
                    </Link>
                    {/* Fixed Dedicated Route Link */}
                    <Link to="/student/saved" className="flex items-center space-x-1 text-gray-600 hover:text-indigo-600 transition">
                      <Heart className="h-4 w-4 text-red-500 fill-red-500" />
                      <span>Saved</span>
                    </Link>
                  </>
                )}
                
                {role === 'organization' && (
                  <Link to="/org/dashboard" className="text-gray-600 hover:text-indigo-600 transition">
                    Org Panel
                  </Link>
                )}
                
                {role === 'admin' && (
                  <Link to="/admin/dashboard" className="text-gray-600 hover:text-indigo-600 transition">
                    Admin Panel
                  </Link>
                )}
                
                <button 
                  onClick={handleLogout} 
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}