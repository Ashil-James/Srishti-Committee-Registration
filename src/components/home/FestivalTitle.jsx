import { useSelector } from 'react-redux';
import { selectSiteConfig } from '../../features/site/siteSlice';
import FestivalLettering from '../common/FestivalLettering';

export default function FestivalTitle() {
  const siteConfig = useSelector(selectSiteConfig);

  return (
    <h1 className="mt-6 max-w-[490px]">
      <span className="sr-only">{siteConfig?.brandName || 'Committee Recruitment'}</span>
      <FestivalLettering typing className="w-full" />
    </h1>
  );
}
