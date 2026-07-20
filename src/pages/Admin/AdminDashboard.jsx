import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/db';
import { CustomChart } from '../../components/CustomChart';
import {
  LayoutDashboard,
  Fuel,
  TrendingUp,
  AlertTriangle,
  History,
  Users,
  Settings,
  DollarSign,
  PlusCircle,
  FileDown,
  MessageSquare,
  Activity,
  Check,
  X,
  RefreshCw,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Database States
  const [profiles, setProfiles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [prices, setPrices] = useState({ petrol_price: 102.45, diesel_price: 94.20 });
  const [stock, setStock] = useState({ petrol_available: 10000, diesel_available: 12000, low_stock_threshold: 3000 });
  const [feedbackList, setFeedbackList] = useState([]);
  const [payments, setPayments] = useState([]);

  // Admin Input States
  const [inputPetrolPrice, setInputPetrolPrice] = useState(102.45);
  const [inputDieselPrice, setInputDieselPrice] = useState(94.20);
  const [addPetrolStock, setAddPetrolStock] = useState('');
  const [addDieselStock, setAddDieselStock] = useState('');
  const [priceSuccess, setPriceSuccess] = useState('');
  const [stockSuccess, setStockSuccess] = useState('');

  const loadData = async () => {
    try {
      const p = await db.getBookings(null, true);
      const pr = await db.getFuelPrices();
      const st = await db.getFuelStock();
      const fb = await db.getFeedback();
      const usr = mockProfilesList(); // Load profiles
      const pur = await db.getPurchases(null, true);
      const pay = await db.getPayments(true);

      setBookings(p);
      if (pr) {
        setPrices(pr);
        setInputPetrolPrice(pr.petrol_price);
        setInputDieselPrice(pr.diesel_price);
      }
      if (st) setStock(st);
      setFeedbackList(fb);
      setProfiles(usr);
      setPurchases(pur);
      setPayments(pay);
    } catch (e) {
      console.error(e);
    }
  };

  const mockProfilesList = () => {
    // Return profiles from localStorage mockDB
    return JSON.parse(localStorage.getItem('ff_profiles')) || [];
  };

  useEffect(() => {
    loadData();
  }, []);

  const handlePriceUpdate = async (e) => {
    e.preventDefault();
    setPriceSuccess('');
    try {
      await db.updateFuelPrices(inputPetrolPrice, inputDieselPrice, user?.name || 'Admin');
      setPriceSuccess('Prices updated, notification dispatched.');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();
    setStockSuccess('');
    const newPetrol = stock.petrol_available + (parseInt(addPetrolStock) || 0);
    const newDiesel = stock.diesel_available + (parseInt(addDieselStock) || 0);

    try {
      await db.updateFuelStock(newPetrol, newDiesel);
      setStockSuccess('Stock records updated.');
      setAddPetrolStock('');
      setAddDieselStock('');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookingAction = async (id, action) => {
    try {
      await db.updateBookingStatus(id, action);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleUserRole = async (userId) => {
    const list = [...profiles];
    const index = list.findIndex(p => p.id === userId);
    if (index > -1) {
      const nextRole = list[index].role === 'admin' ? 'user' : 'admin';
      list[index].role = nextRole;
      localStorage.setItem('ff_profiles', JSON.stringify(list));
      setProfiles(list);
    }
  };

  // Mock Report Downloader
  const handleDownloadReport = (format) => {
    alert(`Compiling FUEL FLOW analytics. Downloading report in .${format} format...`);
  };

  // Sidebar Menu Items
  const menuItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', name: 'Manage Bookings', icon: History },
    { id: 'prices', name: 'Update Pricing', icon: Activity },
    { id: 'stock', name: 'Fuel Stocks', icon: Fuel },
    { id: 'users', name: 'Manage Users', icon: Users },
    { id: 'reports', name: 'Sales Reports', icon: FileDown },
    { id: 'feedback', name: 'Customer Feedback', icon: MessageSquare }
  ];

  // Aggregated Sales Data for stats
  const totalRevenue = purchases.reduce((acc, curr) => acc + curr.amount, 0) + bookings.filter(b => b.status === 'completed').reduce((acc, curr) => acc + curr.amount, 0);
  const totalLiters = purchases.reduce((acc, curr) => acc + curr.quantity, 0) + bookings.filter(b => b.status === 'completed').reduce((acc, curr) => acc + curr.quantity, 0);
  const totalProfit = totalRevenue * 0.15; // 15% net profit calculation

  // Chart Seeds
  const salesHistoryChartData = [
    { name: 'Mon', revenue: 14500, profit: 2175 },
    { name: 'Tue', revenue: 18900, profit: 2835 },
    { name: 'Wed', revenue: 12400, profit: 1860 },
    { name: 'Thu', revenue: 22000, profit: 3300 },
    { name: 'Fri', revenue: 31000, profit: 4650 },
    { name: 'Sat', revenue: 45000, profit: 6750 },
    { name: 'Sun', revenue: totalRevenue > 0 ? totalRevenue : 38000, profit: totalProfit > 0 ? totalProfit : 5700 }
  ];

  const fuelVolumeData = [
    { name: 'Petrol (L)', Litres: purchases.filter(p => p.fuel_type === 'petrol').reduce((s, c) => s + c.quantity, 0) + 1200 },
    { name: 'Diesel (L)', Litres: purchases.filter(p => p.fuel_type === 'diesel').reduce((s, c) => s + c.quantity, 0) + 1800 }
  ];

  const peakHoursData = [
    { hour: '08 AM', bookings: 12 },
    { hour: '10 AM', bookings: 25 },
    { hour: '12 PM', bookings: 18 },
    { hour: '02 PM', bookings: 15 },
    { hour: '04 PM', bookings: 32 },
    { hour: '06 PM', bookings: 45 },
    { hour: '08 PM', bookings: 28 },
    { hour: '10 PM', bookings: 8 }
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR NAVIGATION (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card p-6 border border-white/5 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-12 w-12 rounded-full border border-brand-primary/30"
              />
              <div>
                <h3 className="font-bold text-white leading-tight">{user?.name}</h3>
                <span className="text-xs font-semibold text-brand-primary uppercase tracking-wide">Administrator</span>
              </div>
            </div>
            
            <hr className="border-white/5" />
            
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === item.id
                        ? 'bg-brand-primary/10 text-brand-primary border-l-2 border-brand-primary'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* LOW STOCK ALERTS IN SIDEBAR */}
          {(stock.petrol_available < stock.low_stock_threshold || stock.diesel_available < stock.low_stock_threshold) && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5 text-left space-y-3">
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                <AlertTriangle className="h-5 w-5 shrink-0 animate-bounce" />
                <span>Low Fuel Warning</span>
              </div>
              <div className="space-y-1.5 text-xs text-white/70">
                {stock.petrol_available < stock.low_stock_threshold && (
                  <p>Petrol stock critical: <strong>{stock.petrol_available} Litres</strong> available.</p>
                )}
                {stock.diesel_available < stock.low_stock_threshold && (
                  <p>Diesel stock critical: <strong>{stock.diesel_available} Litres</strong> available.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* DASHBOARD CONTENT (9 cols) */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            
            {/* OVERVIEW PANEL */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                {/* Admin Welcome Banner */}
                <div className="glass-card p-6 lg:p-8 border border-white/5 bg-gradient-to-r from-brand-secondary/40 to-transparent relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-xl"></div>
                  <h2 className="text-2xl font-black text-white">FUEL FLOW Control Room</h2>
                  <p className="text-sm text-white/50 mt-1">
                    Global pricing systems, bunk volumetric stocks, client transactions, and margins.
                  </p>
                </div>

                {/* Overviews Quick Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="glass-card p-4 border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block font-bold">Today's Revenue</span>
                    <strong className="text-xl lg:text-2xl font-black text-white mt-1 block">₹{totalRevenue.toFixed(2)}</strong>
                  </div>
                  <div className="glass-card p-4 border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block font-bold">Estimated Profit</span>
                    <strong className="text-xl lg:text-2xl font-black text-brand-primary mt-1 block">₹{totalProfit.toFixed(2)}</strong>
                  </div>
                  <div className="glass-card p-4 border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block font-bold">Total Litres Dispensed</span>
                    <strong className="text-xl lg:text-2xl font-black text-white mt-1 block">{totalLiters} L</strong>
                  </div>
                  <div className="glass-card p-4 border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block font-bold">Active Bookings</span>
                    <strong className="text-xl lg:text-2xl font-black text-white mt-1 block">
                      {bookings.filter(b => b.status === 'pending').length}
                    </strong>
                  </div>
                </div>

                {/* Recharts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="glass-card p-6 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold uppercase text-white/60 tracking-wider">Revenue & Margins (₹)</h3>
                    <CustomChart data={salesHistoryChartData} dataKeys={['revenue', 'profit']} colors={['#38BDF8', '#F97316']} height={230} type="area" />
                  </div>
                  <div className="glass-card p-6 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold uppercase text-white/60 tracking-wider">Volume Discharged (Litres)</h3>
                    <CustomChart data={fuelVolumeData} dataKeys={['Litres']} colors={['#F97316']} height={230} type="bar" xAxisKey="name" />
                  </div>
                </div>

                <div className="glass-card p-6 border border-white/5 space-y-4">
                  <h3 className="text-xs font-bold uppercase text-white/60 tracking-wider">Peak Booking Windows (Hourly Load)</h3>
                  <CustomChart data={peakHoursData} dataKeys={['bookings']} colors={['#38BDF8']} height={200} type="line" xAxisKey="hour" />
                </div>
              </motion.div>
            )}

            {/* MANAGE BOOKINGS */}
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Manage Bookings</h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-white/50 text-xs uppercase">
                        <th className="pb-3 text-left">Booking ID</th>
                        <th className="pb-3 text-left">User</th>
                        <th className="pb-3 text-left">Fuel</th>
                        <th className="pb-3 text-left">Liters</th>
                        <th className="pb-3 text-left">Amount</th>
                        <th className="pb-3 text-left">Payment</th>
                        <th className="pb-3 text-center">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {bookings.map((b) => (
                        <tr key={b.id} className="text-white/80 hover:bg-white/[0.01]">
                          <td className="py-3.5 font-mono text-xs text-brand-primary">{b.id}</td>
                          <td className="py-3.5 text-xs text-white/60">{profiles.find(p => p.id === b.user_id)?.name || 'Sarah Connor'}</td>
                          <td className="py-3.5 capitalize">{b.fuel_type}</td>
                          <td className="py-3.5 font-semibold">{b.quantity} L</td>
                          <td className="py-3.5">₹{b.amount.toFixed(2)}</td>
                          <td className="py-3.5 capitalize text-xs text-white/40">{b.payment_method}</td>
                          <td className="py-3.5 text-center">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              b.status === 'completed' 
                                ? 'bg-green-500/10 text-green-400' 
                                : b.status === 'cancelled' 
                                ? 'bg-red-500/10 text-red-400'
                                : 'bg-orange-500/10 text-brand-primary'
                            }`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-1.5">
                            {b.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleBookingAction(b.id, 'completed')}
                                  className="p-1 rounded bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20"
                                  title="Mark as Completed"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleBookingAction(b.id, 'cancelled')}
                                  className="p-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20"
                                  title="Cancel Booking"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* UPDATE PRICING */}
            {activeTab === 'prices' && (
              <motion.div
                key="prices"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Update Fuel Prices</h2>
                <p className="text-sm text-white/50 max-w-xl">
                  Adjust Petrol and Diesel price values. Changes sync instantly across client screens and database tables.
                </p>
                <hr className="border-white/5" />

                {priceSuccess && (
                  <div className="flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/20 p-3.5 text-xs text-green-400">
                    <Check className="h-4 w-4" />
                    <span>{priceSuccess}</span>
                  </div>
                )}

                <form onSubmit={handlePriceUpdate} className="space-y-6 max-w-xl">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-white/70 font-semibold mb-2">
                        <span>Petrol Price (₹/Litre)</span>
                        <strong className="text-brand-primary">₹{inputPetrolPrice}</strong>
                      </div>
                      <input
                        type="range"
                        min="90"
                        max="120"
                        step="0.05"
                        value={inputPetrolPrice}
                        onChange={(e) => setInputPetrolPrice(parseFloat(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-white/70 font-semibold mb-2">
                        <span>Diesel Price (₹/Litre)</span>
                        <strong className="text-brand-accent">₹{inputDieselPrice}</strong>
                      </div>
                      <input
                        type="range"
                        min="80"
                        max="110"
                        step="0.05"
                        value={inputDieselPrice}
                        onChange={(e) => setInputDieselPrice(parseFloat(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white glow-orange hover:opacity-90 transition-all"
                  >
                    Commit & Notify Users
                  </button>
                </form>
              </motion.div>
            )}

            {/* FUEL STOCKS */}
            {activeTab === 'stock' && (
              <motion.div
                key="stock"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                {/* Visual stocks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Petrol stock */}
                  <div className="glass-card p-6 border border-white/5 space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold text-white">
                      <span>Petrol Stock (Volumetric)</span>
                      <span className={stock.petrol_available < stock.low_stock_threshold ? 'text-red-400' : 'text-green-400'}>
                        {stock.petrol_available} L
                      </span>
                    </div>
                    {/* Progress slider bar */}
                    <div className="w-full bg-white/5 rounded-full h-3 border border-white/5 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          stock.petrol_available < stock.low_stock_threshold ? 'bg-red-500' : 'bg-brand-primary'
                        }`}
                        style={{ width: `${Math.min(100, (stock.petrol_available / 20000) * 100)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-white/40">Capacity: 20,000L • Safety threshold: 3,000L</p>
                  </div>

                  {/* Diesel stock */}
                  <div className="glass-card p-6 border border-white/5 space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold text-white">
                      <span>Diesel Stock (Volumetric)</span>
                      <span className={stock.diesel_available < stock.low_stock_threshold ? 'text-red-400' : 'text-green-400'}>
                        {stock.diesel_available} L
                      </span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-3 border border-white/5 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          stock.diesel_available < stock.low_stock_threshold ? 'bg-red-500' : 'bg-brand-accent'
                        }`}
                        style={{ width: `${Math.min(100, (stock.diesel_available / 25000) * 100)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-white/40">Capacity: 25,000L • Safety threshold: 3,000L</p>
                  </div>
                </div>

                {/* Stock refill inputs */}
                <div className="glass-card p-6 border border-white/5 space-y-6">
                  <h3 className="text-lg font-bold text-white">Refill Fuel Stock</h3>
                  
                  {stockSuccess && (
                    <div className="flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/20 p-3.5 text-xs text-green-400">
                      <Check className="h-4 w-4" />
                      <span>{stockSuccess}</span>
                    </div>
                  )}

                  <form onSubmit={handleStockUpdate} className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Add Petrol (Litres)</label>
                      <input
                        type="number"
                        placeholder="e.g. 5000"
                        value={addPetrolStock}
                        onChange={(e) => setAddPetrolStock(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Add Diesel (Litres)</label>
                      <input
                        type="number"
                        placeholder="e.g. 8000"
                        value={addDieselStock}
                        onChange={(e) => setAddDieselStock(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-brand-primary py-3 text-sm font-semibold text-white glow-orange hover:opacity-90 transition-all"
                    >
                      <PlusCircle className="h-4 w-4" />
                      Refill Tanks
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* MANAGE USERS */}
            {activeTab === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Manage Users</h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-white/50 text-xs uppercase">
                        <th className="pb-3 text-left">Profile</th>
                        <th className="pb-3 text-left">Email</th>
                        <th className="pb-3 text-left">Phone</th>
                        <th className="pb-3 text-left">Vehicle No.</th>
                        <th className="pb-3 text-center">Role</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {profiles.map((p) => (
                        <tr key={p.id} className="text-white/80 hover:bg-white/[0.01]">
                          <td className="py-3 flex items-center gap-2">
                            <img src={p.avatar} alt="" className="h-8 w-8 rounded-full border border-white/10" />
                            <span className="font-bold">{p.name}</span>
                          </td>
                          <td className="py-3 text-xs text-white/60">{p.email}</td>
                          <td className="py-3 text-xs">{p.phone}</td>
                          <td className="py-3 font-mono text-xs">{p.vehicle_no}</td>
                          <td className="py-3 text-center">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              p.role === 'admin' ? 'bg-brand-primary/10 text-brand-primary' : 'bg-white/10 text-white/70'
                            }`}>
                              {p.role}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => handleToggleUserRole(p.id)}
                              className="text-xs border border-white/10 hover:border-brand-primary/30 bg-white/5 px-2.5 py-1 rounded-lg transition-colors text-white/70 hover:text-white"
                            >
                              Toggle Role
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* REPORTS */}
            {activeTab === 'reports' && (
              <motion.div
                key="reports"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Generate Sales Reports</h2>
                <p className="text-sm text-white/50 max-w-xl">
                  Download audited revenue, profits, booking logs, and stock replenishment stats formatted for spreadsheets or PDF formats.
                </p>
                <hr className="border-white/5" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* CSV Export */}
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <h3 className="font-bold text-white text-base">Spreadsheet Compile (.CSV)</h3>
                    <p className="text-xs text-white/40 leading-relaxed">
                      Compiles user lists, registration dates, transaction amounts, and fuel types directly into a table document.
                    </p>
                    <button
                      onClick={() => handleDownloadReport('csv')}
                      className="flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-all"
                    >
                      <FileDown className="h-4 w-4 text-brand-primary" />
                      Download Excel/CSV
                    </button>
                  </div>

                  {/* PDF Export */}
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <h3 className="font-bold text-white text-base">Print Audit compilation (.PDF)</h3>
                    <p className="text-xs text-white/40 leading-relaxed">
                      Creates a formatted executive summary report containing sales figures, stock history, and average customer review ratings.
                    </p>
                    <button
                      onClick={() => handleDownloadReport('pdf')}
                      className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 px-4 py-2.5 text-xs font-semibold text-white glow-orange-hover transition-all"
                    >
                      <FileDown className="h-4 w-4" />
                      Download Executive PDF
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* FEEDBACK TAB */}
            {activeTab === 'feedback' && (
              <motion.div
                key="feedback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Client Feedback Review</h2>
                
                <div className="space-y-4">
                  {feedbackList.map((f) => (
                    <div key={f.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-3 relative">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2.5">
                          <img src={f.profiles?.avatar} alt="" className="h-7 w-7 rounded-full border border-white/10" />
                          <div>
                            <h4 className="text-xs font-bold text-white">{f.profiles?.name || 'Anonymous Client'}</h4>
                            <p className="text-[10px] text-white/40">{new Date(f.created_at).toLocaleString()}</p>
                          </div>
                        </div>
                        <span className="text-brand-primary text-xs font-bold bg-brand-primary/10 px-2.5 py-0.5 rounded-full">
                          {'★'.repeat(f.rating)}
                        </span>
                      </div>
                      
                      <p className="text-xs text-white/70 italic leading-relaxed">
                        "{f.comment}"
                      </p>
                      
                      {f.suggestions && (
                        <div className="text-[10px] text-brand-accent mt-2 bg-brand-accent/5 p-2 rounded-lg border border-brand-accent/15">
                          <strong>Future Suggestion:</strong> {f.suggestions}
                        </div>
                      )}
                    </div>
                  ))}
                  {feedbackList.length === 0 && (
                    <p className="text-xs text-white/30 italic">No feedback submissions found.</p>
                  )}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
export default AdminDashboard;
