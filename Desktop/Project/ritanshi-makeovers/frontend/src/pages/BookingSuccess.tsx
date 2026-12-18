import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Home as HomeIcon } from 'lucide-react';
import { getBookingById } from '@/utils/bookingStore';
import { formatDateDisplay } from '@/utils/validation';
import { whatsappLink } from '@/utils/siteConfig';
import { Booking } from '@/types';

export default function BookingSuccess() {
  const [params] = useSearchParams();
  const id = params.get('id') ?? '';
  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);

  useEffect(() => {
    if (!id) {
      setBooking(null);
      return;
    }
    getBookingById(id).then((b) => setBooking(b ?? null));
  }, [id]);

  if (booking === undefined) {
    return <div className="pt-40 pb-24 container-px text-center text-ink/50">Loading your booking...</div>;
  }

  if (booking === null) {
    return (
      <div className="pt-40 pb-24 container-px text-center max-w-lg mx-auto">
        <h1 className="font-display text-3xl mb-4">Booking not found</h1>
        <p className="text-ink/60 mb-8">We couldn't find that booking request. It may have been removed, or the link is incorrect.</p>
        <Link to="/booking" className="btn-primary">Start a New Booking</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px max-w-2xl mx-auto text-center">
        <CheckCircle2 size={52} className="text-wine-500 mx-auto mb-6" />
        <h1 className="font-display text-3xl sm:text-4xl mb-4">Booking Request Submitted</h1>
        <p className="text-ink/65 leading-relaxed max-w-lg mx-auto">
          Your booking request has been submitted successfully. Ritanshi Makeovers will confirm your appointment.
        </p>

        <div className="card text-left p-7 sm:p-9 mt-10">
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-ink/10">
            <div>
              <p className="text-xs text-ink/45 tracking-wide">BOOKING ID</p>
              <p className="font-display text-2xl text-wine-500 mt-1">{booking.id}</p>
            </div>
            <span className="text-xs px-3 py-1.5 rounded-full bg-gold-100 text-gold-600 tracking-wide">
              {booking.status === 'Pending' ? 'Pending Confirmation' : booking.status}
            </span>
          </div>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <Row label="Client Name" value={booking.clientName} />
            <Row label="Service" value={booking.service} />
            <Row label="Package" value={booking.package || 'None selected'} />
            <Row label="Date" value={formatDateDisplay(booking.eventDate)} />
            <Row label="Time" value={booking.preferredTime} />
            <Row label="Location" value={booking.location} />
          </dl>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href={whatsappLink(`Hi Ritanshi Makeovers, I just submitted booking request ${booking.id}.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary w-full sm:w-auto"
          >
            <MessageCircle size={16} /> Message on WhatsApp
          </a>
          <Link to="/" className="btn-secondary w-full sm:w-auto">
            <HomeIcon size={16} /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] tracking-wide text-ink/45">{label.toUpperCase()}</dt>
      <dd className="text-ink mt-0.5">{value}</dd>
    </div>
  );
}
