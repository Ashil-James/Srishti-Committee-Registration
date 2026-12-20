import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { selectSiteConfig } from '../../features/site/siteSlice';
import { cn } from '../../utils/cn';
import BrandLogos from './BrandLogos';

function scrollToTop() {
  document.querySelector('header a')?.focus({ preventScroll: true });
  // The root scroll behavior respects reduced-motion preferences.
  window.scrollTo({ top: 0 });
}

export default function Footer() {
  const siteConfig = useSelector(selectSiteConfig);
  const contacts = (siteConfig?.contacts || []).filter(
    (contact) => contact?.name && contact?.phone
  );
  const website = siteConfig?.socialLinks?.find(link => link.id === 'website');
  const hasContact = contacts.length > 0;

  return (
    <footer className="border-t border-white/10 bg-[#0B0C0E] text-sm text-[#B9BAC1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-5 sm:gap-y-1 sm:py-6 min-[840px]:grid-cols-[1fr_auto_1fr]">
          <div
            className={cn(
              'col-span-2 text-left sm:col-span-1 sm:justify-self-start',
              hasContact && 'mb-2.5 border-b border-white/[0.08] pb-4 sm:mb-0 sm:border-0 sm:pb-0'
            )}
          >
            <Link
              to="/"
              aria-label={siteConfig?.brandName ? `${siteConfig.brandName} home` : 'Home'}
              className="-my-2 inline-flex min-h-11 items-center gap-3 rounded-sm sm:my-0 sm:gap-4"
            >
              <BrandLogos />
            </Link>
            {siteConfig?.editionLabel && (
              <p className="mt-1.5 text-[13px] text-[#A0A2AC] sm:mt-1">{siteConfig.editionLabel}</p>
            )}
          </div>

          {hasContact && (
            <span
              aria-hidden="true"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A0A2AC] sm:hidden"
            >
              {contacts.length > 1 ? 'Contacts' : 'Contact'}
            </span>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="group col-start-2 -my-2.5 -mr-2 inline-flex min-h-11 items-center gap-2 justify-self-end rounded-md px-2 text-[13px] font-medium transition-colors hover:text-[#FF804B] sm:order-last sm:col-span-2 sm:col-start-1 sm:my-0 sm:mr-0 sm:justify-self-center min-[840px]:order-none min-[840px]:col-span-1 min-[840px]:col-start-auto"
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" className="text-[#FF804B] transition-transform motion-safe:group-hover:-translate-y-0.5" />
          </button>

          {hasContact && (
            <address
              aria-label={contacts.length > 1 ? 'Festival contacts' : 'Festival contact'}
              className="col-span-2 flex flex-col gap-3.5 text-left not-italic sm:col-span-1 sm:gap-3 sm:justify-self-end"
            >
              {contacts.map((contact) => {
                const digits = contact.phone.replace(/\D/g, '');
                return (
                  <div key={`${contact.name}-${digits || contact.phone}`}>
                    <p className="font-semibold text-[#F6F6F4]">{contact.name}</p>
                    <div className="-mb-2.5 -mt-1 flex flex-wrap items-center justify-start gap-x-5 sm:justify-between">
                      <a
                        href={`tel:+${digits}`}
                        className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap tabular-nums transition-colors hover:text-white"
                      >
                        <Phone size={15} aria-hidden="true" />
                        {contact.phone}
                      </a>
                      {digits && (
                        <a
                          href={`https://wa.me/${digits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Message ${contact.name} on WhatsApp`}
                          className="inline-flex min-h-11 items-center gap-2 font-medium text-[#FF804B] transition-colors hover:text-[#FFAA7F]"
                        >
                          <MessageCircle size={16} aria-hidden="true" />
                          WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </address>
          )}
        </div>

        {(siteConfig?.copyrightText || website) && (
          <div className="flex min-h-[52px] flex-wrap items-center justify-between gap-x-4 border-t border-white/10 py-1 text-xs text-[#A0A2AC]">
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
