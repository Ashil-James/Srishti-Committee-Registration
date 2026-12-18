import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchSiteConfig } from '../../services/siteConfigService';

export const loadSiteConfig = createAsyncThunk(
  'site/loadConfig',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchSiteConfig();
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to load site configuration.');
    }
  }
);

const initialState = {
  config: null,
  loading: true,
  initialized: false,
  error: null,
};

const siteSlice = createSlice({
  name: 'site',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadSiteConfig.pending, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        if (!state.initialized || !silent) {
          state.loading = true;
          state.error = null;
        }
      })
      .addCase(loadSiteConfig.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.error = null;
        state.config = action.payload;
      })
      .addCase(loadSiteConfig.rejected, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        state.loading = false;
        state.initialized = true;
        if (!state.config || !silent) {
          state.error = action.payload || 'Failed to load site configuration.';
        }
      });
  },
});

export const selectSiteState = (state) => state.site;
export const selectSiteConfig = (state) => state.site.config;

export default siteSlice.reducer;
