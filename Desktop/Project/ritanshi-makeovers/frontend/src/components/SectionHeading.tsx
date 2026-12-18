interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, align = 'left', light = false }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass}`}>
      {eyebrow && <span className={`eyebrow ${light ? 'text-gold-300' : ''}`}>{eyebrow}</span>}
      <h2 className={`text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-medium ${light ? 'text-ivory' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed ${light ? 'text-ivory/75' : 'text-ink-soft text-ink/70'}`}>{description}</p>
      )}
    </div>
  );
}
