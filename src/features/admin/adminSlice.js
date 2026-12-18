import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import {
  fetchAdminApplications,
  getVerifiedAdminSession,
  loginAdmin,
  logoutAdmin,
  updateApplicationReviewStatus,
  updateCommitteeStatus,
} from '../../services/adminService';
import { upsertCommittee } from '../committees/committeeSlice';

export const verifyAdminSession = createAsyncThunk(
  'admin/verifySession',
  async (_, { rejectWithValue }) => {
    try {
      return await getVerifiedAdminSession();
    } catch (error) {
      return rejectWithValue(
        error.message || 'Unable to verify admin session.'
      );
    }
  }
);

export const loginAdminThunk = createAsyncThunk(
  'admin/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      return await loginAdmin({ username, password });
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to sign in.');
    }
  }
);

export const logoutAdminThunk = createAsyncThunk(
  'admin/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutAdmin();
      return true;
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to sign out.');
    }
  }
);

export const loadAdminApplications = createAsyncThunk(
  'admin/loadApplications',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchAdminApplications();
    } catch (error) {
      return rejectWithValue(
        error.message || 'Unable to load student registrations.'
      );
    }
  }
);

export const toggleCommitteeStatusThunk = createAsyncThunk(
  'admin/toggleCommitteeStatus',
  async ({ committeeId, status }, { dispatch, rejectWithValue }) => {
    try {
      const updatedCommittee = await updateCommitteeStatus({ committeeId, status });
      dispatch(upsertCommittee(updatedCommittee));
      return updatedCommittee;
    } catch (error) {
      return rejectWithValue(
        error.message || 'Unable to update committee status.'
      );
    }
  }
);

export const updateApplicationStatusThunk = createAsyncThunk(
  'admin/updateApplicationStatus',
  async ({ applicationId, reviewStatus }, { rejectWithValue }) => {
    try {
      return await updateApplicationReviewStatus({ applicationId, reviewStatus });
    } catch (error) {
      return rejectWithValue(
        error.message || 'Unable to update review status.'
      );
    }
  }
);

const initialState = {
  authChecking: true,
  authenticated: false,
  admin: null,
  accessToken: null,
  jwtClaims: null,
  authLoading: false,
  authError: null,
  applications: [],
  applicationsLoading: false,
  applicationsLoaded: false,
  applicationsError: null,
  updatingCommitteeIds: {},
  updatingApplicationIds: {},
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminAuthError(state) {
      state.authError = null;
    },
    clearAdminSession(state) {
      state.authChecking = false;
      state.authenticated = false;
      state.admin = null;
      state.accessToken = null;
      state.jwtClaims = null;
      state.applications = [];
      state.applicationsLoaded = false;
      state.applicationsError = null;
      state.updatingCommitteeIds = {};
      state.updatingApplicationIds = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifyAdminSession.pending, (state, action) => {
        if (!action.meta.arg?.silent) {
          state.authChecking = true;
        }
      })
      .addCase(verifyAdminSession.fulfilled, (state, action) => {
        state.authChecking = false;
        const payload = action.payload;
        if (payload?.authenticated) {
          state.authenticated = true;
          state.admin = payload.admin;
          state.accessToken = payload.accessToken;
          state.jwtClaims = payload.jwtClaims;
          state.authError = null;
        } else {
          state.authenticated = false;
          state.admin = null;
          state.accessToken = null;
          state.jwtClaims = null;
          if (payload?.unauthorized) {
            state.authError = 'This account is not authorized for admin access.';
          }
        }
      })
      .addCase(verifyAdminSession.rejected, (state, action) => {
        state.authChecking = false;
        state.authenticated = false;
        state.admin = null;
        state.accessToken = null;
        state.jwtClaims = null;
        state.authError = action.payload || 'Unable to verify admin session.';
      })
      .addCase(loginAdminThunk.pending, (state) => {
        state.authLoading = true;
        state.authError = null;
      })
      .addCase(loginAdminThunk.fulfilled, (state, action) => {
        state.authLoading = false;
        state.authChecking = false;
        state.authenticated = true;
        state.admin = action.payload.admin;
        state.accessToken = action.payload.accessToken;
        state.jwtClaims = action.payload.jwtClaims;
        state.authError = null;
      })
      .addCase(loginAdminThunk.rejected, (state, action) => {
        state.authLoading = false;
        state.authenticated = false;
        state.admin = null;
        state.accessToken = null;
        state.jwtClaims = null;
        state.authError = action.payload || 'Invalid username or password.';
      })
      .addCase(logoutAdminThunk.fulfilled, (state) => {
        state.authenticated = false;
        state.admin = null;
        state.accessToken = null;
        state.jwtClaims = null;
        state.authError = null;
        state.applications = [];
        state.applicationsLoaded = false;
        state.applicationsError = null;
      })
      .addCase(loadAdminApplications.pending, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        if (!state.applicationsLoaded || !silent) {
          state.applicationsLoading = true;
          state.applicationsError = null;
        }
      })
      .addCase(loadAdminApplications.fulfilled, (state, action) => {
        state.applicationsLoading = false;
        state.applicationsLoaded = true;
        state.applicationsError = null;
        state.applications = action.payload;
      })
      .addCase(loadAdminApplications.rejected, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        state.applicationsLoading = false;
        state.applicationsLoaded = true;
        if (!state.applications.length || !silent) {
          state.applicationsError =
            action.payload || 'Failed to load student registrations.';
        }
      })
      .addCase(toggleCommitteeStatusThunk.pending, (state, action) => {
        const committeeId = action.meta.arg?.committeeId;
        if (committeeId) {
          state.updatingCommitteeIds[committeeId] = true;
        }
      })
      .addCase(toggleCommitteeStatusThunk.fulfilled, (state, action) => {
        const committeeId = action.payload?.id || action.meta.arg?.committeeId;
        if (committeeId) {
          delete state.updatingCommitteeIds[committeeId];
        }
      })
      .addCase(toggleCommitteeStatusThunk.rejected, (state, action) => {
        const committeeId = action.meta.arg?.committeeId;
        if (committeeId) {
          delete state.updatingCommitteeIds[committeeId];
        }
      })
      .addCase(updateApplicationStatusThunk.pending, (state, action) => {
        const applicationId = action.meta.arg?.applicationId;
        if (applicationId) {
          state.updatingApplicationIds[applicationId] = true;
        }
      })
      .addCase(updateApplicationStatusThunk.fulfilled, (state, action) => {
        const updated = action.payload;
        if (updated?.id) {
          delete state.updatingApplicationIds[updated.id];
          const idx = state.applications.findIndex((item) => item.id === updated.id);
          if (idx >= 0) {
            state.applications[idx] = updated;
          }
        }
      })
      .addCase(updateApplicationStatusThunk.rejected, (state, action) => {
        const applicationId = action.meta.arg?.applicationId;
        if (applicationId) {
          delete state.updatingApplicationIds[applicationId];
        }
      });
  },
});

export const { clearAdminAuthError, clearAdminSession } = adminSlice.actions;

export const selectAdminState = (state) => state.admin;
export const selectAdminApplications = (state) => state.admin.applications;

export const selectApplicationsByCommittee = createSelector(
  [selectAdminApplications],
  (applications) => {
    const grouped = {};
    for (const app of applications) {
      if (!grouped[app.committeeId]) {
        grouped[app.committeeId] = [];
      }
      grouped[app.committeeId].push(app);
    }
    return grouped;
  }
);

export default adminSlice.reducer;
