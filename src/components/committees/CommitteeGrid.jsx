import EmptyState from '../common/EmptyState';
import CommitteeCard from './CommitteeCard';

export default function CommitteeGrid({ committees, onResetFilters }) {
  if (!committees.length) {
    return <EmptyState description="Try a different search or reset the filters to see all committees." actionLabel="Show all committees" onAction={onResetFilters} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {committees.map((committee) => (
        <CommitteeCard key={committee.id} committee={committee} />
      ))}
    </div>
  );
}
