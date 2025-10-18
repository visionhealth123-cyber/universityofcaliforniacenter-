import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import UCCentreLogo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAcademicsOpen, setIsAcademicsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="flex space-x-6">
              <a href="#" className="hover:text-blue-200 transition-colors">Students</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Faculty</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Staff</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Alumni</a>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:text-blue-200 transition-colors">Directory</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Maps</a>
              <a href="mailto:info@universityofcalifornia.center" className="hover:text-blue-200 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="block hover:opacity-80 transition-opacity">
              <UCCentreLogo />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative">
              <button 
                className={`flex items-center transition-colors ${
                  isActive('/academics') ? 'text-blue-900 font-semibold' : 'text-gray-700 hover:text-blue-900'
                }`}
                onMouseEnter={() => setIsAcademicsOpen(true)}
                onMouseLeave={() => setIsAcademicsOpen(false)}
              >
                Academics
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {isAcademicsOpen && (
                <div 
                  className="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg border z-50"
                  onMouseEnter={() => setIsAcademicsOpen(true)}
                  onMouseLeave={() => setIsAcademicsOpen(false)}
                >
                  <div className="py-2">
                    <Link to="/academics" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Schools & Colleges</Link>
                    <Link to="/courses" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Course Catalog</Link>
                    <Link to="/undergraduate-programs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Undergraduate Programs</Link>
                    <Link to="/graduate-programs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Graduate Programs</Link>
                    <Link to="/phd-programs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">PhD Programs</Link>
                    <Link to="/online-learning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Online Learning</Link>
                  </div>
                </div>
              )}
            </div>
            <Link 
              to="/research" 
              className={`transition-colors ${
                isActive('/research') ? 'text-blue-900 font-semibold' : 'text-gray-700 hover:text-blue-900'
              }`}
            >
              Research
            </Link>
            <Link 
              to="/admissions" 
              className={`transition-colors ${
                isActive('/admissions') ? 'text-blue-900 font-semibold' : 'text-gray-700 hover:text-blue-900'
              }`}
            >
              Admissions
            </Link>
            <Link 
              to="/campus-life" 
              className={`transition-colors ${
                isActive('/campus-life') ? 'text-blue-900 font-semibold' : 'text-gray-700 hover:text-blue-900'
              }`}
            >
              Campus Life
            </Link>
            <Link 
              to="/about" 
              className={`transition-colors ${
                isActive('/about') ? 'text-blue-900 font-semibold' : 'text-gray-700 hover:text-blue-900'
              }`}
            >
              About
            </Link>
            <div className="flex items-center">
              <Search className="h-5 w-5 text-gray-500" />
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 py-2 space-y-2">
            <Link to="/academics" className="block py-2 text-gray-700 hover:text-blue-900" onClick={() => setIsMenuOpen(false)}>Academics</Link>
            <Link to="/research" className="block py-2 text-gray-700 hover:text-blue-900" onClick={() => setIsMenuOpen(false)}>Research</Link>
            <Link to="/admissions" className="block py-2 text-gray-700 hover:text-blue-900" onClick={() => setIsMenuOpen(false)}>Admissions</Link>
            <Link to="/campus-life" className="block py-2 text-gray-700 hover:text-blue-900" onClick={() => setIsMenuOpen(false)}>Campus Life</Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:text-blue-900" onClick={() => setIsMenuOpen(false)}>About</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;