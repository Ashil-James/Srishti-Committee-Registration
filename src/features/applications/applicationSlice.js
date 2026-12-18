import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  fetchApplicationFormOptions,
  submitCommitteeApplication,
} from '../../services/applicationService';

export const loadFormOptions = createAsyncThunk(
  'applications/loadFormOptions',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchApplicationFormOptions();
    } catch (error) {
      return rejectWithValue(
        error.message || 'Unable to load application form options.'
      );
    }
  }
);

export const submitApplication = createAsyncThunk(
  'applications/submit',
  async ({ payload }, { rejectWithValue }) => {
    try {
      return await submitCommitteeApplication(payload);
    } catch (error) {
      return rejectWithValue(
        error.message || 'Unable to submit your application. Please try again.'
      );
    }
  }
);

const initialState = {
  submitting: false,
  success: false,
  error: null,
  submissionResponse: null,
  lastPayload: null,
  departments: [],
  semesters: [],
  optionsLoading: false,
  optionsInitialized: false,
  optionsError: null,
};

const applicationSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    resetApplicationState(state) {
      state.submitting = false;
      state.success = false;
      state.error = null;
      state.submissionResponse = null;
      state.lastPayload = null;
    },
    clearApplicationError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFormOptions.pending, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        if (!state.optionsInitialized || !silent) {
          state.optionsLoading = true;
          state.optionsError = null;
        }
      })
      .addCase(loadFormOptions.fulfilled, (state, action) => {
        state.optionsLoading = false;
        state.optionsInitialized = true;
        state.optionsError = null;
        state.departments = action.payload.departments;
        state.semesters = action.payload.semesters;
      })
      .addCase(loadFormOptions.rejected, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        state.optionsLoading = false;
        state.optionsInitialized = true;
        if ((!state.departments.length && !state.semesters.length) || !silent) {
          state.optionsError =
            action.payload || 'Failed to load application form options.';
        }
      })
      .addCase(submitApplication.pending, (state, action) => {
        state.submitting = true;
        state.success = false;
        state.error = null;
        state.lastPayload = action.meta.arg.payload;
      })
      .addCase(submitApplication.fulfilled, (state, action) => {
        state.submitting = false;
        state.success = true;
        state.error = null;
        state.submissionResponse = action.payload;
      })
      .addCase(submitApplication.rejected, (state, action) => {
        state.submitting = false;
        state.success = false;
        state.error =
          action.payload || 'Application submission failed. Please review and retry.';
      });
  },
});

export const { resetApplicationState, clearApplicationError } = applicationSlice.actions;

export const selectApplicationState = (state) => state.applications;

export default applicationSlice.reducer;
