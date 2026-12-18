import { cn } from '../../utils/cn';

/**
 * Clean, understated section header in natural sentence/title case.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'max-w-2xl',
        isCentered ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p className="mb-2 text-xs font-medium tracking-wide text-[#FF7135]">
          {eyebrow}
        </p>
      )}

      <h2 className="section-title">
        {title}
      </h2>

      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-[#B9BAC1] sm:text-[15px]">
          {description}
        </p>
      )}
    </div>
  );
}
