import { useMemo, useState } from 'react';
import { Lock, LockOpen, Search, Users, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { getCommitteeIcon } from '../../utils/committeeIcons';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';
import { CommitteeStatusBadge } from './adminBadges';

const STATUS_TABS = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'closed', label: 'Closed' },
];

export default function ManageCommitteesPanel({
  committees,
  applicationsByCommittee,
  updatingCommitteeIds,
  onToggleCommitteeStatus,
  onViewCommitteePeople,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const queryMatches = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) return committees;
    return committees.filter(
      (committee) =>
        committee.name.toLowerCase().includes(normalized) ||
        committee.shortDescription.toLowerCase().includes(normalized) ||
        committee.categories.some((cat) => cat.toLowerCase().includes(normalized))
    );
  }, [committees, searchQuery]);

  const counts = useMemo(() => {
    const open = queryMatches.filter((c) => c.status === 'open').length;
    return {
      all: queryMatches.length,
      open,
      closed: queryMatches.length - open,
    };
  }, [queryMatches]);

  const filteredCommittees = useMemo(() => {
    if (statusFilter === 'all') return queryMatches;
    return queryMatches.filter((c) => c.status === statusFilter);
  }, [queryMatches, statusFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A0A2AC]"
          />
          <input
            type="text"
            role="searchbox"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search committees to open or close..."
            aria-label="Search committees"
            className="field-control h-11 w-full rounded-md border border-[#303136] bg-[#151619] pl-10 pr-10 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] focus:border-[#FF7135]/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear committee search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#B9BAC1] hover:bg-white/[0.06] hover:text-white"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter committees by status"
        >
          {STATUS_TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={statusFilter === id}
              onClick={() => setStatusFilter(id)}
              className={cn(
                'inline-flex h-10 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors',
                statusFilter === id
                  ? 'border-[#FF7135] bg-[#FF7135]/15 text-[#FF804B]'
                  : 'border-[#303136] bg-[#151619] text-[#B9BAC1] hover:border-white/25 hover:text-white'
              )}
            >
              {label}
              <span className="font-mono text-[11px] tabular-nums opacity-80">
                {counts[id]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {!filteredCommittees.length ? (
        <EmptyState
          title="No matching committees"
          description="Try clearing your search or switching the Open / Closed filter."
          actionLabel="Reset filters"
          onAction={() => {
            setSearchQuery('');
            setStatusFilter('all');
          }}
        />
      ) : (
        <div className="divide-y divide-white/[0.08] rounded-xl border border-[#303136] bg-[#141517]">
          {filteredCommittees.map((committee) => {
            const Icon = getCommitteeIcon(committee.icon);
            const isOpen = committee.status === 'open';
            const updating = Boolean(updatingCommitteeIds[committee.id]);
            const applicantCount = (applicationsByCommittee[committee.id] || []).length;

            return (
              <div
                key={committee.id}
                className="flex flex-col gap-4 p-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#FF7135]/10 text-[#FF804B]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-sm font-bold text-[#F6F6F4] sm:text-base">
                        {committee.name}
                      </h3>
                      <CommitteeStatusBadge status={committee.status} />
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-[#A0A2AC]">
                      {committee.categories.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => onViewCommitteePeople(committee.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-md border border-white/10 bg-[#101114] px-3 text-xs font-medium text-[#B9BAC1] transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Users size={13} aria-hidden="true" />
                    <span className="font-mono">{applicantCount}</span>{' '}
                    {applicantCount === 1 ? 'applicant' : 'applicants'}
                  </button>

                  <Button
                    variant={isOpen ? 'outline' : 'primary'}
                    size="sm"
                    loading={updating}
                    disabled={updating}
                    onClick={() =>
                      onToggleCommitteeStatus(
                        committee.id,
                        isOpen ? 'closed' : 'open'
                      )
                    }
                    className="min-w-[148px]"
                  >
                    {!updating &&
                      (isOpen ? (
                        <Lock size={14} aria-hidden="true" />
                      ) : (
                        <LockOpen size={14} aria-hidden="true" />
                      ))}
                    {updating
                      ? isOpen
                        ? 'Closing...'
                        : 'Opening...'
                      : isOpen
                        ? 'Close committee'
                        : 'Open committee'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
