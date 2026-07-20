import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, User, Phone, Car, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleNo, setVehicleNo] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(email, password, name, phone, vehicleNo);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#0B1120] py-28 px-4 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl"></div>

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
          <p className="text-sm text-white/50">Register to initiate smart fuel pre-booking.</p>
        </div>

        {/* REGISTRATION CARD */}
        <div className="glass-card p-8 border border-white/10 shadow-2xl relative">
          <h2 className="text-xl font-bold text-white mb-6">Create Account</h2>
          
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-sm text-red-400 mb-6">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-3 h-5 w-5 text-white/30" />
                <input
                  type="text"
                  required
                  placeholder="Sarah Connor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3 h-5 w-5 text-white/30" />
                <input
                  type="email"
                  required
                  placeholder="sarah@cyberdyne.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-3 h-5 w-5 text-white/30" />
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">Primary Vehicle Plate No.</label>
              <div className="relative">
                <Car className="absolute left-4 top-3 h-5 w-5 text-white/30" />
                <input
                  type="text"
                  placeholder="TX-800-CYBER (Optional)"
                  value={vehicleNo}
                  onChange={(e) => setVehicleNo(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3 h-5 w-5 text-white/30" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full group mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3 text-sm font-semibold text-white glow-orange-hover disabled:opacity-50 disabled:pointer-events-none transition-all"
            >
              {loading ? 'Registering...' : 'Register'}
              {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-primary font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
export default Register;
