import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, SITE_INFO, SOCIAL_LINKS } from '../../data/siteConfig';
import { SaintgitsLogo, SrishtiLogo } from './BrandLogos';

const digits = CONTACT_INFO.phone.replace(/\D/g, '');
const website = SOCIAL_LINKS.find((link) => link.id === 'website');
const link = 'inline-flex min-h-9 items-center gap-2 transition-colors hover:text-[#FF7135]';

function scrollToTop() {
  document.querySelector('header a')?.focus({ preventScroll: true });
  // Use the root scroll behavior, which respects reduced-motion preferences.
  window.scrollTo({ top: 0 });
}

export default function Footer() {
  return (
    <footer className="border-t border-[#303136] bg-[#0B0C0E] text-sm text-[#B9BAC1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-5 py-7 sm:grid-cols-[1fr_auto] sm:items-center sm:py-8 min-[800px]:grid-cols-[1fr_auto_1fr]">
          <div>
            <Link to="/" aria-label="Srishti 2026 home" className="inline-flex items-center gap-3">
              <SaintgitsLogo />
              <span className="h-6 w-px bg-white/20" aria-hidden="true" />
              <SrishtiLogo />
            </Link>
            <p className="mt-3 leading-relaxed">
              {SITE_INFO.editionLabel}<br />
              {SITE_INFO.institutionShort}, Kottayam
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group order-last inline-flex min-h-11 items-center justify-self-center gap-2 rounded-md px-3 text-xs font-medium text-[#B9BAC1] transition-colors hover:text-[#FF7135] sm:col-span-2 min-[800px]:order-none min-[800px]:col-span-1"
          >
            Back to top
            <ArrowUp size={15} aria-hidden="true" className="transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5" />
          </button>

          <div className="sm:justify-self-end">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A2AC]">Contact</h2>
            <address className="grid grid-cols-[auto_auto] items-center justify-start gap-x-4 not-italic sm:gap-x-6">
              <span className="col-span-2 text-base font-semibold text-white">{CONTACT_INFO.name}</span>
              <a href={`tel:+${digits}`} className={link}>
                <Phone size={15} aria-hidden="true" />
                {CONTACT_INFO.phone}
              </a>
              <a
                href={`https://wa.me/${digits}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message ${CONTACT_INFO.name} on WhatsApp`}
                className={`${link} text-[#FF7135] hover:underline`}
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-white/10 py-2 text-xs text-[#A0A2AC]">
          <p>© 2026 SRISHTI</p>
          <a href={website.href} target="_blank" rel="noopener noreferrer" className={link}>
            {website.label} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

