import { Instagram } from 'lucide-react';
import { siteConfig } from '@/utils/siteConfig';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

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
        <p className="text-center text-sm text-ink/50 mt-8">{siteConfig.instagramHandle}</p>
      </div>
    </section>
  );
}