import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as adminService from '../../services/adminService';

export const fetchDashboardStats = createAsyncThunk(
  'admin/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminService.getDashboardStats();
      return data.stats;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

export const fetchPendingArtisans = createAsyncThunk(
  'admin/fetchPendingArtisans',
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminService.getPendingArtisans();
      return data.artisans;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch artisans');
    }
  }
);

export const approveArtisanAsync = createAsyncThunk(
  'admin/approveArtisan',
  async (id, { rejectWithValue }) => {
    try {
      await adminService.approveArtisan(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to approve artisan');
    }
  }
);

export const rejectArtisanAsync = createAsyncThunk(
  'admin/rejectArtisan',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      await adminService.rejectArtisan(id, reason);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reject artisan');
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    stats: null,
    pendingArtisans: [],
    users: [],
    loading: false,
    error: null
  },
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchPendingArtisans.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPendingArtisans.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingArtisans = action.payload;
      })
      .addCase(fetchPendingArtisans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(approveArtisanAsync.fulfilled, (state, action) => {
        state.pendingArtisans = state.pendingArtisans.filter(
          a => a._id !== action.payload
        );
      })
      .addCase(rejectArtisanAsync.fulfilled, (state, action) => {
        state.pendingArtisans = state.pendingArtisans.filter(
          a => a._id !== action.payload
        );
      });
  }
});

export const { clearAdminError } = adminSlice.actions;
export default adminSlice.reducer;