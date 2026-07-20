import React from 'react';
import { Link } from 'react-router-dom';
import { Fuel } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="bg-[#040814] border-t border-white/5 py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* BRAND COLUMN */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-orange-600 glow-orange">
                <Fuel className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-wider text-white">
                FUEL <span className="text-brand-primary">FLOW</span>
              </span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Next-generation enterprise bunk management. Book fuel online, view live analytics, and experience cinematic, friction-free fuel provisioning.
            </p>
            <div className="flex gap-4 pt-2">
              <motion.a whileHover={{ scale: 1.1, color: '#F97316' }} href="#" className="text-white/40 transition-colors" aria-label="Twitter">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, color: '#F97316' }} href="#" className="text-white/40 transition-colors" aria-label="Instagram">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, color: '#F97316' }} href="#" className="text-white/40 transition-colors" aria-label="LinkedIn">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, color: '#F97316' }} href="#" className="text-white/40 transition-colors" aria-label="GitHub">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </motion.a>
            </div>
          </div>


          {/* QUICK LINKS */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>
                <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-primary transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-primary transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>
                <Link to="/book-fuel" className="hover:text-brand-primary transition-colors">Online Fuel Booking</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-brand-primary transition-colors">Client Dashboard</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-brand-primary transition-colors">Admin Analytics</Link>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">Smart Fuel Pumps</a>
              </li>
            </ul>
          </div>

          {/* LEGAL & INFO */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>HQ: Suite 405, Tesla Boulevard, CA</li>
              <li>Phone: +1 (555) FUEL-FLOW</li>
              <li>Email: support@fuelflow.com</li>
              <li>Hours: 24/7/365 Available</li>
            </ul>
          </div>
        </div>

        <hr className="border-white/5 my-12" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} FUEL FLOW Technologies Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
