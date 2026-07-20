import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import API_URL from "../config/api";

export const fetchDashboard = createAsyncThunk("dashboard/fetchDashboard", async () => {
    const res = await axios.get(`${API_URL}/api/dashboard/summary`, { withCredentials: true });
    return res.data;
}
);

const dashboardSlice = createSlice({

    name: "dashboard",
    initialState: {
        summary: null,
        loading: false,
    },

    reducers: {},

    extraReducers: (builder) => {

        builder

            .addCase(fetchDashboard.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchDashboard.fulfilled, (state, action) => {
                state.loading = false;
                state.summary = action.payload;
            })

            .addCase(fetchDashboard.rejected, (state) => {
                state.loading = false;
            });
    },

});

export default dashboardSlice.reducer;