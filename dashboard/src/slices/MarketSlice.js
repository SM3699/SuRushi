import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../api/client";
import { watchlist as fallbackWatchlist } from "../data/data";

export const fetchMarketQuotes = createAsyncThunk(
  "market/fetchQuotes",
  async (forceRefresh = false) => {
    const res = await apiClient.get(
      `/market/quotes${forceRefresh ? "?refresh=true" : ""}`
    );
    return res.data;
  }
);

const marketSlice = createSlice({
  name: "market",
  initialState: {
    indices: [],
    watchlist: fallbackWatchlist,
    source: "static-fallback",
    updatedAt: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketQuotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMarketQuotes.fulfilled, (state, action) => {
        state.loading = false;
        state.indices = action.payload.indices || [];
        if (Array.isArray(action.payload.watchlist) && action.payload.watchlist.length > 0) {
          state.watchlist = action.payload.watchlist;
        }
        state.source = action.payload.source || "static-fallback";
        state.updatedAt = action.payload.updatedAt || null;
      })
      .addCase(fetchMarketQuotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to fetch market quotes";
      });
  },
});

export default marketSlice.reducer;
