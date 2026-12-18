import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import { loadCommittees } from './features/committees/committeeSlice';
import { loadFaqs } from './features/faqs/faqSlice';
import { loadSiteConfig, selectSiteConfig } from './features/site/siteSlice';
import { loadFormOptions } from './features/applications/applicationSlice';
import AppRoutes from './routes/AppRoutes';

export default function App() {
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

  return (
    <MotionConfig reducedMotion="user">
      <AppRoutes />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#151619',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#F6F6F4',
          },
        }}
      />
    </MotionConfig>
  );
}
