import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LogOut, RefreshCw } from 'lucide-react';
import FestivalLettering from '../components/common/FestivalLettering';
import PageTransition from '../components/common/PageTransition';

const sections = [
  { path: '/admin', label: 'Applications', title: 'Applications' },
  { path: '/admin/committees', label: 'By committee', title: 'By committee' },
  { path: '/admin/recruitment', label: 'Recruitment', title: 'Recruitment' },
];

export default function AdminLayout({
  children, signedIn, username, onLogout, onRefresh, refreshing,
}) {
  const { pathname } = useLocation();
  const section = sections.find(item => item.path === pathname.replace(/\/$/, '')) || sections[0];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${signedIn ? section.title : 'Sign in'} | Srishti Admin`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { document.title = previousTitle; };
  }, [signedIn, section]);

  return (
    <div className="min-h-dvh bg-[#0B0C0E]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0C0E]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-2 px-3 min-[360px]:px-5 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <div className="flex h-16 items-center gap-3 lg:h-[72px]">
            <span className="sr-only">Srishti 2026</span>
            <FestivalLettering inline className="w-[120px] sm:w-[146px]" />
            <span className="border-l border-white/20 pl-3 text-sm font-medium text-zinc-300">Admin</span>
          </div>
          {signedIn && (
            <>
              <nav aria-label="Admin navigation" className="order-last flex w-full justify-between gap-1 border-t border-white/10 text-xs min-[360px]:text-[13px] sm:justify-center sm:gap-8 sm:text-sm lg:order-none lg:border-0">
                {sections.map(({ path, label }) => (
                  <NavLink key={path} to={path} end
                    className="relative inline-flex min-h-12 items-center border-b-2 border-transparent font-medium text-[#B9BAC1] transition-colors hover:text-white aria-[current=page]:border-[#FF7135] aria-[current=page]:text-[#FF804B]">
                    {label}
                  </NavLink>
                ))}
              </nav>
              <div className="flex min-w-0 items-center gap-4 justify-self-end">
                <span className="hidden max-w-36 truncate text-xs text-zinc-400 sm:block" title={username}>{username}</span>
                <button type="button" onClick={onLogout}
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-sm text-zinc-300 transition-colors hover:text-[#FF804B]">
                  <LogOut size={16} aria-hidden="true" /> Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <main className={signedIn ? 'mx-auto max-w-[1200px] px-4 py-5 sm:px-6 sm:py-10 lg:px-8' : 'flex min-h-[calc(90dvh-72px)] items-center justify-center'}>
        {signedIn && (
          <div className="mb-4 flex sm:mb-6 items-center justify-between gap-3">
            <h1 className="home-heading section-title">{section.title}</h1>
            <button type="button" onClick={onRefresh} disabled={refreshing} aria-label="Refresh data"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm text-[#B9BAC1] transition-colors hover:text-white disabled:opacity-60">
              <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} aria-hidden="true" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        )}
        <PageTransition key={section.path} className="w-full">{children}</PageTransition>
      </main>
    </div>
  );
}
