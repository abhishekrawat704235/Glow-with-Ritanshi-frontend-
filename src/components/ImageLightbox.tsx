import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryImage } from '@/types';

export default function ImageLightbox({
  images, index, onChange, onClose,
}: {
  images: GalleryImage[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const element = dialog.current;
    if (!element || !isOpen) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const move = (direction: number) => {
    if (index !== null && images.length) onChange((index + direction + images.length) % images.length);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      className="fixed inset-0 m-auto w-[min(96vw,1100px)] max-w-none max-h-[94dvh] overflow-hidden bg-transparent p-0 text-white backdrop:bg-black/90"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
    >
      {index !== null && images[index] && (
        <div className="relative flex flex-col items-center px-10 sm:px-14 pt-10 pb-3">
          <button type="button" onClick={onClose} aria-label="Close photo" autoFocus className="absolute top-0 right-0 p-2 text-white">
            <X size={26} />
          </button>
          <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className="absolute left-0 top-1/2 -translate-y-1/2 p-1 sm:p-2 text-white">
            <ChevronLeft size={28} />
          </button>
          <img src={images[index].src} alt={images[index].alt} className="max-h-[78dvh] max-w-full object-contain" />
          <button type="button" onClick={() => move(1)} aria-label="Next photo" className="absolute right-0 top-1/2 -translate-y-1/2 p-1 sm:p-2 text-white">
            <ChevronRight size={28} />
          </button>
          <span className="text-sm text-white/75 mt-3">{index + 1} / {images.length}</span>
        </div>
      )}
    </dialog>
  );
}
