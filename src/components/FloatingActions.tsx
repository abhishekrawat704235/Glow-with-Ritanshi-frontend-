import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import StudioAssistant from '@/components/StudioAssistant';
import WhatsAppButton from '@/components/WhatsAppButton';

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
        <StudioAssistant />
        <WhatsAppButton className="shadow-soft px-4 py-3">Chat with us</WhatsAppButton>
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
