// ---------------------------------------------------------------------------
// EDIT ME: Video showcase entries. `platform` can be 'youtube', 'vimeo' or
// 'mp4'. For 'youtube'/'vimeo', `src` is the video ID only (not the full
// URL). For 'mp4', `src` is a path to a file in /public/videos/.
// Do NOT embed copyrighted videos without permission — replace the sample
// IDs below with your own uploaded content before going live.
// ---------------------------------------------------------------------------
import { VideoItem } from '@/types';

export const videos: VideoItem[] = [
  {
    id: 'v1',
    title: 'Bridal Transformation — Full Glam',
    description: 'A start-to-finish look at a full bridal makeup transformation, from skin prep to final touch-up.',
    platform: 'mp4',
    src:'/videos/1.mp4',
    thumbnail: '/videos/video1thumail.jpeg', // local video file
    category: 'Bridal',
    featured: true,
  },
  {
    id: 'v2',
    title: 'Party Glam',
    description: 'A party makeup look.',
    platform: 'mp4',
    src:'/videos/party1.mp4',
    thumbnail: '/videos/party5.jpg',
    category: 'Party',
     featured: false,
  },

   {
    id: 'v5',
    title: 'Bridal Transformation — Full Glam',
    description: 'A start-to-finish look at a full bridal makeup transformation, from skin prep to final touch-up.',
    platform: 'mp4',
    src:'/videos/bridal(2)1.mp4',
    thumbnail: '/videos/bridal(2).png', // local video file
    category: 'Bridal',
    featured: true,
  },

  {
    id: 'v3',
    title: 'Airbrush Makeup — Behind the Scenes',
    description: 'A behind-the-scenes look at how an airbrush base is built for long-wear, humidity-proof coverage.',
    platform: 'youtube',
    src: 'dQw4w9WgXcQ',
    thumbnail: 'https://picsum.photos/seed/rm-vid3/900/600',
    category: 'Technique',
  },
  {
    id: 'v4',
    title: 'Reception Look — Stage-Ready Glam',
    description: 'A bold reception look created to hold under stage lighting for hours of dancing and photos.',
    platform: 'youtube',
    src: 'dQw4w9WgXcQ',
    thumbnail: 'https://picsum.photos/seed/rm-vid4/900/600',
    category: 'Reception',
  },
];