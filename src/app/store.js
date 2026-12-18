import { configureStore } from '@reduxjs/toolkit';
import committeeReducer from '../features/committees/committeeSlice';
import applicationReducer from '../features/applications/applicationSlice';
import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    committees: committeeReducer,
    applications: applicationReducer,
    ui: uiReducer,
  },
});
