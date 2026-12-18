import { services } from '@/data/services';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import Reveal from '@/components/Reveal';

export default function Services() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Makeup services for every occasion"
            description="From bridal mornings to reception evenings, every service is built with premium, long-wear products suited for Delhi's climate."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 80}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
