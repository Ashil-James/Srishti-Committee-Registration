import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { COMMITTEE_CATEGORIES } from '../../data/committees';
import { cn } from '../../utils/cn';

export default function CommitteeFilters({
  matches,
  selectedCategory,
  onSelectCategory,
  selectedStatus,
  onSelectStatus,
  hasActiveFilters,
  onReset,
}) {
  const open = matches.filter((team) => team.status === 'open').length;
  const statuses = [
    { id: 'all', label: 'All', count: matches.length },
    { id: 'open', label: 'Open', count: open },
    { id: 'closed', label: 'Closed', count: matches.length - open },
  ];

  return (
    <div className="flex flex-col-reverse gap-2 border-b border-[#303136] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex justify-between gap-3 sm:gap-7" role="group" aria-label="Application status">
        {statuses.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selectedStatus === id}
            onClick={() => onSelectStatus(id)}
            className={cn(
              '-mb-px flex h-12 items-center gap-2 border-b-2 text-sm font-medium transition-colors sm:h-14',
              selectedStatus === id
                ? 'border-[#FF7135] text-[#FF7135]'
                : 'border-transparent text-[#B9BAC1] hover:text-white'
            )}
          >
            {label}
            <span className="font-mono text-xs tabular-nums">{count}</span>
          </button>
        ))}
      </div>

      <div className="flex min-w-0 items-center gap-4">
        {hasActiveFilters && (
          <button type="button" onClick={onReset}
            className="order-last min-h-11 text-sm text-[#B9BAC1] hover:text-white sm:order-first">
            Reset
          </button>
        )}
        <div className="relative flex min-w-0 flex-1 items-center">
          <SlidersHorizontal size={16} aria-hidden="true" className="pointer-events-none absolute left-3 text-[#FF7135] sm:left-0" />
          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(event) => onSelectCategory(event.target.value)}
            className="field-control h-11 w-full cursor-pointer appearance-none truncate rounded-md border border-[#303136] bg-[#151619] pl-10 pr-9 text-sm transition-colors hover:text-white sm:w-auto sm:border-transparent sm:bg-transparent sm:pl-6 sm:pr-6 sm:[field-sizing:content]"
          >
            {COMMITTEE_CATEGORIES.map(category => (
              <option key={category} value={category} className="bg-[#151619]">
                {category === 'All' ? 'All categories' : category}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3 sm:right-0" />
        </div>
      </div>
    </div>
  );
}
