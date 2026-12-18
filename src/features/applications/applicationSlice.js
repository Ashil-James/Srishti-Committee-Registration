import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { submitCommitteeApplication } from '../../services/applicationService';

export const submitApplication = createAsyncThunk(
  'applications/submit',
  async ({ payload, options = {} }, { rejectWithValue }) => {
    try {
      return await submitCommitteeApplication(payload, options);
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
