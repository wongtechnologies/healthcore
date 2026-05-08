import { Link } from 'react-router-dom';
import { Hospital, User, LogIn, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currUser) => {
      setUser(currUser);
    });
    return unsubscribe;
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Departments', path: '/departments' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Book Appointment', path: '/booking' },
  ];

  return (
    <nav id="main-nav" className="bg-white border-b border-medical-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link id="logo-link" to="/" className="flex items-center space-x-2">
              <div className="bg-medical-400 p-2 rounded-xl text-medical-900 font-bold">
                <Hospital className="h-6 w-6" />
              </div>
              <span className="font-display font-bold text-xl text-slate-800 tracking-tight">VitalCare</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                id={`nav-${link.name.toLowerCase().replace(' ', '-')}`}
                to={link.path}
                className="text-slate-500 hover:text-medical-600 font-bold text-sm uppercase tracking-widest transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-4">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 text-medical-600 hover:text-medical-700 font-bold text-sm uppercase tracking-widest"
                  >
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-emerald-50 text-medical-700 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-medical-100 transition-all border border-medical-100"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    id="login-btn"
                    to="/login"
                    className="text-slate-500 hover:text-medical-600 font-bold text-sm uppercase tracking-widest"
                  >
                    Login
                  </Link>
                  <Link
                    id="signup-btn"
                    to="/signup"
                    className="bg-medical-600 text-white px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-medical-700 transition-all shadow-lg shadow-medical-600/20"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-700 hover:text-medical-700 hover:bg-slate-50 rounded-md"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col space-y-3">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-center font-medium text-slate-700 border border-slate-200 rounded-lg"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="px-3 py-3 text-center font-medium text-white bg-slate-600 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-center font-medium text-slate-700 border border-slate-200 rounded-lg"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-center font-medium text-white bg-medical-700 rounded-lg"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
