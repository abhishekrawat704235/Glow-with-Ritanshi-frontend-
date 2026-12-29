import { Star, UserRound } from 'lucide-react';
import { Testimonial } from '@/types';

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="card p-7 flex flex-col gap-4 h-full">
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${testimonial.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.max(0, Math.min(1, testimonial.rating - i));
          return (
            <span key={i} className="relative inline-block">
              <Star size={14} className="text-ink/15" />
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={14} className="fill-gold-400 text-gold-400 max-w-none" />
              </span>
            </span>
          );
        })}
      </div>
      <p className="text-sm text-ink/75 leading-relaxed italic">{testimonial.review}</p>
      <div className="flex items-center gap-3 mt-auto pt-3 border-t border-ink/10">
        {testimonial.photo ? (
          <img src={testimonial.photo} alt="" className="w-12 h-12 shrink-0 rounded-full border border-gold-300/50 object-cover object-[center_30%]" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-wine-500">
            <UserRound size={18} />
          </div>
        )}
        <div>
          <p className="text-sm text-ink font-medium">{testimonial.name}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ink/60">
            {testimonial.eventType && <span>{testimonial.eventType}</span>}
            {testimonial.isDemo && <span className="text-gold-600">· Sample review · Illustrative photo</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
