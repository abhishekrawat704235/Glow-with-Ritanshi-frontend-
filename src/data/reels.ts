export interface HomeReel {
  id: string;
  label: string;
  description: string;
  src: string | null;
  poster: string;
}

// Add more reels here. Put MP4 files in public/videos and use their /videos/ paths.
export const homeReels: HomeReel[] = [
  {
    id: 'bridal',
    label: 'Classic Bridal Glam',
    description: 'A classic bridal look with warm tones and a soft, radiant finish.',
    src: '/videos/1.mp4',
    poster: '/videos/video1thumail.jpeg',
  },
  {
    id: 'party',
    label: 'Party Glow',
    description: 'Fresh, soft glam for a night of celebrations.',
    src: '/videos/party1.mp4',
    poster: '/videos/party5.jpg',
  },
  {
    id: 'bridal-2',
    label: 'Traditional Bridal Glam',
    description: 'A traditional bridal look with defined eyes and rich details.',
    src: '/videos/bridal(2)1.mp4',
    poster: '/videos/bridal(2).png',
  },
  {
    id: 'engagement',
    label: 'Engagement Glam',
    description: 'A soft, romantic look for your engagement day.',
    src: null,
    poster: '/images/packages/party5.jpg',
  },
];
