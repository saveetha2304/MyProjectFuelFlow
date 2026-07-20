import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/db';
import { downloadInvoice } from '../../components/InvoicePDF';
import { CustomChart } from '../../components/CustomChart';
import {
  LayoutDashboard,
  User,
  History,
  CreditCard,
  Car,
  MessageSquare,
  Settings,
  Bell,
  LogOut,
  QrCode,
  Plus,
  Trash2,
  FileText,
  AlertCircle,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const UserDashboard = () => {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Database Data States
  const [bookings, setBookings] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [payments, setPayments] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [feedback, setFeedback] = useState([]);
  
  // Input Form States
  const [vehNo, setVehNo] = useState('');
  const [vehType, setVehType] = useState('');
  const [vehFuel, setVehFuel] = useState('petrol');
  const [fbRating, setFbRating] = useState(5);
  const [fbComment, setFbComment] = useState('');
  const [fbSuggest, setFbSuggest] = useState('');
  
  // Profile settings state
  const [profName, setProfName] = useState(user?.name || '');
  const [profPhone, setProfPhone] = useState(user?.phone || '');
  const [profVehicle, setProfVehicle] = useState(user?.vehicle_no || '');
  const [profSuccess, setProfSuccess] = useState('');

  // Feed/System updates state
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!user) return;
    try {
      const b = await db.getBookings(user.id);
      const p = await db.getPurchases(user.id);
      const pay = await db.getPayments(); // User payments filtered below
      const v = await db.getVehicles(user.id);
      const n = await db.getNotifications(user.id);
      const f = await db.getFeedback();
      
      setBookings(b);
      setPurchases(p);
      setVehicles(v);
      setNotifications(n);
      setFeedback(f.filter(item => item.user_id === user.id));

      // Filter payments that belong to user's bookings
      const userBookingIds = b.map(item => item.id);
      setPayments(pay.filter(item => userBookingIds.includes(item.booking_id)));
    } catch (e) {
      console.error('Failed loading user data', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  // Sidebar Menu Items
  const menuItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', name: 'Bookings', icon: History },
    { id: 'purchases', name: 'Purchase History', icon: History },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'vehicles', name: 'My Vehicles', icon: Car },
    { id: 'feedback', name: 'Feedback', icon: MessageSquare },
    { id: 'settings', name: 'Profile Settings', icon: Settings },
  ];

  // Handlers
  const handleAddVehicle = async (e) => {
    e.preventDefault();
    if (!vehNo || !vehType) return;
    try {
      await db.addVehicle({
        user_id: user.id,
        vehicle_no: vehNo,
        vehicle_type: vehType,
        fuel_type: vehFuel
      });
      setVehNo('');
      setVehType('');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteVehicle = async (id) => {
    try {
      await db.deleteVehicle(id);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    try {
      await db.addFeedback({
        user_id: user.id,
        rating: fbRating,
        comment: fbComment,
        suggestions: fbSuggest
      });
      setFbComment('');
      setFbSuggest('');
      alert('Thank you for your feedback!');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfSuccess('');
    try {
      await updateUser({
        name: profName,
        phone: profPhone,
        vehicle_no: profVehicle
      });
      setProfSuccess('Profile successfully updated.');
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkRead = async (id) => {
    await db.markNotificationRead(id);
    loadData();
  };

  // Recharts usage data compile
  const chartData = [
    { name: 'Jan', litres: 45 },
    { name: 'Feb', litres: 30 },
    { name: 'Mar', litres: 65 },
    { name: 'Apr', litres: 40 },
    { name: 'May', litres: 85 },
    { name: 'Jun', litres: quantitySum() } // dynamic value based on purchases
  ];

  function quantitySum() {
    return purchases.reduce((acc, curr) => acc + curr.quantity, 0) || 50;
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-brand-bg">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-primary border-t-transparent glow-orange"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR NAVIGATION (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card p-6 border border-white/5 space-y-6 text-left">
            
            {/* User Profile Summary */}
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-12 w-12 rounded-full border border-brand-primary/30"
              />
              <div>
                <h3 className="font-bold text-white leading-tight">{user?.name}</h3>
                <span className="text-xs font-semibold text-brand-primary uppercase tracking-wide">Customer</span>
              </div>
            </div>
            
            <hr className="border-white/5" />
            
            {/* Navigation links */}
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

          {/* Low Stock alerts & system notifications inside sidebar */}
          <div className="glass-card p-5 border border-white/5 text-left space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase text-white/50 tracking-wider">System Alerts</h4>
              <Bell className="h-4 w-4 text-brand-primary" />
            </div>
            <div className="space-y-3">
              {notifications.slice(0, 3).map((n) => (
                <div 
                  key={n.id} 
                  onClick={() => handleMarkRead(n.id)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                    n.read 
                      ? 'bg-transparent border-white/5 text-white/40' 
                      : 'bg-brand-primary/5 border-brand-primary/20 text-white/80 hover:bg-brand-primary/10'
                  }`}
                >
                  <p className="font-bold">{n.title}</p>
                  <p className="mt-1 leading-snug">{n.message}</p>
                </div>
              ))}
              {notifications.length === 0 && (
                <p className="text-xs text-white/30 italic">No current alerts.</p>
              )}
            </div>
          </div>
        </div>

        {/* DASHBOARD CONTENT PANEL (9 cols) */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                {/* Welcome Card */}
                <div className="glass-card p-8 border border-white/5 bg-gradient-to-r from-brand-secondary/40 to-transparent relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-xl"></div>
                  <h2 className="text-2xl font-black text-white">Welcome back, {user?.name.split(' ')[0]}!</h2>
                  <p className="text-sm text-white/50 mt-1 max-w-lg">
                    Check your pre-bookings, active QR keys, vehicle registers, and monthly usage statistics.
                  </p>
                </div>

                {/* Stat quick views */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="glass-card p-5 border border-white/5">
                    <span className="text-xs text-white/40 uppercase tracking-wider block">Pending Bookings</span>
                    <strong className="text-2xl font-black text-white mt-1 block">
                      {bookings.filter(b => b.status === 'pending').length}
                    </strong>
                  </div>
                  <div className="glass-card p-5 border border-white/5">
                    <span className="text-xs text-white/40 uppercase tracking-wider block">Total Vol Refueled</span>
                    <strong className="text-2xl font-black text-brand-primary mt-1 block">
                      {purchases.reduce((sum, current) => sum + current.quantity, 0)} L
                    </strong>
                  </div>
                  <div className="glass-card p-5 border border-white/5">
                    <span className="text-xs text-white/40 uppercase tracking-wider block">Completed Transactions</span>
                    <strong className="text-2xl font-black text-white mt-1 block">
                      {purchases.length}
                    </strong>
                  </div>
                </div>

                {/* Fuel Usage Chart & Pending Reservation Details */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Chart (7 cols) */}
                  <div className="lg:col-span-7 glass-card p-6 border border-white/5">
                    <h3 className="text-sm font-bold uppercase text-white/70 tracking-wider mb-6">Fuel Usage Profile (Litres)</h3>
                    <CustomChart data={chartData} dataKeys={['litres']} colors={['#F97316']} height={250} />
                  </div>
                  
                  {/* Quick Active Bookings QR (5 cols) */}
                  <div className="lg:col-span-5 glass-card p-6 border border-white/5 space-y-4">
                    <h3 className="text-sm font-bold uppercase text-white/70 tracking-wider mb-2">Active Fuel Passes</h3>
                    
                    {bookings.filter(b => b.status === 'pending').slice(0, 1).map((b) => (
                      <div key={b.id} className="space-y-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-mono text-brand-primary">{b.id}</span>
                          <span className="px-2 py-0.5 rounded-full bg-orange-500/10 text-brand-primary font-bold">{b.fuel_type.toUpperCase()}</span>
                        </div>
                        <div className="flex justify-center p-2 bg-white rounded-xl max-w-[120px] mx-auto">
                          <QrCode className="h-20 w-20 text-[#0B1120]" />
                        </div>
                        <div className="text-center text-xs space-y-1">
                          <p className="font-bold text-white">{b.quantity} Litres Reserved</p>
                          <p className="text-white/40">{b.booking_date} ({b.booking_time})</p>
                        </div>
                      </div>
                    ))}
                    {bookings.filter(b => b.status === 'pending').length === 0 && (
                      <div className="py-8 text-center text-white/30 text-xs italic">
                        No pending fuel passes active.
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* BOOKINGS TAB */}
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-white">Fuel Reservations</h2>
                  <span className="text-xs text-white/40 font-mono">Ledger Count: {bookings.length}</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-white/50 text-xs uppercase">
                        <th className="pb-3 text-left">Booking ID</th>
                        <th className="pb-3 text-left">Fuel</th>
                        <th className="pb-3 text-left">Qty (L)</th>
                        <th className="pb-3 text-left">Amount</th>
                        <th className="pb-3 text-left">Scheduled Date</th>
                        <th className="pb-3 text-center">Status</th>
                        <th className="pb-3 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {bookings.map((b) => (
                        <tr key={b.id} className="text-white/80 hover:bg-white/[0.01]">
                          <td className="py-3.5 font-mono text-xs text-brand-primary">{b.id}</td>
                          <td className="py-3.5 capitalize">{b.fuel_type}</td>
                          <td className="py-3.5 font-semibold">{b.quantity} L</td>
                          <td className="py-3.5">₹{b.amount.toFixed(2)}</td>
                          <td className="py-3.5 text-xs text-white/50">{b.booking_date} ({b.booking_time})</td>
                          <td className="py-3.5 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              b.status === 'completed' 
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                                : b.status === 'cancelled' 
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                : 'bg-orange-500/10 text-brand-primary border border-brand-primary/20'
                            }`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              onClick={() => downloadInvoice(b, user)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
                              title="Download PDF Invoice"
                            >
                              <FileText className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {bookings.length === 0 && (
                        <tr>
                          <td colSpan={7} className="py-8 text-center text-white/30 italic">No bookings recorded.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* PURCHASE HISTORY TAB */}
            {activeTab === 'purchases' && (
              <motion.div
                key="purchases"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Purchase History</h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-white/50 text-xs uppercase">
                        <th className="pb-3 text-left">Purchase ID</th>
                        <th className="pb-3 text-left">Fuel Type</th>
                        <th className="pb-3 text-left">Quantity</th>
                        <th className="pb-3 text-left">Rate / L</th>
                        <th className="pb-3 text-left">Amount Paid</th>
                        <th className="pb-3 text-left">Date</th>
                        <th className="pb-3 text-right">Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {purchases.map((p) => (
                        <tr key={p.id} className="text-white/80 hover:bg-white/[0.01]">
                          <td className="py-3.5 font-mono text-xs text-brand-primary">{p.id}</td>
                          <td className="py-3.5 capitalize">{p.fuel_type}</td>
                          <td className="py-3.5 font-semibold">{p.quantity} L</td>
                          <td className="py-3.5">₹{p.price_per_litre.toFixed(2)}</td>
                          <td className="py-3.5 text-brand-accent font-bold">₹{p.amount.toFixed(2)}</td>
                          <td className="py-3.5 text-xs text-white/50">{new Date(p.created_at).toLocaleDateString()}</td>
                          <td className="py-3.5 text-right">
                            <button
                              onClick={() => downloadInvoice(p, user)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
                            >
                              <FileText className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {purchases.length === 0 && (
                        <tr>
                          <td colSpan={7} className="py-8 text-center text-white/30 italic">No purchase transactions recorded.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* PAYMENTS TAB */}
            {activeTab === 'payments' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Payment Transactions</h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5 text-white/50 text-xs uppercase">
                        <th className="pb-3 text-left">Transaction ID</th>
                        <th className="pb-3 text-left">Booking ID</th>
                        <th className="pb-3 text-left">Amount</th>
                        <th className="pb-3 text-left">Method</th>
                        <th className="pb-3 text-left">Timestamp</th>
                        <th className="pb-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {payments.map((p) => (
                        <tr key={p.id} className="text-white/80 hover:bg-white/[0.01]">
                          <td className="py-3.5 font-mono text-xs text-white/40">{p.id}</td>
                          <td className="py-3.5 font-mono text-xs text-brand-primary">{p.booking_id}</td>
                          <td className="py-3.5 font-bold">₹{p.amount.toFixed(2)}</td>
                          <td className="py-3.5 text-xs">{p.method}</td>
                          <td className="py-3.5 text-xs text-white/50">{new Date(p.created_at).toLocaleString()}</td>
                          <td className="py-3.5 text-right">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20">
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {payments.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-white/30 italic">No payments logged.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* VEHICLES TAB */}
            {activeTab === 'vehicles' && (
              <motion.div
                key="vehicles"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                {/* Add Vehicle */}
                <div className="glass-card p-6 border border-white/5">
                  <h3 className="text-lg font-bold text-white mb-4">Register New Vehicle</h3>
                  
                  <form onSubmit={handleAddVehicle} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Plate Number</label>
                      <input
                        type="text"
                        required
                        placeholder="TX-800-CYBER"
                        value={vehNo}
                        onChange={(e) => setVehNo(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Vehicle Type</label>
                      <input
                        type="text"
                        required
                        placeholder="Porsche 911 GT3"
                        value={vehType}
                        onChange={(e) => setVehType(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Fuel Type</label>
                      <select
                        value={vehFuel}
                        onChange={(e) => setVehFuel(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      >
                        <option value="petrol">Petrol</option>
                        <option value="diesel">Diesel</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-brand-primary py-3 text-sm font-semibold text-white glow-orange hover:opacity-90 transition-all"
                    >
                      <Plus className="h-4 w-4" />
                      Add Vehicle
                    </button>
                  </form>
                </div>

                {/* List Vehicles */}
                <div className="glass-card p-6 border border-white/5 space-y-4">
                  <h3 className="text-lg font-bold text-white">Registered Fleet</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {vehicles.map((v) => (
                      <div key={v.id} className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex gap-3 items-center">
                          <div className="h-9 w-9 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20">
                            <Car className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">{v.vehicle_type}</h4>
                            <p className="text-xs text-white/40">{v.vehicle_no} • <span className="uppercase text-brand-accent">{v.fuel_type}</span></p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteVehicle(v.id)}
                          className="p-2 text-white/40 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    {vehicles.length === 0 && (
                      <p className="text-xs text-white/30 italic col-span-2">No vehicles registered yet.</p>
                    )}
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
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
              >
                {/* Form (7 cols) */}
                <div className="lg:col-span-7 glass-card p-6 border border-white/5 space-y-6">
                  <h3 className="text-lg font-bold text-white">Submit Bunk Feedback</h3>
                  
                  <form onSubmit={handleSubmitFeedback} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Rating</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setFbRating(star)}
                            className={`h-9 w-9 rounded-lg border font-bold text-sm ${
                              fbRating >= star 
                                ? 'bg-brand-primary/10 border-brand-primary text-brand-primary' 
                                : 'bg-transparent border-white/10 text-white/35'
                            }`}
                          >
                            {star} ★
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Comments</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell us about your experience..."
                        value={fbComment}
                        onChange={(e) => setFbComment(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Future Suggestions</label>
                      <input
                        type="text"
                        placeholder="e.g. Automated charging blocks, more snack varieties"
                        value={fbSuggest}
                        onChange={(e) => setFbSuggest(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3 text-sm font-semibold text-white glow-orange-hover transition-all"
                    >
                      Transmit Feedback
                    </button>
                  </form>
                </div>

                {/* Past Feedback (5 cols) */}
                <div className="lg:col-span-5 glass-card p-6 border border-white/5 space-y-4">
                  <h3 className="text-lg font-bold text-white">Your Feedbacks</h3>
                  <div className="space-y-4">
                    {feedback.map((f) => (
                      <div key={f.id} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2 text-xs">
                        <div className="flex justify-between items-center text-brand-primary font-bold">
                          <span>{'★'.repeat(f.rating)}</span>
                          <span className="text-[10px] text-white/40">{new Date(f.created_at).toLocaleDateString()}</span>
                        </div>
                        <p className="text-white/70 italic">"{f.comment}"</p>
                        {f.suggestions && <p className="text-brand-accent text-[10px]">Suggestion: {f.suggestions}</p>}
                      </div>
                    ))}
                    {feedback.length === 0 && (
                      <p className="text-xs text-white/30 italic">No feedback history.</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 border border-white/5 space-y-6 text-left"
              >
                <h2 className="text-xl font-bold text-white">Profile Settings</h2>
                <hr className="border-white/5" />

                {profSuccess && (
                  <div className="flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/20 p-3.5 text-xs text-green-400">
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    <span>{profSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={profName}
                        onChange={(e) => setProfName(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={profPhone}
                        onChange={(e) => setProfPhone(e.target.value)}
                        className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Primary Vehicle Plate</label>
                    <input
                      type="text"
                      value={profVehicle}
                      onChange={(e) => setProfVehicle(e.target.value)}
                      className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white glow-orange hover:opacity-95 transition-all"
                  >
                    Save Changes
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
export default UserDashboard;
