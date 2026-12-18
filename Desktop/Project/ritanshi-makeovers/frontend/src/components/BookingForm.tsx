import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { services } from '@/data/services';
import { packages } from '@/data/packages';
import { TIME_SLOTS, getBookedSlotsForDate, saveBooking } from '@/utils/bookingStore';
import { isValidEmail, isValidPhone, isValidFutureDate, isNonEmpty, formatDateDisplay, formatPrice } from '@/utils/validation';
import BookingCalendar from './BookingCalendar';

const STEP_LABELS = ['Service', 'Package', 'Date', 'Time', 'Details', 'Review'];

const EVENT_TYPES = ['Wedding', 'Engagement', 'Sangeet / Party', 'Reception', 'Photoshoot', 'Other Occasion'];

interface FormState {
  service: string;
  pkg: string;
  eventDate: string;
  preferredTime: string;
  clientName: string;
  phone: string;
  email: string;
  instagram: string;
  eventType: string;
  numberOfPeople: string;
  location: string;
  requirements: string;
}

const initialState: FormState = {
  service: '',
  pkg: '',
  eventDate: '',
  preferredTime: '',
  clientName: '',
  phone: '',
  email: '',
  instagram: '',
  eventType: EVENT_TYPES[0],
  numberOfPeople: '1',
  location: '',
  requirements: '',
};

