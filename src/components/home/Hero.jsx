import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { resetFilters, selectAllCommittees } from '../../features/committees/committeeSlice';
import Button from '../common/Button';
import FestivalArt from './FestivalArt';
import FestivalTitle from './FestivalTitle';

export default function Hero() {
  const dispatch = useDispatch();
  const committees = useSelector(selectAllCommittees);
  const openCount = committees.filter(team => team.status === 'open').length;

  return (
    <section id="overview" className="scroll-mt-24 bg-[#0B0C0E]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-5 px-5 py-8 sm:px-6 md:grid-cols-[46%_1fr] md:gap-8 md:py-12 lg:px-8">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[.1em] text-zinc-300">
            <span className={openCount ? 'h-2 w-2 rounded-full bg-[#72DAA5]' : 'h-2 w-2 rounded-full bg-zinc-500'} />
            {openCount ? `Applications open · ${openCount} ${openCount === 1 ? 'team' : 'teams'}` : 'Applications closed'}
          </p>
          <FestivalTitle />
          <p className="mt-5 max-w-[460px] text-base leading-relaxed text-[#B9BAC1] lg:text-[17px]">
            Join the student teams behind the 12th National Technical Fest at Saintgits College of Engineering.
          </p>
          <Button to="/committees" onClick={() => dispatch(resetFilters())} size="lg" className="mt-6">
            Browse committees <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </div>
        <FestivalArt />
      </div>
    </section>
  );
}
