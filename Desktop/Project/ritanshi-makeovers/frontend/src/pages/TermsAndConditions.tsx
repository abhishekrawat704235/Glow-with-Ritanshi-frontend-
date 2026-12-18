import SectionHeading from '@/components/SectionHeading';

export default function TermsAndConditions() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px max-w-3xl">
        <SectionHeading eyebrow="Legal" title="Terms & Conditions" />
        <p className="text-xs text-ink/40 mt-4">
          Demo / placeholder content. Replace with terms reviewed by a qualified professional before launch.
        </p>

        <div className="mt-10 flex flex-col gap-6 text-sm text-ink/70 leading-relaxed">
          <Section title="1. Booking Requests">
            Submitting a form on this website constitutes a booking request, not a confirmed appointment. All
            bookings are subject to review and confirmation by Ritanshi Makeovers.
          </Section>
          <Section title="2. Pricing">
            Prices displayed on this website are starting prices and demo/sample figures shown for layout purposes.
            Final pricing will be confirmed directly with you based on your specific requirements.
          </Section>
          <Section title="3. Payments & Deposits">
            Any booking deposit, advance payment or full payment terms will be communicated separately and agreed
            upon before your appointment is confirmed.
          </Section>
          <Section title="4. Client Responsibilities">
            Clients are responsible for providing accurate event details, arriving on time for scheduled
            appointments, and disclosing any known skin sensitivities or allergies in advance.
          </Section>
          <Section title="5. Liability">
            While every care is taken during makeup application, Ritanshi Makeovers is not liable for allergic
            reactions to products not disclosed in advance by the client.
          </Section>
          <Section title="6. Changes to Services">
            Services, packages and pricing listed on this website may change at any time without prior notice.
          </Section>
          <Section title="7. Governing Terms">
            These terms are governed by applicable laws in India. For any disputes, please contact us directly to
            resolve the matter.
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl text-ink mb-2">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
