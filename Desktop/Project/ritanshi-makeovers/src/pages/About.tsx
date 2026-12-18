import { Link } from 'react-router-dom';
import { Sparkles, HeartHandshake, Clock3, Palette } from 'lucide-react';
import StatCard from '@/components/StatCard';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

const specializations = [
  { icon: Sparkles, title: 'Bridal & HD Makeup', text: 'Long-wear, camera-ready looks built for hours of celebration.' },
  { icon: Palette, title: 'Airbrush Technique', text: 'Lightweight, breathable finishes for a naturally smooth complexion.' },
  { icon: HeartHandshake, title: 'Personalised Consultations', text: 'Every look is planned around your features, outfit and preferences.' },
  { icon: Clock3, title: 'Reliable, On-Time Service', text: 'Punctual appointments that respect your event day timeline.' },
];

// EDIT ME: Placeholder statistics — replace with verified real figures.
const stats = [
  { value: '250+', label: 'Happy Clients (demo figure)' },
  { value: '120+', label: 'Bridal Looks (demo figure)' },
  { value: '300+', label: 'Events Covered (demo figure)' },
  { value: '5+', label: 'Years of Experience (demo figure)' },
];

export default function About() {
  return (
    <div className="pt-32 sm:pt-40">
      <section className="container-px">
        <div className="grid lg:grid-cols-2 gap-14 items-center pb-20">
          <Reveal>
            <span className="eyebrow">About</span>
            <h1 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">
              Meet Ritanshi
            </h1>
            <p className="text-ink/65 leading-relaxed mt-6 max-w-lg">
              Ritanshi is a professional makeup artist based in Delhi, working with brides, families and clients
              preparing for the moments that matter most. Her approach blends technical precision with a genuine
              interest in how each client wants to look and feel — never a one-size-fits-all formula.
            </p>
            <p className="text-ink/65 leading-relaxed mt-4 max-w-lg">
              What started as a personal passion for makeup artistry has grown into Ritanshi Makeovers — a studio
              built on trust, attention to detail, and a commitment to making every client feel like the most
              radiant version of themselves.
            </p>
            <Link to="/booking" className="btn-primary mt-8">
              Book an Appointment
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-soft">
              <img
                src="https://picsum.photos/seed/rm-profile/900/1100"
                alt="Portrait of Ritanshi, professional makeup artist"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ivory-deep section-py">
        <div className="container-px">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((s) => (
                <StatCard key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </Reveal>
          <p className="text-xs text-ink/40 mt-8 max-w-lg">
            Figures above are placeholder / demo values for layout purposes and should be replaced with verified data.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-py">
        <div className="container-px grid lg:grid-cols-2 gap-14">
          <Reveal>
            <SectionHeading eyebrow="Philosophy" title="Makeup that enhances, never masks" description="Every face is different, and so is every celebration. Ritanshi's approach starts with listening — to your skin, your outfit, and the story of your day — before a single product is opened." />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="Why Clients Choose Us" title="Detail, reliability, and a look built around you" description="From the first consultation to the final touch-up before you walk out the door, Ritanshi Makeovers is focused on getting the small details right — skin prep, product longevity, and a finish that photographs as beautifully as it feels." />
          </Reveal>
        </div>
      </section>

      {/* Specializations */}
      <section className="section-py bg-ink text-ivory">
        <div className="container-px">
          <Reveal>
            <SectionHeading light eyebrow="Specializations" title="Where Ritanshi's work shines brightest" />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {specializations.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="flex flex-col gap-4">
                  <Icon size={26} className="text-gold-300" />
                  <h3 className="font-display text-lg">{title}</h3>
                  <p className="text-sm text-ivory/60 leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
