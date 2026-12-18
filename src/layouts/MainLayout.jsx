import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

import { useDispatch, useSelector } from 'react-redux';
import { loadCommittees } from '../features/committees/committeeSlice';
import { loadFaqs } from '../features/faqs/faqSlice';
import { loadSiteConfig, selectSiteConfig } from '../features/site/siteSlice';
import { loadFormOptions } from '../features/applications/applicationSlice';

export default function MainLayout() {
  const dispatch = useDispatch();
  const siteConfig = useSelector(selectSiteConfig);

  useEffect(() => {
    dispatch(loadCommittees());
    dispatch(loadFaqs());
    dispatch(loadSiteConfig());
    dispatch(loadFormOptions());
  }, [dispatch]);

  useEffect(() => {
    if (siteConfig?.brandName) {
      document.title = `${siteConfig.brandName} | Organizing Committee Recruitment`;
    }
  }, [siteConfig?.brandName]);

  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0B0C0E] text-[#F6F6F4]">
      <Navbar />

      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
