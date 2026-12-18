import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  selectCommitteeById,
  selectCommitteeFromStore,
} from '../features/committees/committeeSlice';
import PageTransition from '../components/common/PageTransition';
import CommitteeDetails from '../components/committees/CommitteeDetails';
import NotFound from './NotFound';

export default function CommitteeDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const committee = useSelector(selectCommitteeFromStore(id));

  useEffect(() => {
    dispatch(selectCommitteeById(id));
  }, [id, dispatch]);

  if (!committee) {
    return (
      <NotFound
        title="Committee Not Found"
        message={`We could not find an organizing committee matching "${id}". Please choose one of the 22 official committees.`}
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
