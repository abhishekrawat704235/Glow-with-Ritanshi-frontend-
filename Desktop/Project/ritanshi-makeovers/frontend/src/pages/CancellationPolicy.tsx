import SectionHeading from '@/components/SectionHeading';

export default function CancellationPolicy() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px max-w-3xl">
        <SectionHeading eyebrow="Legal" title="Cancellation Policy" />
        <p className="text-xs text-ink/40 mt-4">
          Demo / placeholder content. Replace with a policy reviewed by a qualified professional before launch.
        </p>

        <div className="mt-10 flex flex-col gap-6 text-sm text-ink/70 leading-relaxed">
          <Section title="1. Cancellation Notice">
            We request a minimum of 7 days' notice for cancellations or rescheduling of any confirmed appointment.
            For bridal bookings, a minimum of 30 days' notice is requested wherever possible.
          </Section>
          <Section title="2. Deposits">
            Any booking deposit paid to secure a date may be non-refundable in the event of a late cancellation, as
            it reserves that date exclusively for you.
          </Section>
          <Section title="3. Rescheduling">
            Rescheduling requests are accommodated based on availability. We recommend reaching out as early as
            possible to secure an alternate date.
          </Section>
          <Section title="4. Late Cancellations">
            Cancellations made within 48 hours of the scheduled appointment may be subject to a cancellation fee, to
            be communicated at the time of booking confirmation.
          </Section>
          <Section title="5. No-Shows">
            Failure to be present at the confirmed time and location without prior notice may be treated as a
            cancellation.
          </Section>
          <Section title="6. Exceptions">
            We understand that emergencies happen. Please reach out directly and we will do our best to accommodate
            genuine, unforeseen circumstances.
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
