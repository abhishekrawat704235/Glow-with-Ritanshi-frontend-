// ---------------------------------------------------------------------------
// EDIT ME: Central place for brand & contact details used across the site.
// Replace placeholder phone/email values with real business details.
// ---------------------------------------------------------------------------

export const siteConfig = {
  brandName: 'Glow with Ritanshi',
  tagline: 'Professional Makeup Artist in Delhi',
  city: 'Delhi',
  address: 'GD-115, Pul Pehlad Pur, New Delhi - 110044',
  instagramHandle: '@glowwith_ritanshi',
  instagramUrl: 'https://www.instagram.com/glowwith_ritanshi/',

  // Placeholders — replace with real business contact details before launch
  phoneDisplay: '+91 84485 98673',
  phoneDial: 'tel:+918448598673',
  whatsappNumber: '918448598673', // digits only, used in wa.me links
  email: 'ritanshichauhan278@gmail.com',

  businessHours: [
    { day: 'Monday – Saturday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: 'By appointment only' },
  ],
};

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
