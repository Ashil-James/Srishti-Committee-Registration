import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Users } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../lib/supabase';
import {
  clearAdminAuthError,
  clearAdminSession,
  loadAdminApplications,
  loginAdminThunk,
  logoutAdminThunk,
  selectAdminState,
  selectApplicationsByCommittee,
  toggleCommitteeStatusThunk,
  updateApplicationStatusThunk,
  verifyAdminSession,
} from '../features/admin/adminSlice';
import {
  loadCommittees,
  selectCommitteesState,
} from '../features/committees/committeeSlice';
import AdminLayout from '../layouts/AdminLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import AdminLoginForm from '../components/admin/AdminLoginForm';
import RecentRegistrationsPanel from '../components/admin/RecentRegistrationsPanel';
import CommitteeRegistrationsPanel from '../components/admin/CommitteeRegistrationsPanel';
import ManageCommitteesPanel from '../components/admin/ManageCommitteesPanel';
import ApplicantDetailModal from '../components/admin/ApplicantDetailModal';

export default function Admin() {
  const dispatch = useDispatch();
  const {
    authChecking,
    authenticated,
    admin,
    authLoading,
    authError,
    applications,
    applicationsLoading,
    applicationsLoaded,
    applicationsError,
    updatingCommitteeIds,
    updatingApplicationIds,
  } = useSelector(selectAdminState);
  const applicationsByCommittee = useSelector(selectApplicationsByCommittee);
  const {
    items: committees,
    loading: committeesLoading,
    error: committeesError,
  } = useSelector(selectCommitteesState);

  const navigate = useNavigate();
  const { '*': path = '' } = useParams();
  const section = path.replace(/\/$/, '');
  const [selectedCommitteeId, setSelectedCommitteeId] = useState('');
  const [selectedApplicantId, setSelectedApplicantId] = useState(null);
  const hasCommitteesRef = useRef(committees.length > 0);
  hasCommitteesRef.current = committees.length > 0;

  useEffect(() => {
    dispatch(verifyAdminSession());
  }, [dispatch]);

  useEffect(() => {
    if (!supabase) return undefined;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        dispatch(clearAdminSession());
      } else if (event === 'TOKEN_REFRESHED') {
        dispatch(verifyAdminSession({ silent: true }));
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [dispatch]);

  useEffect(() => {
    if (!authenticated) return;
    dispatch(loadAdminApplications());
    dispatch(loadCommittees({ silent: hasCommitteesRef.current }));
  }, [authenticated, dispatch]);

  const committeeMap = useMemo(() => {
    const map = {};
    for (const committee of committees) {
      map[committee.id] = committee;
    }
    return map;
  }, [committees]);

  const selectedApplicant = useMemo(
    () => applications.find((item) => item.id === selectedApplicantId) || null,
    [applications, selectedApplicantId]
  );

  async function handleLogin(credentials) {
    dispatch(clearAdminAuthError());
    try {
      const result = await dispatch(loginAdminThunk(credentials)).unwrap();
      toast.success(`Signed in as ${result.admin?.username || 'Admin'}`);
    } catch {
      // Error is displayed inline inside AdminLoginForm.
    }
  }

  async function handleLogout() {
    try {
      await dispatch(logoutAdminThunk()).unwrap();
      setSelectedApplicantId(null);
      setSelectedCommitteeId('');
      navigate('/admin', { replace: true });
      toast.success('Signed out of admin portal');
    } catch (errorMessage) {
      toast.error(errorMessage || 'Unable to sign out right now.');
    }
  }

  async function handleRefresh() {
    try {
      await Promise.all([
        dispatch(loadAdminApplications()).unwrap(),
        dispatch(loadCommittees({ silent: true })).unwrap(),
      ]);
      toast.success('Dashboard data refreshed');
    } catch (errorMessage) {
      toast.error(errorMessage || 'Failed to refresh dashboard data.');
    }
  }

  async function handleToggleCommitteeStatus(committeeId, nextStatus) {
    try {
      const updated = await dispatch(
        toggleCommitteeStatusThunk({ committeeId, status: nextStatus })
      ).unwrap();
      toast.success(
        `${updated.name} is now ${updated.status === 'open' ? 'open' : 'closed'}`
      );
    } catch (errorMessage) {
      toast.error(errorMessage || 'Could not update committee status.');
    }
  }

  async function handleChangeReviewStatus(applicationId, reviewStatus) {
    try {
      await dispatch(
        updateApplicationStatusThunk({ applicationId, reviewStatus })
      ).unwrap();
      toast.success(`Application marked as ${reviewStatus}`);
    } catch (errorMessage) {
      toast.error(errorMessage || 'Could not update application review status.');
    }
  }

  function handleViewCommitteePeople(committeeId) {
    setSelectedCommitteeId(committeeId);
    navigate('/admin/committees');
  }

  if (authChecking || !authenticated) {
    return (
      <AdminLayout>
        {authChecking ? (
          <LoadingSpinner label="Checking session..." />
        ) : (
          <AdminLoginForm loading={authLoading} error={authError} onSubmitCredentials={handleLogin} />
        )}
      </AdminLayout>
    );
  }

  if (!['', 'committees', 'recruitment'].includes(section)) {
    return <Navigate to="/admin" replace />;
  }

  const initialDataLoading =
    (applicationsLoading && !applicationsLoaded) ||
    (committeesLoading && committees.length === 0);

  return (
    <>
      <AdminLayout
        signedIn
        username={admin?.username}
        refreshing={applicationsLoading || committeesLoading}
        onRefresh={handleRefresh}
        onLogout={handleLogout}
      >
        {initialDataLoading ? (
          <LoadingSpinner label="Loading registrations and committees..." />
        ) : applicationsError && !applications.length ? (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded-lg border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <Users size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{applicationsError}</span>
            </div>
            <Button variant="secondary" size="sm" onClick={handleRefresh}>
              Retry
            </Button>
          </div>
        ) : committeesError && !committees.length ? (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded-lg border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center"
          >
            <span>{committeesError}</span>
            <Button variant="secondary" size="sm" onClick={handleRefresh}>
              Retry
            </Button>
          </div>
        ) : (
          <>
            {section === '' && (
              <RecentRegistrationsPanel
                applications={applications}
                committees={committees}
                committeeMap={committeeMap}
                updatingApplicationIds={updatingApplicationIds}
                onSelectApplicant={(app) => setSelectedApplicantId(app.id)}
                onChangeReviewStatus={handleChangeReviewStatus}
              />
            )}

            {section === 'committees' && (
              <CommitteeRegistrationsPanel
                committees={committees}
                committeeMap={committeeMap}
                applicationsByCommittee={applicationsByCommittee}
                selectedCommitteeId={selectedCommitteeId}
                onSelectCommitteeId={setSelectedCommitteeId}
                updatingCommitteeIds={updatingCommitteeIds}
                updatingApplicationIds={updatingApplicationIds}
                onToggleCommitteeStatus={handleToggleCommitteeStatus}
                onSelectApplicant={(app) => setSelectedApplicantId(app.id)}
                onChangeReviewStatus={handleChangeReviewStatus}
              />
            )}

            {section === 'recruitment' && (
              <ManageCommitteesPanel
                committees={committees}
                applicationsByCommittee={applicationsByCommittee}
                updatingCommitteeIds={updatingCommitteeIds}
                onToggleCommitteeStatus={handleToggleCommitteeStatus}
                onViewCommitteePeople={handleViewCommitteePeople}
              />
            )}
          </>
        )}
      </AdminLayout>

      <ApplicantDetailModal
        applicant={selectedApplicant}
        committeeName={
          selectedApplicant
            ? committeeMap[selectedApplicant.committeeId]?.name ||
              selectedApplicant.committeeId
            : ''
        }
        updating={
          selectedApplicant
            ? Boolean(updatingApplicationIds[selectedApplicant.id])
            : false
        }
        onClose={() => setSelectedApplicantId(null)}
        onChangeReviewStatus={handleChangeReviewStatus}
      />
    </>
  );
}
