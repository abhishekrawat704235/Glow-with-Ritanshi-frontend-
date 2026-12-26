import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { packages } from '@/data/packages';
import { testimonials } from '@/data/testimonials';
import { galleryImages } from '@/data/gallery';
import { videos } from '@/data/videos';
import { faqs } from '@/data/faq';
import { siteConfig } from '@/utils/siteConfig';
import WhatsAppButton from '@/components/WhatsAppButton';
import MakeupRibbon from '@/components/MakeupRibbon';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import PackageCard from '@/components/PackageCard';
import TestimonialCard from '@/components/TestimonialCard';
import InstagramSection from '@/components/InstagramSection';
import FAQAccordion from '@/components/FAQAccordion';
import Reveal from '@/components/Reveal';
import VideoCard from '@/components/VideoCard';
import VideoModal from '@/components/VideoModal';
import ReelsShowcase from '@/components/ReelsShowcase';
import ImageLightbox from '@/components/ImageLightbox';
import { useEffect, useRef, useState } from 'react';
import { VideoItem } from '@/types';

const homeImages = galleryImages.slice(0, 8);

export default function Home() {
  const heroVideo = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = heroVideo.current;
    if (!video) return;
    let heroVisible = false;
    let active = true;

    const syncAudio = () => {
      const soundAllowed = heroVisible && !document.hidden;
      video.muted = !soundAllowed;
      if (!soundAllowed) return;
      video.volume = 1;
      void video.play().catch(() => {
        if (!active) return;
        // Browsers may require a tap before allowing audible playback.
        video.muted = true;
        void video.play().catch(() => {});
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      syncAudio();
    }, { threshold: [0, 0.9] });
    observer.observe(video);
    const enableSound = () => {
      if (heroVisible && !document.hidden) syncAudio();
    };
    document.addEventListener('visibilitychange', syncAudio);
    window.addEventListener('pointerdown', enableSound);
    window.addEventListener('keydown', enableSound);
    return () => {
      active = false;
      video.muted = true;
      video.pause();
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncAudio);
      window.removeEventListener('pointerdown', enableSound);
      window.removeEventListener('keydown', enableSound);
    };
  }, []);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [playingVideo, setPlayingVideo] = useState<VideoItem | null>(null);
  const featuredVideo = videos.find((v) => v.featured) ?? videos[0];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-ink">
        <video
          ref={heroVideo}
          src="/videos/home-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

        <div className="relative container-px w-full pb-16 sm:pb-24 pt-40">
          <div className="max-w-2xl animate-fadeUp">
            <span className="eyebrow text-gold-300">{siteConfig.tagline} · {siteConfig.city}</span>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-ivory mt-5">
              Your Beauty,
              <br />
              Our Artistry
            </h1>
            <p className="text-ivory/75 text-base sm:text-lg mt-6 max-w-lg leading-relaxed">
              Professional makeup artistry for bridal, engagement, party and special occasions.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-9">
              <WhatsAppButton className="px-6 py-3">Chat on WhatsApp</WhatsAppButton>
              <Link to="/booking" className="btn-primary !rounded-full">
                Book an Appointment
              </Link>
              <Link to="/portfolio" className="btn-secondary !rounded-full !border-ivory/40 !text-ivory hover:!border-gold-300 hover:!text-gold-300">
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MakeupRibbon />

      {/* ABOUT PREVIEW */}
      <section className="section-py">
        <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
          <Reveal className="order-2 lg:order-1">
            <span className="eyebrow">About Ritanshi</span>
            <h2 className="font-display text-3xl sm:text-4xl mt-4 leading-tight">
              A makeup artist devoted to bringing out your most confident self
            </h2>
            <p className="text-ink/65 leading-relaxed mt-5 max-w-md">
              Ritanshi Makeovers is a Delhi-based makeup studio built around one belief — makeup should feel like
              you, only more radiant. From intimate engagements to full wedding celebrations, every look is
              tailored to your features, your outfit and the story of your day.
            </p>
            <Link to="/about" className="inline-flex items-center gap-1 text-sm text-wine-500 mt-6 hover:gap-2 transition-all">
              Read the full story <ArrowUpRight size={15} />
            </Link>
          </Reveal>
          <Reveal delay={100} className="order-1 lg:order-2">
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-soft">
              <img
                src="/images/hero/image.png"
                alt="Ritanshi at work applying bridal makeup"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="section-py bg-ivory-deep">
        <div className="container-px">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <SectionHeading eyebrow="Services" title="Signature makeup services" />
              <Link to="/services" className="btn-secondary shrink-0 self-start sm:self-auto">
                View All Services
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((s, i) => (
              <Reveal key={s.id} delay={i * 80}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ReelsShowcase />

      {/* FEATURED PORTFOLIO */}
      <section className="section-py">
        <div className="container-px">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <SectionHeading eyebrow="Portfolio" title="Recent transformations" />
              <Link to="/portfolio" className="btn-secondary shrink-0 self-start sm:self-auto">
                Explore Full Portfolio
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {homeImages.map((img, index) => (
              <button
                type="button"
                key={img.id}
                onClick={() => setPhotoIndex(index)}
                aria-label={`Enlarge ${img.alt}`}
                className="aspect-[4/5] overflow-hidden rounded-sm group"
              >
                <img src={img.src} alt={img.alt} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED VIDEO */}
      <section className="section-py bg-ink">
        <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <SectionHeading light eyebrow="Watch" title="See the transformation in motion" description="Full get-ready-with-me sessions and behind-the-scenes technique breakdowns." />
            <Link to="/videos" className="btn-gold mt-8">
              Watch More Videos
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <VideoCard video={featuredVideo} onPlay={setPlayingVideo} large />
          </Reveal>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section-py bg-ivory-deep">
        <div className="container-px">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <SectionHeading eyebrow="Packages" title="Curated makeup packages" />
              <Link to="/packages" className="btn-secondary shrink-0 self-start sm:self-auto">
                View All Packages
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {packages.slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-py">
        <div className="container-px">
          <Reveal>
            <SectionHeading align="center" eyebrow="Reviews" title="Kind words from clients" />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <TestimonialCard testimonial={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <InstagramSection />

      {/* FAQ PREVIEW */}
      <section className="section-py">
        <div className="container-px grid lg:grid-cols-[1fr_1.4fr] gap-14">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Good to know before you book" />
            <Link to="/faq" className="inline-flex items-center gap-1 text-sm text-wine-500 mt-6 hover:gap-2 transition-all">
              View all FAQs <ArrowUpRight size={15} />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <FAQAccordion items={faqs.slice(0, 4)} />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-py bg-wine-500 text-ivory">
        <div className="container-px text-center flex flex-col items-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl max-w-2xl leading-tight">
              Let's create your most beautiful look yet
            </h2>
            <p className="text-ivory/75 mt-5 max-w-md mx-auto">
              Reserve your date with Ritanshi Makeovers and let's plan the details together.
            </p>
            <Link to="/booking" className="btn-gold mt-9">
              Book an Appointment
            </Link>
          </Reveal>
        </div>
      </section>

      <ImageLightbox images={homeImages} index={photoIndex} onChange={setPhotoIndex} onClose={() => setPhotoIndex(null)} />
      <VideoModal video={playingVideo} onClose={() => setPlayingVideo(null)} />
    </>
  );
}
