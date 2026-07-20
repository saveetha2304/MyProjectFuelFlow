import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Award, Sparkles, HelpCircle } from 'lucide-react';
import { LivePriceCard } from '../components/LivePriceCard';
import { StatsSection } from '../components/StatsSection';
import { FeaturesSection } from '../components/FeaturesSection';

export const Home = () => {
  const contentRef = useRef(null);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full">
      
      {/* HERO SECTION */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Fullscreen Dusk Cinematic Petrol Bunk Image with 60% overlay and slight blur */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=2000&auto=format&fit=crop')",
            filter: 'brightness(0.35) blur(1.5px)'
          }}
        />

        {/* Dynamic ambient lights */}
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-primary/10 blur-3xl animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full bg-brand-accent/15 blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>

        {/* Hero Content Grid */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 pt-28 pb-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content (Left side) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-primary/20 border border-brand-primary/30 text-xs font-bold text-white uppercase tracking-wider glow-orange"
            >
              <Sparkles className="h-3 w-3 text-brand-primary" />
              Intelligence meets Fueling
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight"
            >
              Smart Fueling <br className="hidden sm:inline" />
              for a <span className="bg-gradient-to-r from-brand-primary to-orange-500 bg-clip-text text-transparent">Smarter Tomorrow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Book fuel online, manage purchases effortlessly, view live fuel prices, and enjoy a seamless fueling experience with FUEL FLOW.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <Link
                to="/book-fuel"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-orange-600 px-7 py-4 text-sm font-semibold text-white glow-orange-hover"
              >
                Book Fuel Now
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={scrollToContent}
                className="rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-6 py-4 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/20 transition-all"
              >
                View Fuel Prices
              </button>
            </motion.div>
          </div>

          {/* Floating Live Fuel Card (Right side) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
              className="w-full max-w-sm"
            >
              <LivePriceCard />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <button 
            onClick={scrollToContent}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/55 hover:text-white hover:border-brand-primary/30 transition-all animate-bounce"
          >
            <ChevronDown className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* RENDER DYNAMIC CORE SECTIONS */}
      <div ref={contentRef} className="scroll-mt-20">
        
        {/* Floating statistics block */}
        <StatsSection />

        {/* Core Capabilities */}
        <FeaturesSection />

        {/* PROMO SECTION */}
        <section className="py-24 bg-[#040814] relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-primary/5 blur-3xl"></div>
          
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="glass-card p-12 lg:p-16 border border-white/5 flex flex-col lg:flex-row items-center justify-between gap-12 relative">
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-brand-primary/10 to-transparent rounded-tl-3xl"></div>
              
              <div className="space-y-4 max-w-2xl text-left">
                <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Premium Access</span>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Ready to upgrade your fleet logisitical flows?
                </h2>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                  Join thousands of drivers and fleet managers already experiencing instant digital invoices, real-time stock notifications, and rapid over-the-counter QR fueling.
                </p>
              </div>

              <div className="flex shrink-0 gap-4">
                <Link
                  to="/register"
                  className="rounded-full bg-gradient-to-r from-brand-primary to-orange-600 px-6 py-3.5 text-sm font-semibold text-white glow-orange-hover"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
export default Home;
