import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../api/client";

export const fetchTrades = createAsyncThunk("trades/fetchTrades", async () => {
  const res = await apiClient.get("/trades/allTrades");
  return res.data;
});

const tradeSlice = createSlice({
  name: "trades",
  initialState: {
    trades: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrades.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrades.fulfilled, (state, action) => {
        state.loading = false;
        state.trades = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchTrades.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to load trade book";
      });
  },
});

export default tradeSlice.reducer;
