import { testimonials } from '@/data/testimonials';
import { siteConfig, whatsappLink } from '@/utils/siteConfig';
import SectionHeading from '@/components/SectionHeading';
import TestimonialCard from '@/components/TestimonialCard';
import Reveal from '@/components/Reveal';

export default function Reviews() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Reviews"
              title="What clients say"
              description="A selection of client feedback. Items marked as demo are sample content shown for layout purposes only."
            />
            <a
              href={whatsappLink(`Hi ${siteConfig.brandName}, I'd like to share a review of my experience.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary shrink-0 self-start sm:self-auto"
            >
              Leave a Review
            </a>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 90}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
