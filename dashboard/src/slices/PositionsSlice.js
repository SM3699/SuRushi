import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../api/client";

export const fetchPositions = createAsyncThunk(
  "positions/fetchPositions",
  async () => {
    const res = await apiClient.get("/positions/allPositions");
    return res.data;
  }
);

const positionsSlice = createSlice({
  name: "positions",
  initialState: {
    positions: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPositions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPositions.fulfilled, (state, action) => {
        state.loading = false;
        state.positions = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchPositions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to load positions";
      });
  },
});

export default positionsSlice.reducer;
