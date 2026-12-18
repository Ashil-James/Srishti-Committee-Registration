import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadCommittees,
  resetFilters,
  selectCommitteeCategories,
  selectCommitteesState,
  selectFilteredCommittees,
  selectMatchingCommittees,
  setSearchQuery,
  setSelectedCategory,
  setSelectedStatus,
} from '../features/committees/committeeSlice';
import PageTransition from '../components/common/PageTransition';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import CommitteeSearch from '../components/committees/CommitteeSearch';
import CommitteeFilters from '../components/committees/CommitteeFilters';
import CommitteeGrid from '../components/committees/CommitteeGrid';

export default function Committees() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCommitteeCategories);
  const matches = useSelector(selectMatchingCommittees);
  const filteredCommittees = useSelector(selectFilteredCommittees);
  const {
    items: committees,
    searchQuery,
    selectedCategory,
    selectedStatus,
    loading,
    initialized,
    error,
  } = useSelector(selectCommitteesState);

  const shouldRefreshOnMount = useRef(initialized);
  const hasItemsRef = useRef(committees.length > 0);

  useEffect(() => {
    if (shouldRefreshOnMount.current) {
      dispatch(loadCommittees({ silent: hasItemsRef.current }));
    }
  }, [dispatch]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'all';

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1200px] px-5 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h1 className="section-title flex items-center gap-3">
            <span aria-hidden="true" className="ml-1 h-[.78em] w-3 shrink-0 -skew-x-[22deg] border-x-4 border-[#FF7135]" />
            Organizing committees
          </h1>
          <div className="md:w-[42%] md:max-w-sm">
            <CommitteeSearch
              value={searchQuery}
              onChange={(value) => dispatch(setSearchQuery(value))}
            />
          </div>
        </div>

        <div className="mt-3 md:mt-6">
          <CommitteeFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => dispatch(setSelectedCategory(cat))}
            selectedStatus={selectedStatus}
            onSelectStatus={(status) => dispatch(setSelectedStatus(status))}
            matches={matches}
            hasActiveFilters={hasActiveFilters}
            onReset={() => dispatch(resetFilters())}
          />
        </div>

        <p role="status" className="sr-only">
          {filteredCommittees.length} {filteredCommittees.length === 1 ? 'committee' : 'committees'} shown
        </p>
        <div className="mt-5 sm:mt-6">
          {loading ? (
            <LoadingSpinner label="Loading organizing committees..." />
          ) : error && !committees.length ? (
            <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
              <span>{error}</span>
              <Button variant="secondary" size="sm" onClick={() => dispatch(loadCommittees())}>
                Retry
              </Button>
            </div>
          ) : (
            <CommitteeGrid
              committees={filteredCommittees}
              onResetFilters={() => dispatch(resetFilters())}
            />
          )}
        </div>
      </section>
    </PageTransition>
  );
}
