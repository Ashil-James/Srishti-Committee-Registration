import { useEffect, useMemo, useState } from 'react';
import { Download, Lock, LockOpen, Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { getCommitteeIcon } from '../../utils/committeeIcons';
import { downloadApplicationsCsv } from '../../utils/csvExport';
import Button from '../common/Button';
import ApplicationsList from './ApplicationsList';
import { CommitteeStatusBadge } from './adminBadges';

const ALL_GROUPED_KEY = '__all_grouped__';

function filterApplicantsByQuery(list, query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return list;
  return list.filter(
    (app) =>
      app.fullName.toLowerCase().includes(normalized) ||
      app.email.toLowerCase().includes(normalized) ||
      app.phoneNumber.includes(normalized) ||
      (app.referenceId || '').toLowerCase().includes(normalized) ||
      app.department.toLowerCase().includes(normalized)
  );
}

export default function CommitteeRegistrationsPanel({
  committees,
  committeeMap,
  applicationsByCommittee,
  selectedCommitteeId,
  onSelectCommitteeId,
  updatingCommitteeIds,
  updatingApplicationIds,
  onToggleCommitteeStatus,
  onSelectApplicant,
  onChangeReviewStatus,
}) {
  const [committeeSearch, setCommitteeSearch] = useState('');
  const [applicantSearch, setApplicantSearch] = useState('');

  useEffect(() => {
    if (
      selectedCommitteeId &&
      selectedCommitteeId !== ALL_GROUPED_KEY &&
      !committeeMap[selectedCommitteeId] &&
      committees.length > 0
    ) {
      onSelectCommitteeId(committees[0].id);
    }
  }, [committees, committeeMap, onSelectCommitteeId, selectedCommitteeId]);

  const activeSelection = selectedCommitteeId || committees[0]?.id || ALL_GROUPED_KEY;

  const visibleCommittees = useMemo(() => {
    const query = committeeSearch.trim().toLowerCase();
    if (!query) return committees;
    return committees.filter(
      (committee) =>
        committee.name.toLowerCase().includes(query) ||
        committee.categories.some((cat) => cat.toLowerCase().includes(query))
    );
  }, [committees, committeeSearch]);

  const committeeNameById = useMemo(() => {
    const names = {};
    for (const committee of committees) {
      names[committee.id] = committee.name;
    }
    return names;
  }, [committees]);

  const selectedCommittee =
    activeSelection !== ALL_GROUPED_KEY ? committeeMap[activeSelection] : null;
  const selectedApplicants = useMemo(() => {
    if (!selectedCommittee) return [];
    return filterApplicantsByQuery(
      applicationsByCommittee[selectedCommittee.id] || [],
      applicantSearch
    );
  }, [applicationsByCommittee, selectedCommittee, applicantSearch]);

  const totalApplicantsAll = useMemo(
    () =>
      Object.values(applicationsByCommittee).reduce(
        (sum, list) => sum + list.length,
        0
      ),
    [applicationsByCommittee]
  );

  return (
    <div className="grid grid-cols-1 gap-4 xl:gap-6 xl:grid-cols-[270px_minmax(0,1fr)]">
      <select
        aria-label="Choose committee"
        value={activeSelection}
        onChange={event => onSelectCommitteeId(event.target.value)}
        className="h-11 w-full min-w-0 truncate rounded-md border border-[#303136] bg-[#151619] px-3 text-sm xl:hidden"
      >
        <option value={ALL_GROUPED_KEY}>All committees ({totalApplicantsAll})</option>
        {committees.map(team => (
          <option key={team.id} value={team.id}>{team.name} ({applicationsByCommittee[team.id]?.length || 0})</option>
        ))}
      </select>
      <aside className="hidden space-y-3 xl:sticky xl:top-24 xl:block xl:self-start">
        <div className="relative">
          <Search
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#A0A2AC]"
          />
          <input
            type="text"
            value={committeeSearch}
            onChange={(event) => setCommitteeSearch(event.target.value)}
            placeholder="Filter committees..."
            aria-label="Filter committees list"
            className="field-control h-10 w-full rounded-md border border-[#303136] bg-[#151619] pl-9 pr-8 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] focus:border-[#FF7135]/60 focus:outline-none"
          />
          {committeeSearch && (
            <button
              type="button"
              onClick={() => setCommitteeSearch('')}
              aria-label="Clear committee filter"
              className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#B9BAC1] hover:text-white"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="max-h-[340px] space-y-1 overflow-y-auto rounded-lg border border-[#303136] bg-[#141517] p-2 lg:max-h-[65dvh]">
          <button
            type="button"
            onClick={() => onSelectCommitteeId(ALL_GROUPED_KEY)}
            aria-current={activeSelection === ALL_GROUPED_KEY ? 'true' : undefined}
            className={cn(
              'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-xs font-semibold transition-colors',
              activeSelection === ALL_GROUPED_KEY
                ? 'bg-[#FF7135]/15 text-[#FF804B]'
                : 'text-[#F6F6F4] hover:bg-white/[0.04]'
            )}
          >
            <span>All committees</span>
            <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#B9BAC1]">
              {totalApplicantsAll}
            </span>
          </button>

          <div className="my-1 border-t border-white/[0.08]" />

          {visibleCommittees.map((committee) => {
            const count = (applicationsByCommittee[committee.id] || []).length;
            const isSelected = activeSelection === committee.id;
            const isOpen = committee.status === 'open';

            return (
              <button
                key={committee.id}
                type="button"
                onClick={() => onSelectCommitteeId(committee.id)}
                aria-current={isSelected ? 'true' : undefined}
                className={cn(
                  'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-xs transition-colors',
                  isSelected
                    ? 'bg-[#FF7135]/15 text-[#FF804B]'
                    : 'text-[#B9BAC1] hover:bg-white/[0.04] hover:text-[#F6F6F4]'
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      'h-1.5 w-1.5 shrink-0 rounded-full',
                      isOpen ? 'bg-[#72DAA5]' : 'bg-zinc-500'
                    )}
                    title={isOpen ? 'Open' : 'Closed'}
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium">{committee.name}</span>
                </span>
                <span
                  className={cn(
                    'shrink-0 rounded px-2 py-0.5 font-mono text-[11px] tabular-nums',
                    count > 0
                      ? 'bg-white/[0.08] text-[#F6F6F4]'
                      : 'bg-white/[0.03] text-[#A0A2AC]'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="min-w-0 space-y-4">
        <div className="relative max-w-md">
          <Search
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A0A2AC]"
          />
          <input
            type="text"
            value={applicantSearch}
            onChange={(event) => setApplicantSearch(event.target.value)}
            placeholder="Search applicants"
            aria-label="Search committee applicants"
            className="field-control h-10 w-full rounded-md border border-[#303136] bg-[#151619] pl-9 pr-8 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] focus:border-[#FF7135]/60 focus:outline-none"
          />
          {applicantSearch && (
            <button
              type="button"
              onClick={() => setApplicantSearch('')}
              aria-label="Clear people search"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#B9BAC1] hover:text-white"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        {activeSelection === ALL_GROUPED_KEY ? (
          <div className="space-y-6">
            {committees.map((committee) => {
              const Icon = getCommitteeIcon(committee.icon);
              const committeeApplicants = filterApplicantsByQuery(
                applicationsByCommittee[committee.id] || [],
                applicantSearch
              );
              const isOpen = committee.status === 'open';
              const toggling = Boolean(updatingCommitteeIds[committee.id]);

              if (applicantSearch.trim() && committeeApplicants.length === 0) {
                return null;
              }

              return (
                <section
                  key={committee.id}
                  className="space-y-3 rounded-lg border border-[#303136] bg-[#101114] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#FF7135]/10 text-[#FF804B]">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-[#F6F6F4]">
                            {committee.name}
                          </h3>
                          <CommitteeStatusBadge status={committee.status} />
                        </div>
                        <p className="text-xs text-[#A0A2AC]">
                          {committeeApplicants.length}{' '}
                          {committeeApplicants.length === 1 ? 'applicant' : 'applicants'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        loading={toggling}
                        disabled={toggling}
                        onClick={() =>
                          onToggleCommitteeStatus(
                            committee.id,
                            isOpen ? 'closed' : 'open'
                          )
                        }
                      >
                        {!toggling &&
                          (isOpen ? (
                            <Lock size={13} aria-hidden="true" />
                          ) : (
                            <LockOpen size={13} aria-hidden="true" />
                          ))}
                        {isOpen ? 'Close' : 'Open'}
                      </Button>

                      {committeeApplicants.length > 0 && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            downloadApplicationsCsv({
                              applications: committeeApplicants,
                              committeeNameById,
                              filename: `srishti-2027-${committee.id}.csv`,
                            })
                          }
                        >
                          <Download size={13} aria-hidden="true" />
                          CSV
                        </Button>
                      )}
                    </div>
                  </div>

                  {committeeApplicants.length > 0 ? (
                    <ApplicationsList
                      applications={committeeApplicants}
                      committeeMap={committeeMap}
                      showCommitteeColumn={false}
                      updatingApplicationIds={updatingApplicationIds}
                      onSelectApplicant={onSelectApplicant}
                      onChangeReviewStatus={onChangeReviewStatus}
                    />
                  ) : (
                    <p className="rounded-md border border-white/[0.06] bg-[#151619] px-4 py-3 text-xs text-[#A0A2AC]">
                      No registrations submitted for this committee yet.
                    </p>
                  )}
                </section>
              );
            })}
          </div>
        ) : selectedCommittee ? (
          <div className="space-y-4">
            {(() => {
              const Icon = getCommitteeIcon(selectedCommittee.icon);
              const isOpen = selectedCommittee.status === 'open';
              const toggling = Boolean(updatingCommitteeIds[selectedCommittee.id]);
              const allForCommittee =
                applicationsByCommittee[selectedCommittee.id] || [];
              const shortlistedCount = allForCommittee.filter(
                (a) => a.reviewStatus === 'shortlisted'
              ).length;
              const pendingCount = allForCommittee.filter(
                (a) => a.reviewStatus === 'pending'
              ).length;

              return (
                <div className="border-b border-[#303136] pb-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FF7135]/10 text-[#FF804B]">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-bold tracking-tight text-[#F6F6F4]">
                            {selectedCommittee.name}
                          </h2>
                          <CommitteeStatusBadge status={selectedCommittee.status} />
                        </div>
                        <p className="mt-1 text-xs text-[#B9BAC1]">
                          {allForCommittee.length} total · {pendingCount} pending ·{' '}
                          {shortlistedCount} shortlisted
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        loading={toggling}
                        disabled={toggling}
                        onClick={() =>
                          onToggleCommitteeStatus(
                            selectedCommittee.id,
                            isOpen ? 'closed' : 'open'
                          )
                        }
                      >
                        {!toggling &&
                          (isOpen ? (
                            <Lock size={14} aria-hidden="true" />
                          ) : (
                            <LockOpen size={14} aria-hidden="true" />
                          ))}
                        {isOpen ? 'Close' : 'Open'}
                      </Button>

                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={!selectedApplicants.length}
                        onClick={() =>
                          downloadApplicationsCsv({
                            applications: selectedApplicants,
                            committeeNameById,
                            filename: `srishti-2027-${selectedCommittee.id}.csv`,
                          })
                        }
                      >
                        <Download size={14} aria-hidden="true" />
                        Export CSV
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })()}

            <ApplicationsList
              applications={selectedApplicants}
              committeeMap={committeeMap}
              showCommitteeColumn={false}
              updatingApplicationIds={updatingApplicationIds}
              onSelectApplicant={onSelectApplicant}
              onChangeReviewStatus={onChangeReviewStatus}
              emptyTitle="No applicants in this committee"
              emptyDescription={
                applicantSearch.trim()
                  ? 'No applicants in this committee match your search query.'
                  : 'No students have registered for this committee yet.'
              }
              onResetFilters={
                applicantSearch.trim() ? () => setApplicantSearch('') : undefined
              }
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
