import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ImageOff } from 'lucide-react';
import { GalleryCategory, GalleryImage } from '@/types';

const categories: GalleryCategory[] = [
  'All',
  'Bridal',
  'Engagement',
  'Party',
  'Reception',
  'Traditional',
  'Glam',
  'Photoshoot',
];

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === 'All' ? images : images.filter((img) => img.category === active)),
    [active, images]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? i : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filtered.length]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter portfolio by category">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 text-xs tracking-wide rounded-full border transition-colors duration-200 ${
              active === cat
                ? 'bg-wine-500 border-wine-500 text-ivory'
                : 'border-ink/20 text-ink/65 hover:border-wine-500 hover:text-wine-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-3 text-ink/50">
          <ImageOff size={32} />
          <p>No portfolio images in this category yet — check back soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-blush transition-opacity duration-300 animate-fadeIn"
              aria-label={`View ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300" />
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-ink/95 flex items-center justify-center p-4 sm:p-10 animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image viewer"
            className="absolute top-5 right-5 text-ivory/80 hover:text-ivory p-2"
          >
            <X size={28} />
          </button>
          <button
            onClick={() => setLightboxIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length))}
            aria-label="Previous image"
            className="absolute left-2 sm:left-6 text-ivory/70 hover:text-ivory p-2"
          >
            <ChevronLeft size={32} />
          </button>
          <img
            src={filtered[lightboxIndex].src}
            alt={filtered[lightboxIndex].alt}
            className="max-h-[85vh] max-w-full object-contain rounded-sm"
          />
          <button
            onClick={() => setLightboxIndex((i) => (i === null ? i : (i + 1) % filtered.length))}
            aria-label="Next image"
            className="absolute right-2 sm:right-6 text-ivory/70 hover:text-ivory p-2"
          >
            <ChevronRight size={32} />
          </button>
          <span className="absolute bottom-6 text-ivory/50 text-xs">
            {lightboxIndex + 1} / {filtered.length}
          </span>
        </div>
      )}
    </div>
  );
}
