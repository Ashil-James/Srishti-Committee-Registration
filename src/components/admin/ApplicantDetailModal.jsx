import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { formatAdminTimestamp } from '../../utils/adminFormat';
import { ReviewStatusBadge } from './adminBadges';

const REVIEW_ACTIONS = [
  { id: 'pending', label: 'Pending' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'rejected', label: 'Rejected' },
];

export default function ApplicantDetailModal({
  applicant,
  committeeName,
  updating,
  onClose,
  onChangeReviewStatus,
}) {
  const [copiedField, setCopiedField] = useState('');
  const closeButtonRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  useEffect(() => {
    if (!applicant) return undefined;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [applicant, onClose]);

  if (!applicant) return null;

  async function copyText(fieldKey, value) {
    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedField(fieldKey);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedField(''), 1800);
    } catch {
      setCopiedField('');
    }
  }

  const digits = String(applicant.phoneNumber || '').replace(/\D/g, '');
  const whatsappNumber = digits.length === 10 ? `91${digits}` : digits;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="applicant-modal-title"
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#303136] bg-[#151619] p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-[#FF804B]">
                {applicant.referenceId}
              </span>
              <button
                type="button"
                onClick={() => copyText('ref', applicant.referenceId)}
                aria-label="Copy reference ID"
                className="inline-flex h-6 w-6 items-center justify-center rounded text-[#A0A2AC] transition-colors hover:bg-white/10 hover:text-white"
              >
                {copiedField === 'ref' ? (
                  <Check size={13} className="text-[#72DAA5]" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
              <ReviewStatusBadge status={applicant.reviewStatus} />
            </div>
            <h2
              id="applicant-modal-title"
              className="mt-1.5 text-xl font-bold tracking-tight text-[#F6F6F4]"
            >
              {applicant.fullName}
            </h2>
            <p className="mt-0.5 text-sm text-[#B9BAC1]">{committeeName}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close applicant details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 text-[#B9BAC1] transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-4 divide-y divide-white/[0.08] text-sm">
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[#A0A2AC]">Department</dt>
            <dd className="font-medium text-[#F6F6F4]">{applicant.department}</dd>
          </div>

          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[#A0A2AC]">Semester</dt>
            <dd className="font-medium text-[#F6F6F4]">Semester {applicant.semester}</dd>
          </div>

          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[#A0A2AC]">Phone number</dt>
            <dd className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${applicant.phoneNumber}`}
                className="inline-flex items-center gap-1.5 font-mono font-medium text-[#F6F6F4] hover:text-[#FF804B]"
              >
                <Phone size={14} aria-hidden="true" />
                {applicant.phoneNumber}
              </a>
              <button
                type="button"
                onClick={() => copyText('phone', applicant.phoneNumber)}
                className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-0.5 text-xs text-[#B9BAC1] hover:bg-white/5 hover:text-white"
              >
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-[#72DAA5]/30 bg-[#72DAA5]/10 px-2 py-0.5 text-xs font-medium text-[#72DAA5] hover:bg-[#72DAA5]/20"
                >
                  <MessageCircle size={12} aria-hidden="true" />
                  WhatsApp
                </a>
              )}
            </dd>
          </div>

          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[#A0A2AC]">Email address</dt>
            <dd className="flex flex-wrap items-center gap-3 [overflow-wrap:anywhere]">
              <a
                href={`mailto:${applicant.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#F6F6F4] hover:text-[#FF804B]"
              >
                <Mail size={14} aria-hidden="true" />
                {applicant.email}
              </a>
              <button
                type="button"
                onClick={() => copyText('email', applicant.email)}
                className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-0.5 text-xs text-[#B9BAC1] hover:bg-white/5 hover:text-white"
              >
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </dd>
          </div>

          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[#A0A2AC]">Previous Srishti</dt>
            <dd className="text-[#F6F6F4]">
              {applicant.previousExperience ? (
                <div className="space-y-1.5">
                  <span className="inline-block rounded border border-[#FF7135]/30 bg-[#FF7135]/10 px-2 py-0.5 text-xs font-medium text-[#FF804B]">
                    Yes — returning organizer
                  </span>
                  <p className="rounded-md border border-white/[0.08] bg-[#101114] p-3 text-sm leading-relaxed text-[#B9BAC1]">
                    {applicant.experienceDescription || 'No description provided.'}
                  </p>
                </div>
              ) : (
                <span className="text-[#B9BAC1]">No prior Srishti experience</span>
              )}
            </dd>
          </div>

          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-[#A0A2AC]">Submitted at</dt>
            <dd className="text-[#B9BAC1]">
              {formatAdminTimestamp(applicant.submittedAt)}
            </dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A0A2AC]">
            Update review status
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {REVIEW_ACTIONS.map(({ id, label }) => {
              const active = applicant.reviewStatus === id;
              return (
                <button
                  key={id}
                  type="button"
                  disabled={updating || active}
                  onClick={() => onChangeReviewStatus(applicant.id, id)}
                  className={cn(
                    'min-h-10 rounded-md border px-3.5 text-sm font-medium transition-colors disabled:cursor-not-allowed',
                    active
                      ? 'border-[#FF7135] bg-[#FF7135]/15 text-[#FF804B]'
                      : 'border-[#303136] bg-[#101114] text-[#B9BAC1] hover:border-white/25 hover:text-white disabled:opacity-50'
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
