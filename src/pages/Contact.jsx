import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate contact submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  return (
    <div className="py-32 bg-[#0B1120] relative overflow-hidden min-h-screen">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      
      <div className="mx-auto max-w-6xl px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Connect With Us</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Get in <span className="bg-gradient-to-r from-brand-primary to-orange-500 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Have questions about fleet integration, fuel provisioning systems, or corporate contracts? Submit a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* CONTACT INFO (Left Side) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="glass-card p-8 border border-white/5 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-3xl"></div>
              
              <h3 className="text-xl font-bold text-white mb-6">FUEL FLOW Head Office</h3>
              
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Physical Address</h4>
                  <p className="text-xs text-white/50 mt-1 leading-relaxed">
                    Suite 405, Tesla Boulevard, Cupertino, CA 95014
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Telephone Support</h4>
                  <p className="text-xs text-white/50 mt-1">
                    +1 (555) FUEL-FLOW
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Email Address</h4>
                  <p className="text-xs text-white/50 mt-1">
                    support@fuelflow.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Working Hours</h4>
                  <p className="text-xs text-white/50 mt-1 leading-relaxed">
                    Pump Lanes: 24/7/365 Available<br />
                    Office Support: Mon - Fri | 09:00 - 18:00
                  </p>
                </div>
              </div>
            </div>

            {/* MOCK MAP MOCKUP */}
            <div className="h-56 rounded-[25px] overflow-hidden border border-white/10 relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop')",
                  filter: 'grayscale(0.7) contrast(1.2)'
                }}
              />
              <div className="absolute inset-0 bg-[#0B1120]/60 mix-blend-multiply"></div>
              
              {/* Floating map marker */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-brand-primary/20 border border-brand-primary flex items-center justify-center text-white glow-orange animate-bounce">
                    <MapPin className="h-6 w-6 text-brand-primary fill-brand-primary/20" />
                  </div>
                  <span className="text-xs font-bold text-white bg-[#0B1120]/90 border border-white/10 px-3 py-1 rounded-full mt-2 backdrop-blur-sm">
                    FUEL FLOW HQ
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT FORM (Right Side) */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 lg:p-10 border border-white/10 shadow-2xl relative">
              <h3 className="text-xl font-bold text-white mb-6">Send Message</h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">Message Transmitted</h4>
                  <p className="text-sm text-white/50 leading-relaxed max-w-sm mx-auto">
                    Your inquiry has been successfully sent to our administration team. We will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-block mt-4 text-xs font-semibold text-brand-primary hover:underline border border-brand-primary/20 px-4 py-2 rounded-xl bg-brand-primary/5 hover:bg-brand-primary/10 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah Connor"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@cyberdyne.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Message Content</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe your inquiry..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-brand-primary transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3.5 text-sm font-semibold text-white glow-orange-hover disabled:opacity-50 transition-all"
                  >
                    <Send className="h-4 w-4" />
                    {loading ? 'Transmitting...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
export default Contact;
