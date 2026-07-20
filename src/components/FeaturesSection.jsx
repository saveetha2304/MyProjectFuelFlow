import React from 'react';
import { motion } from 'framer-motion';
import { CalendarRange, Activity, ShieldCheck, FileDown, Database, BarChart3, HelpCircle } from 'lucide-react';

export const FeaturesSection = () => {
  const features = [
    {
      title: 'Online Fuel Booking',
      desc: 'Reserve fuel volume beforehand. Pick date, fuel type, and quantity, then receive a secure scan-and-fill QR code.',
      icon: CalendarRange,
      glow: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]'
    },
    {
      title: 'Live Price Dynamics',
      desc: 'Keep track of daily Petrol & Diesel price swings. Dynamic live price adjustments populate instantly on dashboards.',
      icon: Activity,
      glow: 'hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]'
    },
    {
      title: 'Secure Authentication',
      desc: 'Identity verification powered by Supabase Auth. Safe logins, custom profiles, and role-based client or admin accesses.',
      icon: ShieldCheck,
      glow: 'hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]'
    },
    {
      title: 'Digital Invoices',
      desc: 'Automatic generation of digital invoice receipts with transaction IDs. Downloadable as formatted PDFs immediately.',
      icon: FileDown,
      glow: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]'
    },
    {
      title: 'Stock Management',
      desc: 'Smart volumetric fuel stock tracking. Real-time stock alarms trigger immediately if levels slide under safety thresholds.',
      icon: Database,
      glow: 'hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]'
    },
    {
      title: 'Advanced Reporting',
      desc: 'In-depth sales audits, daily net margins, user feedback, and booking trends generated via analytical charts.',
      icon: BarChart3,
      glow: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#0B1120] to-[#040814]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-primary uppercase tracking-wider mb-4"
          >
            Capabilities
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight"
          >
            Engineered for <span className="bg-gradient-to-r from-brand-primary to-orange-500 bg-clip-text text-transparent">Enterprise Performance</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg mt-4"
          >
            Explore a set of features built to streamline petrol bunk logistics, payments, and management.
          </motion.p>
        </div>

        {/* FEATURES GRID */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`glass-card p-8 group relative overflow-hidden transition-all duration-500 border border-white/5 hover:border-brand-primary/20 ${feat.glow}`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-3xl"></div>
                
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/5 group-hover:border-brand-primary/30 group-hover:bg-brand-primary/5 transition-all text-white group-hover:text-brand-primary duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
export default FeaturesSection;
