import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, LayoutDashboard, Fuel, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
      scrolled 
        ? 'bg-[#0B1120]/75 backdrop-blur-md border-b border-white/5 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-orange-600 glow-orange"
          >
            <Fuel className="h-5 w-5 text-white" />
          </motion.div>
          <span className="text-xl font-bold tracking-wider text-white group-hover:text-brand-primary transition-colors">
            FUEL <span className="text-brand-primary">FLOW</span>
          </span>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative py-1 text-sm font-medium tracking-wide transition-colors duration-300 ${
                isActive(link.path) ? 'text-brand-primary' : 'text-white/70 hover:text-white'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-brand-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* AUTH BUTTONS / DASHBOARD ACTION */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 hover:border-brand-primary/30 transition-all"
              >
                <LayoutDashboard className="h-4 w-4 text-brand-primary" />
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-red-500/20 hover:text-red-400 hover:border-red-500/30 transition-all"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                to="/login" 
                className="text-sm font-medium text-white hover:text-brand-primary transition-colors px-3 py-2"
              >
                Login
              </Link>
              <Link
                to="/book-fuel"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-orange-600 px-5 py-2.5 text-sm font-semibold text-white glow-orange-hover"
              >
                Book Fuel
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          )}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden flex items-center gap-3">
          {user && (
            <Link
              to={user.role === 'admin' ? '/admin' : '/dashboard'}
              className="p-2 rounded-full bg-white/5 text-white"
              title="Dashboard"
            >
              <LayoutDashboard className="h-4 w-4" />
            </Link>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-white hover:bg-white/5 focus:outline-none"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden w-full bg-[#0B1120] border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-semibold ${
                    isActive(link.path) ? 'text-brand-primary' : 'text-white/70'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-white/5 my-2" />
              
              {user ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="h-10 w-10 rounded-full border border-brand-primary/30"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{user.name}</h4>
                      <p className="text-xs text-white/50">{user.email}</p>
                    </div>
                  </div>
                  <Link
                    to={user.role === 'admin' ? '/admin' : '/dashboard'}
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 py-3 text-sm font-medium text-white border border-white/10"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      handleLogout();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-950/20 border border-red-500/20 py-3 text-sm font-medium text-red-400"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center py-3 text-sm font-medium text-white border border-white/10 rounded-xl bg-white/5"
                  >
                    Login
                  </Link>
                  <Link
                    to="/book-fuel"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary py-3 text-sm font-semibold text-white glow-orange"
                  >
                    Book Fuel
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
export default Navbar;
