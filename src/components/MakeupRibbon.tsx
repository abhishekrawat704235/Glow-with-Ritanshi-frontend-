import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './MakeupRibbon.css';

const highlights = [
  'Professional Makeup Artist',
  'Bridal Makeup',
  'Engagement Makeup',
  'Party Makeup',
  'Reception Makeup',
  'HD Makeup',
  'Airbrush Makeup',
  'Hairstyling',
  'Draping',
  'Photoshoot Makeup',
  'Special Occasion Makeup',
  'Delhi',
];

export default function MakeupRibbon() {
  const ribbon = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLDivElement>(null);
  const setWidth = useRef(0);
  const offset = useRef(0);
  const [copies, setCopies] = useState(3);

  useLayoutEffect(() => {
    const measure = () => {
      if (!ribbon.current || !firstSet.current) return;
      const width = firstSet.current.getBoundingClientRect().width;
      if (!width) return;
      setWidth.current = width;
      offset.current %= width;
      setCopies(Math.max(2, Math.ceil(ribbon.current.clientWidth / width) + 2));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (ribbon.current) observer.observe(ribbon.current);
    if (firstSet.current) observer.observe(firstSet.current);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const move = (time: number) => {
      if (last && setWidth.current && track.current) {
        const elapsed = Math.min(time - last, 50);
        const speed = window.innerWidth < 640 ? 42 : 72;
        offset.current = (offset.current + speed * elapsed / 1000) % setWidth.current;
        track.current.style.transform = 'translate3d(-' + offset.current + 'px, 0, 0)';
      }
      last = time;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section ref={ribbon} className="makeup-ribbon" aria-label="Makeup services and location">
      <div ref={track} className="makeup-ribbon-track">
        {Array.from({ length: copies }, (_, copy) => (
          <div
            key={copy}
            ref={copy === 0 ? firstSet : undefined}
            className="makeup-ribbon-set"
            aria-hidden={copy > 0 ? true : undefined}
          >
            {highlights.map((label) => (
              <span className="makeup-ribbon-item" key={label}>
                <span>{label}</span><span className="makeup-ribbon-star" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
