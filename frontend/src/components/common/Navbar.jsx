import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, User, LogOut, PlusCircle, LayoutDashboard, History, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="border-b border-[#E8D7B5] bg-[#FFF4DE]/95 backdrop-blur-md sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center space-x-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-[#1C1917] flex items-center justify-center text-[#FFF4DE] shadow-warm-xs group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-4 h-4 text-[#FDE68A]" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-base sm:text-lg font-bold text-[#1C1917] tracking-tight">
                InterviewCoach
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] tracking-wider uppercase font-mono">
                AI
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          {isAuthenticated ? (
            <div className="hidden md:flex items-center space-x-1.5">
              <Link
                to="/dashboard"
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                  isActive('/dashboard')
                    ? 'bg-white text-[#1C1917] border border-[#E8D7B5] shadow-warm-xs'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF3E3]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-[#B45309]" />
                Dashboard
              </Link>
              <Link
                to="/history"
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                  isActive('/history')
                    ? 'bg-white text-[#1C1917] border border-[#E8D7B5] shadow-warm-xs'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF3E3]'
                }`}
              >
                <History className="w-4 h-4 text-[#78716C]" />
                History
              </Link>
              <Link
                to="/interview/setup"
                className="ml-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#1C1917] hover:bg-[#292524] text-[#FFF4DE] shadow-warm-sm transition-all flex items-center gap-1.5 active:scale-[0.99]"
              >
                <PlusCircle className="w-4 h-4 text-[#FDE68A]" />
                New Interview
              </Link>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-2.5">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF3E3] rounded-xl transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#1C1917] hover:bg-[#292524] text-[#FFF4DE] shadow-warm-sm transition-all"
              >
                Get Started Free
              </Link>
            </div>
          )}

          {/* User Profile & Logout (Desktop) */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-2.5 border-l border-[#E8D7B5] pl-3.5">
              <Link
                to="/profile"
                className="flex items-center space-x-2 text-sm text-[#44403C] hover:text-[#1C1917] transition-colors p-1 rounded-xl hover:bg-[#FAF3E3]"
              >
                <div className="w-8 h-8 rounded-full bg-white border border-[#E8D7B5] flex items-center justify-center text-[#B45309] font-bold shadow-warm-xs">
                  {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                </div>
                <span className="font-semibold">{user?.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                title="Log Out"
                className="p-2 text-[#78716C] hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF3E3]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8D7B5] bg-[#FFF4DE] px-4 pt-3 pb-5 space-y-2 shadow-warm-md">
          {isAuthenticated ? (
            <>
              <div className="px-3 py-2 border-b border-[#E8D7B5] text-xs font-medium text-[#78716C]">
                Signed in as <span className="text-[#1C1917] font-bold">{user?.name}</span>
              </div>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF3E3]"
              >
                Dashboard
              </Link>
              <Link
                to="/history"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF3E3]"
              >
                Interview History
              </Link>
              <Link
                to="/interview/setup"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-bold bg-[#1C1917] text-[#FFF4DE] text-center"
              >
                Start New Interview
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF3E3]"
              >
                Profile & Settings
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF3E3]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-bold bg-[#1C1917] text-[#FFF4DE] text-center"
              >
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
