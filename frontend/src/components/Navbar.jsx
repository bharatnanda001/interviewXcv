import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, FileSearch, LineChart, Linkedin } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: <BrainCircuit className="w-5 h-5" /> },
    { name: 'Resume Analyzer', path: '/analyzer', icon: <FileSearch className="w-5 h-5" /> },
    { name: 'JD Matcher', path: '/job-match', icon: <LineChart className="w-5 h-5" /> },
    { name: 'LinkedIn Tool', path: '/linkedin', icon: <Linkedin className="w-5 h-5" /> },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <BrainCircuit className="w-8 h-8 text-primary-600" />
              <span className="font-bold text-xl text-gray-900">AI Resume Analyzer</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
