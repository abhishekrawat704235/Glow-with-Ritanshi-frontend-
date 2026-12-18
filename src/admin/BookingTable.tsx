import { Link } from 'react-router-dom';
import { Eye, Check, X, CheckCheck, CalendarX } from 'lucide-react';
import { Booking, BookingStatus } from '@/types';
import { formatDateDisplay } from '@/utils/validation';

const statusStyles: Record<BookingStatus, string> = {
  Pending: 'bg-gold-100 text-gold-600',
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Completed: 'bg-ink/10 text-ink/60',
  Cancelled: 'bg-wine-100 text-wine-600',
};

interface BookingTableProps {
  bookings: Booking[];
  onUpdateStatus: (id: string, status: BookingStatus) => void;
}

export default function BookingTable({ bookings, onUpdateStatus }: BookingTableProps) {
  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-3 text-ink/45 bg-white rounded-sm border border-ink/10">
        <CalendarX size={30} />
        <p className="text-sm">No bookings match your current filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-sm border border-ink/10 overflow-x-auto">
      <table className="w-full text-sm min-w-[860px]">
        <thead>
          <tr className="text-left text-[11px] tracking-wide text-ink/45 border-b border-ink/10">
            <th className="px-5 py-4 font-normal">Booking ID</th>
            <th className="px-5 py-4 font-normal">Client Name</th>
            <th className="px-5 py-4 font-normal">Phone</th>
            <th className="px-5 py-4 font-normal">Service</th>
            <th className="px-5 py-4 font-normal">Date</th>
            <th className="px-5 py-4 font-normal">Time</th>
            <th className="px-5 py-4 font-normal">Status</th>
            <th className="px-5 py-4 font-normal text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id} className="border-b border-ink/5 last:border-0 hover:bg-ivory-deep/50 transition-colors">
              <td className="px-5 py-4 font-medium text-wine-500 whitespace-nowrap">{b.id}</td>
              <td className="px-5 py-4 whitespace-nowrap">{b.clientName}</td>
              <td className="px-5 py-4 whitespace-nowrap text-ink/60">{b.phone}</td>
              <td className="px-5 py-4 whitespace-nowrap">{b.service}</td>
              <td className="px-5 py-4 whitespace-nowrap text-ink/60">{formatDateDisplay(b.eventDate)}</td>
              <td className="px-5 py-4 whitespace-nowrap text-ink/60">{b.preferredTime}</td>
              <td className="px-5 py-4">
                <span className={`text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyles[b.status]}`}>
                  {b.status}
                </span>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-1">
                  <Link to={`/admin/bookings/${b.id}`} aria-label="View booking" className="p-2 text-ink/50 hover:text-wine-500 transition-colors">
                    <Eye size={15} />
                  </Link>
                  {b.status !== 'Confirmed' && (
                    <button aria-label="Confirm booking" onClick={() => onUpdateStatus(b.id, 'Confirmed')} className="p-2 text-ink/50 hover:text-emerald-600 transition-colors">
                      <Check size={15} />
                    </button>
                  )}
                  {b.status !== 'Completed' && (
                    <button aria-label="Mark completed" onClick={() => onUpdateStatus(b.id, 'Completed')} className="p-2 text-ink/50 hover:text-ink transition-colors">
                      <CheckCheck size={15} />
                    </button>
                  )}
                  {b.status !== 'Cancelled' && (
                    <button aria-label="Cancel booking" onClick={() => onUpdateStatus(b.id, 'Cancelled')} className="p-2 text-ink/50 hover:text-wine-500 transition-colors">
                      <X size={15} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
