import { Star, UserRound } from 'lucide-react';
import { Testimonial } from '@/types';

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="card p-7 flex flex-col gap-4 h-full">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${testimonial.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < testimonial.rating ? 'fill-gold-400 text-gold-400' : 'text-ink/15'}
          />
        ))}
      </div>
      <p className="text-sm text-ink/75 leading-relaxed italic">{testimonial.review}</p>
      <div className="flex items-center gap-3 mt-auto pt-3 border-t border-ink/10">
        {testimonial.photo ? (
          <img src={testimonial.photo} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-wine-500">
            <UserRound size={18} />
          </div>
        )}
        <div>
          <p className="text-sm text-ink font-medium">{testimonial.name}</p>
          <div className="flex items-center gap-2 text-[11px] text-ink/45">
            {testimonial.eventType && <span>{testimonial.eventType}</span>}
            {testimonial.isDemo && <span className="text-gold-600">· Demo review</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
