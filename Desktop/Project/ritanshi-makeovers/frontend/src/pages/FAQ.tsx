import { faqs } from '@/data/faq';
import SectionHeading from '@/components/SectionHeading';
import FAQAccordion from '@/components/FAQAccordion';
import Reveal from '@/components/Reveal';

export default function FAQ() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px grid lg:grid-cols-[1fr_1.4fr] gap-14">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know before booking with Ritanshi Makeovers. Still have a question? Reach out on the Contact page."
          />
        </Reveal>
        <Reveal delay={100}>
          <FAQAccordion items={faqs} />
        </Reveal>
      </div>
    </div>
  );
}
