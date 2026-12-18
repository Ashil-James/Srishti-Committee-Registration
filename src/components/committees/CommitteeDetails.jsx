import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { resetFilters, setSelectedStatus } from '../../features/committees/committeeSlice';
import { getCommitteeIcon } from '../../utils/committeeIcons';
import Button from '../common/Button';

export default function CommitteeDetails({ committee }) {
  const dispatch = useDispatch();
  const Icon = getCommitteeIcon(committee.icon);
  const isOpen = committee.status === 'open';

  function browseOpenTeams() {
    dispatch(resetFilters());
    dispatch(setSelectedStatus('open'));
  }

  return (
    <article>
      <Link to="/committees" className="group inline-flex min-h-11 items-center gap-2 text-sm text-[#B9BAC1] transition-colors hover:text-white">
        <ArrowLeft size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-x-0.5" />
        Back to committees
      </Link>

      <div className="mt-5 grid gap-6 border-b border-[#303136] pb-8 md:mt-8 md:grid-cols-[2fr_1fr] md:gap-12 md:pb-10">
        <div>
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#FF7135]/10 text-[#FF804B] sm:h-14 sm:w-14">
              <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <p className="mb-1.5 text-xs leading-relaxed text-[#A0A2AC] sm:text-sm">
                {committee.categories.join('  ·  ')}
              </p>
              <h1 className="section-title text-balance">{committee.name}</h1>
            </div>
          </div>
          <p className="mt-5 max-w-[68ch] text-[15px] leading-7 text-[#B9BAC1]">
            {committee.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 md:justify-center">
          <p className="flex items-center gap-2 text-sm font-medium">
            <span className={isOpen ? 'h-2 w-2 rounded-full bg-[#72DAA5]' : 'h-2 w-2 rounded-full bg-zinc-500'} />
            {isOpen ? 'Open for applications' : 'Applications closed'}
          </p>
          <Button
            to={isOpen ? `/apply/${committee.id}` : '/committees'}
            onClick={isOpen ? undefined : browseOpenTeams}
            variant={isOpen ? 'primary' : 'outline'}
            size="lg"
            className="sm:self-start"
          >
            {isOpen ? 'Apply now' : 'View open committees'}
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="grid gap-8 pt-8 md:grid-cols-[2fr_1fr] md:gap-12 md:pt-10">
        <section>
          <h2 className="text-lg font-bold tracking-tight">What you’ll work on</h2>
          <ul className="mt-3 divide-y divide-white/[0.08]">
            {committee.responsibilities.map((item, index) => (
              <li key={item} className="flex items-baseline gap-4 py-3 text-sm leading-6 text-[#B9BAC1]">
                <span aria-hidden="true" className="font-mono text-xs text-[#FF804B]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-bold tracking-tight">Helpful skills</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {committee.skills.map((skill) => (
              <li key={skill} className="rounded-md border border-[#303136] bg-[#141517] px-3 py-1.5 text-[13px] text-zinc-300">
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
