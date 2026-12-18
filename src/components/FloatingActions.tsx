import { useEffect, useState } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsappLink } from '@/utils/siteConfig';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-24 lg:bottom-8 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className={`w-11 h-11 rounded-full bg-ink text-ivory flex items-center justify-center shadow-soft transition-all duration-300 ${
            showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ArrowUp size={18} />
        </button>
        <a
          href={whatsappLink('Hi Ritanshi Makeovers, I would like to know more.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-[52px] h-[52px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-soft hover:scale-105 transition-transform duration-300"
        >
          <MessageCircle size={24} />
        </a>
      </div>

      {/* Mobile fixed bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur-sm border-t border-ink/10 p-3">
        <Link to="/booking" className="btn-primary w-full">
          Book Now
        </Link>
      </div>
    </>
  );
}
