import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function LoadingSpinner({ label = 'Loading...', className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-16 text-center',
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF7135]/25 bg-[#151619]">
        <Loader2 className="h-5 w-5 animate-spin text-[#FF7135]" />
      </div>
      <p className="text-sm font-medium text-[#B9BAC1]">{label}</p>
    </div>
  );
}
