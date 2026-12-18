import { ReactNode, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, LogOut, Sparkles, ExternalLink } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/calendar', label: 'Calendar', icon: CalendarDays },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { isAuthed, logout } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthed) navigate('/admin/login', { replace: true });
  }, [isAuthed, navigate]);

  if (!isAuthed) return null;

  return (
    <div className="min-h-screen bg-ivory-deep flex flex-col lg:flex-row">
      <aside className="lg:w-64 shrink-0 bg-ink text-ivory flex lg:flex-col justify-between lg:justify-start">
        <div className="flex items-center gap-2 px-6 py-6 lg:border-b lg:border-ivory/10">
          <Sparkles size={18} className="text-gold-300" />
          <span className="font-display text-lg">RM Admin</span>
        </div>

        <nav className="flex lg:flex-col gap-1 px-3 py-2 lg:py-6">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
                  active ? 'bg-ivory/10 text-ivory' : 'text-ivory/60 hover:text-ivory hover:bg-ivory/5'
                }`}
              >
                <Icon size={16} /> {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex flex-col gap-1 px-3 py-6 mt-auto">
          <Link to="/" target="_blank" className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-ivory/60 hover:text-ivory hover:bg-ivory/5 transition-colors">
            <ExternalLink size={16} /> View Site
          </Link>
          <button onClick={() => { logout(); navigate('/admin/login'); }} className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-ivory/60 hover:text-ivory hover:bg-ivory/5 transition-colors">
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 sm:p-10">{children}</main>
    </div>
  );
}
