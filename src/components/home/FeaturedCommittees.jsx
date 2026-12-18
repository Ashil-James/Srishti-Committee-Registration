import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  loadCommittees,
  resetFilters,
  selectAllCommittees,
  selectCommitteesState,
  selectFeaturedCommittees,
} from '../../features/committees/committeeSlice';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import CommitteeCard from '../committees/CommitteeCard';

export default function FeaturedCommittees() {
  const dispatch = useDispatch();
  const committees = useSelector(selectAllCommittees);
  const { loading, error } = useSelector(selectCommitteesState);
  const featured = useSelector(selectFeaturedCommittees)
    .filter(team => team.status === 'open')
    .slice(0, 3);

  if (loading && !committees.length) {
    return (
      <section id="featured-committees" className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="border-t border-[#303136] py-8 sm:py-12">
          <LoadingSpinner label="Loading featured committees..." />
        </div>
      </section>
    );
  }

  if (error && !committees.length) {
    return (
      <section id="featured-committees" className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="border-t border-[#303136] py-8 sm:py-12">
          <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
            <span>{error}</span>
            <Button variant="secondary" size="sm" onClick={() => dispatch(loadCommittees())}>
              Retry
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (!featured.length) return null;

  return (
    <section id="featured-committees" className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <div className="grid items-center gap-y-4 border-t border-[#303136] py-8 sm:grid-cols-[1fr_auto] sm:gap-y-6 sm:py-12">
        <h2 className="home-heading section-title">Featured committees</h2>
        <div className="grid gap-4 sm:col-span-2 sm:row-start-2 lg:grid-cols-3">
          {featured.map(committee => (
            <CommitteeCard key={committee.id} committee={committee} heading="h3" />
          ))}
        </div>
        <Link to="/committees" onClick={() => dispatch(resetFilters())}
          className="home-link justify-self-center sm:col-start-2 sm:row-start-1">
          View all {committees.length} committees <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
