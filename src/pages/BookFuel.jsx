import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { downloadInvoice } from '../components/InvoicePDF';
import { Fuel, Calendar, Clock, CreditCard, ChevronRight, CheckCircle, Info, QrCode, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BookFuel = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  // Price States
  const [prices, setPrices] = useState({ petrol_price: 102.45, diesel_price: 94.20 });
  
  // Form States
  const [fuelType, setFuelType] = useState('petrol');
  const [quantity, setQuantity] = useState(30);
  const [amount, setAmount] = useState(0);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('12:00');
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [paymentGateway, setPaymentGateway] = useState('upi'); // upi, card, netbanking
  
  // Checkout States
  const [loading, setLoading] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Initialize prices & date
  useEffect(() => {
    const loadPrices = async () => {
      const p = await db.getFuelPrices();
      if (p) setPrices(p);
    };
    loadPrices();

    // Default booking date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setBookingDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  // Sync quantity and amount
  useEffect(() => {
    const rate = fuelType === 'petrol' ? prices.petrol_price : prices.diesel_price;
    setAmount(parseFloat((quantity * rate).toFixed(2)));
  }, [fuelType, quantity, prices]);

  const handleAmountChange = (val) => {
    const rate = fuelType === 'petrol' ? prices.petrol_price : prices.diesel_price;
    const qty = parseFloat((val / rate).toFixed(2));
    setQuantity(qty || 0);
    setAmount(val);
  };

  const handleQuantityChange = (val) => {
    setQuantity(val);
  };

  const handleQuickFill = (liters) => {
    setQuantity(liters);
  };

  const handleQuickLogin = async () => {
    try {
      await login('user@fuelflow.com', 'user123');
    } catch (e) {
      console.error('Quick login failed', e);
    }
  };

  const handleBookSubmit = async (e) => {
    e.preventDefault();
    if (!user) return; // Guarded in UI anyway

    setLoading(true);

    const bookingId = `BK-${Math.floor(10000 + Math.random() * 90000)}`;
    const qrCodeVal = `${bookingId}-${fuelType.toUpperCase()}-${quantity}L`;

    const newBooking = {
      id: bookingId,
      user_id: user.id,
      fuel_type: fuelType,
      quantity: parseFloat(quantity),
      amount: parseFloat(amount),
      booking_date: bookingDate,
      booking_time: bookingTime,
      payment_method: paymentMethod,
      status: 'pending',
      qr_code: qrCodeVal,
      created_at: new Date().toISOString()
    };

    try {
      // Add booking to database
      const saved = await db.createBooking(newBooking);
      
      // Add payment ledger
      await db.addPayment({
        booking_id: bookingId,
        amount: parseFloat(amount),
        method: paymentMethod === 'online' ? (paymentGateway === 'upi' ? 'UPI' : 'Credit Card') : 'Cash',
        status: paymentMethod === 'online' ? 'success' : 'pending',
        transaction_id: paymentMethod === 'online' ? `txn_${Math.random().toString(36).substring(2, 11)}` : 'N/A'
      });

      setConfirmedBooking(saved);
    } catch (err) {
      console.error(err);
      alert('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-32 bg-[#0B1120] relative overflow-hidden min-h-screen flex items-center justify-center">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl"></div>
      
      <div className="mx-auto max-w-4xl px-6 md:px-12 w-full relative z-10">
        
        <AnimatePresence mode="wait">
          
          {/* CONFIRMATION SCREEN */}
          {confirmedBooking ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card p-8 lg:p-12 border border-white/10 text-center max-w-xl mx-auto space-y-6 shadow-2xl relative"
            >
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-transparent rounded-tl-3xl"></div>
              
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                <CheckCircle className="h-8 w-8" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-white">Booking Confirmed!</h2>
                <p className="text-sm text-white/50">Your fuel allocation has been successfully reserved.</p>
                <p className="text-xs text-brand-primary font-mono tracking-widest uppercase pt-1">Booking ID: {confirmedBooking.id}</p>
              </div>

              {/* QR Code Mock Box */}
              <div className="mx-auto w-48 h-48 bg-white p-3 rounded-2xl flex flex-col items-center justify-center border border-white/10 relative group">
                <div className="w-full h-full border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-800">
                  <QrCode className="h-28 w-28 text-brand-bg mb-1 animate-pulse" />
                  <span className="text-[9px] font-bold text-brand-bg font-mono">{confirmedBooking.qr_code}</span>
                </div>
              </div>
              <p className="text-xs text-white/40">Present this QR code at the pump screen for volumetric auth.</p>

              {/* Booking Stats Summary */}
              <div className="grid grid-cols-2 gap-4 text-left p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-white/70">
                <div>
                  <span className="text-white/40 block">Fuel Type:</span>
                  <strong className="text-white uppercase">{confirmedBooking.fuel_type}</strong>
                </div>
                <div>
                  <span className="text-white/40 block">Quantity:</span>
                  <strong className="text-white">{confirmedBooking.quantity} Litres</strong>
                </div>
                <div className="mt-2">
                  <span className="text-white/40 block">Reserved Date:</span>
                  <strong className="text-white">{confirmedBooking.booking_date} ({confirmedBooking.booking_time})</strong>
                </div>
                <div className="mt-2">
                  <span className="text-white/40 block">Total Amount:</span>
                  <strong className="text-white">₹{confirmedBooking.amount.toFixed(2)}</strong>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => downloadInvoice(confirmedBooking, user)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 py-3 text-sm font-semibold text-white transition-all"
                >
                  <FileText className="h-4 w-4 text-brand-primary" />
                  Print Invoice
                </button>
                <Link
                  to="/dashboard"
                  className="flex-1 flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3 text-sm font-semibold text-white glow-orange-hover"
                >
                  Go to Dashboard
                </Link>
              </div>
            </motion.div>
          ) : (
            
            /* BOOKING FORM SCREEN */
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* Form Side */}
              <div className="lg:col-span-7">
                <div className="glass-card p-8 border border-white/10 shadow-2xl relative text-left">
                  <h2 className="text-xl font-bold text-white mb-6">Pre-Book Fuel</h2>

                  {/* Lock Screen if not logged in */}
                  {!user ? (
                    <div className="space-y-4 py-8 text-center">
                      <div className="inline-flex p-3 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
                        <Info className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-white">Login Required to Complete Booking</h4>
                      <p className="text-xs text-white/50 max-w-xs mx-auto leading-relaxed">
                        To maintain secure transaction ledgers and QR receipts, you must have an active account.
                      </p>
                      <div className="flex flex-col gap-3 max-w-xs mx-auto pt-2">
                        <button
                          onClick={handleQuickLogin}
                          className="w-full py-2.5 rounded-xl bg-brand-primary text-white text-xs font-bold glow-orange"
                        >
                          Quick Login as Sarah Connor
                        </button>
                        <Link
                          to="/login"
                          className="w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-white text-xs font-semibold hover:bg-white/10"
                        >
                          Go to login page
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleBookSubmit} className="space-y-5">
                      
                      {/* Fuel Type */}
                      <div>
                        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Fuel Type</label>
                        <div className="grid grid-cols-2 gap-4">
                          <button
                            type="button"
                            onClick={() => setFuelType('petrol')}
                            className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                              fuelType === 'petrol'
                                ? 'bg-brand-primary/10 border-brand-primary text-white glow-orange'
                                : 'bg-[#0E1726]/40 border-white/5 text-white/50 hover:border-white/10'
                            }`}
                          >
                            <Fuel className="h-4 w-4" />
                            Petrol (₹{prices.petrol_price.toFixed(2)}/L)
                          </button>
                          <button
                            type="button"
                            onClick={() => setFuelType('diesel')}
                            className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                              fuelType === 'diesel'
                                ? 'bg-brand-primary/10 border-brand-primary text-white glow-orange'
                                : 'bg-[#0E1726]/40 border-white/5 text-white/50 hover:border-white/10'
                            }`}
                          >
                            <Fuel className="h-4 w-4" />
                            Diesel (₹{prices.diesel_price.toFixed(2)}/L)
                          </button>
                        </div>
                      </div>

                      {/* Quantity & Amount Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Volume (Litres)</label>
                          <input
                            type="number"
                            min="5"
                            max="500"
                            required
                            value={quantity}
                            onChange={(e) => handleQuantityChange(parseFloat(e.target.value))}
                            className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Estimated Amount (₹)</label>
                          <input
                            type="number"
                            required
                            value={amount}
                            onChange={(e) => handleAmountChange(parseFloat(e.target.value))}
                            className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                          />
                        </div>
                      </div>

                      {/* Quick Fills */}
                      <div className="flex gap-2">
                        {[10, 20, 30, 50, 100].map((l) => (
                          <button
                            type="button"
                            key={l}
                            onClick={() => handleQuickFill(l)}
                            className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-white/60 hover:text-white hover:border-brand-primary/30 transition-colors"
                          >
                            +{l} L
                          </button>
                        ))}
                      </div>

                      {/* Date & Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Reservation Date</label>
                          <div className="relative">
                            <Calendar className="absolute left-4 top-3 h-4 w-4 text-white/30" />
                            <input
                              type="date"
                              required
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Estimated Arrival</label>
                          <div className="relative">
                            <Clock className="absolute left-4 top-3 h-4 w-4 text-white/30" />
                            <select
                              value={bookingTime}
                              onChange={(e) => setBookingTime(e.target.value)}
                              className="w-full bg-[#0E1726]/80 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-brand-primary transition-all"
                            >
                              <option value="08:00">08:00 AM</option>
                              <option value="10:00">10:00 AM</option>
                              <option value="12:00">12:00 PM</option>
                              <option value="14:00">02:00 PM</option>
                              <option value="16:00">04:00 PM</option>
                              <option value="18:00">06:00 PM</option>
                              <option value="20:00">08:00 PM</option>
                              <option value="22:00">10:00 PM</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Payment Method */}
                      <div>
                        <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Payment Method</label>
                        <div className="grid grid-cols-2 gap-4">
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('online')}
                            className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                              paymentMethod === 'online'
                                ? 'bg-brand-primary/10 border-brand-primary text-white'
                                : 'bg-[#0E1726]/40 border-white/5 text-white/50 hover:border-white/10'
                            }`}
                          >
                            <CreditCard className="h-4 w-4" />
                            Pay Online Now
                          </button>
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('offline')}
                            className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                              paymentMethod === 'offline'
                                ? 'bg-brand-primary/10 border-brand-primary text-white'
                                : 'bg-[#0E1726]/40 border-white/5 text-white/50 hover:border-white/10'
                            }`}
                          >
                            <Fuel className="h-4 w-4" />
                            Pay at Petrol Bunk
                          </button>
                        </div>
                      </div>

                      {/* Online Payment Options */}
                      {paymentMethod === 'online' && (
                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                          <label className="block text-[10px] font-bold text-white/40 uppercase tracking-wider">Gateway Integrations</label>
                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <button
                              type="button"
                              onClick={() => setPaymentGateway('upi')}
                              className={`py-2 rounded-lg border font-semibold ${
                                paymentGateway === 'upi' ? 'bg-white/10 border-brand-primary text-white' : 'bg-transparent border-white/10 text-white/50'
                              }`}
                            >
                              UPI / GPay
                            </button>
                            <button
                              type="button"
                              onClick={() => setPaymentGateway('card')}
                              className={`py-2 rounded-lg border font-semibold ${
                                paymentGateway === 'card' ? 'bg-white/10 border-brand-primary text-white' : 'bg-transparent border-white/10 text-white/50'
                              }`}
                            >
                              Credit Card
                            </button>
                            <button
                              type="button"
                              onClick={() => setPaymentGateway('netbanking')}
                              className={`py-2 rounded-lg border font-semibold ${
                                paymentGateway === 'netbanking' ? 'bg-white/10 border-brand-primary text-white' : 'bg-transparent border-white/10 text-white/50'
                              }`}
                            >
                              Net Banking
                            </button>
                          </div>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-primary to-orange-600 py-3.5 text-sm font-semibold text-white glow-orange-hover disabled:opacity-50 transition-all"
                      >
                        {loading ? 'Processing Reservation...' : 'Confirm Allocation'}
                        {!loading && <ChevronRight className="h-4 w-4" />}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Booking Summary Card */}
              <div className="lg:col-span-5 text-left">
                <div className="glass-card p-6 border border-white/10 space-y-6">
                  <h3 className="font-bold text-white text-lg">Booking Summary</h3>
                  <hr className="border-white/5" />
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Fuel Selection</span>
                      <span className="text-white uppercase font-bold">{fuelType}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Volume requested</span>
                      <span className="text-white font-bold">{quantity} L</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Rate per Litre</span>
                      <span className="text-white">
                        ₹{(fuelType === 'petrol' ? prices.petrol_price : prices.diesel_price).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Reservation Date</span>
                      <span className="text-white">{bookingDate || 'Tomorrow'}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Arrival Window</span>
                      <span className="text-white">{bookingTime}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Payment Mode</span>
                      <span className="text-white uppercase">{paymentMethod}</span>
                    </div>
                  </div>

                  <hr className="border-white/5" />
                  <div className="flex justify-between items-center">
                    <span className="text-base font-bold text-white">Grand Total</span>
                    <span className="text-2xl font-black text-brand-primary">₹{amount.toFixed(2)}</span>
                  </div>

                  <div className="text-[10px] text-white/40 leading-relaxed bg-white/5 p-3.5 rounded-xl border border-white/5 flex gap-2">
                    <Info className="h-4 w-4 text-brand-accent shrink-0" />
                    <p>
                      Reservations are valid for 24 hours from the scheduled booking time. Fuel will be locked at the current rate today.
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
export default BookFuel;
