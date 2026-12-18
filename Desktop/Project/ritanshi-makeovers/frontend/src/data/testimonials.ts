// ---------------------------------------------------------------------------
// EDIT ME: These are DEMO / SAMPLE reviews for layout purposes only. They are
// clearly labelled as demo content in the UI (see Reviews page & TestimonialCard)
// and must be replaced with real, consented client reviews before launch.
// ---------------------------------------------------------------------------
import { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Demo Client — A.',
    rating: 5,
    review:
      'Sample review text: "The makeup lasted the entire wedding day and looked fresh in every photo. Exactly the look I wanted."',
    eventType: 'Bridal Makeup',
    isDemo: true,
  },
  {
    id: 't2',
    name: 'Demo Client — S.',
    rating: 5,
    review:
      'Sample review text: "Very patient with my reference pictures and made adjustments until I was completely happy with the final look."',
    eventType: 'Engagement Makeup',
    isDemo: true,
  },
  {
    id: 't3',
    name: 'Demo Client — P.',
    rating: 4,
    review:
      'Sample review text: "Professional, punctual, and the hairstyling held up beautifully through a long reception night."',
    eventType: 'Reception Makeup',
    isDemo: true,
  },
  {
    id: 't4',
    name: 'Demo Client — R.',
    rating: 5,
    review:
      'Sample review text: "Loved how natural yet camera-ready the HD makeup looked for our pre-wedding shoot."',
    eventType: 'Photoshoot Makeup',
    isDemo: true,
  },
];
