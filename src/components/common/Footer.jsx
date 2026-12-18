import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { selectSiteConfig } from '../../features/site/siteSlice';
import BrandLogos from './BrandLogos';

function scrollToTop() {
  document.querySelector('header a')?.focus({ preventScroll: true });
  // The root scroll behavior respects reduced-motion preferences.
  window.scrollTo({ top: 0 });
}

export default function Footer() {
  const siteConfig = useSelector(selectSiteConfig);
  const digits = siteConfig?.contactPhone?.replace(/\D/g, '') || '';
  const website = siteConfig?.socialLinks?.find(link => link.id === 'website');

  return (
    <footer className="border-t border-white/10 bg-[#0B0C0E] text-sm text-[#B9BAC1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid items-center justify-items-center gap-x-4 gap-y-4 py-5 sm:grid-cols-[1fr_auto] sm:gap-y-1 sm:py-6 min-[840px]:grid-cols-[1fr_auto_1fr]">
          <div className="text-center sm:justify-self-start sm:text-left">
            <Link
              to="/"
              aria-label={siteConfig?.brandName ? `${siteConfig.brandName} home` : 'Home'}
              className="inline-flex min-h-11 items-center gap-3 rounded-sm sm:gap-4"
            >
              <BrandLogos />
            </Link>
            {siteConfig?.editionLabel && (
              <p className="mt-1 text-[13px] text-[#A0A2AC]">{siteConfig.editionLabel}</p>
            )}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group order-last inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-[13px] font-medium transition-colors hover:text-[#FF804B] sm:col-span-2 min-[840px]:order-none min-[840px]:col-span-1"
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" className="text-[#FF804B] transition-transform motion-safe:group-hover:-translate-y-0.5" />
          </button>

          {siteConfig?.contactName && siteConfig?.contactPhone && (
            <address aria-label="Festival contact" className="text-center not-italic sm:justify-self-end sm:text-right">
              <p className="font-semibold text-[#F6F6F4]">{siteConfig.contactName}</p>
              <div className="flex flex-wrap items-center justify-center gap-x-5 sm:justify-end">
                <a href={`tel:+${digits}`} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-white">
                  <Phone size={15} aria-hidden="true" />
                  {siteConfig.contactPhone}
                </a>
                {digits && (
                  <a
                    href={`https://wa.me/${digits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message ${siteConfig.contactName} on WhatsApp`}
                    className="inline-flex min-h-11 items-center gap-2 font-medium text-[#FF804B] transition-colors hover:text-[#FFAA7F]"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
              </div>
            </address>
          )}
        </div>

        {(siteConfig?.copyrightText || website) && (
          <div className="flex items-center justify-between border-t border-white/10 py-1 text-xs text-[#A0A2AC]">
            <p>{siteConfig?.copyrightText || ''}</p>
            {website?.href && (
              <a
                href={website.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-white"
              >
                {website.label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}
