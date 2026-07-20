import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowLeft, ShieldCheck, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#0B1120] py-28 px-4 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-orange-600 glow-orange">
              <span className="text-white font-black text-xl">FF</span>
            </div>
            <span className="text-2xl font-black tracking-widest text-white">
              FUEL <span className="text-brand-primary">FLOW</span>
            </span>
          </Link>
        </div>

        <div className="glass-card p-8 border border-white/10 shadow-2xl relative">
          <div className="flex items-center gap-2 mb-6">
            <Link to="/login" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h2 className="text-xl font-bold text-white">Set New Password</h2>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-xs text-red-400 mb-5">
              {error}
            </div>
          )}

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">New Password</label>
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

              <div>
                <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3 h-5 w-5 text-white/30" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3 text-sm font-semibold text-white glow-orange-hover disabled:opacity-50 transition-all"
              >
                <ShieldCheck className="h-4 w-4" />
                {loading ? 'Updating Password...' : 'Save Password'}
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Password Updated</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Your credentials have been successfully updated. You can now use your new password.
              </p>
              <button
                onClick={() => navigate('/login')}
                className="w-full rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3 text-sm font-semibold text-white hover:opacity-90 transition-all"
              >
                Log In
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default ResetPassword;
