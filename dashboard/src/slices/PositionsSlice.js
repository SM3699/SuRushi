import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import API_URL from "../config/api";

export const fetchPositions = createAsyncThunk(
    "positions/fetchPositions",
    async () => {
        const res = await axios.get(`${API_URL}/api/positions/allPositions`, { withCredentials: true, });
        return res.data;
    }
);

const positionsSlice = createSlice({
    name: "positions",
    initialState: {
        positions: [],
        loading: false,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchPositions.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchPositions.fulfilled, (state, action) => {
                state.loading = false;
                state.positions = action.payload;
            })

            .addCase(fetchPositions.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default positionsSlice.reducer;