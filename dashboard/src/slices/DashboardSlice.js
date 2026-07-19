import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchDashboard = createAsyncThunk("dashboard/fetchDashboard", async () => {
    const res = await axios.get("http://localhost:8080/api/dashboard/summary", { withCredentials: true });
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