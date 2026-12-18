import saintgitsLogoImg from '../../assets/logos/saintgits-logo.png';
import { cn } from '../../utils/cn';

/**
 * Official Saintgits College of Engineering (Autonomous) logo.
 */
export function SaintgitsLogo({ className }) {
  return (
    <img
      src={saintgitsLogoImg}
      alt="Saintgits College of Engineering (Autonomous)"
      width={326}
      height={72}
      className={cn(
        'h-5 w-auto shrink-0 object-contain select-none min-[375px]:h-7 sm:h-8',
        className
      )}
    />
  );
}

/**
 * Wordmark for Srishti 2026 – 12th National Level Technical Fest.
 */
export function SrishtiLogo({ className, showSubtitle = false }) {
  return (
    <div className={cn('inline-flex shrink-0 items-center', className)}>
      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-xs font-bold tracking-tight text-[#F6F6F4] min-[375px]:text-base sm:text-lg">
            SRISHTI
          </span>
          <span className="font-display text-xs font-semibold text-[#FF7135] min-[375px]:text-base sm:text-lg">
            2026
          </span>
        </div>
        {showSubtitle && (
          <div className="hidden text-[11px] text-[#A0A2AC] sm:block">
            12th National Level Tech Fest
          </div>
        )}
      </div>
    </div>
  );
}
