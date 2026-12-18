import { Play } from 'lucide-react';
import { VideoItem } from '@/types';

interface VideoCardProps {
  video: VideoItem;
  onPlay: (video: VideoItem) => void;
  large?: boolean;
}

export default function VideoCard({ video, onPlay, large = false }: VideoCardProps) {
  return (
    <button
      onClick={() => onPlay(video)}
      className="group relative block w-full text-left overflow-hidden rounded-sm bg-ink"
      aria-label={`Play video: ${video.title}`}
    >
      <div className={`relative ${large ? 'aspect-[16/9]' : 'aspect-[16/10]'} overflow-hidden`}>
        <img
          src={video.thumbnail}
          alt={`Thumbnail for ${video.title}`}
          loading="lazy"
          className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-ink/30 group-hover:bg-ink/40 transition-colors duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-ivory/95 flex items-center justify-center text-wine-500 shadow-soft transition-transform duration-300 group-hover:scale-110">
            <Play size={22} className="ml-1" fill="currentColor" />
          </span>
        </div>
      </div>
      <div className="p-4 bg-ink text-ivory">
        <p className="font-display text-base leading-snug">{video.title}</p>
        <p className="text-xs text-ivory/55 mt-1">{video.category}</p>
      </div>
    </button>
  );
}
