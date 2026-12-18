import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import FAQAccordion from '../faq/FAQAccordion';

const previewFaqs = FAQS.filter(item => item.preview).slice(0, 4);

export default function FAQPreview() {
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
