import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Clock,
  FolderKanban,
  LogOut,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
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
import { cn } from '../utils/cn';
import PageTransition from '../components/common/PageTransition';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import AdminLoginForm from '../components/admin/AdminLoginForm';
import RecentRegistrationsPanel from '../components/admin/RecentRegistrationsPanel';
import CommitteeRegistrationsPanel from '../components/admin/CommitteeRegistrationsPanel';
import ManageCommitteesPanel from '../components/admin/ManageCommitteesPanel';
import ApplicantDetailModal from '../components/admin/ApplicantDetailModal';
import { formatJwtExpiry } from '../utils/adminFormat';

const DASHBOARD_TABS = [
  { id: 'recent', label: 'Recent registrations', icon: Clock },
  { id: 'by-committee', label: 'Committee-wise people', icon: FolderKanban },
  { id: 'manage-committees', label: 'Open & close committees', icon: SlidersHorizontal },
];

export default function Admin() {
  const dispatch = useDispatch();
  const {
    authChecking,
    authenticated,
    admin,
    jwtClaims,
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

  const [activeTab, setActiveTab] = useState('recent');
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

  const metrics = useMemo(() => {
    const openCommittees = committees.filter((c) => c.status === 'open').length;
    const pendingCount = applications.filter(
      (a) => (a.reviewStatus || 'pending') === 'pending'
    ).length;
    const shortlistedCount = applications.filter(
      (a) => a.reviewStatus === 'shortlisted'
    ).length;

    return [
      {
        label: 'Total registrations',
        value: applications.length,
        subtext: `${pendingCount} pending review`,
      },
      {
        label: 'Shortlisted',
        value: shortlistedCount,
        subtext:
          applications.length > 0
            ? `${Math.round((shortlistedCount / applications.length) * 100)}% of applicants`
            : 'No applications yet',
      },
      {
        label: 'Open committees',
        value: `${openCommittees} / ${committees.length}`,
        subtext: `${committees.length - openCommittees} closed`,
      },
      {
        label: 'Active teams with entries',
        value: Object.keys(applicationsByCommittee).length,
        subtext: `Across ${committees.length} committees`,
      },
    ];
  }, [applications, applicationsByCommittee, committees]);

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
    setActiveTab('by-committee');
  }

  if (authChecking) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8">
          <LoadingSpinner label="Verifying admin JWT session..." />
        </section>
      </PageTransition>
    );
  }

  if (!authenticated) {
    return (
      <PageTransition>
        <AdminLoginForm
          loading={authLoading}
          error={authError}
          onSubmitCredentials={handleLogin}
        />
      </PageTransition>
    );
  }

  const jwtExpiryLabel = formatJwtExpiry(jwtClaims?.exp);
  const initialDataLoading =
    (applicationsLoading && !applicationsLoaded) ||
    (committeesLoading && committees.length === 0);

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1200px] px-5 py-8 sm:px-6 sm:py-10 lg:px-8">
        <header className="flex flex-col gap-5 border-b border-[#303136] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#72DAA5]/30 bg-[#72DAA5]/10 px-2.5 py-0.5 text-xs font-medium text-[#72DAA5]">
                <ShieldCheck size={13} aria-hidden="true" />
                JWT Authenticated
              </span>
              {admin?.username && (
                <span className="font-mono text-xs text-[#B9BAC1]">
                  {admin.username}
                </span>
              )}
              {jwtExpiryLabel && (
                <span className="text-xs text-[#A0A2AC]">
                  · Session valid until {jwtExpiryLabel}
                </span>
              )}
            </div>

            <h1 className="section-title mt-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="ml-1 h-[.78em] w-3 shrink-0 -skew-x-[22deg] border-x-4 border-[#FF7135]"
              />
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#B9BAC1]">
              Monitor recent registrations, inspect applicant details committee-wise, and open or close recruitment for any committee.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              loading={applicationsLoading}
              onClick={handleRefresh}
            >
              {!applicationsLoading && <RefreshCw size={14} aria-hidden="true" />}
              Refresh
            </Button>

            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut size={14} aria-hidden="true" />
              Sign out
            </Button>
          </div>
        </header>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[#303136] bg-[#151619] p-4"
            >
              <p className="text-xs font-medium text-[#A0A2AC]">{metric.label}</p>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#F6F6F4]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#B9BAC1]">{metric.subtext}</p>
            </div>
          ))}
        </div>

        <nav
          aria-label="Admin dashboard sections"
          className="mt-6 flex gap-5 overflow-x-auto border-b border-[#303136] sm:gap-8"
        >
          {DASHBOARD_TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setActiveTab(id)}
                className={cn(
                  '-mb-px inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap border-b-2 text-sm font-medium transition-colors',
                  active
                    ? 'border-[#FF7135] text-[#FF7135]'
                    : 'border-transparent text-[#B9BAC1] hover:text-white'
                )}
              >
                <Icon size={16} aria-hidden="true" />
                {label}
                {id === 'recent' && (
                  <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-xs tabular-nums">
                    {applications.length}
                  </span>
                )}
                {id === 'manage-committees' && (
                  <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-xs tabular-nums">
                    {committees.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-6">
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
              {activeTab === 'recent' && (
                <RecentRegistrationsPanel
                  applications={applications}
                  committees={committees}
                  committeeMap={committeeMap}
                  updatingApplicationIds={updatingApplicationIds}
                  onSelectApplicant={(app) => setSelectedApplicantId(app.id)}
                  onChangeReviewStatus={handleChangeReviewStatus}
                />
              )}

              {activeTab === 'by-committee' && (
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

              {activeTab === 'manage-committees' && (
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
        </div>
      </section>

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
    </PageTransition>
  );
}
