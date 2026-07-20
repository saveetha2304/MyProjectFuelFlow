import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fuel, QrCode, CreditCard, Receipt, Milestone, ChevronRight } from 'lucide-react';

export const Services = () => {
  const userSteps = [
    {
      step: '01',
      title: 'Digital Reservation',
      desc: 'Select petrol or diesel, set your exact liters, choose a scheduled date and time, and checkout.',
      icon: Fuel
    },
    {
      step: '02',
      title: 'Generate Fuel Pass',
      desc: 'Our system creates an encrypted, secure transaction pass with a custom QR code.',
      icon: QrCode
    },
    {
      step: '03',
      title: 'Scan & Provision',
      desc: 'Arrive at the FUEL FLOW smart pump lanes, scan your QR code at the pump screen, and fill up.',
      icon: CreditCard
    },
    {
      step: '04',
      title: 'Instant Invoice',
      desc: 'Pumping triggers automatic invoice compile. Save your digital invoice PDF directly.',
      icon: Receipt
    }
  ];

  return (
    <div className="py-32 bg-[#0B1120] relative overflow-hidden min-h-screen">
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      
      <div className="mx-auto max-w-6xl px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Solutions & Flows</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            Intelligent Fueling <span className="bg-gradient-to-r from-brand-primary to-orange-500 bg-clip-text text-transparent">Reimagined</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Discover a frictionless ecosystem engineered to link online bookings, physical smart pumps, and real-time dashboard analytics.
          </p>
        </div>

        {/* WORKFLOW TIMELINE */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-white text-center mb-16 flex items-center justify-center gap-2">
            <Milestone className="h-6 w-6 text-brand-primary" />
            The Smart Bunk Flow
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {userSteps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="relative group">
                  {/* Arrow Indicator on larger screens */}
                  {idx < 3 && (
                    <div className="hidden lg:block absolute top-12 -right-4 translate-x-1/2 z-20 text-white/20">
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  )}
                  
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="glass-card p-6 h-full border border-white/5 relative overflow-hidden text-left"
                  >
                    <div className="absolute top-3 right-4 text-3xl font-black text-white/5 select-none font-mono">
                      {s.step}
                    </div>
                    
                    <div className="h-10 w-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary mb-6 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs text-white/40 leading-relaxed">
                      {s.desc}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SERVICE CATEGORIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 text-left">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">Premium Fuel Quality</span>
            <h2 className="text-3xl font-black text-white leading-tight">
              State-of-the-Art fuels formulated for efficiency.
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Our pumps provision high-efficiency Octane 97 Petrol and EcoShield premium Diesel. Every drop is monitored through digital sensors to ensure density, purity, and volume accuracies.
            </p>
            <div className="flex gap-4">
              <Link
                to="/book-fuel"
                className="rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 px-6 py-3.5 text-sm font-semibold text-white glow-orange-hover"
              >
                Proceed to Booking
              </Link>
            </div>
          </div>
          <div className="glass-card p-8 border border-white/5 space-y-6 text-left">
            <h4 className="font-bold text-white text-lg">Supported Provisionings</h4>
            <hr className="border-white/5" />
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white/70">Online Fuel Pre-booking</span>
                <span className="text-xs text-brand-primary font-bold bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20">Supported</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white/70">OTC QR Code Scanning</span>
                <span className="text-xs text-brand-primary font-bold bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20">Supported</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white/70">Automated Stocks Telemetry</span>
                <span className="text-xs text-brand-primary font-bold bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20">Supported</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-white/70">PDF Invoice Downloads</span>
                <span className="text-xs text-brand-primary font-bold bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20">Supported</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
export default Services;
