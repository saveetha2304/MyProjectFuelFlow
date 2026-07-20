# FUEL FLOW – Premium AI-Based Smart Petrol Bunk Management System

FUEL FLOW is an enterprise-grade, fully responsive web application for managing smart petrol stations. It is designed with a dark luxury theme, featuring glassmorphism elements, high-fidelity Recharts analytics, Framer Motion animations, and a seamless flow for fuel booking, stock management, and sales reporting.

The system connects to **Supabase** for secure authentication and relational storage, and automatically falls back to an advanced **LocalStorage Mock Database** if Supabase keys are not set.

---

## 🔑 Demo Credentials (Out-of-the-Box Local Database)

You can use the following accounts to log in directly:

### 1. Admin Dashboard Account
- **Email:** `admin@fuelflow.com`
- **Password:** `admin123`
- **Role:** Administrator (Access to sales/revenue charts, stock updates, user management, and price changes).

### 2. Standard User Account
- **Email:** `user@fuelflow.com`
- **Password:** `user123`
- **Role:** Customer (Access to fuel booking, booking history, payment records, QR code receipts, and vehicle settings).

---

## 🛠️ Tech Stack & Features

- **Frontend Framework:** React.js (Vite)
- **Styling:** Tailwind CSS (v4) with custom Glassmorphism components
- **Animations:** Framer Motion for page transitions & animated charts
- **Charts & Data Viz:** Recharts (Sales Trends, Fuel usage, Peak hours)
- **Icons:** Lucide React
- **Database / Backend:** Supabase (Auth, RLS) & LocalStorage fallback
- **Features:**
  - **Live Petrol & Diesel Price Cards:** Updates in real-time.
  - **Fuel Booking:** Petrol or Diesel selection, quantity estimation, calendar booking, QR code receipt generation.
  - **Admin Control Panel:** Live stock status (low stock warnings), daily sales analysis, price management.
  - **Invoice Download:** Save booking receipts directly to PDF.

---

## 🚀 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Dev Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```
