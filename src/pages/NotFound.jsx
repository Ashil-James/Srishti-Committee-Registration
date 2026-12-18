import { ArrowLeft, Compass } from 'lucide-react';
import PageTransition from '../components/common/PageTransition';
import Button from '../components/common/Button';

export default function NotFound({
  title = 'Page not found',
  message = 'The page you are looking for does not exist or may have moved.',
}) {
  return (
    <PageTransition>
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center sm:px-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#303136] bg-[#151619] text-[#FF7135]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-5 text-xs font-medium tracking-wider text-[#FF7135] uppercase">
          404
        </p>
        <h1 className="mt-2 section-title">
          {title}
        </h1>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#B9BAC1]">
          {message}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button to="/committees" variant="outline">
            Browse committees
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
