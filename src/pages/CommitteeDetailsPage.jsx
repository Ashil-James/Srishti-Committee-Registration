import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  loadCommitteeById,
  loadCommittees,
  selectAllCommittees,
  selectCommitteeById,
  selectCommitteeFromStore,
  selectCommitteesState,
} from '../features/committees/committeeSlice';
import PageTransition from '../components/common/PageTransition';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import CommitteeDetails from '../components/committees/CommitteeDetails';
import NotFound from './NotFound';

export default function CommitteeDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const committees = useSelector(selectAllCommittees);
  const committee = useSelector(selectCommitteeFromStore(id));
  const { loading, detailLoading, error, detailError, initialized } =
    useSelector(selectCommitteesState);

  const wasInitializedOnMount = useRef(initialized);
  const prevId = useRef(id);

  useEffect(() => {
    dispatch(selectCommitteeById(id));
    const idChanged = prevId.current !== id;
    prevId.current = id;

    if (wasInitializedOnMount.current || (idChanged && initialized)) {
      dispatch(loadCommitteeById(id));
    }
  }, [id, initialized, dispatch]);

  if (!committee && (loading || detailLoading || !initialized)) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-[1200px] px-5 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8">
          <LoadingSpinner label="Loading committee details..." />
        </section>
      </PageTransition>
    );
  }

  const activeError = error || detailError;
  if (!committee && activeError) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8">
          <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
            <span>{activeError}</span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => dispatch(error ? loadCommittees() : loadCommitteeById(id))}
            >
              Retry
            </Button>
          </div>
        </section>
      </PageTransition>
    );
  }

  if (!committee) {
    const countLabel =
      committees.length > 0
        ? `one of the ${committees.length} official committees`
        : 'one of the official committees';

    return (
      <NotFound
        title="Committee Not Found"
        message={`We could not find an organizing committee matching "${id}". Please choose ${countLabel}.`}
      />
    );
  }

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1200px] px-5 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8">
        <CommitteeDetails committee={committee} />
      </section>
    </PageTransition>
  );
}
