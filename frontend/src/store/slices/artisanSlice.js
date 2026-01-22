import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as artisanService from '../../services/artisanService';

export const fetchArtisanProfile = createAsyncThunk(
  'artisan/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const data = await artisanService.getArtisanProfile();
      return data.artisan;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
    }
  }
);

export const fetchArtisanStats = createAsyncThunk(
  'artisan/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await artisanService.getArtisanStats();
      return data.stats;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

export const fetchAllArtisans = createAsyncThunk(
  'artisan/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const data = await artisanService.getAllArtisans(params);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch artisans');
    }
  }
);

const artisanSlice = createSlice({
  name: 'artisan',
  initialState: {
    profile: null,
    stats: null,
    artisans: [],
    currentArtisan: null,
    loading: false,
    error: null,
    totalPages: 1,
    currentPage: 1
  },
  reducers: {
    clearArtisanError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArtisanProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchArtisanProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchArtisanProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchArtisanStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchAllArtisans.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllArtisans.fulfilled, (state, action) => {
        state.loading = false;
        state.artisans = action.payload.artisans;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(fetchAllArtisans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearArtisanError } = artisanSlice.actions;
export default artisanSlice.reducer;
