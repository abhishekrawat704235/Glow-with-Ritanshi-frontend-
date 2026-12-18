import { Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { useScrollToTopOnRouteChange } from '@/hooks/useScrollTop';

import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Portfolio from '@/pages/Portfolio';
import Videos from '@/pages/Videos';
import Packages from '@/pages/Packages';
import Reviews from '@/pages/Reviews';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';
import Booking from '@/pages/Booking';
import BookingSuccess from '@/pages/BookingSuccess';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsAndConditions from '@/pages/TermsAndConditions';
import CancellationPolicy from '@/pages/CancellationPolicy';
import NotFound from '@/pages/NotFound';

import AdminLogin from '@/admin/AdminLogin';
import AdminLayout from '@/admin/AdminLayout';
import AdminDashboard from '@/admin/AdminDashboard';
import BookingDetails from '@/admin/BookingDetails';
import AdminCalendar from '@/admin/AdminCalendar';

function SiteLayout({ children }: { children: React.ReactNode }) {
  useScrollToTopOnRouteChange();
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SiteLayout><Home /></SiteLayout>} />
      <Route path="/about" element={<SiteLayout><About /></SiteLayout>} />
      <Route path="/services" element={<SiteLayout><Services /></SiteLayout>} />
      <Route path="/portfolio" element={<SiteLayout><Portfolio /></SiteLayout>} />
      <Route path="/videos" element={<SiteLayout><Videos /></SiteLayout>} />
      <Route path="/packages" element={<SiteLayout><Packages /></SiteLayout>} />
      <Route path="/reviews" element={<SiteLayout><Reviews /></SiteLayout>} />
      <Route path="/faq" element={<SiteLayout><FAQ /></SiteLayout>} />
      <Route path="/contact" element={<SiteLayout><Contact /></SiteLayout>} />
      <Route path="/booking" element={<SiteLayout><Booking /></SiteLayout>} />
      <Route path="/booking-success" element={<SiteLayout><BookingSuccess /></SiteLayout>} />
      <Route path="/privacy-policy" element={<SiteLayout><PrivacyPolicy /></SiteLayout>} />
      <Route path="/terms-and-conditions" element={<SiteLayout><TermsAndConditions /></SiteLayout>} />
      <Route path="/cancellation-policy" element={<SiteLayout><CancellationPolicy /></SiteLayout>} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        }
      />
      <Route
        path="/admin/bookings/:id"
        element={
          <AdminLayout>
            <BookingDetails />
          </AdminLayout>
        }
      />
      <Route
        path="/admin/calendar"
        element={
          <AdminLayout>
            <AdminCalendar />
          </AdminLayout>
        }
      />

      <Route path="*" element={<SiteLayout><NotFound /></SiteLayout>} />
    </Routes>
  );
}
