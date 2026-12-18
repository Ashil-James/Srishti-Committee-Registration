import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { CONTACT_INFO } from '../data/siteConfig';
import PageTransition from '../components/common/PageTransition';
import FAQAccordion from '../components/faq/FAQAccordion';

export default function FAQ() {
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
          <FAQAccordion items={FAQS} />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 text-sm">
            <p className="text-[#B9BAC1]">Still have questions?</p>
            <a
              href={`https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-[#FF804B] transition-colors hover:text-[#FFAA7F]"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp {CONTACT_INFO.name}
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
