import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, ArrowRight, ShieldCheck, UserCheck, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const profile = await login(email, password);
      if (profile.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const autofill = (role) => {
    if (role === 'admin') {
      setEmail('admin@fuelflow.com');
      setPassword('admin123');
    } else {
      setEmail('user@fuelflow.com');
      setPassword('user123');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#0B1120] py-28 px-4 overflow-hidden">
      {/* Cinematic Blur Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md z-10"
      >
        {/* LOGO */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-orange-600 glow-orange">
              <span className="text-white font-black text-xl">FF</span>
            </div>
            <span className="text-2xl font-black tracking-widest text-white">
              FUEL <span className="text-brand-primary">FLOW</span>
            </span>
          </Link>
          <p className="text-sm text-white/50">Enter the next dimension of fuel provisioning.</p>
        </div>

        {/* DEMO ACCOUNTS QUICK-FILL */}
        <div className="glass p-4 rounded-2xl mb-6 border border-white/5 space-y-2">
          <p className="text-xs font-bold text-brand-primary uppercase tracking-wider text-center">Demo Quick Login</p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <button
              onClick={() => autofill('admin')}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-brand-primary/30 transition-all text-white font-medium"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" />
              Admin Portal
            </button>
            <button
              onClick={() => autofill('user')}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-brand-primary/30 transition-all text-white font-medium"
            >
              <UserCheck className="h-3.5 w-3.5 text-brand-accent" />
              Customer Portal
            </button>
          </div>
        </div>

        {/* LOGIN FORM */}
        <div className="glass-card p-8 border border-white/10 shadow-2xl relative">
          <h2 className="text-xl font-bold text-white mb-6">Sign In</h2>
          
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-sm text-red-400 mb-6">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-5 w-5 text-white/30" />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider">Password</label>
                <Link to="/forgot-password" className="text-xs text-brand-primary hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 h-5 w-5 text-white/30" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full group mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3.5 text-sm font-semibold text-white glow-orange-hover disabled:opacity-50 disabled:pointer-events-none transition-all"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
              {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <p className="text-center text-sm text-white/40 mt-8">
            New to FUEL FLOW?{' '}
            <Link to="/register" className="text-brand-primary font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
export default Login;
