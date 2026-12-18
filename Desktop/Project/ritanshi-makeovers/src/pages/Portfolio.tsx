import { galleryImages } from '@/data/gallery';
import SectionHeading from '@/components/SectionHeading';
import Gallery from '@/components/Gallery';
import Reveal from '@/components/Reveal';

export default function Portfolio() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="A gallery of finished looks"
            description="Browse by category or view the full collection — every image reflects real makeup work styled for its occasion."
          />
        </Reveal>

        <div className="mt-14">
          <Gallery images={galleryImages} />
        </div>
      </div>
    </div>
  );
}
