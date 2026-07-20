import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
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
            <h2 className="text-xl font-bold text-white">Reset Password</h2>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm text-white/50 leading-relaxed">
                Enter your email address and we'll send you a link to reset your password.
              </p>
              <div>
                <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-white/30" />
                  <input
                    type="email"
                    required
                    placeholder="sarah@cyberdyne.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3.5 text-sm font-semibold text-white glow-orange-hover disabled:opacity-50 transition-all"
              >
                <Send className="h-4 w-4" />
                {loading ? 'Sending Request...' : 'Send Recovery Link'}
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Check Your Inbox</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                We have sent a temporary password recovery link to <span className="text-brand-primary font-medium">{email}</span>. Please verify your inbox to reset credentials.
              </p>
              <Link
                to="/login"
                className="inline-block mt-4 text-sm font-semibold text-brand-primary hover:underline"
              >
                Back to Login
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default ForgotPassword;
