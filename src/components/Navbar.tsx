import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/utils/siteConfig';
import WhatsAppButton from '@/components/WhatsAppButton';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/videos', label: 'Videos' },
  { to: '/packages', label: 'Packages' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);       
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      style={{
        backgroundImage: "linear-gradient(90deg, rgba(251,247,242,.96), rgba(251,247,242,.89)), url('/images/bridal/bridal(2)1.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center 35%',
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        open ? 'bg-ivory/95 backdrop-blur-sm' : scrolled ? 'bg-ivory/60 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-px flex items-center justify-between h-12 lg:h-15">
        <Link to="/" className="flex flex-col leading-none group" onClick={() => setOpen(false)}>
          <span className="font-display text-xl lg:text-2xl tracking-tight text-ink group-hover:text-wine-500 transition-colors">
            {siteConfig.brandName}
          </span>
          <span className="text-[10px] tracking-wide2 text-ink/50 mt-1 hidden sm:block">
            {siteConfig.tagline.toUpperCase()}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-3 xl:gap-6 2xl:gap-8" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm transition-colors relative py-1 ${
                  isActive ? 'text-wine-500' : 'text-ink/75 hover:text-wine-500'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <WhatsAppButton className="uppercase tracking-wide !h-10 !min-w-[10.75rem] !py-0">WhatsApp Us</WhatsAppButton>
          <Link to="/booking" className="btn-primary !rounded-full !h-10 !min-w-[10.75rem] !px-5 !py-0">Book Now</Link>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-ink"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 bottom-0 bg-ivory transition-transform duration-300 ease-out overflow-y-auto ${
          open ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        <nav className="flex flex-col container-px py-8 gap-1" aria-label="Mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-4 text-lg font-display border-b border-ink/10 ${isActive ? 'text-wine-500' : 'text-ink'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <WhatsAppButton className="mt-6 w-full">WhatsApp Us</WhatsAppButton>
          <Link to="/booking" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full">
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
