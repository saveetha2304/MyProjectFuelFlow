import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { ArrowUpRight, ArrowDownRight, Fuel, Calendar, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const LivePriceCard = () => {
  const [prices, setPrices] = useState(null);
  const [loading, setLoading] = useState(true);
  const [prevPrices, setPrevPrices] = useState({ petrol: 102.00, diesel: 93.80 });

  const fetchPrices = async () => {
    try {
      const data = await db.getFuelPrices();
      if (data) {
        // Set previous prices if they change to calculate trend
        if (prices) {
          setPrevPrices({ petrol: prices.petrol_price, diesel: prices.diesel_price });
        }
        setPrices(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    // Poll for prices every 15 seconds to simulate real-time updates
    const interval = setInterval(fetchPrices, 15000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading || !prices) {
    return (
      <div className="glass-card p-6 animate-pulse w-full max-w-sm border border-white/5">
        <div className="h-6 bg-white/10 rounded w-1/2 mb-4"></div>
        <div className="h-12 bg-white/10 rounded mb-3"></div>
        <div className="h-12 bg-white/10 rounded"></div>
      </div>
    );
  }

  const petrolDiff = prices.petrol_price - prevPrices.petrol;
  const dieselDiff = prices.diesel_price - prevPrices.diesel;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-card glow-blue relative p-6 w-full overflow-hidden border border-white/10"
    >
      {/* Background glow effects */}
      <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-brand-primary/10 blur-xl"></div>
      <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-brand-accent/10 blur-xl"></div>

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Fuel className="h-5 w-5 text-brand-primary animate-pulse" />
          <h3 className="font-bold text-white tracking-wide">Live Fuel Prices</h3>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-white/50 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
          <RefreshCw className="h-3 w-3 animate-spin" style={{ animationDuration: '4s' }} />
          Realtime
        </span>
      </div>

      <div className="space-y-4">
        {/* PETROL PRICE */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
          <div>
            <p className="text-xs font-semibold text-white/60 tracking-wider uppercase">Petrol (Octane 97)</p>
            <p className="text-2xl font-black text-white mt-1">
              ₹{prices.petrol_price.toFixed(2)}
              <span className="text-xs text-white/40 font-normal"> / Litre</span>
            </p>
          </div>
          <div className={`flex flex-col items-end ${petrolDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            <span className="flex items-center text-xs font-bold bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              {petrolDiff >= 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
              {petrolDiff >= 0 ? '+' : ''}{petrolDiff.toFixed(2)}
            </span>
            <span className="text-[10px] text-white/30 mt-1">vs yesterday</span>
          </div>
        </div>

        {/* DIESEL PRICE */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
          <div>
            <p className="text-xs font-semibold text-white/60 tracking-wider uppercase">Diesel (EcoShield)</p>
            <p className="text-2xl font-black text-white mt-1">
              ₹{prices.diesel_price.toFixed(2)}
              <span className="text-xs text-white/40 font-normal"> / Litre</span>
            </p>
          </div>
          <div className={`flex flex-col items-end ${dieselDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            <span className="flex items-center text-xs font-bold bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              {dieselDiff >= 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
              {dieselDiff >= 0 ? '+' : ''}{dieselDiff.toFixed(2)}
            </span>
            <span className="text-[10px] text-white/30 mt-1">vs yesterday</span>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40">
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-brand-primary" />
          Last Updated:
        </span>
        <span>
          {new Date(prices.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({new Date(prices.updated_at).toLocaleDateString()})
        </span>
      </div>
    </motion.div>
  );
};
export default LivePriceCard;
