import { useEffect, useRef } from 'react';
import { Link, useLocation, useMatch } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { closeMobileMenu, selectMobileMenuOpen, toggleMobileMenu } from '../../features/ui/uiSlice';
import { resetFilters, setSelectedStatus } from '../../features/committees/committeeSlice';
import { selectSiteConfig } from '../../features/site/siteSlice';
import { cn } from '../../utils/cn';
import BrandLogos from './BrandLogos';
import Button from './Button';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Committees', to: '/committees' },
  { label: 'FAQ', to: '/faq' },
];

export default function Navbar() {
  const { pathname, key } = useLocation();
  const details = useMatch('/committees/:id');
  const application = useMatch('/apply/:committeeId');
  const showApply =
    !details &&
    !application &&
    pathname !== '/success' &&
    pathname !== '/admin';
  const activePath = details || application ? '/committees' : pathname;
  const dispatch = useDispatch();
  const open = useSelector(selectMobileMenuOpen);
  const siteConfig = useSelector(selectSiteConfig);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [key, dispatch]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => dispatch(closeMobileMenu());
    const outside = event => {
      if (!header.current?.contains(event.target)) close();
    };
    const escape = event => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open, dispatch]);

  function handleLink(event, to) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    dispatch(closeMobileMenu());
    if (pathname === to) {
      event.preventDefault();
      window.scrollTo({ top: 0 });
      if (open) toggle.current?.focus();
    }
  }

  function handleApply(event) {
    handleLink(event, '/committees');
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    dispatch(resetFilters());
    dispatch(setSelectedStatus('open'));
  }

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0C0E]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-6 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          to="/"
          onClick={event => handleLink(event, '/')}
          aria-label={siteConfig?.brandName ? `${siteConfig.brandName} home` : 'Home'}
          className="flex min-h-11 items-center gap-3 rounded-sm sm:gap-4 lg:justify-self-start"
        >
          <BrandLogos />
        </Link>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => dispatch(toggleMobileMenu())}
          className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-md text-zinc-200 transition-colors hover:bg-white/5 aria-expanded:text-[#FF804B] lg:hidden"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>

        <nav id="site-navigation" aria-label="Main navigation"
          className={cn(
            'absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-white/10 bg-[#101114] px-5 py-3 shadow-xl sm:px-6',
            'lg:static lg:contents',
            open ? 'nav-open block' : 'hidden'
          )}>
          <div className="mx-auto flex max-w-xl flex-col lg:flex-row lg:items-center lg:gap-8">
            {links.map(({ label, to }) => (
              <Link key={to} to={to}
                onClick={event => handleLink(event, to)}
                aria-current={activePath === to ? 'page' : undefined}
                className="nav-link relative flex min-h-12 items-center text-sm font-medium text-[#B9BAC1] transition-colors hover:text-white aria-[current=page]:text-[#FF804B] lg:min-h-11">
                {label}
              </Link>
            ))}
          </div>
          {showApply && (
            <Button to="/committees" size="sm" onClick={handleApply}
              className="mx-auto mb-2 mt-3 flex h-11 w-full max-w-xl gap-2 lg:m-0 lg:h-10 lg:w-auto lg:justify-self-end lg:px-4">
              Apply now <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
