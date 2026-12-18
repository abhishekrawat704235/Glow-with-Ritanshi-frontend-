import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Booking, BookingStatus } from '@/types';
import { getAllBookings, updateBookingStatus } from '@/utils/bookingStore';
import BookingTable from './BookingTable';

const STATUS_FILTERS: ('All' | BookingStatus)[] = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [dateFilter, setDateFilter] = useState('');

  async function refresh() {
    setLoading(true);
    const data = await getAllBookings();
    setBookings(data);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleUpdateStatus(id: string, status: BookingStatus) {
    await updateBookingStatus(id, status);
    refresh();
  }

  const stats = useMemo(
    () => ({
      total: bookings.length,
      pending: bookings.filter((b) => b.status === 'Pending').length,
      confirmed: bookings.filter((b) => b.status === 'Confirmed').length,
      completed: bookings.filter((b) => b.status === 'Completed').length,
      cancelled: bookings.filter((b) => b.status === 'Cancelled').length,
    }),
    [bookings]
  );

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesSearch =
        !search ||
        b.clientName.toLowerCase().includes(search.toLowerCase()) ||
        b.id.toLowerCase().includes(search.toLowerCase()) ||
        b.phone.includes(search);
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchesDate = !dateFilter || b.eventDate === dateFilter;
      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [bookings, search, statusFilter, dateFilter]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-ink">Bookings Dashboard</h1>
          <p className="text-sm text-ink/50 mt-1">Manage and review all incoming booking requests.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        <StatBlock label="Total Bookings" value={stats.total} />
        <StatBlock label="Pending" value={stats.pending} accent="text-gold-600" />
        <StatBlock label="Confirmed" value={stats.confirmed} accent="text-emerald-600" />
        <StatBlock label="Completed" value={stats.completed} accent="text-ink/60" />
        <StatBlock label="Cancelled" value={stats.cancelled} accent="text-wine-500" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35" />
          <input
            className="input-field !pl-10"
            placeholder="Search by name, phone or booking ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="input-field sm:w-48" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}>
          {STATUS_FILTERS.map((s) => (
            <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
          ))}
        </select>
        <input
          type="date"
          className="input-field sm:w-48"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="py-20 text-center text-ink/40 text-sm">Loading bookings...</div>
      ) : (
        <BookingTable bookings={filtered} onUpdateStatus={handleUpdateStatus} />
      )}
    </div>
  );
}

function StatBlock({ label, value, accent = 'text-ink' }: { label: string; value: number; accent?: string }) {
  return (
    <div className="bg-white border border-ink/10 rounded-sm p-5">
      <p className={`font-display text-3xl ${accent}`}>{value}</p>
      <p className="text-[11px] tracking-wide text-ink/45 mt-1">{label}</p>
    </div>
  );
}
