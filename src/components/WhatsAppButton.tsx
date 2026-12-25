import { whatsappLink } from '@/utils/siteConfig';

export default function WhatsAppButton({
  children = 'WhatsApp Us',
  className = '',
  iconOnly = false,
}: {
  children?: React.ReactNode;
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <a
      href={whatsappLink('Hi Glow with Ritanshi, I would like to enquire about makeup services.')}
      aria-label={iconOnly ? 'Chat on WhatsApp' : undefined}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#20ad57] text-sm font-bold text-white transition-colors hover:bg-[#168947] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20ad57] ${iconOnly ? 'w-12 h-12' : 'px-5 py-2.5'} ${className}`}
    >
      <svg viewBox="0 0 24 24" width={iconOnly ? 22 : 19} height={iconOnly ? 22 : 19} fill="none" aria-hidden="true" className="shrink-0">
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.6-4.7a8.5 8.5 0 1 1 15.9-4.3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="m9 7.6 1.4 2.5-.9 1.1a7.3 7.3 0 0 0 3.3 3.1l1-1 2.5 1.2c-.1 1.3-.9 2-2 2-3.7-.4-7.3-3.8-7.6-7.2 0-1 .9-1.7 2.3-1.7Z" fill="currentColor" />
      </svg>
      {!iconOnly && children}
    </a>
  );
}
