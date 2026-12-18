import { useSelector } from 'react-redux';
import saintgitsLogoImg from '../../assets/logos/saintgits-logo.png';
import { selectSiteConfig } from '../../features/site/siteSlice';
import FestivalLettering from './FestivalLettering';

export default function BrandLogos() {
  const siteConfig = useSelector(selectSiteConfig);

  return (
    <>
      <img
        src={saintgitsLogoImg}
        alt={siteConfig?.institutionName || ''}
        width={326}
        height={72}
        className="h-5 w-auto shrink-0 select-none object-contain min-[375px]:h-6 sm:h-7"
      />
      <span className="h-5 w-px bg-white/20 sm:h-6" aria-hidden="true" />
      <FestivalLettering inline className="w-[100px] min-[375px]:w-[126px] sm:w-[146px]" />
    </>
  );
}