export default function BookingForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const svc = params.get('service');
    const pkg = params.get('package');
    setForm((f) => ({
      ...f,
      service: svc && services.some((s) => s.id === svc) ? svc : f.service,
      pkg: pkg && packages.some((p) => p.id === pkg) ? pkg : f.pkg,
    }));
  }, [params]);

  useEffect(() => {
    if (!form.eventDate) {
      setBookedSlots([]);
      return;
    }
    getBookedSlotsForDate(form.eventDate).then(setBookedSlots);
  }, [form.eventDate]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validateStep(current: number): boolean {
    const newErrors: Partial<Record<keyof FormState, string>> = {};

    if (current === 0 && !form.service) newErrors.service = 'Please select a service to continue.';
    if (current === 2 && !isValidFutureDate(form.eventDate)) newErrors.eventDate = 'Please select a valid upcoming date.';
    if (current === 3 && !form.preferredTime) newErrors.preferredTime = 'Please select a preferred time slot.';
    if (current === 4) {
      if (!isNonEmpty(form.clientName)) newErrors.clientName = 'Full name is required.';
      if (!isValidPhone(form.phone)) newErrors.phone = 'Enter a valid 10-digit phone number.';
      if (!isValidEmail(form.email)) newErrors.email = 'Enter a valid email address.';
      if (!isNonEmpty(form.location)) newErrors.location = 'Event location is required.';
      if (!form.numberOfPeople || Number(form.numberOfPeople) < 1) newErrors.numberOfPeople = 'Enter number of people (minimum 1).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSubmit() {
    if (!validateStep(4)) {
      setStep(4);
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    try {
      const selectedService = services.find((s) => s.id === form.service);
      const selectedPackage = packages.find((p) => p.id === form.pkg);
      const booking = await saveBooking({
        clientName: form.clientName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        instagram: form.instagram.trim() || undefined,
        service: selectedService?.name ?? 'Not specified',
        package: selectedPackage?.name,
        eventType: form.eventType,
        eventDate: form.eventDate,
        preferredTime: form.preferredTime,
        numberOfPeople: Number(form.numberOfPeople) || 1,
        location: form.location.trim(),
        requirements: form.requirements.trim() || undefined,
      });
      navigate(`/booking-success?id=${booking.id}`);
    } catch (err) {
      setSubmitError('Something went wrong while submitting your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const selectedService = services.find((s) => s.id === form.service);
  const selectedPackage = packages.find((p) => p.id === form.pkg);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-12 overflow-x-auto no-scrollbar gap-1">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex items-center flex-1 min-w-fit">
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs border transition-colors duration-300 ${
                  i < step
                    ? 'bg-wine-500 border-wine-500 text-ivory'
                    : i === step
                    ? 'border-wine-500 text-wine-500'
                    : 'border-ink/20 text-ink/35'
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-[10px] tracking-wide hidden sm:block ${i === step ? 'text-wine-500' : 'text-ink/40'}`}>
                {label}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div className={`h-px flex-1 mx-1.5 ${i < step ? 'bg-wine-500' : 'bg-ink/10'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="card p-6 sm:p-10">
        {/* Step 0: Service */}
        {step === 0 && (
          <fieldset>
            <legend className="font-display text-2xl mb-1">Select a Service</legend>
            <p className="text-sm text-ink/55 mb-6">Choose the service you'd like to book.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <label
                  key={s.id}
                  className={`flex items-start gap-3 border rounded-sm p-4 cursor-pointer transition-colors ${
                    form.service === s.id ? 'border-wine-500 bg-blush/40' : 'border-ink/15 hover:border-ink/35'
                  }`}
                >
                  <input
                    type="radio"
                    name="service"
                    className="mt-1 accent-wine-500"
                    checked={form.service === s.id}
                    onChange={() => update('service', s.id)}
                  />
                  <span>
                    <span className="block text-sm font-medium text-ink">{s.name}</span>
                    <span className="block text-xs text-ink/50 mt-0.5">{formatPrice(s.startingPrice)} · {s.duration}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.service && <ErrorText text={errors.service} />}
          </fieldset>
        )}

        {/* Step 1: Package (optional) */}
        {step === 1 && (
          <fieldset>
            <legend className="font-display text-2xl mb-1">Select a Package <span className="text-ink/40 text-base font-body">(optional)</span></legend>
            <p className="text-sm text-ink/55 mb-6">Bundle your service into a package, or skip this step.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-3 border rounded-sm p-4 cursor-pointer transition-colors ${
                  form.pkg === '' ? 'border-wine-500 bg-blush/40' : 'border-ink/15 hover:border-ink/35'
                }`}
              >
                <input
                  type="radio"
                  name="pkg"
                  className="mt-1 accent-wine-500"
                  checked={form.pkg === ''}
                  onChange={() => update('pkg', '')}
                />
                <span className="text-sm font-medium text-ink">No package — service only</span>
              </label>
              {packages.map((p) => (
                <label
                  key={p.id}
                  className={`flex items-start gap-3 border rounded-sm p-4 cursor-pointer transition-colors ${
                    form.pkg === p.id ? 'border-wine-500 bg-blush/40' : 'border-ink/15 hover:border-ink/35'
                  }`}
                >
                  <input
                    type="radio"
                    name="pkg"
                    className="mt-1 accent-wine-500"
                    checked={form.pkg === p.id}
                    onChange={() => update('pkg', p.id)}
                  />
                  <span>
                    <span className="block text-sm font-medium text-ink">{p.name}</span>
                    <span className="block text-xs text-ink/50 mt-0.5">{p.isCustom ? "Let's talk" : formatPrice(p.price)}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* Step 2: Date */}
        {step === 2 && (
          <fieldset>
            <legend className="font-display text-2xl mb-1">Select Event Date</legend>
            <p className="text-sm text-ink/55 mb-6">Choose an available date for your appointment.</p>
            <BookingCalendar selectedDate={form.eventDate} onSelect={(d) => update('eventDate', d)} />
            {errors.eventDate && <ErrorText text={errors.eventDate} />}
          </fieldset>
        )}

        {/* Step 3: Time */}
        {step === 3 && (
          <fieldset>
            <legend className="font-display text-2xl mb-1">Select Preferred Time</legend>
            <p className="text-sm text-ink/55 mb-6">
              Available slots for {form.eventDate ? formatDateDisplay(form.eventDate) : 'your selected date'}.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TIME_SLOTS.map((slot) => {
                const unavailable = bookedSlots.includes(slot);
                return (
                  <button
                    type="button"
                    key={slot}
                    disabled={unavailable}
                    onClick={() => update('preferredTime', slot)}
                    className={`py-3 rounded-sm text-sm border transition-colors ${
                      unavailable
                        ? 'border-ink/10 text-ink/25 line-through cursor-not-allowed'
                        : form.preferredTime === slot
                        ? 'border-wine-500 bg-wine-500 text-ivory'
                        : 'border-ink/20 text-ink hover:border-wine-500'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {errors.preferredTime && <ErrorText text={errors.preferredTime} />}
          </fieldset>
        )}

        {/* Step 4: Client Details */}
        {step === 4 && (
          <fieldset className="flex flex-col gap-6">
            <div>
              <legend className="font-display text-2xl mb-1">Your Details</legend>
              <p className="text-sm text-ink/55">Tell us a little about you and the event.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" error={errors.clientName}>
                <input className="input-field" value={form.clientName} onChange={(e) => update('clientName', e.target.value)} placeholder="Your full name" />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input className="input-field" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="10-digit mobile number" inputMode="tel" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input className="input-field" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />
              </Field>
              <Field label="Instagram Username (optional)">
                <input className="input-field" value={form.instagram} onChange={(e) => update('instagram', e.target.value)} placeholder="@yourhandle" />
              </Field>
              <Field label="Event Type">
                <select className="input-field" value={form.eventType} onChange={(e) => update('eventType', e.target.value)}>
                  {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Number of People" error={errors.numberOfPeople}>
                <input className="input-field" type="number" min={1} value={form.numberOfPeople} onChange={(e) => update('numberOfPeople', e.target.value)} />
              </Field>
              <Field label="Event Location" error={errors.location} className="sm:col-span-2">
                <input className="input-field" value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Venue / area in Delhi" />
              </Field>
              <Field label="Additional Requirements" className="sm:col-span-2">
                <textarea className="input-field min-h-[110px]" value={form.requirements} onChange={(e) => update('requirements', e.target.value)} placeholder="Reference looks, outfit details, anything else we should know" />
              </Field>
            </div>
          </fieldset>
        )}

        {/* Step 5: Review */}
        {step === 5 && (
          <div>
            <h2 className="font-display text-2xl mb-1">Review Your Booking</h2>
            <p className="text-sm text-ink/55 mb-6">Please confirm the details below before submitting your request.</p>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <Review label="Service" value={selectedService?.name ?? '—'} />
              <Review label="Package" value={selectedPackage?.name ?? 'None selected'} />
              <Review label="Event Type" value={form.eventType} />
              <Review label="Date" value={form.eventDate ? formatDateDisplay(form.eventDate) : '—'} />
              <Review label="Time" value={form.preferredTime || '—'} />
              <Review label="Number of People" value={form.numberOfPeople} />
              <Review label="Location" value={form.location} />
              <Review label="Full Name" value={form.clientName} />
              <Review label="Phone" value={form.phone} />
              <Review label="Email" value={form.email} />
              {form.instagram && <Review label="Instagram" value={form.instagram} />}
              {form.requirements && <Review label="Requirements" value={form.requirements} className="sm:col-span-2" />}
            </dl>

            {submitError && <ErrorText text={submitError} />}

            <p className="text-xs text-ink/45 mt-6 leading-relaxed">
              This is a booking <strong>request</strong>, not a confirmed appointment. Ritanshi Makeovers will review your
              request and follow up with you to confirm final availability.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-ink/10">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="inline-flex items-center gap-1 text-sm text-ink/60 hover:text-ink disabled:opacity-0 transition-colors"
          >
            <ChevronLeft size={16} /> Back
          </button>

          {step < STEP_LABELS.length - 1 ? (
            <button type="button" onClick={goNext} className="btn-primary">
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={submitting} className="btn-primary min-w-[220px]">
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Submitting...
                </>
              ) : (
                'Submit Booking Request'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children, className = '' }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="label-field">{label}</label>
      {children}
      {error && <ErrorText text={error} />}
    </div>
  );
}

function ErrorText({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-1.5 text-xs text-wine-500 mt-2">
      <AlertCircle size={13} /> {text}
    </p>
  );
}

function Review({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-[11px] tracking-wide text-ink/45">{label.toUpperCase()}</dt>
      <dd className="text-ink mt-0.5">{value}</dd>
    </div>
  );
}
