import { Phone, MessageCircle, Mail, Instagram, MapPin, Clock } from 'lucide-react';
import { siteConfig, whatsappLink } from '@/utils/siteConfig';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

export default function Contact() {
  const mapQuery = encodeURIComponent(siteConfig.address);
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk about your event"
            description="Reach out through any of the channels below, or submit a booking request directly."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-14 mt-14">
          <Reveal>
            <div className="grid sm:grid-cols-2 gap-5">
              <a href={siteConfig.phoneDial} className="card p-6 flex flex-col gap-3 hover:shadow-soft transition-shadow">
                <Phone size={20} className="text-wine-500" />
                <div>
                  <p className="text-sm text-ink font-medium">Call</p>
                  <p className="text-xs text-ink/55 mt-1">{siteConfig.phoneDisplay}</p>
                </div>
              </a>
              <a
                href={whatsappLink(`Hi ${siteConfig.brandName}, I would like to know more.`)}
                target="_blank"
                rel="noreferrer"
                className="card p-6 flex flex-col gap-3 hover:shadow-soft transition-shadow"
              >
                <MessageCircle size={20} className="text-wine-500" />
                <div>
                  <p className="text-sm text-ink font-medium">WhatsApp</p>
                  <p className="text-xs text-ink/55 mt-1">Chat with us directly</p>
                </div>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="card p-6 flex flex-col gap-3 hover:shadow-soft transition-shadow">
                <Mail size={20} className="text-wine-500" />
                <div>
                  <p className="text-sm text-ink font-medium">Email</p>
                  <p className="text-xs text-ink/55 mt-1 break-all">{siteConfig.email}</p>
                </div>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="card p-6 flex flex-col gap-3 hover:shadow-soft transition-shadow"
              >
                <Instagram size={20} className="text-wine-500" />
                <div>
                  <p className="text-sm text-ink font-medium">Instagram</p>
                  <p className="text-xs text-ink/55 mt-1">{siteConfig.instagramHandle}</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card p-8 flex flex-col gap-6">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-wine-500 mt-0.5" />
                <div>
                  <p className="text-sm text-ink font-medium">Location</p>
                  <p className="text-sm text-ink/60 mt-1">{siteConfig.address}</p>
                </div>
              </div>
              <div className="hairline" />
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-wine-500 mt-0.5" />
                <div>
                  <p className="text-sm text-ink font-medium">Business Hours</p>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {siteConfig.businessHours.map((h) => (
                      <li key={h.day} className="flex justify-between text-sm text-ink/60 gap-6">
                        <span>{h.day}</span>
                        <span>{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <section className="mt-16" aria-labelledby="locate-heading">
        <div className="container-px mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="locate-heading" className="font-display text-3xl text-wine-500">Locate us</h2>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <MapPin size={16} /> Open in Maps
          </a>
        </div>
        <iframe
          title="Map of GD-115, Pul Pehlad Pur, New Delhi"
          src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
          className="block w-full h-72 sm:h-96 border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  );
}
