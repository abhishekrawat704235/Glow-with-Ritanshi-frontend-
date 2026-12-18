export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  // Accepts Indian 10-digit numbers, optionally with +91 / spaces / dashes
  const cleaned = value.replace(/[\s-]/g, '');
  return /^(\+91)?[6-9]\d{9}$/.test(cleaned);
}

export function isValidFutureDate(value: string): boolean {
  if (!value) return false;
  const date = new Date(value + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return !Number.isNaN(date.getTime()) && date >= today;
}

export function isNonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

export function formatPrice(value: number | null): string {
  if (value === null) return 'Contact for Price';
  return `₹${value.toLocaleString('en-IN')}`;
}

export function formatDateDisplay(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso + 'T00:00:00');
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}
