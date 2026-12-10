import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../api/client";

export const fetchHoldings = createAsyncThunk(
  "holdings/fetchHoldings",
  async () => {
    const res = await apiClient.get("/holdings/allHoldings");
    return res.data;
  }
);

const holdingsSlice = createSlice({
  name: "holdings",
  initialState: {
    holdings: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHoldings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHoldings.fulfilled, (state, action) => {
        state.loading = false;
        state.holdings = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchHoldings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to load holdings";
      });
  },
});

export default holdingsSlice.reducer;
