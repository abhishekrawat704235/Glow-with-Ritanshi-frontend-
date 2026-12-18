# Ritanshi Makeovers — Website

Premium React + TypeScript + Vite + Tailwind website for a professional makeup artist brand in Delhi, with a full booking-request system and admin dashboard.

## Tech Stack
React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons.

## Install & Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Folder Structure
```
src/
  components/   reusable UI (Navbar, Footer, ServiceCard, BookingForm, Gallery, etc.)
  pages/        one file per public route
  admin/        admin login, layout, dashboard, booking table/details, calendar
  data/         EDIT HERE: services.ts, packages.ts, gallery.ts, videos.ts, testimonials.ts, faq.ts
  utils/        bookingStore.ts (booking storage), validation.ts, siteConfig.ts (contact info)
  types/        shared TypeScript interfaces
public/
  images/, videos/  drop real media here (see README.txt in each folder)
```

## Editing Content
- **Services / prices**: `src/data/services.ts`
- **Packages / prices**: `src/data/packages.ts`
- **Portfolio images**: `src/data/gallery.ts`
- **Videos**: `src/data/videos.ts`
- **Reviews**: `src/data/testimonials.ts` (currently demo/sample content — replace with real, consented reviews)
- **Contact info (phone/email/WhatsApp/Instagram/hours)**: `src/utils/siteConfig.ts`
- **Images/videos**: put files in `public/images/...` or `public/videos/...`, then point the `image`/`src` fields in `src/data/*.ts` to them (e.g. `/images/services/bridal.jpg`).

## Booking System
Booking requests are currently stored in **localStorage** (`src/utils/bookingStore.ts`), so the whole flow works with zero backend. Every function there (`getAllBookings`, `saveBooking`, `updateBookingStatus`, etc.) already returns a `Promise`, so swapping in a real backend later (Supabase, Firebase, MongoDB, a REST API) only means rewriting the inside of those functions — no changes needed anywhere else in the app.

Booking IDs look like `RM-2026-0001`. New bookings always start as **Pending** — the site never tells a customer they're confirmed automatically.

## Admin Dashboard
Visit `/admin/login`.

**Demo credentials:** `admin` / `ritanshi2026`

⚠️ **This is NOT secure and must NOT be used in production.** It's a client-side placeholder so the dashboard is functional out of the box. Before going live, replace `src/hooks/useAdminAuth.ts` with real authentication (e.g. Supabase Auth, Firebase Auth, or a proper backend session system) and move the booking data behind an authenticated API.

## Deployment
Build with `npm run build`, then deploy the `dist/` folder to Vercel, Netlify, or any static host. If you connect a real backend later, add your API base URL/keys as environment variables per that provider's docs.

## Content Notice
Placeholder phone numbers, email, exact address, review authors, and pricing are used throughout and are clearly marked — replace them with real business information before launch.
