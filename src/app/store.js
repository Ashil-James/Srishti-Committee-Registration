import { configureStore } from '@reduxjs/toolkit';
import committeeReducer from '../features/committees/committeeSlice';
import applicationReducer from '../features/applications/applicationSlice';
import faqReducer from '../features/faqs/faqSlice';
import siteReducer from '../features/site/siteSlice';
import uiReducer from '../features/ui/uiSlice';
import adminReducer from '../features/admin/adminSlice';

export const store = configureStore({
  reducer: {
    committees: committeeReducer,
    applications: applicationReducer,
    faqs: faqReducer,
    site: siteReducer,
    ui: uiReducer,
    admin: adminReducer,
  },
});
