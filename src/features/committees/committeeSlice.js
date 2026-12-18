import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { fetchCommitteeById, fetchCommittees } from '../../services/committeeService';

export const loadCommittees = createAsyncThunk(
  'committees/loadAll',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCommittees();
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to load committees.');
    }
  }
);

export const loadCommitteeById = createAsyncThunk(
  'committees/loadById',
  async (committeeId, { rejectWithValue }) => {
    try {
      const committee = await fetchCommitteeById(committeeId);
      return { committeeId, committee };
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to load committee details.');
    }
  }
);

const initialState = {
  items: [],
  selectedCommittee: null,
  searchQuery: '',
  selectedCategory: 'All',
  selectedStatus: 'all',
  loading: true,
  detailLoading: false,
  initialized: false,
  error: null,
  detailError: null,
};

const committeeSlice = createSlice({
  name: 'committees',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSelectedStatus(state, action) {
      state.selectedStatus = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = '';
      state.selectedCategory = 'All';
      state.selectedStatus = 'all';
    },
    selectCommitteeById(state, action) {
      state.selectedCommittee =
        state.items.find((committee) => committee.id === action.payload) || null;
    },
    clearCommitteeError(state) {
      state.error = null;
      state.detailError = null;
    },
    upsertCommittee(state, action) {
      const updated = action.payload;
      if (!updated?.id) return;
      const index = state.items.findIndex((item) => item.id === updated.id);
      if (index >= 0) {
        state.items[index] = updated;
      } else {
        state.items.push(updated);
      }
      if (state.selectedCommittee?.id === updated.id) {
        state.selectedCommittee = updated;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCommittees.pending, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        if (!state.initialized || !silent) {
          state.loading = true;
          state.error = null;
          state.detailError = null;
        }
      })
      .addCase(loadCommittees.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.error = null;
        state.detailError = null;
        state.items = action.payload;

        if (state.selectedCategory !== 'All') {
          const hasCategory = action.payload.some((committee) =>
            committee.categories.includes(state.selectedCategory)
          );
          if (!hasCategory) {
            state.selectedCategory = 'All';
          }
        }

        if (state.selectedCommittee) {
          state.selectedCommittee =
            action.payload.find(
              (committee) => committee.id === state.selectedCommittee.id
            ) || null;
        }
      })
      .addCase(loadCommittees.rejected, (state, action) => {
        const silent = Boolean(action.meta.arg?.silent);
        state.loading = false;
        state.initialized = true;
        if (!state.items.length || !silent) {
          state.error = action.payload || 'Failed to load committees.';
        }
      })
      .addCase(loadCommitteeById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
      })
      .addCase(loadCommitteeById.fulfilled, (state, action) => {
        const { committeeId, committee } = action.payload;
        state.detailLoading = false;
        state.detailError = null;
        state.selectedCommittee = committee;

        if (committee) {
          const existingIndex = state.items.findIndex(
            (item) => item.id === committee.id
          );
          if (existingIndex >= 0) {
            state.items[existingIndex] = committee;
          } else if (state.initialized) {
            state.items.push(committee);
          }
        } else {
          state.items = state.items.filter((item) => item.id !== committeeId);
        }
      })
      .addCase(loadCommitteeById.rejected, (state, action) => {
        state.detailLoading = false;
        state.detailError = action.payload || 'Unable to load committee details.';
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSelectedStatus,
  resetFilters,
  selectCommitteeById,
  clearCommitteeError,
  upsertCommittee,
} = committeeSlice.actions;

export const selectCommitteesState = (state) => state.committees;
export const selectAllCommittees = (state) => state.committees.items;

export const selectCommitteeCategories = createSelector(
  [selectAllCommittees],
  (items) => {
    const uniqueCategories = new Set();
    for (const committee of items) {
      for (const category of committee.categories || []) {
        const normalized = typeof category === 'string' ? category.trim() : '';
        if (normalized) {
          uniqueCategories.add(normalized);
        }
      }
    }
    return ['All', ...Array.from(uniqueCategories).sort((a, b) => a.localeCompare(b))];
  }
);

export const selectFeaturedCommittees = createSelector([selectAllCommittees], (items) =>
  items.filter((committee) => committee.featured)
);

export const selectMatchingCommittees = createSelector(
  [
    selectAllCommittees,
    (state) => state.committees.searchQuery,
    (state) => state.committees.selectedCategory,
  ],
  (items, searchQuery, selectedCategory) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return items.filter((committee) => {
      const matchesQuery =
        !normalizedQuery ||
        committee.name.toLowerCase().includes(normalizedQuery) ||
        committee.shortDescription.toLowerCase().includes(normalizedQuery) ||
        committee.skills.some((skill) => skill.toLowerCase().includes(normalizedQuery));

      const matchesCategory =
        selectedCategory === 'All' || committee.categories.includes(selectedCategory);

      return matchesQuery && matchesCategory;
    });
  }
);

// Status counts reflect the search and category even when a status is selected.
export const selectFilteredCommittees = createSelector(
  [selectMatchingCommittees, (state) => state.committees.selectedStatus],
  (matches, status) => {
    if (status !== 'all') return matches.filter((team) => team.status === status);
    return [...matches].sort((a, b) => Number(b.status === 'open') - Number(a.status === 'open'));
  }
);

export const selectCommitteeFromStore = (committeeId) => (state) =>
  state.committees.items.find((committee) => committee.id === committeeId) ||
  (state.committees.selectedCommittee?.id === committeeId
    ? state.committees.selectedCommittee
    : null);

export default committeeSlice.reducer;
