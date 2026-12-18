import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { COMMITTEES } from '../../data/committees';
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
      return await fetchCommitteeById(committeeId);
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to load committee details.');
    }
  }
);

const initialState = {
  items: COMMITTEES,
  selectedCommittee: null,
  searchQuery: '',
  selectedCategory: 'All',
  selectedStatus: 'all',
  loading: false,
  error: null,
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
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCommittees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadCommittees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadCommittees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load committees.';
      })
      .addCase(loadCommitteeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadCommitteeById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCommittee = action.payload;
      })
      .addCase(loadCommitteeById.rejected, (state, action) => {
        state.loading = false;
        state.selectedCommittee = null;
        state.error = action.payload || 'Committee not found.';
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
} = committeeSlice.actions;

export const selectCommitteesState = (state) => state.committees;
export const selectAllCommittees = (state) => state.committees.items;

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
  state.committees.items.find((committee) => committee.id === committeeId) || null;

export default committeeSlice.reducer;
