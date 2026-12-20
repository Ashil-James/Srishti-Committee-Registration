import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { loadFaqs, selectAllFaqs, selectFaqsState } from '../features/faqs/faqSlice';
import { selectSiteConfig } from '../features/site/siteSlice';
import PageTransition from '../components/common/PageTransition';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import FAQAccordion from '../components/faq/FAQAccordion';

export default function FAQ() {
  const dispatch = useDispatch();
  const faqs = useSelector(selectAllFaqs);
  const { loading, initialized, error } = useSelector(selectFaqsState);
  const siteConfig = useSelector(selectSiteConfig);

  const shouldRefreshOnMount = useRef(initialized);
  const hasFaqsRef = useRef(faqs.length > 0);

  useEffect(() => {
    if (shouldRefreshOnMount.current) {
      dispatch(loadFaqs({ silent: hasFaqsRef.current }));
    }
  }, [dispatch]);

  const contacts = (siteConfig?.contacts || [])
    .map((contact) => ({
      ...contact,
      digits: contact.phone?.replace(/\D/g, '') || '',
    }))
    .filter((contact) => contact.name && contact.digits);

  return (
    <PageTransition>
      <section className="mx-auto grid max-w-[1200px] gap-6 px-5 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-8 lg:py-16">
        <div>
          <h1 className="section-title flex items-start gap-3">
            <span aria-hidden="true" className="ml-1 mt-[.18em] h-[.78em] w-3 shrink-0 -skew-x-[22deg] border-x-4 border-[#FF7135]" />
            Frequently asked questions
          </h1>
          <Link
            to="/committees"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#FF804B] transition-colors hover:text-[#FFAA7F] lg:mt-4"
          >
            Browse committees
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="min-w-0">
          {loading ? (
            <LoadingSpinner label="Loading frequently asked questions..." />
          ) : error && !faqs.length ? (
            <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
              <span>{error}</span>
              <Button variant="secondary" size="sm" onClick={() => dispatch(loadFaqs())}>
                Retry
              </Button>
            </div>
          ) : faqs.length ? (
            <FAQAccordion items={faqs} />
          ) : (
            <EmptyState
              title="No FAQs published yet"
              description="Check back soon or browse the organizing committees for details."
            />
          )}

          {contacts.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
              <p className="text-[#B9BAC1]">Still have questions?</p>
              <div className="flex flex-wrap items-center gap-x-5">
                {contacts.map((contact) => (
                  <a
                    key={`${contact.name}-${contact.digits}`}
                    href={`https://wa.me/${contact.digits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-medium text-[#FF804B] transition-colors hover:text-[#FFAA7F]"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp {contact.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
