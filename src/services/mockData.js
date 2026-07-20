// Seed data and local storage management for FUEL FLOW
const defaultPrices = {
  id: '1',
  petrol_price: 102.45,
  diesel_price: 94.20,
  updated_at: new Date().toISOString(),
  updated_by: 'Admin'
};

const defaultStock = {
  id: '1',
  petrol_available: 12450,
  diesel_available: 15800,
  low_stock_threshold: 3000,
  updated_at: new Date().toISOString()
};

const defaultProfiles = [
  {
    id: 'admin-id',
    email: 'admin@fuelflow.com',
    name: 'Alexander Sterling',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    phone: '+1 (555) 0199',
    vehicle_no: 'N/A',
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'user-id',
    email: 'user@fuelflow.com',
    name: 'Sarah Connor',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    phone: '+1 (555) 0144',
    vehicle_no: 'TX-800-CYBER',
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultVehicles = [
  {
    id: 'veh-1',
    user_id: 'user-id',
    vehicle_no: 'TX-800-CYBER',
    vehicle_type: 'Tesla Model S Plaid',
    fuel_type: 'diesel', // or custom high-end hybrid/alternate
    created_at: new Date().toISOString()
  },
  {
    id: 'veh-2',
    user_id: 'user-id',
    vehicle_no: 'P-911-GT3',
    vehicle_type: 'Porsche 911 GT3 RS',
    fuel_type: 'petrol',
    created_at: new Date().toISOString()
  }
];

const defaultBookings = [
  {
    id: 'BK-78921',
    user_id: 'user-id',
    fuel_type: 'petrol',
    quantity: 45,
    amount: 4610.25,
    booking_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    booking_time: '14:30',
    payment_method: 'online',
    status: 'completed',
    qr_code: 'BK-78921-PETROL-45',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'BK-79012',
    user_id: 'user-id',
    fuel_type: 'diesel',
    quantity: 60,
    amount: 5652.00,
    booking_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    booking_time: '10:15',
    payment_method: 'online',
    status: 'pending',
    qr_code: 'BK-79012-DIESEL-60',
    created_at: new Date().toISOString()
  },
  {
    id: 'BK-79055',
    user_id: 'user-id',
    fuel_type: 'petrol',
    quantity: 20,
    amount: 2049.00,
    booking_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    booking_time: '18:00',
    payment_method: 'offline',
    status: 'pending',
    qr_code: 'BK-79055-PETROL-20',
    created_at: new Date().toISOString()
  }
];

const defaultPurchaseHistory = [
  {
    id: 'PH-101',
    user_id: 'user-id',
    fuel_type: 'petrol',
    quantity: 35,
    amount: 3585.75,
    price_per_litre: 102.45,
    payment_status: 'success',
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'PH-102',
    user_id: 'user-id',
    fuel_type: 'diesel',
    quantity: 50,
    amount: 4710.00,
    price_per_litre: 94.20,
    payment_status: 'success',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'PH-103',
    user_id: 'user-id',
    fuel_type: 'petrol',
    quantity: 45,
    amount: 4610.25,
    price_per_litre: 102.45,
    payment_status: 'success',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultPayments = [
  {
    id: 'TXN-998822',
    booking_id: 'BK-78921',
    amount: 4610.25,
    method: 'Credit Card',
    status: 'success',
    transaction_id: 'ch_stripe_8f9c73a21b',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'TXN-998835',
    booking_id: 'BK-79012',
    amount: 5652.00,
    method: 'UPI',
    status: 'success',
    transaction_id: 'upi_fuflow_92a71f00b',
    created_at: new Date().toISOString()
  }
];

const defaultNotifications = [
  {
    id: 'nt-1',
    user_id: 'user-id',
    title: 'Fuel Price Updated',
    message: 'Today\'s Petrol price is set at $102.45/L and Diesel at $94.20/L.',
    read: false,
    type: 'price',
    created_at: new Date().toISOString()
  },
  {
    id: 'nt-2',
    user_id: 'user-id',
    title: 'Booking Confirmed',
    message: 'Your booking BK-79012 for 60L Diesel has been successfully scheduled.',
    read: false,
    type: 'booking',
    created_at: new Date().toISOString()
  },
  {
    id: 'nt-3',
    user_id: 'user-id',
    title: 'Low Stock Warning',
    message: 'Petrol stock level has dropped below threshold. Available: 2,450 Litres.',
    read: true,
    type: 'stock',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultFeedback = [
  {
    id: 'fb-1',
    user_id: 'user-id',
    rating: 5,
    comment: 'FUEL FLOW has completely transformed how I fill my tank. The pre-booking makes fuel stops take less than 60 seconds!',
    suggestions: 'Add an automated license plate scanner integration.',
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'fb-2',
    user_id: 'user-id',
    rating: 4,
    comment: 'The dashboard UI is gorgeous. Real-time prices are extremely useful for planning fill-ups.',
    suggestions: 'Offer a dark mode toggle (although the default dark theme is already beautiful).',
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Helper to safely fetch from localStorage or load default
const getStorageItem = (key, defaultValue) => {
  const item = localStorage.getItem(key);
  if (!item) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(item);
};

const setStorageItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const initializeMockDB = () => {
  getStorageItem('ff_profiles', defaultProfiles);
  getStorageItem('ff_bookings', defaultBookings);
  getStorageItem('ff_fuel_prices', defaultPrices);
  getStorageItem('ff_fuel_stock', defaultStock);
  getStorageItem('ff_payments', defaultPayments);
  getStorageItem('ff_purchase_history', defaultPurchaseHistory);
  getStorageItem('ff_notifications', defaultNotifications);
  getStorageItem('ff_feedback', defaultFeedback);
  getStorageItem('ff_vehicles', defaultVehicles);
};

// Initialize on import
initializeMockDB();

export const mockDB = {
  // Profiles
  getProfiles: () => getStorageItem('ff_profiles', defaultProfiles),
  saveProfile: (profile) => {
    const profiles = getStorageItem('ff_profiles', defaultProfiles);
    const index = profiles.findIndex(p => p.id === profile.id);
    if (index > -1) {
      profiles[index] = { ...profiles[index], ...profile };
    } else {
      profiles.push(profile);
    }
    setStorageItem('ff_profiles', profiles);
    return profile;
  },

  // Fuel Prices
  getFuelPrices: () => getStorageItem('ff_fuel_prices', defaultPrices),
  updateFuelPrices: (petrol, diesel, adminName = 'Admin') => {
    const prices = {
      id: '1',
      petrol_price: parseFloat(petrol),
      diesel_price: parseFloat(diesel),
      updated_at: new Date().toISOString(),
      updated_by: adminName
    };
    setStorageItem('ff_fuel_prices', prices);
    
    // Add price alert notification to all users
    const notifications = getStorageItem('ff_notifications', defaultNotifications);
    notifications.unshift({
      id: 'nt-' + Date.now(),
      user_id: 'user-id', // Seeded main user gets notification
      title: 'Fuel Price Updated',
      message: `Petrol is now ₹${petrol}/L and Diesel is ₹${diesel}/L.`,
      read: false,
      type: 'price',
      created_at: new Date().toISOString()
    });
    setStorageItem('ff_notifications', notifications);
    return prices;
  },

  // Fuel Stock
  getFuelStock: () => getStorageItem('ff_fuel_stock', defaultStock),
  updateFuelStock: (petrol, diesel) => {
    const current = getStorageItem('ff_fuel_stock', defaultStock);
    const updated = {
      ...current,
      petrol_available: Math.max(0, parseInt(petrol)),
      diesel_available: Math.max(0, parseInt(diesel)),
      updated_at: new Date().toISOString()
    };
    setStorageItem('ff_fuel_stock', updated);

    // Stock Alerts
    const notifications = getStorageItem('ff_notifications', defaultNotifications);
    if (updated.petrol_available < updated.low_stock_threshold) {
      notifications.unshift({
        id: 'nt-stock-p-' + Date.now(),
        user_id: 'user-id',
        title: 'Low Petrol Stock Alert',
        message: `Petrol stock has fallen to ${updated.petrol_available} Litres. Reorder recommended.`,
        read: false,
        type: 'stock',
        created_at: new Date().toISOString()
      });
    }
    if (updated.diesel_available < updated.low_stock_threshold) {
      notifications.unshift({
        id: 'nt-stock-d-' + Date.now(),
        user_id: 'user-id',
        title: 'Low Diesel Stock Alert',
        message: `Diesel stock has fallen to ${updated.diesel_available} Litres. Reorder recommended.`,
        read: false,
        type: 'stock',
        created_at: new Date().toISOString()
      });
    }
    setStorageItem('ff_notifications', notifications);
    return updated;
  },

  // Bookings
  getBookings: () => getStorageItem('ff_bookings', defaultBookings),
  addBooking: (booking) => {
    const bookings = getStorageItem('ff_bookings', defaultBookings);
    const newBooking = {
      ...booking,
      id: booking.id || `BK-${Math.floor(10000 + Math.random() * 90000)}`,
      status: booking.status || 'pending',
      qr_code: booking.qr_code || `BK-${Math.floor(10000 + Math.random() * 90000)}-${booking.fuel_type.toUpperCase()}-${booking.quantity}`,
      created_at: new Date().toISOString()
    };
    bookings.unshift(newBooking);
    setStorageItem('ff_bookings', bookings);

    // Deduct stock
    const stock = getStorageItem('ff_fuel_stock', defaultStock);
    if (newBooking.fuel_type === 'petrol') {
      stock.petrol_available = Math.max(0, stock.petrol_available - newBooking.quantity);
    } else {
      stock.diesel_available = Math.max(0, stock.diesel_available - newBooking.quantity);
    }
    setStorageItem('ff_fuel_stock', stock);

    // Add notification
    const notifications = getStorageItem('ff_notifications', defaultNotifications);
    notifications.unshift({
      id: 'nt-' + Date.now(),
      user_id: newBooking.user_id,
      title: 'Booking Confirmed',
      message: `Your booking ${newBooking.id} for ${newBooking.quantity}L ${newBooking.fuel_type} was successfully registered!`,
      read: false,
      type: 'booking',
      created_at: new Date().toISOString()
    });
    setStorageItem('ff_notifications', notifications);

    return newBooking;
  },
  updateBookingStatus: (id, status) => {
    const bookings = getStorageItem('ff_bookings', defaultBookings);
    const index = bookings.findIndex(b => b.id === id);
    if (index > -1) {
      bookings[index].status = status;
      setStorageItem('ff_bookings', bookings);
      
      // If completed, add to purchases
      if (status === 'completed') {
        const b = bookings[index];
        const purchases = getStorageItem('ff_purchase_history', defaultPurchaseHistory);
        const prices = getStorageItem('ff_fuel_prices', defaultPrices);
        purchases.unshift({
          id: `PH-${Math.floor(100 + Math.random() * 900)}`,
          user_id: b.user_id,
          fuel_type: b.fuel_type,
          quantity: b.quantity,
          amount: b.amount,
          price_per_litre: b.fuel_type === 'petrol' ? prices.petrol_price : prices.diesel_price,
          payment_status: 'success',
          created_at: new Date().toISOString()
        });
        setStorageItem('ff_purchase_history', purchases);
      }
      return bookings[index];
    }
    return null;
  },

  // Purchases
  getPurchases: () => getStorageItem('ff_purchase_history', defaultPurchaseHistory),
  addPurchase: (purchase) => {
    const purchases = getStorageItem('ff_purchase_history', defaultPurchaseHistory);
    const newPurchase = {
      ...purchase,
      id: `PH-${Math.floor(100 + Math.random() * 900)}`,
      created_at: new Date().toISOString()
    };
    purchases.unshift(newPurchase);
    setStorageItem('ff_purchase_history', purchases);
    return newPurchase;
  },

  // Payments
  getPayments: () => getStorageItem('ff_payments', defaultPayments),
  addPayment: (payment) => {
    const payments = getStorageItem('ff_payments', defaultPayments);
    const newPayment = {
      ...payment,
      id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      created_at: new Date().toISOString()
    };
    payments.unshift(newPayment);
    setStorageItem('ff_payments', payments);
    return newPayment;
  },

  // Notifications
  getNotifications: () => getStorageItem('ff_notifications', defaultNotifications),
  markNotificationRead: (id) => {
    const notifications = getStorageItem('ff_notifications', defaultNotifications);
    const index = notifications.findIndex(n => n.id === id);
    if (index > -1) {
      notifications[index].read = true;
      setStorageItem('ff_notifications', notifications);
    }
    return notifications;
  },
  clearNotifications: () => {
    setStorageItem('ff_notifications', []);
    return [];
  },

  // Feedback
  getFeedback: () => getStorageItem('ff_feedback', defaultFeedback),
  addFeedback: (fb) => {
    const feedbacks = getStorageItem('ff_feedback', defaultFeedback);
    const newFb = {
      ...fb,
      id: `fb-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    feedbacks.unshift(newFb);
    setStorageItem('ff_feedback', feedbacks);
    return newFb;
  },

  // Vehicles
  getVehicles: () => getStorageItem('ff_vehicles', defaultVehicles),
  addVehicle: (vehicle) => {
    const vehicles = getStorageItem('ff_vehicles', defaultVehicles);
    const newVeh = {
      ...vehicle,
      id: `veh-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    vehicles.push(newVeh);
    setStorageItem('ff_vehicles', vehicles);
    return newVeh;
  },
  deleteVehicle: (id) => {
    const vehicles = getStorageItem('ff_vehicles', defaultVehicles);
    const filtered = vehicles.filter(v => v.id !== id);
    setStorageItem('ff_vehicles', filtered);
    return filtered;
  }
};
