import { supabase, isSupabaseConfigured } from './supabase';
import { mockDB } from './mockData';

// Session storage helper for mock login state
const getMockSession = () => {
  const session = localStorage.getItem('ff_session');
  return session ? JSON.parse(session) : null;
};

const setMockSession = (user) => {
  if (user) {
    localStorage.setItem('ff_session', JSON.stringify(user));
  } else {
    localStorage.removeItem('ff_session');
  }
};

export const db = {
  // --- AUTH OPERATIONS ---
  getCurrentUser: async () => {
    if (isSupabaseConfigured) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      return profile || { id: user.id, email: user.email, role: 'user' };
    } else {
      return getMockSession();
    }
  },

  signIn: async (email, password) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();
      
      if (profileError) throw profileError;
      return profile;
    } else {
      // Mock Auth check
      const profiles = mockDB.getProfiles();
      const profile = profiles.find(p => p.email === email);
      
      if (!profile) {
        throw new Error('User not found.');
      }
      
      // Simple credentials check based on seeded values
      if (email === 'admin@fuelflow.com' && password === 'admin123') {
        setMockSession(profile);
        return profile;
      } else if (email === 'user@fuelflow.com' && password === 'user123') {
        setMockSession(profile);
        return profile;
      } else if (password === 'password' || password === profile.phone || password.length >= 6) {
        // Fallback for custom registered mock users
        setMockSession(profile);
        return profile;
      } else {
        throw new Error('Invalid credentials.');
      }
    }
  },

  signUp: async (email, password, name, phone, vehicleNo) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;

      const profile = {
        id: data.user.id,
        email,
        name,
        role: 'user',
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
        phone,
        vehicle_no: vehicleNo,
        created_at: new Date().toISOString()
      };

      const { error: profileError } = await supabase
        .from('profiles')
        .insert([profile]);
      
      if (profileError) throw profileError;
      return profile;
    } else {
      const profiles = mockDB.getProfiles();
      if (profiles.some(p => p.email === email)) {
        throw new Error('Email already registered.');
      }

      const newProfile = {
        id: `mock-user-${Date.now()}`,
        email,
        name,
        role: 'user',
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
        phone,
        vehicle_no: vehicleNo,
        created_at: new Date().toISOString()
      };

      mockDB.saveProfile(newProfile);
      setMockSession(newProfile);

      // Register default vehicle if provided
      if (vehicleNo) {
        mockDB.addVehicle({
          user_id: newProfile.id,
          vehicle_no: vehicleNo,
          vehicle_type: 'Primary Vehicle',
          fuel_type: 'petrol'
        });
      }

      return newProfile;
    }
  },

  signOut: async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    } else {
      setMockSession(null);
    }
    return true;
  },

  updateProfile: async (userId, updates) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      const session = getMockSession();
      if (session && session.id === userId) {
        const updated = { ...session, ...updates };
        mockDB.saveProfile(updated);
        setMockSession(updated);
        return updated;
      }
      return null;
    }
  },

  // --- LIVE FUEL PRICES ---
  getFuelPrices: async () => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('fuel_prices')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();
      if (error) return mockDB.getFuelPrices(); // Graceful fallback
      return data;
    } else {
      return mockDB.getFuelPrices();
    }
  },

  updateFuelPrices: async (petrol, diesel, adminName) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('fuel_prices')
        .insert([{
          petrol_price: parseFloat(petrol),
          diesel_price: parseFloat(diesel),
          updated_by: adminName,
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.updateFuelPrices(petrol, diesel, adminName);
    }
  },

  // --- FUEL STOCK ---
  getFuelStock: async () => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('fuel_stock')
        .select('*')
        .single();
      if (error) return mockDB.getFuelStock(); // Fallback
      return data;
    } else {
      return mockDB.getFuelStock();
    }
  },

  updateFuelStock: async (petrol, diesel) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('fuel_stock')
        .update({
          petrol_available: parseInt(petrol),
          diesel_available: parseInt(diesel),
          updated_at: new Date().toISOString()
        })
        .eq('id', '1') // Assuming singleton ID 1
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.updateFuelStock(petrol, diesel);
    }
  },

  // --- BOOKINGS ---
  getBookings: async (userId, isAdmin = false) => {
    if (isSupabaseConfigured) {
      let query = supabase.from('bookings').select('*').order('created_at', { ascending: false });
      if (!isAdmin && userId) {
        query = query.eq('user_id', userId);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    } else {
      const all = mockDB.getBookings();
      if (isAdmin) return all;
      return all.filter(b => b.user_id === userId);
    }
  },

  createBooking: async (booking) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('bookings')
        .insert([booking])
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.addBooking(booking);
    }
  },

  updateBookingStatus: async (id, status) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.updateBookingStatus(id, status);
    }
  },

  // --- PURCHASES (Bunk History) ---
  getPurchases: async (userId, isAdmin = false) => {
    if (isSupabaseConfigured) {
      let query = supabase.from('purchase_history').select('*').order('created_at', { ascending: false });
      if (!isAdmin && userId) {
        query = query.eq('user_id', userId);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    } else {
      const all = mockDB.getPurchases();
      if (isAdmin) return all;
      return all.filter(p => p.user_id === userId);
    }
  },

  // --- PAYMENTS ---
  getPayments: async (isAdmin = false) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      return mockDB.getPayments();
    }
  },

  addPayment: async (payment) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('payments')
        .insert([payment])
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.addPayment(payment);
    }
  },

  // --- NOTIFICATIONS ---
  getNotifications: async (userId) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      return mockDB.getNotifications().filter(n => n.user_id === userId);
    }
  },

  markNotificationRead: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('id', id);
      if (error) throw error;
      return true;
    } else {
      mockDB.markNotificationRead(id);
      return true;
    }
  },

  clearNotifications: async (userId) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('user_id', userId);
      if (error) throw error;
      return true;
    } else {
      mockDB.clearNotifications();
      return true;
    }
  },

  // --- FEEDBACK ---
  getFeedback: async () => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('feedback')
        .select('*, profiles(name, avatar)')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      const feedbackList = mockDB.getFeedback();
      const profiles = mockDB.getProfiles();
      
      // Join profile metadata
      return feedbackList.map(f => {
        const prof = profiles.find(p => p.id === f.user_id);
        return {
          ...f,
          profiles: {
            name: prof ? prof.name : 'Anonymous User',
            avatar: prof ? prof.avatar : ''
          }
        };
      });
    }
  },

  addFeedback: async (feedback) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('feedback')
        .insert([feedback])
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.addFeedback(feedback);
    }
  },

  // --- VEHICLES ---
  getVehicles: async (userId) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data;
    } else {
      return mockDB.getVehicles().filter(v => v.user_id === userId);
    }
  },

  addVehicle: async (vehicle) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('vehicles')
        .insert([vehicle])
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      return mockDB.addVehicle(vehicle);
    }
  },

  deleteVehicle: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase
        .from('vehicles')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } else {
      mockDB.deleteVehicle(id);
      return true;
    }
  }
};
