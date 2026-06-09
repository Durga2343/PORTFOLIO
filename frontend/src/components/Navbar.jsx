import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, LogOut, Menu, X, Code2, LayoutDashboard, FileEdit } from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [isOpen, setIsOpen] = useState(false);

  // Initialize and apply theme
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  // Render navigation links
  const navLinks = (
    <>
      <Link
        to="/"
        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
          isActive('/')
            ? 'text-primary dark:text-primary-light bg-primary-glow'
            : 'text-light-text/75 dark:text-dark-text/75 hover:text-primary dark:hover:text-primary-light'
        }`}
        onClick={() => setIsOpen(false)}
      >
        Home
      </Link>
      
      {isAuthenticated ? (
        <>
          <Link
            to="/dashboard"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive('/dashboard')
                ? 'text-primary dark:text-primary-light bg-primary-glow'
                : 'text-light-text/75 dark:text-dark-text/75 hover:text-primary dark:hover:text-primary-light'
            }`}
            onClick={() => setIsOpen(false)}
          >
            <LayoutDashboard size={16} />
            Dashboard
          </Link>
          <Link
            to="/builder"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive('/builder')
                ? 'text-primary dark:text-primary-light bg-primary-glow'
                : 'text-light-text/75 dark:text-dark-text/75 hover:text-primary dark:hover:text-primary-light'
            }`}
            onClick={() => setIsOpen(false)}
          >
            <FileEdit size={16} />
            Builder
          </Link>
          {user && (
            <a
              href={`/p/${user.username}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-lg text-sm font-medium text-light-text/75 dark:text-dark-text/75 hover:text-primary dark:hover:text-primary-light transition-all"
              onClick={() => setIsOpen(false)}
            >
              My Portfolio
            </a>
          )}
        </>
      ) : null}
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-light-bg/60 dark:bg-dark-bg/60 backdrop-blur-md border-b border-light-border dark:border-dark-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-light-text dark:text-dark-text">
            <span className="p-1.5 rounded-lg bg-gradient-to-tr from-primary to-primary-light text-white">
              <Code2 size={20} />
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-light dark:from-primary-light dark:to-purple-300">
              PortfoliUp
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:text-primary dark:hover:text-primary-light transition-all"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light dark:bg-primary dark:hover:bg-primary-light shadow-md dark:shadow-purple-glow/20 transition-all cursor-pointer"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-light-text dark:text-dark-text hover:text-primary dark:hover:text-primary-light transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:text-primary dark:hover:text-primary-light transition-all"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:text-primary dark:hover:text-primary-light transition-all"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-light-bg dark:bg-dark-bg border-b border-light-border dark:border-dark-border backdrop-blur-md px-4 pt-2 pb-4 space-y-3 flex flex-col transition-all">
          {navLinks}
          <hr className="border-light-border dark:border-dark-border my-2" />
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-500 transition-all"
            >
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <Link
                to="/login"
                className="text-center py-2 rounded-lg text-sm font-medium text-light-text dark:text-dark-text border border-light-border dark:border-dark-border hover:bg-light-card dark:hover:bg-dark-card transition-all"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="text-center py-2.5 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-all"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
