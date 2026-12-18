import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UNAVAILABLE_DATES } from '@/utils/bookingStore';

interface BookingCalendarProps {
  selectedDate: string;
  onSelect: (date: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function toISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export default function BookingCalendar({ selectedDate, onSelect }: BookingCalendarProps) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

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

  const canGoBack = viewDate.getFullYear() > today.getFullYear() || viewDate.getMonth() > today.getMonth();

  return (
    <div className="border border-ink/15 rounded-sm p-5 sm:p-6 bg-white">
      <div className="flex items-center justify-between mb-5">
        <button
          type="button"
          disabled={!canGoBack}
          onClick={() => setViewDate((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))}
          aria-label="Previous month"
          className="p-2 rounded-full hover:bg-ivory-deep disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-display text-lg text-ink">{monthLabel}</span>
        <button
          type="button"
          onClick={() => setViewDate((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))}
          aria-label="Next month"
          className="p-2 rounded-full hover:bg-ivory-deep transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="text-center text-[11px] text-ink/40 py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((date, idx) => {
          if (!date) return <div key={idx} />;
          const iso = toISO(date);
          const isPast = date < today;
          const isUnavailable = UNAVAILABLE_DATES.includes(iso);
          const isSelected = selectedDate === iso;
          const disabled = isPast || isUnavailable;

          return (
            <button
              type="button"
              key={idx}
              disabled={disabled}
              onClick={() => onSelect(iso)}
              aria-pressed={isSelected}
              aria-label={`${date.toDateString()}${isUnavailable ? ', unavailable' : ''}`}
              className={`aspect-square rounded-full text-sm flex items-center justify-center transition-colors duration-150
                ${disabled ? 'text-ink/20 line-through cursor-not-allowed' : 'text-ink hover:bg-blush'}
                ${isSelected ? '!bg-wine-500 !text-ivory' : ''}
              `}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 mt-5 pt-4 border-t border-ink/10 text-[11px] text-ink/50">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-wine-500 inline-block" /> Selected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-ink/15 inline-block" /> Unavailable
        </span>
      </div>
    </div>
  );
}
