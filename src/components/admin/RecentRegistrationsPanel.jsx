import { useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { downloadApplicationsCsv } from '../../utils/csvExport';
import Button from '../common/Button';
import ApplicationsList from './ApplicationsList';

const STATUS_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'rejected', label: 'Rejected' },
];

const RECENT_DEFAULT_LIMIT = 20;

export default function RecentRegistrationsPanel({
  applications,
  committees,
  committeeMap,
  updatingApplicationIds,
  onSelectApplicant,
  onChangeReviewStatus,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [reviewFilter, setReviewFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const committeeNameById = useMemo(() => {
    const names = {};
    for (const committee of committees) {
      names[committee.id] = committee.name;
    }
    return names;
  }, [committees]);

  const queryMatches = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) return applications;

    return applications.filter((app) => {
      const committeeName = (committeeMap[app.committeeId]?.name || '').toLowerCase();
      return (
        app.fullName.toLowerCase().includes(normalized) ||
        app.email.toLowerCase().includes(normalized) ||
        app.phoneNumber.includes(normalized) ||
        app.referenceId.toLowerCase().includes(normalized) ||
        app.department.toLowerCase().includes(normalized) ||
        committeeName.includes(normalized)
      );
    });
  }, [applications, committeeMap, searchQuery]);

  const statusCounts = useMemo(() => {
    const counts = { all: queryMatches.length, pending: 0, shortlisted: 0, rejected: 0 };
    for (const app of queryMatches) {
      const status = app.reviewStatus || 'pending';
      if (status in counts) counts[status] += 1;
    }
    return counts;
  }, [queryMatches]);

  const filteredApplications = useMemo(() => {
    if (reviewFilter === 'all') return queryMatches;
    return queryMatches.filter((app) => app.reviewStatus === reviewFilter);
  }, [queryMatches, reviewFilter]);

  const displayedApplications = useMemo(() => {
    if (showAll || searchQuery.trim() || reviewFilter !== 'all') {
      return filteredApplications;
    }
    return filteredApplications.slice(0, RECENT_DEFAULT_LIMIT);
  }, [filteredApplications, reviewFilter, searchQuery, showAll]);

  const hasFilters = Boolean(searchQuery.trim()) || reviewFilter !== 'all';
  const isTruncated =
    !hasFilters && !showAll && filteredApplications.length > RECENT_DEFAULT_LIMIT;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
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
            placeholder="Search by student name, email, phone, ID, or committee"
            aria-label="Search recent registrations"
            className="field-control h-11 w-full rounded-md border border-[#303136] bg-[#151619] pl-10 pr-10 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] focus:border-[#FF7135]/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear registration search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#B9BAC1] hover:bg-white/[0.06] hover:text-white"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter registrations by review status"
          >
            {STATUS_FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={reviewFilter === id}
                onClick={() => setReviewFilter(id)}
                className={cn(
                  'inline-flex h-10 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors',
                  reviewFilter === id
                    ? 'border-[#FF7135] bg-[#FF7135]/15 text-[#FF804B]'
                    : 'border-[#303136] bg-[#151619] text-[#B9BAC1] hover:border-white/25 hover:text-white'
                )}
              >
                {label}
                <span className="font-mono text-[11px] tabular-nums opacity-80">
                  {statusCounts[id]}
                </span>
              </button>
            ))}
          </div>

          <Button
            variant="secondary"
            size="sm"
            disabled={!filteredApplications.length}
            onClick={() =>
              downloadApplicationsCsv({
                applications: filteredApplications,
                committeeNameById,
                filename: 'srishti-2026-recent-registrations.csv',
              })
            }
          >
            <Download size={14} aria-hidden="true" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A0A2AC]">
        <p>
          Showing{' '}
          <span className="font-mono text-[#F6F6F4]">
            {displayedApplications.length}
          </span>{' '}
          of{' '}
          <span className="font-mono text-[#F6F6F4]">
            {filteredApplications.length}
          </span>{' '}
          {filteredApplications.length === 1 ? 'registration' : 'registrations'} (newest first)
        </p>

        {!hasFilters && filteredApplications.length > RECENT_DEFAULT_LIMIT && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="font-medium text-[#FF804B] hover:text-[#FFAA7F]"
          >
            {isTruncated
              ? `View all ${filteredApplications.length} registrations`
              : `Show latest ${RECENT_DEFAULT_LIMIT} only`}
          </button>
        )}
      </div>

      <ApplicationsList
        applications={displayedApplications}
        committeeMap={committeeMap}
        showCommitteeColumn={true}
        updatingApplicationIds={updatingApplicationIds}
        onSelectApplicant={onSelectApplicant}
        onChangeReviewStatus={onChangeReviewStatus}
        emptyTitle="No registrations match"
        emptyDescription={
          applications.length === 0
            ? 'No students have submitted committee applications yet.'
            : 'Try clearing your search query or switching the review status filter.'
        }
        onResetFilters={
          hasFilters
            ? () => {
                setSearchQuery('');
                setReviewFilter('all');
              }
            : undefined
        }
      />
    </div>
  );
}
