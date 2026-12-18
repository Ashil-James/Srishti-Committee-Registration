import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-[#FF7135] text-[#0B0C0E] font-semibold hover:bg-[#FF925D] border border-transparent',
  secondary:
    'bg-[#26272B] text-[#F6F6F4] font-medium border border-[#303136] hover:border-white/20 hover:bg-[#34363B]',
  outline:
    'bg-transparent text-[#F6F6F4] font-medium border border-white/15 hover:border-white/30 hover:bg-white/[0.04]',
  ghost:
    'bg-transparent text-[#B9BAC1] font-medium border border-transparent hover:text-[#F6F6F4] hover:bg-white/[0.05]',
};

const SIZE_CLASSES = {
  sm: 'h-10 px-3.5 text-sm gap-1.5 rounded-md',
  md: 'h-10 px-4 text-sm gap-2 rounded-md',
  lg: 'h-12 px-6 text-[15px] gap-3 rounded-md',
};

/**
 * Reusable button supporting native <button>, React Router <Link>, loading state, and variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  to,
  href,
  loading = false,
  disabled = false,
  className,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'action-button inline-flex items-center justify-center whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 select-none disabled:pointer-events-none disabled:opacity-45',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    pill && 'rounded-full',
    className
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
