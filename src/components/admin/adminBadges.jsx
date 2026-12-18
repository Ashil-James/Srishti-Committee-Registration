import { cn } from '../../utils/cn';

const REVIEW_STATUS_META = {
  pending: {
    label: 'Pending',
    dotClass: 'bg-amber-400',
    badgeClass: 'border-amber-400/25 bg-amber-400/10 text-amber-200',
  },
  shortlisted: {
    label: 'Shortlisted',
    dotClass: 'bg-[#72DAA5]',
    badgeClass: 'border-[#72DAA5]/30 bg-[#72DAA5]/10 text-[#72DAA5]',
  },
  rejected: {
    label: 'Rejected',
    dotClass: 'bg-rose-400',
    badgeClass: 'border-rose-400/25 bg-rose-400/10 text-rose-200',
  },
};

export function CommitteeStatusBadge({ status, className }) {
  const isOpen = status === 'open';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        isOpen
          ? 'border-[#72DAA5]/30 bg-[#72DAA5]/10 text-[#72DAA5]'
          : 'border-white/10 bg-white/[0.04] text-[#B9BAC1]',
        className
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          isOpen ? 'bg-[#72DAA5]' : 'bg-zinc-500'
        )}
        aria-hidden="true"
      />
      {isOpen ? 'Open' : 'Closed'}
    </span>
  );
}

export function ReviewStatusBadge({ status = 'pending', className }) {
  const meta = REVIEW_STATUS_META[status] || REVIEW_STATUS_META.pending;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        meta.badgeClass,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
