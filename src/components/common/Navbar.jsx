import { useEffect } from 'react';
import { Link, useLocation, useMatch, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  closeMobileMenu,
  selectMobileMenuOpen,
  toggleMobileMenu,
} from '../../features/ui/uiSlice';
import { cn } from '../../utils/cn';
import { resetFilters, setSelectedStatus } from '../../features/committees/committeeSlice';
import { SaintgitsLogo, SrishtiLogo } from './BrandLogos';
import Button from './Button';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', to: '/#overview', sectionId: 'overview' },
  { id: 'committees', label: 'Committees', to: '/committees' },
  { id: 'faq', label: 'FAQ', to: '/faq' },
];

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const detailsMatch = useMatch('/committees/:id');
  const applicationMatch = useMatch('/apply/:committeeId');
  const hideApply = detailsMatch || applicationMatch || location.pathname === '/success';
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const mobileMenuOpen = useSelector(selectMobileMenuOpen);

  const handleApply = () => {
    dispatch(resetFilters());
    dispatch(setSelectedStatus('open'));
    dispatch(closeMobileMenu());
  };

  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [location.pathname, location.hash, dispatch]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        dispatch(closeMobileMenu());
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen, dispatch]);

  const handleNavClick = (event, item) => {
    if (!item.sectionId) {
      dispatch(closeMobileMenu());
      return;
    }

    event.preventDefault();
    dispatch(closeMobileMenu());

    if (location.pathname === '/') {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        window.history.replaceState(null, '', `/#${item.sectionId}`);
      }
    } else {
      navigate(`/#${item.sectionId}`);
    }
  };

  const isNavItemActive = (item) => {
    if (item.id === 'committees') {
      return (
        location.pathname.startsWith('/committees') ||
        location.pathname.startsWith('/apply')
      );
    }
    if (item.id === 'faq') {
      return location.pathname === '/faq';
    }
    if (item.id === 'overview') {
      return (
        location.pathname === '/' &&
        (location.hash === '' || location.hash === '#overview')
      );
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0C0E]">
      <div className="mx-auto flex min-h-[76px] max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 rounded-md min-[375px]:gap-2.5 sm:gap-3.5"
          aria-label="SRISHTI 2026 Home"
        >
          <SaintgitsLogo />
          <span
            className="h-6 w-px shrink-0 bg-white/15"
            aria-hidden="true"
          />
          <SrishtiLogo />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item);
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={cn(
                  'nav-link relative rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150',
                  active
                    ? 'text-[#FF7135]'
                    : 'text-[#B9BAC1] hover:text-[#F6F6F4]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={cn('flex items-center gap-3', hideApply && 'lg:hidden')}>
          {!hideApply && (
            <Button to="/committees" onClick={handleApply} size="sm" className="hidden px-5 sm:inline-flex">
              Apply now <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          )}

          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#303136] bg-[#151619] text-[#F6F6F4] transition-colors hover:border-white/25 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="overflow-hidden border-t border-[#303136] bg-[#0B0C0E] backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-2 px-4 py-4 sm:px-6">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(item);
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      onClick={(e) => handleNavClick(e, item)}
                      className={cn(
                        'rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors',
                        active
                          ? 'bg-white/[0.06] text-[#F6F6F4]'
                          : 'text-[#B9BAC1] hover:bg-white/[0.04] hover:text-[#F6F6F4]'
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {!hideApply && (
                <Button
                  to="/committees"
                  className="mt-2 w-full justify-center"
                  onClick={handleApply}
                >
                  Apply now
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
