import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Mail, Phone } from 'lucide-react';
import { siteConfig, whatsappLink } from '@/utils/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-px py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1 flex flex-col gap-4">
          <span className="font-display text-2xl">{siteConfig.brandName}</span>
          <p className="text-ivory/60 text-sm leading-relaxed">
            Professional Makeup Artist
            <br />
            {siteConfig.city}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:border-gold-300 hover:text-gold-300 transition-colors"
            >
              <Instagram size={17} />
            </a>
            <a
              href={whatsappLink('Hi Ritanshi Makeovers, I would like to know more.')}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:border-gold-300 hover:text-gold-300 transition-colors"
            >
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm tracking-wide2 text-gold-300 mb-5">QUICK LINKS</h3>
          <ul className="flex flex-col gap-3 text-sm text-ivory/70">
            <li><Link to="/services" className="hover:text-ivory transition-colors">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-ivory transition-colors">Portfolio</Link></li>
            <li><Link to="/packages" className="hover:text-ivory transition-colors">Packages</Link></li>
            <li><Link to="/about" className="hover:text-ivory transition-colors">About</Link></li>
            <li><Link to="/booking" className="hover:text-ivory transition-colors">Book an Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm tracking-wide2 text-gold-300 mb-5"><Link to="/contact" className="hover:text-ivory transition-colors">CONTACT</Link></h3>
          <ul className="flex flex-col gap-3 text-sm text-ivory/70">
            <li><a href={siteConfig.phoneDial} className="inline-flex items-center gap-2 hover:text-ivory"><Phone size={14} /> {siteConfig.phoneDisplay}</a></li>
            <li><a href={"mailto:" + siteConfig.email} className="inline-flex items-center gap-2 hover:text-ivory"><Mail size={14} /> {siteConfig.email}</a></li>
            <li><a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ivory"><Instagram size={14} /> {siteConfig.instagramHandle}</a></li>
            <li><a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(siteConfig.address)} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{siteConfig.address}</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm tracking-wide2 text-gold-300 mb-5">POLICIES</h3>
          <ul className="flex flex-col gap-3 text-sm text-ivory/70">
            <li><Link to="/privacy-policy" className="hover:text-ivory transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions" className="hover:text-ivory transition-colors">Terms &amp; Conditions</Link></li>
            <li><Link to="/cancellation-policy" className="hover:text-ivory transition-colors">Cancellation Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory/45">
          <span>&copy; {year} {siteConfig.brandName}. All rights reserved.</span>
          <span>Website built for demonstration purposes.</span>
        </div>
      </div>
    </footer>
  );
}
