import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { resetFilters, selectCommitteesState } from '../../features/committees/committeeSlice';
import { selectSiteState } from '../../features/site/siteSlice';
import Button from '../common/Button';
import FestivalArt, { Tagline } from './FestivalArt';
import FestivalTitle from './FestivalTitle';

export default function Hero() {
  const dispatch = useDispatch();
  const { items: committees, loading, initialized, error } = useSelector(selectCommitteesState);
  const { config: siteConfig, loading: siteLoading } = useSelector(selectSiteState);
  const openCount = committees.filter(team => team.status === 'open').length;

  let statusDotClass = 'h-2 w-2 rounded-full bg-zinc-500';
  let statusText = 'Applications closed';

  if (loading && !initialized) {
    statusDotClass = 'h-2 w-2 animate-pulse rounded-full bg-zinc-500';
    statusText = 'Checking applications...';
  } else if (error && !committees.length) {
    statusDotClass = 'h-2 w-2 rounded-full bg-red-400';
    statusText = 'Unable to load committee status';
  } else if (openCount > 0) {
    statusDotClass = 'h-2 w-2 rounded-full bg-[#72DAA5]';
    statusText = `Applications open · ${openCount} ${openCount === 1 ? 'team' : 'teams'}`;
  }

  return (
    <section id="overview" className="scroll-mt-24 bg-[#0B0C0E]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-5 px-5 py-8 sm:px-6 md:grid-cols-[46%_1fr] md:gap-8 md:py-12 lg:px-8">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[.1em] text-zinc-300">
            <span className={statusDotClass} />
            {statusText}
          </p>
          <FestivalTitle />
          <Tagline className="mt-4 flex max-w-[490px] text-[clamp(10px,3.3vw,15px)] md:hidden" />
          {siteConfig?.heroSubtitle ? (
            <p className="mt-5 max-w-[460px] text-base leading-relaxed text-[#B9BAC1] lg:text-[17px]">
              {siteConfig.heroSubtitle}
            </p>
          ) : siteLoading ? (
            <div className="mt-5 h-12 max-w-[420px] animate-pulse rounded bg-white/5" aria-hidden="true" />
          ) : null}
          <Button to="/committees" onClick={() => dispatch(resetFilters())} size="lg" className="mt-6">
            Browse committees <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </div>
        <FestivalArt />
      </div>
    </section>
  );
}
