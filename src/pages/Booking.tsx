import SectionHeading from '@/components/SectionHeading';
import BookingForm from '@/components/BookingForm';
import Reveal from '@/components/Reveal';

export default function Booking() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <SectionHeading align="center" eyebrow="Booking" title="Request Your Appointment" description="Follow the steps below to submit your booking request. Our team will follow up to confirm final availability." />
        </Reveal>
        <BookingForm />
      </div>
    </div>
  );
}
