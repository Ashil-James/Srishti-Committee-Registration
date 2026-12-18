import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getCommitteeIcon } from '../../utils/committeeIcons';

export default function CommitteeCard({ committee, heading: Heading = 'h2' }) {
  const Icon = getCommitteeIcon(committee.icon);
  const open = committee.status === 'open';
  const details = `/committees/${committee.id}`;

  return (
    <article className="committee-card group relative flex flex-col rounded-lg border border-[#303136] bg-[#141517] px-5 pt-5 transition-[transform,border-color] duration-200 hover:border-[#FF7135]/60 focus-within:border-[#FF7135]">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#FF7135]/10 text-[#FF804B]">
          <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <Heading className="text-[17px] font-bold leading-snug tracking-tight">
          <Link to={details} className="after:absolute after:inset-0 after:rounded-lg transition-colors group-hover:text-[#FF804B]">
            {committee.name}
          </Link>
        </Heading>
      </div>
      <p className="mb-4 mt-3 flex-1 text-sm leading-relaxed text-[#B9BAC1]">{committee.shortDescription}</p>
      <div className="flex items-center justify-between border-t border-white/10 py-1">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B9BAC1]">
          <span className={open ? 'h-1.5 w-1.5 rounded-full bg-[#72DAA5]' : 'h-1.5 w-1.5 rounded-full bg-zinc-500'} />
          {open ? 'Open' : 'Closed'}
        </span>
        {open ? (
          <Link to={`/apply/${committee.id}`} aria-label={`Apply for ${committee.name}`}
            className="relative inline-flex min-h-11 items-center gap-2 pl-3 text-sm font-semibold text-[#FF804B] hover:text-[#FFAA7F]">
            Apply now <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex min-h-11 items-center gap-2 text-sm">View details <ArrowUpRight size={16} aria-hidden="true" /></span>
        )}
      </div>
    </article>
  );
}
