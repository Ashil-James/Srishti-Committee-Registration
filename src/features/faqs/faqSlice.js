import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { fetchFaqs } from '../../services/faqService';

export const loadFaqs = createAsyncThunk(
  'faqs/loadAll',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchFaqs();
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to load FAQs.');
    }
  }
);

const initialState = {
  items: [],
  loading: true,
  initialized: false,
  error: null,
};

const faqSlice = createSlice({
  name: 'faqs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadFaqs.pending, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        if (!state.initialized || !silent) {
          state.loading = true;
          state.error = null;
        }
      })
      .addCase(loadFaqs.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(loadFaqs.rejected, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        state.loading = false;
        state.initialized = true;
        if (!state.items.length || !silent) {
          state.error = action.payload || 'Failed to load FAQs.';
        }
      });
  },
});

export const selectFaqsState = (state) => state.faqs;
export const selectAllFaqs = (state) => state.faqs.items;

export const selectPreviewFaqs = createSelector([selectAllFaqs], (items) =>
  items.filter((item) => item.preview).slice(0, 4)
);

export default faqSlice.reducer;
