import { siteConfig } from '@/utils/siteConfig';
import SectionHeading from '@/components/SectionHeading';

export default function PrivacyPolicy() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px max-w-3xl">
        <SectionHeading eyebrow="Legal" title="Privacy Policy" />
        <p className="text-xs text-ink/40 mt-4">
          Demo / placeholder content. Replace with policy text reviewed by a qualified professional before launch.
        </p>

        <div className="prose-sm mt-10 flex flex-col gap-6 text-sm text-ink/70 leading-relaxed">
          <Section title="1. Information We Collect">
            When you submit a booking request through {siteConfig.brandName}, we collect the details you provide,
            including your name, phone number, email address, Instagram handle (optional), event details and any
            additional requirements you share with us.
          </Section>
          <Section title="2. How We Use Your Information">
            Information collected is used solely to process and follow up on your booking request, communicate
            appointment details, and improve our services. We do not sell your personal information to third
            parties.
          </Section>
          <Section title="3. Data Storage">
            Booking information is currently stored securely for the purpose of managing appointments. If this
            website is connected to a third-party backend or database service in the future, that provider's own
            privacy and security practices will also apply.
          </Section>
          <Section title="4. Third-Party Services">
            We may use third-party services such as WhatsApp and Instagram for communication. Any information you
            share through these platforms is also subject to their respective privacy policies.
          </Section>
          <Section title="5. Your Rights">
            You may request access to, correction of, or deletion of your personal information at any time by
            contacting us directly using the details on our Contact page.
          </Section>
          <Section title="6. Changes to This Policy">
            This policy may be updated from time to time. Continued use of this website after changes are posted
            constitutes acceptance of the revised policy.
          </Section>
          <Section title="7. Contact Us">
            For questions about this policy, please reach out via the contact details listed on our Contact page.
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
