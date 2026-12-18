import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, ArrowRightLeft } from 'lucide-react';
import {
  resetFilters,
  setSelectedStatus,
  selectCommitteeById,
  selectCommitteeFromStore,
} from '../features/committees/committeeSlice';
import { resetApplicationState } from '../features/applications/applicationSlice';
import { getCommitteeIcon } from '../utils/committeeIcons';
import PageTransition from '../components/common/PageTransition';
import Button from '../components/common/Button';
import ApplicationForm from '../components/application/ApplicationForm';
import NotFound from './NotFound';

export default function Apply() {
  const { committeeId } = useParams();
  const dispatch = useDispatch();
  const committee = useSelector(selectCommitteeFromStore(committeeId));

  useEffect(() => {
    dispatch(selectCommitteeById(committeeId));
    dispatch(resetApplicationState());
  }, [committeeId, dispatch]);

  if (!committee) {
    return (
      <NotFound
        title="Committee not found"
        message={`No committee matches "${committeeId}". Please select a valid committee before applying.`}
      />
    );
  }

  const Icon = getCommitteeIcon(committee.icon);
  const isOpen = committee.status === 'open';

  return (
    <PageTransition>
      <section className="mx-auto max-w-[824px] px-5 pb-12 pt-4 sm:px-8 sm:pb-16 sm:pt-7">
        <Link to={`/committees/${committee.id}`}
          className="group inline-flex min-h-11 items-center gap-2 text-sm text-[#B9BAC1] transition-colors hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-x-0.5" />
          Back to details
        </Link>

        <div className="mb-6 mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-b border-[#303136] pb-4 sm:mb-7 sm:mt-6 sm:pb-7">
          <div className="flex min-w-0 flex-1 items-center gap-4 max-sm:basis-full">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#FF7135]/10 text-[#FF804B] sm:h-14 sm:w-14">
              <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <p className="mb-1 text-sm text-[#A0A2AC]">{isOpen ? 'Applying for' : 'Applications closed'}</p>
              <h1 className="section-title text-balance">{committee.name}</h1>
            </div>
          </div>
          {isOpen && (
            <Link to="/committees" className="inline-flex min-h-11 items-center gap-2 text-sm text-[#B9BAC1] transition-colors hover:text-[#FF804B] max-sm:ml-16">
              <ArrowRightLeft size={15} aria-hidden="true" />
              Change committee
            </Link>
          )}
        </div>

        {isOpen ? (
          <ApplicationForm committee={committee} />
        ) : (
          <Button to="/committees" size="lg" onClick={() => {
            dispatch(resetFilters());
            dispatch(setSelectedStatus('open'));
          }}>
            View open committees
          </Button>
        )}
      </section>
    </PageTransition>
  );
}
