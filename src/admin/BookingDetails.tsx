import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, X, CheckCheck } from 'lucide-react';
import { Booking, BookingStatus } from '@/types';
import { getBookingById, updateBookingStatus } from '@/utils/bookingStore';
import { formatDateDisplay } from '@/utils/validation';

const statusStyles: Record<BookingStatus, string> = {
  Pending: 'bg-gold-100 text-gold-600',
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Completed: 'bg-ink/10 text-ink/60',
  Cancelled: 'bg-wine-100 text-wine-600',
};

export default function BookingDetails() {
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);

  async function refresh() {
    if (!id) return;
    const b = await getBookingById(id);
    setBooking(b ?? null);
  }

  useEffect(() => {
    refresh();
  }, [id]);

  async function handleStatus(status: BookingStatus) {
    if (!id) return;
    await updateBookingStatus(id, status);
    refresh();
  }

  if (booking === undefined) return <p className="text-ink/40 text-sm">Loading...</p>;

  if (booking === null) {
    return (
      <div>
        <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-ink/60 hover:text-ink mb-6">
          <ArrowLeft size={15} /> Back to Dashboard
        </Link>
        <p className="text-ink/60 text-sm">Booking not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-ink/60 hover:text-ink mb-6">
        <ArrowLeft size={15} /> Back to Dashboard
      </Link>

      <div className="bg-white border border-ink/10 rounded-sm p-8">
        <div className="flex items-start justify-between gap-4 mb-8 pb-8 border-b border-ink/10">
          <div>
            <p className="text-xs text-ink/45 tracking-wide">BOOKING ID</p>
            <p className="font-display text-2xl text-wine-500 mt-1">{booking.id}</p>
            <p className="text-xs text-ink/40 mt-2">Submitted {new Date(booking.createdAt).toLocaleString('en-IN')}</p>
          </div>
          <span className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap ${statusStyles[booking.status]}`}>
            {booking.status}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
          <Detail label="Client Name" value={booking.clientName} />
          <Detail label="Phone" value={booking.phone} />
          <Detail label="Email" value={booking.email} />
          <Detail label="Instagram" value={booking.instagram || '—'} />
          <Detail label="Service" value={booking.service} />
          <Detail label="Package" value={booking.package || 'None selected'} />
          <Detail label="Event Type" value={booking.eventType} />
          <Detail label="Date" value={formatDateDisplay(booking.eventDate)} />
          <Detail label="Time" value={booking.preferredTime} />
          <Detail label="Number of People" value={String(booking.numberOfPeople)} />
          <Detail label="Location" value={booking.location} className="sm:col-span-2" />
          <Detail label="Requirements" value={booking.requirements || '—'} className="sm:col-span-2" />
        </div>

        <div className="flex flex-wrap gap-3 mt-9 pt-8 border-t border-ink/10">
          <button onClick={() => handleStatus('Confirmed')} className="btn-primary !py-2.5 !px-5 text-xs">
            <Check size={14} /> Confirm
          </button>
          <button onClick={() => handleStatus('Completed')} className="btn-secondary !py-2.5 !px-5 text-xs">
            <CheckCheck size={14} /> Mark Completed
          </button>
          <button onClick={() => handleStatus('Cancelled')} className="btn-secondary !py-2.5 !px-5 text-xs hover:!border-wine-500 hover:!text-wine-500">
            <X size={14} /> Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-[11px] tracking-wide text-ink/45">{label.toUpperCase()}</dt>
      <dd className="text-ink mt-0.5">{value}</dd>
    </div>
  );
}
