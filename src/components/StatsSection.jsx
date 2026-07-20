import React from 'react';
import { motion } from 'framer-motion';
import { Users, CreditCard, ShieldCheck, Clock } from 'lucide-react';

export const StatsSection = () => {
  const stats = [
    { id: 1, value: '10K+', label: 'Active Customers', desc: 'Trusting Fuel Flow daily', icon: Users, color: 'text-brand-primary' },
    { id: 2, value: '150K+', label: 'Fuel Transactions', desc: 'Processed frictionlessly', icon: CreditCard, color: 'text-brand-accent' },
    { id: 3, value: '99.9%', label: 'Secure Payments', desc: 'Bank-grade encryption', icon: ShieldCheck, color: 'text-green-400' },
    { id: 4, value: '24/7', label: 'Bunk Service', desc: 'Smart pumps open always', icon: Clock, color: 'text-brand-primary' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <div className="py-12 border-y border-white/5 bg-[#0B1120]/40 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={stat.id} 
                variants={itemVariants}
                className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-transparent hover:border-white/5 transition-all duration-300 group"
              >
                <div className="mb-4 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-brand-primary/30 group-hover:bg-brand-primary/5 transition-all">
                  <Icon className="h-6 w-6 text-brand-primary group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="text-3xl lg:text-4xl font-black text-white tracking-tight">{stat.value}</h4>
                <p className="text-sm font-semibold text-white/95 mt-2">{stat.label}</p>
                <p className="text-xs text-white/40 mt-1">{stat.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};
export default StatsSection;
