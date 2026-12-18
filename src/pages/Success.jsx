import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { selectApplicationState } from '../features/applications/applicationSlice';
import PageTransition from '../components/common/PageTransition';
import Button from '../components/common/Button';

function ReferenceId({ value }) {
  const [feedback, setFeedback] = useState('');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(String(value));
      setFeedback('Copied');
    } catch {
      setFeedback('Select the ID to copy it manually.');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(''), 2500);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 sm:justify-end">
      <span className="select-all font-mono text-sm">{value}</span>
      <button
        type="button"
        onClick={copyReference}
        aria-label="Copy reference ID"
        title="Copy reference ID"
        className="-my-2 -mr-2 inline-flex h-9 w-9 items-center justify-center rounded-md text-[#B9BAC1] transition-colors hover:bg-white/5 hover:text-[#FF804B]"
      >
        {feedback === 'Copied' ? <Check size={16} className="text-[#72DAA5]" /> : <Copy size={15} />}
      </button>
      <span role="status" className={feedback === 'Copied' ? 'sr-only' : 'w-full text-xs text-[#B9BAC1] empty:hidden'}>
        {feedback}
      </span>
    </div>
  );
}

export default function Success() {
  const { success, submissionResponse } = useSelector(selectApplicationState);
  const heading = useRef(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  if (!success || !submissionResponse) {
    return <Navigate to="/committees" replace />;
  }

  const { mode, committeeName, applicantName, referenceId, submittedAt } = submissionResponse;
  const demo = mode === 'mock';
  const time = submittedAt ? new Date(submittedAt) : null;
  const details = [
    ['Committee', committeeName],
    ['Applicant', applicantName],
    ['Reference ID', referenceId && <ReferenceId value={referenceId} />],
    [demo ? 'Previewed at' : 'Submitted at', time && Number.isFinite(time.getTime()) && (
      <time dateTime={time.toISOString()}>
        {time.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
      </time>
    )],
  ];

  return (
    <PageTransition>
      <section className="mx-auto max-w-[640px] px-5 py-10 sm:px-8 sm:py-14" aria-labelledby="confirmation">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.22 }}
            className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#FF7135]/10 text-[#FF804B]"
          >
            <Check size={30} strokeWidth={2.3} aria-hidden="true" />
          </motion.div>
          <h1 id="confirmation" ref={heading} tabIndex={-1} className="section-title mt-5 outline-none">
            {demo ? 'Demo complete' : 'Application received'}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#B9BAC1]">
            {demo
              ? 'This was a practice submission. Your application was not saved or sent to the committee.'
              : 'The committee will review your application and contact you by email or phone if you’re shortlisted.'}
          </p>
        </div>

        <dl className="my-7 divide-y divide-white/[0.08] border-y border-[#303136] text-sm sm:my-8">
          {details.map(([label, value]) => value ? (
            <div key={label} className="grid gap-1.5 py-3.5 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-5">
              <dt className="text-[#A0A2AC]">{label}</dt>
              <dd className="min-w-0 font-medium leading-relaxed [overflow-wrap:anywhere] sm:text-right">{value}</dd>
            </div>
          ) : null)}
        </dl>

        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-7">
          <Button to="/" size="lg" className="w-full sm:w-auto">Back to home</Button>
          <Link to="/committees" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#B9BAC1] transition-colors hover:text-white">
            Browse committees <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
