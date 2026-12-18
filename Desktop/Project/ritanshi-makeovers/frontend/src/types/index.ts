// ---------------------------------------------------------------------------
// Ritanshi Makeovers — shared TypeScript types
// ---------------------------------------------------------------------------

export interface Service {
  id: string;
  slug: string;
  name: string;
  description: string;
  duration: string;
  startingPrice: number | null; // null => "Contact for Price"
  image: string;
  category: string;
}

export interface PackageIncludedItem {
  label: string;
}

export interface Package {
  id: string;
  slug: string;
  name: string;
  description: string;
  included: PackageIncludedItem[];
  price: number | null;
  isCustom?: boolean;
  image: string;
  popular?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Bridal'
  | 'Engagement'
  | 'Party'
  | 'Reception'
  | 'Traditional'
  | 'Glam'
  | 'Photoshoot';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, 'All'>;
}

export type VideoPlatform = 'youtube' | 'vimeo' | 'mp4';

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  platform: VideoPlatform;
  src: string; // video id (yt/vimeo) or file path (mp4)
  thumbnail: string;
  category: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number; // 1-5
  review: string;
  photo?: string;
  eventType?: string;
  isDemo?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ---------------------------------------------------------------------------
// Booking system
// ---------------------------------------------------------------------------

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';

export interface Booking {
  id: string; // e.g. RM-2026-0001
  clientName: string;
  phone: string;
  email: string;
  instagram?: string;
  service: string;
  package?: string;
  eventType: string;
  eventDate: string; // ISO date string yyyy-mm-dd
  preferredTime: string;
  numberOfPeople: number;
  location: string;
  requirements?: string;
  status: BookingStatus;
  createdAt: string; // ISO datetime string
}

export type NewBookingInput = Omit<Booking, 'id' | 'status' | 'createdAt'>;

export interface TimeSlot {
  time: string;
  available: boolean;
}
