import { Link } from 'react-router-dom';
import { Clock, ArrowUpRight } from 'lucide-react';
import { Service } from '@/types';
import { formatPrice } from '@/utils/validation';

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group card overflow-hidden flex flex-col h-full">
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={service.image}
          alt={`${service.name} — Ritanshi Makeovers portfolio example`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <h3 className="font-display text-xl text-ink">{service.name}</h3>
        <p className="text-sm text-ink/65 leading-relaxed line-clamp-3">{service.description}</p>
        <div className="flex items-center gap-2 text-xs text-ink/50 mt-auto pt-2">
          <Clock size={13} />
          <span>{service.duration}</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-ink/10">
          <span className="font-display text-lg text-wine-500">{formatPrice(service.startingPrice)}</span>
          <Link
            to={`/booking?service=${service.id}`}
            className="inline-flex items-center gap-1 text-sm text-ink hover:text-wine-500 transition-colors"
          >
            Book This Service <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
