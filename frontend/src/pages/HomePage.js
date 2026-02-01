import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700">
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">SkillHub</div>
          <div className="space-x-4">
            {user ? (
              <>
                <span className="text-gray-700">Welcome, {user.firstName}</span>
                <button
                  onClick={() => {
                    localStorage.clear();
                    window.location.href = '/login';
                  }}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Welcome to SkillHub</h1>
          <p className="text-xl text-gray-100 mb-8">
            Revolutionizing job hiring through skill-based assessments
          </p>

          {!user && (
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate('/login')}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600"
              >
                Login
              </button>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">For Applicants</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Browse verified job listings</li>
              <li>✓ One-click application process</li>
              <li>✓ Skill-based assessments</li>
              <li>✓ Real-time feedback & scores</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">For Companies</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Post verified job listings</li>
              <li>✓ Create custom assessments</li>
              <li>✓ Auto-evaluate candidates</li>
              <li>✓ Smart candidate ranking</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Platform</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 100% Verified Companies</li>
              <li>✓ Transparent Process</li>
              <li>✓ Real-time Updates</li>
              <li>✓ Secure & Scalable</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
