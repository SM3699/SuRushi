import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../api/client";

export const fetchFunds = createAsyncThunk("funds/fetchFunds", async () => {
  const res = await apiClient.get("/funds");
  return res.data;
});

const fundsSlice = createSlice({
  name: "funds",
  initialState: {
    funds: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFunds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFunds.fulfilled, (state, action) => {
        state.loading = false;
        state.funds = action.payload;
      })
      .addCase(fetchFunds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to load funds";
      });
  },
});

export default fundsSlice.reducer;
