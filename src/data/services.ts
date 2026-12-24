// ---------------------------------------------------------------------------
// EDIT ME: This file controls everything shown on the Services page and the
// service picker inside the booking flow. Add, remove or edit entries below.
// `startingPrice: null` will automatically display as "Contact for Price".
// Images: replace the `image` paths with files placed in /public/images/services/
// ---------------------------------------------------------------------------
import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'srv-bridal',
    slug: 'bridal-makeup',
    name: 'Glow with Ritanshi — Bridal Makeup',
    description:
      'A complete bridal look built around your outfit, skin tone and the way the day will unfold — from morning rituals to the last dance. Long-wear formulas suited for Delhi weather.',
    duration: '3 – 4 hours',
    startingPrice: 25000,
    image:'/images/bridal/bridal(2)1.jpg',
    category: 'Bridal',
  },
  {
    id: 'srv-engagement',
    slug: 'engagement-makeup',
    name: 'Glow with Ritanshi — Engagement Makeup',
    description:
      'Soft, camera-ready glam for the day you say yes on paper — radiant, romantic and made to photograph beautifully in daylight and flash.',
    duration: '2 – 3 hours',
    startingPrice: 15000,
    image: '/images/portfolio/3.jpg',
    category: 'Engagement',
  },
  {
    id: 'srv-party',
    slug: 'party-makeup',
    name: 'Glow with Ritanshi — Party Makeup',
    description:
      'Sleek, confident and event-appropriate glam for sangeets, cocktail nights and celebrations where you want to stand out without overdoing it.',
    duration: '1.5 – 2 hours',
    startingPrice: 8000,
    image: '/images/portfolio/party1.jpg',
    category: 'Party',
  },
  {
    id: 'srv-reception',
    slug: 'reception-makeup',
    name: 'Glow with Ritanshi — Reception Makeup',
    description:
      'A bolder, statement look for the reception stage — richer tones, dramatic eyes and a finish built to hold under stage lighting and cameras.',
    duration: '2.5 – 3 hours',
    startingPrice: 18000,
    image: '/images/portfolio/7.jpeg',
    category: 'Reception',
  },
  {
    id: 'srv-hd',
    slug: 'hd-makeup',
    name: 'Glow with Ritanshi — HD Makeup',
    description:
      'High-definition products for a flawless, poreless finish — ideal for close-up photography and videography without looking cakey.',
    duration: '2 hours',
    startingPrice: 10000,
    image: '/images/portfolio/2.jpg',
    category: 'Glam',
  },
  {
    id: 'srv-airbrush',
    slug: 'airbrush-makeup',
    name: 'Glow with Ritanshi — Airbrush Makeup',
    description:
      'A featherlight, breathable finish applied with an airbrush gun for a naturally smooth complexion that lasts through long celebrations.',
    duration: '2 hours',
    startingPrice: 12000,
    image: '/images/portfolio/4.jpg',
    category: 'Glam',
  },
  {
    id: 'srv-hairstyling',
    slug: 'hairstyling',
    name: 'Glow with Ritanshi — Hairstyling',
    description:
      'Classic curls, modern updos or traditional styles — finished to complement your makeup look and hold through the event.',
    duration: '1 – 1.5 hours',
    startingPrice: 4000,
    image: '/images/portfolio/4.jpg',
    category: 'Styling',
  },
  {
    id: 'srv-draping',
    slug: 'draping',
    name: 'Glow with Ritanshi — Draping',
    description:
      'Saree and dupatta draping in traditional and contemporary styles, tailored to your outfit and the silhouette you want on the day.',
    duration: '30 – 45 minutes',
    startingPrice: 2500,
    image: '/images/bridal/bridal(2)2.jpg',
    category: 'Styling',
  },
  {
    id: 'srv-photoshoot',
    slug: 'photoshoot-makeup',
    name: 'Glow with Ritanshi — Photoshoot Makeup',
    description:
      'Editorial-ready makeup designed for the camera lens and lighting setup of your shoot — pre-wedding, portfolio, or brand shoots.',
    duration: '2 hours',
    startingPrice: null,
    image: '/images/portfolio/5.jpg',
    category: 'Photoshoot',
  },
  {
    id: 'srv-special',
    slug: 'special-occasion-makeup',
    name: 'Glow with Ritanshi — Special Occasion Makeup',
    description:
      'Tailored makeup for birthdays, anniversaries, festive pujas and other occasions where you want to look and feel your absolute best.',
    duration: '1.5 hours',
    startingPrice: null,
    image: '/images/portfolio/party2.jpg',
    category: 'Occasion',
  },
];
