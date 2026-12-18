import { useSelector } from 'react-redux';
import { selectAllCommittees } from '../../features/committees/committeeSlice';
import { selectSiteConfig } from '../../features/site/siteSlice';

export default function About() {
  const committees = useSelector(selectAllCommittees);
  const siteConfig = useSelector(selectSiteConfig);

  if (!siteConfig) {
    return null;
  }

  return (
    <section className="border-b border-[#303136] bg-[#101114] py-14 sm:py-18">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#FF7135]">
              {siteConfig.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F6F6F4] sm:text-3xl">
              {siteConfig.editionLabel}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="text-base leading-relaxed text-[#B9BAC1]">
              {siteConfig.heroSubtitle}{' '}
              {committees.length > 0
                ? `Organized across ${committees.length} student committees.`
                : ''}
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-[#303136] pt-4 text-sm">
              <div>
                <span className="text-[#A0A2AC]">College: </span>
                <span className="font-medium text-[#F6F6F4]">
                  {siteConfig.institutionName}
                </span>
              </div>
              <div>
                <span className="text-[#A0A2AC]">Location: </span>
                <span className="font-medium text-[#F6F6F4]">
                  {siteConfig.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
