import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { loadFaqs, selectFaqsState, selectPreviewFaqs } from '../../features/faqs/faqSlice';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import FAQAccordion from '../faq/FAQAccordion';

export default function FAQPreview() {
  const dispatch = useDispatch();
  const previewFaqs = useSelector(selectPreviewFaqs);
  const { loading, initialized, error } = useSelector(selectFaqsState);

  if (loading && !initialized) {
    return (
      <section className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="border-t border-[#303136] py-8 sm:py-12">
          <LoadingSpinner label="Loading frequently asked questions..." />
        </div>
      </section>
    );
  }

  if (error && !previewFaqs.length) {
    return (
      <section className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="border-t border-[#303136] py-8 sm:py-12">
          <div role="alert" className="flex flex-col items-start justify-between gap-4 rounded-md border border-red-500/30 bg-red-950/40 p-6 text-sm text-red-300 sm:flex-row sm:items-center">
            <span>{error}</span>
            <Button variant="secondary" size="sm" onClick={() => dispatch(loadFaqs())}>
              Retry
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (!previewFaqs.length) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
      <div className="grid items-start gap-y-4 border-t border-[#303136] py-8 sm:py-12 lg:grid-cols-[1fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <h2 className="home-heading section-title">Frequently asked questions</h2>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FAQAccordion items={previewFaqs} heading="h3" />
        </div>
        <Link to="/faq" className="home-link justify-self-center lg:justify-self-start">
          View all FAQs <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
