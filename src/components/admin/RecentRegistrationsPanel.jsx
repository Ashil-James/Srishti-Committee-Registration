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
        (app.referenceId || '').toLowerCase().includes(normalized) ||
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
    return queryMatches.filter((app) => (app.reviewStatus || 'pending') === reviewFilter);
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
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:gap-4">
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
            placeholder="Search applicants"
            aria-label="Search applications"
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

        <div
          className="col-span-2 row-start-2 flex items-center justify-between gap-x-1 border-b border-[#303136] sm:justify-start sm:gap-x-7"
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
                '-mb-px inline-flex min-h-12 flex-col items-center justify-center gap-1 border-b-2 text-xs sm:flex-row sm:gap-2 sm:text-sm font-medium transition-colors',
                reviewFilter === id
                  ? 'border-[#FF7135] text-[#FF804B]'
                  : 'border-transparent text-[#B9BAC1] hover:text-white'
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
          variant="outline"
          className="col-start-2 row-start-1 h-11 px-3"
          aria-label="Export CSV" title="Export CSV"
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
          <span className="hidden sm:inline">Export CSV</span>
        </Button>
      </div>

      {!hasFilters && filteredApplications.length > RECENT_DEFAULT_LIMIT && (
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{isTruncated ? `Latest ${RECENT_DEFAULT_LIMIT} applications` : 'All applications'}</span>
          <button type="button" onClick={() => setShowAll(prev => !prev)} className="text-[#FF804B]">
            {isTruncated ? `Show all ${filteredApplications.length}` : 'Show latest only'}
          </button>
        </div>
      )}

      <ApplicationsList
        applications={displayedApplications}
        committeeMap={committeeMap}
        showCommitteeColumn={true}
        updatingApplicationIds={updatingApplicationIds}
        onSelectApplicant={onSelectApplicant}
        onChangeReviewStatus={onChangeReviewStatus}
        emptyTitle={applications.length ? 'No matches' : 'No applications yet'}
        emptyDescription={
          applications.length === 0
            ? 'New applications will appear here.'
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
