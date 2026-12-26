import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { homeReels, HomeReel } from '@/data/reels';

// Keep the homepage feature visible until 5:16 PM IST on 27 December.
const REELS_END = Date.parse('2026-12-27T11:46:00Z');

function ReelCard({
  reel, activeId, onPlay, onStop,
}: {
  reel: HomeReel;
  activeId: string | null;
  onPlay: (id: string) => void;
  onStop: (id: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (activeId !== reel.id) videoRef.current?.pause();
  }, [activeId, reel.id]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) video.pause();
    }, { threshold: [0, 0.25] });
    const onVisibility = () => { if (document.hidden) video.pause(); };
    observer.observe(video);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    onPlay(reel.id);
    void video.play().catch(() => onStop(reel.id));
  };

  return (
    <article className="w-[min(72vw,280px)] shrink-0 snap-start">
      <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-ink/10 bg-ivory-deep shadow-soft">
        {reel.src ? (
          <>
            <video
              ref={videoRef}
              src={reel.src}
              poster={reel.poster}
              preload="none"
              playsInline
              loop
              aria-hidden="true"
              className="h-full w-full object-cover"
              onPlay={() => setPlaying(true)}
              onPause={() => { setPlaying(false); onStop(reel.id); }}
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={(playing ? 'Pause ' : 'Play ') + reel.label + ' reel'}
              className="absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold-300"
            >
              <span className={playing
                ? 'flex h-12 w-12 items-center justify-center rounded-full bg-ink/50 text-white opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100'
                : 'flex h-12 w-12 items-center justify-center rounded-full bg-ivory/95 text-wine-500 shadow-soft'}>
                {playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} className="ml-1" fill="currentColor" />}
              </span>
            </button>
          </>
        ) : (
          <>
            <img src={reel.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs text-ivory">Video coming soon</span>
          </>
        )}
      </div>
      <h3 className="reel-luxury-title reel-gold-text mt-3 text-center text-3xl sm:text-4xl">{reel.label}</h3>
      <p className="reel-caption mx-auto mt-2 max-w-[26ch] text-center" data-reel={reel.id}>{reel.description}</p>
    </article>
  );
}

export default function ReelsShowcase() {
  const [visible, setVisible] = useState(() => Date.now() < REELS_END);
  const [activeId, setActiveId] = useState<string | null>(null);
  useEffect(() => {
    const remaining = REELS_END - Date.now();
    if (remaining <= 0) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), remaining);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;
  return (
    <section className="section-py border-y border-ink/10 bg-ivory" aria-labelledby="reels-title">
      <div className="container-px">
        <div className="mb-8 text-center">
          <span className="eyebrow">Glow with Ritanshi</span>
          <h2 id="reels-title" className="font-display mt-3 text-4xl font-bold sm:text-5xl">Signature <span className="reel-gold-text">Makeup</span> Looks</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">Explore bridal, party and engagement looks from Glow with Ritanshi.</p>
        </div>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:gap-6 lg:justify-center">
          {homeReels.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              activeId={activeId}
              onPlay={setActiveId}
              onStop={(id) => setActiveId((current) => current === id ? null : current)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
