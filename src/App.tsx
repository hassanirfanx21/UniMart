import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Homepage } from './components/Homepage';
import { LoginSignup } from './components/LoginSignup';
import { Catalogue } from './components/Catalogue';
import { AdminDashboard } from './components/AdminDashboard';

/**
 * UNIMART E-Commerce Platform
 * ============================
 * A 4-page responsive e-commerce website for university students
 * 
 * WebAssembly Fix v3.0:
 * All problematic packages have been stubbed or replaced:
 * - chart.tsx: Removed recharts → Using SimpleCharts.tsx
 * - calendar.tsx: Removed react-day-picker
 * - carousel.tsx: Removed embla-carousel-react
 * - command.tsx: Removed cmdk
 * - drawer.tsx: Removed vaul
 * - sonner.tsx: Removed next-themes and sonner
 * - input-otp.tsx: Removed input-otp
 * - resizable.tsx: Removed react-resizable-panels
 * - label.tsx: Removed @radix-ui/react-label@2.1.2 → Using native <label>
 * - select.tsx: Removed @radix-ui/react-select@2.1.6
 * - context-menu.tsx: Removed @radix-ui/react-context-menu@2.2.6
 * - dropdown-menu.tsx: Removed @radix-ui/react-dropdown-menu@2.1.6
 * - form.tsx: Removed @radix-ui/react-label@2.1.2 reference
 */

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#151b2e] to-[#1e293b]">
        <Navigation />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/preview_page.html" element={<Homepage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
