import { Instagram } from 'lucide-react';
import { siteConfig } from '@/utils/siteConfig';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

// EDIT ME: Replace these seeds / images with real Instagram post exports,
// or swap this section for a live embed once available.
const feedImages = Array.from({ length: 6 }).map((_, i) => `https://picsum.photos/seed/rm-insta-${i}/500/500`);

export default function InstagramSection() {
  return (
    <section className="section-py bg-ivory-deep">
      <div className="container-px">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading eyebrow="Instagram" title="Follow for daily glam" />
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary shrink-0 self-start sm:self-auto"
            >
              <Instagram size={16} /> View Instagram
            </a>
          </div>
        </Reveal>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
          {feedImages.map((src, i) => (
            <a
              key={i}
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm"
            >
              <img
                src={src}
                alt={`Instagram post preview ${i + 1} from ${siteConfig.instagramHandle}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-300 flex items-center justify-center">
                <Instagram size={18} className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
        <p className="text-center text-sm text-ink/50 mt-8">{siteConfig.instagramHandle}</p>
      </div>
    </section>
  );
}
