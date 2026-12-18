import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Booking } from '@/types';
import { getAllBookings } from '@/utils/bookingStore';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export default function AdminCalendar() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [viewDate, setViewDate] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    getAllBookings().then(setBookings);
  }, []);

  const bookingsByDate = useMemo(() => {
    const map: Record<string, Booking[]> = {};
    bookings.forEach((b) => {
      if (!map[b.eventDate]) map[b.eventDate] = [];
      map[b.eventDate].push(b);
    });
    return map;
  }, [bookings]);

  const days = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewDate]);

  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const selectedBookings = selectedDate ? bookingsByDate[selectedDate] ?? [] : [];

  return (
    <div>
      <h1 className="font-display text-2xl sm:text-3xl text-ink mb-1">Booking Calendar</h1>
      <p className="text-sm text-ink/50 mb-8">A month-at-a-glance view of all booking requests by event date.</p>

      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="bg-white border border-ink/10 rounded-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setViewDate((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))} className="p-2 rounded-full hover:bg-ivory-deep transition-colors" aria-label="Previous month">
              <ChevronLeft size={18} />
            </button>
            <span className="font-display text-lg">{monthLabel}</span>
            <button onClick={() => setViewDate((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))} className="p-2 rounded-full hover:bg-ivory-deep transition-colors" aria-label="Next month">
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEKDAYS.map((w) => (
              <div key={w} className="text-center text-[11px] text-ink/40 py-1">{w}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((date, idx) => {
              if (!date) return <div key={idx} />;
              const iso = toISO(date);
              const dayBookings = bookingsByDate[iso] ?? [];
              const isSelected = selectedDate === iso;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDate(iso)}
                  className={`aspect-square rounded-sm text-sm flex flex-col items-center justify-center gap-0.5 transition-colors relative ${
                    isSelected ? 'bg-wine-500 text-ivory' : 'hover:bg-ivory-deep text-ink'
                  }`}
                >
                  {date.getDate()}
                  {dayBookings.length > 0 && (
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-gold-300' : 'bg-wine-500'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-ink/10 rounded-sm p-6">
          <h2 className="font-display text-lg mb-4">
            {selectedDate ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long' }) : 'Select a date'}
          </h2>
          {selectedDate === null && <p className="text-sm text-ink/45">Click a date with a marker to see bookings.</p>}
          {selectedDate !== null && selectedBookings.length === 0 && (
            <p className="text-sm text-ink/45">No bookings on this date.</p>
          )}
          <ul className="flex flex-col gap-3">
            {selectedBookings.map((b) => (
              <li key={b.id}>
                <Link to={`/admin/bookings/${b.id}`} className="block border border-ink/10 rounded-sm p-3 hover:border-wine-500 transition-colors">
                  <p className="text-sm font-medium text-ink">{b.clientName}</p>
                  <p className="text-xs text-ink/50 mt-0.5">{b.service} · {b.preferredTime}</p>
                  <p className="text-[11px] text-wine-500 mt-1">{b.id}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
