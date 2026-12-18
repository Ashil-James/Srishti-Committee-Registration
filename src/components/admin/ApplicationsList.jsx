import { ArrowUpRight, ChevronDown, Users } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import { formatAdminTimestamp } from '../../utils/adminFormat';

const statuses = [
  { value: 'pending', label: 'Pending', color: 'bg-amber-400' },
  { value: 'shortlisted', label: 'Shortlisted', color: 'bg-[#72DAA5]' },
  { value: 'rejected', label: 'Rejected', color: 'bg-rose-400' },
];

export default function ApplicationsList({
  applications,
  committeeMap = {},
  showCommitteeColumn = true,
  updatingApplicationIds = {},
  onSelectApplicant,
  onChangeReviewStatus,
  emptyTitle = 'No applications yet',
  emptyDescription = 'No applications match the current filters.',
  onResetFilters,
}) {
  if (!applications.length) {
    return (
      <EmptyState icon={Users} title={emptyTitle} description={emptyDescription}
        actionLabel="Reset filters" onAction={onResetFilters} />
    );
  }

  const row = showCommitteeColumn
    ? 'md:grid-cols-[1.2fr_1fr_9rem_9rem_4rem]'
    : 'md:grid-cols-[1fr_8rem_9rem_4rem]';

  return (
    <div className="overflow-hidden rounded-lg border border-[#303136] bg-[#141517]">
      <div aria-hidden="true" className={`hidden items-center gap-4 bg-[#101114] px-5 py-3 text-xs font-medium text-[#A0A2AC] md:grid ${row}`}>
        <span>Applicant</span>
        {showCommitteeColumn && <span>Committee</span>}
        <span>Submitted</span>
        <span>Review status</span>
      </div>
      <ul className="divide-y divide-white/10 md:border-t md:border-white/10">
        {applications.map(app => {
          const current = statuses.find(item => item.value === app.reviewStatus) || statuses[0];
          return (
            <li key={app.id} className={`grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 p-4 text-sm transition-colors hover:bg-white/[0.02] md:gap-4 md:px-5 ${row}`}>
              <div className="col-span-2 min-w-0 md:col-span-1">
                <button type="button" onClick={() => onSelectApplicant(app)}
                  className="text-left font-semibold text-white hover:text-[#FF804B] [overflow-wrap:anywhere]">
                  {app.fullName}
                </button>
                <p className="mt-1 text-xs leading-5 text-zinc-400">{app.department} · Sem {app.semester}</p>
              </div>
              {showCommitteeColumn && (
                <p className="col-span-2 text-[13px] text-zinc-300 md:col-span-1">
                  {committeeMap[app.committeeId]?.name || app.committeeId}
                </p>
              )}
              <p className="col-span-2 text-xs leading-5 text-zinc-400 md:col-span-1">{formatAdminTimestamp(app.submittedAt)}</p>
              <div className="relative flex w-36 items-center">
                <span className={`pointer-events-none absolute left-3 h-1.5 w-1.5 rounded-full ${current.color}`} />
                <select
                  aria-label={`Review status for ${app.fullName}`}
                  value={current.value}
                  disabled={Boolean(updatingApplicationIds[app.id])}
                  onChange={event => onChangeReviewStatus(app.id, event.target.value)}
                  className="field-control h-11 w-full cursor-pointer appearance-none rounded-md border border-[#343539] bg-[#101114] pl-7 pr-5 text-[13px] hover:border-white/30 disabled:opacity-50 md:h-9"
                >
                  {statuses.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-2 text-zinc-400" aria-hidden="true" />
              </div>
              <button type="button" onClick={() => onSelectApplicant(app)}
                aria-label={`View full details for ${app.fullName}`}
                className="inline-flex min-h-10 items-center justify-end gap-1 text-sm font-medium text-[#FF804B] hover:text-[#FFAA7F]">
                View <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
