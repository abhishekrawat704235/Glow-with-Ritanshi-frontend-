// ---------------------------------------------------------------------------
// Booking storage layer.
//
// For this initial version, bookings are persisted to localStorage so the
// booking flow and admin dashboard both work fully client-side with no
// backend required.
//
// TO CONNECT A REAL BACKEND LATER (Supabase / Firebase / MongoDB / REST):
// Replace the function bodies below (getAllBookings, saveBooking,
// updateBookingStatus, deleteBooking) with calls to your API/SDK. Every
// function already returns a Promise, so calling code does not need to
// change — only the implementation inside this file does.
// ---------------------------------------------------------------------------
import { Booking, BookingStatus, NewBookingInput } from '@/types';

const STORAGE_KEY = 'rm_bookings_v1';
const COUNTER_KEY = 'rm_booking_counter_v1';

function readRaw(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

function writeRaw(bookings: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

/** Generates a booking ID like RM-2026-0001, incrementing per year. */
function generateBookingId(): string {
  const year = new Date().getFullYear();
  const counters = JSON.parse(localStorage.getItem(COUNTER_KEY) || '{}') as Record<string, number>;
  const next = (counters[year] || 0) + 1;
  counters[year] = next;
  localStorage.setItem(COUNTER_KEY, JSON.stringify(counters));
  return `RM-${year}-${String(next).padStart(4, '0')}`;
}

export async function getAllBookings(): Promise<Booking[]> {
  return readRaw().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getBookingById(id: string): Promise<Booking | undefined> {
  return readRaw().find((b) => b.id === id);
}

export async function saveBooking(input: NewBookingInput): Promise<Booking> {
  const bookings = readRaw();
  const newBooking: Booking = {
    ...input,
    id: generateBookingId(),
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  writeRaw(bookings);
  return newBooking;
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<void> {
  const bookings = readRaw();
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx !== -1) {
    bookings[idx].status = status;
    writeRaw(bookings);
  }
}

export async function deleteBooking(id: string): Promise<void> {
  writeRaw(readRaw().filter((b) => b.id !== id));
}

/** Dates the artist is marked unavailable — demo data, edit freely. */
export const UNAVAILABLE_DATES: string[] = (() => {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 1; i <= 40; i += 7) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
})();

export const TIME_SLOTS: string[] = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
];

/** Returns booked time slots (Pending or Confirmed) for a given date. */
export async function getBookedSlotsForDate(date: string): Promise<string[]> {
  const bookings = readRaw();
  return bookings
    .filter((b) => b.eventDate === date && (b.status === 'Pending' || b.status === 'Confirmed'))
    .map((b) => b.preferredTime);
}
