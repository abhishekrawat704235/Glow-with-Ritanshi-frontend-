import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Package } from '@/types';
import { formatPrice } from '@/utils/validation';

export default function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <div
      className={`relative flex flex-col h-full rounded-sm overflow-hidden border transition-shadow duration-300 hover:shadow-soft ${pkg.popular ? 'border-wine-500 shadow-card' : 'border-ink/10 bg-white'}`}
    >
      {pkg.popular && (
        <div className="absolute z-10 top-4 right-4 bg-wine-500 text-ivory text-[11px] tracking-wide px-3 py-1 rounded-full">
          Most Chosen
        </div>
      )}
      <div className="aspect-[16/10] overflow-hidden bg-ivory-deep">
        <img src={pkg.image} alt={pkg.name + " preview"} loading="lazy" className={pkg.id === 'pkg-bridal' ? 'w-full h-full object-cover object-[center_30%]' : pkg.id === 'pkg-party' ? 'w-full h-full object-cover object-[left_44%] scale-[1.45] origin-left' : pkg.id === 'pkg-engagement' ? 'w-full h-full object-cover object-[center_25%]' : 'w-full h-full object-cover'} />
      </div>
      <div className="p-7 flex flex-col gap-4 flex-1">
        <div>
          <h3 className="font-display text-2xl text-ink">{pkg.name}</h3>
          <p className="text-sm text-ink/65 mt-2 leading-relaxed">{pkg.description}</p>
        </div>
        <ul className="flex flex-col gap-2.5 py-2">
          {pkg.included.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-ink/75">
              <Check size={15} className="text-wine-500 mt-0.5 shrink-0" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4 border-t border-ink/10 flex items-center justify-between gap-4">
          <span className="font-display text-2xl text-wine-500">
            {pkg.isCustom ? "Let's Talk" : formatPrice(pkg.price)}
          </span>
          <Link to={`/booking?package=${pkg.id}`} className="btn-secondary !py-2.5 !px-5 text-xs">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}