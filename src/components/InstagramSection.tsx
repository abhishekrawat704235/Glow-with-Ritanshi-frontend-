import { ChevronLeft, ChevronRight, Copy, Instagram, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/utils/siteConfig';
import { instagramPosts } from '@/data/instagramPosts';

export default function InstagramSection() {
  const strip = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    const update = () => {
      setCanScrollLeft(element.scrollLeft > 1);
      setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 1);
    };
    update();
    element.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(element);
    return () => {
      element.removeEventListener('scroll', update);
      resize.disconnect();
    };
  }, []);

  const scrollPosts = (direction: number) => {
    const element = strip.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section className="bg-ivory-deep py-12 sm:py-16" aria-labelledby="instagram-title">
      <div className="container-px">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="eyebrow">Instagram</span>
              <h2 id="instagram-title" className="mt-1 font-display text-2xl font-medium sm:text-3xl">Follow for daily glam</h2>
            </div>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer"
              className="btn-secondary !px-3 !py-2 text-xs">
              <Instagram size={15} /> View Instagram
            </a>
          </div>
          <div
            ref={strip}
            tabIndex={0}
            role="region"
            aria-label="Instagram posts, scroll horizontally"
            className="grid grid-flow-col auto-cols-[calc((100%_-_1rem)/3)] snap-x snap-mandatory gap-2 overflow-x-auto pb-2"
          >
            {instagramPosts.map((post) => (
              <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer"
                aria-label={`Open ${post.alt} on Instagram`}
                className="group relative block aspect-[3/4] snap-start overflow-hidden rounded-sm bg-blush">
                <img src={post.image} alt={post.alt} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute right-1.5 top-1.5 rounded bg-ink/60 p-1 text-white sm:p-1.5" aria-hidden="true">
                  {post.kind === 'reel' ? <Play size={12} fill="currentColor" /> : <Copy size={12} />}
                </span>
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-xs text-ink/65">{siteConfig.instagramHandle}</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => scrollPosts(-1)} disabled={!canScrollLeft}
                aria-label="Scroll to previous Instagram posts"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-ink hover:border-wine-500 disabled:opacity-35">
                <ChevronLeft size={17} />
              </button>
              <button type="button" onClick={() => scrollPosts(1)} disabled={!canScrollRight}
                aria-label="Scroll to next Instagram posts"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-ink hover:border-wine-500 disabled:opacity-35">
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
