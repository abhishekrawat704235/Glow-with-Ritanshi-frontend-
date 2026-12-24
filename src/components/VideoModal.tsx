import { useEffect } from 'react';
import { X } from 'lucide-react';
import { VideoItem } from '@/types';

export default function VideoModal({ video, onClose }: { video: VideoItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-ink/95 flex items-center justify-center p-4 sm:p-10 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close video"
        className="absolute top-5 right-5 text-ivory/80 hover:text-ivory p-2"
      >
        <X size={28} />
      </button>
      <div
        className="w-full max-w-4xl aspect-video bg-black rounded-sm overflow-hidden shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        {video.platform === 'youtube' && (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video.src}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
        {video.platform === 'vimeo' && (
          <iframe
            className="w-full h-full"
            src={`https://player.vimeo.com/video/${video.src}?autoplay=1`}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        )}
        {video.platform === 'mp4' && (
          <video className="w-full h-full" src={video.src} controls autoPlay playsInline muted={false}>
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    </div>
  );
}
