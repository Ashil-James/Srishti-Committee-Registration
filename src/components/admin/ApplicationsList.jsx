import { Eye, Mail, Phone, Users } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import { formatAdminTimestamp } from '../../utils/adminFormat';
import { ReviewStatusBadge } from './adminBadges';

const REVIEW_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'rejected', label: 'Rejected' },
];

export default function ApplicationsList({
  applications,
  committeeMap = {},
  showCommitteeColumn = true,
  updatingApplicationIds = {},
  onSelectApplicant,
  onChangeReviewStatus,
  emptyTitle = 'No registrations found',
  emptyDescription = 'No applications match the current filters.',
  onResetFilters,
}) {
  if (!applications.length) {
    return (
      <EmptyState
        icon={Users}
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={onResetFilters ? 'Reset filters' : undefined}
        onAction={onResetFilters}
      />
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-lg border border-[#303136] bg-[#141517] md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-[#101114] text-xs font-medium uppercase tracking-wider text-[#A0A2AC]">
              <th className="px-4 py-3.5">Applicant</th>
              {showCommitteeColumn && <th className="px-4 py-3.5">Committee</th>}
              <th className="px-4 py-3.5">Department & Sem</th>
              <th className="px-4 py-3.5">Contact</th>
              <th className="px-4 py-3.5">Experience</th>
              <th className="px-4 py-3.5">Submitted</th>
              <th className="px-4 py-3.5">Review</th>
              <th className="px-4 py-3.5 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.08]">
            {applications.map((app) => {
              const committee = committeeMap[app.committeeId];
              const isUpdating = Boolean(updatingApplicationIds[app.id]);

              return (
                <tr
                  key={app.id}
                  className="transition-colors hover:bg-white/[0.025]"
                >
                  <td className="px-4 py-3.5 align-top">
                    <button
                      type="button"
                      onClick={() => onSelectApplicant(app)}
                      className="text-left font-semibold text-[#F6F6F4] transition-colors hover:text-[#FF804B]"
                    >
                      {app.fullName}
                    </button>
                    <p className="mt-0.5 font-mono text-xs text-[#A0A2AC]">
                      {app.referenceId}
                    </p>
                  </td>

                  {showCommitteeColumn && (
                    <td className="px-4 py-3.5 align-top text-[#F6F6F4]">
                      <span className="line-clamp-2 max-w-[14rem] text-[13px] font-medium">
                        {committee?.name || app.committeeId}
                      </span>
                    </td>
                  )}

                  <td className="px-4 py-3.5 align-top">
                    <p className="max-w-[13rem] text-[13px] text-[#F6F6F4]">
                      {app.department}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A0A2AC]">
                      Semester {app.semester}
                    </p>
                  </td>

                  <td className="px-4 py-3.5 align-top">
                    <a
                      href={`tel:${app.phoneNumber}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F6F6F4] hover:text-[#FF804B]"
                    >
                      <Phone size={12} aria-hidden="true" />
                      {app.phoneNumber}
                    </a>
                    <a
                      href={`mailto:${app.email}`}
                      className="mt-1 flex max-w-[13rem] items-center gap-1.5 truncate text-xs text-[#B9BAC1] hover:text-white"
                      title={app.email}
                    >
                      <Mail size={12} className="shrink-0" aria-hidden="true" />
                      <span className="truncate">{app.email}</span>
                    </a>
                  </td>

                  <td className="px-4 py-3.5 align-top">
                    {app.previousExperience ? (
                      <div className="max-w-[12rem]">
                        <span className="inline-block rounded border border-[#FF7135]/30 bg-[#FF7135]/10 px-2 py-0.5 text-[11px] font-medium text-[#FF804B]">
                          Returning
                        </span>
                        {app.experienceDescription && (
                          <p
                            className="mt-1 line-clamp-2 text-xs text-[#B9BAC1]"
                            title={app.experienceDescription}
                          >
                            {app.experienceDescription}
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-[#A0A2AC]">First-time</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 align-top text-xs text-[#B9BAC1]">
                    {formatAdminTimestamp(app.submittedAt)}
                  </td>

                  <td className="px-4 py-3.5 align-top">
                    <select
                      aria-label={`Review status for ${app.fullName}`}
                      value={app.reviewStatus}
                      disabled={isUpdating}
                      onChange={(event) =>
                        onChangeReviewStatus(app.id, event.target.value)
                      }
                      className="field-control h-9 cursor-pointer rounded-md border border-[#303136] bg-[#101114] px-2.5 text-xs font-medium text-[#F6F6F4] transition-colors hover:border-white/25 focus:border-[#FF7135] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {REVIEW_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[#151619]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-3.5 text-right align-top">
                    <button
                      type="button"
                      onClick={() => onSelectApplicant(app)}
                      aria-label={`View full details for ${app.fullName}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#303136] bg-[#101114] px-3 text-xs font-medium text-[#F6F6F4] transition-colors hover:border-[#FF7135]/60 hover:text-[#FF804B]"
                    >
                      <Eye size={13} aria-hidden="true" />
                      View
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {applications.map((app) => {
          const committee = committeeMap[app.committeeId];
          const isUpdating = Boolean(updatingApplicationIds[app.id]);

          return (
            <article
              key={app.id}
              className="rounded-lg border border-[#303136] bg-[#141517] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onSelectApplicant(app)}
                    className="text-left text-base font-semibold text-[#F6F6F4] hover:text-[#FF804B]"
                  >
                    {app.fullName}
                  </button>
                  <p className="mt-0.5 font-mono text-xs text-[#A0A2AC]">
                    {app.referenceId}
                  </p>
                </div>
                <ReviewStatusBadge status={app.reviewStatus} />
              </div>

              {showCommitteeColumn && (
                <p className="mt-2.5 text-xs font-medium text-[#FF804B]">
                  {committee?.name || app.committeeId}
                </p>
              )}

              <dl className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3 text-xs text-[#B9BAC1]">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A0A2AC]">Academic</dt>
                  <dd className="text-right text-[#F6F6F4]">
                    {app.department} · Sem {app.semester}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A0A2AC]">Phone</dt>
                  <dd className="font-mono text-[#F6F6F4]">
                    <a href={`tel:${app.phoneNumber}`}>{app.phoneNumber}</a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A0A2AC]">Email</dt>
                  <dd className="truncate text-[#F6F6F4]">
                    <a href={`mailto:${app.email}`}>{app.email}</a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#A0A2AC]">Submitted</dt>
                  <dd>{formatAdminTimestamp(app.submittedAt)}</dd>
                </div>
              </dl>

              <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
                <select
                  aria-label={`Review status for ${app.fullName}`}
                  value={app.reviewStatus}
                  disabled={isUpdating}
                  onChange={(event) =>
                    onChangeReviewStatus(app.id, event.target.value)
                  }
                  className="field-control h-10 flex-1 rounded-md border border-[#303136] bg-[#101114] px-3 text-xs font-medium text-[#F6F6F4] focus:border-[#FF7135] focus:outline-none disabled:opacity-50"
                >
                  {REVIEW_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-[#151619]">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onSelectApplicant(app)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#303136] bg-[#101114] px-3.5 text-xs font-medium text-[#F6F6F4] hover:border-[#FF7135]/60"
                >
                  <Eye size={14} aria-hidden="true" />
                  Details
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
