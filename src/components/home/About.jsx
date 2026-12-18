import { SITE_INFO } from '../../data/siteConfig';

export default function About() {
  return (
    <section className="border-b border-[#303136] bg-[#101114] py-14 sm:py-18">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#FF7135]">
              About Srishti
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F6F6F4] sm:text-3xl">
              Saintgits&apos; annual national tech fest.
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="text-base leading-relaxed text-[#B9BAC1]">
              Hosted at Saintgits College of Engineering in Kottayam, Srishti is
              our annual national-level technical project exhibition and
              competition. Each edition brings student builders, schools,
              startups, and judges together on campus—organized from start to
              finish by 22 student committees.
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-[#303136] pt-4 text-sm">
              <div>
                <span className="text-[#A0A2AC]">College: </span>
                <span className="font-medium text-[#F6F6F4]">
                  {SITE_INFO.institutionName}
                </span>
              </div>
              <div>
                <span className="text-[#A0A2AC]">Location: </span>
                <span className="font-medium text-[#F6F6F4]">
                  {SITE_INFO.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
