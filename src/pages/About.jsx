import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldAlert, Award, TrendingUp, Zap } from 'lucide-react';

export const About = () => {
  const values = [
    {
      title: 'Dynamic Innovation',
      desc: 'Harnessing advanced telemetry and AI estimators to price and manage fuel flows efficiently.',
      icon: Zap
    },
    {
      title: 'Bank-Grade Security',
      desc: 'Encrypted Supabase database systems keeping transactional payment ledgers secure.',
      icon: ShieldAlert
    },
    {
      title: 'Customer Simplicity',
      desc: 'Creating an Apple-like smooth fueling experience with QR confirmations under 60 seconds.',
      icon: Award
    }
  ];

  return (
    <div className="py-32 bg-[#0B1120] relative overflow-hidden min-h-screen">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl"></div>

      <div className="mx-auto max-w-5xl px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Our Identity</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Pioneering the Future of <span className="bg-gradient-to-r from-brand-primary to-orange-500 bg-clip-text text-transparent">Smart Fueling</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            FUEL FLOW is a premium web ecosystem designed to replace slow, outdated gas station workflows with smart pre-booking, automated stock logic, and detailed analytical audits.
          </p>
        </div>

        {/* MISSION & VISION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-10 border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-3xl"></div>
            <div className="h-12 w-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary mb-6">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              To empower consumer vehicle owners and enterprise logistics fleets with instant, secure fuel booking interfaces, removing payment and queue frictions from petrol bunk operations.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-10 border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-bl-3xl"></div>
            <div className="h-12 w-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent mb-6">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              To define the global software layer for smart cities, integrating vehicle-level payment gateways, smart pump telemetry, and instant analytical audits into one unified dashboard.
            </p>
          </motion.div>
        </div>

        {/* CORE VALUES */}
        <div className="mb-20">
          <h2 className="text-3xl font-black text-white text-center mb-12">Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="glass p-8 rounded-2xl border border-white/5 text-center">
                  <div className="mx-auto h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3">{v.title}</h4>
                  <p className="text-xs text-white/40 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* WHY FUEL FLOW & BUSINESS GROWTH */}
        <div className="glass-card p-10 lg:p-14 border border-white/5 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="absolute top-0 left-0 w-40 h-40 bg-brand-primary/5 blur-2xl"></div>
          
          <div className="lg:col-span-8 text-left space-y-4">
            <h3 className="text-2xl font-bold text-white">Driving Real-World Efficiency</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Whether you are an individual wanting to check daily price shifts and quickly pre-pay, or a petrol station administrator wanting to check revenue trend sheets and receive low stock alerts, FUEL FLOW brings a sleek enterprise dashboard directly to your browser.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="flex items-center gap-3 bg-brand-primary/10 border border-brand-primary/20 px-6 py-4 rounded-2xl text-brand-primary font-bold">
              <TrendingUp className="h-5 w-5 animate-pulse" />
              <span>Smart Scaling</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
export default About;
